import type { DispatchType } from "../../shared/enums/DispatchType.js";
import type { EventType } from "../../shared/enums/EventType.js";
import type { FontBitField } from "../../shared/enums/FontBitField.js";
import type { GravityLevel } from "../../shared/enums/GravityLevel.js";
import type { KeyboardType } from "../../shared/enums/KeyboardType.js";
import type { OSKStatus } from "../../shared/enums/OSKStatus.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity, Ped } from "./Entity.js";
import { Player } from "./Player.js";
export interface KeyboardOptions {
    /** Text shown above the input. */
    title?: string;
    /** Initial text. */
    default?: string;
    /** Maximum length, 1 to 255, default 64. */
    max?: number;
    /** Milliseconds before the keyboard is closed and the promise rejects (default: no limit). */
    timeout?: number;
}
export declare class Game {
    private constructor();
    /**
     * `ABSF` (0x73D57CFFDD12C355)
     */
    static absf(value: number): number;
    /**
     * `ABSI` (0xF0D31AD191A74F87)
     */
    static absi(value: number): number;
    /**
     * `ACOS` (0x1D08B970013C34B6)
     */
    static acos(p0: number): number;
    /**
     * Creates and opens a new activity feed post to start filling in.
     *
     * **Note**: This is a PS4 related native, resulting in a nullsub on the PC platform. This native won't do anything when invoked.
     * @param captionString The main text or caption for the activity feed post. This is the primary message displayed in the feed entry.
     * @param condensedCaptionString A shorter or condensed version of the caption, used in cases where space is limited or a brief summary is required.
     *
     * `ACTIVITY_FEED_CREATE` (0x4DCDF92BF64236CD)
     */
    static activityFeedCreate(captionString: string, condensedCaptionString: string): void;
    /**
     * To remove, see: [`REMOVE_DISPATCH_SPAWN_BLOCKING_AREA`](#\_0x264AC28B01B353A5).
     *
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `ADD_DISPATCH_SPAWN_BLOCKING_ANGLED_AREA` (0x918C7B2D2FF3928B)
     */
    static addDispatchSpawnBlockingAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number): number;
    /**
     * `ADD_DISPATCH_SPAWN_BLOCKING_AREA` (0x2D4259F1FEB81DA9)
     */
    static addDispatchSpawnBlockingArea(x1: number, y1: number, x2: number, y2: number): number;
    /**
     * ```
     * Returns the index of the newly created hospital spawn point.
     * p3 might be radius?
     * ```
     *
     * `ADD_HOSPITAL_RESTART` (0x1F464EF988465A81)
     */
    static addHospitalRestart(coords: Vec3Like, p3: number, p4: number): number;
    /**
     * `ADD_POLICE_RESTART` (0x452736765B31FC4B)
     */
    static addPoliceRestart(p0: number, p1: number, p2: number, p3: number, p4: number): number;
    /**
     * ```
     * NativeDB Added Parameter 10: BOOL p9
     * ```
     *
     * `ADD_POP_MULTIPLIER_AREA` (0x67F6413D3220E18D)
     */
    static addPopMultiplierArea(coords1: Vec3Like, coords2: Vec3Like, p6: number, p7: number, p8: boolean): number;
    /**
     * ```
     * This native is adding a zone, where you can change density settings. For example, you can add a zone on 0.0, 0.0, 0.0 with radius 900.0 and vehicleMultiplier 0.0, and you will not see any new population vehicle spawned in a radius of 900.0 from 0.0, 0.0, 0.0. Returns the id. You can have only 15 zones at the same time. You can remove zone using REMOVE_POP_MULTIPLIER_SPHERE
     * ```
     *
     * `ADD_POP_MULTIPLIER_SPHERE` (0x32C7A7E8C43A1F80)
     */
    static addPopMultiplierSphere(coords: Vec3Like, radius: number, pedMultiplier: number, vehicleMultiplier: number, p6: boolean, p7: boolean): number;
    /**
     * `ADD_REPLAY_STAT_VALUE` (0x69FE6DC87BD2A5E9)
     */
    static addReplayStatValue(value: number): void;
    /**
     * See description of [`ADD_STUNT_JUMP_ANGLED`](#\_0xBBE5D803A5360CBF) for detailed info. The only difference really is this one does not have the radius (or angle, not sure) floats parameters for entry and landing zones.
     * @param coords1 Jump entry left far bottom corner coordinate .
     * @param coords2 Jump entry right near top corner coordinate .
     * @param coords3 Landing zone end coordinate .
     * @param coords4 Landing zone start coordinate .
     * @param cam Stuntcam (cinematic) coordinate .
     * @param unk1 Unknown, always 150.
     * @param unk2 Unknown, always 0.
     * @param unk3 Unknown, always 0.
     *
     * `ADD_STUNT_JUMP` (0x1A992DA297A4630C)
     */
    static addStuntJump(coords1: Vec3Like, coords2: Vec3Like, coords3: Vec3Like, coords4: Vec3Like, cam: Vec3Like, unk1: number, unk2: number, unk3: number): number;
    /**
     * Creates a new stunt jump.
     *
     * The radius1 and radius2 might actually not be a radius at all, but that's what it seems to me testing them in-game. But they may be 'angle' floats instead, considering this native is named ADD_STUNT_JUMP\_**ANGLED**.
     *
     * Info about the specific 'parameter sections':
     *
     * **x1, y1, z1, x2, y2, z2 and radius1:**
     *
     * First coordinates are for the jump entry area, and the radius that will be checked around that area. So if you're not exactly within the coordinates, but you are within the outter radius limit then it will still register as entering the stunt jump. Note as mentioned above, the radius is just a guess, I'm not really sure about it's exact purpose.
     *
     * **x3, y3, z3, x4, y4, z4 and radius2:**
     *
     * Next part is the landing area, again starting with the left bottom (nearest to the stunt jump entry zone) coordinate, and the second one being the top right furthest away part of the landing area. Followed by another (most likely) radius float, this is usually slightly larger than the entry zone 'radius' float value, just because you have quite a lot of places where you can land (I'm guessing).
     *
     * **camX, camY and camZ:**
     *
     * The final coordinate in this native is the Camera position. Rotation and zoom/FOV is managed by the game itself, you just need to provide the camera location.
     *
     * **unk1, unk2 and unk3:**
     *
     * Not sure what these are for, but they're always `150, 0, 0` in decompiled scripts.
     *
     * Visualized example in-game:
     *
     * ![](https://d.fivem.dev/2019-03-15\_18-24\_c7802\_846.png)
     *
     * Here is a list of almost all of the stunt jumps from GTA V (taken from decompiled scripts): https://pastebin.com/EW1jBPkY
     * @param coords1 Entry zone bottom left corner .
     * @param coords2 Entry zone top right corner .
     * @param radius1 Probably a "feather" radius for entry zone, you need to enter the jump within the min/max coordinates, or within this radius of those two coordinates.
     * @param coords3 Landing zone start corner coordinate .
     * @param coords4 Landing zone end corner coordinate .
     * @param radius2 Probably a "feather" radius for landing zone, you need to land within the min/max coordinates, or within this radius of those two coordinates.
     * @param cam Stunt (cinematic) camera position.
     * @param unk1 always 150
     * @param unk2 always 0
     * @param unk3 always 0
     *
     * `ADD_STUNT_JUMP_ANGLED` (0xBBE5D803A5360CBF)
     */
    static addStuntJumpAngled(coords1: Vec3Like, coords2: Vec3Like, radius1: number, coords3: Vec3Like, coords4: Vec3Like, radius2: number, cam: Vec3Like, unk1: number, unk2: number, unk3: number): number;
    /**
     * ```
     * Adds a point related to CTacticalAnalysis
     * ```
     *
     * `ADD_TACTICAL_ANALYSIS_POINT` (0xB8721407EE9C3FF6)
     */
    static addTacticalAnalysisPoint(coords: Vec3Like): void;
    /**
     * `GET_ALLOCATED_STACK_SIZE` (0x8B3CA62B1EF19B62)
     */
    static get allocatedStackSize(): number;
    /**
     * `ALLOW_MISSION_CREATOR_WARP` (0xDEA36202FC3382DF)
     */
    static allowMissionCreatorWarp(toggle: boolean): void;
    /**
     * `ARE_PROFILE_SETTINGS_VALID` (0x5AA3BEFA29F03AD4)
     */
    static get areProfileSettingsValid(): boolean;
    /**
     * `ARE_STRINGS_EQUAL` (0x0C515FAB3FF9EA92)
     */
    static areStringsEqual(string1: string, string2: string): boolean;
    /**
     * `ASIN` (0xC843060B5765DCE7)
     */
    static asin(value: number): number;
    /**
     * `ATAN` (0xA9D1795CD5043663)
     */
    static atan(p0: number): number;
    /**
     * `ATAN2` (0x8927CBF9D22261A4)
     */
    static atan2(p0: number, p1: number): number;
    /**
     * `BEGIN_REPLAY_STATS` (0xE0E500246FF73D66)
     */
    static beginReplayStats(p0: number, p1: number): void;
    /**
     * ```
     * Returns value of the '-benchmarkIterations' command line option.
     * ```
     *
     * `GET_BENCHMARK_ITERATIONS_FROM_COMMAND_LINE` (0x4750FC27570311EC)
     */
    static get benchmarkIterationsFromCommandLine(): number;
    /**
     * ```
     * Returns value of the '-benchmarkPass' command line option.
     * ```
     *
     * `GET_BENCHMARK_PASS_FROM_COMMAND_LINE` (0x1B2366C3F2A5C8DF)
     */
    static get benchmarkPassFromCommandLine(): number;
    /**
     * `GET_BENCHMARK_TIME` (0xE599A503B3837E1B)
     */
    static get benchmarkTime(): number;
    /**
     * `BLOCK_DISPATCH_SERVICE_RESOURCE_CREATION` (0x9B2BD3773123EA2F)
     */
    static blockDispatchServiceResourceCreation(dispatchService: number, toggle: boolean): void;
    /**
     * Closes the onscreen keyboard on console versions of the game.
     *
     * **NOTE:** Do not use this native in FiveM/PC, because [`UPDATE_ONSCREEN_KEYBOARD`](#\_0x0CF2B696BBF945AE) value doesn't get cleaned up and stays as `0`.
     * You should use [`FORCE_CLOSE_TEXT_INPUT_BOX`](#\_0x8817605C2BA76200) instead.
     *
     * `CANCEL_ONSCREEN_KEYBOARD` (0x58A39BE597CE99CD)
     */
    static cancelOnscreenKeyboard(): void;
    /**
     * `CANCEL_STUNT_JUMP` (0xE6B7B0ACD4E4B75E)
     */
    static cancelStuntJump(): void;
    /**
     * `CLEANUP_ASYNC_INSTALL` (0xC79AE21974B01FB2)
     */
    static cleanupAsyncInstall(): void;
    /**
     * ```
     * NativeDB Added Parameter 13: Any p12
     * ```
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `CLEAR_ANGLED_AREA_OF_VEHICLES` (0x11DB3500F042A8AA)
     */
    static clearAngledAreaOfVehicles(coords1: Vec3Like, coords2: Vec3Like, width: number, p7: boolean, p8: boolean, p9: boolean, p10: boolean, p11: boolean): void;
    /**
     * ```
     * Example: CLEAR_AREA(0, 0, 0, 30, true, false, false, false);
     * ```
     *
     * `CLEAR_AREA` (0xA56F01F3765B93A0)
     */
    static clearArea(coords: Vec3Like, radius: number, p4: boolean, ignoreCopCars: boolean, ignoreObjects: boolean, p7: boolean): void;
    /**
     * ```
     * MISC::_0x957838AAF91BD12D(x, y, z, radius, false, false, false, false); seem to make all objects go away, peds, vehicles etc. All booleans set to true doesn't seem to change anything.
     * ```
     *
     * `CLEAR_AREA_LEAVE_VEHICLE_HEALTH` (0x957838AAF91BD12D)
     */
    static clearAreaLeaveVehicleHealth(coords: Vec3Like, radius: number, p4: boolean, p5: boolean, p6: boolean, p7: boolean): void;
    /**
     * Clears an area of cops at the given coordinates and radius.
     * @param coords The coordinate of where to clear cops.
     * @param radius The area radius to clear cops.
     * @param createNetEvent specifies whether a `CClearAreaEvent` event of should be created for online use.
     *
     * `CLEAR_AREA_OF_COPS` (0x04F8FC8FCF58F88D)
     */
    static clearAreaOfCops(coords: Vec3Like, radius: number, createNetEvent: boolean): void;
    /**
     * ```
     * I looked through the PC scripts that this site provides you with a link to find. It shows the last param mainly uses, (0, 2, 6, 16, and 17) so I am going to assume it is a type of flag.
     * ```
     *
     * `CLEAR_AREA_OF_OBJECTS` (0xDD9B9B385AAC7F5B)
     */
    static clearAreaOfObjects(coords: Vec3Like, radius: number, flags: number): void;
    /**
     * Clears an area of peds at the given coordinates and radius.
     * @param coords The coordinate of where to clear peds.
     * @param radius The area radius to clear peds.
     * @param createNetEvent specifies whether a `CClearAreaEvent` event of should be created for online use.
     *
     * `CLEAR_AREA_OF_PEDS` (0xBE31FD6CE464AC59)
     */
    static clearAreaOfPeds(coords: Vec3Like, radius: number, createNetEvent: boolean): void;
    /**
     * Clears an area of projectiles at the given coordinates and radius.
     * @param coords The coordinate of where to clear projectiles.
     * @param radius The area radius to clear projectiles.
     * @param createNetEvent specifies whether a `CClearAreaEvent` event of should be created for online use.
     *
     * `CLEAR_AREA_OF_PROJECTILES` (0x0A1CB9094635D1A6)
     */
    static clearAreaOfProjectiles(coords: Vec3Like, radius: number, createNetEvent: boolean): void;
    /**
     * ```
     * Example: 		CLEAR_AREA_OF_VEHICLES(0, 0, 0, 10000, false, false, false, false, false);
     * ```
     *
     * ```
     * NativeDB Added Parameter 10: BOOL p9
     * ```
     *
     * `CLEAR_AREA_OF_VEHICLES` (0x01C7B9B38428AEB6)
     */
    static clearAreaOfVehicles(coords: Vec3Like, radius: number, p4: boolean, p5: boolean, p6: boolean, p7: boolean, p8: boolean): void;
    /**
     * ```
     * This sets bit [offset] of [address] to off.
     * Example:
     * MISC::CLEAR_BIT(&bitAddress, 1);
     * To check if this bit has been enabled:
     * MISC::IS_BIT_SET(bitAddress, 1); // will return 0 afterwards
     * ```
     *
     * `CLEAR_BIT` (0xE80492A9AC099A93)
     */
    static clearBit(offset: number): number;
    /**
     * `CLEAR_CLOUD_HAT` (0x957E790EA1727B64)
     */
    static clearCloudHat(): void;
    /**
     * `CLEAR_OVERRIDE_WEATHER` (0x338D2E3477711050)
     */
    static clearOverrideWeather(): void;
    /**
     * `CLEAR_REPLAY_STATS` (0x1B1AB132A16FDA55)
     */
    static clearReplayStats(): void;
    /**
     * `CLEAR_RESTART_CUSTOM_POSITION` (0xA2716D40842EAF79)
     */
    static clearRestartCustomPosition(): void;
    /**
     * `CLEAR_TACTICAL_ANALYSIS_POINTS` (0xB3CD58CCA6CDA852)
     */
    static clearTacticalAnalysisPoints(): void;
    /**
     * Clears the active weather type after a specific amount of time determined by `transitionTimeInMs`.
     * @param transitionTimeInMs Transition time in milliseconds.
     *
     * `CLEAR_WEATHER_TYPE_NOW_PERSIST_NETWORK` (0x0CF97F497FE7D048)
     */
    static clearWeatherTypeNowPersistNetwork(transitionTimeInMs: number): void;
    /**
     * `CLEAR_WEATHER_TYPE_PERSIST` (0xCCC39339BEF76CF5)
     */
    static clearWeatherTypePersist(): void;
    /**
     * `GET_CLOUD_HAT_OPACITY` (0x20AC25E781AE4A84)
     */
    static get cloudHatOpacity(): number;
    /**
     * ```
     * Compares two strings up to a specified number of characters.
     * Parameters:
     * str1 - String to be compared.
     * str2 - String to be compared.
     * matchCase - Comparison will be case-sensitive.
     * maxLength - Maximum number of characters to compare. A value of -1 indicates an infinite length.
     * Returns:
     * A value indicating the relationship between the strings:
     * <0 - The first non-matching character in 'str1' is less than the one in 'str2'. (e.g. 'A' < 'B', so result = -1)
     * 0 - The contents of both strings are equal.
     * >0 - The first non-matching character in 'str1' is less than the one in 'str2'. (e.g. 'B' > 'A', so result = 1)
     * Examples:
     * MISC::COMPARE_STRINGS("STRING", "string", false, -1); // 0; equal
     * MISC::COMPARE_STRINGS("TESTING", "test", false, 4); // 0; equal
     * MISC::COMPARE_STRINGS("R2D2", "R2xx", false, 2); // 0; equal
     * MISC::COMPARE_STRINGS("foo", "bar", false, -1); // 4; 'f' > 'b'
     * MISC::COMPARE_STRINGS("A", "A", true, 1); // 0; equal
     * When comparing case-sensitive strings, lower-case characters are greater than upper-case characters:
     * MISC::COMPARE_STRINGS("A", "a", true, 1); // -1; 'A' < 'a'
     * MISC::COMPARE_STRINGS("a", "A", true, 1); // 1; 'a' > 'A'
     * ```
     *
     * `COMPARE_STRINGS` (0x1E34710ECD4AB0EB)
     */
    static compareStrings(str1: string, str2: string, matchCase: boolean, maxLength: number): number;
    /**
     * `COPY_MEMORY` (0x213AEB2B90CBA7AC)
     */
    static copyMemory(src: number, size: number): number;
    /**
     * ```
     * NativeDB Added Parameter 8: Any p7
     * NativeDB Added Parameter 9: Any p8
     * ```
     * @param dispatchService Refer to [ENABLE_DISPATCH_SERVICE](#\_0xDC0F817884CDD856) for dispatch types
     *
     * `CREATE_INCIDENT` (0x3F892CAF67444AE7)
     */
    static createIncident(dispatchService: number, coords: Vec3Like, numUnits: number, radius: number, outIncidentID: number): [result: boolean, outIncidentID: number];
    /**
     * ```
     * NativeDB Added Parameter 6: Any p5
     * NativeDB Added Parameter 7: Any p6
     * ```
     * @param dispatchService Refer to [ENABLE_DISPATCH_SERVICE](#\_0xDC0F817884CDD856) for dispatch types
     *
     * `CREATE_INCIDENT_WITH_ENTITY` (0x05983472F0494E60)
     */
    static createIncidentWithEntity(dispatchService: number, ped: Ped | number, numUnits: number, radius: number, outIncidentID: number): [result: boolean, outIncidentID: number];
    /**
     * ```
     * Delete an incident with a given id.
     * =======================================================
     * Correction, I have change this to int, instead of int*
     * as it doesn't use a pointer to the createdIncident.
     * If you try it you will crash (or) freeze.
     * =======================================================
     * ```
     *
     * `DELETE_INCIDENT` (0x556C1AA270D5A207)
     */
    static deleteIncident(incidentId: number): void;
    /**
     * `DELETE_STUNT_JUMP` (0xDC518000E39DAE1F)
     */
    static deleteStuntJump(p0: number): void;
    /**
     * ```
     * The game by default has 5 hospital respawn points. Disabling them all will cause the player to respawn at the last position they were.
     * ```
     *
     * `DISABLE_HOSPITAL_RESTART` (0xC8535819C450EBA8)
     */
    static disableHospitalRestart(hospitalIndex: number, toggle: boolean): void;
    /**
     * ```
     * Disables the spawn point at the police house on the specified index.
     * policeIndex: The police house index.
     * toggle: true to enable the spawn point, false to disable.
     * - Nacorpio
     * ```
     *
     * `DISABLE_POLICE_RESTART` (0x23285DED6EBD7EA3)
     */
    static disablePoliceRestart(policeIndex: number, toggle: boolean): void;
    /**
     * `DISABLE_STUNT_JUMP_SET` (0xA5272EBEDD4747F6)
     */
    static disableStuntJumpSet(p0: number): void;
    /**
     * Displays a text input box.
     *
     * ```cpp
     * enum eKeyboardType
     * {
     *   ONSCREEN_KEYBOARD_ENGLISH = 0,
     *   ONSCREEN_KEYBOARD_LOCALISED = 1,
     *   ONSCREEN_KEYBOARD_PASSWORD = 2,
     *   ONSCREEN_KEYBOARD_GAMERTAG = 3,
     *   ONSCREEN_KEYBOARD_EMAIL = 4,
     *   ONSCREEN_KEYBOARD_BASIC_ENGLISH = 5,
     *   ONSCREEN_KEYBOARD_FILENAME = 6
     * };
     * ```
     * @param keyboardType See the list above. Default is `0`.
     * @param windowTitle Text label for the title of the box.
     * @param description Has no use on PC.
     * @param defaultText Default text that is written in the input field.
     * @param maxInputLength Max number of characters that can be typed (2 - 256).
     *
     * `DISPLAY_ONSCREEN_KEYBOARD` (0x00DC833F2568DBF6)
     */
    static displayOnscreenKeyboard(keyboardType: KeyboardType | (number & {}), windowTitle: string, description: string, defaultText: string, defaultConcat1: string, defaultConcat2: string, defaultConcat3: string, maxInputLength: number): void;
    /**
     * Displays the text input box with support for input with 500 characters.
     * @param keyboardType See [`DISPLAY_ONSCREEN_KEYBOARD`](#\_0x00DC833F2568DBF6)
     * @param windowTitle Text label of the window title.
     * @param description Unused on PC.
     * @param defaultText Default text that is written in the input field.
     * @param maxInputLength Value between 2 - 500.
     *
     * `DISPLAY_ONSCREEN_KEYBOARD_WITH_LONGER_INITIAL_STRING` (0xCA78CFA0366592FE)
     */
    static displayOnscreenKeyboardWithLongerInitialString(keyboardType: number, windowTitle: string, description: string, defaultText: string, defaultConcat1: string, defaultConcat2: string, defaultConcat3: string, defaultConcat4: string, defaultConcat5: string, defaultConcat6: string, defaultConcat7: string, maxInputLength: number): void;
    /**
     * `DO_AUTO_SAVE` (0x50EEAAD86232EE55)
     */
    static doAutoSave(): void;
    /**
     * `DOES_POP_MULTIPLIER_AREA_EXIST` (0x1327E2FE9746BAEE)
     */
    static doesPopMultiplierAreaExist(id: number): boolean;
    /**
     * `DOES_POP_MULTIPLIER_SPHERE_EXIST` (0x171BAFB3C60389F4)
     */
    static doesPopMultiplierSphereExist(id: number): boolean;
    /**
     * Enables or disables the specified 'dispatch service' type. 'Dispatch services' are used for spawning AI response peds/vehicles for events such as a fire in the street (type 3 - DT_FireDepartment), or gunfire in a gang area (type 11 - DT_Gangs).
     *
     * List of dispatch services:
     *
     * ```cpp
     * enum eDispatchType
     * {
     * 	DT_Invalid = 0,
     * 	DT_PoliceAutomobile = 1,
     * 	DT_PoliceHelicopter = 2,
     * 	DT_FireDepartment = 3,
     * 	DT_SwatAutomobile = 4,
     * 	DT_AmbulanceDepartment = 5,
     * 	DT_PoliceRiders = 6,
     * 	DT_PoliceVehicleRequest = 7,
     * 	DT_PoliceRoadBlock = 8,
     * 	DT_PoliceAutomobileWaitPulledOver = 9,
     * 	DT_PoliceAutomobileWaitCruising = 10,
     * 	DT_Gangs = 11,
     * 	DT_SwatHelicopter = 13,
     * 	DT_PoliceBoat = 14,
     * 	DT_ArmyVehicle = 15,
     * 	DT_BikerBackup = 15
     * };
     * ```
     *
     * Note that 'dispatch service' has nothing to do with the police scanner (audio), to toggle that, use [SET_AUDIO_FLAG](#\_0xB9EFD5C25018725A) with `'PoliceScannerDisabled'`.
     * @param dispatchService The ID of the dispatch service to toggle.
     * @param toggle True to enable the dispatch service, false to disable the dispatch service.
     *
     * `ENABLE_DISPATCH_SERVICE` (0xDC0F817884CDD856)
     */
    static enableDispatchService(dispatchService: DispatchType | (number & {}), toggle: boolean): void;
    /**
     * `ENABLE_STUNT_JUMP_SET` (0xE369A5783B866016)
     */
    static enableStuntJumpSet(p0: number): void;
    /**
     * `END_REPLAY_STATS` (0xA23E821FBDF8A5F2)
     */
    static endReplayStats(): void;
    /**
     * `GET_FAKE_WANTED_LEVEL` (0x4C9296CBCD1B971E)
     */
    static get fakeWantedLevel(): number;
    /**
     * ```
     * Sets a visually fake wanted level on the user interface. Used by Rockstar's scripts to "override" regular wanted levels and make custom ones while the real wanted level and multipliers are still in effect.
     * Max is 6, anything above this makes it just 6. Also the mini-map gets the red & blue flashing effect.
     * ```
     *
     * `SET_FAKE_WANTED_LEVEL` (0x1454F2448DE30163)
     */
    static set fakeWantedLevel(fakeWantedLevel: number);
    /**
     * ```
     * Finds a position ahead of the player by predicting the players next actions.
     * The positions match path finding node positions.
     * When roads diverge, the position may rapidly change between two or more positions. This is due to the engine not being certain of which path the player will take.
     * ```
     *
     * `FIND_SPAWN_POINT_IN_DIRECTION` (0x6874E2190B0C1972)
     */
    static findSpawnPointInDirection(pos: Vec3Like, dir: Vec3Like, distance: number): [result: boolean, spawnPoint: Vector3];
    /**
     * ```
     * Sets the localplayer playerinfo state back to playing (State 0)
     * States are:
     * -1: "Invalid"
     * 0: "Playing"
     * 1: "Died"
     * 2: "Arrested"
     * 3: "Failed Mission"
     * 4: "Left Game"
     * 5: "Respawn"
     * 6: "In MP Cutscene"
     * ```
     *
     * `FORCE_GAME_STATE_PLAYING` (0xC0AA53F866B3134D)
     */
    static forceGameStatePlaying(): void;
    /**
     * ```
     * creates single lightning+thunder at random position
     * ```
     *
     * `FORCE_LIGHTNING_FLASH` (0xF6062E089251C898)
     */
    static forceLightningFlash(): void;
    /**
     * Gets the number of the current frame being displayed.
     *
     * `GET_FRAME_COUNT` (0xFC8202EFC642E6F2)
     */
    static get frameCount(): number;
    /**
     * Gets the high precision frame time of the last frame in seconds.
     *
     * *note: the example above is way less precise.*
     *
     * `GET_FRAME_TIME` (0x15C40837039FFAF7)
     */
    static get frameTime(): number;
    /**
     * `GET_GAME_TIMER` (0x9CD27B0045628463)
     */
    static get gameTimer(): number;
    /**
     * `GET_ANGLE_BETWEEN_2D_VECTORS` (0x186FC4BE848E1C92)
     */
    static getAngleBetween2dVectors(x1: number, y1: number, x2: number, y2: number): number;
    /**
     * `GET_BASE_ELEMENT_METADATA` (0xB335F761606DB47C)
     */
    static getBaseElementMetadata(p3: number, p4: boolean): [result: boolean, p1: number, p2: number];
    /**
     * `GET_BITS_IN_RANGE` (0x53158863FCC0893A)
     */
    static getBitsInRange(var_: number, rangeStart: number, rangeEnd: number): number;
    /**
     * `GET_COORDS_OF_PROJECTILE_TYPE_IN_AREA` (0x8D7A43EC6A5FEA45)
     */
    static getCoordsOfProjectileTypeInArea(coords1: Vec3Like, coords2: Vec3Like, projectileHash: number | string, ownedByPlayer: boolean): [result: boolean, projectilePos: Vector3];
    /**
     * Returns the distance between two three-dimensional points, optionally ignoring the Z values.
     * If useZ is false, only the 2D plane (X-Y) will be considered for calculating the distance.
     * Consider using this faster native instead: SYSTEM::VDIST - DVIST always takes in consideration the 3D coordinates.
     * @param coords1 The coordinate of the first point.
     * @param coords2 The coordinate of the second point.
     * @param useZ Whether or not to use the Z coordinate.
     *
     * `GET_DISTANCE_BETWEEN_COORDS` (0xF1B760881820C952)
     */
    static getDistanceBetweenCoords(coords1: Vec3Like, coords2: Vec3Like, useZ: boolean): number;
    /**
     * Attempts to identify the highest ground Z-coordinate and determine the corresponding surface normal directly beneath a specified 3D coordinate.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param coords -coordinate of the point to check.
     *
     * `GET_GROUND_Z_AND_NORMAL_FOR_3D_COORD` (0x8BDC7BFC57A81E76)
     */
    static getGroundZAndNormalFor3dCoord(coords: Vec3Like): [result: boolean, groundZ: number, normal: Vector3];
    /**
     * Determines the highest ground Z-coordinate directly below a specified 3D coordinate, excluding any objects at that point. Optionally, water can be considered as ground when determining the highest point.
     *
     * ```
     * NativeDB Added Parameter 6: BOOL ignoreDistToWaterLevelCheck - If set to true, the distance to the water level will be ignored when checking for water as ground.
     * ```
     *
     * ```
     * NativeDB Introduced: v505
     * ```
     * @param coords -coordinate of the point to check.
     * @param waterAsGround If set to `true`, water will be included in the check, and its height will be returned if it is higher than the ground level.
     *
     * `GET_GROUND_Z_EXCLUDING_OBJECTS_FOR_3D_COORD` (0x9E82F0F362881B29)
     */
    static getGroundZExcludingObjectsFor3dCoord(coords: Vec3Like, waterAsGround: boolean): [result: boolean, groundZ: number];
    /**
     * This native gets the ground level (ground elevation) and returns the Z coordinate that represents it.
     * Note: This native can only calculate the elevation when the coordinates are within the render distance of the client.
     *
     * ```
     * NativeDB Added Parameter 6: BOOL p5
     * ```
     * @param coords Position on the -axis to get ground elevation.
     * @param includeWater Determines if the top water level at the specified position should be considered the ground elevation. (It would only matter if the specified position is located above or under the water)
     *
     * `GET_GROUND_Z_FOR_3D_COORD` (0xC906A7DAB05C8D2B)
     */
    static getGroundZFor3dCoord(coords: Vec3Like, includeWater: boolean): [result: boolean, groundZ: number];
    /**
     * This native converts its past string to hash. It is hashed using jenkins one at a time method.
     * @param string_ The string to hash.
     *
     * `GET_HASH_KEY` (0xD24D37CC275948CC)
     */
    static getHashKey(string_: string): number;
    /**
     * ```
     * dx = x1 - x2
     * dy = y1 - y2
     * ```
     *
     * `GET_HEADING_FROM_VECTOR_2D` (0x2FFB6B224F4B2926)
     */
    static getHeadingFromVector2d(dx: number, dy: number): number;
    /**
     * Determines whether a line segment intersects a plane and, if so, returns the parameter value at which this intersection occurs.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param coords1 The X-coordinate of the first point of the line segment. / The Y-coordinate of the first point of the line segment. / The Z-coordinate of the first point of the line segment. Together, `x1`, `y1`, and `z1` define the starting point of the line segment.
     * @param coords2 The X-coordinate of the second point of the line segment. / The Y-coordinate of the second point of the line segment. / The Z-coordinate of the second point of the line segment. Together, `x2`, `y2`, and `z2` define the ending point of the line segment.
     * @param plane The X-coordinate of a point on the plane. This, along with `planeY` and `planeZ`, specifies a point that lies on the plane's surface. / The Y-coordinate of a point on the plane. / The Z-coordinate of a point on the plane.
     * @param planeNormal The X-component of the plane's normal vector. The normal vector is perpendicular to the plane's surface and defines its orientation. / The Y-component of the plane's normal vector. / The Z-component of the plane's normal vector. Together, `planeNormalX`, `planeNormalY`, and `planeNormalZ` fully describe the plane's orientation in 3D space.
     * @param intersectionParameter A pointer to a float. This parameter is used to return the value of `t` at which the line segment intersects the plane. The value of `t` is a scalar multiplier that can be used to calculate the exact intersection point on the line segment. If the line does not intersect the plane, the value of `t` is not meaningful.
     *
     * `GET_LINE_PLANE_INTERSECTION` (0xF56DFB7B61BE7276)
     */
    static getLinePlaneIntersection(coords1: Vec3Like, coords2: Vec3Like, plane: Vec3Like, planeNormal: Vec3Like, intersectionParameter: number): [result: boolean, intersectionParameter: number];
    /**
     * `GET_NUMBER_OF_FREE_STACKS_OF_THIS_SIZE` (0xFEAD16FC8F9DFC0F)
     */
    static getNumberOfFreeStacksOfThisSize(stackSize: number): number;
    /**
     * `GET_NUM_DISPATCHED_UNITS_FOR_PLAYER` (0xEB4A0C2D56441717)
     */
    static getNumDispatchedUnitsForPlayer(dispatchService: number): number;
    /**
     * `GET_PROFILE_SETTING` (0xC488FF2356EA7791)
     */
    static getProfileSetting(profileSetting: number): number;
    /**
     * `GET_RANDOM_FLOAT_IN_RANGE` (0x313CE5879CEB6FCD)
     */
    static getRandomFloatInRange(startRange: number, endRange: number): number;
    /**
     * `GET_RANDOM_INT_IN_RANGE` (0xD53343AA4FB7DD28)
     */
    static getRandomIntInRange(startRange: number, endRange: number): number;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `GET_RANDOM_INT_IN_RANGE_2` (0xF2D49816A804D134)
     */
    static getRandomIntInRange2(startRange: number, endRange: number): number;
    /**
     * `GET_REPLAY_STAT_AT_INDEX` (0x8098C8D6597AAE18)
     */
    static getReplayStatAtIndex(index: number): number;
    /**
     * `GET_SIZE_OF_SAVE_DATA` (0xA09F896CE912481F)
     */
    static getSizeOfSaveData(p0: boolean): number;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     *
     * `GET_WEATHER_TYPE_TRANSITION` (0xF3BBE884A14BB413)
     */
    static getWeatherTypeTransition(): [weatherType1: number, weatherType2: number, percentWeather2: number];
    /**
     * ```
     * Returns pointer to an empty string.
     * GET_C*
     * ```
     *
     * `GET_GLOBAL_CHAR_BUFFER` (0x24DA7D7667FD7B09)
     */
    static get globalCharBuffer(): string;
    /**
     * ```
     * Hardcoded to always return true.
     * ```
     *
     * `HAS_ASYNC_INSTALL_FINISHED` (0x14832BF2ABA53FC5)
     */
    static get hasAsyncInstallFinished(): boolean;
    /**
     * ```
     * p3 - possibly radius?
     * ```
     *
     * `HAS_BULLET_IMPACTED_IN_AREA` (0x9870ACFB89A90995)
     */
    static hasBulletImpactedInArea(coords: Vec3Like, p3: number, p4: boolean, p5: boolean): boolean;
    /**
     * `HAS_BULLET_IMPACTED_IN_BOX` (0xDC8C5D7CFEAB8394)
     */
    static hasBulletImpactedInBox(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: boolean, p7: boolean): boolean;
    /**
     * ```
     * This native appears on the cheat_controller script and tracks a combination of buttons, which may be used to toggle cheats in-game. Credits to ThreeSocks for the info. The hash contains the combination, while the "amount" represents the amount of buttons used in a combination. The following page can be used to make a button combination: gta5offset.com/ts/hash/
     * INT_SCORES_SCORTED was a hash collision
     * ```
     *
     * `HAS_BUTTON_COMBINATION_JUST_BEEN_ENTERED` (0x071E2A839DE82D90)
     */
    static hasButtonCombinationJustBeenEntered(hash: number | string, amount: number): boolean;
    /**
     * ```
     * Get inputted "Cheat code", for example:
     * while (TRUE)
     * {
     *     if (MISC::_557E43C447E700A8(${fugitive}))
     *     {
     *        // Do something.
     *     }
     *     SYSTEM::WAIT(0);
     * }
     * Calling this will also set the last saved string hash to zero.
     * ```
     *
     * `HAS_CHEAT_STRING_JUST_BEEN_ENTERED` (0x557E43C447E700A8)
     */
    static hasCheatStringJustBeenEntered(hash: number | string): boolean;
    /**
     * ```
     * Hardcoded to return false.
     * ```
     *
     * `HAS_RESUMED_FROM_SUSPEND` (0xE8B9C0EC9E183F35)
     */
    static get hasResumedFromSuspend(): boolean;
    /**
     * `HAVE_CREDITS_REACHED_END` (0x075F1D57402C93BA)
     */
    static haveCreditsReachedEnd(): boolean;
    /**
     * `IGNORE_NEXT_RESTART` (0x21FFB63D8C615361)
     */
    static ignoreNextRestart(toggle: boolean): void;
    /**
     * `GET_INDEX_OF_CURRENT_LEVEL` (0xCBAD6729F7B1F4FC)
     */
    static get indexOfCurrentLevel(): number;
    /**
     * `IS_AREA_OCCUPIED` (0xA61B4DF533DCB56E)
     */
    static isAreaOccupied(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: boolean, p7: boolean, p8: boolean, p9: boolean, p10: boolean, p11: number, p12: boolean): boolean;
    /**
     * ```
     * if (MISC::IS_AUSSIE_VERSION()) {
     *     sub_127a9(&l_31, 1024); // l_31 |= 1024
     *     l_129 = 3;
     *     sub_129d2("AUSSIE VERSION IS TRUE!?!?!"); // DEBUG
     * }
     * Used to block some of the prostitute stuff due to laws in Australia.
     * ```
     *
     * `IS_AUSSIE_VERSION` (0x9F1935CA1F724008)
     */
    static get isAussieVersion(): boolean;
    /**
     * `IS_AUTO_SAVE_IN_PROGRESS` (0x69240733738C19A0)
     */
    static get isAutoSaveInProgress(): boolean;
    /**
     * ```
     * Returns true if profile setting 208 is equal to 0.
     * ```
     *
     * `GET_IS_AUTO_SAVE_OFF` (0x6E04F06094C87047)
     */
    static get isAutoSaveOff(): boolean;
    /**
     * ```
     * Returns bit's boolean state from [offset] of [address].
     * Example:
     * MISC::IS_BIT_SET(bitAddress, 1);
     * To enable and disable bits, see:
     * MISC::SET_BIT(&bitAddress, 1);   // enable
     * MISC::CLEAR_BIT(&bitAddress, 1); // disable
     * ```
     *
     * `IS_BIT_SET` (0xA921AA820C25702F)
     */
    static isBitSet(address: number, offset: number): boolean;
    /**
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     *
     * For projectiles, see: [`IS_PROJECTILE_TYPE_IN_ANGLED_AREA`](#\_0xF0BC12401061DEA0)
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `IS_BULLET_IN_ANGLED_AREA` (0x1A8B5F3C01E2B477)
     */
    static isBulletInAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number, ownedByPlayer: boolean): boolean;
    /**
     * `IS_BULLET_IN_AREA` (0x3F2023999AD51C1F)
     */
    static isBulletInArea(coords: Vec3Like, radius: number, ownedByPlayer: boolean): boolean;
    /**
     * `IS_BULLET_IN_BOX` (0xDE0F6D7450D37351)
     */
    static isBulletInBox(coords1: Vec3Like, coords2: Vec3Like, ownedByPlayer: boolean): boolean;
    /**
     * ```
     * Returns true if command line option '-benchmark' is set.
     * ```
     *
     * `IS_COMMAND_LINE_BENCHMARK_VALUE_SET` (0xA049A5BE0F04F2F8)
     */
    static get isCommandLineBenchmarkValueSet(): boolean;
    /**
     * `IS_DURANGO_VERSION` (0x4D982ADB1978442D)
     */
    static get isDurangoVersion(): boolean;
    /**
     * ```
     * This function is hard-coded to always return 0.
     * ```
     *
     * `IS_FRONTEND_FADING` (0x7EA2B6AF97ECA6ED)
     */
    static get isFrontendFading(): boolean;
    /**
     * ```
     * =======================================================
     * Correction, I have change this to int, instead of int*
     * as it doesn't use a pointer to the createdIncident.
     * If you try it you will crash (or) freeze.
     * =======================================================
     * ```
     *
     * `IS_INCIDENT_VALID` (0xC8BC6461E629BEAA)
     */
    static isIncidentValid(incidentId: number): boolean;
    /**
     * ```
     * aka "constrained"
     * ```
     *
     * `IS_IN_POWER_SAVING_MODE` (0x684A41975F077262)
     */
    static get isInPowerSavingMode(): boolean;
    /**
     * ```
     * NativeDB Introduced: 2545
     * ```
     *
     * `IS_JAPANESE_VERSION` (0xB8C0BB75D8A77DB3)
     */
    static get isJapaneseVersion(): boolean;
    /**
     * `IS_MEMORY_CARD_IN_USE` (0x8A75CE2956274ADD)
     */
    static get isMemoryCardInUse(): boolean;
    /**
     * `IS_MINIGAME_IN_PROGRESS` (0x2B4A15E44DE0F478)
     */
    static get isMinigameInProgress(): boolean;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     *
     * `IS_NEXT_WEATHER_TYPE` (0x2FAA3A30BEC0F25D)
     */
    static isNextWeatherType(weatherType: string): boolean;
    /**
     * `IS_ORBIS_VERSION` (0xA72BC0B675B1519E)
     */
    static get isOrbisVersion(): boolean;
    /**
     * `IS_PC_VERSION` (0x48AF36444B965238)
     */
    static get isPcVersion(): boolean;
    /**
     * ```
     * Although we don't have a jenkins hash for this one, the name is 100% confirmed.
     * ```
     *
     * `GET_IS_PLAYER_IN_ANIMAL_FORM` (0x9689123E3F213AA5)
     */
    static get isPlayerInAnimalForm(): boolean;
    /**
     * `IS_POINT_OBSCURED_BY_A_MISSION_ENTITY` (0xE54E209C35FFA18D)
     */
    static isPointObscuredByAMissionEntity(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `IS_POP_MULTIPLIER_AREA_UNK` (0x1312F4B242609CE3)
     */
    static isPopMultiplierAreaUnk(id: number): boolean;
    /**
     * The BOOL parameters that are documented have not been confirmed. They are just documented from what I've found during testing. They may not work as expected in all cases.
     * @param coords coordinate of the position to check.
     * @param range The range, seems to not be very accurate during testing.
     * @param p4 Unknown, when set to true it seems to always return true no matter what I try.
     * @param checkVehicles Check for any vehicles in that area.
     * @param checkPeds Check for any peds in that area.
     * @param p7 Unknown.
     * @param p8 Unknown.
     * @param ignoreEntity This entity will be ignored if it's in the area. Set to 0 if you don't want to exclude any entities.
     * @param p10 Unknown.
     *
     * `IS_POSITION_OCCUPIED` (0xADCDE75E1C60F32D)
     */
    static isPositionOccupied(coords: Vec3Like, range: number, p4: boolean, checkVehicles: boolean, checkPeds: boolean, p7: boolean, p8: boolean, ignoreEntity: Entity | number, p10: boolean): boolean;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     *
     * `IS_PREV_WEATHER_TYPE` (0x44F28F86433B10A9)
     */
    static isPrevWeatherType(weatherType: string): boolean;
    /**
     * ```
     * Determines whether there is a projectile within the specified coordinates. The coordinates form a rectangle.
     * ownedByPlayer = only projectiles fired by the player will be detected.
     * ```
     *
     * `IS_PROJECTILE_IN_AREA` (0x5270A8FBC098C3F8)
     */
    static isProjectileInArea(coords1: Vec3Like, coords2: Vec3Like, ownedByPlayer: boolean): boolean;
    /**
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     *
     * ```
     * NativeDB Removed Parameter 7: float p7
     * ```
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `IS_PROJECTILE_TYPE_IN_ANGLED_AREA` (0xF0BC12401061DEA0)
     */
    static isProjectileTypeInAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number, p7: number, weaponHash: number | string, ownedByPlayer: boolean): boolean;
    /**
     * ```
     * Determines whether there is a projectile of a specific type within the specified coordinates. The coordinates form a axis-aligned bounding box.
     * ```
     *
     * `IS_PROJECTILE_TYPE_IN_AREA` (0x2E0DC353342C4A6D)
     */
    static isProjectileTypeInArea(coords1: Vec3Like, coords2: Vec3Like, type_: number, ownedByPlayer: boolean): boolean;
    /**
     * `IS_PROJECTILE_TYPE_WITHIN_DISTANCE` (0x34318593248C8FB2)
     */
    static isProjectileTypeWithinDistance(coords: Vec3Like, projHash: number | string, radius: number, ownedByPlayer: boolean): boolean;
    /**
     * `IS_PS3_VERSION` (0xCCA1072C29D096C2)
     */
    static get isPs3Version(): boolean;
    /**
     * ```
     * Determines whether there is a sniper bullet within the specified coordinates. The coordinates form an axis-aligned bounding box.
     * ```
     *
     * `IS_SNIPER_BULLET_IN_AREA` (0xFEFCF11B01287125)
     */
    static isSniperBulletInArea(coords1: Vec3Like, coords2: Vec3Like): boolean;
    /**
     * ```
     * This function is hard-coded to always return 0.
     * ```
     *
     * `IS_SNIPER_INVERTED` (0x61A23B7EDA9BDA24)
     */
    static get isSniperInverted(): boolean;
    /**
     * ```
     * NativeDB Introduced: 2545
     * ```
     *
     * `IS_STEAM_VERSION` (0x0A27B2B6282F7169)
     */
    static get isSteamVersion(): boolean;
    /**
     * `IS_STRING_NULL` (0xF22B6C47C6EAB066)
     */
    static isStringNull(string_: string): boolean;
    /**
     * `IS_STRING_NULL_OR_EMPTY` (0xCA042B6957743895)
     */
    static isStringNullOrEmpty(string_: string): boolean;
    /**
     * `IS_STUNT_JUMP_IN_PROGRESS` (0x7A3F19700A4D0525)
     */
    static get isStuntJumpInProgress(): boolean;
    /**
     * `IS_STUNT_JUMP_MESSAGE_SHOWING` (0x2272B0A1343129F4)
     */
    static get isStuntJumpMessageShowing(): boolean;
    /**
     * `IS_THIS_A_MINIGAME_SCRIPT` (0x7B30F65D7B710098)
     */
    static get isThisAMinigameScript(): boolean;
    /**
     * `IS_XBOX360_VERSION` (0xF6201B4DAF662A9D)
     */
    static get isXbox360Version(): boolean;
    /**
     * ```
     * Returns true if the current frontend menu is FE_MENU_VERSION_LANDING_MENU
     * ```
     *
     * `LANDING_MENU_IS_ACTIVE` (0x3BBBD13E5041A79E)
     */
    static landingMenuIsActive(): boolean;
    /**
     * ```
     * The following cloudhats are useable:
     * altostratus
     * Cirrus
     * cirrocumulus
     * Clear 01
     * Cloudy 01
     * Contrails
     * Horizon
     * horizonband1
     * horizonband2
     * horizonband3
     * horsey
     * Nimbus
     * Puffs
     * RAIN
     * Snowy 01
     * Stormy 01
     * stratoscumulus
     * Stripey
     * shower
     * Wispy
     * ```
     *
     * `LOAD_CLOUD_HAT` (0xFC4842A34657BFCB)
     */
    static loadCloudHat(name: string, transitionTime: number): void;
    /**
     * `GET_MISSION_FLAG` (0xA33CDCCDA663159E)
     */
    static get missionFlag(): boolean;
    /**
     * ```
     * If true, the player can't save the game.
     * If the parameter is true, sets the mission flag to true, if the parameter is false, the function does nothing at all.
     * ^ also, if the mission flag is already set, the function does nothing at all
     * ```
     *
     * `SET_MISSION_FLAG` (0xC4301E5121A0ED73)
     */
    static set missionFlag(toggle: boolean);
    /**
     * ```cpp
     * enum eFontBitField
     * {
     *   FONT_BIT_STANDARD = 1,
     *   FONT_BIT_CURSIVE = 2,
     *   FONT_BIT_ROCKSTAR_TAG = 4
     *   FONT_BIT_LEADERBOARD = 8
     *   FONT_BIT_CONDENSED = 16
     *   FONT_BIT_FIXED_WIDTH_NUMBERS = 32
     *   FONT_BIT_CONDENSED_NOT_GAMERNAME = 64
     *   FONT_BIT_PRICEDOWN = 128
     * };
     * ```
     * @param fontBitField See the list above.
     *
     * `NEXT_ONSCREEN_KEYBOARD_RESULT_WILL_DISPLAY_USING_THESE_FONTS` (0x3ED1438C1F5C6612)
     */
    static nextOnscreenKeyboardResultWillDisplayUsingTheseFonts(fontBitField: FontBitField | (number & {})): void;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     *
     * `GET_NEXT_WEATHER_TYPE_HASH_NAME` (0x711327CD09C8F162)
     */
    static get nextWeatherTypeHashName(): number;
    /**
     * `GET_NUM_SUCCESSFUL_STUNT_JUMPS` (0x996DD1E1E02F1008)
     */
    static get numSuccessfulStuntJumps(): number;
    /**
     * ```
     * Returns NULL unless UPDATE_ONSCREEN_KEYBOARD() returns 1 in the same tick.
     * ```
     *
     * `GET_ONSCREEN_KEYBOARD_RESULT` (0x8362B09B91893647)
     */
    static get onscreenKeyboardResult(): string;
    /**
     * `OVERRIDE_SAVE_HOUSE` (0x1162EA8AE9D24EEA)
     */
    static overrideSaveHouse(p0: boolean, p1: number, p2: number, p3: number, p4: number, p5: boolean): [result: boolean, p6: Vector3, p7: number];
    /**
     * `PAUSE_DEATH_ARREST_RESTART` (0x2C2B3493FBF51C71)
     */
    static pauseDeathArrestRestart(toggle: boolean): void;
    /**
     * ```
     * spawns a few distant/out-of-sight peds, vehicles, animals etc each time it is called
     * ```
     *
     * `POPULATE_NOW` (0x7472BB270D7B4F3E)
     */
    static populateNow(): void;
    /**
     * ```
     * Returns duration of how long the game has been in power-saving mode (aka "constrained") in milliseconds.
     * ```
     *
     * `GET_POWER_SAVING_MODE_DURATION` (0xABB2FA71C83A1B72)
     */
    static get powerSavingModeDuration(): number;
    /**
     * ```
     * Found in the scripts:
     * MISC::_11B56FBBF7224868("CONTRAILS");
     * ```
     *
     * `PRELOAD_CLOUD_HAT` (0x11B56FBBF7224868)
     */
    static preloadCloudHat(name: string): void;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     *
     * `GET_PREV_WEATHER_TYPE_HASH_NAME` (0x564B884A05EC45A3)
     */
    static get prevWeatherTypeHashName(): number;
    /**
     * `QUEUE_MISSION_REPEAT_LOAD` (0x72DE52178C291CB5)
     */
    static queueMissionRepeatLoad(): boolean;
    /**
     * Shows the screen which is visible before you redo a mission? The game will make a restoration point where you will cameback when the mission is over.
     *
     * `QUEUE_MISSION_REPEAT_SAVE` (0x44A0BDC559B35F6E)
     */
    static queueMissionRepeatSave(): boolean;
    /**
     * Quits the game.
     *
     * `QUIT_GAME` (0xEB6891F03362FB12)
     */
    static quitGame(): void;
    /**
     * `GET_RAIN_LEVEL` (0x96695E368AD855F3)
     */
    static get rainLevel(): number;
    /**
     * Controls rain, rain sounds and the creation of puddles.
     *
     * With an `level` higher than `0.5f`, only the creation of puddles gets faster, rain and rain sound won't increase after that.
     *
     * With an `level` of `0.0f` rain and rain sounds are disabled and there won't be any new puddles.
     *
     * To use the rain level of the current weather, call this native with `-1f` as `level`.
     * @param level Strength of rain effects
     *
     * `SET_RAIN_LEVEL` (0x643E26EA6E024D92)
     */
    static set rainLevel(level: number);
    /**
     * `GET_RANDOM_EVENT_FLAG` (0xD2D57F1D764117B1)
     */
    static get randomEventFlag(): boolean;
    /**
     * ```
     * If the parameter is true, sets the random event flag to true, if the parameter is false, the function does nothing at all.
     * Does nothing if the mission flag is set.
     * ```
     *
     * `SET_RANDOM_EVENT_FLAG` (0x971927086CFD2158)
     */
    static set randomEventFlag(toggle: boolean);
    /**
     * `REGISTER_BOOL_TO_SAVE` (0xC8F4131414C835A1)
     */
    static registerBoolToSave(name: string): number;
    /**
     * `REGISTER_ENUM_TO_SAVE` (0x10C2FA78D0E128A1)
     */
    static registerEnumToSave(name: string): number;
    /**
     * `REGISTER_FLOAT_TO_SAVE` (0x7CAEC29ECB5DFEBB)
     */
    static registerFloatToSave(name: string): number;
    /**
     * `REGISTER_INT64_TO_SAVE` (0xA735353C77334EA0)
     */
    static registerInt64ToSave(name: string): number;
    /**
     * `REGISTER_INT_TO_SAVE` (0x34C9EE5986258415)
     */
    static registerIntToSave(name: string): number;
    /**
     * `REGISTER_SAVE_HOUSE` (0xC0714D0A7EEECA54)
     */
    static registerSaveHouse(p0: number, p1: number, p2: number, p3: number, p5: number, p6: number): [result: number, p4: number];
    /**
     * `REGISTER_TEXT_LABEL_TO_SAVE` (0xEDB1232C5BEAE62F)
     */
    static registerTextLabelToSave(name: string): number;
    /**
     * ```
     * Seems to have the same functionality as REGISTER_TEXT_LABEL_TO_SAVE?
     * MISC::_6F7794F28C6B2535(&a_0._f1, "tlPlateText");
     * MISC::_6F7794F28C6B2535(&a_0._f1C, "tlPlateText_pending");
     * MISC::_6F7794F28C6B2535(&a_0._f10B, "tlCarAppPlateText");
     * "tl" prefix sounds like "Text Label"
     * ```
     *
     * `REGISTER_TEXT_LABEL_TO_SAVE_2` (0x6F7794F28C6B2535)
     */
    static registerTextLabelToSave2(name: string): number;
    /**
     * `REMOVE_DISPATCH_SPAWN_BLOCKING_AREA` (0x264AC28B01B353A5)
     */
    static removeDispatchSpawnBlockingArea(p0: number): void;
    /**
     * `REMOVE_POP_MULTIPLIER_AREA` (0xB129E447A2EDA4BF)
     */
    static removePopMultiplierArea(id: number, p1: boolean): void;
    /**
     * `REMOVE_POP_MULTIPLIER_SPHERE` (0xE6869BECDD8F2403)
     */
    static removePopMultiplierSphere(id: number, p1: boolean): void;
    /**
     * ```
     * Appears to remove stealth kill action from memory
     * ```
     *
     * `REMOVE_STEALTH_KILL` (0xA6A12939F16D85BE)
     */
    static removeStealthKill(hash: number | string, p1: boolean): void;
    /**
     * `GET_REPLAY_STAT_COUNT` (0xDC9274A7EF6B2867)
     */
    static get replayStatCount(): number;
    /**
     * `GET_REPLAY_STAT_MISSION_TYPE` (0x2B626A0150E4D449)
     */
    static get replayStatMissionType(): number;
    /**
     * ```
     * Begins with RESET_*. Next character in the name is either D or E.
     * ```
     *
     * `RESET_BENCHMARK_RECORDING` (0x437138B6A830166A)
     */
    static resetBenchmarkRecording(): void;
    /**
     * `RESET_DISPATCH_IDEAL_SPAWN_DISTANCE` (0x77A84429DD9F0A15)
     */
    static resetDispatchIdealSpawnDistance(): void;
    /**
     * `RESET_DISPATCH_SPAWN_BLOCKING_AREAS` (0xAC7BFD5C1D83EA75)
     */
    static resetDispatchSpawnBlockingAreas(): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `RESET_DISPATCH_SPAWN_LOCATION` (0x5896F2BD5683A4E1)
     */
    static resetDispatchSpawnLocation(): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `RESET_DISPATCH_TIME_BETWEEN_SPAWN_ATTEMPTS` (0xEB2DB0CAD13154B3)
     */
    static resetDispatchTimeBetweenSpawnAttempts(p0: number): void;
    /**
     * In singleplayer it does exactly what the name implies. In FiveM / GTA:Online it shows the `Disconnecting from GTA Online` warning screen message and quits the game.
     * After quitting, the game process is started again (as the name implies).
     *
     * `RESTART_GAME` (0xE574A662ACAEFBB1)
     */
    static restartGame(): void;
    /**
     * ```
     * Saves the benchmark recording to %USERPROFILE%\Documents\Rockstar Games\GTA V\Benchmarks and submits some metrics.
     * ```
     *
     * `SAVE_BENCHMARK_RECORDING` (0x37DEB0AA183FB6D8)
     */
    static saveBenchmarkRecording(): void;
    /**
     * Initializes a script race in GTA:Online and sets up the helper split time system.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param numCheckpoints The total number of checkpoints in the race
     * @param numLaps The total number of laps in the race.
     * @param numPlayers The total number of players participating in the race.
     * @param localPlayer Local player in the race.
     *
     * `SCRIPT_RACE_INIT` (0x0A60017F841A54F2)
     */
    static scriptRaceInit(numCheckpoints: number, numLaps: number, numPlayers: number, localPlayer: Player | number): void;
    /**
     * `SCRIPT_RACE_SHUTDOWN` (0x1FF6BF9A63E5757F)
     */
    static scriptRaceShutdown(): void;
    /**
     * ```
     * This sets bit [offset] of [address] to on.
     * The offsets used are different bits to be toggled on and off, typically there is only one address used in a script.
     * Example:
     * MISC::SET_BIT(&bitAddress, 1);
     * To check if this bit has been enabled:
     * MISC::IS_BIT_SET(bitAddress, 1); // will return 1 afterwards
     * Please note, this method may assign a value to [address] when used.
     * ```
     *
     * `SET_BIT` (0x933D6A9EEC1BACD0)
     */
    static setBit(offset: number): number;
    /**
     * `SET_BITS_IN_RANGE` (0x8EF07E15701D61ED)
     */
    static setBitsInRange(rangeStart: number, rangeEnd: number, p3: number): number;
    /**
     * Allows modification of the cloud opacity. It can also be used in other contexts, such as when the player is in a switch state [`IS_PLAYER_SWITCH_IN_PROGRESS`](#\_0xD9D2CFFF49FAB35F).
     * @param opacity The opacity value to set for clouds.
     *
     * `SET_CLOUDS_ALPHA` (0xF36199225D6D8C86)
     */
    static setCloudsAlpha(opacity: number): void;
    /**
     * Overrides the cloud settings, which are normally controlled by the weather, with the specified named version. This native allows for custom cloud formations and behaviors that deviate from the default settings associated with the game's current weather conditions.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param overrideSettingsName The name of the cloud settings to use. Use a empty string to clear the override and return to the default settings.
     *
     * `SET_CLOUD_SETTINGS_OVERRIDE` (0x02DEAAC8F8EA7FE7)
     */
    static setCloudSettingsOverride(overrideSettingsName: string): void;
    /**
     * `SET_CREDITS_ACTIVE` (0xB938B7E6D3C0620C)
     */
    static setCreditsActive(toggle: boolean): void;
    /**
     * `SET_DISPATCH_IDEAL_SPAWN_DISTANCE` (0x6FE601A64180D423)
     */
    static setDispatchIdealSpawnDistance(p0: number): void;
    /**
     * `SET_DISPATCH_SPAWN_LOCATION` (0xD10F442036302D50)
     */
    static setDispatchSpawnLocation(coords: Vec3Like): void;
    /**
     * `SET_DISPATCH_TIME_BETWEEN_SPAWN_ATTEMPTS` (0x44F7CBC1BEB3327D)
     */
    static setDispatchTimeBetweenSpawnAttempts(p0: number, p1: number): void;
    /**
     * `SET_DISPATCH_TIME_BETWEEN_SPAWN_ATTEMPTS_MULTIPLIER` (0x48838ED9937A15D1)
     */
    static setDispatchTimeBetweenSpawnAttemptsMultiplier(p0: number, p1: number): void;
    /**
     * ```
     * Sets whether the game should fade in after the player dies or is arrested.
     * ```
     *
     * `SET_FADE_IN_AFTER_DEATH_ARREST` (0xDA66D2796BA33F12)
     */
    static setFadeInAfterDeathArrest(toggle: boolean): void;
    /**
     * `SET_FADE_IN_AFTER_LOAD` (0xF3D78F59DFE18D79)
     */
    static setFadeInAfterLoad(toggle: boolean): void;
    /**
     * ```
     * Sets whether the game should fade out after the player is arrested.
     * ```
     *
     * `SET_FADE_OUT_AFTER_ARREST` (0x1E0B4DC0D990A4E7)
     */
    static setFadeOutAfterArrest(toggle: boolean): void;
    /**
     * ```
     * Sets whether the game should fade out after the player dies.
     * ```
     *
     * `SET_FADE_OUT_AFTER_DEATH` (0x4A18E01DF2C87B86)
     */
    static setFadeOutAfterDeath(toggle: boolean): void;
    /**
     * ```
     * Make sure to call this from the correct thread if you're using multiple threads because all other threads except the one which is calling SET_GAME_PAUSED will be paused which means you will lose control and the game remains in paused mode until you exit GTA5.exe
     * ```
     *
     * `SET_GAME_PAUSED` (0x577D1284D6873711)
     */
    static setGamePaused(toggle: boolean): void;
    /**
     * ```cpp
     * enum eGravityLevel
     * {
     *     GRAV_EARTH = 0, // earth gravity 9.8m/s2
     *     GRAV_MOON = 1, // moon gravity 2.4m/s2
     *     GRAV_LOW = 2, // very low gravity
     *     GRAV_ZERO = 3 // zero gravity
     * }
     * ```
     *
     * `SET_GRAVITY_LEVEL` (0x740E14FAD5842351)
     */
    static setGravityLevel(level: GravityLevel | (number & {})): void;
    /**
     * `SET_INCIDENT_REQUESTED_UNITS` (0xB08B85D860E7BA3C)
     */
    static setIncidentRequestedUnits(incidentId: number, dispatchService: number, numUnits: number): void;
    /**
     * ```
     * SET_INCIDENT_*
     * ```
     *
     * `SET_INCIDENT_UNK` (0xD261BA3E7E998072)
     */
    static setIncidentUnk(incidentId: number, p1: number): void;
    /**
     * ```
     * Sets an unknown flag used by CScene in determining which entities from CMapData scene nodes to draw, similar to SET_INSTANCE_PRIORITY_MODE.
     * ```
     *
     * `SET_INSTANCE_PRIORITY_HINT` (0xC5F0A8EBD3F361CE)
     */
    static setInstancePriorityHint(flag: number): void;
    /**
     * Sets the maximum prop density and changes a loading screen flag from 'loading story mode' to 'loading GTA Online'. It causes a loading screen to show as it reloads map data.
     * @param toggle toggles the instance priority mode
     *
     * `SET_INSTANCE_PRIORITY_MODE` (0x9BAE5AD2508DF078)
     */
    static setInstancePriorityMode(toggle: number): void;
    /**
     * `SET_MINIGAME_IN_PROGRESS` (0x19E00D7322C6F85B)
     */
    static setMinigameInProgress(toggle: boolean): void;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     *
     * `SET_OVERRIDE_WEATHER` (0xA43D5C6FE51ADBEF)
     */
    static setOverrideWeather(weatherType: string): void;
    /**
     * ```
     * If toggle is true, the ped's head is shown in the pause menu
     * If toggle is false, the ped's head is not shown in the pause menu
     * ```
     *
     * `SET_PLAYER_IS_IN_ANIMAL_FORM` (0x4EBB7E87AA0DBED4)
     */
    static setPlayerIsInAnimalForm(toggle: boolean): void;
    /**
     * ```
     * SET_PLAYER_*
     * ```
     *
     * `SET_PLAYER_ROCKSTAR_EDITOR_DISABLED` (0x9D8D44ADBBA61EF2)
     */
    static setPlayerRockstarEditorDisabled(toggle: boolean): void;
    /**
     * `SET_RANDOM_SEED` (0x444D98F98C11F3EC)
     */
    static setRandomSeed(seed: number): void;
    /**
     * `SET_RANDOM_WEATHER_TYPE` (0x8B05F884CF7E8020)
     */
    static setRandomWeatherType(): void;
    /**
     * `SET_RESTART_CUSTOM_POSITION` (0x706B5EDCAA7FA663)
     */
    static setRestartCustomPosition(coords: Vec3Like, heading: number): void;
    /**
     * Activates riot mode. All NPCs are being hostile to each other (including player). Also the game will give weapons (pistols, smgs) to random NPCs.
     * @param toggle Turn on or off riot mode. Set to `true` to enable riot mode.
     *
     * `SET_RIOT_MODE_ENABLED` (0x2587A48BC88DFADF)
     */
    static setRiotModeEnabled(toggle: boolean): void;
    /**
     * `SET_SAVE_HOUSE` (0x4F548CABEAE553BC)
     */
    static setSaveHouse(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * ignoreVehicle - bypasses vehicle check of the local player (it will not open if you are in a vehicle and this is set to false)
     * ```
     *
     * `SET_SAVE_MENU_ACTIVE` (0xC9BF75D28165FF77)
     */
    static setSaveMenuActive(ignoreVehicle: boolean): void;
    /**
     * `NETWORK_SET_SCRIPT_IS_SAFE_FOR_NETWORK_GAME` (0x9243BAC96D64C050)
     */
    static setScriptIsSafeForNetworkGame(): void;
    /**
     * `SET_STUNT_JUMPS_CAN_TRIGGER` (0xD79185689F8FD5DF)
     */
    static setStuntJumpsCanTrigger(toggle: boolean): void;
    /**
     * `SET_THIS_SCRIPT_CAN_BE_PAUSED` (0xAA391C728106F7AF)
     */
    static setThisScriptCanBePaused(toggle: boolean): void;
    /**
     * Normally, blips can only be removed by the script or resource that created them. However, this native function allows a script to bypass this logic and remove blips from any script.
     * @param toggle Bool indicating if the script that called this native can remove blips created by other scripts.
     *
     * `SET_THIS_SCRIPT_CAN_REMOVE_BLIPS_CREATED_BY_ANY_SCRIPT` (0xB98236CAAECEF897)
     */
    static setThisScriptCanRemoveBlipsCreatedByAnyScript(toggle: boolean): void;
    /**
     * ```
     * Maximum value is 1.
     * At a value of 0 the game will still run at a minimum time scale.
     * Slow Motion 1: 0.6
     * Slow Motion 2: 0.4
     * Slow Motion 3: 0.2
     * ```
     *
     * `SET_TIME_SCALE` (0x1D408577D440E81E)
     */
    static setTimeScale(timeScale: number): void;
    /**
     * Immediately changes the game's weather to the specified type, which will then persist for one cycle before the game resumes its natural weather progression.
     *
     * **Note:** This native is not supported in networked sessions. Please refer to [`SET_OVERRIDE_WEATHER`](#\_0xA43D5C6FE51ADBEF) or [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) if you want to override weather in networked sessions.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * **Weather Types:**
     *
     * *   CLEAR
     * *   EXTRASUNNY
     * *   CLOUDS
     * *   OVERCAST
     * *   RAIN
     * *   CLEARING
     * *   THUNDER
     * *   SMOG
     * *   FOGGY
     * *   XMAS
     * *   SNOW
     * *   SNOWLIGHT
     * *   BLIZZARD
     * *   HALLOWEEN
     * *   NEUTRAL
     * @param weatherType The weather type to set. This should be one of the predefined weather type strings.
     *
     * `SET_WEATHER_TYPE_NOW` (0x29B487C359E19889)
     */
    static setWeatherTypeNow(weatherType: string): void;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW`](#\_0x29B487C359E19889) for weather types.
     *
     * `SET_WEATHER_TYPE_NOW_PERSIST` (0xED712CA327900C8A)
     */
    static setWeatherTypeNowPersist(weatherType: string): void;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     * @param weatherType The weather type to override to.
     * @param time A float on how long to take to transition (in seconds).
     *
     * `SET_WEATHER_TYPE_OVERTIME_PERSIST` (0xFB5045B7C42B75BF)
     */
    static setWeatherTypeOvertimePersist(weatherType: string, time: number): void;
    /**
     * Sets the current weather type to persist indefinitely until changed.
     *
     * **Note:** This native is not supported in networked sessions. Please refer to [`SET_OVERRIDE_WEATHER`](#\_0xA43D5C6FE51ADBEF) or [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) if you want to override weather in networked sessions.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param weatherType The weather type to be set as persistent. Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for a list of weather type strings.
     *
     * `SET_WEATHER_TYPE_PERSIST` (0x704983DF373B198F)
     */
    static setWeatherTypePersist(weatherType: string): void;
    /**
     * Refer to [`SET_WEATHER_TYPE_NOW_PERSIST`](#\_0xED712CA327900C8A) for weather types.
     *
     * ```
     * Mixes two weather types. If percentWeather2 is set to 0.0f, then the weather will be entirely of weatherType1, if it is set to 1.0f it will be entirely of weatherType2. If it's set somewhere in between, there will be a mixture of weather behaviors. To test, try this in the RPH console, and change the float to different values between 0 and 1:
     * execute "NativeFunction.Natives.x578C752848ECFA0C(Game.GetHashKey(""RAIN""), Game.GetHashKey(""SMOG""), 0.50f);
     * ```
     *
     * `SET_WEATHER_TYPE_TRANSITION` (0x578C752848ECFA0C)
     */
    static setWeatherTypeTransition(weatherType1: number | string, weatherType2: number | string, percentWeather2: number): void;
    /**
     * Sets the the raw wind speed value. The wind speed will stay persistent until it is reset (see examples).
     * @param speed The wind speed (clamped to between 0.0 and 1.0)
     *
     * `SET_WIND` (0xAC3A74E8384A9919)
     */
    static setWind(speed: number): void;
    /**
     * Sets the wind direction. The wind direction will stay persistent until it is reset (see examples).
     * @param direction the [wind direction](https://en.wikipedia.org/wiki/Wind_direction) in radians
     *
     * `SET_WIND_DIRECTION` (0xEB0F4468467B4528)
     */
    static setWindDirection(direction: number): void;
    /**
     * Shoots a bullet from the first vector to the second vector. The weapon used as weaponHash should already be loaded via REQUEST_WEAPON_ASSET, otherwise the bullet may fail to materialise.
     * @param coords1 The coordinate to start the shot at.
     * @param coords2 The coordinate the shot should end up at.
     * @param damage The amount of damage the bullet carries.
     * @param pureAccuracy Whether the bullet should have pinpoint accuracy.
     * @param weaponHash Hash of the weapon the bullet is used as ammunition for.
     * @param ownerPed Owner of the bullet, e.g. if the bullet kills someone the kill feed shows 'X was shot by ownerPed.'
     * @param isAudible Whether the bullet should be audible. Optional, defaults to true
     * @param isInvisible Whether the bullet should be invisible. Optional, defaults to false
     * @param speed Speed the bullet should fly at. Optional
     *
     * `SHOOT_SINGLE_BULLET_BETWEEN_COORDS` (0x867654CBC7606F2C)
     */
    static shootSingleBulletBetweenCoords(coords1: Vec3Like, coords2: Vec3Like, damage: number, pureAccuracy: boolean, weaponHash: number | string, ownerPed: Ped | number, isAudible: boolean, isInvisible: boolean, speed: number): void;
    /**
     * ```
     * entity - entity to ignore
     * ```
     *
     * ```
     * NativeDB Added Parameter 15: Any p14
     * ```
     *
     * `SHOOT_SINGLE_BULLET_BETWEEN_COORDS_IGNORE_ENTITY` (0xE3A7742E0B7A2F8B)
     */
    static shootSingleBulletBetweenCoordsIgnoreEntity(coords1: Vec3Like, coords2: Vec3Like, damage: number, p7: boolean, weaponHash: number | string, ownerPed: Ped | number, isAudible: boolean, isInvisible: boolean, speed: number, entity: Entity | number): void;
    /**
     * ```
     * NativeDB Added Parameter 19: Any p18
     * NativeDB Added Parameter 20: Any p19
     * NativeDB Added Parameter 21: Any p20
     * ```
     *
     * `SHOOT_SINGLE_BULLET_BETWEEN_COORDS_IGNORE_ENTITY_NEW` (0xBFE5756E7407064A)
     */
    static shootSingleBulletBetweenCoordsIgnoreEntityNew(coords1: Vec3Like, coords2: Vec3Like, damage: number, p7: boolean, weaponHash: number | string, ownerPed: Ped | number, isAudible: boolean, isInvisible: boolean, speed: number, entity: Entity | number, p14: boolean, p15: boolean, p16: boolean, p17: boolean): void;
    /**
     * Returns true if the game is using the metric measurement system (profile setting 227), false if imperial is used.
     *
     * `SHOULD_USE_METRIC_MEASUREMENTS` (0xD3D15555431AB793)
     */
    static shouldUseMetricMeasurements(): boolean;
    /**
     * This native always come right before SET_ENTITY_QUATERNION where its final 4 parameters are SLERP_NEAR_QUATERNION p9 to p12
     * @param t acceleration differenzial (am_rollercoaster.c func\_134)
     * @param coords rotation parameter (maybe axys)
     * @param w rotation parameter (maybe X axys)
     * @param coords1 rotation parameter (maybe axys)
     * @param w1 rotation parameter (maybe Y axys)
     *
     * `SLERP_NEAR_QUATERNION` (0xF2F6A2FA49278625)
     */
    static slerpNearQuaternion(t: number, coords: Vec3Like, w: number, coords1: Vec3Like, w1: number): [outX: number, outY: number, outZ: number, outW: number];
    /**
     * `GET_SNOW_LEVEL` (0xC5868A966E5BE3AE)
     */
    static get snowLevel(): number;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `SET_SNOW_LEVEL` (0x7F06937B0CDCBC1A)
     */
    static set snowLevel(level: number);
    /**
     * ```
     * Begins with START_*. Next character in the name is either D or E.
     * ```
     *
     * `START_BENCHMARK_RECORDING` (0x92790862E36C2ADA)
     */
    static startBenchmarkRecording(): void;
    /**
     * `START_SAVE_ARRAY_WITH_SIZE` (0x60FE567DF1B1AF9D)
     */
    static startSaveArrayWithSize(size: number, arrayName: string): number;
    /**
     * `START_SAVE_DATA` (0xA9575F812C6A7997)
     */
    static startSaveData(p1: number, p2: boolean): number;
    /**
     * `START_SAVE_STRUCT_WITH_SIZE` (0xBF737600CDDBEADD)
     */
    static startSaveStructWithSize(size: number, structName: string): number;
    /**
     * `GET_STATUS_OF_MISSION_REPEAT_SAVE` (0x2B5E102E4A42F2BF)
     */
    static get statusOfMissionRepeatSave(): number;
    /**
     * ```
     * Begins with STOP_*. Next character in the name is either D or E.
     * ```
     *
     * `STOP_BENCHMARK_RECORDING` (0xC7DB36C24634F52B)
     */
    static stopBenchmarkRecording(): void;
    /**
     * `STOP_SAVE_ARRAY` (0x04456F95153C6BE4)
     */
    static stopSaveArray(): void;
    /**
     * `STOP_SAVE_DATA` (0x74E20C9145FB66FD)
     */
    static stopSaveData(): void;
    /**
     * `STOP_SAVE_STRUCT` (0xEB1774DF12BB9F12)
     */
    static stopSaveStruct(): void;
    /**
     * ```
     * Returns false if it's a null or empty string or if the string is too long. outInteger will be set to -999 in that case.
     * If all checks have passed successfully, the return value will be set to whatever strtol(string, 0i64, 10); returns.
     * ```
     *
     * `STRING_TO_INT` (0x5A5F40FE637EB584)
     */
    static stringToInt(string_: string, outInteger: number): [result: boolean, outInteger: number];
    /**
     * Suppresses or enables a specific type of random event for the current frame.
     *
     * ```cpp
     * enum eEventType {
     *     RC_PED_STEAL_VEHICLE = 0,
     *     RC_PED_JAY_WALK_LIGHT = 1,
     *     RC_COP_PURSUE = 2,
     *     RC_COP_PURSUE_VEHICLE_FLEE_SPAWNED = 3,
     *     RC_COP_VEHICLE_DRIVING_FAST = 4,
     *     RC_COP_VEHICLE_DRIVING_SLOW = 5,
     *     RC_DRIVER_RECKLESS = 6,
     *     RC_DRIVER_PRO = 7,
     *     RC_PED_PURSUE_WHEN_HIT_BY_CAR = 8
     * }
     * ```
     * @param eventType The type of the event to be suppressed or enabled. Use the `eEventType` enum for specific event types.
     * @param enable Set to `false` to suppress the event for this frame; set to `true` to enable it.
     *
     * `SUPRESS_RANDOM_EVENT_THIS_FRAME` (0x1EAE0A6E978894A2)
     */
    static supressRandomEventThisFrame(eventType: EventType | (number & {}), enable: boolean): void;
    /**
     * `TAN` (0x632106CC96E82E91)
     */
    static tan(p0: number): number;
    /**
     * For a full list, see [here](https://gist.github.com/4mmonium/f76f3ecef649ed275b260b433ea84494).
     *
     * `TERMINATE_ALL_SCRIPTS_WITH_THIS_NAME` (0x9DC711BC69C548DF)
     */
    static terminateAllScriptsWithThisName(scriptName: string): void;
    /**
     * Enable/disable optional stunt camera.
     *
     * ```
     * NativeDB Introduced: v757
     * ```
     * @param toggle Set to `true` to enable the optional stunt jump camera angles, or `false` to disable them and use the default camera view.
     *
     * `TOGGLE_SHOW_OPTIONAL_STUNT_JUMP_CAMERA` (0xFB80AB299D2EE1BD)
     */
    static toggleShowOptionalStuntJumpCamera(toggle: boolean): void;
    /**
     * `GET_TOTAL_SUCCESSFUL_STUNT_JUMPS` (0x6856EC3D35C81EA4)
     */
    static get totalSuccessfulStuntJumps(): number;
    /**
     * Returns whether the In-Game Pause Menu Launched the Benchmark Tests.
     *
     * `UI_STARTED_END_USER_BENCHMARK` (0xEA2F2061875EED90)
     */
    static uiStartedEndUserBenchmark(): boolean;
    /**
     * ```
     * Called 4 times in the b617d scripts:
     * MISC::_A74802FB8D0B7814("CONTRAILS", 0);
     * ```
     *
     * `UNLOAD_CLOUD_HAT` (0xA74802FB8D0B7814)
     */
    static unloadCloudHat(name: string, p1: number): void;
    /**
     * Returns the current state of the text input box.
     *
     * ```cpp
     * enum eOSKStatus
     * {
     *   OSK_INVALID = -1,
     *   OSK_PENDING = 0,
     *   OSK_SUCCESS = 1,
     *   OSK_CANCELLED = 2,
     *   OSK_FAILED = 3
     * };
     * ```
     *
     * `UPDATE_ONSCREEN_KEYBOARD` (0x0CF2B696BBF945AE)
     */
    static updateOnscreenKeyboard(): OSKStatus | (number & {});
    /**
     * `USING_MISSION_CREATOR` (0xF14878FC50BEC6EE)
     */
    static usingMissionCreator(toggle: boolean): void;
    /**
     * `WATER_OVERRIDE_FADE_IN` (0xA8434F1DFF41D6E7)
     */
    static waterOverrideFadeIn(p0: number): void;
    /**
     * `WATER_OVERRIDE_FADE_OUT` (0xC3C221ADDDE31A11)
     */
    static waterOverrideFadeOut(p0: number): void;
    /**
     * `WATER_OVERRIDE_SET_OCEANNOISEMINAMPLITUDE` (0x31727907B2C43C55)
     */
    static waterOverrideSetOceannoiseminamplitude(minAmplitude: number): void;
    /**
     * `WATER_OVERRIDE_SET_OCEANWAVEAMPLITUDE` (0x405591EC8FD9096D)
     */
    static waterOverrideSetOceanwaveamplitude(amplitude: number): void;
    /**
     * `WATER_OVERRIDE_SET_OCEANWAVEMAXAMPLITUDE` (0xB3E6360DDE733E82)
     */
    static waterOverrideSetOceanwavemaxamplitude(maxAmplitude: number): void;
    /**
     * `WATER_OVERRIDE_SET_OCEANWAVEMINAMPLITUDE` (0xF751B16FB32ABC1D)
     */
    static waterOverrideSetOceanwaveminamplitude(minAmplitude: number): void;
    /**
     * `WATER_OVERRIDE_SET_RIPPLEBUMPINESS` (0x7C9C0B1EEB1F9072)
     */
    static waterOverrideSetRipplebumpiness(bumpiness: number): void;
    /**
     * `WATER_OVERRIDE_SET_RIPPLEDISTURB` (0xB9854DFDE0D833D6)
     */
    static waterOverrideSetRippledisturb(disturb: number): void;
    /**
     * `WATER_OVERRIDE_SET_RIPPLEMAXBUMPINESS` (0x9F5E6BB6B34540DA)
     */
    static waterOverrideSetRipplemaxbumpiness(maxBumpiness: number): void;
    /**
     * `WATER_OVERRIDE_SET_RIPPLEMINBUMPINESS` (0x6216B116083A7CB4)
     */
    static waterOverrideSetRippleminbumpiness(minBumpiness: number): void;
    /**
     * `WATER_OVERRIDE_SET_SHOREWAVEAMPLITUDE` (0xB8F87EAD7533B176)
     */
    static waterOverrideSetShorewaveamplitude(amplitude: number): void;
    /**
     * `WATER_OVERRIDE_SET_SHOREWAVEMAXAMPLITUDE` (0xA7A1127490312C36)
     */
    static waterOverrideSetShorewavemaxamplitude(maxAmplitude: number): void;
    /**
     * `WATER_OVERRIDE_SET_SHOREWAVEMINAMPLITUDE` (0xC3EAD29AB273ECE8)
     */
    static waterOverrideSetShorewaveminamplitude(minAmplitude: number): void;
    /**
     * ```
     * This seems to edit the water wave, intensity around your current location.
     * 0.0f = Normal
     * 1.0f = So Calm and Smooth, a boat will stay still.
     * 3.0f = Really Intense.
     * ```
     *
     * `WATER_OVERRIDE_SET_STRENGTH` (0xC54A08C85AE4D410)
     */
    static waterOverrideSetStrength(strength: number): void;
    /**
     * Used for hunting in singleplayer and for golfing in both sp and online. The [`GET_HEADING_FROM_VECTOR_2D`](#\_0x2FFB6B224F4B2926) native can be used to get the wind heading from the direction.
     *
     * `GET_WIND_DIRECTION` (0x1F400FEF721170DA)
     */
    static get windDirection(): Vector3;
    /**
     * `GET_WIND_SPEED` (0xA8CF1CC0AFCD3F12)
     */
    static get windSpeed(): number;
    /**
     * Using this native will clamp the wind speed value to a range of 0.0 - 12.0. The wind speed will stay persistent until it is reset (see examples).
     * @param speed wind speed in meters per second
     *
     * `SET_WIND_SPEED` (0xEE09ECEDBABE47FC)
     */
    static set windSpeed(speed: number);
    /**
     * Shows the onscreen keyboard. Resolves with the text, or undefined when the player cancels. Only one keyboard can be open
     * at a time on the client, whatever the resource: a second call rejects.
     */
    static keyboardAsync(options?: KeyboardOptions): Promise<string | undefined>;
    /**
     * Height of the ground under `position` once its collision is loaded (GET_GROUND_Z_FOR_3D_COORD). Looks below `position` z first,
     * then from the sky, so a waypoint without a real height works. The area must be streamed in: far from the player, move the
     * player there first (`entity.teleportAsync(pos, { ground: true })` does both).
     */
    static getGroundZAsync(position: Vec3Like, timeoutMs?: number): Promise<number>;
}
