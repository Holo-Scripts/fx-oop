import { floatText } from "./float-text.js";
/** Immutable 4D vector, wire-compatible with the CfxLua `vector4` (msgpack ext 22). */
export class Vector4 {
    x;
    y;
    z;
    w;
    static zero = new Vector4(0, 0, 0, 0);
    constructor(x, y, z, w) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.w = w;
        Object.freeze(this);
    }
    /** Throws a RangeError unless `v` is a Vector4 or exactly four finite numbers. */
    static from(v) {
        if (v instanceof Vector4)
            return v;
        if (v.length !== 4 || !v.every(Number.isFinite)) {
            throw new RangeError(`Vector4.from: expected 4 finite numbers, got [${v.join(", ")}]`);
        }
        const [x = 0, y = 0, z = 0, w = 0] = v;
        return new Vector4(x, y, z, w);
    }
    add(o) {
        return new Vector4(this.x + o[0], this.y + o[1], this.z + o[2], this.w + o[3]);
    }
    sub(o) {
        return new Vector4(this.x - o[0], this.y - o[1], this.z - o[2], this.w - o[3]);
    }
    scale(n) {
        return new Vector4(this.x * n, this.y * n, this.z * n, this.w * n);
    }
    dot(o) {
        return this.x * o[0] + this.y * o[1] + this.z * o[2] + this.w * o[3];
    }
    get length() {
        return Math.hypot(this.x, this.y, this.z, this.w);
    }
    /** Unit vector in the same direction; the zero vector stays zero. */
    normalize() {
        const len = this.length;
        return len === 0 ? Vector4.zero : this.scale(1 / len);
    }
    distance(o) {
        return Math.hypot(this.x - o[0], this.y - o[1], this.z - o[2], this.w - o[3]);
    }
    equals(o, epsilon = 0) {
        return Math.abs(this.x - o[0]) <= epsilon && Math.abs(this.y - o[1]) <= epsilon
            && Math.abs(this.z - o[2]) <= epsilon && Math.abs(this.w - o[3]) <= epsilon;
    }
    /** The text CfxLua prints: `vec4(1.000000, 2.000000, 3.000000, 4.000000)`. */
    toString() {
        return `vec4(${floatText(this.x)}, ${floatText(this.y)}, ${floatText(this.z)}, ${floatText(this.w)})`;
    }
    // indexed reads let every method take a Vector4 or an array without copying it
    get 0() {
        return this.x;
    }
    get 1() {
        return this.y;
    }
    get 2() {
        return this.z;
    }
    get 3() {
        return this.w;
    }
    toArray() {
        return [this.x, this.y, this.z, this.w];
    }
}
