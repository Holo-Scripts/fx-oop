import { Handle } from "../../shared/handle.js";
import type { Vec3Like } from "../../shared/vector3.js";
import { type Color } from "../color-kit.js";
import { Entity, Ped } from "./Entity.js";
export interface ParticleFxOptions {
    /** World position (when no entity). */
    coords?: Vec3Like;
    /** Attach to an entity. */
    entity?: Entity | number;
    /** Offset from the entity (or the position when there is none). */
    offset?: Vec3Like;
    /** Bone index (looped effects on an entity). */
    bone?: number;
    rot?: Vec3Like;
    /** Default 1. */
    scale?: number;
    /** 0..1 */
    color?: Color;
    /** 0..1 */
    alpha?: number;
    /** Asset loading timeout (ms). */
    timeout?: number;
}
export declare class ParticleFx extends Handle {
    static of(h: number): ParticleFx | undefined;
    static is(v: unknown): v is ParticleFx;
    toString(): string;
    /**
     * `DOES_PARTICLE_FX_LOOPED_EXIST` (0x74AFEF0D2E1E409B)
     */
    get doesLoopedExist(): boolean;
    /**
     * `REMOVE_PARTICLE_FX` (0xC401503DFE8D53CF)
     */
    remove(p1: boolean): void;
    /**
     * `SET_PARTICLE_FX_LOOPED_ALPHA` (0x726845132380142E)
     */
    setLoopedAlpha(alpha: number): this;
    /**
     * Sets the colour tint of a previously started looped particle effect
     *
     * You can use the [inverse lerp](https://www.gamedev.net/articles/programming/general-and-gameplay-programming/inverse-lerp-a-super-useful-yet-often-overlooked-function-r5230/) method to normalize in a range from 0.0 to 1.0 an rgb
     * @param r_ range from 0.0 to 1.0
     * @param g range from 0.0 to 1.0
     * @param b range from 0.0 to 1.0
     * @param bLocalOnly False by default. Defines whether the effect should be sent and modified over the network or not. Set this to `true` if you don't want to send the effect over the network.
     *
     * `SET_PARTICLE_FX_LOOPED_COLOUR` (0x7F8F65877F88783B)
     */
    setLoopedColour(r_: number, g: number, b: number, bLocalOnly: boolean): this;
    /**
     * `SET_PARTICLE_FX_LOOPED_EVOLUTION` (0x5F0C4B5B1C393BE2)
     */
    setLoopedEvolution(propertyName: string, amount: number, noNetwork: boolean): this;
    /**
     * `SET_PARTICLE_FX_LOOPED_FAR_CLIP_DIST` (0xDCB194B85EF7B541)
     */
    setLoopedFarClipDist(range: number): this;
    /**
     * `SET_PARTICLE_FX_LOOPED_OFFSETS` (0xF7DDEBEC43483C43)
     */
    setLoopedOffsets(coords: Vec3Like, rot: Vec3Like): this;
    /**
     * `SET_PARTICLE_FX_LOOPED_SCALE` (0xB44250AAA456492D)
     */
    setLoopedScale(scale: number): this;
    /**
     * ```
     * GRAPHICS::START_PARTICLE_FX_LOOPED_AT_COORD("scr_fbi_falling_debris", 93.7743f, -749.4572f, 70.86904f, 0f, 0f, 0f, 0x3F800000, 0, 0, 0, 0)
     * p11 seems to be always 0
     * ```
     *
     * `START_PARTICLE_FX_LOOPED_AT_COORD` (0xE184F4F0DC5910E7)
     */
    static startLoopedAtCoord(effectName: string, coords: Vec3Like, rot: Vec3Like, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean, p11: boolean): ParticleFx | undefined;
    /**
     * `START_PARTICLE_FX_LOOPED_ON_ENTITY` (0x1AE42C1660FD6517)
     */
    static startLoopedOnEntity(effectName: string, entity: Entity | number, offset: Vec3Like, rot: Vec3Like, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean): ParticleFx | undefined;
    /**
     * `START_PARTICLE_FX_LOOPED_ON_ENTITY_BONE` (0xC6EB449E33977F0B)
     */
    static startLoopedOnEntityBone(effectName: string, entity: Entity | number, offset: Vec3Like, rot: Vec3Like, boneIndex: number, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean): ParticleFx | undefined;
    /**
     * `START_PARTICLE_FX_LOOPED_ON_PED_BONE` (0xF28DA9F38CD1787C)
     */
    static startLoopedOnPedBone(effectName: string, ped: Ped | number, offset: Vec3Like, rot: Vec3Like, boneIndex: number, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean): ParticleFx | undefined;
    /**
     * ```
     * network fx
     * ```
     *
     * ```
     * NativeDB Added Parameter 13: Any p12
     * NativeDB Added Parameter 14: Any p13
     * NativeDB Added Parameter 15: Any p14
     * NativeDB Added Parameter 16: Any p15
     * ```
     *
     * `START_NETWORKED_PARTICLE_FX_LOOPED_ON_ENTITY` (0x6F60E89A7B64EE1D)
     */
    static startNetworkedLoopedOnEntity(effectName: string, entity: Entity | number, offset: Vec3Like, rot: Vec3Like, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean): ParticleFx | undefined;
    /**
     * ```
     * network fx
     * ```
     *
     * ```
     * NativeDB Added Parameter 14: Any p13
     * NativeDB Added Parameter 15: Any p14
     * NativeDB Added Parameter 16: Any p15
     * NativeDB Added Parameter 17: Any p16
     * ```
     *
     * `START_NETWORKED_PARTICLE_FX_LOOPED_ON_ENTITY_BONE` (0xDDE23F30CC5A0F03)
     */
    static startNetworkedLoopedOnEntityBone(effectName: string, entity: Entity | number, offset: Vec3Like, rot: Vec3Like, boneIndex: number, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean): ParticleFx | undefined;
    /**
     * ```
     * p1 is always 0 in the native scripts
     * ```
     *
     * `STOP_PARTICLE_FX_LOOPED` (0x8F75998877616996)
     */
    stopLooped(p1: boolean): this;
    /** Loads the asset, calls USE_PARTICLE_FX_ASSET, then starts a looped effect. Stop it with `stop()`. */
    static startLoopedAsync(asset: string, name: string, options?: ParticleFxOptions): Promise<ParticleFx>;
    /** Loads the asset, then plays a non-looped effect (colour and alpha are applied before the start); resolves with whether it started. */
    static playOnceAsync(asset: string, name: string, options?: ParticleFxOptions): Promise<boolean>;
    /** Removes the looped effect (REMOVE_PARTICLE_FX). */
    stop(): void;
}
