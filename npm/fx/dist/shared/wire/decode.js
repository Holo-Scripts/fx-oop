const MAX_DEPTH = 64;
const TWO_32 = 4294967296;
// Depth of the ext being decoded: payloads nested in an ext continue the count instead of restarting it.
let extDepth = 0;
class Reader {
    bytes;
    onExt;
    pos = 0;
    view;
    constructor(bytes, onExt) {
        this.bytes = bytes;
        this.onExt = onExt;
        this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
    }
    get done() {
        return this.pos >= this.bytes.length;
    }
    need(n) {
        if (this.pos + n > this.bytes.length)
            throw new RangeError("msgpack: truncated payload");
    }
    u8() {
        this.need(1);
        return this.view.getUint8(this.pos++);
    }
    u16() {
        this.need(2);
        const v = this.view.getUint16(this.pos);
        this.pos += 2;
        return v;
    }
    u32() {
        this.need(4);
        const v = this.view.getUint32(this.pos);
        this.pos += 4;
        return v;
    }
    num(n, read) {
        this.need(n);
        const v = read(this.pos);
        this.pos += n;
        return v;
    }
    take(n) {
        this.need(n);
        const out = this.bytes.slice(this.pos, this.pos + n);
        this.pos += n;
        return out;
    }
    window(n) {
        this.need(n);
        const out = this.bytes.subarray(this.pos, this.pos + n);
        this.pos += n;
        return out;
    }
    str(n) {
        this.need(n);
        const b = this.bytes;
        const end = this.pos + n;
        let out = "";
        while (this.pos < end) {
            const c = b[this.pos++];
            let cp = c;
            let extra = 0;
            if (c >= 0xf8 || (c >= 0x80 && c < 0xc0)) {
                out += "\ufffd";
                continue;
            }
            if (c >= 0xf0) {
                cp = c & 0x07;
                extra = 3;
            }
            else if (c >= 0xe0) {
                cp = c & 0x0f;
                extra = 2;
            }
            else if (c >= 0xc0) {
                cp = c & 0x1f;
                extra = 1;
            }
            if (this.pos + extra > end) {
                out += "\ufffd";
                this.pos = end;
                break;
            }
            for (let i = 0; i < extra; i++)
                cp = (cp << 6) | (b[this.pos++] & 0x3f);
            out += String.fromCodePoint(cp > 0x10ffff ? 0xfffd : cp);
        }
        return out;
    }
    array(n, depth) {
        const out = [];
        for (let i = 0; i < n; i++)
            out.push(this.value(depth + 1));
        return out;
    }
    map(n, depth) {
        const out = {};
        for (let i = 0; i < n; i++) {
            const k = String(this.value(depth + 1));
            const v = this.value(depth + 1);
            // "__proto__" would assign the prototype of the object, not a key
            if (k === "__proto__")
                Object.defineProperty(out, k, { value: v, enumerable: true, writable: true, configurable: true });
            else
                out[k] = v;
        }
        return out;
    }
    ext(n, depth) {
        if (depth + 1 > MAX_DEPTH)
            throw new RangeError("msgpack: nesting too deep");
        this.need(1);
        const type = this.view.getInt8(this.pos++);
        const buffer = this.window(n);
        const outer = extDepth;
        extDepth = depth + 1;
        try {
            return this.onExt({ type, buffer });
        }
        finally {
            extDepth = outer;
        }
    }
    int64(signed) {
        this.need(8);
        const hi = signed ? this.view.getInt32(this.pos) : this.view.getUint32(this.pos);
        const lo = this.view.getUint32(this.pos + 4);
        this.pos += 8;
        return hi * TWO_32 + lo;
    }
    value(depth = 0) {
        if (depth > MAX_DEPTH)
            throw new RangeError("msgpack: nesting too deep");
        const t = this.u8();
        if (t <= 0x7f)
            return t;
        if (t >= 0xe0)
            return t - 256;
        if (t >= 0xa0 && t <= 0xbf)
            return this.str(t & 0x1f);
        if (t >= 0x90 && t <= 0x9f)
            return this.array(t & 0x0f, depth);
        if (t >= 0x80 && t <= 0x8f)
            return this.map(t & 0x0f, depth);
        switch (t) {
            case 0xc0:
                return undefined;
            case 0xc2:
                return false;
            case 0xc3:
                return true;
            case 0xc4:
                return this.take(this.u8());
            case 0xc5:
                return this.take(this.u16());
            case 0xc6:
                return this.take(this.u32());
            case 0xc7:
                return this.ext(this.u8(), depth);
            case 0xc8:
                return this.ext(this.u16(), depth);
            case 0xc9:
                return this.ext(this.u32(), depth);
            case 0xca:
                return this.num(4, (at) => this.view.getFloat32(at));
            case 0xcb:
                return this.num(8, (at) => this.view.getFloat64(at));
            case 0xcc:
                return this.u8();
            case 0xcd:
                return this.u16();
            case 0xce:
                return this.u32();
            case 0xcf:
                return this.int64(false);
            case 0xd0:
                return this.num(1, (at) => this.view.getInt8(at));
            case 0xd1:
                return this.num(2, (at) => this.view.getInt16(at));
            case 0xd2:
                return this.num(4, (at) => this.view.getInt32(at));
            case 0xd3:
                return this.int64(true);
            case 0xd4:
                return this.ext(1, depth);
            case 0xd5:
                return this.ext(2, depth);
            case 0xd6:
                return this.ext(4, depth);
            case 0xd7:
                return this.ext(8, depth);
            case 0xd8:
                return this.ext(16, depth);
            case 0xd9:
                return this.str(this.u8());
            case 0xda:
                return this.str(this.u16());
            case 0xdb:
                return this.str(this.u32());
            case 0xdc:
                return this.array(this.u16(), depth);
            case 0xdd:
                return this.array(this.u32(), depth);
            case 0xde:
                return this.map(this.u16(), depth);
            case 0xdf:
                return this.map(this.u32(), depth);
            default:
                throw new RangeError(`msgpack: unsupported byte 0x${t.toString(16)}`);
        }
    }
}
/**
 * Decodes the msgpack values written one after another in `bytes` (the payload of a define type is not an array).
 * nil becomes `undefined`, bin a `Uint8Array`, int64 a number (exact up to 2^53). Throws a `RangeError` on a
 * truncated or malformed payload.
 */
export function decodeValues(bytes, onExt) {
    const reader = new Reader(bytes, onExt);
    const out = [];
    while (!reader.done)
        out.push(reader.value(extDepth));
    return out;
}
