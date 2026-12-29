import { floatText } from "./float-text.js";
import { Vector3 } from "./vector3.js";
/** Immutable quaternion, wire-compatible with the CfxLua `quat` (msgpack ext 23). */
export class Quat {
    w;
    x;
    y;
    z;
    static identity = new Quat(1, 0, 0, 0);
    constructor(w, x, y, z) {
        this.w = w;
        this.x = x;
        this.y = y;
        this.z = z;
        Object.freeze(this);
    }
    /** Throws a RangeError unless `v` is a Quat or exactly four finite numbers in `w, x, y, z` order (natives such as GetEntityQuaternion return `[x, y, z, w]`). */
    static from(v) {
        if (v instanceof Quat)
            return v;
        if (v.length !== 4 || !v.every(Number.isFinite)) {
            throw new RangeError(`Quat.from: expected 4 finite numbers, got [${v.join(", ")}]`);
        }
        const [w = 1, x = 0, y = 0, z = 0] = v;
        return new Quat(w, x, y, z);
    }
    /** CfxLua `quat(angle, axis)`: `angle` in degrees, the axis is normalized first. */
    static fromAxisAngle(angle, axis) {
        const a = Vector3.from(axis).normalize();
        const half = (angle * Math.PI) / 360;
        const s = Math.sin(half);
        return new Quat(Math.cos(half), a.x * s, a.y * s, a.z * s);
    }
    /** CfxLua `quat(vec1, vec2)`: the shortest rotation taking the direction of `from` onto the direction of `to`. */
    static fromVectors(from, to) {
        // Port of the glm::qua(u, v) constructor CfxLua calls, so opposite vectors pick the same axis as Lua.
        const u = Vector3.from(from);
        const v = Vector3.from(to);
        const normUV = Math.sqrt(u.dot(u) * v.dot(v));
        const real = normUV + u.dot(v);
        if (real < 1e-6 * normUV) {
            const t = Math.abs(u.x) > Math.abs(u.z) ? new Vector3(-u.y, u.x, 0) : new Vector3(0, -u.z, u.y);
            return new Quat(0, t.x, t.y, t.z).normalize();
        }
        const c = u.cross(v);
        return new Quat(real, c.x, c.y, c.z).normalize();
    }
    /** Hamilton product, `this * o` in CfxLua. */
    multiply(o) {
        const q = Quat.from(o);
        return new Quat(this.w * q.w - this.x * q.x - this.y * q.y - this.z * q.z, this.w * q.x + this.x * q.w + this.y * q.z - this.z * q.y, this.w * q.y - this.x * q.z + this.y * q.w + this.z * q.x, this.w * q.z + this.x * q.y - this.y * q.x + this.z * q.w);
    }
    /** Rotates a vector, `quat * vector3` in CfxLua. */
    rotate(v) {
        const vx = v[0], vy = v[1], vz = v[2];
        const tx = 2 * (this.y * vz - this.z * vy);
        const ty = 2 * (this.z * vx - this.x * vz);
        const tz = 2 * (this.x * vy - this.y * vx);
        return new Vector3(vx + this.w * tx + (this.y * tz - this.z * ty), vy + this.w * ty + (this.z * tx - this.x * tz), vz + this.w * tz + (this.x * ty - this.y * tx));
    }
    /** Rotation axis (`q.axis` in CfxLua); the z axis for a zero rotation. */
    get axis() {
        const s = Math.hypot(this.x, this.y, this.z);
        return s === 0 ? new Vector3(0, 0, 1) : new Vector3(this.x / s, this.y / s, this.z / s);
    }
    /** Rotation angle in degrees (`q.angle` in CfxLua). */
    get angle() {
        if (this.length === 0)
            return 0;
        return (2 * Math.acos(Math.max(-1, Math.min(1, this.w / this.length))) * 180) / Math.PI;
    }
    get length() {
        return Math.hypot(this.w, this.x, this.y, this.z);
    }
    /** Unit quaternion; the zero quaternion stays zero. */
    normalize() {
        const len = this.length;
        return len === 0 ? this : new Quat(this.w / len, this.x / len, this.y / len, this.z / len);
    }
    /** Conjugate over the squared length; the zero quaternion stays zero. */
    inverse() {
        const sq = this.w * this.w + this.x * this.x + this.y * this.y + this.z * this.z;
        if (sq === 0)
            return this;
        return new Quat(this.w / sq, -this.x / sq, -this.y / sq, -this.z / sq);
    }
    equals(o, epsilon = 0) {
        const q = Quat.from(o);
        return Math.abs(this.w - q.w) <= epsilon && Math.abs(this.x - q.x) <= epsilon
            && Math.abs(this.y - q.y) <= epsilon && Math.abs(this.z - q.z) <= epsilon;
    }
    /** The text CfxLua prints: `quat(1.000000, {0.000000, 0.000000, 0.000000})`, w first. */
    toString() {
        return `quat(${floatText(this.w)}, {${floatText(this.x)}, ${floatText(this.y)}, ${floatText(this.z)}})`;
    }
    // indexed reads in constructor order (w, x, y, z)
    get 0() {
        return this.w;
    }
    get 1() {
        return this.x;
    }
    get 2() {
        return this.y;
    }
    get 3() {
        return this.z;
    }
    toArray() {
        return [this.w, this.x, this.y, this.z];
    }
}
