import type { TraceFlags } from "../../shared/enums/TraceFlags.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity } from "./Entity.js";
/** What a shape test collides with. */
export type ShapetestFlag = "world" | "vehicles" | "peds" | "ragdolls" | "objects" | "water" | "glass" | "river" | "foliage" | "everything";
export interface ShapetestOptions {
    /** What the test collides with, default everything. A list of names or the raw bit mask. */
    flags?: readonly ShapetestFlag[] | number;
    /** An entity the test goes through. */
    ignore?: Entity | number;
    /** Tests a sphere moved along the line instead of a thin ray. */
    radius?: number;
    /** Default 10000. */
    timeoutMs?: number;
}
export interface ShapetestHit {
    /** Where the test hit. */
    position: Vector3;
    /** Normal of the surface hit. */
    normal: Vector3;
    /** The entity hit, undefined for the map. */
    entity: Entity | undefined;
    /** Hash of the material hit. */
    material: number;
}
export declare class Shapetest {
    private constructor();
    /**
     * Returns the result of a shape test.
     *
     * When used with an asynchronous shape test, this native should be looped until returning 0 or 2, after which the handle is invalidated.
     *
     * Unless the return value is 2, the other return values are undefined.
     * @param shapeTestHandle A shape test handle.
     *
     * `GET_SHAPE_TEST_RESULT` (0x3D87450E15D98694)
     */
    static getResult(shapeTestHandle: number): [result: number, hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined];
    /**
     * Returns the result of a shape test, also returning the material of any touched surface.
     *
     * When used with an asynchronous shape test, this native should be looped until returning 0 or 2, after which the handle is invalidated.
     *
     * Unless the return value is 2, the other return values are undefined.
     * @param shapeTestHandle A shape test handle.
     *
     * `GET_SHAPE_TEST_RESULT_INCLUDING_MATERIAL` (0x65287525D951F6BE)
     */
    static getResultIncludingMaterial(shapeTestHandle: number): [result: number, hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, materialHash: number, entityHit: Entity | undefined];
    /**
     * For more information, see [`START_EXPENSIVE_SYNCHRONOUS_SHAPE_TEST_LOS_PROBE`](#\_0x377906D8A31E5586) and [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E).
     * @param coords Starting coordinate.
     * @param coords1 Ending coordinate.
     * @param p9 Unknown, always 2 or 0
     * @param flags See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     * @param p12 A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_BOX` (0xFE466162C4401D18)
     */
    static startBox(coords: Vec3Like, coords1: Vec3Like, rot: Vec3Like, p9: number, flags: number, entity: Entity | number, p12: number): number;
    /**
     * Raycast from point to point, where the ray has a radius.
     * @param coords1 Starting coordinate.
     * @param coords2 Ending coordinate.
     * @param flags See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     * @param entity Entity to ignore, or 0.
     * @param p9 A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_CAPSULE` (0x28579D1B8F8AAC80)
     */
    static startCapsule(coords1: Vec3Like, coords2: Vec3Like, radius: number, flags: number, entity: Entity | number | undefined, p9: number): number;
    /**
     * Does the same as [START_SHAPE_TEST_LOS_PROBE](#\_0x7EE9F5D83DD4F90E), except blocking until the shape test completes.
     *
     * Use [START_SHAPE_TEST_LOS_PROBE](#\_0x7EE9F5D83DD4F90E) instead. Literally. Rockstar named this correctly: it's expensive, and it's synchronous.
     * @param coords1 Starting coordinate.
     * @param coords2 Ending coordinate.
     * @param flags See [START_SHAPE_TEST_LOS_PROBE](#\_0x7EE9F5D83DD4F90E).
     * @param entity An entity to ignore, or 0.
     * @param p8 A bit mask with bits 1, 2 and/or 4, relating to collider types. 4 should usually be used.
     *
     * `START_EXPENSIVE_SYNCHRONOUS_SHAPE_TEST_LOS_PROBE` (0x377906D8A31E5586)
     */
    static startExpensiveSynchronousLosProbe(coords1: Vec3Like, coords2: Vec3Like, flags: number, entity: Entity | number | undefined, p8: number): number;
    /**
     * Asynchronously starts a line-of-sight (raycast) world probe shape test.
     *
     * ```cpp
     * enum eTraceFlags
     * {
     *   None = 0,
     *   IntersectWorld = 1,
     *   IntersectVehicles = 2,
     *   IntersectPeds = 4,
     *   IntersectRagdolls = 8,
     *   IntersectObjects = 16,
     *   IntersectWater = 32,
     *   IntersectGlass = 64,
     *   IntersectRiver = 128,
     *   IntersectFoliage = 256,
     *   IntersectEverything = -1
     * }
     * ```
     *
     * NOTE: Raycasts that intersect with mission_entites (flag = 2) has limited range and will not register for far away entites. The range seems to be about 30 metres.
     *
     * Use the handle with [GET_SHAPE_TEST_RESULT](#\_0x3D87450E15D98694) or [GET_SHAPE_TEST_RESULT_INCLUDING_MATERIAL](#\_0x65287525D951F6BE) until it returns 0 or 2.
     * @param coords1 Starting coordinate.
     * @param coords2 Ending coordinate.
     * @param traceFlags Refer to `eTraceFlags`, this defines what the shape test will intersect with
     * @param entity An entity to ignore, or 0.
     * @param options A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_LOS_PROBE` (0x7EE9F5D83DD4F90E)
     */
    static startLosProbe(coords1: Vec3Like, coords2: Vec3Like, traceFlags: TraceFlags | (number & {}), entity: Entity | number | undefined, options: number): number;
    /**
     * Since it is only used in the PC version, likely some mouse-friendly shape test. Uses **in** vector arguments.
     *
     * Asynchronous.
     *
     * ```
     * it returns a ShapeTest handle that can be used with GET_SHAPE_TEST_RESULT.
     * In its only usage in game scripts its called with flag set to 511, entity to player_ped_id and flag2 set to 7
     * ```
     *
     * See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E) for flags.
     *
     * `START_SHAPE_TEST_SURROUNDING_COORDS` (0xFF6BE494C7987F34)
     */
    static startSurroundingCoords(flag: number, entity: Entity | number, flag2: number): [result: number, pVec1: Vector3, pVec2: Vector3];
    /**
     * Performs the same type of trace as START_SHAPE_TEST_CAPSULE, but with some different hardcoded parameters.
     * @param coords1 Starting coordinate.
     * @param coords2 Ending coordinate.
     * @param flags See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     * @param entity An entity to ignore, or 0.
     * @param p9 A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_SWEPT_SPHERE` (0xE6AC6C45FBE83004)
     */
    static startSweptSphere(coords1: Vec3Like, coords2: Vec3Like, radius: number, flags: number, entity: Entity | number | undefined, p9: number): number;
    /**
     * START_SHAPE_TEST_BOUND + GET_SHAPE_TEST_RESULT
     *
     * `START_SHAPE_TEST_BOUND` (0x37181417CE7C8900)
     */
    static boundAsync(entity: Entity | number, flags1: number, flags2: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * START_SHAPE_TEST_BOUNDING_BOX + GET_SHAPE_TEST_RESULT
     *
     * `START_SHAPE_TEST_BOUNDING_BOX` (0x052837721A854EC7)
     */
    static boundingBoxAsync(entity: Entity | number, flags1: number, flags2: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * START_SHAPE_TEST_BOX + GET_SHAPE_TEST_RESULT
     * @param coords Starting coordinate.
     * @param coords1 Ending coordinate.
     * @param p9 Unknown, always 2 or 0
     * @param flags See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     * @param p12 A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_BOX` (0xFE466162C4401D18)
     */
    static boxAsync(coords: Vec3Like, coords1: Vec3Like, rot: Vec3Like, p9: number, flags: number, entity: Entity | number, p12: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * START_SHAPE_TEST_CAPSULE + GET_SHAPE_TEST_RESULT
     * @param coords1 Starting coordinate.
     * @param coords2 Ending coordinate.
     * @param flags See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     * @param entity Entity to ignore, or 0.
     * @param p9 A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_CAPSULE` (0x28579D1B8F8AAC80)
     */
    static capsuleAsync(coords1: Vec3Like, coords2: Vec3Like, radius: number, flags: number, entity: Entity | number | undefined, p9: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * START_EXPENSIVE_SYNCHRONOUS_SHAPE_TEST_LOS_PROBE + GET_SHAPE_TEST_RESULT
     * @param coords1 Starting coordinate.
     * @param coords2 Ending coordinate.
     * @param flags See [START_SHAPE_TEST_LOS_PROBE](#\_0x7EE9F5D83DD4F90E).
     * @param entity An entity to ignore, or 0.
     * @param p8 A bit mask with bits 1, 2 and/or 4, relating to collider types. 4 should usually be used.
     *
     * `START_EXPENSIVE_SYNCHRONOUS_SHAPE_TEST_LOS_PROBE` (0x377906D8A31E5586)
     */
    static expensiveSynchronousLosProbeAsync(coords1: Vec3Like, coords2: Vec3Like, flags: number, entity: Entity | number | undefined, p8: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * START_SHAPE_TEST_LOS_PROBE + GET_SHAPE_TEST_RESULT
     * @param from Starting coordinate.
     * @param to Ending coordinate.
     * @param traceFlags Refer to `eTraceFlags`, this defines what the shape test will intersect with
     * @param ignore An entity to ignore, or 0.
     * @param options A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_LOS_PROBE` (0x7EE9F5D83DD4F90E)
     */
    static rayAsync(from: Vec3Like, to: Vec3Like, traceFlags?: TraceFlags | (number & {}), ignore?: Entity | number, options?: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * START_SHAPE_TEST_SURROUNDING_COORDS + GET_SHAPE_TEST_RESULT
     *
     * `START_SHAPE_TEST_SURROUNDING_COORDS` (0xFF6BE494C7987F34)
     */
    static surroundingCoordsAsync(flag: number, entity: Entity | number, flag2: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * START_SHAPE_TEST_SWEPT_SPHERE + GET_SHAPE_TEST_RESULT
     * @param coords1 Starting coordinate.
     * @param coords2 Ending coordinate.
     * @param flags See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     * @param entity An entity to ignore, or 0.
     * @param p9 A bit mask with bits 1, 2, 4, or 7 relating to collider types. 4 and 7 are usually used.
     *
     * `START_SHAPE_TEST_SWEPT_SPHERE` (0xE6AC6C45FBE83004)
     */
    static sweptSphereAsync(coords1: Vec3Like, coords2: Vec3Like, radius: number, flags: number, entity: Entity | number | undefined, p9: number, timeoutMs?: number): Promise<[hit: boolean, endCoords: Vector3, surfaceNormal: Vector3, entityHit: Entity | undefined]>;
    /**
     * Tests the line from `from` to `to` and resolves with the first hit, undefined when nothing is in the way.
     * ```ts
     * const hit = await Shapetest.castAsync(from, to, { flags: ["world", "vehicles"], ignore: Player.local.ped });
     * if (hit?.entity) console.log("vehicle in the way", hit.entity);
     * ```
     */
    static castAsync(from: Vec3Like, to: Vec3Like, options?: ShapetestOptions): Promise<ShapetestHit | undefined>;
    /** Tests the line the camera looks along, up to `distance` (default 100). Goes through the player's ped unless `options.ignore` is set. */
    static fromCameraAsync(distance?: number, options?: ShapetestOptions): Promise<ShapetestHit | undefined>;
    /** Tests the line under a point of the screen (0..1, the NUI cursor for instance), up to `distance` (default 100). Goes through the player's ped unless `options.ignore` is set. */
    static fromScreenAsync(x: number, y: number, distance?: number, options?: ShapetestOptions): Promise<ShapetestHit | undefined>;
}
