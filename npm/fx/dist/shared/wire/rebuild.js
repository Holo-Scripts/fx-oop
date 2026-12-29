import { Vector2 } from "../vector2.js";
import { Vector3 } from "../vector3.js";
import { Vector4 } from "../vector4.js";
import { Quat } from "../quat.js";
import { side } from "./side.js";
import { unpackerOf } from "./registry.js";
export function isExt(v) {
    return typeof v === "object" && v !== null
        && "type" in v && typeof v.type === "number"
        && "buffer" in v && v.buffer instanceof Uint8Array;
}
// Lua accepts positive integers only (-1 would target everyone).
function parseId(bytes) {
    if (bytes.length === 0 || bytes.length > 15)
        return undefined;
    let n = 0;
    for (let i = 0; i < bytes.length; i++) {
        const d = bytes[i] - 48;
        if (d < 0 || d > 9)
            return undefined;
        n = n * 10 + d;
    }
    return n > 0 ? n : undefined;
}
function floats(bytes, count) {
    if (bytes.length !== count * 4)
        return undefined;
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
    const out = [];
    for (let i = 0; i < count; i++)
        out.push(dv.getFloat32(i * 4, true));
    return out;
}
/** The value an ext stands for: an fx wrapper, a vector, a registered type, or the ext itself when unknown. */
export function fromExt(e) {
    const custom = unpackerOf(e.type);
    if (custom !== undefined)
        return custom(e.buffer);
    switch (e.type) {
        case 41: {
            const id = parseId(e.buffer);
            return id === undefined ? undefined : side().entityFromNetId(id);
        }
        case 42: {
            const id = parseId(e.buffer);
            return id === undefined ? undefined : side().playerFromServerId(id);
        }
        case 20: {
            const f = floats(e.buffer, 2);
            return f === undefined ? e : new Vector2(f[0], f[1]);
        }
        case 21: {
            const f = floats(e.buffer, 3);
            return f === undefined ? e : new Vector3(f[0], f[1], f[2]);
        }
        case 22: {
            const f = floats(e.buffer, 4);
            return f === undefined ? e : new Vector4(f[0], f[1], f[2], f[3]);
        }
        case 23: {
            const f = floats(e.buffer, 4);
            return f === undefined ? e : new Quat(f[3], f[0], f[1], f[2]);
        }
        default:
            return e;
    }
}
function isPlain(v) {
    const proto = Object.getPrototypeOf(v);
    return proto === Object.prototype || proto === null;
}
export function rebuild(v) {
    if (typeof v !== "object" || v === null)
        return v;
    if (isExt(v))
        return fromExt(v);
    if (Array.isArray(v)) {
        let out;
        for (let i = 0; i < v.length; i++) {
            const item = v[i];
            const r = rebuild(item);
            if (r !== item && out === undefined)
                out = v.slice();
            if (out !== undefined)
                out[i] = r;
        }
        return out ?? v;
    }
    if (v instanceof Uint8Array || !isPlain(v))
        return v;
    let out;
    for (const k of Object.keys(v)) {
        const item = Reflect.get(v, k);
        const r = rebuild(item);
        if (r !== item) {
            if (out === undefined)
                out = { ...v };
            out[k] = r;
        }
    }
    return out ?? v;
}
export function rebuildArgs(args) {
    return rebuild(args);
}
