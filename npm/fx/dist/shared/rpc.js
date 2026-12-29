import { compileArgs, createChannel, reject, isThenable, targetId, describeTarget, } from "./channel.js";
import { isDebug, Logger } from "./logger.js";
import { utf8Length } from "./wire/encode.js";
import { DEFAULT_TIMEOUT, TimeoutError } from "./wait.js";
import { emitClient, emitLocal, emitServer } from "./wire/events.js";
import { side } from "./wire/side.js";
export class RpcError extends Error {
    name = "RpcError";
}
const RESPONSE_FROM = { client: "server", server: "client", local: "local" };
const REQUEST_ARGS = ["string:128", "integer:1..", "..."];
const RESPONSE_ARGS = ["string:128", "integer", "boolean", "..."];
const pending = new Map();
// a late answer to an old request must not match a new one after a restart
let nextId = Math.floor(Math.random() * 0x3fffffff) + 1;
const responseChannels = new Map();
function resourceName() {
    return GetCurrentResourceName();
}
function responseChannel(from) {
    const rfrom = RESPONSE_FROM[from];
    if (responseChannels.has(rfrom))
        return;
    const event = `${rfrom === "local" ? "__fxrpc:lres:" : "__fxrpc:res:"}${resourceName()}`;
    const { channel } = createChannel(event, { from: rfrom, args: RESPONSE_ARGS }, "Rpc", "response");
    channel.on((ctx, name, id, ok, ...values) => {
        const req = pending.get(id);
        if (req === undefined || req.name !== name)
            return;
        // a client answering a server request must be the client that was asked
        if (req.target !== undefined && ctx.source !== req.target) {
            return reject("Rpc", name, ctx.from, ctx.source, "response from another client");
        }
        pending.delete(id);
        if (!ok)
            return req.reject(new RpcError(values[0] === undefined ? "remote error" : String(values[0])));
        if (req.returns !== undefined) {
            const [valid, why] = req.returns(values);
            if (!valid) {
                reject("Rpc", name, ctx.from, ctx.source, `invalid response: ${why}`);
                return req.reject(new RpcError(`${name}: invalid response (${why})`));
            }
        }
        req.resolve(values);
    });
    responseChannels.set(rfrom, channel);
}
function isInfer(a) {
    return Array.isArray(a);
}
function isResult(_v) {
    return true;
}
function message(err) {
    return err instanceof Error ? err.message : String(err);
}
export class Rpc {
    name;
    from;
    #request;
    #check;
    #returns;
    #returnCount;
    #timeout;
    #handled = false;
    constructor(name, opts = {}) {
        if (typeof name !== "string" || name === "" || utf8Length(name) > 128) {
            throw new Error("fx.Rpc: name must be a non-empty string of at most 128 characters");
        }
        const reqOpts = { args: REQUEST_ARGS };
        if (opts.from !== undefined)
            reqOpts.from = opts.from;
        if (opts.rate !== undefined)
            reqOpts.rate = opts.rate;
        const { channel } = createChannel(`__fxrpc:${name}`, reqOpts, "Rpc", name);
        this.name = name;
        this.from = channel.from;
        this.#request = channel;
        this.#check = compileArgs(opts.args ?? ["..."], "Rpc", name);
        this.#returns = opts.returns !== undefined ? compileArgs(opts.returns, "Rpc", name) : undefined;
        this.#returnCount = opts.returns?.length;
        this.#timeout = opts.timeout ?? DEFAULT_TIMEOUT;
    }
    toString() {
        return `fx.Rpc(${this.name})`;
    }
    /** Registers the handler. One handler per RPC in this resource. */
    handle(fn) {
        if (typeof fn !== "function")
            throw new Error(`${this}:handle: expected a function`);
        if (this.#handled)
            throw new Error(`${this}:handle: this RPC already has a handler in this resource`);
        this.#handled = true;
        const off = this.#request.on((ctx, caller, id, ...raw) => {
            const [ok, why] = this.#check(raw);
            if (!ok) {
                reject("Rpc", this.name, ctx.from, ctx.source, why ?? "invalid arguments");
                return this.#respond(ctx, caller, id, false, [`invalid arguments: ${why}`]);
            }
            if (!isInfer(raw))
                return;
            let result;
            try {
                result = fn(ctx, ...raw);
            }
            catch (err) {
                return this.#respond(ctx, caller, id, false, [this.#failure(err)]);
            }
            if (isThenable(result)) {
                result.then((value) => this.#respond(ctx, caller, id, true, this.#toWire(value)), (err) => this.#respond(ctx, caller, id, false, [this.#failure(err)]));
                return;
            }
            this.#respond(ctx, caller, id, true, this.#toWire(result));
        });
        return () => {
            if (!this.#handled)
                return;
            this.#handled = false;
            off();
        };
    }
    /** Client -> server, or local. Resolves with the handler's result. */
    callAsync(...args) {
        try {
            if (this.from === "server") {
                throw new Error(`${this}:callAsync: a server -> client RPC is called with callOnAsync(player, ...)`);
            }
            if (this.from === "client" && side().isServer) {
                throw new Error(`${this}:callAsync: a client -> server RPC is called from the client`);
            }
            return this.#send("callAsync", undefined, args);
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    /** Server -> one client. Resolves with the client's result, checked against `returns`. */
    callOnAsync(player, ...args) {
        try {
            if (this.from !== "server" || !side().isServer) {
                throw new Error(`${this}:callOnAsync: only for an RPC from 'server', on the server`);
            }
            const id = targetId(player);
            if (id === undefined)
                throw new Error(`${this}:callOnAsync: invalid target ${describeTarget(player)}`);
            return this.#send("callOnAsync", id, args);
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    #toWire(result) {
        const n = this.#returnCount;
        if (n === 0)
            return [];
        if (n === 1)
            return [result];
        if (Array.isArray(result))
            return result;
        return result === undefined && n === undefined ? [] : [result];
    }
    #fromWire(values) {
        const n = this.#returnCount;
        const out = n === undefined ? values : n === 0 ? undefined : n === 1 ? values[0] : values;
        if (!isResult(out))
            throw new Error("unreachable");
        return out;
    }
    #failure(err) {
        // never send internal error details to a client
        if (this.from === "client") {
            const text = err instanceof Error ? (err.stack ?? err.message) : String(err);
            Logger.of("fx").child("Rpc").error("%s handler failed: %s", this.name, text);
            return isDebug() ? message(err) : "internal error";
        }
        return message(err);
    }
    #respond(ctx, caller, id, ok, values) {
        const payload = [this.name, id, ok, ...values];
        try {
            if (this.from === "client" && ctx.source !== undefined) {
                emitClient(`__fxrpc:res:${caller}`, ctx.source, payload);
            }
            else if (this.from === "server") {
                emitServer(`__fxrpc:res:${caller}`, payload);
            }
            else if (this.from === "local") {
                emitLocal(`__fxrpc:lres:${caller}`, payload);
            }
        }
        catch (err) {
            Logger.of("fx").child("Rpc").error("%s response failed: %s", this.name, message(err));
        }
    }
    #send(fnName, target, given) {
        const [ok, why] = this.#check(given);
        if (!ok)
            throw new Error(`${this}:${fnName}: ${why}`);
        responseChannel(this.from);
        nextId = nextId + 1;
        const id = nextId;
        return new Promise((resolve, rejectCall) => {
            const timeout = this.#timeout;
            const timer = setTimeout(() => {
                if (!pending.delete(id))
                    return;
                rejectCall(new TimeoutError(`${this.name}: no response after ${timeout} ms`, timeout));
            }, timeout);
            pending.set(id, {
                name: this.name,
                target,
                returns: this.#returns,
                resolve: (values) => {
                    clearTimeout(timer);
                    resolve(this.#fromWire(values));
                },
                reject: (err) => {
                    clearTimeout(timer);
                    rejectCall(err);
                },
            });
            const event = `__fxrpc:${this.name}`;
            const payload = [resourceName(), id, ...given];
            try {
                if (this.from === "client")
                    emitServer(event, payload);
                else if (this.from === "server" && target !== undefined)
                    emitClient(event, target, payload);
                else
                    emitLocal(event, payload);
            }
            catch (err) {
                clearTimeout(timer);
                pending.delete(id);
                throw err;
            }
        });
    }
}
