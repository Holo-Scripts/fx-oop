import { isDebug, Logger } from "./logger.js";
import { encodeArgs } from "./wire/encode.js";
import { rebuild } from "./wire/rebuild.js";
import { callGlobal } from "./wire/events.js";
import { addTask, DEFAULT_TIMEOUT, TimeoutError } from "./wait.js";
const call = callGlobal;
// Keys are typed by the caller, values are not checked at runtime.
function isValue(_v) {
    return true;
}
// Native values come back msgpack-decoded: entities and players set from Lua (ext 41 / 42) become wrappers.
function read(raw) {
    const v = rebuild(raw);
    return isValue(v) ? v : undefined;
}
const unreadable = new Set();
// A null with the key present means the JSON conversion dropped the value (entity, player, vector or quat).
function warnUnreadable(bag, key) {
    const id = `${bag}|${key}`;
    if (unreadable.has(id))
        return;
    const has = Reflect.get(globalThis, "StateBagHasKey");
    if (typeof has !== "function" || !has(bag, key))
        return;
    unreadable.add(id);
    logger().warn("states:get on %s key \"%s\" holds a value JavaScript cannot read (entity, player, vector or quat), store net ids, server ids or number arrays", bag, key);
}
function readKey(bag, key) {
    const raw = call("GetStateBagValue", bag, key);
    if (raw === null) {
        if (isDebug())
            warnUnreadable(bag, key);
        return undefined;
    }
    return read(raw);
}
// The JS runtime returns a BOOL native as 1 or 0, not as a boolean.
const isNetworked = (h) => Boolean(call("NetworkGetEntityIsNetworked", h));
const infos = new WeakMap();
function logger() {
    return Logger.of("fx").child("states");
}
function reasonRejected(info) {
    if (info.kind === "global")
        return "the global bag is server-only";
    if (info.kind === "player" && info.isLocal !== true)
        return "only the player itself can write its player bag";
    if (info.kind === "entity" && info.handle !== undefined && call("NetworkGetEntityOwner", info.handle) !== call("PlayerId")) {
        return "this client is not the network owner of the entity";
    }
    return undefined;
}
function warnIfRejected(bag, info, replicated) {
    if (IsDuplicityVersion() || !replicated || !isDebug())
        return;
    const why = reasonRejected(info);
    if (why !== undefined)
        logger().warn("states:set on %s will be rejected by the server: %s", bag, why);
}
// A one-element array is a single header byte (0x91) followed by the packed value.
function pack(value) {
    return encodeArgs([value]).subarray(1);
}
const CONSTRUCT = Symbol("fx.StateBag");
let make;
export class StateBag {
    bag;
    constructor(token, bag, info) {
        if (token !== CONSTRUCT)
            throw new Error("fx.StateBag: use States.entity, States.player or States.global");
        this.bag = bag;
        infos.set(this, info);
    }
    static {
        make = (bag, info) => new StateBag(CONSTRUCT, bag, info);
    }
    /**
     * `replicated` sends the value to every client (server, the default there) or to the server (client, local by default).
     * The server drops a client write unless the client owns the bag. Unlike this method, Lua's `:set` is never replicated
     * by default.
     */
    set(key, value, replicated) {
        const info = infos.get(this);
        const flag = replicated ?? Boolean(IsDuplicityVersion());
        if (info)
            warnIfRejected(this.bag, info, flag);
        const payload = pack(value);
        call("SetStateBagValue", this.bag, key, payload, payload.length, flag);
        return this;
    }
    /**
     * The runtime converts state bag values to JSON for JavaScript: an entity, a player, a vector or a quat set on a key
     * reads back as undefined. Store net ids, server ids or number arrays for keys that JavaScript must read.
     */
    get(key) {
        return readKey(this.bag, key);
    }
    /**
     * The native runs the handler before it stores the value: `deferred` waits one tick for the store (citizenfx/fivem#1304).
     *
     * The new value is delivered even for an entity, a player, a vector or a quat, but `old` is undefined for those values
     * (see {@link StateBag.get}).
     */
    on(key, fn, opts) {
        const deferred = opts?.deferred === true;
        let active = true;
        const run = (value, old, replicated) => {
            try {
                fn(value, old, replicated);
            }
            catch (e) {
                logger().error("states:on('%s') on %s handler error: %s", key, this.bag, e instanceof Error ? e.message : String(e));
            }
        };
        const cookie = call("AddStateBagChangeHandler", key, this.bag, (bagName, k, value, _reserved, replicated) => {
            if (!active)
                return;
            const old = readKey(bagName, k);
            const now = read(value);
            if (!deferred)
                return run(now, old, replicated);
            addTask(() => {
                if (active)
                    run(now, old, replicated);
                return true;
            });
        });
        return () => {
            if (!active)
                return;
            active = false;
            call("RemoveStateBagChangeHandler", cookie);
        };
    }
    /**
     * Resolves with the value of `key` as soon as it exists, or as soon as `predicate(value)` holds. Rejects with a TimeoutError.
     * A key already holding an entity, a player, a vector or a quat reads as undefined: this waits for the next change (see {@link StateBag.get}).
     */
    waitForAsync(key, timeoutMs, predicate) {
        return new Promise((resolve, reject) => {
            const pass = (v) => (predicate ? isValue(v) && predicate(v) : v !== undefined);
            const current = this.get(key);
            if (pass(current))
                return resolve(current);
            const ms = timeoutMs ?? DEFAULT_TIMEOUT;
            let off;
            let timer;
            const finish = () => {
                off?.();
                if (timer !== undefined)
                    clearTimeout(timer);
            };
            off = this.on(key, (value) => {
                try {
                    if (!pass(value))
                        return;
                }
                catch (e) {
                    finish();
                    return reject(e);
                }
                finish();
                resolve(value);
            });
            timer = setTimeout(() => {
                off?.();
                reject(new TimeoutError(`states:waitForAsync('${key}') on ${this.bag}: timed out after ${ms} ms`, ms));
            }, ms);
        });
    }
}
/** The bag name of an entity right now: it changes when a client entity gets its network id. */
export function entityBagName(handle) {
    if (IsDuplicityVersion() || isNetworked(handle))
        return `entity:${String(call("NetworkGetNetworkIdFromEntity", handle))}`;
    return `localEntity:${handle}`;
}
export function entity(e) {
    const h = e.handle;
    if (!IsDuplicityVersion() && isDebug() && !isNetworked(h)) {
        throw new Error(`${e.constructor.name}(${h}).states: entity is not networked (state bags require a networked entity)`);
    }
    const proxy = call("Entity", h);
    if (typeof proxy === "object" && proxy !== null)
        Reflect.get(proxy, "state"); // creates the entity's bag (EnsureEntityStateBag)
    return make(entityBagName(h), { kind: "entity", handle: h });
}
export function player(serverId, isLocal) {
    return make(`player:${serverId}`, isLocal === undefined ? { kind: "player" } : { kind: "player", isLocal });
}
export function global() {
    return make("global", { kind: "global" });
}
export function bagOf(b) {
    return b.bag;
}
