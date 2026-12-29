import { Handle } from "../handle.js";
import { Vector2 } from "../vector2.js";
import { Vector3 } from "../vector3.js";
import { Vector4 } from "../vector4.js";
import { Quat } from "../quat.js";
import { side } from "./side.js";
import { isExt } from "./rebuild.js";
import { packerOf } from "./registry.js";
const EXT_VECTOR2 = 20;
const EXT_VECTOR3 = 21;
const EXT_VECTOR4 = 22;
const EXT_QUAT = 23;
const EXT_ENTITY = 41;
const EXT_PLAYER = 42;
const INITIAL_SIZE = 256;
const MAX_KEPT_SIZE = 65536;
let buf = new Uint8Array(INITIAL_SIZE);
let view = new DataView(buf.buffer);
let len = 0;
// Only at the outermost encode: a packer re-enters with bytes already written.
function releaseIfLarge() {
    if (buf.length <= MAX_KEPT_SIZE)
        return;
    buf = new Uint8Array(INITIAL_SIZE);
    view = new DataView(buf.buffer);
}
function reserve(n) {
    if (len + n <= buf.length)
        return;
    let size = buf.length * 2;
    while (size < len + n)
        size *= 2;
    const next = new Uint8Array(size);
    next.set(buf.subarray(0, len));
    buf = next;
    view = new DataView(next.buffer);
}
function writeByte(b) {
    reserve(1);
    buf[len++] = b;
}
function writeU32Tagged(tag, n) {
    reserve(5);
    buf[len++] = tag;
    view.setUint32(len, n);
    len += 4;
}
// fixed-size header of a str / array / map / bin: `fix | n` up to `fixMax`, else the 8, 16 or 32 bit form (0: absent)
function writeSized(fix, fixMax, tag8, tag16, tag32, n) {
    if (n <= fixMax) {
        writeByte(fix | n);
    }
    else if (tag8 !== 0 && n <= 0xff) {
        reserve(2);
        buf[len++] = tag8;
        buf[len++] = n;
    }
    else if (n <= 0xffff) {
        reserve(3);
        buf[len++] = tag16;
        view.setUint16(len, n);
        len += 2;
    }
    else {
        writeU32Tagged(tag32, n);
    }
}
function writeInt(n) {
    if (n >= 0) {
        if (n <= 0x7f) {
            writeByte(n);
        }
        else if (n <= 0xff) {
            reserve(2);
            buf[len++] = 0xcc;
            buf[len++] = n;
        }
        else if (n <= 0xffff) {
            reserve(3);
            buf[len++] = 0xcd;
            view.setUint16(len, n);
            len += 2;
        }
        else {
            writeU32Tagged(0xce, n);
        }
    }
    else if (n >= -32) {
        writeByte(n & 0xff);
    }
    else if (n >= -128) {
        reserve(2);
        buf[len++] = 0xd0;
        buf[len++] = n & 0xff;
    }
    else if (n >= -32768) {
        reserve(3);
        buf[len++] = 0xd1;
        view.setInt16(len, n);
        len += 2;
    }
    else {
        reserve(5);
        buf[len++] = 0xd2;
        view.setInt32(len, n);
        len += 4;
    }
}
const TWO_32 = 4294967296;
// int64 / uint64 from two 32-bit halves: Lua reads them as integers, which a float64 would not be.
function writeInt64(n) {
    const hi = Math.floor(n / TWO_32);
    reserve(9);
    buf[len++] = n < 0 ? 0xd3 : 0xcf;
    view.setInt32(len, hi);
    view.setUint32(len + 4, n - hi * TWO_32);
    len += 8;
}
function writeNumber(n) {
    if (Number.isInteger(n) && !Object.is(n, -0)) {
        if (n >= -2147483648 && n <= 4294967295) {
            writeInt(n);
            return;
        }
        if (Number.isSafeInteger(n)) {
            writeInt64(n);
            return;
        }
    }
    reserve(9);
    buf[len++] = 0xcb;
    view.setFloat64(len, n);
    len += 8;
}
function isPair(hi, lo) {
    return (hi & 0xfc00) === 0xd800 && (lo & 0xfc00) === 0xdc00;
}
export function utf8Length(s) {
    let n = 0;
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        if (c < 0x80) {
            n += 1;
        }
        else if (c < 0x800) {
            n += 2;
        }
        else if (i + 1 < s.length && isPair(c, s.charCodeAt(i + 1))) {
            n += 4;
            i++;
        }
        else {
            n += 3;
        }
    }
    return n;
}
// A lone surrogate becomes U+FFFD, as a UTF-8 encoder does.
function writeUtf8(s) {
    for (let i = 0; i < s.length; i++) {
        let c = s.charCodeAt(i);
        if (c < 0x80) {
            buf[len++] = c;
        }
        else if (c < 0x800) {
            buf[len++] = 0xc0 | (c >> 6);
            buf[len++] = 0x80 | (c & 0x3f);
        }
        else {
            if (c >= 0xd800 && c <= 0xdfff) {
                if (i + 1 < s.length && isPair(c, s.charCodeAt(i + 1))) {
                    c = 0x10000 + ((c & 0x3ff) << 10) + (s.charCodeAt(i + 1) & 0x3ff);
                    i++;
                }
                else {
                    c = 0xfffd;
                }
            }
            if (c >= 0x10000) {
                buf[len++] = 0xf0 | (c >> 18);
                buf[len++] = 0x80 | ((c >> 12) & 0x3f);
            }
            else {
                buf[len++] = 0xe0 | (c >> 12);
            }
            buf[len++] = 0x80 | ((c >> 6) & 0x3f);
            buf[len++] = 0x80 | (c & 0x3f);
        }
    }
}
function writeString(s) {
    const n = utf8Length(s);
    writeSized(0xa0, 31, 0xd9, 0xda, 0xdb, n);
    reserve(n);
    writeUtf8(s);
}
function writeExtHeader(type, n) {
    const fix = n === 1 ? 0xd4 : n === 2 ? 0xd5 : n === 4 ? 0xd6 : n === 8 ? 0xd7 : n === 16 ? 0xd8 : 0;
    if (fix !== 0) {
        reserve(2);
        buf[len++] = fix;
    }
    else if (n <= 0xff) {
        reserve(2);
        buf[len++] = 0xc7;
        buf[len++] = n;
    }
    else if (n <= 0xffff) {
        reserve(3);
        buf[len++] = 0xc8;
        view.setUint16(len, n);
        len += 2;
    }
    else {
        writeU32Tagged(0xc9, n);
    }
    reserve(1);
    buf[len++] = type;
}
function writeExtText(type, n) {
    const text = String(n);
    writeExtHeader(type, text.length);
    reserve(text.length);
    for (let i = 0; i < text.length; i++)
        buf[len++] = text.charCodeAt(i);
}
function writeBytes(bytes) {
    reserve(bytes.length);
    buf.set(bytes, len);
    len += bytes.length;
}
// FiveM packs vector components as native-endian float32: little-endian on every supported host.
function writeFloats(type, a, b, c, d) {
    const n = d !== undefined ? 4 : c !== undefined ? 3 : 2;
    writeExtHeader(type, n * 4);
    reserve(n * 4);
    view.setFloat32(len, a, true);
    view.setFloat32(len + 4, b, true);
    if (c !== undefined)
        view.setFloat32(len + 8, c, true);
    if (d !== undefined)
        view.setFloat32(len + 12, d, true);
    len += n * 4;
}
function writeHandle(h) {
    const b = side();
    const netId = b.netIdOf(h);
    if (netId !== undefined) {
        // A local entity has no network id: sending it would deliver another entity, or none.
        if (!b.isServer && !b.isNetworked(h)) {
            throw new Error(`${h.constructor.name}(${h.handle}) is not networked: it cannot be sent through msgpack (ext 41 carries a network id)`);
        }
        writeExtText(EXT_ENTITY, netId);
        return;
    }
    const serverId = b.serverIdOf(h);
    if (serverId !== undefined) {
        writeExtText(EXT_PLAYER, serverId);
        return;
    }
    writeNumber(h.handle);
}
function writeMap(o) {
    let count = 0;
    for (const k in o) {
        if (Object.prototype.hasOwnProperty.call(o, k) && Reflect.get(o, k) !== undefined)
            count++;
    }
    writeSized(0x80, 15, 0, 0xde, 0xdf, count);
    for (const k in o) {
        if (!Object.prototype.hasOwnProperty.call(o, k))
            continue;
        const item = Reflect.get(o, k);
        if (item === undefined)
            continue;
        writeString(k);
        writeValue(item);
    }
}
// Only the exact shape FiveM hands to a handler counts as an ext; any other object with these fields is a map.
function isExactExt(v) {
    if (!isExt(v) || !Number.isInteger(v.type) || v.type < -128 || v.type > 127)
        return false;
    let keys = 0;
    for (const k in v) {
        if (Object.prototype.hasOwnProperty.call(v, k))
            keys++;
    }
    return keys === 2;
}
function writeRegistered(v) {
    const packer = packerOf(v);
    if (packer === undefined)
        return false;
    const payload = packer.pack(v);
    writeExtHeader(packer.id, payload.length);
    writeBytes(payload);
    return true;
}
function writeValue(v) {
    switch (typeof v) {
        case "undefined":
            writeByte(0xc0);
            return;
        case "boolean":
            writeByte(v ? 0xc3 : 0xc2);
            return;
        case "number":
            writeNumber(v);
            return;
        case "string":
            writeString(v);
            return;
        case "object":
            break;
        default:
            throw new Error(`fx: cannot send a value of type ${typeof v}`);
    }
    if (v === null) {
        writeByte(0xc0);
    }
    else if (Array.isArray(v)) {
        writeSized(0x90, 15, 0, 0xdc, 0xdd, v.length);
        for (let i = 0; i < v.length; i++)
            writeValue(v[i]);
    }
    else if (v instanceof Handle) {
        writeHandle(v);
    }
    else if (v instanceof Vector3) {
        writeFloats(EXT_VECTOR3, v.x, v.y, v.z);
    }
    else if (v instanceof Vector2) {
        writeFloats(EXT_VECTOR2, v.x, v.y);
    }
    else if (v instanceof Vector4) {
        writeFloats(EXT_VECTOR4, v.x, v.y, v.z, v.w);
    }
    else if (v instanceof Quat) {
        writeFloats(EXT_QUAT, v.x, v.y, v.z, v.w);
    }
    else if (writeRegistered(v)) {
        return;
    }
    else if (v instanceof Uint8Array) {
        writeSized(0, -1, 0xc4, 0xc5, 0xc6, v.length);
        writeBytes(v);
    }
    else if (isExactExt(v)) {
        writeExtHeader(v.type, v.buffer.length);
        writeBytes(v.buffer);
    }
    else {
        writeMap(v);
    }
}
/** A msgpack array of `args`. Entities and players travel as ext 41 / 42, a `Vector2`, `Vector3`, `Vector4` and `Quat` as ext 20 to 23. */
export function encodeArgs(args) {
    len = 0;
    try {
        writeSized(0x90, 15, 0, 0xdc, 0xdd, args.length);
        for (let i = 0; i < args.length; i++)
            writeValue(args[i]);
        return buf.slice(0, len);
    }
    finally {
        len = 0;
        releaseIfLarge();
    }
}
/** The values written one after another, with no array header: the payload of a define type. Safe to call from a packer. */
export function encodeValues(values) {
    const start = len;
    try {
        for (let i = 0; i < values.length; i++)
            writeValue(values[i]);
        return buf.slice(start, len);
    }
    finally {
        len = start;
        if (start === 0)
            releaseIfLarge();
    }
}
/** One own-property map of `o`, the payload of a define type without `fields` or `key`. Safe to call from a packer. */
export function encodeMap(o) {
    const start = len;
    try {
        writeMap(o);
        return buf.slice(start, len);
    }
    finally {
        len = start;
        if (start === 0)
            releaseIfLarge();
    }
}
