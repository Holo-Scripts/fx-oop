import { decodeValues } from "./wire/decode.js";
import { encodeArgs, encodeValues } from "./wire/encode.js";
import { fromExt, rebuildArgs } from "./wire/rebuild.js";
import { addMatcher, addPacker, addUnpacker } from "./wire/registry.js";
import { side } from "./wire/side.js";
/** Extension ids FiveM keeps for itself. */
export const ids = Object.freeze({
    FUNCREF: 10,
    LOCALFUNCREF: 11,
    VECTOR2: 20,
    VECTOR3: 21,
    VECTOR4: 22,
    QUATERNION: 23,
    ENTITY: 41,
    PLAYER: 42,
});
const reserved = new Map(Object.entries(ids).map(([name, id]) => [id, name]));
const owners = new Map();
const typeByName = new Map();
const infoByClass = new Map();
/** Classes made by `define` and `Namespace.define`, by name: what `Schema` string specs resolve against. */
export const types = typeByName;
function checkId(fn, id, force) {
    if (!Number.isInteger(id))
        throw new Error(`fx.msgpack.${fn}: id must be an integer, got ${String(id)}`);
    if (id < 0 || id > 127) {
        throw new Error(`fx.msgpack.${fn}: id ${id} out of 0..127 (negative ids are reserved by the MessagePack spec)`);
    }
    if (force === true)
        return;
    const fivem = reserved.get(id);
    if (fivem !== undefined)
        throw new Error(`fx.msgpack.${fn}: id ${id} is used by FiveM (${fivem})`);
    const owner = owners.get(id);
    if (owner !== undefined)
        throw new Error(`fx.msgpack.${fn}: id ${id} is already registered by ${owner}`);
}
// "__proto__" must become an own property, not the prototype
function put(o, k, v) {
    Object.defineProperty(o, k, { value: v, enumerable: true, writable: true, configurable: true });
}
function parse(payload) {
    try {
        return decodeValues(payload, fromExt);
    }
    catch {
        return undefined;
    }
}
// Above 0 while a local round trip decodes: nothing there comes from a client.
let localDecodes = 0;
// `source` is the sender's id while the handlers of a client net event run (it is not set for state bag handlers)
function fromClient() {
    return localDecodes === 0 && side().isServer && typeof Reflect.get(globalThis, "source") === "number";
}
function isPlainObject(v) {
    if (typeof v !== "object" || v === null)
        return false;
    const proto = Object.getPrototypeOf(v);
    return proto === Object.prototype || proto === null;
}
function checkOptions(fn, options) {
    const { name, fields, key, resolve } = options;
    if (typeof name !== "string")
        throw new Error(`fx.msgpack.${fn}: name (string) is required`);
    if (fields !== undefined) {
        if (key !== undefined) {
            throw new Error(`fx.msgpack.${fn}(${name}): fields and key cannot be combined (a reference only sends its key)`);
        }
        if (!Array.isArray(fields) || fields.length === 0) {
            throw new Error(`fx.msgpack.${fn}(${name}): fields must be a non-empty list of names`);
        }
        fields.forEach((f, i) => {
            if (typeof f !== "string")
                throw new Error(`fx.msgpack.${fn}(${name}): fields[${i + 1}] must be a string`);
            if (f === "__proto__")
                throw new Error(`fx.msgpack.${fn}(${name}): field name '${f}' is reserved`);
        });
    }
    if (key !== undefined && (typeof key !== "string" || key === "__proto__")) {
        throw new Error(`fx.msgpack.${fn}(${name}): key must be a field name`);
    }
    if (resolve !== undefined && (key === undefined || typeof resolve !== "function")) {
        throw new Error(`fx.msgpack.${fn}(${name}): resolve needs a key and must be a function`);
    }
}
function build(fn, ctor, options) {
    checkOptions(fn, options);
    const { name, fields, key, defaults, onDecode, resolve } = options;
    const proto = Reflect.get(ctor, "prototype");
    if (typeof proto !== "object" || proto === null)
        throw new Error(`fx.msgpack.${fn}(${name}): expected a class`);
    if (infoByClass.has(ctor))
        throw new Error(`fx.msgpack.${fn}(${name}): this class is already defined`);
    const fill = (o) => {
        if (defaults !== undefined) {
            for (const [k, v] of Object.entries(defaults))
                if (Reflect.get(o, k) === undefined)
                    put(o, k, v);
        }
        return o;
    };
    const info = { name };
    if (key !== undefined) {
        const cache = new Map();
        const sweep = new FinalizationRegistry((k) => {
            if (cache.get(k)?.deref() === undefined)
                cache.delete(k);
        });
        const get = (k) => {
            if (resolve !== undefined)
                return resolve(k);
            const hit = cache.get(k)?.deref();
            if (hit !== undefined)
                return hit;
            const o = Object.create(proto);
            put(o, key, k);
            fill(o);
            cache.set(k, new WeakRef(o));
            sweep.register(o, k);
            if (onDecode !== undefined)
                onDecode(o);
            return o;
        };
        info.get = get;
        return {
            proto,
            info,
            valuesOf: (v) => [Reflect.get(v, key)],
            refusesClient: () => options.fromClient !== true && fromClient(),
            decode(values) {
                const k = values[0];
                if (typeof k === "string" || (typeof k === "number" && !Number.isNaN(k)))
                    return get(k);
                return undefined;
            },
        };
    }
    const finish = (o) => {
        fill(o);
        if (onDecode !== undefined)
            onDecode(o);
        return o;
    };
    if (fields !== undefined) {
        return {
            proto,
            info,
            valuesOf: (v) => fields.map((f) => Reflect.get(v, f)),
            refusesClient: () => false,
            decode(values) {
                const o = Object.create(proto);
                fields.forEach((f, i) => put(o, f, values[i]));
                return finish(o);
            },
        };
    }
    return {
        proto,
        info,
        valuesOf: (v) => [{ ...v }],
        refusesClient: () => false,
        decode(values) {
            const o = Object.create(proto);
            const t = values[0];
            if (isPlainObject(t))
                for (const k of Object.keys(t))
                    put(o, k, t[k]);
            return finish(o);
        },
    };
}
function remember(ctor, built) {
    infoByClass.set(ctor, built.info);
    typeByName.set(built.info.name, ctor);
}
/**
 * Makes `ctor` travel through events, channels, RPCs and state bag handlers as itself: the other side receives an
 * instance of the same class, with its methods. The wire format is the one of `fx.msgpack.define` in Lua, so both
 * runtimes exchange these values.
 * ```ts
 * class Money { constructor(public cents: number, public currency = "EUR") {} }
 * Msgpack.define(Money, { id: 90, name: "Money", fields: ["cents", "currency"], defaults: { currency: "EUR" } });
 * ```
 */
