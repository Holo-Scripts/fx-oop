export declare class Recording {
    private constructor();
    /**
     * This will disable the ability to make camera changes in R\* Editor.
     *
     * `DISABLE_ROCKSTAR_EDITOR_CAMERA_CHANGES` (0xAF66DCEE6609B148)
     */
    static disableRockstarEditorCameraChanges(): void;
    /**
     * Checks if you're recording.
     *
     * `IS_RECORDING` (0x1897CA71995A90B4)
     */
    static get isRecording(): boolean;
    /**
     * `SAVE_RECORDING_CLIP` (0x644546EC5287471B)
     */
    static saveRecordingClip(): boolean;
    /**
     * Starts recording a replay.\
     * If already recording a replay, does nothing.
     * @param mode 0 turns on action replay, 1 starts recording
     *
     * `START_RECORDING` (0xC3AC2FFF9612AC81)
     */
    static startRecording(mode: number): void;
    /**
     * Stops recording and discards the recorded clip.
     *
     * `STOP_RECORDING_AND_DISCARD_CLIP` (0x88BB3507ED41A240)
     */
    static stopRecordingAndDiscardClip(): void;
    /**
     * Stops recording and saves the recorded clip.
     *
     * `STOP_RECORDING_AND_SAVE_CLIP` (0x071A5197D6AFC8B3)
     */
    static stopRecordingAndSaveClip(): void;
    /**
     * Disable recording for this frame only.
     *
     * `STOP_RECORDING_THIS_FRAME` (0xEB2D525B57F42B40)
     */
    static stopRecordingThisFrame(): void;
}
