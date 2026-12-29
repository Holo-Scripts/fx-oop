import { Vector3, type Vec3Like } from "../../shared/vector3.js";
export declare class Water {
    private constructor();
    /**
     * Only 8 current rises can exist. If rises need to be changed, use REMOVE_EXTRA_CALMING_QUAD and then ADD_EXTRA_CALMING_QUAD again.
     * After removing a rise, you will be able to add a rise again.
     *
     * `ADD_EXTRA_CALMING_QUAD` (0xFDBF4CDBC07E1706)
     */
    static addExtraCalmingQuad(xLow: number, yLow: number, xHigh: number, yHigh: number, height: number): number;
    /**
     * ```
     * Gets the aggressiveness factor of the ocean waves.
     * ```
     *
     * `GET_DEEP_OCEAN_SCALER` (0x2B2A2CC86778B619)
     */
    static get deepOceanScaler(): number;
    /**
     * ```
     * Sets a value that determines how aggressive the ocean waves will be. Values of 2.0 or more make for very aggressive waves like you see during a thunderstorm.
     * Works only ~200 meters around the player.
     * ```
     *
     * `SET_DEEP_OCEAN_SCALER` (0xB96B00E976BE977F)
     */
    static set deepOceanScaler(intensity: number);
    /**
     * Retrieves the depth of the water beneath the specified position, accounting for the waves.
     *
     * **Note:** The result might vary depending on the specific frame when this command is executed due to wave fluctuations.
     * @param coords The coordinate at which to test at for water.
     * @param height The height at which to test at for water.
     *
     * `GET_WATER_HEIGHT` (0xF6829842C06AE524)
     */
    static getWaterHeight(coords: Vec3Like, height: number): [result: boolean, height: number];
    /**
     * Retrieves the depth of the water beneath the specified position, disregarding wave effects.
     *
     * **Note:** The result remains consistent across different frames as it doesn't consider wave fluctuations.
     *
     * `GET_WATER_HEIGHT_NO_WAVES` (0x8EE6B53CE13A9794)
     */
    static getWaterHeightNoWaves(coords: Vec3Like, height: number): [result: boolean, height: number];
    /**
     * ```
     * Sets the water height for a given position and radius.
     * ```
     *
     * `MODIFY_WATER` (0xC443FD757C3BA637)
     */
    static modifyWater(x: number, y: number, height: number, radius: number): void;
    /**
     * ```
     * p0 is the handle returned from _0xFDBF4CDBC07E1706
     * ```
     *
     * `REMOVE_CURRENT_RISE` (0xB1252E3E59A82AAF)
     */
    static removeCurrentRise(p0: number): void;
    /**
     * ```
     * Sets the waves intensity back to original (1.0 in most cases).
     * ```
     *
     * `RESET_DEEP_OCEAN_SCALER` (0x5E5E99285AE812DB)
     */
    static resetDeepOceanScaler(): void;
    /**
     * Flags are identical to START_SHAPE_TEST\*, however, 128 is automatically set.
     * @param flag See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     *
     * `TEST_PROBE_AGAINST_ALL_WATER` (0x8974647ED222EA5F)
     */
    static testProbeAgainstAllWater(coords1: Vec3Like, coords2: Vec3Like, flag: number): [result: boolean, result2: Vector3];
    /**
     * `TEST_PROBE_AGAINST_WATER` (0xFFA5D878809819DB)
     */
    static testProbeAgainstWater(coords1: Vec3Like, coords2: Vec3Like): [result: boolean, result2: Vector3];
    /**
     * @param flag See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E)
     *
     * `TEST_VERTICAL_PROBE_AGAINST_ALL_WATER` (0x2B3451FA1E3142E2)
     */
    static testVerticalProbeAgainstAllWater(coords: Vec3Like, flag: number, height: number): [result: boolean, height: number];
}
