export type Vec3Like = Vector3 | readonly [number, number, number];
/** Immutable 3D vector. Natives return coordinates as arrays: `Vector3.from(GetEntityCoords(ped, true))`. */
export declare class Vector3 {
    readonly x: number;
    readonly y: number;
    readonly z: number;
    static readonly zero: Vector3;
    constructor(x: number, y: number, z: number);
    /** Throws a RangeError unless `v` is a Vector3 or exactly three finite numbers. */
    static from(v: Vec3Like | readonly number[]): Vector3;
    add(o: Vec3Like): Vector3;
    sub(o: Vec3Like): Vector3;
    scale(n: number): Vector3;
    dot(o: Vec3Like): number;
    cross(o: Vec3Like): Vector3;
    get length(): number;
    /** Unit vector in the same direction; the zero vector stays zero. */
    normalize(): Vector3;
    distance(o: Vec3Like): number;
    equals(o: Vec3Like, epsilon?: number): boolean;
    /** The text CfxLua prints: `vec3(1.000000, 2.000000, 3.000000)`. */
    toString(): string;
    get 0(): number;
    get 1(): number;
    get 2(): number;
    toArray(): [number, number, number];
}
