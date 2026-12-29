import type { Reactions } from "../../shared/enums/Reactions.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity } from "./Entity.js";
export declare class Cfx {
    private constructor();
    /**
     * Activates built-in timecycle editing tool.
     *
     * `ACTIVATE_TIMECYCLE_EDITOR` (0xEEB9B76A)
     */
    static activateTimecycleEditor(): void;
    /**
     * Returns all player indices for 'active' physical players known to the client.
     * The data returned adheres to the following layout:
     *
     * ```
     * [127, 42, 13, 37]
     * ```
     *
     * `GET_ACTIVE_PLAYERS` (0xCF143FB9)
     */
    static get activePlayers(): unknown;
    /**
     * Adds an output for the specified audio submix.
     * @param submixId The input submix.
     * @param outputSubmixId The output submix. Use `0` for the master game submix.
     *
     * `ADD_AUDIO_SUBMIX_OUTPUT` (0xAC6E290D)
     */
    static addAudioSubmixOutput(submixId: number, outputSubmixId: number): void;
    /**
     * Adds the given model name hash to the list of valid models for the player ped's parachute.
     * @param modelNameHash Name hash of the model to allow to be used for the player ped's parachute
     *
     * `ADD_AUTHORIZED_PARACHUTE_MODEL` (0x8AC7AE9)
     */
    static addAuthorizedParachuteModel(modelNameHash: number): void;
    /**
     * Adds the given model name hash to the list of valid models for the player ped's parachute pack.
     * @param modelNameHash Name hash of the model to allow to be used for the player ped's parachute pack
     *
     * `ADD_AUTHORIZED_PARACHUTE_PACK_MODEL` (0x2E86DEA5)
     */
    static addAuthorizedParachutePackModel(modelNameHash: number): void;
    /**
     * Adds a listener for Console Variable changes.
     *
     * The function called expects to match the following signature:
     *
     * ```ts
     * function ConVarChangeListener(conVarName: string, reserved: any);
     * ```
     *
     * *   **conVarName**: The ConVar that changed.
     * *   **reserved**: Currently unused.
     * @param conVarFilter The Console Variable to listen for, this can be a pattern like "test:\*", or null for any
     * @param handler The handler function.
     *
     * `ADD_CONVAR_CHANGE_LISTENER` (0xAB7F7241)
     */
    static addConvarChangeListener(conVarFilter: string, handler: (...args: never[]) => unknown): number;
    /**
     * Adds new health config.
     * @param configName Name of health config. Cannot be default game health config name.
     * @param defaultHealth Default health value.
     * @param defaultArmor Default armor value.
     * @param fatiguedHealthThreshold Fatigued health threshold value.
     * @param injuredHealthThreshold Injured health threshold value.
     * @param dyingHealthThreshold Dying health threshold value.
     * @param hurtHealthThreshold Hurt health threshold value.
     * @param dogTakedownThreshold Dog takedown threshold value.
     * @param writheFromBulletThreshold Writhe from bulled threshold value.
     * @param meleeCardinalFatalAttack Melee cardinal fatal attack check value.
     * @param invincible Invincible value.
     *
     * `ADD_HEALTH_CONFIG` (0x9CBFD5C1)
     */
    static addHealthConfig(configName: string, defaultHealth: number, defaultArmor: number, defaultEndurance: number, fatiguedHealthThreshold: number, injuredHealthThreshold: number, dyingHealthThreshold: number, hurtHealthThreshold: number, dogTakedownThreshold: number, writheFromBulletThreshold: number, meleeCardinalFatalAttack: boolean, invincible: boolean): void;
    /**
     * Loads a minimap overlay from a GFx file in the current resource.
     *
     * If you need to control the depth of overlay use [`ADD_MINIMAP_OVERLAY_WITH_DEPTH`](#\_0xED0935B5).
     * @param name The path to a `.gfx` file in the current resource. It has to be specified as a `file`.
     *
     * `ADD_MINIMAP_OVERLAY` (0x4AFD2499)
     */
    static addMinimapOverlay(name: string): number;
    /**
     * Loads a minimap overlay from a GFx file in the current resource.
     * @param name The path to a `.gfx` file in the current resource. It has to be specified as a `file`.
     * @param depth The depth of new overlay on the minimap. Pass `-1` for game to figure out the highest depth itself. Should not be greater than `0x7EFFFFFD`.
     *
     * `ADD_MINIMAP_OVERLAY_WITH_DEPTH` (0xED0935B5)
     */
    static addMinimapOverlayWithDepth(name: string, depth: number): number;
    /**
     * Experimental natives, please do not use in a live environment.
     *
     * `ADD_REPLACE_TEXTURE` (0xA66F8F75)
     */
    static addReplaceTexture(origTxd: string, origTxn: string, newTxd: string, newTxn: string): void;
    /**
     * Adds a handler for changes to a state bag.
     *
     * The function called expects to match the following signature:
     *
     * ```ts
     * function StateBagChangeHandler(bagName: string, key: string, value: any, reserved: number, replicated: boolean);
     * ```
     *
     * *   **bagName**: The internal bag ID for the state bag which changed. This is usually `player:Source`, `entity:NetID`
     *     or `localEntity:Handle`.
     * *   **key**: The changed key.
     * *   **value**: The new value stored at key. The old value is still stored in the state bag at the time this callback executes.
     * *   **reserved**: Currently unused.
     * *   **replicated**: Whether the set is meant to be replicated.
     *
     * At this time, the change handler can't opt to reject changes.
     *
     * If bagName refers to an entity, use [GET_ENTITY_FROM_STATE_BAG_NAME](#\_0x4BDF1867) to get the entity handle
     * If bagName refers to a player, use [GET_PLAYER_FROM_STATE_BAG_NAME](#\_0xA56135E0) to get the player handle
     * @param keyFilter The key to check for, or null for no filter.
     * @param bagFilter The bag ID to check for such as `entity:65535`, or null for no filter.
     * @param handler The handler function.
     *
     * `ADD_STATE_BAG_CHANGE_HANDLER` (0x5BA35AAF)
     */
    static addStateBagChangeHandler(keyFilter: string, bagFilter: string, handler: (...args: never[]) => unknown): number;
    /**
     * `ADD_TEXT_ENTRY` (0x32CA01C3)
     */
    static addTextEntry(entryKey: string, entryText: string): void;
    /**
     * `ADD_TEXT_ENTRY_BY_HASH` (0x289DA860)
     */
    static addTextEntryByHash(entryKey: number | string, entryText: string): void;
    /**
     * Returns all rope handles. The data returned adheres to the following layout:
     *
     * ```
     * [ 770, 1026, 1282, 1538, 1794, 2050, 2306, 2562, 2818, 3074, 3330, 3586, 3842, 4098, 4354, 4610, ...]
     * ```
     *
     * `GET_ALL_ROPES` (0x760A2D67)
     */
    static get allRopes(): unknown;
    /**
     * Returns all track junctions on the client
     * The data returned adheres to the following structure:
     *
     * ```
     * [1, 2, 4, 6, 69, 420]
     * ```
     *
     * `GET_ALL_TRACK_JUNCTIONS` (0x81A08523)
     */
    static get allTrackJunctions(): unknown;
    /**
     * Returns all registered vehicle model names, including non-dlc vehicles and custom vehicles in no particular order.
     *
     * **Example output**
     *
     * ```
     * 	["dubsta", "dubsta2", "dubsta3", "myverycoolcar", "sultan", "sultanrs", ...]
     * ```
     *
     * This native will not return vehicles that are unregistered (i.e from a resource being stopped) during runtime.
     *
     * `GET_ALL_VEHICLE_MODELS` (0xD7531645)
     */
    static get allVehicleModels(): unknown;
    /**
     * A getter for [SET_AMBIENT_PED_RANGE_MULTIPLIER_THIS_FRAME](#\_0x0B919E1FB47CC4E0).
     *
     * `GET_AMBIENT_PED_RANGE_MULTIPLIER` (0xB550232D)
     */
    static get ambientPedRangeMultiplier(): number;
    /**
     * A getter for [SET_AMBIENT_VEHICLE_RANGE_MULTIPLIER_THIS_FRAME](#\_0x90B6DA738A9A25DA).
     *
     * `GET_AMBIENT_VEHICLE_RANGE_MULTIPLIER` (0x667EC929)
     */
    static get ambientVehicleRangeMultiplier(): number;
    /**
     * @param numEntries The number of cycle entries. Must be between 1 and 256
     * @param msPerCycle The duration in milliseconds of each cycle. Must be between 1000 and 86400000 (24 hours)
     *
     * `APPLY_WEATHER_CYCLES` (0x3422291C)
     */
    static applyWeatherCycles(numEntries: number, msPerCycle: number): boolean;
    /**
     * This is similar to the PushScaleformMovieFunction natives, except it calls in the `TIMELINE` of a minimap overlay.
     * @param miniMap The minimap overlay ID.
     * @param fnName A function in the overlay's TIMELINE.
     *
     * `CALL_MINIMAP_SCALEFORM_FUNCTION` (0x4C89C0ED)
     */
    static callMinimapScaleformFunction(miniMap: number, fnName: string): boolean;
    /**
     * `GET_CALMING_QUAD_COUNT` (0xCEBFC42)
     */
    static get calmingQuadCount(): number;
    /**
     * Cancels the currently executing event.
     *
     * `CANCEL_EVENT` (0xFA29D35D)
     */
    static cancelEvent(): void;
    /**
     * @param sourceModifierName The source timecycle name.
     * @param clonedModifierName The clone timecycle name, must be unique.
     *
     * `CLONE_TIMECYCLE_MODIFIER` (0x54D636B3)
     */
    static cloneTimecycleModifier(sourceModifierName: string, clonedModifierName: string): number;
    /**
     * Commits the backing pixels to the specified runtime texture.
     * @param tex The runtime texture handle.
     *
     * `COMMIT_RUNTIME_TEXTURE` (0x19D81F4E)
     */
    static commitRuntimeTexture(tex: number): void;
    /**
     * Creates an audio submix with the specified name, or gets the existing audio submix by that name.
     * @param name The audio submix name.
     *
     * `CREATE_AUDIO_SUBMIX` (0x658D2BC8)
     */
    static createAudioSubmix(name: string): number;
    /**
     * Creates a volume where water effects do not apply.
     * Useful for preventing water collisions from flooding areas underneath them.
     * This has no effect on waterquads, only water created from drawables and collisions.
     * Don't create volumes when your local ped is swimming (e.g. use IS_PED_SWIMMING in your scripts before you call this)
     * @param min The min X component of the AABB volume where water does not affect the player. / The min Y component for the AABB volume. / The min Z component for the AABB volume.
     * @param max The max component for the AABB volume.
     *
     * `CREATE_DRY_VOLUME` (0xEB1C6DD)
     */
    static createDryVolume(min: Vec3Like, max: Vec3Like): number;
    /**
     * Creates a blank runtime texture.
     * @param txd A handle to the runtime TXD to create the runtime texture in.
     * @param txn The name for the texture in the runtime texture dictionary.
     * @param width The width of the new texture.
     * @param height The height of the new texture.
     *
     * `CREATE_RUNTIME_TEXTURE` (0xFEC3766D)
     */
    static createRuntimeTexture(txd: number, txn: string, width: number, height: number): number;
    /**
     * Creates a runtime texture from a DUI handle.
     * @param txd A handle to the runtime TXD to create the runtime texture in.
     * @param txn The name for the texture in the runtime texture dictionary.
     * @param duiHandle The DUI handle returned from GET_DUI_HANDLE.
     *
     * `CREATE_RUNTIME_TEXTURE_FROM_DUI_HANDLE` (0xB135472B)
     */
    static createRuntimeTextureFromDuiHandle(txd: number, txn: string, duiHandle: string): number;
    /**
     * Creates a runtime texture from the specified file in the current resource or a base64 data URL.
     * @param txd A handle to the runtime TXD to create the runtime texture in.
     * @param txn The name for the texture in the runtime texture dictionary.
     * @param fileName The file name of an image to load or a base64 data URL. This should preferably be a PNG, and has to be specified as a `file` in the resource manifest.
     *
     * `CREATE_RUNTIME_TEXTURE_FROM_IMAGE` (0x786D8BC3)
     */
    static createRuntimeTextureFromImage(txd: number, txn: string, fileName: string): number;
    /**
     * Creates a runtime texture dictionary with the specified name.
     * Example:
     *
     * ```lua
     * local txd = CreateRuntimeTxd('meow')
     * ```
     * @param name The name for the runtime TXD.
     *
     * `CREATE_RUNTIME_TXD` (0x1F3AC778)
     */
    static createRuntimeTxd(name: string): number;
    /**
     * Create a clean timecycle modifier. See [`SET_TIMECYCLE_MODIFIER_VAR`](#\_0x6E0A422B) to add variables.
     * @param modifierName The new timecycle name, must be unique.
     *
     * `CREATE_TIMECYCLE_MODIFIER` (0x70FA2AFA)
     */
    static createTimecycleModifier(modifierName: string): number;
    /**
     * This native returns the currently used game's name.
     *
     * `GET_CURRENT_GAME_NAME` (0xACA18ECD)
     */
    static get currentGameName(): string;
    /**
     * Returns the name of the currently executing resource.
     *
     * `GET_CURRENT_RESOURCE_NAME` (0xE5E9EBBB)
     */
    static get currentResourceName(): string;
    /**
     * Returns the peer address of the remote game server that the user is currently connected to.
     *
     * `GET_CURRENT_SERVER_ENDPOINT` (0xEA11BFBA)
     */
    static get currentServerEndpoint(): string;
    /**
     * `DELETE_FUNCTION_REFERENCE` (0x1E86F206)
     */
    static deleteFunctionReference(referenceIdentity: string): void;
    /**
     * @param key The key to delete
     *
     * `DELETE_RESOURCE_KVP` (0x7389B5DF)
     */
    static deleteResourceKvp(key: string): void;
    /**
     * Nonsynchronous [DELETE_RESOURCE_KVP](#\_0x7389B5DF) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to delete
     *
     * `DELETE_RESOURCE_KVP_NO_SYNC` (0x4152C90)
     */
    static deleteResourceKvpNoSync(key: string): void;
    /**
     * Disables the editor runtime mode, changing game behavior to not track entity metadata.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     *
     * `DISABLE_EDITOR_RUNTIME` (0xB1622B17)
     */
    static disableEditorRuntime(): void;
    /**
     * Disables the game's afk camera that starts panning around after 30 seconds of inactivity.
     * @param state On/Off
     *
     * `DISABLE_IDLE_CAMERA` (0x3D5AB7F0)
     */
    static disableIdleCamera(state: boolean): void;
    /**
     * Disables the specified `rawKeyIndex`, making it not trigger the regular `IS_RAW_KEY_*` natives.
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `DISABLE_RAW_KEY_THIS_FRAME` (0x8BCF0014)
     */
    static disableRawKeyThisFrame(rawKeyIndex: number): boolean;
    /**
     * Disables the game's afk camera that starts panning around after 30 seconds of inactivity(While riding in a car as a passenger)
     * @param state On/Off
     *
     * `DISABLE_VEHICLE_PASSENGER_IDLE_CAMERA` (0x5C140555)
     */
    static disableVehiclePassengerIdleCamera(state: boolean): void;
    /**
     * Disables the game's world horizon lods rendering (see `farlods.#dd`).
     * Using the island hopper natives might also affect this state.
     * @param state On/Off
     *
     * `DISABLE_WORLDHORIZON_RENDERING` (0xA9C92CDC)
     */
    static disableWorldhorizonRendering(state: boolean): void;
    /**
     * @param modifierName The name of timecycle modifier.
     * @param varName The name of timecycle variable.
     *
     * `DOES_TIMECYCLE_MODIFIER_HAS_VAR` (0xC53BB6D3)
     */
    static doesTimecycleModifierHasVar(modifierName: string, varName: string): boolean;
    /**
     * Returns a list of door system entries: a door system hash (see [ADD_DOOR_TO_SYSTEM](#\_0x6F8838D03D1DC226)) and its object handle.
     *
     * The data returned adheres to the following layout:
     *
     * ```
     * [{doorHash1, doorHandle1}, ..., {doorHashN, doorHandleN}]
     * ```
     *
     * `DOOR_SYSTEM_GET_ACTIVE` (0xF65BBA4B)
     */
    static doorSystemGetActive(): unknown;
    /**
     * `DOOR_SYSTEM_GET_SIZE` (0x237613B3)
     */
    static doorSystemGetSize(): number;
    /**
     * Allows drawing advanced light effects, known as coronas, which support flares, volumetric lighting, and customizable glow properties.
     * @param pos The position of the corona origin.
     * @param size The size of the corona.
     * @param alpha The alpha component of the marker color, on a scale from 0-255.
     * @param red The red component of the marker color, on a scale from 0-255.
     * @param green The green component of the marker color, on a scale from 0-255.
     * @param blue The blue component of the marker color, on a scale from 0-255.
     * @param intensity The intensity of the corona.
     * @param zBias zBias slightly shifts the depth of surfaces to make sure they don’t overlap or cause visual glitches when they are very close together. The zBias value are usually in the range of 0.0 to 1.0.
     * @param dir The direction of the corona.
     * @param viewThreshold The view threshold is to determine the fading of the corona based on the distance.
     * @param innerAngle The inner angle of the corona.
     * @param outerAngle The outer angle of the corona.
     * @param flags The corona flags.
     *
     * `DRAW_CORONA` (0xFF44780E)
     */
    static drawCorona(pos: Vec3Like, size: number, alpha: number, red: number, green: number, blue: number, intensity: number, zBias: number, dir: Vec3Like, viewThreshold: number, innerAngle: number, outerAngle: number, flags: number): void;
    /**
     * Draws a gizmo. This function supports SDK infrastructure and is not intended to be used directly from your code.
     *
     * This should be used from JavaScript or another language supporting mutable buffers like ArrayBuffer.
     *
     * Matrix layout is as follows:
     *
     * *   Element \[0], \[1] and \[2] should represent the right vector.
     * *   Element \[4], \[5] and \[6] should represent the forward vector.
     * *   Element \[8], \[9] and \[10] should represent the up vector.
     * *   Element \[12], \[13] and \[14] should represent X, Y and Z translation coordinates.
     * *   All other elements should be \[0, 0, 0, 1].
     * @param matrixPtr A mutable pointer to a 64-byte buffer of floating-point values, representing an XMFLOAT4X4 in layout.
     * @param id A unique identifier of what the gizmo is affecting.
     *
     * `DRAW_GIZMO` (0xEB2EDCA2)
     */
    static drawGizmo(matrixPtr: number, id: string): boolean;
    /**
     * Draw a glow sphere this frame. Up to 256 per single frame.
     * @param pos Position .
     * @param radius Sphere radius.
     * @param colorR Red.
     * @param colorG Green.
     * @param colorB Blue.
     * @param intensity Intensity.
     * @param invert Invert rendering.
     * @param marker Draw as a marker, otherwise as an overlay.
     *
     * `DRAW_GLOW_SPHERE` (0xBD25EC89)
     */
    static drawGlowSphere(pos: Vec3Like, radius: number, colorR: number, colorG: number, colorB: number, intensity: number, invert: boolean, marker: boolean): void;
    /**
     * Draw the prepared light.
     *
     * `DRAW_LIGHT` (0x374E5298)
     */
    static drawLight(): void;
    /**
     * Like DRAW_RECT, but it's a line.
     * @param x1 First x.
     * @param y1 First y.
     * @param x2 Second x.
     * @param y2 Second y.
     * @param width Width of line.
     * @param r_ Red.
     * @param g Green.
     * @param b Blue.
     * @param a Alpha.
     *
     * `DRAW_LINE_2D` (0xB856A90)
     */
    static drawLine2d(x1: number, y1: number, x2: number, y2: number, width: number, r_: number, g: number, b: number, a: number): void;
    /**
     * DRAW_RECT, but with a rotation. Seems to be broken.
     *
     * `DRAW_RECT_ROTATED` (0xEC37C168)
     */
    static drawRectRotated(x: number, y: number, width: number, height: number, rotation: number, r_: number, g: number, b: number, a: number): void;
    /**
     * `DUPLICATE_FUNCTION_REFERENCE` (0xF4E2079D)
     */
    static duplicateFunctionReference(referenceIdentity: string): string;
    /**
     * Enables the editor runtime mode, changing game behavior to track entity metadata.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     *
     * `ENABLE_EDITOR_RUNTIME` (0xC383871D)
     */
    static enableEditorRuntime(): void;
    /**
     * @param handle The KVP find handle returned from [START_FIND_KVP](#\_0xDD379006)
     *
     * `END_FIND_KVP` (0xB3210203)
     */
    static endFindKvp(handle: number): void;
    /**
     * `END_FIND_OBJECT` (0xDEDA4E50)
     */
    static endFindObject(findHandle: number): void;
    /**
     * `END_FIND_PED` (0x9615C2AD)
     */
    static endFindPed(findHandle: number): void;
    /**
     * `END_FIND_PICKUP` (0x3C407D53)
     */
    static endFindPickup(findHandle: number): void;
    /**
     * `END_FIND_VEHICLE` (0x9227415A)
     */
    static endFindVehicle(findHandle: number): void;
    /**
     * Enters cursor mode, suppressing mouse movement to the game and displaying a mouse cursor instead. This function supports
     * SDK infrastructure and is not intended to be used directly from your code.
     *
     * `ENTER_CURSOR_MODE` (0x780DA86)
     */
    static enterCursorMode(): void;
    /**
     * Depending on your use case you may need to use `add_acl resource.<your_resource_name> command.<command_name> allow` to use this native in your resource.
     *
     * `EXECUTE_COMMAND` (0x561C060B)
     */
    static executeCommand(commandString: string): void;
    /**
     * A getter for [SET_FALL_DAMAGE_LAND_ON_FOOT_MULTIPLIER](#\_0x164A08C9).
     *
     * `GET_FALL_DAMAGE_LAND_ON_FOOT_MULTIPLIER` (0x2C048945)
     */
    static get fallDamageLandOnFootMultiplier(): number;
    /**
     * A setter for [GET_FALL_DAMAGE_LAND_ON_FOOT_MULTIPLIER](#\_0x3C8A1C92).
     * @param multiplier fall damage multiplier to apply when a ped lands on foot from a fall below the kill fall height threshold (i.e., when the fall does not cause instant death). Default value is `3.0`.
     *
     * `SET_FALL_DAMAGE_LAND_ON_FOOT_MULTIPLIER` (0xA9EC9A79)
     */
    static set fallDamageLandOnFootMultiplier(multiplier: number);
    /**
     * A getter for [SET_FALL_DAMAGE_MULTIPLIER](#\_0xF2E1A531).
     *
     * `GET_FALL_DAMAGE_MULTIPLIER` (0x7C46A6F0)
     */
    static get fallDamageMultiplier(): number;
    /**
     * A setter for [GET_FALL_DAMAGE_MULTIPLIER](#\_0x2D6A0A83).
     * @param multiplier fall damage multiplier applied to all peds when calculating fall damage from falls below the kill fall height threshold (i.e., when the fall does not cause instant death). Default value is `7.0`.
     *
     * `SET_FALL_DAMAGE_MULTIPLIER` (0xB43B621B)
     */
    static set fallDamageMultiplier(multiplier: number);
    /**
     * @param handle The KVP find handle returned from [START_FIND_KVP](#\_0xDD379006)
     *
     * `FIND_KVP` (0xBD7BEBC5)
     */
    static findKvp(handle: number): string;
    /**
     * `FIND_NEXT_OBJECT` (0x4E129DBF)
     */
    static findNextObject(findHandle: number, outEntity: Entity | number): [result: boolean, outEntity: Entity | undefined];
    /**
     * `FIND_NEXT_PED` (0xAB09B548)
     */
    static findNextPed(findHandle: number, outEntity: Entity | number): [result: boolean, outEntity: Entity | undefined];
    /**
     * `FIND_NEXT_PICKUP` (0x4107EF0F)
     */
    static findNextPickup(findHandle: number, outEntity: Entity | number): [result: boolean, outEntity: Entity | undefined];
    /**
     * `FIND_NEXT_VEHICLE` (0x8839120D)
     */
    static findNextVehicle(findHandle: number, outEntity: Entity | number): [result: boolean, outEntity: Entity | undefined];
    /**
     * Forces the game snow pass to render.
     * @param enabled Whether or not to force rendering to use a snow pass.
     *
     * `FORCE_SNOW_PASS` (0xE6E16170)
     */
    static forceSnowPass(enabled: boolean): void;
    /**
     * An internal function for converting a stack trace object to a string.
     *
     * `FORMAT_STACK_TRACE` (0xD70C3BCA)
     */
    static formatStackTrace(traceData: unknown): string;
    /**
     * `GET_FUEL_CONSUMPTION_RATE_MULTIPLIER` (0x5550BF9F)
     */
    static get fuelConsumptionRateMultiplier(): number;
    /**
     * Sets fuel consumption rate multiplier for all vehicles operated by a player. This is a way to slow down or speed up fuel consumption for all vehicles at a time. If 0 - it practically means that fuel will not be consumed. By default is set to 1.
     *
     * When the multiplier is set to 1 a default 65 litre gas tank car with average fuel consumption can stay idle for ~16.67 hours or run with max RPM for ~2.5 hours.
     *
     * To customize fuel consumption per vehicle / vehicle class use [`SET_HANDLING_FLOAT`](#\_0x90DD01C)/[`SET_VEHICLE_HANDLING_FLOAT`](#\_0x488C86D2) natives with `fieldName` equal to `fPetrolConsumptionRate`. By default it is set to 0.5 for all vehicles.
     * @param multiplier Global fuel consumption multiplier. If negative - 0 will be used instead.
     *
     * `SET_FUEL_CONSUMPTION_RATE_MULTIPLIER` (0x845F3E5C)
     */
    static set fuelConsumptionRateMultiplier(multiplier: number);
    /**
     * `GET_FUEL_CONSUMPTION_STATE` (0xC66CD90C)
     */
    static get fuelConsumptionState(): boolean;
    /**
     * Turns on and off fuel consumption in all vehicles operated by a player. NPC operated vehicles will not consume fuel to avoid traffic disruptions.
     *
     * The default Gta5 behaviour is fuel consumption turned off.
     * @param state True to turn on. False to turn off.
     *
     * `SET_FUEL_CONSUMPTION_STATE` (0x81DAD03E)
     */
    static set fuelConsumptionState(state: boolean);
    /**
     * Returns the internal build number of the current game being executed.
     *
     * Possible values:
     *
     * *   FiveM
     *     *   1604
     *     *   2060
     *     *   2189
     *     *   2372
     *     *   2545
     *     *   2612
     *     *   2699
     *     *   2802
     *     *   2944
     *     *   3095
     *     *   3258
     *     *   3323
     *     *   3407
     *     *   3570
     *     *   3751
     *     *   3788
     * *   RedM
     *     *   1311
     *     *   1355
     *     *   1436
     *     *   1491
     * *   LibertyM
     *     *   43
     * *   FXServer
     *     *   0
     *
     * `GET_GAME_BUILD_NUMBER` (0x804B9F7B)
     */
    static get gameBuildNumber(): number;
    /**
     * Returns the current game being executed.
     *
     * Possible values:
     *
     * | Return value | Meaning                        |
     * | ------------ | ------------------------------ |
     * | `fxserver`   | Server-side code ('Duplicity') |
     * | `fivem`      | FiveM for GTA V                |
     * | `libertym`   | LibertyM for GTA IV            |
     * | `redm`       | RedM for Red Dead Redemption 2 |
     *
     * `GET_GAME_NAME` (0xE8EAA18B)
     */
    static get gameName(): string;
    /**
     * This native returns the index of a calming quad if the given point is inside its bounds.
     * @param x The X coordinate
     * @param y The Y coordinate
     *
     * `GET_CALMING_QUAD_AT_COORDS` (0x870E8B40)
     */
    static getCalmingQuadAtCoords(x: number, y: number): number;
    /**
     * @param waterQuad The calming quad index
     *
     * `GET_CALMING_QUAD_BOUNDS` (0xFF60E63)
     */
    static getCalmingQuadBounds(waterQuad: number): [result: boolean, minX: number, minY: number, maxX: number, maxY: number];
    /**
     * @param waterQuad The calming quad index
     *
     * `GET_CALMING_QUAD_DAMPENING` (0xB0E3A058)
     */
    static getCalmingQuadDampening(waterQuad: number, calmingQuadDampening: number): [result: boolean, calmingQuadDampening: number];
    /**
     * Can be used to get a console variable of type `char*`, for example a string.
     * @param varName The console variable to look up.
     * @param default_ The default value to set if none is found.
     *
     * `GET_CONVAR` (0x6CCD2564)
     */
    static getConvar(varName: string, default_: string): string;
    /**
     * Can be used to get a console variable casted back to `bool`.
     * @param varName The console variable to look up.
     * @param defaultValue The default value to set if none is found.
     *
     * `GET_CONVAR_BOOL` (0x7E8EBFE5)
     */
    static getConvarBool(varName: string, defaultValue: boolean): boolean;
    /**
     * This will have floating point inaccuracy.
     * @param varName The console variable to get
     * @param defaultValue The default value to set, if none are found.
     *
     * `GET_CONVAR_FLOAT` (0x9E666D)
     */
    static getConvarFloat(varName: string, defaultValue: number): number;
    /**
     * Can be used to get a console variable casted back to `int` (an integer value).
     * @param varName The console variable to look up.
     * @param default_ The default value to set if none is found (variable not set using [SET_CONVAR](#\_0x341B16D2), or not accessible).
     *
     * `GET_CONVAR_INT` (0x935C0AB2)
     */
    static getConvarInt(varName: string, default_: number): number;
    /**
     * ### Supported types
     *
     * *   \[1] : Peds (including animals) and players.
     * *   \[2] : Vehicles.
     * *   \[3] : Objects (props), doors, and projectiles.
     *
     * ### Coordinates need to be send unpacked (x,y,z)
     *
     * ```lua
     *
     * -- Define the allowed model hashes
     * local allowedModelHashes = { GetHashKey("p_crate03x"), GetHashKey("p_crate22x") }
     *
     * -- Get the player's current coordinates
     * local playerCoords = GetEntityCoords(PlayerPedId())
     *
     * -- Retrieve all entities of type Object (type 3) within a radius of 10.0 units
     * -- that match the allowed model hashes
     * -- and sort output entities by distance
     * local entities = GetEntitiesInRadius(playerCoords.x, playerCoords.y, playerCoords.z, 10.0, 3, true, allowedModelHashes)
     *
     * -- Iterate through the list of entities and print their ids
     * for i = 1, #entities do
     *     local entity = entities[i]
     *     print(entity)
     * end
     *
     * ```
     * @param coords The coordinate.
     * @param radius Max distance from coordinate to entity
     * @param entityType Entity types see list below
     * @param sortByDistance Sort output entites by distance from nearest to farthest
     * @param models List of allowed models its also optional
     *
     * `GET_ENTITIES_IN_RADIUS` (0xDFFBA12F)
     */
    static getEntitiesInRadius(coords: Vec3Like, radius: number, entityType: number, sortByDistance: boolean, models: unknown): unknown;
    /**
     * Returns the transient entity index for a specified mapdata/entity pair.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param mapdata The input map data index from GET_MAPDATA_FROM_HASH_KEY.
     * @param entity The input entity handle from GET_ENTITY_MAPDATA_OWNER.
     *
     * `GET_ENTITY_INDEX_FROM_MAPDATA` (0xEE43540D)
     */
    static getEntityIndexFromMapdata(mapdata: number, entity: number): number;
    /**
     * A getter for [SET_RESOURCE_KVP_FLOAT](#\_0x9ADD2938), but for a specified resource.
     * @param resource The resource to fetch from.
     * @param key The key to fetch
     *
     * `GET_EXTERNAL_KVP_FLOAT` (0x3CC98B25)
     */
    static getExternalKvpFloat(resource: string, key: string): number;
    /**
     * A getter for [SET_RESOURCE_KVP_INT](#\_0x6A2B1E8), but for a specified resource.
     * @param resource The resource to fetch from.
     * @param key The key to fetch
     *
     * `GET_EXTERNAL_KVP_INT` (0x12B8D689)
     */
    static getExternalKvpInt(resource: string, key: string): number;
    /**
     * A getter for [SET_RESOURCE_KVP](#\_0x21C7A35B), but for a specified resource.
     * @param resource The resource to fetch from.
     * @param key The key to fetch
     *
     * `GET_EXTERNAL_KVP_STRING` (0x9080363A)
     */
    static getExternalKvpString(resource: string, key: string): string;
    /**
     * Returns a list of entity handles (script GUID) for all entities in the specified pool - the data returned is an array as
     * follows:
     *
     * ```json
     * [ 770, 1026, 1282, 1538, 1794, 2050, 2306, 2562, 2818, 3074, 3330, 3586, 3842, 4098, 4354, 4610, ...]
     * ```
     *
     * ### Supported pools
     *
     * *   `CPed`: Peds (including animals) and players.
     * *   `CObject`: Objects (props), doors, and projectiles.
     * *   `CNetObject`: Networked objects
     * *   `CVehicle`: Vehicles.
     * *   `CPickup`: Pickups.
     * @param poolName The pool name to get a list of entities from.
     *
     * `GET_GAME_POOL` (0x2B9D4F50)
     */
    static getGamePool(poolName: string): unknown;
    /**
     * See [SET_SCRIPT_GFX_ALIGN](#\_0xB8A850F20A067EB6) for details about how gfx align works.
     * @param id The hud component id.
     *
     * `GET_HUD_COMPONENT_ALIGN` (0xCD949E20)
     */
    static getHudComponentAlign(id: number): [horizontalAlign: number, verticalAlign: number];
    /**
     * @param id The hud component id.
     *
     * `GET_HUD_COMPONENT_NAME` (0xA91866BC)
     */
    static getHudComponentName(id: number): string;
    /**
     * @param id The hud component id.
     *
     * `GET_HUD_COMPONENT_SIZE` (0x12217D33)
     */
    static getHudComponentSize(id: number): Vector3;
    /**
     * Retrieves the map data entity handle.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param mapDataHash A mapdata hash from `mapDataLoaded` event.
     * @param entityInternalIdx An internal entity's index.
     * @param entityHandle The output entity handle.
     *
     * `GET_MAPDATA_ENTITY_HANDLE` (0x30AA6911)
     */
    static getMapdataEntityHandle(mapDataHash: number, entityInternalIdx: number, entityHandle: number): [result: boolean, entityHandle: number];
    /**
     * Returns mapdata's entity matrix. This function supports SDK infrastructure and is not intended to be used directly from your code.
     *
     * This should be used from JavaScript or another language supporting mutable buffers like ArrayBuffer.
     *
     * Matrix layout is as follows:
     *
     * *   Element \[0], \[1] and \[2] should represent the right vector.
     * *   Element \[4], \[5] and \[6] should represent the forward vector.
     * *   Element \[8], \[9] and \[10] should represent the up vector.
     * *   Element \[12], \[13] and \[14] should represent X, Y and Z translation coordinates.
     * *   All other elements should be \[0, 0, 0, 1].
     * @param mapDataHash A mapdata hash from `mapDataLoaded` event.
     * @param entityInternalIdx An internal entity's index.
     * @param matrixPtr A mutable pointer to a 64-byte buffer of floating-point values, representing an XMFLOAT4X4 in layout.
     *
     * `GET_MAPDATA_ENTITY_MATRIX` (0x2C3CDA93)
     */
    static getMapdataEntityMatrix(mapDataHash: number, entityInternalIdx: number, matrixPtr: number): boolean;
    /**
     * Returns the transient map data index for a specified hash.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param mapdataHandle The input map data handle.
     *
     * `GET_MAPDATA_FROM_HASH_KEY` (0xD29D8EDD)
     */
    static getMapdataFromHashKey(mapdataHandle: number | string): number;
    /**
     * Returns the zoom level data by index from mapzoomdata.meta file.
     * @param index Zoom level index.
     *
     * `GET_MAP_ZOOM_DATA_LEVEL` (0x1363A998)
     */
    static getMapZoomDataLevel(index: number): [result: boolean, zoomScale: number, zoomSpeed: number, scrollSpeed: number, tilesX: number, tilesY: number];
    /**
     * `GET_NUI_CURSOR_POSITION` (0xBDBA226F)
     */
    static getNuiCursorPosition(): [x: number, y: number];
    /**
     * Gets the amount of metadata values with the specified key existing in the specified resource's manifest.
     * See also: [Resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/)
     * @param resourceName The resource name.
     * @param metadataKey The key to look up in the resource manifest.
     *
     * `GET_NUM_RESOURCE_METADATA` (0x776E864)
     */
    static getNumResourceMetadata(resourceName: string, metadataKey: string): number;
    /**
     * On the server this will return the players source, on the client it will return the player handle.
     * @param bagName An internal state bag ID from the argument to a state bag change handler.
     *
     * `GET_PLAYER_FROM_STATE_BAG_NAME` (0xA56135E0)
     */
    static getPlayerFromStateBagName(bagName: string): number;
    /**
     * @param findIndex The index of the resource (starting at 0)
     *
     * `GET_RESOURCE_BY_FIND_INDEX` (0x387246B7)
     */
    static getResourceByFindIndex(findIndex: number): string;
    /**
     * Returns all commands registered by the specified resource.
     * The data returned adheres to the following layout:
     *
     * ```
     * [
     * {
     * "name": "cmdlist",
     * "resource": "example_resource",
     * "arity" = -1,
     * },
     * {
     * "name": "command1"
     * "resource": "example_resource2",
     * "arity" = -1,
     * }
     * ]
     * ```
     *
     * `GET_RESOURCE_COMMANDS` (0x97628584)
     */
    static getResourceCommands(resource: string): unknown;
    /**
     * A getter for [SET_RESOURCE_KVP_FLOAT](#\_0x9ADD2938).
     * @param key The key to fetch
     *
     * `GET_RESOURCE_KVP_FLOAT` (0x35BDCEEA)
     */
    static getResourceKvpFloat(key: string): number;
    /**
     * A getter for [SET_RESOURCE_KVP_INT](#\_0x6A2B1E8).
     * @param key The key to fetch
     *
     * `GET_RESOURCE_KVP_INT` (0x557B586A)
     */
    static getResourceKvpInt(key: string): number;
    /**
     * A getter for [SET_RESOURCE_KVP](#\_0x21C7A35B).
     * @param key The key to fetch
     *
     * `GET_RESOURCE_KVP_STRING` (0x5240DA5A)
     */
    static getResourceKvpString(key: string): string;
    /**
     * Gets the metadata value at a specified key/index from a resource's manifest.
     * See also: [Resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/)
     * @param resourceName The resource name.
     * @param metadataKey The key in the resource manifest.
     * @param index The value index, in a range from \[0..GET_NUM_RESOURCE_METDATA-1].
     *
     * `GET_RESOURCE_METADATA` (0x964BAB1D)
     */
    static getResourceMetadata(resourceName: string, metadataKey: string, index: number): string;
    /**
     * Returns the current state of the specified resource.
     * @param resourceName The name of the resource.
     *
     * `GET_RESOURCE_STATE` (0x4039B485)
     */
    static getResourceState(resourceName: string): string;
    /**
     * Gets the height of the specified runtime texture.
     * @param tex A handle to the runtime texture.
     *
     * `GET_RUNTIME_TEXTURE_HEIGHT` (0x3574AACE)
     */
    static getRuntimeTextureHeight(tex: number): number;
    /**
     * Gets the row pitch of the specified runtime texture, for use when creating data for `SET_RUNTIME_TEXTURE_ARGB_DATA`.
     * @param tex A handle to the runtime texture.
     *
     * `GET_RUNTIME_TEXTURE_PITCH` (0xCA0A085F)
     */
    static getRuntimeTexturePitch(tex: number): number;
    /**
     * Gets the width of the specified runtime texture.
     * @param tex A handle to the runtime texture.
     *
     * `GET_RUNTIME_TEXTURE_WIDTH` (0xC9F55558)
     */
    static getRuntimeTextureWidth(tex: number): number;
    /**
     * @param bagName The name of the bag.
     *
     * `GET_STATE_BAG_KEYS` (0x78D864C7)
     */
    static getStateBagKeys(bagName: string): unknown;
    /**
     * Returns the value of a state bag key.
     *
     * `GET_STATE_BAG_VALUE` (0x637F4C75)
     */
    static getStateBagValue(bagName: string, key: string): unknown;
    /**
     * @param modifierName The timecycle modifier name.
     *
     * `GET_TIMECYCLE_MODIFIER_INDEX_BY_NAME` (0x5F4CD0E2)
     */
    static getTimecycleModifierIndexByName(modifierName: string): number;
    /**
     * @param modifierIndex The timecycle modifier index.
     *
     * `GET_TIMECYCLE_MODIFIER_NAME_BY_INDEX` (0x28CB8608)
     */
    static getTimecycleModifierNameByIndex(modifierIndex: number): string;
    /**
     * @param modifierName The name of timecycle modifier.
     * @param varName The name of timecycle variable.
     *
     * `GET_TIMECYCLE_MODIFIER_VAR` (0xA7109E12)
     */
    static getTimecycleModifierVar(modifierName: string, varName: string): [result: boolean, value1: number, value2: number];
    /**
     * @param modifierName The timecycle modifier name.
     *
     * `GET_TIMECYCLE_MODIFIER_VAR_COUNT` (0x60FB60FE)
     */
    static getTimecycleModifierVarCount(modifierName: string): number;
    /**
     * @param modifierName The name of timecycle modifier.
     * @param modifierVarIndex The index of a variable on the specified timecycle modifier.
     *
     * `GET_TIMECYCLE_MODIFIER_VAR_NAME_BY_INDEX` (0xE874AB1D)
     */
    static getTimecycleModifierVarNameByIndex(modifierName: string, modifierVarIndex: number): string;
    /**
     * See [GET_TIMECYCLE_VAR_COUNT](#\_0x838B34D8).
     * @param varIndex The index of variable.
     *
     * `GET_TIMECYCLE_VAR_DEFAULT_VALUE_BY_INDEX` (0x3B90238)
     */
    static getTimecycleVarDefaultValueByIndex(varIndex: number): number;
    /**
     * See [GET_TIMECYCLE_VAR_COUNT](#\_0x838B34D8).
     * @param varIndex The index of variable.
     *
     * `GET_TIMECYCLE_VAR_NAME_BY_INDEX` (0xC6C55AAF)
     */
    static getTimecycleVarNameByIndex(varIndex: number): string;
    /**
     * @param track The track id (between 0 - 27)
     *
     * `GET_TRACK_BRAKING_DISTANCE` (0xBF482A5E)
     */
    static getTrackBrakingDistance(track: number): number;
    /**
     * @param track The track id (between 0 - 27)
     *
     * `GET_TRACK_MAX_SPEED` (0x34EE2BF3)
     */
    static getTrackMaxSpeed(track: number): number;
    /**
     * Gets the coordinates of a specific track node.
     * @param trackIndex The track index
     * @param trackNode The track node
     *
     * `GET_TRACK_NODE_COORDS` (0x1628548E)
     */
    static getTrackNodeCoords(trackIndex: number, trackNode: number): [result: boolean, coords: Vector3];
    /**
     * Gets the specified tracks node count.
     * @param trackIndex The track index
     *
     * `GET_TRACK_NODE_COUNT` (0x896A0C11)
     */
    static getTrackNodeCount(trackIndex: number): number;
    /**
     * A getter for [SET_VISUAL_SETTING_FLOAT](#\_0xD1D31681).
     * @param name The name of the value to get, such as `pedLight.color.red`.
     *
     * `GET_VISUAL_SETTING_FLOAT` (0x15346B4D)
     */
    static getVisualSettingFloat(name: string): number;
    /**
     * @param waterQuad The water quad index
     *
     * `GET_WATER_QUAD_ALPHA` (0x14088095)
     */
    static getWaterQuadAlpha(waterQuad: number): [result: boolean, a0: number, a1: number, a2: number, a3: number];
    /**
     * This native returns the index of a water quad if the given point is inside its bounds.
     *
     * *If you also want to check for water level, check out [`GetWaterQuadAtCoords_3d`](#\_0xF8E03DB8)*
     * @param x The X coordinate
     * @param y The Y coordinate
     *
     * `GET_WATER_QUAD_AT_COORDS` (0x17321452)
     */
    static getWaterQuadAtCoords(x: number, y: number): number;
    /**
     * This alternative implementation of [`GetWaterQuadAtCoords`](#\_0x17321452) also checks the height of the water level.
     * @param coords The X coordinate / The Y coordinate / The water level inside the water quad
     *
     * `GET_WATER_QUAD_AT_COORDS_3D` (0xF8E03DB8)
     */
    static getWaterQuadAtCoords3d(coords: Vec3Like): number;
    /**
     * @param waterQuad The water quad index
     *
     * `GET_WATER_QUAD_BOUNDS` (0x42E9A06A)
     */
    static getWaterQuadBounds(waterQuad: number): [result: boolean, minX: number, minY: number, maxX: number, maxY: number];
    /**
     * @param waterQuad The water quad index
     *
     * `GET_WATER_QUAD_HAS_LIMITED_DEPTH` (0x22EA3BD8)
     */
    static getWaterQuadHasLimitedDepth(waterQuad: number, hasLimitedDepth: number): [result: boolean, hasLimitedDepth: number];
    /**
     * @param waterQuad The water quad index
     *
     * `GET_WATER_QUAD_IS_INVISIBLE` (0x1DEDBD77)
     */
    static getWaterQuadIsInvisible(waterQuad: number, isInvisible: number): [result: boolean, isInvisible: number];
    /**
     * *level is defined as "z" in water.xml*
     * @param waterQuad The returned water quad level
     *
     * `GET_WATER_QUAD_LEVEL` (0x6523816B)
     */
    static getWaterQuadLevel(waterQuad: number, waterQuadLevel: number): [result: boolean, waterQuadLevel: number];
    /**
     * @param waterQuad The water quad index
     *
     * `GET_WATER_QUAD_NO_STENCIL` (0x6F4ACBA)
     */
    static getWaterQuadNoStencil(waterQuad: number, noStencil: number): [result: boolean, noStencil: number];
    /**
     * Valid type definitions:
     *
     * *   **0** Square
     * *   **1** Right triangle where the 90 degree angle is at maxX, minY
     * *   **2** Right triangle where the 90 degree angle is at minX, minY
     * *   **3** Right triangle where the 90 degree angle is at minX, maxY
     * *   **4** Right triangle where the 90 degree angle is at maxY, maxY
     * @param waterQuad The water quad index
     *
     * `GET_WATER_QUAD_TYPE` (0xE2501B8B)
     */
    static getWaterQuadType(waterQuad: number, waterType: number): [result: boolean, waterType: number];
    /**
     * @param waveQuad The wave quad index
     *
     * `GET_WAVE_QUAD_AMPLITUDE` (0x865139A3)
     */
    static getWaveQuadAmplitude(waveQuad: number, waveQuadAmplitude: number): [result: boolean, waveQuadAmplitude: number];
    /**
     * This native returns the index of a wave quad if the given point is inside its bounds.
     * @param x The X coordinate
     * @param y The Y coordinate
     *
     * `GET_WAVE_QUAD_AT_COORDS` (0x3F5A61A7)
     */
    static getWaveQuadAtCoords(x: number, y: number): number;
    /**
     * @param waveQuad The wave quad index
     *
     * `GET_WAVE_QUAD_BOUNDS` (0xF86136DB)
     */
    static getWaveQuadBounds(waveQuad: number): [result: boolean, minX: number, minY: number, maxX: number, maxY: number];
    /**
     * @param waveQuad The wave quad index
     *
     * `GET_WAVE_QUAD_DIRECTION` (0xCCE49A1C)
     */
    static getWaveQuadDirection(waveQuad: number): [result: boolean, directionX: number, directionY: number];
    /**
     * A getter for the accuracy spread of a weapon.
     * @param weaponHash Weapon name hash.
     *
     * `GET_WEAPON_ACCURACY_SPREAD` (0x5343721)
     */
    static getWeaponAccuracySpread(weaponHash: number | string): number;
    /**
     * A getter for `CWeaponAccuracyModifier` in a weapon component.
     * @param componentHash Weapon component name hash.
     *
     * `GET_WEAPON_COMPONENT_ACCURACY_MODIFIER` (0xC693E278)
     */
    static getWeaponComponentAccuracyModifier(componentHash: number | string): number;
    /**
     * A getter for `CameraHash` in a weapon scope component.
     * @param componentHash Weapon component name hash.
     *
     * `GET_WEAPON_COMPONENT_CAMERA_HASH` (0xACB7E68F)
     */
    static getWeaponComponentCameraHash(componentHash: number | string): number;
    /**
     * A getter for `ClipSize` in a weapon component.
     * @param componentHash Weapon component name hash.
     *
     * `GET_WEAPON_COMPONENT_CLIP_SIZE` (0xE14CF665)
     */
    static getWeaponComponentClipSize(componentHash: number | string): number;
    /**
     * A getter for `CWeaponDamageModifier` in a weapon component.
     * @param componentHash Weapon component name hash.
     *
     * `GET_WEAPON_COMPONENT_DAMAGE_MODIFIER` (0x4A0E3855)
     */
    static getWeaponComponentDamageModifier(componentHash: number | string): number;
    /**
     * A getter for `CWeaponFallOffModifier` damage modifier value in a weapon component.
     * @param componentHash Weapon component name hash.
     *
     * `GET_WEAPON_COMPONENT_RANGE_DAMAGE_MODIFIER` (0xE134FB8D)
     */
    static getWeaponComponentRangeDamageModifier(componentHash: number | string): number;
    /**
     * A getter for `CWeaponFallOffModifier` range modifier value in a weapon component.
     * @param componentHash Weapon component name hash.
     *
     * `GET_WEAPON_COMPONENT_RANGE_MODIFIER` (0x2FD0BC1B)
     */
    static getWeaponComponentRangeModifier(componentHash: number | string): number;
    /**
     * A getter for `ReticuleHash` in a weapon scope component.
     * @param componentHash Weapon component name hash.
     *
     * `GET_WEAPON_COMPONENT_RETICULE_HASH` (0xF9AB9297)
     */
    static getWeaponComponentReticuleHash(componentHash: number | string): number;
    /**
     * A getter for [\_SET_WEAPON_DAMAGE_MODIFIER](#\_0x4757F00BC6323CFE).
     * @param weaponHash Weapon name hash.
     *
     * `GET_WEAPON_DAMAGE_MODIFIER` (0xD979143)
     */
    static getWeaponDamageModifier(weaponHash: number | string): number;
    /**
     * A getter for the recoil shake amplitude of a weapon.
     * @param weaponHash Weapon name hash.
     *
     * `GET_WEAPON_RECOIL_SHAKE_AMPLITUDE` (0x5E1AF5F)
     */
    static getWeaponRecoilShakeAmplitude(weaponHash: number | string): number;
    /**
     * Converts a screen coordinate into its relative world coordinate.
     * @param screenX A screen horizontal axis coordinate (0.0 - 1.0).
     * @param screenY A screen vertical axis coordinate (0.0 - 1.0).
     *
     * `GET_WORLD_COORD_FROM_SCREEN_COORD` (0xC81D0659)
     */
    static getWorldCoordFromScreenCoord(screenX: number, screenY: number): [worldVector: Vector3, normalVector: Vector3];
    /**
     * A getter for [SET_GLOBAL_PASSENGER_MASS_MULTIPLIER](#\_0x3422291C).
     *
     * `GET_GLOBAL_PASSENGER_MASS_MULTIPLIER` (0x78951816)
     */
    static get globalPassengerMassMultiplier(): number;
    /**
     * @param massMul Weight of each passenger (not counting the driver) as a percentage of vehicle mass. Is applied to all vehicles. Default value is 0.05
     *
     * `SET_GLOBAL_PASSENGER_MASS_MULTIPLIER` (0x1C47F6AC)
     */
    static set globalPassengerMassMultiplier(massMul: number);
    /**
     * Returns whether or not the specific minimap overlay has loaded.
     * @param id A minimap overlay ID.
     *
     * `HAS_MINIMAP_OVERLAY_LOADED` (0xF7535F32)
     */
    static hasMinimapOverlayLoaded(id: number): boolean;
    /**
     * `GET_INSTANCE_ID` (0x9F1C4383)
     */
    static get instanceId(): number;
    /**
     * `GET_INVOKING_RESOURCE` (0x4D52FE5B)
     */
    static get invokingResource(): string | undefined;
    /**
     * `IS_ACE_ALLOWED` (0x7EBB9929)
     */
    static isAceAllowed(object: string): boolean;
    /**
     * Returns true if the minimap is currently expanded. False if it's the normal minimap state.
     * Use [`IsBigmapFull`](#\_0x66EE14B2) to check if the full map is currently revealed on the minimap.
     *
     * `IS_BIGMAP_ACTIVE` (0xFFF65C63)
     */
    static get isBigmapActive(): boolean;
    /**
     * `IS_BIGMAP_FULL` (0x66EE14B2)
     */
    static get isBigmapFull(): boolean;
    /**
     * Gets if the specified `rawKeyIndex` is pressed down, even if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014).
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_DISABLED_RAW_KEY_DOWN` (0x36366EC3)
     */
    static isDisabledRawKeyDown(rawKeyIndex: number): boolean;
    /**
     * Gets if the specified `rawKeyIndex` is pressed, even if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014).
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_DISABLED_RAW_KEY_PRESSED` (0x1F7CBBAA)
     */
    static isDisabledRawKeyPressed(rawKeyIndex: number): boolean;
    /**
     * Gets if the specified `rawKeyIndex` was released, even if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014).
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_DISABLED_RAW_KEY_RELEASED` (0x72B66C09)
     */
    static isDisabledRawKeyReleased(rawKeyIndex: number): boolean;
    /**
     * Gets if the specified `rawKeyIndex` is up, even if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014).
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_DISABLED_RAW_KEY_UP` (0x2C033875)
     */
    static isDisabledRawKeyUp(rawKeyIndex: number): boolean;
    /**
     * Gets whether or not this is the CitizenFX server.
     *
     * `IS_DUPLICITY_VERSION` (0xCF24C52E)
     */
    static get isDuplicityVersion(): boolean;
    /**
     * `IS_GAME_ENHANCED_VERSION` (0x4DD998F6)
     */
    static get isGameEnhancedVersion(): boolean;
    /**
     * Returns the current NUI focus state previously set with `SET_NUI_FOCUS`.
     *
     * `IS_NUI_FOCUSED` (0x98545E6D)
     */
    static get isNuiFocused(): boolean;
    /**
     * Checks if keyboard input is enabled during NUI focus using `SET_NUI_FOCUS_KEEP_INPUT`.
     *
     * `IS_NUI_FOCUS_KEEPING_INPUT` (0x39C9DC92)
     */
    static get isNuiFocusKeepingInput(): boolean;
    /**
     * `IS_PRINCIPAL_ACE_ALLOWED` (0x37CF52CE)
     */
    static isPrincipalAceAllowed(principal: string, object: string): boolean;
    /**
     * Gets if the specified `rawKeyIndex` is pressed down on the keyboard.
     *
     * This will not be triggered if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014)
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_RAW_KEY_DOWN` (0xD95A7387)
     */
    static isRawKeyDown(rawKeyIndex: number): boolean;
    /**
     * Gets if the specified `rawKeyIndex` is pressed on the keyboard.
     *
     * This will not be triggered if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014)
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_RAW_KEY_PRESSED` (0x69F7C29E)
     */
    static isRawKeyPressed(rawKeyIndex: number): boolean;
    /**
     * Gets if the specified `rawKeyIndex` was just released on the keyboard.
     *
     * This will not be triggered if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014)
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_RAW_KEY_RELEASED` (0xEAA50861)
     */
    static isRawKeyReleased(rawKeyIndex: number): boolean;
    /**
     * Gets if the specified `rawKeyIndex` is up  on the keyboard.
     *
     * This will not be triggered if the key is disabled with [DISABLE_RAW_KEY_THIS_FRAME](#\_0x8BCF0014)
     *
     * Virtual key codes can be found [here](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes)
     * @param rawKeyIndex Index of raw key from keyboard.
     *
     * `IS_RAW_KEY_UP` (0x36F4E505)
     */
    static isRawKeyUp(rawKeyIndex: number): boolean;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Returns whether an asynchronous streaming file registration completed.
     * @param registerAs The file name to check, for example `asset.ydr`.
     *
     * `IS_STREAMING_FILE_READY` (0xA194934D)
     */
    static isStreamingFileReady(registerAs: string): boolean;
    /**
     * Getter for [SET_TRACK_ENABLED](#\_0x4B41E84C)
     * @param track The track id (between 0 - 27)
     *
     * `IS_TRACK_ENABLED` (0x31E695CB)
     */
    static isTrackEnabled(track: number): boolean;
    /**
     * Getter for [SWITCH_TRAIN_TRACK](#\_0xFD813BB7DB977F20). Determines if ambient trains are able to spawn on this track.
     * @param track The track id (between 0 - 27)
     *
     * `IS_TRACK_SWITCHED_OFF` (0xE0C53765)
     */
    static isTrackSwitchedOff(track: number): boolean;
    /**
     * A getter for [SET_KILL_FALL_HEIGHT](#\_0x7E8D83E4).
     *
     * `GET_KILL_FALL_HEIGHT` (0x57888D4C)
     */
    static get killFallHeight(): number;
    /**
     * A setter for [GET_KILL_FALL_HEIGHT](#\_0x884C8B5A).
     * @param height height from which the non-player peds will instantly die from fall damage. Default value is `10.0`.
     *
     * `SET_KILL_FALL_HEIGHT` (0x24091E09)
     */
    static set killFallHeight(height: number);
    /**
     * Leaves cursor mode. This function supports SDK infrastructure and is not intended to be used directly from your code.
     *
     * `LEAVE_CURSOR_MODE` (0xADECF19E)
     */
    static leaveCursorMode(): void;
    /**
     * Reads the contents of a text file in a specified resource.
     * If executed on the client, this file has to be included in `files` in the resource manifest.
     * Example: `local data = LoadResourceFile("devtools", "data.json")`
     * @param resourceName The resource name.
     * @param fileName The file in the resource.
     *
     * `LOAD_RESOURCE_FILE` (0x76A9EE1F)
     */
    static loadResourceFile(resourceName: string, fileName: string): string;
    /**
     * Define the xml in a resources fxmanifest, under the file(s) section.
     * @param resourceName The name of the resource containing your modified water definition
     * @param fileName The name of the file
     *
     * `LOAD_WATER_FROM_PATH` (0xF5102568)
     */
    static loadWaterFromPath(resourceName: string, fileName: string): boolean;
    /**
     * `GET_NUM_RESOURCES` (0x863F27B)
     */
    static get numResources(): number;
    /**
     * Toggles a check that prevents attaching (networked) entities to remotely owned peds. This is disabled by default.
     * @param enable Whether to enable sanitization.
     *
     * `ONESYNC_ENABLE_REMOTE_ATTACHMENT_SANITIZATION` (0x30CE39D8)
     */
    static onesyncEnableRemoteAttachmentSanitization(enable: boolean): void;
    /**
     * Sets whether peds can stand on top of *all* vehicles without falling off.
     *
     * Note this flag is not replicated automatically, you will have to manually do so.
     * @param flag true to override, false to use default game behavior.
     *
     * `OVERRIDE_PEDS_CAN_STAND_ON_TOP_FLAG` (0x90A9E0B2)
     */
    static overridePedsCanStandOnTopFlag(flag: boolean): void;
    /**
     * Allows the bypassing of default game behavior that prevents the use of [SET_PED_DRIVE_BY_CLIPSET_OVERRIDE](#\_0xED34AB6C5CB36520) in certain scenarios to avoid clipping issues (e.g., when there is more than one Ped in a vehicle).
     *
     * Note: This flag and the overridden clipset are not replicated values and require synchronization through user scripts. Additionally, current game behavior also restricts applying this clipset locally when in first-person mode and will require a temporary workaround.
     * @param flag true to override, false to use default game behavior.
     *
     * `OVERRIDE_PEDS_USE_DEFAULT_DRIVE_BY_CLIPSET` (0xB14F8EAD)
     */
    static overridePedsUseDefaultDriveByClipset(flag: boolean): void;
    /**
     * Replaces the `popgroups` (CPopGroupList) meta file with the file in the specified path.
     * @param path The file path to load (`popgroups`, `@resource/popgroups`), or `null` to reload the default population groups file.
     *
     * `OVERRIDE_POP_GROUPS` (0xD3BC438F)
     */
    static overridePopGroups(path: string): void;
    /**
     * Setting the state to true and a value between 0 and 2 will cause pedestrian vehicles to react accordingly to sirens.
     *
     * ```cpp
     * enum Reactions {
     *     Left = 0,
     *     Right = 1,
     *     Stop = 2
     * }
     * ```
     * @param state Toggle on or off
     * @param reaction Decide how they should react
     *
     * `OVERRIDE_REACTION_TO_VEHICLE_SIREN` (0x3F3EB3F7)
     */
    static overrideReactionToVehicleSiren(state: boolean, reaction: Reactions | (number & {})): void;
    /**
     * A getter for [SET_PARKED_VEHICLE_DENSITY_MULTIPLIER_THIS_FRAME](#\_0xEAE6DCC7EEE3DB1D).
     *
     * `GET_PARKED_VEHICLE_DENSITY_MULTIPLIER` (0xFF72DF84)
     */
    static get parkedVehicleDensityMultiplier(): number;
    /**
     * Returns the world position the pointer is hovering on the pause map.
     *
     * `GET_PAUSE_MAP_POINTER_WORLD_POSITION` (0xE5AF7A82)
     */
    static get pauseMapPointerWorldPosition(): Vector3;
    /**
     * A getter for [SET_PED_DENSITY_MULTIPLIER_THIS_FRAME](#\_0x95E3D6257B166CF2).
     *
     * `GET_PED_DENSITY_MULTIPLIER` (0xF5A904F9)
     */
    static get pedDensityMultiplier(): number;
    /**
     * A getter for [SET_PLAYER_KILL_FALL_HEIGHT](#\_0xAEF2C6A4).
     *
     * `GET_PLAYER_KILL_FALL_HEIGHT` (0xBFB2990C)
     */
    static get playerKillFallHeight(): number;
    /**
     * A setter for [GET_PLAYER_KILL_FALL_HEIGHT](#\_0x13BC2C63).
     * @param height height from which the player peds will instantly die from fall damage. Default value is `15.0`.
     *
     * `SET_PLAYER_KILL_FALL_HEIGHT` (0x86BD5722)
     */
    static set playerKillFallHeight(height: number);
    /**
     * Create a new light with specified type, flags, position, color, and intensity.
     * @param lightType The type of the light
     * @param flags Light flags
     * @param coords coordinate of the light position
     * @param r_ Red component of the light color (0-255)
     * @param g Green component of the light color (0-255)
     * @param b Blue component of the light color (0-255)
     * @param intensity Intensity of the light
     *
     * `PREPARE_LIGHT` (0x584B4C99)
     */
    static prepareLight(lightType: number, flags: number, coords: Vec3Like, r_: number, g: number, b: number, intensity: number): void;
    /**
     * Scope entry for profiler.
     * @param scopeName Scope name.
     *
     * `PROFILER_ENTER_SCOPE` (0xC795A4A9)
     */
    static profilerEnterScope(scopeName: string): void;
    /**
     * Scope exit for profiler.
     *
     * `PROFILER_EXIT_SCOPE` (0xB39CA35C)
     */
    static profilerExitScope(): void;
    /**
     * Returns true if the profiler is active.
     *
     * `PROFILER_IS_RECORDING` (0xF8B7D7BB)
     */
    static profilerIsRecording(): boolean;
    /**
     * A getter for [SET_RANDOM_VEHICLE_DENSITY_MULTIPLIER_THIS_FRAME](#\_0xB3B3359379FE77D3).
     * Same as vehicle density multiplier.
     *
     * `GET_RANDOM_VEHICLE_DENSITY_MULTIPLIER` (0x7B0D00C5)
     */
    static get randomVehicleDensityMultiplier(): number;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Registers a set of archetypes with the game engine. These should match `CBaseArchetypeDef` class information from the game.
     * @param factory A function returning a list of archetypes.
     *
     * `REGISTER_ARCHETYPES` (0x3C2F9037)
     */
    static registerArchetypes(factory: (...args: never[]) => unknown): void;
    /**
     * Registered commands can be executed by entering them in the client console (this works for client side and server side registered commands). Or by entering them in the server console/through an RCON client (only works for server side registered commands). Or if you use a supported chat resource, like the default one provided in the cfx-server-data repository, then you can enter the command in chat by prefixing it with a `/`.
     *
     * Commands registered using this function can also be executed by resources, using the [`ExecuteCommand` native](#\_0x561C060B).
     *
     * The restricted bool is not used on the client side. Permissions can only be checked on the server side, so if you want to limit your command with an ace permission automatically, make it a server command (by registering it in a server script).
     *
     * **Example result**:
     *
     * ![](https://i.imgur.com/TaCnG09.png)
     * @param commandName The command you want to register.
     * @param handler A handler function that gets called whenever the command is executed.
     * @param restricted If this is a server command and you set this to true, then players will need the command.yourCommandName ace permission to execute this command.
     *
     * `REGISTER_COMMAND` (0x5FA79B0F)
     */
    static registerCommand(commandName: string, handler: (...args: never[]) => unknown, restricted: boolean): void;
    /**
     * Returns all commands that are registered in the command system.
     * The data returned adheres to the following layout:
     *
     * ```
     * [
     * {
     * "name": "cmdlist",
     * "resource": "resource",
     * "arity" = -1,
     * },
     * {
     * "name": "command1"
     * "resource": "resource_2",
     * "arity" = -1,
     * }
     * ]
     * ```
     *
     * `GET_REGISTERED_COMMANDS` (0xD4BEF069)
     */
    static get registeredCommands(): unknown;
    /**
     * Registers a specified .gfx file as GFx font library.
     * The .gfx file has to be registered with the streamer already.
     * @param fileName The name of the .gfx file, without extension.
     *
     * `REGISTER_FONT_FILE` (0x1B3A363)
     */
    static registerFontFile(fileName: string): void;
    /**
     * Registers a specified font name for use with text draw commands.
     * @param fontName The name of the font in the GFx font library.
     *
     * `REGISTER_FONT_ID` (0xACF6D8EE)
     */
    static registerFontId(fontName: string): number;
    /**
     * Registers a key mapping for the current resource.
     *
     * See the related [cookbook post](https://cookbook.fivem.net/2020/01/06/using-the-new-console-key-bindings/) for more information.
     *
     * Below you can find some examples on how to create these keybindings as well as the alternate keybinding syntax, which is preceded by `~!` to indicate that it's an alternate key.
     * @param commandString The command to execute, and the identifier of the binding.
     * @param description A description for in the settings menu.
     * @param defaultMapper The [mapper ID](https://docs.fivem.net/docs/game-references/input-mapper-parameter-ids/) to use for the default binding, e.g. `keyboard`.
     * @param defaultParameter The [IO parameter ID](https://docs.fivem.net/docs/game-references/input-mapper-parameter-ids/) to use for the default binding, e.g. `f3`.
     *
     * `REGISTER_KEY_MAPPING` (0xD7664FD1)
     */
    static registerKeyMapping(commandString: string, description: string, defaultMapper: string, defaultParameter: string): void;
    /**
     * `REGISTER_NUI_CALLBACK` (0xC59B980C)
     */
    static registerNuiCallback(callbackType: string, callback: (...args: never[]) => unknown): void;
    /**
     * `REGISTER_NUI_CALLBACK_TYPE` (0xCD03CDA9)
     */
    static registerNuiCallbackType(callbackType: string): void;
    /**
     * `REGISTER_RAW_NUI_CALLBACK` (0xA8AE9C2F)
     */
    static registerRawNuiCallback(callbackType: string, callback: (...args: never[]) => unknown): void;
    /**
     * An internal function which allows the current resource's HLL script runtimes to receive state for the specified event.
     * @param eventName An event name, or "\*" to disable HLL event filtering for this resource.
     *
     * `REGISTER_RESOURCE_AS_EVENT_HANDLER` (0xD233A168)
     */
    static registerResourceAsEventHandler(eventName: string): void;
    /**
     * Registers a custom rope data with the game. For guidance on what these values should be use common:/data/ropedata.xml as a reference.
     * Returns a rope type which can be passed into [ADD_ROPE](#\_0xE832D760399EB220) to use a custom rope design.
     * Once a rope data is registered it can be used indefinitely and you should take caution not too register too many as to exceed the games limit.
     *
     * `REGISTER_ROPE_DATA` (0xF213AE8D)
     */
    static registerRopeData(numSections: number, radius: number, diffuseTextureName: string, normalMapName: string, distanceMappingScale: number, uvScaleX: number, uvScaleY: number, specularFresnel: number, specularFalloff: number, specularIntensity: number, bumpiness: number, color: number): number;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Registers a dynamic streaming asset from the server with the GTA streaming module system.
     * @param resourceName The resource to add the asset to.
     * @param fileName A file name in the resource.
     * @param cacheString The string returned from `REGISTER_RESOURCE_ASSET` on the server.
     *
     * `REGISTER_STREAMING_FILE_FROM_CACHE` (0xCEAD2D4B)
     */
    static registerStreamingFileFromCache(resourceName: string, fileName: string, cacheString: string): void;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Registers a KVP value as an asset with the GTA streaming module system. This function currently won't work.
     * @param kvsKey The KVP key in the current resource to register as an asset.
     *
     * `REGISTER_STREAMING_FILE_FROM_KVS` (0x1493DCC1)
     */
    static registerStreamingFileFromKvs(kvsKey: string): void;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Registers a file from an URL as a streaming asset in the GTA streaming subsystem. This will asynchronously register the asset, and caching is done based on the URL itself - cache headers are ignored.
     *
     * Use `IS_STREAMING_FILE_READY` to check if the asset has been registered successfully.
     * @param registerAs The file name to register as, for example `asset.ydr`.
     * @param url The URL to fetch the asset from.
     *
     * `REGISTER_STREAMING_FILE_FROM_URL` (0xF44BFB95)
     */
    static registerStreamingFileFromUrl(registerAs: string, url: string): void;
    /**
     * Registers a track junction that when enabled will cause a train on the defined trackIndex, node and direction to change its current track index and begin traveling on the new node
     * @param trackIndex The track index a train should be on
     * @param trackNode The node a train should be on
     * @param newIndex The new track index for a train to be placed on
     * @param newNode The new track node for a train to be placed on
     * @param direction The direction a train should be traveling for this junction
     *
     * `REGISTER_TRACK_JUNCTION` (0x35F743B5)
     */
    static registerTrackJunction(trackIndex: number, trackNode: number, newIndex: number, newNode: number, direction: boolean): number;
    /**
     * @param cookie The cookie returned from [ADD_CONVAR_CHANGE_LISTENER](#\_0xAB7F7241)
     *
     * `REMOVE_CONVAR_CHANGE_LISTENER` (0xEAC49841)
     */
    static removeConvarChangeListener(cookie: number): void;
    /**
     * Removes a dry volume from the game session.
     * See CREATE_DRY_VOLUME for more info
     * @param handle The handle of the dry volume that needs to be removed.
     *
     * `REMOVE_DRY_VOLUME` (0x7BCAA6E7)
     */
    static removeDryVolume(handle: number): void;
    /**
     * Removes health config.
     * @param configName Removes config name. Cannot be default game health config name.
     *
     * `REMOVE_HEALTH_CONFIG` (0xE0ED5FB)
     */
    static removeHealthConfig(configName: string): void;
    /**
     * Experimental natives, please do not use in a live environment.
     *
     * `REMOVE_REPLACE_TEXTURE` (0xA896B20A)
     */
    static removeReplaceTexture(origTxd: string, origTxn: string): void;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Removes a handler for changes to a state bag.
     * @param cookie The cookie.
     *
     * `REMOVE_STATE_BAG_CHANGE_HANDLER` (0xD36BE661)
     */
    static removeStateBagChangeHandler(cookie: number): void;
    /**
     * @param modifierName The timecycle modifier name.
     *
     * `REMOVE_TIMECYCLE_MODIFIER` (0x36DF8612)
     */
    static removeTimecycleModifier(modifierName: string): void;
    /**
     * @param modifierName The name of timecycle modifier.
     * @param varName The name of timecycle variable.
     *
     * `REMOVE_TIMECYCLE_MODIFIER_VAR` (0x5A5E0D05)
     */
    static removeTimecycleModifierVar(modifierName: string, varName: string): void;
    /**
     * Removes the specified track junction.
     * @param junctionIndex The junctions index
     *
     * `REMOVE_TRACK_JUNCTION` (0x4F3D2B2A)
     */
    static removeTrackJunction(junctionIndex: number): boolean;
    /**
     * Requests a resource file set with the specified name to be downloaded and mounted on top of the current resource.
     *
     * Resource file sets are specified in `fxmanifest.lua` with the following syntax:
     *
     * ```lua
     * file_set 'addon_ui' {
     *     'ui/addon/index.html',
     *     'ui/addon/**.js',
     * }
     * ```
     *
     * This command will trigger a script error if the request failed.
     * @param setName The name of the file set as specified in `fxmanifest.lua`.
     *
     * `REQUEST_RESOURCE_FILE_SET` (0xE7490533)
     */
    static requestResourceFileSet(setName: string): boolean;
    /**
     * This function undoes changes made by [`SET_ENTITY_DRAW_OUTLINE_RENDER_TECHNIQUE`](#\_0x68DFF2DD), restoring the original outline rendering behavior. The default render technique group is `unlit`.
     *
     * `RESET_ENTITY_DRAW_OUTLINE_RENDER_TECHNIQUE` (0x8EB6EC38)
     */
    static resetEntityDrawOutlineRenderTechnique(): void;
    /**
     * Resets parameters which is used by the game for checking is ped needs to fly through windscreen after a crash to default values.
     *
     * `RESET_FLY_THROUGH_WINDSCREEN_PARAMS` (0x6D712937)
     */
    static resetFlyThroughWindscreenParams(): void;
    /**
     * Resets mapdata entity transform matrix to its original state.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param mapDataHash A mapdata hash from `mapDataLoaded` event.
     * @param entityInternalIdx An internal entity's index.
     *
     * `RESET_MAPDATA_ENTITY_MATRIX` (0x8143FA4F)
     */
    static resetMapdataEntityMatrix(mapDataHash: number, entityInternalIdx: number): boolean;
    /**
     * Resets values from the zoom level data by index to defaults from mapzoomdata.meta.
     * @param index Zoom level index.
     *
     * `RESET_MAP_ZOOM_DATA_LEVEL` (0x11A5B7ED)
     */
    static resetMapZoomDataLevel(index: number): void;
    /**
     * Resets the water to the games default water.xml.
     *
     * `RESET_WATER` (0x1DA4791)
     */
    static resetWater(): void;
    /**
     * A getter for [SET_SCENARIO_PED_DENSITY_MULTIPLIER_THIS_FRAME](#\_0x7A556143A1C03898).
     *
     * `GET_SCENARIO_PED_DENSITY_MULTIPLIER` (0x77C598B2)
     */
    static get scenarioPedDensityMultiplier(): number;
    /**
     * Sends a message to the `loadingScreen` NUI frame, which contains the HTML page referenced in `loadscreen` resources.
     * @param jsonString The JSON-encoded message.
     *
     * `SEND_LOADING_SCREEN_MESSAGE` (0x8BBE6CC0)
     */
    static sendLoadingScreenMessage(jsonString: string): boolean;
    /**
     * `SEND_NUI_MESSAGE` (0x78608ACB)
     */
    static sendNuiMessage(jsonString: string): boolean;
    /**
     * Adds a cooldown between instances of moving and then aiming.
     * Can be optionally used to hinder 'speedboosting'
     * To turn off, set value to 0
     * @param value Number of milliseconds between allowed aiming
     *
     * `SET_AIM_COOLDOWN` (0xA42A3DBF)
     */
    static setAimCooldown(value: number): void;
    /**
     * Sets a floating-point parameter for a submix effect.
     * @param submixId The submix.
     * @param effectSlot The effect slot for the submix. It is expected that the effect is set in this slot beforehand.
     * @param paramIndex The parameter index for the effect.
     * @param paramValue The parameter value to set.
     *
     * `SET_AUDIO_SUBMIX_EFFECT_PARAM_FLOAT` (0x9A209B3C)
     */
    static setAudioSubmixEffectParamFloat(submixId: number, effectSlot: number, paramIndex: number, paramValue: number): void;
    /**
     * Sets an integer parameter for a submix effect.
     * @param submixId The submix.
     * @param effectSlot The effect slot for the submix. It is expected that the effect is set in this slot beforehand.
     * @param paramIndex The parameter index for the effect.
     * @param paramValue The parameter value to set.
     *
     * `SET_AUDIO_SUBMIX_EFFECT_PARAM_INT` (0x77FAE2B8)
     */
    static setAudioSubmixEffectParamInt(submixId: number, effectSlot: number, paramIndex: number, paramValue: number): void;
    /**
     * Assigns a RadioFX effect to a submix effect slot.
     *
     * The parameter values for this effect are as follows (backticks are used to represent hashes):
     *
     * | Index | Type | Description |
     * |-|-|-|
     * | \`enabled\` | int | Enables or disables RadioFX on this DSP. |
     * | \`default\` | int | Sets default parameters for the RadioFX DSP and enables it. |
     * | \`freq_low\` | float |  |
     * | \`freq_hi\` | float |  |
     * | \`fudge\` | float |  |
     * | \`rm_mod_freq\` | float |  |
     * | \`rm_mix\` | float |  |
     * | \`o_freq_lo\` | float |  |
     * | \`o_freq_hi\` | float |  |
     * @param submixId The submix.
     * @param effectSlot The effect slot for the submix.
     *
     * `SET_AUDIO_SUBMIX_EFFECT_RADIO_FX` (0xAAA94D53)
     */
    static setAudioSubmixEffectRadioFx(submixId: number, effectSlot: number): void;
    /**
     * Sets the volumes for the sound channels in a submix effect.
     * Values can be between 0.0 and 1.0.
     * Channel 5 and channel 6 are not used in voice chat but are believed to be center and LFE channels.
     * Output slot starts at 0 for the first ADD_AUDIO_SUBMIX_OUTPUT call then incremented by 1 on each subsequent call.
     * @param submixId The submix.
     * @param outputSlot The output slot index.
     * @param frontLeftVolume The volume for the front left channel.
     * @param frontRightVolume The volume for the front right channel.
     * @param rearLeftVolume The volume for the rear left channel.
     * @param rearRightVolume The volume for the rear right channel.
     * @param channel5Volume The volume for channel 5.
     * @param channel6Volume The volume for channel 6.
     *
     * `SET_AUDIO_SUBMIX_OUTPUT_VOLUMES` (0x825DC0D1)
     */
    static setAudioSubmixOutputVolumes(submixId: number, outputSlot: number, frontLeftVolume: number, frontRightVolume: number, rearLeftVolume: number, rearRightVolume: number, channel5Volume: number, channel6Volume: number): void;
    /**
     * @param waterQuad The calming quad index
     * @param minX The minX coordinate
     * @param minY The minY coordinate
     * @param maxX The maxX coordinate
     * @param maxY The maxY coordinate
     *
     * `SET_CALMING_QUAD_BOUNDS` (0xC5945BD9)
     */
    static setCalmingQuadBounds(waterQuad: number, minX: number, minY: number, maxX: number, maxY: number): boolean;
    /**
     * @param calmingQuad The calming quad
     * @param dampening The dampening value
     *
     * `SET_CALMING_QUAD_DAMPENING` (0x67977501)
     */
    static setCalmingQuadDampening(calmingQuad: number, dampening: number): boolean;
    /**
     * Sets the default number plate text pattern for vehicles seen on the local client with the specified plate index as their *default* index (`plateProbabilities` from carvariations).
     *
     * For consistency, this should be used with the same value on all clients, since vehicles *without* custom text will use a seeded random number generator with this pattern to determine the default plate text.
     *
     * The default value is `11AAA111`, and using this or a NULL string will revert to the default game RNG.
     *
     * ### Pattern string format
     *
     * *   `1` will lead to a random number from 0-9.
     * *   `A` will lead to a random letter from A-Z.
     * *   `.` will lead to a random letter *or* number, with 50% probability of being either.
     * *   `^1` will lead to a literal `1` being emitted.
     * *   `^A` will lead to a literal `A` being emitted.
     * *   Any other character will lead to said character being emitted.
     * *   A string shorter than 8 characters will be padded on the right.
     * @param plateIndex A plate index, or `-1` to set a default for any indices that do not have a specific value.
     * @param pattern A number plate pattern string, or a null value to reset to default.
     *
     * `SET_DEFAULT_VEHICLE_NUMBER_PLATE_TEXT_PATTERN` (0x79780FD2)
     */
    static setDefaultVehicleNumberPlateTextPattern(plateIndex: number, pattern: string): void;
    /**
     * This native sets the app id for the discord rich presence implementation.
     * @param appId A valid Discord API App Id, can be generated at https://discordapp.com/developers/applications/
     *
     * `SET_DISCORD_APP_ID` (0x6A02254D)
     */
    static setDiscordAppId(appId: string): void;
    /**
     * Sets a clickable button to be displayed in a player's Discord rich presence.
     * @param index The button index, either 0 or 1.
     * @param label The text to display on the button.
     * @param url The URL to open when clicking the button. This has to start with `fivem://connect/` or `https://`.
     *
     * `SET_DISCORD_RICH_PRESENCE_ACTION` (0xCBBC3FAC)
     */
    static setDiscordRichPresenceAction(index: number, label: string, url: string): void;
    /**
     * This native sets the image asset for the discord rich presence implementation.
     * @param assetName The name of a valid asset registered on Discordapp's developer dashboard. note that the asset has to be registered under the same discord API application set using the SET_DISCORD_APP_ID native.
     *
     * `SET_DISCORD_RICH_PRESENCE_ASSET` (0x53DFD530)
     */
    static setDiscordRichPresenceAsset(assetName: string): void;
    /**
     * This native sets the small image asset for the discord rich presence implementation.
     * @param assetName The name of a valid asset registered on Discordapp's developer dashboard. Note that the asset has to be registered under the same discord API application set using the SET_DISCORD_APP_ID native.
     *
     * `SET_DISCORD_RICH_PRESENCE_ASSET_SMALL` (0xF61D04C4)
     */
    static setDiscordRichPresenceAssetSmall(assetName: string): void;
    /**
     * This native sets the hover text of the small image asset for the discord rich presence implementation.
     * @param text Text to be displayed when hovering over small image asset. Note that you must also set a valid small image asset using the SET_DISCORD_RICH_PRESENCE_ASSET_SMALL native.
     *
     * `SET_DISCORD_RICH_PRESENCE_ASSET_SMALL_TEXT` (0x35E62B6A)
     */
    static setDiscordRichPresenceAssetSmallText(text: string): void;
    /**
     * This native sets the hover text of the image asset for the discord rich presence implementation.
     * @param text Text to be displayed when hovering over image asset. Note that you must also set a valid image asset using the SET_DISCORD_RICH_PRESENCE_ASSET native.
     *
     * `SET_DISCORD_RICH_PRESENCE_ASSET_TEXT` (0xB029D2FA)
     */
    static setDiscordRichPresenceAssetText(text: string): void;
    /**
     * Allows StaticEmitter's without a linked entity to make use of environment features like occlusion and reverb even if they are located higher than 20.0 units above any static collision inside interiors.
     *
     * This native allows you to extend the probe range up to 150.0 units.
     * @param probeLength The desired probe length (20.0 - 150.0)
     *
     * `SET_EMITTER_PROBE_LENGTH` (0x8AA1F3C2)
     */
    static setEmitterProbeLength(probeLength: number): void;
    /**
     * Sets color for entity outline. `255, 0, 255, 255` by default.
     * @param red Red component of color.
     * @param green Green component of color.
     * @param blue Blue component of color.
     * @param alpha Alpha component of color, ignored for shader `0`.
     *
     * `SET_ENTITY_DRAW_OUTLINE_COLOR` (0xB41A56C2)
     */
    static setEntityDrawOutlineColor(red: number, green: number, blue: number, alpha: number): void;
    /**
     * Sets the render technique for drawing an entity's outline. This function allows you to specify a technique group name to control how the entity's outline is rendered in the game.
     *
     * List of known technique group's:
     *
     * ```
     * alt0
     * alt1
     * alt2
     * alt3
     * alt4
     * alt5
     * alt6
     * alt7
     * alt8
     * blit
     * cube
     * default
     * geometry
     * imposter
     * imposterdeferred
     * lightweight0
     * lightweight0CutOut
     * lightweight0CutOutTint
     * lightweight0WaterRefractionAlpha
     * lightweight4
     * lightweight4CutOut
     * lightweight4CutOutTint
     * lightweight4WaterRefractionAlpha
     * lightweight8
     * lightweight8CutOut
     * lightweight8CutOutTint
     * lightweight8WaterRefractionAlpha
     * lightweightHighQuality0
     * lightweightHighQuality0CutOut
     * lightweightHighQuality0WaterRefractionAlpha
     * lightweightHighQuality4
     * lightweightHighQuality4CutOut
     * lightweightHighQuality4WaterRefractionAlpha
     * lightweightHighQuality8
     * lightweightHighQuality8CutOut
     * [...]
     * @param techniqueGroup Technique group name.
     *
     * `SET_ENTITY_DRAW_OUTLINE_RENDER_TECHNIQUE` (0x68DFF2DD)
     */
    static setEntityDrawOutlineRenderTechnique(techniqueGroup: string): void;
    /**
     * Sets variant of shader that will be used to draw entity outline.
     *
     * Variants are:
     *
     * *   **0**: Default value, gauss shader.
     * *   **1**: 2px wide solid color outline.
     * *   **2**: Fullscreen solid color except for entity.
     * @param shader An outline shader variant.
     *
     * `SET_ENTITY_DRAW_OUTLINE_SHADER` (0x5261A01A)
     */
    static setEntityDrawOutlineShader(shader: number): void;
    /**
     * Allows Weapon-Flashlight beams to stay visible while moving. Normally it only stays on while aiming.
     * @param state On/Off
     *
     * `SET_FLASH_LIGHT_KEEP_ON_WHILE_MOVING` (0x7635B349)
     */
    static setFlashLightKeepOnWhileMoving(state: boolean): void;
    /**
     * Sets some in-game parameters which is used for checks is ped needs to fly through windscreen after a crash.
     * @param vehMinSpeed Vehicle minimum speed (default 35.0).
     * @param unkMinSpeed Unknown minimum speed (default 40.0).
     * @param unkModifier Unknown modifier (default 17.0).
     * @param minDamage Minimum damage (default 2000.0).
     *
     * `SET_FLY_THROUGH_WINDSCREEN_PARAMS` (0x4D3118ED)
     */
    static setFlyThroughWindscreenParams(vehMinSpeed: number, unkMinSpeed: number, unkModifier: number, minDamage: number): boolean;
    /**
     * This completely disables rendering of fog volumes (vfxfogvolumeinfo.ymt).
     * @param state Toggle on or off.
     *
     * `SET_FOG_VOLUME_RENDER_DISABLED` (0xFBC64DA3)
     */
    static setFogVolumeRenderDisabled(state: boolean): void;
    /**
     * Sets a global handling override for a specific vehicle class. The name is supposed to match the `handlingName` field from handling.meta.
     * Example: `SetHandlingField('AIRTUG', 'CHandlingData', 'fSteeringLock', 360.0)`
     * @param vehicle The vehicle class to set data for.
     * @param class_ The handling class to set. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to set. These match the keys in `handling.meta`.
     * @param value The value to set.
     *
     * `SET_HANDLING_FIELD` (0xFE8064E3)
     */
    static setHandlingField(vehicle: string, class_: string, fieldName: string, value: number): void;
    /**
     * Sets a global handling override for a specific vehicle class. The name is supposed to match the `handlingName` field from handling.meta.
     * Example: `SetHandlingFloat('AIRTUG', 'CHandlingData', 'fSteeringLock', 360.0)`
     * @param vehicle The vehicle class to set data for.
     * @param class_ The handling class to set. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to set. These match the keys in `handling.meta`.
     * @param value The floating-point value to set.
     *
     * `SET_HANDLING_FLOAT` (0x90DD01C)
     */
    static setHandlingFloat(vehicle: string, class_: string, fieldName: string, value: number): void;
    /**
     * Sets a global handling override for a specific vehicle class. The name is supposed to match the `handlingName` field from handling.meta.
     * @param vehicle The vehicle class to set data for.
     * @param class_ The handling class to set. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to set. These match the keys in `handling.meta`.
     * @param value The integer value to set.
     *
     * `SET_HANDLING_INT` (0x8AB3F46C)
     */
    static setHandlingInt(vehicle: string, class_: string, fieldName: string, value: number): void;
    /**
     * Sets default armor value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_DEFAULT_ARMOR` (0x20A1E6A2)
     */
    static setHealthConfigDefaultArmor(configName: string, newValue: number): void;
    /**
     * Sets default endurance value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_DEFAULT_ENDURANCE` (0x60F20B81)
     */
    static setHealthConfigDefaultEndurance(configName: string, newValue: number): void;
    /**
     * Sets default health value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_DEFAULT_HEALTH` (0xC705C778)
     */
    static setHealthConfigDefaultHealth(configName: string, newValue: number): void;
    /**
     * Sets default dog takedown threshold value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_DOG_TAKEDOWN_THRESHOLD` (0x9A995E96)
     */
    static setHealthConfigDogTakedownThreshold(configName: string, newValue: number): void;
    /**
     * Sets default dying health threshold value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_DYING_THRESHOLD` (0x9B00FD77)
     */
    static setHealthConfigDyingThreshold(configName: string, newValue: number): void;
    /**
     * Sets default fatigued health threshold value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_FATIGUED_THRESHOLD` (0xC58953FD)
     */
    static setHealthConfigFatiguedThreshold(configName: string, newValue: number): void;
    /**
     * Sets default hurt health threshold value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_HURT_THRESHOLD` (0x98DF1A83)
     */
    static setHealthConfigHurtThreshold(configName: string, newValue: number): void;
    /**
     * Sets default injured health threshold value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_INJURED_THRESHOLD` (0xF9D9B647)
     */
    static setHealthConfigInjuredThreshold(configName: string, newValue: number): void;
    /**
     * Sets default invincible value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_INVINCIBLE` (0x4A9EEDE6)
     */
    static setHealthConfigInvincible(configName: string, newValue: boolean): void;
    /**
     * Sets default melee cardinal fatal attack value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_MELEE_FATAL_ATTACK` (0xDD443E53)
     */
    static setHealthConfigMeleeFatalAttack(configName: string, newValue: boolean): void;
    /**
     * Sets default writhe from bullet threshold value for specific health config.
     * @param configName Name of health config.
     * @param newValue Value
     *
     * `SET_HEALTH_CONFIG_WRITHE_FROM_BULLET_THRESHOLD` (0xE97633CB)
     */
    static setHealthConfigWritheFromBulletThreshold(configName: string, newValue: number): void;
    /**
     * See [SET_SCRIPT_GFX_ALIGN](#\_0xB8A850F20A067EB6) for details about how gfx align works.
     * @param id The hud component id.
     * @param horizontalAlign The horizontal alignment.
     * @param verticalAlign The vertical alignment.
     *
     * `SET_HUD_COMPONENT_ALIGN` (0xEED219F2)
     */
    static setHudComponentAlign(id: number, horizontalAlign: number, verticalAlign: number): void;
    /**
     * @param id The hud component id.
     * @param x New size X.
     * @param y New size Y.
     *
     * `SET_HUD_COMPONENT_SIZE` (0x7644A9FA)
     */
    static setHudComponentSize(id: number, x: number, y: number): void;
    /**
     * Overwrite the games default CPortalTracker interior detection range.
     * This fixes potentially unwanted behaviour in the base game and allows you to build custom interiors with larger ceiling heights without running into graphical glitches.
     *
     * By default CPortalTracker will probe 4 units downward trying to reach collisions that are part of the interior the entity is in.
     * If no collision can be found 16 units are used in some circumstances.
     *
     * There are 30+ hard coded special cases, only some of them exposed via script (for example `ENABLE_STADIUM_PROBES_THIS_FRAME`).
     *
     * This native allows you to extend the probe range up to 150 units which is the same value the game uses for the `xs_arena_interior`
     * @param probeLength The desired probe length (0.0 - 150.0)
     *
     * `SET_INTERIOR_PROBE_LENGTH` (0x423F7E39)
     */
    static setInteriorProbeLength(probeLength: number): void;
    /**
     * Toggles the visibility of resource names in the FiveM key mapping page.
     * @param hide `true` will disable the display of resource names, and `false` will enable it.
     *
     * `SET_KEY_MAPPING_HIDE_RESOURCES` (0xCB0241B5)
     */
    static setKeyMappingHideResources(hide: boolean): void;
    /**
     * Set the alpha transparency of the light.
     * @param alpha The alpha transparency value (0.0 to 1.0)
     *
     * `SET_LIGHT_ALPHA` (0xC0EBC38)
     */
    static setLightAlpha(alpha: number): void;
    /**
     * Set ambient occlusion (AO) parameters for a specified light.
     * @param intensity The AO intensity
     * @param radius The AO radius
     * @param bias The AO bias
     * @param intensity2 Secondary AO intensity
     *
     * `SET_LIGHT_AO` (0xE155B53B)
     */
    static setLightAo(intensity: number, radius: number, bias: number, intensity2: number): void;
    /**
     * Set the capsule size of a specified light.
     * @param size The capsule size value
     *
     * `SET_LIGHT_CAPSULE_SIZE` (0xA3881271)
     */
    static setLightCapsuleSize(size: number): void;
    /**
     * Set the clip rectangle for a created light.
     * @param x The x-coordinate of the clip rectangle
     * @param y The y-coordinate of the clip rectangle
     * @param width The width of the clip rectangle
     * @param height The height of the clip rectangle
     *
     * `SET_LIGHT_CLIP_RECT` (0xD9DD0717)
     */
    static setLightClipRect(x: number, y: number, width: number, height: number): void;
    /**
     * Set the color of a specified light.
     * @param r_ Red color component (0-255)
     * @param g Green color component (0-255)
     * @param b Blue color component (0-255)
     *
     * `SET_LIGHT_COLOR` (0x65FE5132)
     */
    static setLightColor(r_: number, g: number, b: number): void;
    /**
     * Set the inner and outer cone angles of a specified light.
     * @param innerConeAngle The inner cone angle in degrees
     * @param outerConeAngle The outer cone angle in degrees
     *
     * `SET_LIGHT_CONE` (0x9FE89EF5)
     */
    static setLightCone(innerConeAngle: number, outerConeAngle: number): void;
    /**
     * Set the world coordinates of a specified light.
     * @param coords The coordinate
     *
     * `SET_LIGHT_COORDS` (0x8950BD08)
     */
    static setLightCoords(coords: Vec3Like): void;
    /**
     * Set the forward and tangent direction vectors for an existing light, allowing control over its orientation (useful for spotlights and directional lights).
     * @param dir , **yDir**, **zDir**: Components of the normalized forward (direction) vector
     * @param tanDir , **yTanDir**, **zTanDir**: Components of the normalized tangent vector (defines rotation around the forward axis)
     *
     * `SET_LIGHT_DIRECTION` (0xA6FE1977)
     */
    static setLightDirection(dir: Vec3Like, tanDir: Vec3Like): void;
    /**
     * Set additional configuration flags for an existing light
     * @param extraFlags Bitmask of extra flags
     *
     * `SET_LIGHT_EXTRAFLAGS` (0xB2D37E97)
     */
    static setLightExtraflags(extraFlags: number): void;
    /**
     * Set the fade distance.
     * @param fadeDistance Maximum distance
     *
     * `SET_LIGHT_FADE_DISTANCE` (0xFA46714D)
     */
    static setLightFadeDistance(fadeDistance: number): void;
    /**
     * Adjust the falloff parameter for an existing light, affecting how light intensity decreases over distance.
     * @param falloff A floating‑point value determining the rate at which light intensity diminishes with distance (must be > 0; values ≤ 0 will be clamped internally)
     *
     * `SET_LIGHT_FALLOFF` (0x4D7F6E03)
     */
    static setLightFalloff(falloff: number): void;
    /**
     * Set or update specific flags for a created light to control its behavior or properties.
     * @param flags Bitmask of flags to apply to the light
     *
     * `SET_LIGHT_FLAGS` (0x28B22733)
     */
    static setLightFlags(flags: number): void;
    /**
     * Set the headlight properties of a created light, adjusting its intensity and range.
     * @param intensity The intensity level of the headlight
     * @param range The effective range of the headlight
     *
     * `SET_LIGHT_HEADLIGHT` (0xFF44D502)
     */
    static setLightHeadlight(intensity: number, range: number): void;
    /**
     * Set the intensity of an existing light.
     * @param intensity The intensity value to set
     *
     * `SET_LIGHT_INTENSITY` (0x2CC9A71C)
     */
    static setLightIntensity(intensity: number): void;
    /**
     * Set the plane parameters for a light.
     * @param coords component of the plane
     * @param w W component of the plane
     *
     * `SET_LIGHT_PLANE` (0xE46E0CDF)
     */
    static setLightPlane(coords: Vec3Like, w: number): void;
    /**
     * Set the radius of a created light.
     * @param radius The radius value to set
     *
     * `SET_LIGHT_RADIUS` (0x4A4B5CBE)
     */
    static setLightRadius(radius: number): void;
    /**
     * Set the shadow details for a created light.
     * @param shadowFlags Flags controlling shadow behavior
     * @param shadowDistance The distance at which shadows are rendered
     * @param shadowFade The fade distance for shadows
     * @param shadowDepthBiasScale The depth bias scale
     *
     * `SET_LIGHT_SHADOW_DETAILS` (0xA40EAC1A)
     */
    static setLightShadowDetails(shadowFlags: number, shadowDistance: number, shadowFade: number, shadowDepthBiasScale: number): void;
    /**
     * Set the fade distance for the shadows of a created light.
     * @param fadeDistance The distance at which the shadow fades
     *
     * `SET_LIGHT_SHADOW_FADE_DISTANCE` (0x3C54C2A8)
     */
    static setLightShadowFadeDistance(fadeDistance: number): void;
    /**
     * Set the specular fade distance for a created light.
     * @param fadeDistance The distance at which specular highlights fade
     *
     * `SET_LIGHT_SPECULAR_FADE_DISTANCE` (0xC3A35A50)
     */
    static setLightSpecularFadeDistance(fadeDistance: number): void;
    /**
     * Assign a texture to an existing light source, allowing custom light shapes or patterns using textures from streaming assets.
     * @param textureDict The name of the texture dictionary (TXD) containing the texture
     * @param textureHash Hash of the texture
     *
     * `SET_LIGHT_TEXTURE` (0x55A50736)
     */
    static setLightTexture(textureDict: string, textureHash: number): void;
    /**
     * Change the light type of a already created light.
     * Certain light type needs more configurations to work properly (Like direction, flags or size)
     * @param lightType The type of light
     *
     * `SET_LIGHT_TYPE` (0xCB58679D)
     */
    static setLightType(lightType: number): void;
    /**
     * Set volumetric light properties for an existing light, enabling custom volumetric effects such as fog-like glow.
     * @param volIntensity Intensity of the volumetric effect
     * @param volSizeScale Scale of the volumetric volume
     * @param r_ Red channel for volumetric outer color (0–255)
     * @param g Green channel for volumetric outer color (0–255)
     * @param b Blue channel for volumetric outer color (0–255)
     * @param i Intensity (alpha) of the volumetric outer color
     * @param outerExponent Exponent controlling falloff of the volumetric outer glow
     *
     * `SET_LIGHT_VOLUME_DETAILS` (0x2F731AE7)
     */
    static setLightVolumeDetails(volIntensity: number, volSizeScale: number, r_: number, g: number, b: number, i: number, outerExponent: number): void;
    /**
     * Set the fade distance for volumetric lightingn.
     * @param volumetricFadeDistance The maximum distance
     *
     * `SET_LIGHT_VOLUMETRIC_FADE_DISTANCE` (0xE1F41605)
     */
    static setLightVolumetricFadeDistance(volumetricFadeDistance: number): void;
    /**
     * **Note**: This native is deprecated and doesn't work anymore. Use [loadscreen_manual_shutdown](https://docs.fivem.net/docs/scripting-reference/resource-manifest/#loadscreen_manual_shutdown) in the fxmanifest.lua instead.
     * @param manualShutdown TRUE to manually shut down the loading screen NUI.
     *
     * `SET_MANUAL_SHUTDOWN_LOADING_SCREEN_NUI` (0x1722C938)
     *
     * @deprecated
     */
    static setManualShutdownLoadingScreenNui(manualShutdown: boolean): void;
    /**
     * Sets values to the zoom level data by index.
     * @param index Zoom level index.
     * @param zoomScale fZoomScale value.
     * @param zoomSpeed fZoomSpeed value.
     * @param scrollSpeed fScrollSpeed value.
     * @param tilesX vTiles X.
     * @param tilesY vTiles Y.
     *
     * `SET_MAP_ZOOM_DATA_LEVEL` (0x447C718E)
     */
    static setMapZoomDataLevel(index: number, zoomScale: number, zoomSpeed: number, scrollSpeed: number, tilesX: number, tilesY: number): void;
    /**
     * Overrides how many real ms are equal to one game minute.
     * A setter for [`GetMillisecondsPerGameMinute`](#\_0x2F8B4D1C595B11DB).
     * @param value Milliseconds.
     *
     * `SET_MILLISECONDS_PER_GAME_MINUTE` (0x36CA2554)
     */
    static setMillisecondsPerGameMinute(value: number): void;
    /**
     * Sets the type for the minimap blip clipping object to be either rectangular or rounded.
     * @param type_ 0 for rectangular, 1 for rounded.
     *
     * `SET_MINIMAP_CLIP_TYPE` (0xB8B4490C)
     */
    static setMinimapClipType(type_: number): void;
    /**
     * Overrides the minimap component data (from `common:/data/ui/frontend.xml`) for a specified component.
     * @param name The name of the minimap component to override.
     * @param alignX Equivalent to the `alignX` field in `frontend.xml`.
     * @param alignY Equivalent to the `alignY` field in `frontend.xml`.
     * @param posX Equivalent to the `posX` field in `frontend.xml`.
     * @param posY Equivalent to the `posY` field in `frontend.xml`.
     * @param sizeX Equivalent to the `sizeX` field in `frontend.xml`.
     * @param sizeY Equivalent to the `sizeY` field in `frontend.xml`.
     *
     * `SET_MINIMAP_COMPONENT_POSITION` (0x3E882B23)
     */
    static setMinimapComponentPosition(name: string, alignX: string, alignY: string, posX: number, posY: number, sizeX: number, sizeY: number): void;
    /**
     * Sets the display info for a minimap overlay.
     * @param miniMap The minimap overlay ID.
     * @param x The X position for the overlay. This is equivalent to a game coordinate X.
     * @param y The Y position for the overlay. This is equivalent to a game coordinate Y, except that it's inverted (gfxY = -gameY).
     * @param xScale The X scale for the overlay. This is equivalent to the Flash \_xscale property, therefore 100 = 100%.
     * @param yScale The Y scale for the overlay. This is equivalent to the Flash \_yscale property.
     * @param alpha The alpha value for the overlay. This is equivalent to the Flash \_alpha property, therefore 100 = 100%.
     *
     * `SET_MINIMAP_OVERLAY_DISPLAY` (0x6A48B3CA)
     */
    static setMinimapOverlayDisplay(miniMap: number, x: number, y: number, xScale: number, yScale: number, alpha: number): void;
    /**
     * Sets whether all tags should group (normal game behavior) or should remain independent and above each ped's respective head when in a vehicle.
     * @param enabled Whether tags should use normal game behavior. Default is true.
     *
     * `SET_MP_GAMER_TAGS_USE_VEHICLE_BEHAVIOR` (0x7A27BC93)
     */
    static setMpGamerTagsUseVehicleBehavior(enabled: boolean): void;
    /**
     * Sets the maximum distance at which all tags will be visible and which beyond will not be displayed. Distance is measured from the camera position.
     * @param distance The visible distance. Default is 100.0f.
     *
     * `SET_MP_GAMER_TAGS_VISIBLE_DISTANCE` (0xD61676B3)
     */
    static setMpGamerTagsVisibleDistance(distance: number): void;
    /**
     * `SET_NUI_FOCUS` (0x5B98AE30)
     */
    static setNuiFocus(hasFocus: boolean, hasCursor: boolean): void;
    /**
     * `SET_NUI_FOCUS_KEEP_INPUT` (0x3FF5E5F8)
     */
    static setNuiFocusKeepInput(keepInput: boolean): void;
    /**
     * Set the z-index of the NUI resource.
     * @param zIndex New z-index value.
     *
     * `SET_NUI_ZINDEX` (0x3734AAFF)
     */
    static setNuiZindex(zIndex: number): void;
    /**
     * Override the limits on the number and types of melee combatants. The game is limited to at most ten combatants among the three types: primary, secondary, and observers.
     *
     * This native infers the number of observers based on the primary and secondary counts.
     * @param primaryCount The number of peds that engage in combat (default: 1)
     * @param secondaryCount The number of peds that engage in taunting (default: 3)
     * @param populationPedCount The maximum number of population peds (ambient and scenario) that can engage in combat (default: 3)
     *
     * `SET_PED_MELEE_COMBAT_LIMITS` (0x8E51EC29)
     */
    static setPedMeleeCombatLimits(primaryCount: number, secondaryCount: number, populationPedCount: number): void;
    /**
     * Purpose: The game's default values for these make shooting while traveling Left quite a bit slower than shooting while traveling right (This could be a game-balance thing?)
     *
     * Default Min: -45 Degrees
     * Default Max: 135 Degrees
     *
     * ```
     *    \ ,- ~ ||~ - ,
     * , ' \    x   x    ' ,
     * ```
     *
     * ,      \    x    x   x  ,
     * ,         \  x     x      ,
     * ,            \     x    x  ,
     * ,              \      x    ,
     * ,                \   x     ,
     * ,                 \   x x ,
     * ,                  \  x ,
     * ,                 , '
     * ' - , \_ \_ \_ ,  '  \\
     *
     * If the transition angle is within the shaded portion (x), there will be no transition(Quicker)
     * The angle corresponds to where you are looking(North on the circle) vs. the heading of your Ped.
     * Note: For some reason,
     *
     * You can set these values to whatever you'd like with this native, but keep in mind that the transitional spin is only clockwise for some reason.
     *
     * I'd personally recommend something like -135/135
     * @param min Leftside angle on the above diagram
     * @param max Rightside angle on the above diagram
     *
     * `SET_PED_TURNING_THRESHOLDS` (0xB300F03)
     */
    static setPedTurningThresholds(min: number, max: number): void;
    /**
     * This completely disables pedestrian vehicles from reacting to sirens. They will not try to do any maneuver to evade.
     * @param state Toggle on or off.
     *
     * `SET_REACTION_TO_VEHICLE_SIREN_DISABLED` (0x8C3EC64F)
     */
    static setReactionToVehicleSirenDisabled(state: boolean): void;
    /**
     * A setter for [GET_RESOURCE_KVP_STRING](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP` (0x21C7A35B)
     */
    static setResourceKvp(key: string, value: string): void;
    /**
     * A setter for [GET_RESOURCE_KVP_FLOAT](#\_0x35BDCEEA).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_FLOAT` (0x9ADD2938)
     */
    static setResourceKvpFloat(key: string, value: number): void;
    /**
     * Nonsynchronous [SET_RESOURCE_KVP_FLOAT](#\_0x9ADD2938) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_FLOAT_NO_SYNC` (0x3517BFBE)
     */
    static setResourceKvpFloatNoSync(key: string, value: number): void;
    /**
     * A setter for [GET_RESOURCE_KVP_INT](#\_0x557B586A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_INT` (0x6A2B1E8)
     */
    static setResourceKvpInt(key: string, value: number): void;
    /**
     * Nonsynchronous [SET_RESOURCE_KVP_INT](#\_0x6A2B1E8) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_INT_NO_SYNC` (0x26AEB707)
     */
    static setResourceKvpIntNoSync(key: string, value: number): void;
    /**
     * Nonsynchronous [SET_RESOURCE_KVP](#\_0x21C7A35B) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_NO_SYNC` (0xCF9A2FF)
     */
    static setResourceKvpNoSync(key: string, value: string): void;
    /**
     * Sets the player's rich presence detail state for social platform providers to a specified string.
     * @param presenceState The rich presence string to set.
     *
     * `SET_RICH_PRESENCE` (0x7BDCBD45)
     */
    static setRichPresence(presenceState: string): void;
    /**
     * Toggles whether the usage of [ADD_ROPE](#\_0xE832D760399EB220) should create an underlying CNetworkRopeWorldStateData. By default this is set to false.
     * @param shouldCreate Whether to create an underlying network world state
     *
     * `SET_ROPES_CREATE_NETWORK_WORLD_STATE` (0xE62FC73)
     */
    static setRopesCreateNetworkWorldState(shouldCreate: boolean): void;
    /**
     * `SET_RUNTIME_TEXTURE_ARGB_DATA` (0x3963D527)
     */
    static setRuntimeTextureArgbData(tex: number, buffer: string, length: number): boolean;
    /**
     * Replaces the pixel data in a runtime texture with the image data from a file in the current resource, or a data URL.
     *
     * If the bitmap is a different size compared to the existing texture, it will be resampled.
     *
     * This command may end up executed asynchronously, and only update the texture data at a later time.
     * @param tex A runtime texture handle.
     * @param fileName The file name of an image to load, or a base64 "data:" URL. This should preferably be a PNG, and has to be specified as a `file` in the resource manifest.
     *
     * `SET_RUNTIME_TEXTURE_IMAGE` (0x28FC4ECB)
     */
    static setRuntimeTextureImage(tex: number, fileName: string): boolean;
    /**
     * Sets a pixel in the specified runtime texture. This will have to be committed using `COMMIT_RUNTIME_TEXTURE` to have any effect.
     * @param tex A handle to the runtime texture.
     * @param x The X position of the pixel to change.
     * @param y The Y position of the pixel to change.
     * @param r_ The new R value (0-255).
     * @param g The new G value (0-255).
     * @param b The new B value (0-255).
     * @param a The new A value (0-255).
     *
     * `SET_RUNTIME_TEXTURE_PIXEL` (0xAB65ACEE)
     */
    static setRuntimeTexturePixel(tex: number, x: number, y: number, r_: number, g: number, b: number, a: number): void;
    /**
     * `SET_SNAKEOIL_FOR_ENTRY` (0xA7DD3209)
     */
    static setSnakeoilForEntry(name: string, path: string, data: string): void;
    /**
     * Internal function for setting a state bag value.
     *
     * `SET_STATE_BAG_VALUE` (0x8D50E33A)
     */
    static setStateBagValue(bagName: string, keyName: string, valueData: string, valueLength: number, replicated: boolean): void;
    /**
     * `SET_TEXT_CHAT_ENABLED` (0x97B2F9F8)
     */
    static setTextChatEnabled(enabled: boolean): boolean;
    /**
     * @param modifierName The name of timecycle modifier.
     * @param varName The name of timecycle variable.
     * @param value1 The first value of variable.
     * @param value2 The second value of variable.
     *
     * `SET_TIMECYCLE_MODIFIER_VAR` (0x6E0A422B)
     */
    static setTimecycleModifierVar(modifierName: string, varName: string, value1: number, value2: number): void;
    /**
     * Sets the braking distance of the track. Used by trains to determine the point to slow down when entering a station.
     * @param track The track id (between 0 - 27)
     * @param brakingDistance The new braking distance
     *
     * `SET_TRACK_BRAKING_DISTANCE` (0x77EB78D0)
     */
    static setTrackBrakingDistance(track: number, brakingDistance: number): void;
    /**
     * Toggles the track being active. If disabled mission trains will not be able to spawn on this track and will look for the next closest track to spawn
     * @param track The track id (between 0 - 27)
     * @param enabled Should this track be enabled
     *
     * `SET_TRACK_ENABLED` (0x4B41E84C)
     */
    static setTrackEnabled(track: number, enabled: boolean): void;
    /**
     * Sets the state of a track junction.
     * @param junctionIndex The junctions index
     * @param state Toggles the state of the junction
     *
     * `SET_TRACK_JUNCTION_ACTIVE` (0x537B449D)
     */
    static setTrackJunctionActive(junctionIndex: number, state: boolean): boolean;
    /**
     * Sets the max speed for the train tracks. Used by ambient trains and for station calculations
     * @param track The track id (between 0 - 27)
     * @param newSpeed The tracks new speed
     *
     * `SET_TRACK_MAX_SPEED` (0x37BFC732)
     */
    static setTrackMaxSpeed(track: number, newSpeed: number): void;
    /**
     * Enables or disables whether train doors should be forced open whilst a player is inside the train. This is enabled by default in multiplayer.
     * @param forceOpen Should force open.
     *
     * `SET_TRAINS_FORCE_DOORS_OPEN` (0xD4D1BA63)
     */
    static setTrainsForceDoorsOpen(forceOpen: boolean): void;
    /**
     * Sets the maximum distance in which [\_SET_VEHICLE_NITRO_ENABLED](#\_0xC8E9B6B71B8E660D) PTFX are rendered. Distance is measured from the camera position.
     * @param range The visible distance. Default is 50.0f.
     *
     * `SET_VEHICLE_NITRO_PTFX_RANGE` (0xA40CB822)
     */
    static setVehicleNitroPtfxRange(range: number): void;
    /**
     * Overrides a floating point value from `visualsettings.dat` temporarily.
     * @param name The name of the value to set, such as `pedLight.color.red`.
     * @param value The value to write.
     *
     * `SET_VISUAL_SETTING_FLOAT` (0xD1D31681)
     */
    static setVisualSettingFloat(name: string, value: number): void;
    /**
     * Sets world clip boundaries for water quads file (water.xml, water_heistisland.xml)
     * Used internally by LOAD_GLOBAL_WATER_FILE
     *
     * `SET_WATER_AREA_CLIP_RECT` (0x9FCD2EE6)
     */
    static setWaterAreaClipRect(minX: number, minY: number, maxX: number, maxY: number): void;
    /**
     * @param waterQuad The water quad index
     * @param a0 The a0 level
     * @param a1 The a1 level
     * @param a2 The a2 level
     * @param a3 The a3 level
     *
     * `SET_WATER_QUAD_ALPHA` (0xF49797EB)
     */
    static setWaterQuadAlpha(waterQuad: number, a0: number, a1: number, a2: number, a3: number): boolean;
    /**
     * This native allows you to update the bounds of a specified water quad index.
     * @param waterQuad The water quad index
     * @param minX The minX coordinate
     * @param minY The minY coordinate
     * @param maxX The maxX coordinate
     * @param maxY The maxY coordinate
     *
     * `SET_WATER_QUAD_BOUNDS` (0x80AD144C)
     */
    static setWaterQuadBounds(waterQuad: number, minX: number, minY: number, maxX: number, maxY: number): boolean;
    /**
     * @param waterQuad The water quad index
     * @param hasLimitedDepth Unknown effect
     *
     * `SET_WATER_QUAD_HAS_LIMITED_DEPTH` (0xD1FDCFC1)
     */
    static setWaterQuadHasLimitedDepth(waterQuad: number, hasLimitedDepth: boolean): boolean;
    /**
     * @param waterQuad The water quad index
     * @param isInvisible Unknown effect
     *
     * `SET_WATER_QUAD_IS_INVISIBLE` (0xA387D917)
     */
    static setWaterQuadIsInvisible(waterQuad: number, isInvisible: boolean): boolean;
    /**
     * @param waterQuad The water quad index
     * @param level The water level inside the water quad
     *
     * `SET_WATER_QUAD_LEVEL` (0x6292F7A8)
     */
    static setWaterQuadLevel(waterQuad: number, level: number): boolean;
    /**
     * @param waterQuad The water quad index
     * @param noStencil Unknown effect
     *
     * `SET_WATER_QUAD_NO_STENCIL` (0xC3FF42FF)
     */
    static setWaterQuadNoStencil(waterQuad: number, noStencil: boolean): boolean;
    /**
     * This native allows you to update the water quad type.
     *
     * Valid type definitions:
     *
     * *   **0** Square
     * *   **1** Right triangle where the 90 degree angle is at maxX, minY
     * *   **2** Right triangle where the 90 degree angle is at minX, minY
     * *   **3** Right triangle where the 90 degree angle is at minX, maxY
     * *   **4** Right triangle where the 90 degree angle is at maxY, maxY
     * @param waterQuad The water quad index
     * @param type_ The water quad type
     *
     * `SET_WATER_QUAD_TYPE` (0x50131EB2)
     */
    static setWaterQuadType(waterQuad: number, type_: number): boolean;
    /**
     * @param waveQuad The wave quad index
     * @param amplitude The amplitude value
     *
     * `SET_WAVE_QUAD_AMPLITUDE` (0xE4174B7B)
     */
    static setWaveQuadAmplitude(waveQuad: number, amplitude: number): boolean;
    /**
     * This native allows you to update the bounds of a specified water quad index.
     * @param waveQuad The wave quad index
     * @param minX The minX coordinate
     * @param minY The minY coordinate
     * @param maxX The maxX coordinate
     * @param maxY The maxY coordinate
     *
     * `SET_WAVE_QUAD_BOUNDS` (0x1FCC1FAF)
     */
    static setWaveQuadBounds(waveQuad: number, minX: number, minY: number, maxX: number, maxY: number): boolean;
    /**
     * directionX/Y should be constrained between -1.0 and 1.0
     * A positive value will create the wave starting at min and rolling towards max
     * A negative value will create the wave starting at max and rolling towards min
     * Applying both values allows you to make diagonal waves
     * @param waveQuad The wave quad index
     * @param directionX The minX coordinate
     * @param directionY The minY coordinate
     *
     * `SET_WAVE_QUAD_DIRECTION` (0xFC9341A3)
     */
    static setWaveQuadDirection(waveQuad: number, directionX: number, directionY: number): boolean;
    /**
     * A setter for the accuracy spread of a weapon.
     * @param weaponHash Weapon name hash.
     * @param spread Accuracy spread
     *
     * `SET_WEAPON_ACCURACY_SPREAD` (0x598DD6AE)
     */
    static setWeaponAccuracySpread(weaponHash: number | string, spread: number): void;
    /**
     * A setter for the recoil shake amplitude of a weapon.
     * @param weaponHash Weapon name hash.
     * @param amplitude Recoil shake amplitude
     *
     * `SET_WEAPON_RECOIL_SHAKE_AMPLITUDE` (0x9864312F)
     */
    static setWeaponRecoilShakeAmplitude(weaponHash: number | string, amplitude: number): void;
    /**
     * Disables weapons aim blocking due to environment for local player.
     * For non-player peds [SET_PED_ENABLE_WEAPON_BLOCKING](#\_0x97A790315D3831FD) can be used.
     * @param state On/Off
     *
     * `SET_WEAPONS_NO_AIM_BLOCKING` (0xDFD8F6DE)
     */
    static setWeaponsNoAimBlocking(state: boolean): void;
    /**
     * Disables the game's built-in auto-reloading.
     * @param state On/Off
     *
     * `SET_WEAPONS_NO_AUTORELOAD` (0x311150E5)
     */
    static setWeaponsNoAutoreload(state: boolean): void;
    /**
     * Disables autoswapping to another weapon when the current weapon runs out of ammo.
     * @param state On/Off
     *
     * `SET_WEAPONS_NO_AUTOSWAP` (0x2A7B50E)
     */
    static setWeaponsNoAutoswap(state: boolean): void;
    /**
     * @param index The index of the entry to set. Must be between 0 and 255
     * @param typeName The name of the weather type for this cycle
     * @param timeMult The relative duration of this cycle, which is multiplied by `msPerCycle` during ['APPLY_WEATHER_CYCLES'](#\_0x3422291C). Must be between 1 and 255
     *
     * `SET_WEATHER_CYCLE_ENTRY` (0xD264D4E1)
     */
    static setWeatherCycleEntry(index: number, typeName: string, timeMult: number): boolean;
    /**
     * Sets whether or not the weather should be owned by the network subsystem.
     *
     * To be able to use [\_SET_WEATHER_TYPE_TRANSITION](#\_0x578C752848ECFA0C), this has to be set to false.
     * @param network true to let the network control weather, false to not use network weather behavior.
     *
     * `SET_WEATHER_OWNED_BY_NETWORK` (0x2703D582)
     */
    static setWeatherOwnedByNetwork(network: boolean): void;
    /**
     * Modifies the radius scale used in the simulation of wet cloth physics.
     * This affects how cloth behaves when wet, changing how it sticks or reacts to movement.
     * @param scale A value that controls the wet cloth radius scale, default: 0.3, maximum: 1.0(used for dry cloth by default), lower values increase the adhesion effect of wet cloth, making it cling more tightly to the surface.
     *
     * `SET_WET_CLOTH_PIN_RADIUS_SCALE` (0xF1BD2CEF)
     */
    static setWetClothPinRadiusScale(scale: number): void;
    /**
     * Shuts down the `loadingScreen` NUI frame, similarly to `SHUTDOWN_LOADING_SCREEN`.
     *
     * `SHUTDOWN_LOADING_SCREEN_NUI` (0xB9234AFB)
     */
    static shutdownLoadingScreenNui(): void;
    /**
     * Equivalent of [START_FIND_KVP](#\_0xDD379006), but for another resource than the current one.
     * @param resourceName The resource to try finding the key/values for
     * @param prefix A prefix match
     *
     * `START_FIND_EXTERNAL_KVP` (0x8F2EECC3)
     */
    static startFindExternalKvp(resourceName: string, prefix: string): number;
    /**
     * @param prefix A prefix match
     *
     * `START_FIND_KVP` (0xDD379006)
     */
    static startFindKvp(prefix: string): number;
    /**
     * @param bagName The name of the bag.
     * @param key The key used to check data existence.
     *
     * `STATE_BAG_HAS_KEY` (0x12A330)
     */
    static stateBagHasKey(bagName: string, key: string): boolean;
    /**
     * `GET_TIMECYCLE_MODIFIER_COUNT` (0xFE2A1D4D)
     */
    static get timecycleModifierCount(): number;
    /**
     * A getter for [SET_TIMECYCLE_MODIFIER_STRENGTH](#\_0x82E7FFCD5B2326B3).
     *
     * `GET_TIMECYCLE_MODIFIER_STRENGTH` (0xBE54124A)
     */
    static get timecycleModifierStrength(): number;
    /**
     * Returns the amount of variables available to be applied on timecycle modifiers.
     *
     * `GET_TIMECYCLE_VAR_COUNT` (0x838B34D8)
     */
    static get timecycleVarCount(): number;
    /**
     * The backing function for TriggerEvent.
     *
     * `TRIGGER_EVENT_INTERNAL` (0x91310870)
     */
    static triggerEventInternal(eventName: string, eventPayload: string, payloadLength: number): void;
    /**
     * The backing function for TriggerLatentServerEvent.
     *
     * `TRIGGER_LATENT_SERVER_EVENT_INTERNAL` (0x128737EA)
     */
    static triggerLatentServerEventInternal(eventName: string, eventPayload: string, payloadLength: number, bps: number): void;
    /**
     * The backing function for TriggerServerEvent.
     *
     * `TRIGGER_SERVER_EVENT_INTERNAL` (0x7FDD1128)
     */
    static triggerServerEventInternal(eventName: string, eventPayload: string, payloadLength: number): void;
    /**
     * Will unregister and cleanup a registered NUI callback handler.
     *
     * Use along side the REGISTER_RAW_NUI_CALLBACK native.
     * @param callbackType The callback type to target
     *
     * `UNREGISTER_RAW_NUI_CALLBACK` (0x7FB46432)
     */
    static unregisterRawNuiCallback(callbackType: string): void;
    /**
     * Transiently updates the entity with the specified mapdata index and entity index.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param mapdata A fwMapData index from GET_MAPDATA_FROM_HASH_KEY.
     * @param entity An entity index from GET_ENTITY_INDEX_FROM_MAPDATA.
     * @param entityDef The new entity definition in fwEntityDef format.
     *
     * `UPDATE_MAPDATA_ENTITY` (0xFC52CB91)
     */
    static updateMapdataEntity(mapdata: number, entity: number, entityDef: unknown): void;
    /**
     * `GET_VEHICLE_DASHBOARD_BOOST` (0xDFFABA2A)
     */
    static get vehicleDashboardBoost(): number;
    /**
     * Retrieves the current gear displayed on the dashboard of the vehicle the player is in, returned as a float. This value represents the gear shown in the instrument cluster, such as "R" (0.0) or positive values (e.g., 1.0, 2.0, etc.) for drive gears.
     *
     * `GET_VEHICLE_DASHBOARD_CURRENT_GEAR` (0x435C86F4)
     */
    static get vehicleDashboardCurrentGear(): number;
    /**
     * `GET_VEHICLE_DASHBOARD_FUEL` (0x19B0B2CE)
     */
    static get vehicleDashboardFuel(): number;
    /**
     * Gets the state of the player vehicle's dashboard lights as a bit set
     * indicator_left = 1
     * indicator_right = 2
     * handbrakeLight = 4
     * engineLight = 8
     * ABSLight = 16
     * gasLight = 32
     * oilLight = 64
     * headlights = 128
     * highBeam = 256
     * batteryLight = 512
     *
     * `GET_VEHICLE_DASHBOARD_LIGHTS` (0x500FFE9D)
     */
    static get vehicleDashboardLights(): number;
    /**
     * `GET_VEHICLE_DASHBOARD_OIL_PRESSURE` (0x3856D767)
     */
    static get vehicleDashboardOilPressure(): number;
    /**
     * `GET_VEHICLE_DASHBOARD_OIL_TEMP` (0x1F5996AA)
     */
    static get vehicleDashboardOilTemp(): number;
    /**
     * `GET_VEHICLE_DASHBOARD_RPM` (0xF9716A11)
     */
    static get vehicleDashboardRpm(): number;
    /**
     * `GET_VEHICLE_DASHBOARD_TEMP` (0x6B6ADAFA)
     */
    static get vehicleDashboardTemp(): number;
    /**
     * `GET_VEHICLE_DASHBOARD_VACUUM` (0xFABE67A9)
     */
    static get vehicleDashboardVacuum(): number;
    /**
     * A getter for [SET_VEHICLE_DENSITY_MULTIPLIER_THIS_FRAME](#\_0x245A6883D966D537).
     *
     * `GET_VEHICLE_DENSITY_MULTIPLIER` (0xEF7C6538)
     */
    static get vehicleDensityMultiplier(): number;
    /**
     * A getter for [SET_VEHICLE_XMAS_SNOW_FACTOR](#\_0x80CC4C9E).
     *
     * `GET_VEHICLE_XMAS_SNOW_FACTOR` (0x16605B30)
     */
    static get vehicleXmasSnowFactor(): number;
    /**
     * @param gripFactor amount of grip strength vehicle wheels have when xmas weather is active, 0.0 being normal weather grip. 0.2 is the default.
     *
     * `SET_VEHICLE_XMAS_SNOW_FACTOR` (0x80CC4C9E)
     */
    static set vehicleXmasSnowFactor(gripFactor: number);
    /**
     * Returns whether or not the currently executing event was canceled.
     *
     * `WAS_EVENT_CANCELED` (0x58382A19)
     */
    static get wasEventCanceled(): boolean;
    /**
     * `GET_WATER_QUAD_COUNT` (0xB1884159)
     */
    static get waterQuadCount(): number;
    /**
     * `GET_WAVE_QUAD_COUNT` (0x9250C76)
     */
    static get waveQuadCount(): number;
}
