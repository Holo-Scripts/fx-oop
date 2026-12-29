import type { ExplosionTag } from "../../shared/enums/ExplosionTag.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
export declare class Fire {
    private constructor();
    /**
     * ```
     * NativeDB Added Parameter 9: BOOL noDamage
     * ```
     *
     * ```
     * BOOL isAudible = If explosion makes a sound.
     * BOOL isInvisible = If the explosion is invisible or not.
     * BOOL noDamage = false: damage || nodamage = true: no damage
     * ```
     *
     * ```cpp
     * enum eExplosionTag
     * {
     * 	DONTCARE = -1,
     * 	GRENADE = 0,
     * 	GRENADELAUNCHER = 1,
     * 	STICKYBOMB = 2,
     * 	MOLOTOV = 3,
     * 	ROCKET = 4,
     * 	TANKSHELL = 5,
     * 	HI_OCTANE = 6,
     * 	CAR = 7,
     * 	PLANE = 8,
     * 	PETROL_PUMP = 9,
     * 	BIKE = 10,
     * 	DIR_STEAM = 11,
     * 	DIR_FLAME = 12,
     * 	DIR_WATER_HYDRANT = 13,
     * 	DIR_GAS_CANISTER = 14,
     * 	BOAT = 15,
     * 	SHIP_DESTROY = 16,
     * 	TRUCK = 17,
     * 	BULLET = 18,
     * 	SMOKE_GRENADE_LAUNCHER = 19,
     * 	SMOKE_GRENADE = 20,
     * 	BZGAS = 21,
     * 	FLARE = 22,
     * 	GAS_CANISTER = 23,
     * 	EXTINGUISHER = 24,
     * 	PROGRAMMABLEAR = 25,
     * [...]
     *
     * `ADD_EXPLOSION` (0xE3AD2BDBAEE269AC)
     */
    static addExplosion(coords: Vec3Like, explosionType: ExplosionTag | (number & {}), damageScale: number, isAudible: boolean, isInvisible: boolean, cameraShake: number): void;
    /**
     * @param explosionType See [`ADD_EXPLOSION`](#\_0xE3AD2BDBAEE269AC).
     * @param isAudible If explosion makes a sound.
     * @param isInvisible If the explosion is invisible or not.
     *
     * `ADD_EXPLOSION_WITH_USER_VFX` (0x36DD3FE58B5E5212)
     */
    static addExplosionWithUserVfx(coords: Vec3Like, explosionType: number, explosionFx: number | string, damageScale: number, isAudible: boolean, isInvisible: boolean, cameraShake: number): void;
    /**
     * ```
     * Returns TRUE if it found something. FALSE if not.
     * ```
     *
     * `GET_CLOSEST_FIRE_POS` (0x352A9F6BCF90081F)
     */
    static getClosestFirePos(coords: Vec3Like): [result: boolean, outPosition: Vector3];
    /**
     * `GET_NUMBER_OF_FIRES_IN_RANGE` (0x50CAD495A460B305)
     */
    static getNumberOfFiresInRange(coords: Vec3Like, radius: number): number;
    /**
     * @param explosionType See [`ADD_EXPLOSION`](#\_0xE3AD2BDBAEE269AC).
     *
     * `IS_EXPLOSION_ACTIVE_IN_AREA` (0x6070104B699B2EF4)
     */
    static isExplosionActiveInArea(explosionType: number, coords1: Vec3Like, coords2: Vec3Like): boolean;
    /**
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     * @param explosionType explosion enum, -1 for any explosion type. See [ADD_EXPLOSION](#\_0xE3AD2BDBAEE269AC).
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `IS_EXPLOSION_IN_ANGLED_AREA` (0xA079A6C51525DC4B)
     */
    static isExplosionInAngledArea(explosionType: number, coords1: Vec3Like, coords2: Vec3Like, width: number): boolean;
    /**
     * @param explosionType See [`ADD_EXPLOSION`](#\_0xE3AD2BDBAEE269AC).
     *
     * `IS_EXPLOSION_IN_AREA` (0x2E2EBA0EE7CED0E0)
     */
    static isExplosionInArea(explosionType: number, coords1: Vec3Like, coords2: Vec3Like): boolean;
    /**
     * @param explosionType See [`ADD_EXPLOSION`](#\_0xE3AD2BDBAEE269AC).
     *
     * `IS_EXPLOSION_IN_SPHERE` (0xAB0F816885B0E483)
     */
    static isExplosionInSphere(explosionType: number, coords: Vec3Like, radius: number): boolean;
    /**
     * `REMOVE_SCRIPT_FIRE` (0x7FF548385680673F)
     */
    static removeScriptFire(fireHandle: number): void;
    /**
     * SET_FIRE_\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `SET_FIRE_SPREAD_RATE` (0x8F390AC4155099BA)
     */
    static setFireSpreadRate(p0: number): void;
    /**
     * ```
     * Starts a fire:
     * xyz: Location of fire
     * maxChildren: The max amount of times a fire can spread to other objects. Must be 25 or less, or the function will do nothing.
     * isGasFire: Whether or not the fire is powered by gasoline.
     * ```
     *
     * `START_SCRIPT_FIRE` (0x6B83617E04503888)
     */
    static startScriptFire(coords: Vec3Like, maxChildren: number, isGasFire: boolean): number;
    /**
     * `STOP_FIRE_IN_RANGE` (0x056A8A219B8E829F)
     */
    static stopFireInRange(coords: Vec3Like, radius: number): void;
}
