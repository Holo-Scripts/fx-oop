import type { Vec3Like } from "../../shared/vector3.js";
export declare class Weapon {
    private constructor();
    /**
     * ```
     * this returns if you can use the weapon while using a parachute
     * ```
     *
     * `CAN_USE_WEAPON_ON_PARACHUTE` (0xBC7BE5ABC0879F74)
     */
    static canUseWeaponOnParachute(weaponHash: number | string): boolean;
    /**
     * `CREATE_AIR_DEFENSE_AREA` (0x9DA58CDBF6BDBC08)
     */
    static createAirDefenseArea(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number, weaponHash: number | string): number;
    /**
     * Both coordinates are from objects in the decompiled scripts.
     *
     * Native related to [\_0xECDC202B25E5CF48](#\_0xECDC202B25E5CF48) p1 value. The only weapon hash used in the decompiled scripts is weapon_air_defence_gun. These two natives are used by the yacht script, decompiled scripts suggest it and the weapon hash used (valkyrie's rockets) are also used by yachts.
     * @param coords coordinate
     * @param radius Unknown float 150.0 is used in freemode script.
     * @param p4 X coordinate
     * @param p5 Y coordinate
     * @param p6 Z coordinate
     * @param weaponHash weapon_air_defence_gun and 0 are used in the decompiled scripts.
     *
     * `CREATE_AIR_DEFENSE_SPHERE` (0x91EF34584710BE99)
     */
    static createAirDefenseSphere(coords: Vec3Like, radius: number, p4: number, p5: number, p6: number, weaponHash: number | string): number;
    /**
     * `DOES_AIR_DEFENSE_ZONE_EXIST` (0xCD79A550999D7D4F)
     */
    static doesAirDefenseZoneExist(zoneId: number): boolean;
    /**
     * `DOES_WEAPON_TAKE_WEAPON_COMPONENT` (0x5CEE3DF569CECAB0)
     */
    static doesWeaponTakeWeaponComponent(weaponHash: number | string, componentHash: number | string): boolean;
    /**
     * ```
     * Enables laser sight on any weapon.
     * It doesn't work. Neither on tick nor OnKeyDown
     * ```
     *
     * `ENABLE_LASER_SIGHT_RENDERING` (0xC8B46D7727D864AA)
     */
    static enableLaserSightRendering(toggle: boolean): void;
    /**
     * `FIRE_AIR_DEFENSE_WEAPON` (0x44F1012B69313374)
     */
    static fireAirDefenseWeapon(zoneId: number, coords: Vec3Like): void;
    /**
     * ```
     * // Returns the size of the default weapon component clip.
     * Use it like this:
     * char cClipSize[32];
     * Hash cur;
     * if (WEAPON::GET_CURRENT_PED_WEAPON(playerPed, &cur, 1))
     * {
     *     if (WEAPON::IS_WEAPON_VALID(cur))
     *     {
     *         int iClipSize = WEAPON::GET_WEAPON_CLIP_SIZE(cur);
     *         sprintf_s(cClipSize, "ClipSize: %.d", iClipSize);
     *         vDrawString(cClipSize, 0.5f, 0.5f);
     *     }
     * }
     * ```
     *
     * `GET_WEAPON_CLIP_SIZE` (0x583BE370B1EC6EB4)
     */
    static getWeaponClipSize(weaponHash: number | string): number;
    /**
     * `GET_WEAPON_COMPONENT_HUD_STATS` (0xB3CAF387AE12E9F8)
     */
    static getWeaponComponentHudStats(componentHash: number | string, outData: number): [result: boolean, outData: number];
    /**
     * `GET_WEAPON_COMPONENT_VARIANT_EXTRA_COMPONENT_COUNT` (0x6558AC7C17BFEF58)
     */
    static getWeaponComponentVariantExtraComponentCount(componentHash: number | string): number;
    /**
     * `GET_WEAPON_COMPONENT_VARIANT_EXTRA_COMPONENT_MODEL` (0x4D1CB8DC40208A17)
     */
    static getWeaponComponentVariantExtraComponentModel(componentHash: number | string, extraComponentIndex: number): number;
    /**
     * This native does not return damages of weapons from the melee and explosive group.
     * @param componentHash 0 in the decompiled scripts.
     *
     * `GET_WEAPON_DAMAGE` (0x3133B907D8B32053)
     */
    static getWeaponDamage(weaponHash: number | string, componentHash: number | string): number;
    /**
     * ```
     * 0=unknown (or incorrect weaponHash)
     * 1= no damage (flare,snowball, petrolcan)
     * 2=melee
     * 3=bullet
     * 4=force ragdoll fall
     * 5=explosive (RPG, Railgun, grenade)
     * 6=fire(molotov)
     * 8=fall(WEAPON_HELI_CRASH)
     * 10=electric
     * 11=barbed wire
     * 12=extinguisher
     * 13=gas
     * 14=water cannon(WEAPON_HIT_BY_WATER_CANNON)
     * ```
     *
     * `GET_WEAPON_DAMAGE_TYPE` (0x3BE0BB12D25FB305)
     */
    static getWeaponDamageType(weaponHash: number | string): number;
    /**
     * ```
     * // members should be aligned to 8 bytes by default but it's best to use alignas here, just to be sure
     * struct WeaponHudStatsData
     * {
     * 	alignas(8) uint8_t hudDamage; // 0x0000
     * 	alignas(8) uint8_t hudSpeed; // 0x0008
     * 	alignas(8) uint8_t hudCapacity; // 0x0010
     * 	alignas(8) uint8_t hudAccuracy; // 0x0018
     * 	alignas(8) uint8_t hudRange; // 0x0020
     * };
     * Usage:
     * WeaponHudStatsData data;
     * if (GET_WEAPON_HUD_STATS(weaponHash, (Any*)&data))
     * {
     *     // uint8_t damagePercentage = data.hudDamage etc...
     * }
     * ```
     *
     * `GET_WEAPON_HUD_STATS` (0xD92C739EE34C9EBA)
     */
    static getWeaponHudStats(weaponHash: number | string, outData: number): [result: boolean, outData: number];
    /**
     * `GET_WEAPON_TIME_BETWEEN_SHOTS` (0x065D2AACAD8CF7A4)
     */
    static getWeaponTimeBetweenShots(weaponHash: number | string): number;
    /**
     * `GET_WEAPON_TINT_COUNT` (0x5DCF6C5CAB2E9BF7)
     */
    static getWeaponTintCount(weaponHash: number | string): number;
    /**
     * Gets and returns the hash of the group of the specified weapon (group names can be found/changed under "Group" in the weapons' meta file).
     * Note that the group is **not** the same as the location on the weapon wheel.
     * @param weaponHash The hash of the weapon.
     *
     * `GET_WEAPONTYPE_GROUP` (0xC3287EE3050FB74C)
     */
    static getWeapontypeGroup(weaponHash: number | string): number;
    /**
     * `GET_WEAPONTYPE_SLOT` (0x4215460B9B8B7FA0)
     */
    static getWeapontypeSlot(weaponHash: number | string): number;
    /**
     * `HAS_WEAPON_ASSET_LOADED` (0x36E353271F0E90EE)
     */
    static hasWeaponAssetLoaded(weaponHash: number | string): boolean;
    /**
     * `IS_ANY_AIR_DEFENSE_ZONE_INSIDE_SPHERE` (0xDAB963831DBFD3F4)
     */
    static isAnyAirDefenseZoneInsideSphere(coords: Vec3Like, radius: number, SphereIndex: number): [result: boolean, SphereIndex: number];
    /**
     * `IS_WEAPON_VALID` (0x937C71165CF334B3)
     */
    static isWeaponValid(weaponHash: number | string): boolean;
    /**
     * `REMOVE_AIR_DEFENSE_ZONE` (0x0ABF535877897560)
     */
    static removeAirDefenseZone(zoneId: number): boolean;
    /**
     * `REMOVE_ALL_AIR_DEFENSE_ZONES` (0x1E45B34ADEBEE48E)
     */
    static removeAllAirDefenseZones(): void;
    /**
     * If `explode` true, then removal is done through exploding the projectile. Basically the same as EXPLODE_PROJECTILES but without defining the owner ped.
     *
     * `REMOVE_ALL_PROJECTILES_OF_TYPE` (0xFC52E0F37E446528)
     */
    static removeAllProjectilesOfType(weaponHash: number | string, explode: boolean): void;
    /**
     * `REMOVE_WEAPON_ASSET` (0xAA08EF13F341C8FC)
     */
    static removeWeaponAsset(weaponHash: number | string): void;
    /**
     * ```
     * Nearly every instance of p1 I found was 31. Nearly every instance of p2 I found was 0.
     * REQUEST_WEAPON_ASSET(iLocal_1888, 31, 26);
     * ```
     *
     * `REQUEST_WEAPON_ASSET` (0x5443438F033E29C3)
     */
    static requestWeaponAsset(weaponHash: number | string, p1: number, p2: number): void;
    /**
     * `SET_FLASH_LIGHT_FADE_DISTANCE` (0xCEA66DAD478CD39B)
     */
    static setFlashLightFadeDistance(distance: number): number;
    /**
     * `SET_PICKUP_AMMO_AMOUNT_SCALER` (0xE620FD3512A04F18)
     */
    static setPickupAmmoAmountScaler(p0: number): void;
    /**
     * Changes the weapon damage output by the given multiplier value.
     * Does NOT need to be called every frame.
     * @param weaponHash Hash of the weapon
     * @param damageMultiplier Damage Multiplier
     *
     * `SET_WEAPON_DAMAGE_MODIFIER` (0x4757F00BC6323CFE)
     */
    static setWeaponDamageModifier(weaponHash: number | string, damageMultiplier: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_WEAPON_EXPLOSION_RADIUS_MULTIPLIER` (0x4AE5AC8B852D642C)
     */
    static setWeaponExplosionRadiusMultiplier(weaponHash: number | string, multiplier: number): void;
}
