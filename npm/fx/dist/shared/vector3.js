import { floatText } from "./float-text.js";
/** Immutable 3D vector. Natives return coordinates as arrays: `Vector3.from(GetEntityCoords(ped, true))`. */
export class Vector3 {
    x;
    y;
    z;
    static zero = new Vector3(0, 0, 0);
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
        Object.freeze(this);
    }
    /** Throws a RangeError unless `v` is a Vector3 or exactly three finite numbers. */
    static from(v) {
        if (v instanceof Vector3)
            return v;
        if (v.length !== 3 || !v.every(Number.isFinite)) {
            throw new RangeError(`Vector3.from: expected 3 finite numbers, got [${v.join(", ")}]`);
        }
        const [x = 0, y = 0, z = 0] = v;
        return new Vector3(x, y, z);
    }
    add(o) {
        const x = o[0], y = o[1], z = o[2];
        return new Vector3(this.x + x, this.y + y, this.z + z);
    }
    sub(o) {
        const x = o[0], y = o[1], z = o[2];
        return new Vector3(this.x - x, this.y - y, this.z - z);
    }
    scale(n) {
        return new Vector3(this.x * n, this.y * n, this.z * n);
    }
    dot(o) {
        const x = o[0], y = o[1], z = o[2];
        return this.x * x + this.y * y + this.z * z;
    }
    cross(o) {
        const x = o[0], y = o[1], z = o[2];
        return new Vector3(this.y * z - this.z * y, this.z * x - this.x * z, this.x * y - this.y * x);
    }
    get length() {
        return Math.hypot(this.x, this.y, this.z);
    }
    /** Unit vector in the same direction; the zero vector stays zero. */
    normalize() {
        const len = this.length;
        return len === 0 ? Vector3.zero : this.scale(1 / len);
    }
    distance(o) {
        const x = o[0], y = o[1], z = o[2];
        return Math.hypot(this.x - x, this.y - y, this.z - z);
    }
    equals(o, epsilon = 0) {
        const x = o[0], y = o[1], z = o[2];
        return Math.abs(this.x - x) <= epsilon && Math.abs(this.y - y) <= epsilon && Math.abs(this.z - z) <= epsilon;
    }
    /** The text CfxLua prints: `vec3(1.000000, 2.000000, 3.000000)`. */
    toString() {
        return `vec3(${floatText(this.x)}, ${floatText(this.y)}, ${floatText(this.z)})`;
    }
    // indexed reads let every method take a Vector3 or an array without copying it
    get 0() {
        return this.x;
    }
    get 1() {
        return this.y;
    }
    get 2() {
        return this.z;
    }
    toArray() {
        return [this.x, this.y, this.z];
    }
}
