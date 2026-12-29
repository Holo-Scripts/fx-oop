import type { TattooFaction } from "../../shared/enums/TattooFaction.js";
export declare class Files {
    private constructor();
    /**
     * `DOES_SHOP_PED_APPAREL_HAVE_RESTRICTION_TAG` (0x341DE7ED1D2A1BFD)
     */
    static doesShopPedApparelHaveRestrictionTag(componentHash: number | string, restrictionTagHash: number | string, componentId: number): boolean;
    /**
     * The Second item in the struct `*(Hash *)(outData + 1)` is the vehicle hash.
     * @param dlcVehicleIndex takes a number from 0 to `GET_NUM_DLC_VEHICLES()` - 1.
     * @param outData a struct of 3 8-byte items.
     *
     * `GET_DLC_VEHICLE_DATA` (0x33468EDC08E371F6)
     */
    static getDlcVehicleData(dlcVehicleIndex: number, outData: number): [result: boolean, outData: number];
    /**
     * `GET_DLC_VEHICLE_FLAGS` (0x5549EE11FA22FCF2)
     */
    static getDlcVehicleFlags(dlcVehicleIndex: number): number;
    /**
     * `GET_DLC_VEHICLE_MOD_LOCK_HASH` (0xC098810437312FFF)
     */
    static getDlcVehicleModLockHash(hash: number | string): number;
    /**
     * ```
     * p0 seems to be the weapon index
     * p1 seems to be the weapon component index
     * struct DlcComponentData{
     * int attachBone;
     * int padding1;
     * int bActiveByDefault;
     * int padding2;
     * int unk;
     * int padding3;
     * int componentHash;
     * int padding4;
     * int unk2;
     * int padding5;
     * int componentCost;
     * int padding6;
     * char nameLabel[64];
     * char descLabel[64];
     * };
     * ```
     *
     * `GET_DLC_WEAPON_COMPONENT_DATA` (0x6CF598A2957C2BF8)
     */
    static getDlcWeaponComponentData(dlcWeaponIndex: number, dlcWeapCompIndex: number, ComponentDataPtr: number): [result: boolean, ComponentDataPtr: number];
    /**
     * Same as GET_DLC_WEAPON_COMPONENT_DATA but only works for DLC components that are available in SP.
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `GET_DLC_WEAPON_COMPONENT_DATA_SP` (0x31D5E073B6F93CDC)
     */
    static getDlcWeaponComponentDataSp(dlcWeaponIndex: number, dlcWeapCompIndex: number, ComponentDataPtr: number): [result: boolean, ComponentDataPtr: number];
    /**
     * ```
     * dlcWeaponIndex takes a number from 0 - GET_NUM_DLC_WEAPONS() - 1.
     * struct DlcWeaponData
     * {
     * int emptyCheck; //use DLC1::_IS_DLC_DATA_EMPTY on this
     * int padding1;
     * int weaponHash;
     * int padding2;
     * int unk;
     * int padding3;
     * int weaponCost;
     * int padding4;
     * int ammoCost;
     * int padding5;
     * int ammoType;
     * int padding6;
     * int defaultClipSize;
     * int padding7;
     * char nameLabel[64];
     * char descLabel[64];
     * char desc2Label[64]; // usually "the" + name
     * char upperCaseNameLabel[64];
     * };
     * ```
     *
     * `GET_DLC_WEAPON_DATA` (0x79923CD21BECE14E)
     */
    static getDlcWeaponData(dlcWeaponIndex: number, outData: number): [result: boolean, outData: number];
    /**
     * Same as GET_DLC_WEAPON_DATA but only works for DLC weapons that are available in SP.
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `GET_DLC_WEAPON_DATA_SP` (0x310836EE7129BA33)
     */
    static getDlcWeaponDataSp(dlcWeaponIndex: number, outData: number): [result: boolean, outData: number];
    /**
     * `GET_FORCED_COMPONENT` (0x6C93ED8C2F74859B)
     */
    static getForcedComponent(componentHash: number | string, forcedComponentIndex: number): [nameHash: number, enumValue: number, componentType: number];
    /**
     * `GET_FORCED_PROP` (0xE1CA84EBF72E691D)
     */
    static getForcedProp(componentHash: number | string, forcedPropIndex: number): [nameHash: number, enumValue: number, anchorPoint: number];
    /**
     * ```
     * Returns the total number of DLC weapon components.
     * ```
     *
     * `GET_NUM_DLC_WEAPON_COMPONENTS` (0x405425358A7D61FE)
     */
    static getNumDlcWeaponComponents(dlcWeaponIndex: number): number;
    /**
     * Returns the total number of DLC weapon components that are available in SP.
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `GET_NUM_DLC_WEAPON_COMPONENTS_SP` (0xAD2A7A6DFF55841B)
     */
    static getNumDlcWeaponComponentsSp(dlcWeaponIndex: number): number;
    /**
     * ```
     * Character types:
     * 0 = Michael,
     * 1 = Franklin,
     * 2 = Trevor,
     * 3 = MPMale,
     * 4 = MPFemale
     * ```
     *
     * `GET_NUM_TATTOO_SHOP_DLC_ITEMS` (0x278F76C3B0A8F109)
     */
    static getNumTattooShopDlcItems(character: number): number;
    /**
     * ```
     * Returns number of possible values of the forcedComponentIndex argument of GET_FORCED_COMPONENT.
     * ```
     *
     * `GET_SHOP_PED_APPAREL_FORCED_COMPONENT_COUNT` (0xC6B9DB42C04DD8C3)
     */
    static getShopPedApparelForcedComponentCount(componentHash: number | string): number;
    /**
     * ```
     * Returns number of possible values of the forcedPropIndex argument of GET_FORCED_PROP.
     * ```
     *
     * `GET_SHOP_PED_APPAREL_FORCED_PROP_COUNT` (0x017568A8182D98A6)
     */
    static getShopPedApparelForcedPropCount(componentHash: number | string): number;
    /**
     * `GET_SHOP_PED_APPAREL_VARIANT_COMPONENT_COUNT` (0xC17AD0E5752BECDA)
     */
    static getShopPedApparelVariantComponentCount(componentHash: number | string): number;
    /**
     * @param propHash Ped helmet prop hash
     *
     * `GET_SHOP_PED_APPAREL_VARIANT_PROP_COUNT` (0xD40AAC51E8E4C663)
     */
    static getShopPedApparelVariantPropCount(propHash: number | string): number;
    /**
     * ```
     * More info here: https://gist.github.com/root-cause/3b80234367b0c856d60bf5cb4b826f86
     * ```
     *
     * `GET_SHOP_PED_COMPONENT` (0x74C0E2A57EC66760)
     */
    static getShopPedComponent(componentHash: number | string, outComponent: number): number;
    /**
     * `GET_SHOP_PED_OUTFIT` (0xB7952076E444979D)
     */
    static getShopPedOutfit(p0: number, p1: number): number;
    /**
     * @param outfit A structure, see [`GET_SHOP_PED_QUERY_OUTFIT`](#\_0x6D793F03A631FE56).
     * @param slot outfit slot.
     *
     * `GET_SHOP_PED_OUTFIT_COMPONENT_VARIANT` (0x19F2A026EDF0013F)
     */
    static getShopPedOutfitComponentVariant(outfit: number | string, slot: number, outComponentVariant: number): [result: boolean, outComponentVariant: number];
    /**
     * `GET_SHOP_PED_OUTFIT_LOCATE` (0x073CA26B079F956E)
     */
    static getShopPedOutfitLocate(p0: number): number;
    /**
     * `GET_SHOP_PED_OUTFIT_PROP_VARIANT` (0xA9F9C2E0FDE11CBB)
     */
    static getShopPedOutfitPropVariant(outfitHash: number | string, variantIndex: number, outPropVariant: number): [result: boolean, outPropVariant: number];
    /**
     * `GET_SHOP_PED_PROP` (0x5D5CAFF661DDF6FC)
     */
    static getShopPedProp(componentHash: number | string, outProp: number): number;
    /**
     * `GET_SHOP_PED_QUERY_COMPONENT` (0x249E310B2D920699)
     */
    static getShopPedQueryComponent(componentId: number, outComponent: number): number;
    /**
     * ```
     * struct Outfit_s
     * {
     * 	int mask, torso, pants, parachute, shoes, misc1, tops1, armour, crew, tops2, hat, glasses, earpiece;
     * 	int maskTexture, torsoTexture, pantsTexture, parachuteTexture, shoesTexture, misc1Texture, tops1Texture,
     * 		armourTexture, crewTexture, tops2Texture, hatTexture, glassesTexture, earpieceTexture;
     * };
     * ```
     *
     * `GET_SHOP_PED_QUERY_OUTFIT` (0x6D793F03A631FE56)
     */
    static getShopPedQueryOutfit(outfitIndex: number, outfit: number): number;
    /**
     * `GET_SHOP_PED_QUERY_PROP` (0xDE44A00999B2837D)
     */
    static getShopPedQueryProp(componentId: number, outProp: number): number;
    /**
     * Returns data that adheres to the tattoo shop item data that is used in shop_tattoo.meta
     *
     * Character types:
     *
     * ```cpp
     * enum eTattooFaction
     * {
     * 	TATTOO_SP_MICHAEL = 0,
     * 	TATTOO_SP_FRANKLIN = 1,
     * 	TATTOO_SP_TREVOR = 2,
     * 	TATTOO_MP_FM = 3,
     * 	TATTOO_MP_FM_F = 4
     * }
     * ```
     *
     * Returned struct properties:
     *
     * ```cpp
     * struct sTattooShopItemValues
     * {
     * 	// Lock hash, used with IS_CONTENT_ITEM_LOCKED
     * 	int LockHash;
     * 	// Unique ID of this slot. It can also be 0.
     * 	int Index;
     * 	// Collection hash of this tattoo
     * 	int CollectionHash;
     * 	// Preset hash of this tattoo
     * 	int PresetHash;
     * 	// Cost of this tattoo in shops.
     * 	int Cost;
     * 	// Secondary placement of this tattoo.
     * 	int eFacing;
     * 	// Location of this tattoo on the body (for example, for torso there would be chest upper, stomach, etc)
     * 	int UpdateGroup;
     * 	// This tattoo's name in the form of a text label.
     * 	const char* NameTextLabel;
     * };
     * ```
     * @param characterType Which character to get the tattoo data for (Refer to `eTattooFaction` above).
     * @param decorationIndex Tattoo index, value between 0 and [GET_NUM_TATTOO_SHOP_DLC_ITEMS](#\_0x278F76C3B0A8F109).
     * @param outComponent The referenced struct.
     *
     * `GET_TATTOO_SHOP_DLC_ITEM_DATA` (0xFF56381874F82086)
     */
    static getTattooShopDlcItemData(characterType: TattooFaction | (number & {}), decorationIndex: number, outComponent: number): [result: boolean, outComponent: number];
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     * @param character AKA eFaction in shop_tattoo.meta. Which character this tattoo belongs to. See [GET_NUM_TATTOO_SHOP_DLC_ITEMS](#\_0x278F76C3B0A8F109).
     * @param collection Which collection this tattoo belongs to. If you specify `-1`, it will check all collections.
     * @param preset Which preset this tattoo belongs to.
     *
     * `GET_TATTOO_SHOP_DLC_ITEM_INDEX` (0x10144267DD22866C)
     */
    static getTattooShopDlcItemIndex(character: number, collection: number, preset: number): number;
    /**
     * `GET_VARIANT_COMPONENT` (0x6E11F282F11863B6)
     */
    static getVariantComponent(componentHash: number | string, variantComponentIndex: number): [nameHash: number, enumValue: number, componentType: number];
    /**
     * `GET_VARIANT_PROP` (0xD81B7F27BC773E66)
     */
    static getVariantProp(componentHash: number | string, variantPropIndex: number): [nameHash: number, enumValue: number, anchorPoint: number];
    /**
     * `IS_CONTENT_ITEM_LOCKED` (0xD4D7B033C3AA243C)
     */
    static isContentItemLocked(itemHash: number | string): boolean;
    /**
     * `IS_DLC_VEHICLE_MOD` (0x0564B9FF9631B82C)
     */
    static isDlcVehicleMod(hash: number | string): boolean;
    /**
     * ```
     * From fm_deathmatch_creator and fm_race_creator:
     *
     * FILES::_UNLOAD_CONTENT_CHANGE_SET_GROUP(joaat("GROUP_MAP_SP"));
     * FILES::_LOAD_CONTENT_CHANGE_SET_GROUP(joaat("GROUP_MAP"));
     *
     * NativeDB Introduced: v1604
     * ```
     *
     * `LOAD_CONTENT_CHANGE_SET_GROUP` (0x6BEDF5769AC2DC07)
     */
    static loadContentChangeSetGroup(hash: number | string): void;
    /**
     * Returns the total number of DLC vehicles.
     *
     * `GET_NUM_DLC_VEHICLES` (0xA7A866D21CD2329B)
     */
    static get numDlcVehicles(): number;
    /**
     * ```
     * Returns the total number of DLC weapons.
     * ```
     *
     * `GET_NUM_DLC_WEAPONS` (0xEE47635F352DA367)
     */
    static get numDlcWeapons(): number;
    /**
     * Returns the total number of DLC weapons that are available in SP (availableInSP field in shop_weapon.meta).
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `GET_NUM_DLC_WEAPONS_SP` (0x4160B65AE085B5A9)
     */
    static get numDlcWeaponsSp(): number;
    /**
     * `SETUP_SHOP_PED_APPAREL_QUERY` (0x50F457823CE6EB5F)
     */
    static setupShopPedApparelQuery(p0: number, p1: number, p2: number, p3: number): number;
    /**
     * ```
     * character is 0 for Michael, 1 for Franklin, 2 for Trevor, 3 for freemode male, and 4 for freemode female.
     * componentId is between 0 and 11 and corresponds to the usual component slots.
     * p1 could be the outfit number; unsure.
     * p2 is usually -1; unknown function.
     * p3 appears to be for selecting between clothes and props; false is used with components/clothes, true is used with props.
     * p4 is usually -1; unknown function.
     * componentId is -1 when p3 is true in decompiled scripts.
     * ```
     *
     * `SETUP_SHOP_PED_APPAREL_QUERY_TU` (0x9BDF59818B1E38C1)
     */
    static setupShopPedApparelQueryTu(character: number, p1: number, p2: number, p3: boolean, p4: number, componentId: number): number;
    /**
     * ```
     * characters
     * 0: Michael
     * 1: Franklin
     * 2: Trevor
     * 3: MPMale
     * 4: MPFemale
     * ```
     *
     * `SETUP_SHOP_PED_OUTFIT_QUERY` (0xF3FBE2D50A6A8C28)
     */
    static setupShopPedOutfitQuery(character: number, p1: boolean): number;
    /**
     * ```
     * From fm_deathmatch_creator and fm_race_creator:
     *
     * FILES::_UNLOAD_CONTENT_CHANGE_SET_GROUP(joaat("GROUP_MAP_SP"));
     * FILES::_LOAD_CONTENT_CHANGE_SET_GROUP(joaat("GROUP_MAP"));
     *
     * NativeDB Introduced: v1604
     * ```
     *
     * `UNLOAD_CONTENT_CHANGE_SET_GROUP` (0x3C1978285B036B25)
     */
    static unloadContentChangeSetGroup(hash: number | string): void;
}
