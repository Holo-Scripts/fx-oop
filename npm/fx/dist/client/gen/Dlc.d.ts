export declare class Dlc {
    private constructor();
    /**
     * `GET_EXTRA_CONTENT_PACK_HAS_BEEN_INSTALLED` (0x8D30F648014A92B5)
     */
    static get extraContentPackHasBeenInstalled(): boolean;
    /**
     * ```
     * Sets the value of the specified variable to 0.
     * Always returns true.
     * ```
     *
     * `HAS_CLOUD_REQUESTS_FINISHED` (0x46E2B844905BC5F0)
     */
    static hasCloudRequestsFinished(unused: number): [result: boolean, variable: boolean];
    /**
     * ```
     * Example:
     * DLC::IS_DLC_PRESENT($\mpbusiness2\);
     * ($ = gethashkey)
     * bruteforce these:
     * 0xB119F6D
     * 0x96F02EE6
     * ```
     *
     * `IS_DLC_PRESENT` (0x812595A0644CE1DE)
     */
    static isDlcPresent(dlcHash: number | string): boolean;
    /**
     * `GET_IS_LOADING_SCREEN_ACTIVE` (0x10D0A8F259E93EC9)
     */
    static get isLoadingScreenActive(): boolean;
    /**
     * ```
     * This loads the GTA:O dlc map parts (high end garages, apartments).
     * Works in singleplayer.
     * In order to use GTA:O heist IPL's you have to call this native with the following params: SET_INSTANCE_PRIORITY_MODE(1);
     * ```
     *
     * `ON_ENTER_MP` (0x0888C3502DBBEEF5)
     */
    static onEnterMp(): void;
    /**
     * ```
     * Unloads GROUP_MAP (GTAO/MP) DLC data and loads GROUP_MAP_SP DLC. Neither are loaded by default, 0888C3502DBBEEF5 is a cognate to this function and loads MP DLC (and unloads SP DLC by extension).
     * The original (and wrong) definition is below:
     * This unload the GTA:O DLC map parts (like high end garages/apartments).
     * Works in singleplayer.
     * ```
     *
     * `ON_ENTER_SP` (0xD7C10C4A637992C9)
     */
    static onEnterSp(): void;
}
