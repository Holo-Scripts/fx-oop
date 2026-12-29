import type { Vec3Like } from "../../shared/vector3.js";
export declare class Physics {
    private constructor();
    /**
     * `APPLY_IMPULSE_TO_CLOTH` (0xE37F721824571784)
     */
    static applyImpulseToCloth(pos: Vec3Like, vec: Vec3Like, impulse: number): void;
    /**
     * `ROPE_ARE_TEXTURES_LOADED` (0xF2D0E6A75CC05597)
     */
    static ropeAreTexturesLoaded(): boolean;
    /**
     * ```
     * Loads rope textures for all ropes in the current scene.
     * ```
     *
     * `ROPE_LOAD_TEXTURES` (0x9B9039DBF2D258C1)
     */
    static ropeLoadTextures(): void;
    /**
     * ```
     * Unloads rope textures for all ropes in the current scene.
     * ```
     *
     * `ROPE_UNLOAD_TEXTURES` (0x6CE36C35C1AC8163)
     */
    static ropeUnloadTextures(): void;
    /**
     * Related to the lower-end of a vehicles fTractionCurve, e.g., from standing starts and acceleration from low/zero speeds.
     *
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `SET_LAUNCH_CONTROL_ENABLED` (0xAA6A6098851C396F)
     */
    static setLaunchControlEnabled(toggle: boolean): void;
}
