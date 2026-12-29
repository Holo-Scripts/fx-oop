import { type ModelLike } from "../../shared/model.js";
import type { Vec3Like } from "../../shared/vector3.js";
import { Ped } from "./Entity.js";
export declare class Cutscene {
    private constructor();
    /**
     * Returns when it is safe to start applying changes to cutscene entities.
     *
     * Should always be used for applying components.
     *
     * See [`SET_CUTSCENE_PED_COMPONENT_VARIATION_FROM_PED`](#\_0x2A56C06EBEF2B0D9) and [`REGISTER_ENTITY_FOR_CUTSCENE`](#\_0xE40C1C56DF95C2E8) for an example.
     *
     * This will be true before the cutscene is considered loaded
     *
     * `CAN_REQUEST_ASSETS_FOR_CUTSCENE_ENTITY` (0xB56BBBCC2955D9CB)
     */
    static get canRequestAssetsForCutsceneEntity(): boolean;
    /**
     * ```
     * modelHash (p1) was always 0 in R* scripts
     * ```
     *
     * `CAN_SET_ENTER_STATE_FOR_REGISTERED_ENTITY` (0x645D0B458D8E17B5)
     */
    static canSetEnterStateForRegisteredEntity(cutsceneEntName: string, modelHash: ModelLike): boolean;
    /**
     * Whether or not it is safe to run functions on the camera,
     * as the camera is now no longer being used by the cutscene.
     * @param p0 Mostly false
     *
     * `CAN_SET_EXIT_STATE_FOR_CAMERA` (0xB2CBCD0930DFB420)
     */
    static canSetExitStateForCamera(p0: boolean): boolean;
    /**
     * Returns if the script can begin interacting with the registered entity. Primarly used for lead-outs of cutscenes.
     * Returns on frame after cutscene ends, so you cannot get is while using IsCutsceneActive()
     *
     * Whether it is safe to start doing scripted actions on the entity, like simulating walking out of a cutscene.
     * @param cutsceneEntName i.e Michael
     * @param modelHash Can be 0
     *
     * `CAN_SET_EXIT_STATE_FOR_REGISTERED_ENTITY` (0x4C6A6451C79E4662)
     */
    static canSetExitStateForRegisteredEntity(cutsceneEntName: string, modelHash: ModelLike): boolean;
    /**
     * Returns the time of the cutscene's end accounting for [`REQUEST_CUTSCENE_WITH_PLAYBACK_LIST`](#\_0xC23DE0E91C30B58C)
     *
     * If a cutscene is laid out with 10 second sections, and section 0 and 1 are enabled then it would be 20000ms.
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `GET_CUTSCENE_END_TIME` (0x011883f41211432a)
     */
    static get cutsceneEndTime(): number;
    /**
     * Gets the current time of the cutscene.
     *
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * `GET_CUTSCENE_PLAY_TIME` (0x710286BC5EF4D6E1)
     */
    static get cutscenePlayTime(): number;
    /**
     * `GET_CUTSCENE_SECTION_PLAYING` (0x49010A6A396553D8)
     */
    static get cutsceneSectionPlaying(): number;
    /**
     * Gets the elapsed time of the current cutscene in
     *
     * `GET_CUTSCENE_TIME` (0xE625BEABBAFFDAB9)
     */
    static get cutsceneTime(): number;
    /**
     * Gets the total length of the cutscene irrespective of playback list in milliseconds
     * To account for sections, see [`_GET_CUTSCENE_END_TIME`](#\_0x971D7B15BCDBEF99)
     *
     * `GET_CUTSCENE_TOTAL_DURATION` (0xEE53B14A19E480D4)
     */
    static get cutsceneTotalDuration(): number;
    /**
     * `DOES_CUTSCENE_ENTITY_EXIST` (0x499EF20C5DB25C59)
     */
    static doesCutsceneEntityExist(cutsceneEntName: string, modelHash: ModelLike): boolean;
    /**
     * `GET_CUT_FILE_NUM_SECTIONS` (0x0ABC54DE641DC0FC)
     */
    static getCutFileNumSections(cutsceneName: string): number;
    /**
     * ```
     * Simply checks if the cutscene has loaded and doesn't check via CutSceneManager as opposed to HAS_[THIS]_CUTSCENE_LOADED.
     * ```
     *
     * `HAS_CUT_FILE_LOADED` (0xA1C996C2A744262E)
     */
    static hasCutFileLoaded(cutsceneName: string): boolean;
    /**
     * `HAS_CUTSCENE_CUT_THIS_FRAME` (0x708BDD8CD795B043)
     */
    static get hasCutsceneCutThisFrame(): boolean;
    /**
     * `HAS_CUTSCENE_FINISHED` (0x7C0A893088881D57)
     */
    static get hasCutsceneFinished(): boolean;
    /**
     * `HAS_CUTSCENE_LOADED` (0xC59F528E9AB9F339)
     */
    static get hasCutsceneLoaded(): boolean;
    /**
     * `HAS_THIS_CUTSCENE_LOADED` (0x228D3D94F8A11C3C)
     */
    static hasThisCutsceneLoaded(cutsceneName: string): boolean;
    /**
     * `IS_CUTSCENE_ACTIVE` (0x991251AFC3981F84)
     */
    static get isCutsceneActive(): boolean;
    /**
     * `IS_CUTSCENE_PLAYBACK_FLAG_SET` (0x71B74D2AE19338D0)
     */
    static isCutscenePlaybackFlagSet(flag: number): boolean;
    /**
     * `IS_CUTSCENE_PLAYING` (0xD3C2E180A40F031E)
     */
    static get isCutscenePlaying(): boolean;
    /**
     * Only used twice in armenian1.c
     *
     * `REGISTER_SYNCHRONISED_SCRIPT_SPEECH` (0x2131046957F31B04)
     */
    static registerSynchronisedScriptSpeech(): void;
    /**
     * ```
     * Simply unloads the cutscene and doesn't do extra stuff that REMOVE_CUTSCENE does.
     * ```
     *
     * `REMOVE_CUT_FILE` (0xD00D76A7DFC9D852)
     */
    static removeCutFile(cutsceneName: string): void;
    /**
     * `REMOVE_CUTSCENE` (0x440AF51A3462B86F)
     */
    static removeCutscene(): void;
    /**
     * ```
     * Simply loads the cutscene and doesn't do extra stuff that REQUEST_CUTSCENE does.
     * ```
     *
     * `REQUEST_CUT_FILE` (0x06A3524161C502BA)
     */
    static requestCutFile(cutsceneName: string): void;
    /**
     * @param cutsceneName Case insensitive
     * @param flags Usually 8
     *
     * `REQUEST_CUTSCENE` (0x7A86743F475D9E09)
     */
    static requestCutscene(cutsceneName: string, flags: number): void;
    /**
     * ```
     * playbackFlags: Which scenes should be played.
     * Example: 0x105 (bit 0, 2 and 8 set) will enable scene 1, 3 and 9.
     * ```
     * @param flags Usually 8
     *
     * `REQUEST_CUTSCENE_WITH_PLAYBACK_LIST` (0xC23DE0E91C30B58C)
     */
    static requestCutsceneWithPlaybackList(cutsceneName: string, playbackFlags: number, flags: number): void;
    /**
     * `SET_CUTSCENE_CAN_BE_SKIPPED` (0x41FAA8FB2ECE8720)
     */
    static setCutsceneCanBeSkipped(p0: boolean): void;
    /**
     * Only used in networked environment with MP cutscenes
     * @param cutsceneEntName MP\_1, MP\_2, etc
     * @param p1 Always 0 in R\* scripts
     * @param p2 Always 1 in R\* scripts
     *
     * `SET_CUTSCENE_ENTITY_STREAMING_FLAGS` (0x4C61C75BEE8184C2)
     */
    static setCutsceneEntityStreamingFlags(cutsceneEntName: string, p1: number, p2: number): void;
    /**
     * `SET_CUTSCENE_FADE_VALUES` (0x8093F23ABACCC7D4)
     */
    static setCutsceneFadeValues(p0: boolean, p1: boolean, p2: boolean, p3: boolean): void;
    /**
     * Sets cutscene location, used for multiplayer apartments/businesses.
     * @param p4 Often -1, 0 or 1
     *
     * `SET_CUTSCENE_ORIGIN` (0xB812B3FD1C01CF27)
     */
    static setCutsceneOrigin(coords: Vec3Like, heading: number, p4: number): void;
    /**
     * See [`SET_PED_COMPONENT_VARIATION`](#\_0x262B14F48D29DE80)
     *
     * `SET_CUTSCENE_PED_COMPONENT_VARIATION` (0xBA01E7B6DEEFBBC9)
     */
    static setCutscenePedComponentVariation(cutsceneEntName: string, componentId: number, drawableId: number, textureId: number, modelHash: ModelLike): void;
    /**
     * Sets the components for a cutscene ped, this will take precendence over the cutscene's component overrides. This does not require the entity be registered.
     *
     * See
     * @param cutsceneEntName cut file cHandle, i.e Michael, Lamar, Franklin, MP\_1-MP\_4 etc
     * @param ped Ped to copy components from
     * @param modelHash Not strictly neccasary, can be 0
     *
     * `SET_CUTSCENE_PED_COMPONENT_VARIATION_FROM_PED` (0x2A56C06EBEF2B0D9)
     */
    static setCutscenePedComponentVariationFromPed(cutsceneEntName: string, ped: Ped | number, modelHash: ModelLike): void;
    /**
     * See [`SET_PED_PROP_INDEX`](#\_0x93376B65A266EB5F)
     * @param cutsceneEntName i.e Michael, Trevor, MP\_1, MP\_4
     *
     * `SET_CUTSCENE_PED_PROP_VARIATION` (0x0546524ADE2E9723)
     */
    static setCutscenePedPropVariation(cutsceneEntName: string, componentId: number, drawableId: number, textureId: number, modelHash: ModelLike): void;
    /**
     * ```
     * Only used twice in R* scripts
     * ```
     *
     * `SET_CUTSCENE_TRIGGER_AREA` (0x9896CE4721BE84BA)
     */
    static setCutsceneTriggerArea(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * ```
     * flags: Usually 0.
     * ```
     *
     * `START_CUTSCENE` (0x186D5CB5E7B0FF7B)
     */
    static startCutscene(flags: number): void;
    /**
     * Similar to [`SET_CUTSCENE_ORIGIN`](#\_0xB812B3FD1C01CF27) but without heading and doesn't need [`START_CUTSCENE`](#\_0x186D5CB5E7B0FF7B)
     * @param flags Usually 0
     *
     * `START_CUTSCENE_AT_COORDS` (0x1C9ADDA3244A1FBF)
     */
    static startCutsceneAtCoords(coords: Vec3Like, flags: number): void;
    /**
     * @param p0 Always false
     *
     * `STOP_CUTSCENE` (0xC7272775B4DC786E)
     */
    static stopCutscene(p0: boolean): void;
    /**
     * Stop cutscene instantly, will dump registered entities right where they were when ran.
     *
     * `STOP_CUTSCENE_IMMEDIATELY` (0xD220BDD222AC4A1E)
     */
    static stopCutsceneImmediately(): void;
    /**
     * `WAS_CUTSCENE_SKIPPED` (0x40C8656EDAEDD569)
     */
    static get wasCutsceneSkipped(): boolean;
    /**
     * REQUEST_CUT_FILE + HAS_CUT_FILE_LOADED
     *
     * `REQUEST_CUT_FILE` (0x06A3524161C502BA)
     */
    static loadCutFileAsync(cutsceneName: string, timeoutMs?: number): Promise<string>;
    /** Loads a cutscene (REQUEST_CUTSCENE) and resolves with its name once loaded: then START_CUTSCENE plays it. Flags default to 8. */
    static loadAsync(name: string, flags?: number, timeoutMs?: number): Promise<string>;
}
