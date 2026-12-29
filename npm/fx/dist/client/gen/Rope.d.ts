import type { PhysicsRopeType } from "../../shared/enums/PhysicsRopeType.js";
import type { RopeFlags } from "../../shared/enums/RopeFlags.js";
import { Handle } from "../../shared/handle.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity } from "./Entity.js";
export interface RopeCreateOptions {
    coords: Vec3Like;
    length: number;
    rot?: Vec3Like;
    /** Default 1 (native doc example). */
    type?: PhysicsRopeType | (number & {});
    /** Default 0. */
    minLength?: number;
    /** Default 0.5. */
    lengthChangeRate?: number;
    /** Default false. */
    breakable?: boolean;
    /** Default false. */
    collision?: boolean;
    /** Texture loading timeout (ms). */
    timeout?: number;
}
export declare class Rope extends Handle {
    static of(h: number): Rope | undefined;
    static is(v: unknown): v is Rope;
    toString(): string;
    /**
     * ```
     * Creates a rope at the specific position, that extends in the specified direction when not attached to any entities.
     * __
     * Rope does NOT interact with anything you attach it to, in some cases it make interact with the world AFTER it breaks (seems to occur if you set the type to -1).
     * Rope will sometimes contract and fall to the ground like you'd expect it to, but since it doesn't interact with the world the effect is just jaring.
     * ```
     *
     * There are 8 different rope types in the base game. Full rope data can be found in `ropedata.xml`.
     *
     * ```cpp
     * enum ePhysicsRopeType {
     *     RopeThin = 0, // Verticies: 1, Radius: 0.03, Textures: rope & rope_n
     *     RopeWire6 = 1, // Verticies: 4, Radius: 0.015, Textures: steel_cable & steel_cable_n
     *     RopeWire32 = 2, // Verticies: 32, Radius: 0.025, Textures: steel_cable & steel_cable_n
     *     RopeMesh = 3, // Verticies: 6, Radius: 0.03, Textures: rope & rope_n
     *     RopeThinWire32 = 4, // Verticies: 32, Radius: 0.01, Textures: rope & rope_n
     *     RopeReins = 5, // Verticies: 32, Radius: 0.005, Textures: rope & rope_n
     *     RopeThin4 = 6, // Verticies: 4, Radius: 0.03, Textures: rope & rope_n
     *     RopeWire64 = 7 // Verticies: 64, Radius: 0.025, Textures: steel_cable & steel_cable_n
     * }
     * ```
     * @param coords Spawn coordinate component.
     * @param rot Rotation component.
     * @param maxLength The maximum length the rope can droop.
     * @param ropeType The zero-based index of the entry in the `ropedata.xml` file. *NOTE: Using an index which does not exist will crash the game. As of game build 3258, valid values are from `0` to `7` inclusive.*
     * @param initLength The initial length of the rope.
     * @param minLength The minimum length the rope can be.
     * @param lengthChangeRate The speed in which the rope will wind if winding is started.
     * @param collisionOn Whether the rope should have collision. In original scripts this is followed by a LoadRopeData call when set.
     * @param lockFromFront If max length is zero, and this is set to false the rope will become rigid (it will force a specific distance, what ever length is, between the objects).
     * @param timeMultiplier The speed as which physics should run at. 1.0f is normal, 2.0f is twice as fast, -1.0f is time going backwards. This can affect gravity, etc.
     * @param breakable Whether shooting the rope will break it.
     * @param unkPtr Unknown pointer, always 0 in original scrips.
     *
     * `ADD_ROPE` (0xE832D760399EB220)
     */
    static add(coords: Vec3Like, rot: Vec3Like, maxLength: number, ropeType: PhysicsRopeType | (number & {}), initLength: number, minLength: number, lengthChangeRate: number, onlyPPU: boolean, collisionOn: boolean, lockFromFront: boolean, timeMultiplier: number, breakable: boolean, unkPtr: number): [result: Rope | undefined, unkPtr: number];
    /**
     * ```
     * Attaches entity 1 to entity 2.
     * ```
     *
     * `ATTACH_ENTITIES_TO_ROPE` (0x3D95EC8B6D940AC3)
     */
    attachEntities(ent1: Entity | number, ent2: Entity | number, ent12: Vec3Like, ent22: Vec3Like, length: number, p10: boolean, p11: boolean, boneName1: string, boneName2: string): this;
    /**
     * ```
     * The position supplied can be anywhere, and the entity should anchor relative to that point from it's origin.
     * ```
     *
     * `ATTACH_ROPE_TO_ENTITY` (0x4B490A6832559A65)
     */
    attachToEntity(entity: Entity | number, coords: Vec3Like, p5: boolean): this;
    /**
     * `ROPE_CONVERT_TO_SIMPLE` (0x5389D48EFA2F079A)
     */
    convertToSimple(): this;
    /**
     * `DELETE_CHILD_ROPE` (0xAA5D6B1888E4DB20)
     */
    deleteChild(): this;
    /**
     * Deletes the rope with the specified handle.
     *
     * You should check if the rope exists before trying to delete it, see [DOES_ROPE_EXIST](#\_0xFD5448BE3111ED96).
     *
     * For an example on how to use this native please refer to [ADD_ROPE](#\_0xE832D760399EB220)
     *
     * `DELETE_ROPE` (0x52B4829281364649)
     */
    deleteNative(): void;
    /**
     * `DETACH_ROPE_FROM_ENTITY` (0xBCF3026912A8647D)
     */
    detachFromEntity(entity: Entity | number): this;
    /**
     * `ROPE_GET_DISTANCE_BETWEEN_ENDS` (0x73040398DFF9A4A6)
     */
    get distanceBetweenEnds(): number;
    /**
     * Return if the rope was generated or not by the script where the native is called.
     *
     * `DOES_ROPE_BELONG_TO_THIS_SCRIPT` (0x271C9D3ACA5D6409)
     */
    get doesBelongToThisScript(): boolean;
    /**
     * For an example on how to use this native please refer to [ADD_ROPE](#\_0xE832D760399EB220)
     *
     * `DOES_ROPE_EXIST` (0xFD5448BE3111ED96)
     */
    get exists(): boolean;
    /**
     * ```cpp
     * enum eRopeFlags
     * {
     *     DrawShadowEnabled = 2,
     * 	Breakable = 4,
     * 	RopeUnwindingFront = 8,
     * 	RopeWinding = 32
     * }
     * ```
     *
     * `GET_ROPE_FLAGS` (0xA80FFE99)
     */
    get flags(): RopeFlags | (number & {});
    /**
     * ```
     * Forces a rope to a certain length.
     * ```
     *
     * `ROPE_FORCE_LENGTH` (0xD009F759A723DB1B)
     */
    forceLength(length: number): this;
    /**
     * `GET_ROPE_VERTEX_COORD` (0xEA61CA8E80F09E4D)
     */
    getVertexCoord(vertex: number): Vector3;
    /**
     * `GET_ROPE_LAST_VERTEX_COORD` (0x21BB0FBD3E217C2D)
     */
    get lastVertexCoord(): Vector3;
    /**
     * `GET_ROPE_LENGTH_CHANGE_RATE` (0x66D70EA3)
     */
    get lengthChangeRate(): number;
    /**
     * Set's the ropes length change rate, which is the speed that rope should wind if started.
     * @param lengthChangeRate The rope's new length change rate.
     *
     * `SET_ROPE_LENGTH_CHANGE_RATE` (0x69B680A7)
     */
    set lengthChangeRate(lengthChangeRate: number);
    /**
     * ```
     * Rope presets can be found in the gamefiles. One example is "ropeFamily3", it is NOT a hash but rather a string.
     * ```
     *
     * `LOAD_ROPE_DATA` (0xCBB203C04D1ABD27)
     */
    loadData(rope_preset: string): this;
    /**
     * `PIN_ROPE_VERTEX` (0x2B320CF14146B69A)
     */
    pinVertex(vertex: number, coords: Vec3Like): this;
    /**
     * ```
     * Reset a rope to a certain length.
     * ```
     *
     * `ROPE_RESET_LENGTH` (0xC16DE94D9BEA14A0)
     */
    resetLength(length: number): this;
    /**
     * `ROPE_SET_UPDATE_PINVERTS` (0xC8D667EE52114ABA)
     */
    setUpdatePinverts(): this;
    /**
     * `START_ROPE_UNWINDING_FRONT` (0x538D1179EC1AA9A9)
     */
    startUnwindingFront(): this;
    /**
     * `START_ROPE_WINDING` (0x1461C72C889E343E)
     */
    startWinding(): this;
    /**
     * `STOP_ROPE_UNWINDING_FRONT` (0xFFF3A50779EFBBB3)
     */
    stopUnwindingFront(): this;
    /**
     * `STOP_ROPE_WINDING` (0xCB2D4AB84A19AA7C)
     */
    stopWinding(): this;
    /**
     * `GET_ROPE_TIME_MULTIPLIER` (0xF341E6CA)
     */
    get timeMultiplier(): number;
    /**
     * `UNPIN_ROPE_VERTEX` (0x4B5AE2EEE4A8F180)
     */
    unpinVertex(vertex: number): this;
    /**
     * `GET_ROPE_UPDATE_ORDER` (0x2AB2E0F6)
     */
    get updateOrder(): number;
    /**
     * `ROPE_SET_UPDATE_ORDER` (0xDC57A637A20006ED)
     */
    set updateOrder(p1: number);
    /**
     * `GET_ROPE_VERTEX_COUNT` (0x3655F544CD30F0B5)
     */
    get vertexCount(): number;
    /** Loads the rope textures (without them ropes are invisible). */
    static loadTexturesAsync(timeoutMs?: number): Promise<void>;
    /** Loads the textures, then adds a rope (ADD_ROPE) and activates its physics. */
    static createAsync(options: RopeCreateOptions): Promise<Rope>;
    /** Deletes the rope; unloads the rope textures when it was the last rope (raw DELETE_ROPE: `deleteNative`). */
    delete(): void;
}
