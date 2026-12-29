import { Vector3, type Vec3Like } from "./vector3.js";
/** Constructor order of the CfxLua `quat(w, x, y, z)`. */
export type QuatLike = Quat | readonly [number, number, number, number];
/** Immutable quaternion, wire-compatible with the CfxLua `quat` (msgpack ext 23). */
export declare class Quat {
    readonly w: number;
    readonly x: number;
    readonly y: number;
    readonly z: number;
    static readonly identity: Quat;
    constructor(w: number, x: number, y: number, z: number);
    /** Throws a RangeError unless `v` is a Quat or exactly four finite numbers in `w, x, y, z` order (natives such as GetEntityQuaternion return `[x, y, z, w]`). */
    static from(v: QuatLike | readonly number[]): Quat;
    /** CfxLua `quat(angle, axis)`: `angle` in degrees, the axis is normalized first. */
    static fromAxisAngle(angle: number, axis: Vec3Like): Quat;
    /** CfxLua `quat(vec1, vec2)`: the shortest rotation taking the direction of `from` onto the direction of `to`. */
    static fromVectors(from: Vec3Like, to: Vec3Like): Quat;
    /** Hamilton product, `this * o` in CfxLua. */
    multiply(o: QuatLike): Quat;
    /** Rotates a vector, `quat * vector3` in CfxLua. */
    rotate(v: Vec3Like): Vector3;
    /** Rotation axis (`q.axis` in CfxLua); the z axis for a zero rotation. */
    get axis(): Vector3;
    /** Rotation angle in degrees (`q.angle` in CfxLua). */
    get angle(): number;
    get length(): number;
    /** Unit quaternion; the zero quaternion stays zero. */
    normalize(): Quat;
    /** Conjugate over the squared length; the zero quaternion stays zero. */
    inverse(): Quat;
    equals(o: QuatLike, epsilon?: number): boolean;
    /** The text CfxLua prints: `quat(1.000000, {0.000000, 0.000000, 0.000000})`, w first. */
    toString(): string;
    get 0(): number;
    get 1(): number;
    get 2(): number;
    get 3(): number;
    toArray(): [number, number, number, number];
}
