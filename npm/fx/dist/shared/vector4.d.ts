export type Vec4Like = Vector4 | readonly [number, number, number, number];
/** Immutable 4D vector, wire-compatible with the CfxLua `vector4` (msgpack ext 22). */
export declare class Vector4 {
    readonly x: number;
    readonly y: number;
    readonly z: number;
    readonly w: number;
    static readonly zero: Vector4;
    constructor(x: number, y: number, z: number, w: number);
    /** Throws a RangeError unless `v` is a Vector4 or exactly four finite numbers. */
    static from(v: Vec4Like | readonly number[]): Vector4;
    add(o: Vec4Like): Vector4;
    sub(o: Vec4Like): Vector4;
    scale(n: number): Vector4;
    dot(o: Vec4Like): number;
    get length(): number;
    /** Unit vector in the same direction; the zero vector stays zero. */
    normalize(): Vector4;
    distance(o: Vec4Like): number;
    equals(o: Vec4Like, epsilon?: number): boolean;
    /** The text CfxLua prints: `vec4(1.000000, 2.000000, 3.000000, 4.000000)`. */
    toString(): string;
    get 0(): number;
    get 1(): number;
    get 2(): number;
    get 3(): number;
    toArray(): [number, number, number, number];
}
