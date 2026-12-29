import { Handle } from "./handle.js";
import { isDebug, Logger } from "./logger.js";
import { args as compileList } from "./schema.js";
import { emitClient, emitClientEach, emitLocal, emitServer, listen } from "./wire/events.js";
import { side } from "./wire/side.js";
const FROM = ["client", "server", "local"];
const LOG_GAP_MS = 2000;
const SWEEP_MIN = 256;
let resolver = (src) => (side().isServer ? side().defaultPlayer(src) : undefined);
const rejectHooks = [];
const lastLog = new Map();
const suppressed = new Map();
const states = new WeakMap();
const rateMaps = [];
let dropListening = false;
function stateOfChannel(ch) {
    const st = states.get(ch);
    if (st === undefined)
        throw new Error("fx.Channel: state missing");
    return st;
}
function watchDrops(hits) {
    rateMaps.push(hits);
    if (dropListening || !side().isServer)
        return;
    dropListening = true;
    listen("playerDropped", false, (src) => {
        if (src === undefined)
            return;
        for (const m of rateMaps)
            m.delete(src);
    });
}
/** Test hook: the event mocks are recreated per test, so the shared listener must be registered again. */
export function resetRateLimitsForTests() {
    rateMaps.length = 0;
    dropListening = false;
}
function limiter(rate) {
    const max = rate[0];
    const window = rate[1] ?? 1000;
    const hits = new Map();
    let sweepAt = SWEEP_MIN;
    watchDrops(hits);
    return (src) => {
        const now = GetGameTimer();
        const h = hits.get(src);
        if (h === undefined || now - h[0] >= window) {
            // Amortized O(1): sweep expired windows only when the map doubled since the last sweep.
            if (h === undefined && hits.size >= sweepAt) {
                for (const [id, entry] of hits) {
                    if (now - entry[0] >= window)
                        hits.delete(id);
                }
                sweepAt = Math.max(SWEEP_MIN, hits.size * 2);
            }
            hits.set(src, [now, 1]);
            return true;
        }
        h[1] = h[1] + 1;
        return h[1] <= max;
    };
}
/** Origin of the event being handled, from the `source` that `listen` read on entry. */
export function origin(source) {
    if (source !== undefined && source > 0) {
        return side().isServer ? { from: "client", src: source } : { from: "server" };
    }
    return { from: "local" };
}
export function resolvePlayer(src) {
    return resolver(src);
}
export function reject(kind, name, from, src, reason) {
    const now = GetGameTimer();
    const last = lastLog.get(name);
    if (isDebug() || last === undefined || now - last > LOG_GAP_MS) {
        const more = suppressed.get(name);
        const extra = more !== undefined ? ` (+${more} more)` : "";
        const where = src !== undefined ? ` ${src}` : "";
        Logger.of("fx").child(kind).warn("%s rejected from %s%s: %s%s", name, from, where, reason, extra);
        lastLog.set(name, now);
        suppressed.delete(name);
    }
    else {
        suppressed.set(name, (suppressed.get(name) ?? 0) + 1);
    }
    if (rejectHooks.length === 0)
        return;
    const info = { kind, name, from, reason };
    if (src !== undefined) {
        info.source = src;
        info.player = resolver(src);
    }
    for (const hook of rejectHooks.slice()) {
        try {
            hook(info);
        }
        catch (err) {
            console.log(`^1[fx] onReject hook error: ${String(err)}^0`);
        }
    }
}
function sourceOf(t) {
    if (typeof t !== "object" || t === null)
        return undefined;
    const source = Reflect.get(t, "source");
    return typeof source === "number" ? source : undefined;
}
/** A single client: a server id above 0, or a player wrapper. -1 (everyone) goes through emitAll only. */
export function targetId(t) {
    const id = typeof t === "number" ? t : (side().serverIdOf(t) ?? sourceOf(t));
    return id !== undefined && Number.isInteger(id) && id > 0 ? id : undefined;
}
export function compileArgs(list, kind, name) {
    try {
        return compileList(list);
    }
    catch (err) {
        throw new Error(`fx.${kind}(${name}): ${err instanceof Error ? err.message : String(err)}`);
    }
}
export function describeTarget(t) {
    if (t instanceof Handle)
        return `entity(${t.handle})`;
    if (typeof t === "object" && t !== null && Reflect.has(t, "source"))
        return `{ source = ${String(Reflect.get(t, "source"))} }`;
    return String(t);
}
function isArgs(a) {
    return Array.isArray(a);
}
let pending;
export function isThenable(v) {
    return typeof v === "object" && v !== null && typeof Reflect.get(v, "then") === "function";
}
function logHandlerError(kind, label, err) {
    const text = err instanceof Error ? (err.stack ?? err.message) : String(err);
    Logger.of("fx").child(kind).error("%s handler error: %s", label, text);
}
export class Channel {
    name;
    from;
    #state;
    #handlers;
    #off;
    constructor(name, opts = {}) {
        const p = pending;
        pending = undefined;
        const kind = p?.kind ?? "Channel";
        const label = p?.label ?? name;
        if (typeof name !== "string" || name === "")
            throw new Error(`fx.${kind}: name must be a non-empty string`);
        const from = opts.from ?? "local";
        if (!FROM.includes(from))
            throw new Error(`fx.${kind}(${name}): from must be 'client', 'server' or 'local'`);
        const rate = opts.rate;
        if (rate !== undefined) {
            const shape = rate;
            const [count, win] = Array.isArray(shape) ? rate : [];
            if (!Array.isArray(shape) || !Number.isInteger(count) || (count ?? 0) < 1 || (win !== undefined && !(typeof win === "number" && win > 0))) {
                throw new Error(`fx.${kind}(${label}): rate must be { count, windowMs } (count an integer above 0)`);
            }
        }
        this.name = name;
        this.from = from;
        this.#state = {
            label,
            kind,
            check: compileArgs(opts.args ?? ["..."], kind, label),
            allow: rate !== undefined ? limiter(rate) : undefined,
        };
        states.set(this, this.#state);
    }
    /**
     * Chooses what `ctx.player` is for an event from a client, `Player` by default. Declare its type once:
     * ```ts
     * declare module "@holoscripts/fx/server" {
     *   interface ChannelTypes { player: Account }
     * }
     * Channel.setPlayerResolver((source) => accounts.get(source));
     * ```
     */
    static setPlayerResolver(fn) {
        if (typeof fn !== "function")
            throw new Error("fx.Channel.setPlayerResolver: expected a function");
        resolver = fn;
    }
    /** Called for every rejected event or RPC of this resource. */
    static onReject(fn) {
        if (typeof fn !== "function")
            throw new Error("fx.Channel.onReject: expected a function");
        rejectHooks.push(fn);
        return () => {
            const i = rejectHooks.lastIndexOf(fn);
            if (i >= 0)
                rejectHooks.splice(i, 1);
        };
    }
    toString() {
        return `fx.Channel(${this.name})`;
    }
    /** Registers a handler. Returns a function that removes it. */
    on(fn) {
        if (typeof fn !== "function")
            throw new Error(`${this}:on: expected a function`);
        if (!this.#receives()) {
            const where = this.from === "client" ? "server" : "client";
            throw new Error(`${this}:on: a channel from '${this.from}' is received on the ${where}`);
        }
        const h = (ctx, a) => {
            if (isArgs(a))
                return fn(ctx, ...a);
            return undefined;
        };
        let list = this.#handlers;
        if (list === undefined) {
            list = [];
            this.#handlers = list;
            this.#off = listen(this.name, this.from !== "local", (src, a) => this.#dispatch(src, a));
        }
        list.push(h);
        return () => {
            const cur = this.#handlers;
            if (cur === undefined)
                return;
            const i = cur.lastIndexOf(h);
            if (i >= 0)
                cur.splice(i, 1);
            if (cur.length === 0 && this.#handlers === cur) {
                this.#off?.();
                this.#handlers = undefined;
                this.#off = undefined;
            }
        };
    }
    /** Local channel (same side, every resource), or client -> server. Arguments are checked first. */
    emit(...args) {
        this.#checkOut("emit", args);
        if (this.from === "local")
            return emitLocal(this.name, args);
        if (this.from === "client" && !side().isServer)
            return emitServer(this.name, args);
        const how = this.from === "server" ? "emitTo / emitAll (server)" : "emit on the client";
        throw new Error(`${this}:emit: a channel from '${this.from}' is sent with ${how}`);
    }
    /** Server -> one client, or a list of clients (players or server ids). */
    emitTo(target, ...args) {
        if (this.from !== "server" || !side().isServer) {
            throw new Error(`${this}:emitTo: only for a channel from 'server', on the server`);
        }
        this.#checkOut("emitTo", args);
        const id = targetId(target);
        if (id !== undefined)
            return emitClient(this.name, id, args);
        if (Array.isArray(target)) {
            const ids = [];
            for (let i = 0; i < target.length; i++) {
                const one = targetId(target[i]);
                if (one === undefined)
                    throw new Error(`${this}:emitTo: invalid target #${i + 1} (${describeTarget(target[i])})`);
                ids.push(one);
            }
            emitClientEach(this.name, ids, args);
            return;
        }
        throw new Error(`${this}:emitTo: invalid target ${describeTarget(target)} (expected a player, a server id above 0 or a list)`);
    }
    /** Server -> every client. */
    emitAll(...args) {
        if (this.from !== "server" || !side().isServer) {
            throw new Error(`${this}:emitAll: only for a channel from 'server', on the server`);
        }
        this.#checkOut("emitAll", args);
        emitClient(this.name, -1, args);
    }
    #receives() {
        if (this.from === "local")
            return true;
        return this.from === "client" ? side().isServer : !side().isServer;
    }
    #checkOut(fnName, args) {
        const [ok, why] = this.#state.check(args);
        if (!ok)
            throw new Error(`${this}:${fnName}: ${why}`);
    }
    #dispatch(source, raw) {
        const { label, kind, check, allow } = this.#state;
        const { from, src } = origin(source);
        if (from !== this.from)
            return reject(kind, label, from, src, `not allowed from ${from}`);
        if (allow !== undefined && src !== undefined && !allow(src))
            return reject(kind, label, from, src, "rate limit");
        const args = raw.map((v) => (v === null ? undefined : v));
        const [ok, why] = check(args);
        if (!ok)
            return reject(kind, label, from, src, why ?? "invalid arguments");
        const ctx = { name: label, from };
        if (src !== undefined) {
            ctx.source = src;
            ctx.player = resolver(src);
        }
        if (from === "local" && typeof GetInvokingResource === "function") {
            const res = GetInvokingResource();
            if (typeof res === "string")
                ctx.resource = res;
        }
        for (const h of (this.#handlers ?? []).slice()) {
            try {
                const result = h(ctx, args);
                if (isThenable(result))
                    result.then(undefined, (err) => logHandlerError(kind, label, err));
            }
            catch (err) {
                logHandlerError(kind, label, err);
            }
        }
    }
}
/** For Rpc: a channel declared as `kind`, showing `label` in rejects. */
export function createChannel(name, opts, kind, label) {
    pending = { kind, label };
    try {
        const channel = new Channel(name, opts);
        return { channel, state: stateOfChannel(channel), reject };
    }
    finally {
        pending = undefined;
    }
}
