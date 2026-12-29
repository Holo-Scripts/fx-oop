export declare class Replay {
    private constructor();
    /**
     * Please note that you will need to call DO_SCREEN_FADE_IN after exiting the Rockstar Editor when you call this.
     *
     * ```
     * NativeDB Added Parameter 1: int p0
     * ```
     *
     * `ACTIVATE_ROCKSTAR_EDITOR` (0x49DA8145672B2725)
     */
    static activateRockstarEditor(): void;
    /**
     * ```
     * Returns a bool if interior rendering is disabled, if yes, all "normal" rendered interiors are invisible
     * ```
     *
     * `IS_INTERIOR_RENDERING_DISABLED` (0x95AB8B5C992C7B58)
     */
    static get isInteriorRenderingDisabled(): boolean;
    /**
     * ```
     * Sets (almost, not sure) all Rockstar Editor values (bIsRecording etc) to 0.
     * ```
     *
     * `RESET_EDITOR_VALUES` (0x3353D13F09307691)
     */
    static resetEditorValues(): void;
}
