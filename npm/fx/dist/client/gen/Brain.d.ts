import { type ModelLike } from "../../shared/model.js";
export declare class Brain {
    private constructor();
    /**
     * ```
     * BRAIN::ADD_SCRIPT_TO_RANDOM_PED("pb_prostitute", ${s_f_y_hooker_01}, 100, 0);
     * - Nacorpio
     * -----
     * Hardcoded to not work in Multiplayer.
     * ```
     *
     * `ADD_SCRIPT_TO_RANDOM_PED` (0x4EE5367468A65CCC)
     */
    static addScriptToRandomPed(name: string, model: ModelLike, p2: number, p3: number): void;
    /**
     * `DISABLE_SCRIPT_BRAIN_SET` (0x14D8518E9760F08F)
     */
    static disableScriptBrainSet(brainSet: number): void;
    /**
     * `ENABLE_SCRIPT_BRAIN_SET` (0x67AA4D73F0CFA86B)
     */
    static enableScriptBrainSet(brainSet: number): void;
    /**
     * ```
     * Gets whether the world point the calling script is registered to is within desired range of the player.
     * ```
     *
     * `IS_WORLD_POINT_WITHIN_BRAIN_ACTIVATION_RANGE` (0xC5042CC6F5E3D450)
     */
    static get isWorldPointWithinBrainActivationRange(): boolean;
    /**
     * ```
     * Registers a script for any object with a specific model hash.
     * BRAIN::REGISTER_OBJECT_SCRIPT_BRAIN("ob_telescope", ${prop_telescope_01}, 100, 4.0, -1, 9);
     * ```
     *
     * `REGISTER_OBJECT_SCRIPT_BRAIN` (0x0BE84C318BA6EC22)
     */
    static registerObjectScriptBrain(scriptName: string, modelHash: ModelLike, p2: number, activationRange: number, p4: number, p5: number): void;
    /**
     * `REGISTER_WORLD_POINT_SCRIPT_BRAIN` (0x3CDC7136613284BD)
     */
    static registerWorldPointScriptBrain(scriptName: string, activationRange: number, p2: number): void;
}
