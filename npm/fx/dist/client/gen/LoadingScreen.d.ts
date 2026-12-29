export declare class LoadingScreen {
    private constructor();
    /**
     * `LOADINGSCREEN_IS_LOADING_FREEMODE` (0xC6DC823253FBB366)
     */
    static get isLoadingFreemode(): boolean;
    /**
     * `LOADINGSCREEN_GET_LOAD_FREEMODE` (0xEF7D17BC6C85264C)
     */
    static get loadFreemode(): boolean;
    /**
     * `LOADINGSCREEN_SET_LOAD_FREEMODE` (0xB0C56BD3D808D863)
     */
    static set loadFreemode(toggle: boolean);
    /**
     * `LOADINGSCREEN_GET_LOAD_FREEMODE_WITH_EVENT_NAME` (0x8AA464D4E0F6ACCD)
     */
    static get loadFreemodeWithEventName(): boolean;
    /**
     * ```
     * Only occurrence was false, in maintransition.
     * ```
     *
     * `LOADINGSCREEN_SET_LOAD_FREEMODE_WITH_EVENT_NAME` (0xFC309E94546FCDB5)
     */
    static set loadFreemodeWithEventName(toggle: boolean);
    /**
     * `LOADINGSCREEN_SET_IS_LOADING_FREEMODE` (0xC7E7181C09F33B69)
     */
    static setIsLoadingFreemode(toggle: boolean): void;
    /** (read-only) The game's loading screen is shown (GET_IS_LOADING_SCREEN_ACTIVE). */
    static get active(): boolean;
    /** Sends a message to the loading screen page, where `window.addEventListener('message', e => e.data)` receives it. An object is encoded to JSON. */
    static send(data: string | Record<string, unknown>): boolean;
    /** Closes the game's loading screen and the loading screen page (SHUTDOWN_LOADING_SCREEN + SHUTDOWN_LOADING_SCREEN_NUI). */
    static shutdown(): void;
    /**
     * Whether the loading screen page waits for a script to close it, like `loadscreen_manual_shutdown 'yes'` in the manifest
     * of the resource that has the page. Without it, FiveM closes the page by itself.
     */
    static setManualShutdown(on: boolean): void;
    /** Closes the loading screen once the local player is ready (`Player.readyAsync`). Default: no time limit. */
    static shutdownWhenReadyAsync(timeoutMs?: number): Promise<void>;
}
