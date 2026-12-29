export type Vec2Like = Vector2 | readonly [number, number];
/** Immutable 2D vector, wire-compatible with the CfxLua `vector2` (msgpack ext 20). */
export declare class Vector2 {
    readonly x: number;
    readonly y: number;
    static readonly zero: Vector2;
    constructor(x: number, y: number);
    /** Throws a RangeError unless `v` is a Vector2 or exactly two finite numbers. */
    static from(v: Vec2Like | readonly number[]): Vector2;
    add(o: Vec2Like): Vector2;
    sub(o: Vec2Like): Vector2;
    scale(n: number): Vector2;
    dot(o: Vec2Like): number;
    get length(): number;
    /** Unit vector in the same direction; the zero vector stays zero. */
    normalize(): Vector2;
    distance(o: Vec2Like): number;
    equals(o: Vec2Like, epsilon?: number): boolean;
    /** The text CfxLua prints: `vec2(1.000000, 2.000000)`. */
    toString(): string;
    get 0(): number;
    get 1(): number;
    toArray(): [number, number];
}
