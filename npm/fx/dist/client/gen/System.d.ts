import type { Vec3Like } from "../../shared/vector3.js";
export declare class System {
    private constructor();
    /**
     * ```
     * I'm guessing this rounds a float value up to the next whole number, and FLOOR rounds it down
     * ```
     *
     * `CEIL` (0x11E019C8F43ACC8A)
     */
    static ceil(value: number): number;
    /**
     * Returns the cosine of the given number.
     * @param value The number of degrees (in degrees, not radians)
     *
     * `COS` (0xD0FFB162F40A139C)
     */
    static cos(value: number): number;
    /**
     * `FLOOR` (0xF34EE736CF047844)
     */
    static floor(value: number): number;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `LOG10` (0xE816E655DE37FE20)
     */
    static log10(value: number): number;
    /**
     * `POW` (0xE3621CC40F31FE2E)
     */
    static pow(base: number, exponent: number): number;
    /**
     * `ROUND` (0xF2DB717A73826179)
     */
    static round(value: number): number;
    /**
     * ```
     * 0 = high
     * 1 = normal
     * 2 = low
     * ```
     *
     * `SET_THREAD_PRIORITY` (0x42B65DEEF2EDF2A1)
     */
    static setThreadPriority(priority: number): void;
    /**
     * Sets the value for the timer A in milliseconds
     * @param value In milliseconds.
     *
     * `SETTIMERA` (0xC1B1E9A034A63A62)
     */
    static settimera(value: number): void;
    /**
     * Sets the value for the timer B in milliseconds
     * @param value In milliseconds.
     *
     * `SETTIMERB` (0x5AE11BC36633DE4E)
     */
    static settimerb(value: number): void;
    /**
     * Left bit shifts a value.
     * It is advised you use the `<<` operator instead of this native. It does the same and is faster.
     *
     * `SHIFT_LEFT` (0xEDD95A39E5544DE8)
     */
    static shiftLeft(value: number, bitShift: number): number;
    /**
     * Right bit shifts a value.
     * It is advised you use the `>>` operator instead of this native. It does the same and is faster.
     *
     * `SHIFT_RIGHT` (0x97EF1E5BCE9DC075)
     */
    static shiftRight(value: number, bitShift: number): number;
    /**
     * Returns the sine of the given number.
     * @param value The number of degrees (in degrees, not radians)
     *
     * `SIN` (0x0BADBFA3B172435F)
     */
    static sin(value: number): number;
    /**
     * `SQRT` (0x71D93B57D07F9804)
     */
    static sqrt(value: number): number;
    /**
     * ```
     * Examples:
     *  g_384A = SYSTEM::START_NEW_SCRIPT("cellphone_flashhand", 1424);
     *  l_10D = SYSTEM::START_NEW_SCRIPT("taxiService", 1828);
     *  SYSTEM::START_NEW_SCRIPT("AM_MP_YACHT", 5000);
     *  SYSTEM::START_NEW_SCRIPT("emergencycall", 512);
     *  SYSTEM::START_NEW_SCRIPT("emergencycall", 512);
     *  SYSTEM::START_NEW_SCRIPT("FM_maintain_cloud_header_data", 1424);
     *  SYSTEM::START_NEW_SCRIPT("FM_Mission_Controller", 31000);
     *  SYSTEM::START_NEW_SCRIPT("tennis_family", 3650);
     *  SYSTEM::START_NEW_SCRIPT("Celebrations", 3650);
     * Decompiled examples of usage when starting a script:
     *
     *     SCRIPT::REQUEST_SCRIPT(a_0);
     *     if (SCRIPT::HAS_SCRIPT_LOADED(a_0)) {
     *         SYSTEM::START_NEW_SCRIPT(a_0, v_3);
     *         SCRIPT::SET_SCRIPT_AS_NO_LONGER_NEEDED(a_0);
     *         return 1;
     *     }
     *
     * or:
     *     v_2 = "MrsPhilips2";
     *     SCRIPT::REQUEST_SCRIPT(v_2);
     *     while (!SCRIPT::HAS_SCRIPT_LOADED(v_2)) {
     *     SCRIPT::REQUEST_SCRIPT(v_2);
     *     SYSTEM::WAIT(0);
     *     }
     *     sub_8792(36);
     *     SYSTEM::START_NEW_SCRIPT(v_2, 17000);
     *     SCRIPT::SET_SCRIPT_AS_NO_LONGER_NEEDED(v_2);
     * All native script names: pastebin.com/K9adDsu4 and pastebin.com/yLNWicUi
     * ```
     *
     * `START_NEW_SCRIPT` (0xE81651AD79516E48)
     */
    static startNewScript(scriptName: string, stackSize: number): number;
    /**
     * ```
     * return : script thread id, 0 if failed
     * Pass pointer to struct of args in p1, size of struct goes into p2
     * ```
     *
     * `START_NEW_SCRIPT_WITH_ARGS` (0xB8BA7F44DF1575E1)
     */
    static startNewScriptWithArgs(scriptName: string, argCount: number, stackSize: number): [result: number, args: number];
    /**
     * `START_NEW_SCRIPT_WITH_NAME_HASH` (0xEB1C67C3A5333A92)
     */
    static startNewScriptWithNameHash(scriptHash: number | string, stackSize: number): number;
    /**
     * `START_NEW_SCRIPT_WITH_NAME_HASH_AND_ARGS` (0xC4BB298BD441BE78)
     */
    static startNewScriptWithNameHashAndArgs(scriptHash: number | string, argCount: number, stackSize: number): [result: number, args: number];
    /**
     * ```
     * Counts up. Every 1000 is 1 real-time second. Use SETTIMERA(int value) to set the timer (e.g.: SETTIMERA(0)).
     * ```
     *
     * `TIMERA` (0x83666F9FB8FEBD4B)
     */
    static timera(): number;
    /**
     * `TIMERB` (0xC9D9444186B5A374)
     */
    static timerb(): number;
    /**
     * ```
     * Gets the current frame time.
     * ```
     *
     * `TIMESTEP` (0x0000000050597EE2)
     */
    static timestep(): number;
    /**
     * `TO_FLOAT` (0xBBDA792448DB5A89)
     */
    static toFloat(value: number): number;
    /**
     * Calculates the distance between two points in 3D space. For performance reasons, consider using direct mathematical calculations for distance, as they can be more efficient than calling this native function.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param coords1 X coordinate of the first point. / Y coordinate of the first point. / Z coordinate of the first point. Represents the height or elevation at the first point.
     * @param coords2 X coordinate of the second point. / Y coordinate of the second point. / Z coordinate of the second point. Represents the height or elevation at the second point.
     *
     * `VDIST` (0x2A488C176D52CCA5)
     */
    static vdist(coords1: Vec3Like, coords2: Vec3Like): number;
    /**
     * Calculates distance between vectors but does not perform Sqrt operations. Its way faster than [`VDIST`](#\_0x2A488C176D52CCA5), but it's not faster than direct mathematical calculations.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param coords1 X coordinate of the first point. / Y coordinate of the first point. / Z coordinate of the first point. Represents the height or elevation at the first point.
     * @param coords2 X coordinate of the second point. / Y coordinate of the second point. / Z coordinate of the second point. Represents the height or elevation at the second point.
     *
     * `VDIST2` (0xB7A628320EFF8E47)
     */
    static vdist2(coords1: Vec3Like, coords2: Vec3Like): number;
    /**
     * ```
     * Calculates the magnitude of a vector.
     * ```
     *
     * `VMAG` (0x652D2EEEF1D3E62C)
     */
    static vmag(coords: Vec3Like): number;
    /**
     * ```
     * Calculates the magnitude of a vector but does not perform Sqrt operations. (Its way faster)
     * ```
     *
     * `VMAG2` (0xA8CEACB4F35AE058)
     */
    static vmag2(coords: Vec3Like): number;
}
