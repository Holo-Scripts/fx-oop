import type { RotationOrder } from "../../shared/enums/RotationOrder.js";
import { type ModelLike } from "../../shared/model.js";
import type { Vec3Like } from "../../shared/vector3.js";
export declare class Streaming {
    private constructor();
    /**
     * `ALLOW_PLAYER_SWITCH_ASCENT` (0x8E2A065ABDAE6994)
     */
    static allowPlayerSwitchAscent(): void;
    /**
     * `ALLOW_PLAYER_SWITCH_DESCENT` (0xAD5FDF34B81BFE79)
     */
    static allowPlayerSwitchDescent(): void;
    /**
     * `ALLOW_PLAYER_SWITCH_OUTRO` (0x74DE2E8739086740)
     */
    static allowPlayerSwitchOutro(): void;
    /**
     * `ALLOW_PLAYER_SWITCH_PAN` (0x43D1680C6D19A8E9)
     */
    static allowPlayerSwitchPan(): void;
    /**
     * `BEGIN_SRL` (0x9BADDC94EF83B823)
     */
    static beginSrl(): void;
    /**
     * `CLEAR_FOCUS` (0x31B73D1EA9F01DA2)
     */
    static clearFocus(): void;
    /**
     * `CLEAR_HD_AREA` (0xCE58B1CFB9290813)
     */
    static clearHdArea(): void;
    /**
     * `DISABLE_SWITCH_OUTRO_FX` (0xBD605B8E0E18B3BB)
     */
    static disableSwitchOutroFx(): void;
    /**
     * `DOES_ANIM_DICT_EXIST` (0x2DA49C3B79856961)
     */
    static doesAnimDictExist(animDict: string): boolean;
    /**
     * `ENABLE_SWITCH_PAUSE_BEFORE_DESCENT` (0xD4793DFF3AF2ABCD)
     */
    static enableSwitchPauseBeforeDescent(): void;
    /**
     * Clear the current srl and stop rendering the area selected by PREFETCH_SRL and started with BEGIN_SRL.
     *
     * `END_SRL` (0x0A41540E63C9EE17)
     */
    static endSrl(): void;
    /**
     * ```
     * x1, y1, z1 -- Coords of your ped model
     * x2, y2, z2 -- Coords of the ped you want to switch to
     * ```
     *
     * `GET_IDEAL_PLAYER_SWITCH_TYPE` (0xB5D7B26B45720E05)
     */
    static getIdealPlayerSwitchType(coords1: Vec3Like, coords2: Vec3Like): number;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `GET_GLOBAL_WATER_TYPE` (0xF741BD853611592D)
     */
    static get globalWaterType(): number;
    /**
     * `HAS_ANIM_DICT_LOADED` (0xD031A9162D01088C)
     */
    static hasAnimDictLoaded(animDict: string): boolean;
    /**
     * Gets whether the specified animation set has finished loading. An animation set provides movement animations for a ped.
     *
     * Animation set and clip set are synonymous. See [`SET_PED_MOVEMENT_CLIPSET`](#\_0xAF8A94EDE7712BEF).
     *
     * `HAS_ANIM_SET_LOADED` (0xC4EA073D86FB29B0)
     */
    static hasAnimSetLoaded(animSet: string): boolean;
    /**
     * ```
     * Alias for HAS_ANIM_SET_LOADED.
     * ```
     *
     * `HAS_CLIP_SET_LOADED` (0x318234F4F3738AF3)
     */
    static hasClipSetLoaded(clipSet: string): boolean;
    /**
     * `HAS_NAMED_PTFX_ASSET_LOADED` (0x8702416E512EC454)
     */
    static hasNamedPtfxAssetLoaded(fxName: string): boolean;
    /**
     * `HAS_PTFX_ASSET_LOADED` (0xCA7D9B86ECA7481B)
     */
    static get hasPtfxAssetLoaded(): boolean;
    /**
     * `INIT_CREATOR_BUDGET` (0xB5A4DB34FE89B88A)
     */
    static initCreatorBudget(): void;
    /**
     * `IS_IPL_ACTIVE` (0x88A741E44A2B3495)
     */
    static isIplActive(iplName: string): boolean;
    /**
     * `IS_NETWORK_LOADING_SCENE` (0x41CA5A33160EA4AB)
     */
    static get isNetworkLoadingScene(): boolean;
    /**
     * `IS_NEW_LOAD_SCENE_ACTIVE` (0xA41A05B6CB741B85)
     */
    static get isNewLoadSceneActive(): boolean;
    /**
     * `IS_NEW_LOAD_SCENE_LOADED` (0x01B8247A7A8B9AD1)
     */
    static get isNewLoadSceneLoaded(): boolean;
    /**
     * ```
     * Returns true if the player is currently switching, false otherwise.
     * (When the camera is in the sky moving from Trevor to Franklin for example)
     * ```
     *
     * `IS_PLAYER_SWITCH_IN_PROGRESS` (0xD9D2CFFF49FAB35F)
     */
    static get isPlayerSwitchInProgress(): boolean;
    /**
     * Returns true when the srl from BEGIN_SRL is loaded.
     *
     * `IS_SRL_LOADED` (0xD0263801A4C5B0BB)
     */
    static get isSrlLoaded(): boolean;
    /**
     * `IS_STREAMVOL_ACTIVE` (0xBC9823AB80A3DCAC)
     */
    static get isStreamvolActive(): boolean;
    /**
     * `IS_SWITCH_READY_FOR_DESCENT` (0xDFA80CB25D0A19B3)
     */
    static get isSwitchReadyForDescent(): boolean;
    /**
     * `IS_SWITCH_SKIPPING_DESCENT` (0x5B74EA8CFD5E3E7E)
     */
    static get isSwitchSkippingDescent(): boolean;
    /**
     * `LOAD_ALL_OBJECTS_NOW` (0xBD6E84632DD4CB3F)
     */
    static loadAllObjectsNow(): void;
    /**
     * 0 - default
     * 1 - HeistIsland
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `LOAD_GLOBAL_WATER_TYPE` (0x7E3F55ED251B76D3)
     */
    static loadGlobalWaterType(waterType: number): void;
    /**
     * `LOAD_SCENE` (0x4448EB75B4904BDB)
     */
    static loadScene(coords: Vec3Like): void;
    /**
     * `GET_LODSCALE` (0x0C15B0E443B2349D)
     */
    static get lodscale(): number;
    /**
     * ```
     * `radius` value is usually between `3f` and `7000f` in original 1868 scripts.
     * `p7` is 0, 1, 2, 3 or 4 used in decompiled scripts, 0 is by far the most common.
     * Returns True if success, used only 7 times in decompiled scripts of 1868
     * ```
     * @param pos World `` coordinate.
     * @param offset Offset `` coordinate.
     * @param radius Action radius, value is usually between `3f` and `7000f` in original 1868 scripts.
     * @param p7 0, 1, 2, 3 or 4 used in decompiled scripts, 0 is by far the most common.
     *
     * `NEW_LOAD_SCENE_START` (0x212A8D0D2BABFAC2)
     */
    static newLoadSceneStart(pos: Vec3Like, offset: Vec3Like, radius: number, p7: number): boolean;
    /**
     * ```
     * if (!sub_8f12("START LOAD SCENE SAFE")) {
     *     if (CUTSCENE::GET_CUTSCENE_TIME() > 4178) {
     *         STREAMING::_ACCFB4ACF53551B0(1973.845458984375, 3818.447265625, 32.43629837036133, 15.0, 2);
     *         sub_8e9e("START LOAD SCENE SAFE", 1);
     *     }
     * }
     * (Previously known as STREAMING::_NEW_LOAD_SCENE_START_SAFE)
     * ```
     *
     * `NEW_LOAD_SCENE_START_SPHERE` (0xACCFB4ACF53551B0)
     */
    static newLoadSceneStartSphere(coords: Vec3Like, radius: number, p4: number): boolean;
    /**
     * `NEW_LOAD_SCENE_STOP` (0xC197616D221FF4A4)
     */
    static newLoadSceneStop(): void;
    /**
     * `GET_NUMBER_OF_STREAMING_REQUESTS` (0x4060057271CEBC89)
     */
    static get numberOfStreamingRequests(): number;
    /**
     * ```
     * This allows you to override "extended distance scaling" setting. Needs to be called each frame.
     * Max scaling seems to be 200.0, normal is 1.0
     * See https://gfycat.com/DetailedHauntingIncatern
     * ```
     *
     * `OVERRIDE_LODSCALE_THIS_FRAME` (0xA76359FC80B2438E)
     */
    static overrideLodscaleThisFrame(scaling: number): void;
    /**
     * `GET_PLAYER_SHORT_SWITCH_STATE` (0x20F898A5D9782800)
     */
    static get playerShortSwitchState(): number;
    /**
     * `GET_PLAYER_SWITCH_INTERP_OUT_CURRENT_TIME` (0x5B48A06DD0E792A5)
     */
    static get playerSwitchInterpOutCurrentTime(): number;
    /**
     * `GET_PLAYER_SWITCH_INTERP_OUT_DURATION` (0x08C2D6C52A3104BB)
     */
    static get playerSwitchInterpOutDuration(): number;
    /**
     * `GET_PLAYER_SWITCH_JUMP_CUT_INDEX` (0x78C0D93253149435)
     */
    static get playerSwitchJumpCutIndex(): number;
    /**
     * `GET_PLAYER_SWITCH_STATE` (0x470555300D10B2A5)
     */
    static get playerSwitchState(): number;
    /**
     * `GET_PLAYER_SWITCH_TYPE` (0xB3C94A90D9FC9E62)
     */
    static get playerSwitchType(): number;
    /**
     * This native is used to attribute the SRL that BeginSrl is going to load. This is usually used for 'in-game' cinematics (not cutscenes but camera stuff) instead of SetFocusArea because it loads a specific area of the map which is pretty useful when the camera moves from distant areas.
     * For instance, GTA:O opening cutscene.
     *
     * https://pastebin.com/2EeKVeLA : a list of SRL found in srllist.meta
     * https://pastebin.com/zd9XYUWY : here is the content of a SRL file opened with codewalker.
     * @param srl A SRL name.
     *
     * `PREFETCH_SRL` (0x3D245789CE12982C)
     */
    static prefetchSrl(srl: string): void;
    /**
     * `REMOVE_ANIM_DICT` (0xF66A602F829E2A06)
     */
    static removeAnimDict(animDict: string): void;
    /**
     * Unloads the specified animation set. An animation set provides movement animations for a ped.
     *
     * Animation set and clip set are synonymous. See [`SET_PED_MOVEMENT_CLIPSET`](#\_0xAF8A94EDE7712BEF).
     *
     * `REMOVE_ANIM_SET` (0x16350528F93024B3)
     */
    static removeAnimSet(animSet: string): void;
    /**
     * ```
     * Alias for REMOVE_ANIM_SET.
     * ```
     *
     * `REMOVE_CLIP_SET` (0x01F73A131C18CD94)
     */
    static removeClipSet(clipSet: string): void;
    /**
     * IPL list can be found [here](https://gist.github.com/4mmonium/4c8a076b5f712a7cc64666003009a2e7).
     *
     * `REMOVE_IPL` (0xEE6C5AD3ECE0A82D)
     */
    static removeIpl(iplName: string): void;
    /**
     * `REMOVE_NAMED_PTFX_ASSET` (0x5F61EBBE1A00F96D)
     */
    static removeNamedPtfxAsset(fxName: string): void;
    /**
     * `REMOVE_PTFX_ASSET` (0x88C6814073DD4A73)
     */
    static removePtfxAsset(): void;
    /**
     * `REQUEST_ADDITIONAL_COLLISION_AT_COORD` (0xC9156DC11411A9EA)
     */
    static requestAdditionalCollisionAtCoord(coords: Vec3Like): void;
    /**
     * `REQUEST_ANIM_DICT` (0xD3BD40951412FEF6)
     */
    static requestAnimDict(animDict: string): void;
    /**
     * Starts loading the specified animation set. An animation set provides movement animations for a ped. See [`SET_PED_MOVEMENT_CLIPSET`](#\_0xAF8A94EDE7712BEF).
     *
     * `REQUEST_ANIM_SET` (0x6EA47DAE7FAD0EED)
     */
    static requestAnimSet(animSet: string): void;
    /**
     * `REQUEST_CLIP_SET` (0xD2A71E1A77418A49)
     */
    static requestClipSet(clipSet: string): void;
    /**
     * `REQUEST_COLLISION_AT_COORD` (0x07503F7948F491A7)
     */
    static requestCollisionAtCoord(coords: Vec3Like): void;
    /**
     * ```
     * Exemple: REQUEST_IPL("TrevorsTrailerTrash");
     * ```
     *
     * `REQUEST_IPL` (0x41B4893843BBDB74)
     */
    static requestIpl(iplName: string): void;
    /**
     * ```
     *  From the b678d decompiled scripts:
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("core_snow");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("fm_mission_controler");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("proj_xmas_firework");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_apartment_mp");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_biolab_heist");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_indep_fireworks");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_indep_parachute");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_indep_wheelsmoke");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_mp_cig_plane");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_mp_creator");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_mp_tankbattle");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_ornate_heist");
     *  STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_prison_break_heist_station");
     * ```
     *
     * `REQUEST_NAMED_PTFX_ASSET` (0xB80D8756B4668AB6)
     */
    static requestNamedPtfxAsset(fxName: string): void;
    /**
     * ```
     * maps script name (thread + 0xD0) by lookup via scriptfx.dat - does nothing when script name is empty
     * ```
     *
     * `REQUEST_PTFX_ASSET` (0x944955FB2A3935C8)
     */
    static requestPtfxAsset(): void;
    /**
     * ```
     * This is a NOP function. It does nothing at all.
     * ```
     *
     * `SET_DITCH_POLICE_MODELS` (0x42CBE54462D92634)
     */
    static setDitchPoliceModels(toggle: boolean): void;
    /**
     * ```
     * Override the area where the camera will render the terrain.
     * p3, p4 and p5 are usually set to 0.0
     * ```
     *
     * `SET_FOCUS_POS_AND_VEL` (0xBB7454BAFF08FE25)
     */
    static setFocusPosAndVel(coords: Vec3Like, offset: Vec3Like): void;
    /**
     * `SET_GAME_PAUSES_FOR_STREAMING` (0x717CD6E6FAEBBEDC)
     */
    static setGamePausesForStreaming(toggle: boolean): void;
    /**
     * `SET_HD_AREA` (0xB85F26619073E775)
     */
    static setHdArea(coords: Vec3Like, radius: number): void;
    /**
     * Enables the specified island. For more information, see islandhopper.meta
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     * @param islandName The name of the island to be enabled or disabled.
     * @param toggle A boolean value where `true` enables the island and `false` disables it.
     *
     * `SET_ISLAND_ENABLED` (0x9A9D1BA639675CF1)
     */
    static setIslandEnabled(islandName: string, toggle: boolean): void;
    /**
     * ```
     * Possible p0 values:
     * "prologue"
     * "Prologue_Main"
     * ```
     *
     * `SET_MAPDATACULLBOX_ENABLED` (0xAF12610C644A35C9)
     */
    static setMapdatacullboxEnabled(name: string, toggle: boolean): void;
    /**
     * Sets the memory budget level for ped population.
     * @param budgetLevel Ranges from `0` to `3`, where `0` is lowest (no peds) and `3` is the full budget level.
     *
     * `SET_PED_POPULATION_BUDGET` (0x8C95333CFC3340F3)
     */
    static setPedPopulationBudget(budgetLevel: number): void;
    /**
     * @param style Always 0
     *
     * `SET_PLAYER_SHORT_SWITCH_STYLE` (0x5F2013F8BC24EE69)
     */
    static setPlayerShortSwitchStyle(style: number): void;
    /**
     * ```
     * All names can be found in playerswitchestablishingshots.meta
     * ```
     *
     * `SET_PLAYER_SWITCH_ESTABLISHING_SHOT` (0x0FDE9DBFC0A6BC65)
     */
    static setPlayerSwitchEstablishingShot(name: string): void;
    /**
     * `SET_PLAYER_SWITCH_OUTRO` (0xC208B673CE446B61)
     */
    static setPlayerSwitchOutro(cameraCoord: Vec3Like, camRotation: Vec3Like, camFov: number, camFarClip: number, rotationOrder: RotationOrder | (number & {})): void;
    /**
     * `SET_REDUCE_PED_MODEL_BUDGET` (0x77B5F9A36BF96710)
     */
    static setReducePedModelBudget(toggle: boolean): void;
    /**
     * `SET_REDUCE_VEHICLE_MODEL_BUDGET` (0x80C527893080CCF3)
     */
    static setReduceVehicleModelBudget(toggle: boolean): void;
    /**
     * `SET_RENDER_HD_ONLY` (0x40AEFD1A244741F2)
     */
    static setRenderHdOnly(toggle: boolean): void;
    /**
     * `SET_SRL_TIME` (0xA74A541C6884E7B8)
     */
    static setSrlTime(p0: number): void;
    /**
     * `SET_STREAMING` (0x6E0C692677008888)
     */
    static setStreaming(toggle: boolean): void;
    /**
     * `SET_VEHICLE_POPULATION_BUDGET` (0xCB9E1EB3BE2AF4E9)
     */
    static setVehiclePopulationBudget(p0: number): void;
    /**
     * `SHUTDOWN_CREATOR_BUDGET` (0xCCE26000E9A6FAD7)
     */
    static shutdownCreatorBudget(): void;
    /**
     * `NETWORK_STOP_LOAD_SCENE` (0x64E630FAF5F60F44)
     */
    static stopLoadScene(): void;
    /**
     * `STOP_PLAYER_SWITCH` (0x95C0A5BBDC189AA1)
     */
    static stopPlayerSwitch(): void;
    /**
     * ```
     * Always returns zero.
     * ```
     *
     * `STREAMVOL_CREATE_FRUSTUM` (0x1F3F018BC3AFA77C)
     */
    static streamvolCreateFrustum(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number): number;
    /**
     * ```
     * Always returns zero.
     * ```
     *
     * `STREAMVOL_CREATE_LINE` (0x0AD9710CEE2F590F)
     */
    static streamvolCreateLine(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): number;
    /**
     * ```
     * Always returns zero.
     * ```
     *
     * `STREAMVOL_CREATE_SPHERE` (0x219C7B8D53E429FD)
     */
    static streamvolCreateSphere(coords: Vec3Like, rad: number, p4: number, p5: number): number;
    /**
     * `STREAMVOL_DELETE` (0x1EE7D8DF4425F053)
     */
    static streamvolDelete(unused: number): void;
    /**
     * `STREAMVOL_HAS_LOADED` (0x7D41E9D2D17C5B2D)
     */
    static streamvolHasLoaded(unused: number): boolean;
    /**
     * `STREAMVOL_IS_VALID` (0x07C313F94746702C)
     */
    static streamvolIsValid(unused: number): boolean;
    /**
     * `NETWORK_UPDATE_LOAD_SCENE` (0xC4582015556D1C46)
     */
    static updateLoadScene(): boolean;
    /**
     * ```
     * 0.0 = no memory used
     * 1.0 = all memory used
     *
     * Maximum model memory (as defined in common\data\missioncreatordata.meta) is 100 MiB
     *
     * GET_*
     * ```
     *
     * `GET_USED_CREATOR_MODEL_MEMORY_PERCENTAGE` (0x3D3D8B3BE5A83D35)
     */
    static get usedCreatorModelMemoryPercentage(): number;
    /**
     * REQUEST_ANIM_DICT + HAS_ANIM_DICT_LOADED
     *
     * `REQUEST_ANIM_DICT` (0xD3BD40951412FEF6)
     */
    static loadAnimDictAsync(animDict: string, timeoutMs?: number): Promise<string>;
    /**
     * REQUEST_ANIM_SET + HAS_ANIM_SET_LOADED
     *
     * `REQUEST_ANIM_SET` (0x6EA47DAE7FAD0EED)
     */
    static loadAnimSetAsync(animSet: string, timeoutMs?: number): Promise<string>;
    /**
     * REQUEST_CLIP_SET + HAS_CLIP_SET_LOADED
     *
     * `REQUEST_CLIP_SET` (0xD2A71E1A77418A49)
     */
    static loadClipSetAsync(clipSet: string, timeoutMs?: number): Promise<string>;
    /**
     * REQUEST_MODEL + HAS_MODEL_LOADED
     * @param model The model to request.
     *
     * `REQUEST_MODEL` (0x963D27A58DF860AC)
     */
    static loadModelAsync(model: ModelLike, timeoutMs?: number): Promise<number>;
    /**
     * REQUEST_NAMED_PTFX_ASSET + HAS_NAMED_PTFX_ASSET_LOADED
     *
     * `REQUEST_NAMED_PTFX_ASSET` (0xB80D8756B4668AB6)
     */
    static loadNamedPtfxAssetAsync(fxName: string, timeoutMs?: number): Promise<string>;
    /**
     * REQUEST_PTFX_ASSET + HAS_PTFX_ASSET_LOADED
     *
     * `REQUEST_PTFX_ASSET` (0x944955FB2A3935C8)
     */
    static loadPtfxAssetAsync(timeoutMs?: number): Promise<void>;
    /**
     * Streams the area around `position` (NEW_LOAD_SCENE_START_SPHERE) and resolves once it is loaded. Use it before a teleport. Only
     * one load scene exists on the client: one already running is stopped, even if another resource started it (its wait then times out).
     * Radius default 50.
     */
    static loadSceneAsync(position: Vec3Like, radius?: number, timeoutMs?: number): Promise<void>;
    /** Loads a texture dictionary for DRAW_SPRITE and the like (REQUEST_STREAMED_TEXTURE_DICT) and resolves with its name. */
    static loadTextureDictAsync(dict: string, timeoutMs?: number): Promise<string>;
    /** Loads an IPL (map data: interiors, props of a place) and resolves with its name once active. */
    static loadIplAsync(name: string, timeoutMs?: number): Promise<string>;
}