export function define(ctor, options) {
    if (typeof options !== "object" || options === null)
        throw new Error("fx.msgpack.define: expected a definition table");
    checkId("define", options.id, options.force);
    const built = build("define", ctor, options);
    const id = options.id;
    addPacker(built.proto, { id, pack: (v) => encodeValues(built.valuesOf(v)) });
    addUnpacker(id, (payload) => {
        if (built.refusesClient())
            return undefined;
        const values = parse(payload);
        return values === undefined ? undefined : built.decode(values);
    });
    owners.set(id, options.name);
    remember(ctor, built);
}
/** One extension id shared by many classes, for when 128 ids are not enough or a family of types belongs together. */
export function namespace(options) {
    if (typeof options !== "object" || options === null || typeof options.name !== "string") {
        throw new Error("fx.msgpack.namespace: expected { id: integer, name: string }");
    }
    checkId("namespace", options.id, options.force);
    const { id, name } = options;
    const subs = new Map();
    addUnpacker(id, (payload) => {
        const values = parse(payload);
        if (values === undefined)
            return undefined;
        const sub = values[0];
        const entry = typeof sub === "number" ? subs.get(sub) : undefined;
        if (entry === undefined || entry.refusesClient())
            return undefined;
        return entry.decode(values.slice(1));
    });
    owners.set(id, name);
    return {
        id,
        name,
        define(sub, ctor, typeOptions) {
            if (!Number.isInteger(sub) || sub < 0) {
                throw new Error(`${name}.define: sub id must be a non-negative integer, got ${String(sub)}`);
            }
            const taken = subs.get(sub);
            if (taken !== undefined)
                throw new Error(`${name}.define: sub id ${sub} is already used by ${taken.name}`);
            if (typeof typeOptions !== "object" || typeOptions === null)
                throw new Error(`${name}.define: expected a definition table`);
            const built = build(`namespace(${name}).define`, ctor, typeOptions);
            addPacker(built.proto, { id, pack: (v) => encodeValues([sub, ...built.valuesOf(v)]) });
            subs.set(sub, { name: typeOptions.name, decode: built.decode, refusesClient: built.refusesClient });
            remember(ctor, built);
        },
    };
}
/** Registers an extension whose payload bytes you write and read yourself. */
export function extend(extension) {
    checkId("extend", extension.id, extension.force);
    if (typeof extension.pack !== "function" || typeof extension.unpack !== "function") {
        throw new Error("fx.msgpack.extend: pack and unpack functions are required");
    }
    addMatcher({
        is: (v) => extension.is(v),
        packer: {
            id: extension.id,
            pack(v) {
                if (!extension.is(v))
                    throw new Error(`fx.msgpack.extend(${extension.name}): value does not match the extension`);
                return extension.pack(v);
            },
        },
    });
    addUnpacker(extension.id, (payload) => extension.unpack(payload));
    owners.set(extension.id, extension.name);
}
/**
 * The instance of a reference type (`define` with `key`) for `key`: the cached one while it is alive, else the one
 * `resolve` returns. Throws when `ctor` is not a reference type.
 */
export function get(ctor, key) {
    const info = infoByClass.get(ctor);
    if (info?.get === undefined)
        throw new Error(`fx.msgpack.get: ${ctor.name} is not a reference type (define it with a key)`);
    const found = info.get(key);
    return found instanceof ctor ? found : undefined;
}
/** Encodes `args` like an event payload and decodes them back: what the other side of an event receives. */
export function roundTrip(...args) {
    const [decoded] = decodeValues(encodeArgs(args), (e) => e);
    localDecodes = localDecodes + 1;
    try {
        return rebuildArgs(Array.isArray(decoded) ? decoded : []);
    }
    finally {
        localDecodes = localDecodes - 1;
    }
}
/**
 * Converts the values a raw `on` / `onNet` handler receives into fx values: wrappers, vectors and `define` instances.
 * fx listeners (`Channel`, `Rpc`, `Events`) do this themselves. Call it synchronously at the top of the handler:
 * on the server, reference types read the sender (`source`), which is not set after an `await`.
 * ```ts
 * onNet("shop:open", (...raw: unknown[]) => {
 *   const [vehicle, price] = Msgpack.rebuild(...raw);
 *   void openAsync(vehicle, price);
 * });
 * ```
 */
export function rebuild(...args) {
    return rebuildArgs(args);
}
