import type { VehicleDrivetrainType } from "../../shared/enums/VehicleDrivetrainType.js";
import { Model as SharedModel, type ModelLike } from "../../shared/model.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
export declare class Model extends SharedModel {
    static of(m: ModelLike): Model;
    static is(v: unknown): v is Model;
    toString(): string;
    /**
     * `ADD_MODEL_TO_CREATOR_BUDGET` (0x0BC3144DEB678666)
     */
    addToCreatorBudget(): boolean;
    /**
     * Retrieves the agility for a specific boat model, including any vehicle mods. Unlike other vehicles where Rockstar Games typically assess performance based on traction, boats use agility as a measure. This static value is distinct from the traction metrics used for other vehicle types.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `GET_BOAT_VEHICLE_MODEL_AGILITY` (0x5AA3F878A178C4FC)
     */
    get boatVehicleAgility(): number;
    /**
     * Returns the display name/text label (`gameName` in `vehicles.meta`) for the specified vehicle model.
     *
     * `GET_DISPLAY_NAME_FROM_VEHICLE_MODEL` (0xB215AAC32D25D019)
     */
    get displayName(): string;
    /**
     * Hardcoded not to work in multiplayer environments.
     * Native name between `SET_LOCAL_PLAYER_VISIBLE_LOCALLY` & `SET_MAX_WANTED_LEVEL`.
     *
     * ```
     * OBJECT::_9B12F9A24FABEDB0(${prop_gate_prison_01}, 1845.0, 2605.0, 45.0, 0, 0.0, 50.0, 0);  //door unlocked
     * OBJECT::_9B12F9A24FABEDB0(${prop_gate_prison_01}, 1845.0, 2605.0, 45.0, 1, 0.0, 50.0, 0);  //door locked
     * ```
     * @param locked tells the game whether or not the door is locked
     * @param rotMult multiplier that specifies how fast the door/gate will rotate in degrees per second.
     *
     * `DOOR_CONTROL` (0x9B12F9A24FABEDB0)
     */
    doorControl(coords: Vec3Like, locked: boolean, rotMult: Vec3Like): this;
    /**
     * ```
     * Gets the dimensions of a model.
     * Calculate (maximum - minimum) to get the size, in which case, Y will be how long the model is.
     * Example from the scripts: MISC::GET_MODEL_DIMENSIONS(ENTITY::GET_ENTITY_MODEL(PLAYER::PLAYER_PED_ID()), &v_1A, &v_17);
     * ```
     *
     * `GET_MODEL_DIMENSIONS` (0x03E8D3D5F549087A)
     */
    getDimensions(): [minimum: Vector3, maximum: Vector3];
    /**
     * ```
     * dlcVehicleIndex is 0 to GET_NUM_DLC_VEHICLS()
     * ```
     *
     * `GET_DLC_VEHICLE_MODEL` (0xECC01B7C5763333C)
     */
    static getDlcVehicle(dlcVehicleIndex: number): Model;
    /**
     * `GET_WEAPON_COMPONENT_TYPE_MODEL` (0x0DB57B41EC1DB083)
     */
    static getWeaponComponentType(componentHash: number | string): Model;
    /**
     * ```
     * Returns the model of any weapon.
     * Can also take an ammo hash?
     * sub_6663a(&l_115B, WEAPON::GET_WEAPONTYPE_MODEL(${ammo_rpg}));
     * ```
     *
     * `GET_WEAPONTYPE_MODEL` (0xF46CDC33180FDA94)
     */
    static getWeapontype(weaponHash: number | string): Model;
    /**
     * `HAS_COLLISION_FOR_MODEL_LOADED` (0x22CCA434E368F03A)
     */
    get hasCollisionForLoaded(): boolean;
    /**
     * `IS_MODEL_A_PED` (0x75816577FEA6DAD5)
     */
    get isAPed(): boolean;
    /**
     * ```
     * Returns whether the specified model represents a vehicle.
     * ```
     *
     * `IS_MODEL_A_VEHICLE` (0x19AAC8F07BFEC53E)
     */
    get isAVehicle(): boolean;
    /**
     * ```
     * Check if model is in cdimage(rpf)
     * ```
     *
     * `IS_MODEL_IN_CDIMAGE` (0x35B9E0803292B641)
     */
    get isInCdimage(): boolean;
    /**
     * Returns whether the specified model (archetype) is currently loaded.
     *
     * Note that this will return 'true' even if the model has been requested and loaded by something other than the current script, if you're intending to actually use the model in a later frame, you should call REQUEST_MODEL anyway.
     *
     * `HAS_MODEL_LOADED` (0x98A4EB5D89A0C952)
     */
    get isLoaded(): boolean;
    /**
     * `IS_NAMED_RENDERTARGET_LINKED` (0x113750538FA31298)
     */
    get isNamedRendertargetLinked(): boolean;
    /**
     * `IS_THIS_MODEL_A_BICYCLE` (0xBF94DD42F63BDED2)
     */
    get isThisABicycle(): boolean;
    /**
     * `IS_THIS_MODEL_A_BIKE` (0xB50C0B0CEDC6CE84)
     */
    get isThisABike(): boolean;
    /**
     * `IS_THIS_MODEL_A_BOAT` (0x45A9187928F4B9E3)
     */
    get isThisABoat(): boolean;
    /**
     * ```
     * To check if the model is an amphibious car, see gtaforums.com/topic/717612-v-scriptnative-documentation-and-research/page-33#entry1069317363 (for build 944 and above only!)
     * ```
     *
     * `IS_THIS_MODEL_A_CAR` (0x7F6DB52EEFC96DF8)
     */
    get isThisACar(): boolean;
    /**
     * `IS_THIS_MODEL_A_HELI` (0xDCE4334788AF94EA)
     */
    get isThisAHeli(): boolean;
    /**
     * ```
     * Checks if model is a boat, then checks for FLAG_IS_JETSKI.
     * ```
     *
     * `IS_THIS_MODEL_A_JETSKI` (0x9537097412CF75FE)
     */
    get isThisAJetski(): boolean;
    /**
     * `IS_THIS_MODEL_AN_AMPHIBIOUS_CAR` (0x633F6F44A537EBB6)
     */
    get isThisAnAmphibiousCar(): boolean;
    /**
     * `IS_THIS_MODEL_AN_AMPHIBIOUS_QUADBIKE` (0xA1A9FC1C76A6730D)
     */
    get isThisAnAmphibiousQuadbike(): boolean;
    /**
     * `IS_THIS_MODEL_A_PLANE` (0xA0948AB42D7BA0DE)
     */
    get isThisAPlane(): boolean;
    /**
     * `IS_THIS_MODEL_A_QUADBIKE` (0x39DAC362EE65FA28)
     */
    get isThisAQuadbike(): boolean;
    /**
     * `IS_THIS_MODEL_A_TRAIN` (0xAB935175B22E822B)
     */
    get isThisATrain(): boolean;
    /**
     * ```
     * Returns whether the specified model exists in the game.
     * ```
     *
     * `IS_MODEL_VALID` (0xC0296A2EDF545E92)
     */
    get isValid(): boolean;
    /**
     * Checks if the vehicle is electric.
     *
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * `GET_IS_VEHICLE_ELECTRIC` (0x1FCB07FE230B6639)
     */
    get isVehicleElectric(): boolean;
    /**
     * `LINK_NAMED_RENDERTARGET` (0xF6C09E276AEB3F2D)
     */
    linkNamedRendertarget(): this;
    /**
     * Retrieves the manufacturer's name for a specified vehicle.
     *
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `GET_MAKE_NAME_FROM_VEHICLE_MODEL` (0xF7AF4F159FF99F97)
     */
    get makeNameFromVehicle(): string;
    /**
     * Gets a ped model's health config.
     *
     * `GET_PED_MODEL_HEALTH_CONFIG` (0xF71542F7)
     */
    get pedHealthConfig(): number;
    /**
     * Gets a ped model's personality type.
     *
     * `GET_PED_MODEL_PERSONALITY` (0xFE08CAD6)
     */
    get pedPersonality(): number;
    /**
     * Overrides a ped model personality type.
     * @param personalityHash Personality hash.
     *
     * `SET_PED_MODEL_PERSONALITY` (0x46F6B38B)
     */
    set pedPersonality(personalityHash: number | string);
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `PLAYSTATS_PEGASAIRCRAFT` (0x9572BD4DD6B72122)
     */
    playstatsPegasaircraft(): this;
    /**
     * Request that we preload the required audio bank for a given vehicle model.
     *
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `PRELOAD_VEHICLE_AUDIO_BANK` (0xCA4CEA6AE0000A7E)
     */
    preloadVehicleAudioBank(): this;
    /**
     * `REMOVE_MODEL_FROM_CREATOR_BUDGET` (0xF086AD9354FAC3A3)
     */
    removeFromCreatorBudget(): this;
    /**
     * Request a model (archetype) to be loaded for use by the current script. Use SET_MODEL_AS_NO_LONGER_NEEDED when done using the model in script.
     *
     * `REQUEST_MODEL` (0x963D27A58DF860AC)
     */
    request(): this;
    /**
     * `REQUEST_COLLISION_FOR_MODEL` (0x923CB32A3B874FCB)
     */
    requestCollision(): this;
    /**
     * `REQUEST_MENU_PED_MODEL` (0xA0261AEF7ACFC51E)
     */
    requestMenuPed(): this;
    /**
     * Restores an overridden ped model personality type to the default value.
     *
     * `RESET_PED_MODEL_PERSONALITY` (0x79A12861)
     */
    resetPedPersonality(): this;
    /**
     * Releases the script ownership assigned by REQUEST_MODEL. This command should be used when done using a specific model hash in script.
     *
     * `SET_MODEL_AS_NO_LONGER_NEEDED` (0xE532F5D78798DAAB)
     */
    setAsNoLongerNeeded(): this;
    /**
     * `SET_GAMEPLAY_CAM_VEHICLE_CAMERA_NAME` (0x11FA5D3479C7DD47)
     */
    setGameplayCamVehicleCameraName(): this;
    /**
     * **This native is deprecated and does nothing!**
     *
     * `SET_MODEL_HEADLIGHT_CONFIGURATION` (0x7F6B8D75)
     *
     * @deprecated
     */
    setHeadlightConfiguration(ratePerSecond: number, headlightRotation: number, invertRotation: boolean): this;
    /**
     * ```
     * Maximum amount of pickup models that can be disallowed is 30.
     * SET_LOCAL_PLAYER_*
     * ```
     *
     * `SET_LOCAL_PLAYER_CAN_USE_PICKUPS_WITH_THIS_MODEL` (0x88EAEC617CD26926)
     */
    setLocalPlayerCanUsePickupsWithThis(toggle: boolean): this;
    /**
     * `SET_MAX_NUM_PORTABLE_PICKUPS_CARRIED_BY_PLAYER` (0x0BF3B3BD47D79C08)
     */
    setMaxNumPortablePickupsCarriedByPlayer(p1: number): this;
    /**
     * Sets a ped model's health config.
     * Takes effect only after setting player model with `SET_PLAYER_MODEL`.
     * @param configName Name of health config.
     *
     * `SET_PED_MODEL_HEALTH_CONFIG` (0xAF12A05D)
     */
    setPedHealthConfig(configName: string): this;
    /**
     * `SET_PED_MODEL_IS_SUPPRESSED` (0xE163A4BCE4DE6F11)
     */
    setPedIsSuppressed(toggle: boolean): this;
    /**
     * ```
     * seems to make the vehicle stop spawning naturally in traffic. Here's an essential example:
     * VEHICLE::SET_VEHICLE_MODEL_IS_SUPPRESSED(GAMEPLAY::GET_HASH_KEY("taco"), true);
     * ```
     *
     * `SET_VEHICLE_MODEL_IS_SUPPRESSED` (0x0FC2D89AC25A5814)
     */
    setVehicleIsSuppressed(suppressed: boolean): this;
    /**
     * Returns the acceleration of the specified model.
     *
     * `GET_VEHICLE_MODEL_ACCELERATION` (0x8C044C5C84505B6A)
     */
    get vehicleAcceleration(): number;
    /**
     * ```
     * For a full enum, see here : pastebin.com/i2GGAjY0
     * char buffer[128];
     * std::sprintf(buffer, "VEH_CLASS_%i", VEHICLE::GET_VEHICLE_CLASS_FROM_NAME (hash));
     * const char* className = HUD::_GET_LABEL_TEXT(buffer);
     * ```
     *
     * `GET_VEHICLE_CLASS_FROM_NAME` (0xDEDF1C8BD47C2200)
     */
    get vehicleClassFromName(): number;
    /**
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * **Note**: When using this native, the hash of the vehicle needs to be loaded into the client's memory. This can be done by requesting the model with [`REQUEST_MODEL`](#\_0x963D27A58DF860AC) or by simply having the vehicle spawned.
     *
     * ```cpp
     *
     * enum eVehicleDrivetrainType
     * {
     *     INVALID = 0,
     *     FWD = 1,
     *     RWD = 2,
     *     AWD = 3
     * };
     * ```
     *
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * `GET_VEHICLE_DRIVETRAIN_TYPE` (0x1423725069EE1D14)
     */
    get vehicleDrivetrainType(): VehicleDrivetrainType | (number & {});
    /**
     * ```
     * GET_VEHICLE_MODEL_*
     * 9.8 * thrust if air vehicle, else 0.38 + drive force?
     * ```
     *
     * `GET_VEHICLE_MODEL_ESTIMATED_AGILITY` (0x53409B5163D5B846)
     */
    get vehicleEstimatedAgility(): number;
    /**
     * ```
     * Returns max speed (without mods) of the specified vehicle model in m/s.
     * ```
     *
     * `GET_VEHICLE_MODEL_ESTIMATED_MAX_SPEED` (0xF417C2502FFFED43)
     */
    get vehicleEstimatedMaxSpeed(): number;
    /**
     * ```
     * Returns max braking of the specified vehicle model.
     * ```
     *
     * `GET_VEHICLE_MODEL_MAX_BRAKING` (0xDC53FD41B4ED944C)
     */
    get vehicleMaxBraking(): number;
    /**
     * `GET_VEHICLE_MODEL_MAX_BRAKING_MAX_MODS` (0xBFBA3BA79CFF7EBF)
     */
    get vehicleMaxBrakingMaxMods(): number;
    /**
     * ```
     * GET_VEHICLE_MODEL_*
     * Function pertains only to aviation vehicles.
     * ```
     *
     * `GET_VEHICLE_MODEL_MAX_KNOTS` (0xC6AD107DDC9054CC)
     */
    get vehicleMaxKnots(): number;
    /**
     * ```
     * Returns max traction of the specified vehicle model.
     * ```
     *
     * `GET_VEHICLE_MODEL_MAX_TRACTION` (0x539DE94D44FDFD0D)
     */
    get vehicleMaxTraction(): number;
    /**
     * ```
     * Returns max number of passengers (including the driver) for the specified vehicle model.
     * ```
     *
     * `GET_VEHICLE_MODEL_NUMBER_OF_SEATS` (0x2AD93716F184EDA4)
     */
    get vehicleNumberOfSeats(): number;
    /**
     * ```
     * Returns `nMonetaryValue` from handling.meta for specific model, which is the vehicle's monetary value.
     * ```
     *
     * `GET_VEHICLE_MODEL_VALUE` (0x5873C14A52D74236)
     */
    get vehicleValue(): number;
    /**
     * REQUEST_COLLISION_FOR_MODEL + HAS_COLLISION_FOR_MODEL_LOADED
     *
     * `REQUEST_COLLISION_FOR_MODEL` (0x923CB32A3B874FCB)
     */
    static loadCollisionAsync(model: ModelLike, timeoutMs?: number): Promise<number>;
    /** Loads the model (REQUEST_MODEL / HAS_MODEL_LOADED); rejects at once for a model missing from the game files. */
    loadAsync(timeoutMs?: number): Promise<this>;
}
