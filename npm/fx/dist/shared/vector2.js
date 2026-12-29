import { floatText } from "./float-text.js";
/** Immutable 2D vector, wire-compatible with the CfxLua `vector2` (msgpack ext 20). */
export class Vector2 {
    x;
    y;
    static zero = new Vector2(0, 0);
    constructor(x, y) {
        this.x = x;
        this.y = y;
        Object.freeze(this);
    }
    /** Throws a RangeError unless `v` is a Vector2 or exactly two finite numbers. */
    static from(v) {
        if (v instanceof Vector2)
            return v;
        if (v.length !== 2 || !v.every(Number.isFinite)) {
            throw new RangeError(`Vector2.from: expected 2 finite numbers, got [${v.join(", ")}]`);
        }
        const [x = 0, y = 0] = v;
        return new Vector2(x, y);
    }
    add(o) {
        return new Vector2(this.x + o[0], this.y + o[1]);
    }
    sub(o) {
        return new Vector2(this.x - o[0], this.y - o[1]);
    }
    scale(n) {
        return new Vector2(this.x * n, this.y * n);
    }
    dot(o) {
        return this.x * o[0] + this.y * o[1];
    }
    get length() {
        return Math.hypot(this.x, this.y);
    }
    /** Unit vector in the same direction; the zero vector stays zero. */
    normalize() {
        const len = this.length;
        return len === 0 ? Vector2.zero : this.scale(1 / len);
    }
    distance(o) {
        return Math.hypot(this.x - o[0], this.y - o[1]);
    }
    equals(o, epsilon = 0) {
        return Math.abs(this.x - o[0]) <= epsilon && Math.abs(this.y - o[1]) <= epsilon;
    }
    /** The text CfxLua prints: `vec2(1.000000, 2.000000)`. */
    toString() {
        return `vec2(${floatText(this.x)}, ${floatText(this.y)})`;
    }
    // indexed reads let every method take a Vector2 or an array without copying it
    get 0() {
        return this.x;
    }
    get 1() {
        return this.y;
    }
    toArray() {
        return [this.x, this.y];
    }
}
