import type { HeadlightColors } from "../shared/enums/HeadlightColors.js";
import type { VehicleMods } from "../shared/enums/VehicleMods.js";
import type { VehiclePlateIndicies } from "../shared/enums/VehiclePlateIndicies.js";
import type { VehicleWheelType } from "../shared/enums/VehicleWheelType.js";
import type { WindowTints } from "../shared/enums/WindowTints.js";
/** The mods that are on / off. */
export type VehicleToggleMod = "turbo" | "tyreSmoke" | "xenon";
export type VehicleNumberMod = Exclude<VehicleMods, VehicleToggleMod>;
/** Mods by key: a part index (-1 stock), a boolean for the on / off mods. */
export type VehicleModsData = {
    [K in VehicleNumberMod]?: number;
} & {
    [K in VehicleToggleMod]?: boolean;
} & {
    /** Applied before the wheel mods (it selects their list). */
    wheelType?: VehicleWheelType | (number & {});
    customTyres?: boolean;
};
export type Rgb = [r: number, g: number, b: number];
export interface NeonSides {
    left: boolean;
    right: boolean;
    front: boolean;
    back: boolean;
}
/** Colour indexes are the game paint indexes; RGB colours are [r, g, b] (0-255). */
export interface VehicleColorsData {
    primary?: number;
    secondary?: number;
    /** Pearlescent. */
    pearl?: number;
    /** Wheel colour. */
    wheels?: number;
    /** Custom primary colour, false when none (assigning false clears it). */
    primaryRgb?: Rgb | false;
    /** Custom secondary colour, false when none (assigning false clears it). */
    secondaryRgb?: Rgb | false;
    interior?: number;
    dashboard?: number;
    /** Xenon colour (255 = default); needs the xenon mod. */
    xenon?: HeadlightColors | (number & {});
    /** Custom xenon colour, false when none (assigning false clears it). */
    xenonRgb?: Rgb | false;
    neon?: Rgb;
    neonEnabled?: Partial<NeonSides>;
    /** Tyre smoke colour; needs the tyreSmoke mod. */
    tyreSmoke?: Rgb;
    /** -1 = none. */
    windowTint?: WindowTints | (number & {});
    /** -1 = none (SET_VEHICLE_LIVERY; some cars use the livery mod instead). */
    livery?: number;
    /** -1 = none. */
    roofLivery?: number;
}
/** Extra id to on / off; ids as strings (after a JSON round trip) are accepted. */
export type VehicleExtrasData = Record<number | string, boolean>;
/**
 * Damage. The lists hold part indexes and give the whole state of those parts: assigning a list repairs the parts
 * missing from it. Body deformation is not restored (no native reads it).
 */
export interface VehicleDamageData {
    /** -4000 to 1000. */
    engine?: number;
    /** 0 to 1000. */
    body?: number;
    /** Petrol tank health, -1000 to 1000. */
    tank?: number;
    /** 0.0 (clean) to 15.0. */
    dirt?: number;
    /** Door indexes 0-5 (Enum.DoorId). */
    brokenDoors?: number[];
    /** Window indexes 0-7 (Enum.WindowId). */
    brokenWindows?: number[];
    /** Tyre indexes: 0-5, 45 and 47 (6-wheel trailers). */
    burstTyres?: number[];
    /** Burst tyres that are down to the rim. */
    rimTyres?: number[];
}
export interface VehicleDetailsData {
    /** Plate text, trimmed (8 characters at most). */
    plate?: string;
    plateStyle?: VehiclePlateIndicies | (number & {});
    /** Game fuel level (fuel scripts usually keep their own value). */
    fuel?: number;
    oil?: number;
}
export type VehiclePropertyGroup = "mods" | "colors" | "extras" | "damage" | "details";
/** What `getProperties` returns: plain values, ready for JSON, a database or an event. */
export interface VehicleProperties {
    /** Model hash (ignored by `setProperties`). */
    model?: number;
    mods?: VehicleModsData;
    colors?: VehicleColorsData;
    extras?: VehicleExtrasData;
    damage?: VehicleDamageData;
    details?: VehicleDetailsData;
}
/** Applied in this order: wheel type and mods, colours, extras (they repair the vehicle), damage, details. */
export declare const VEHICLE_GROUPS: readonly VehiclePropertyGroup[];
type ModEntry = {
    readonly key: VehicleToggleMod;
    readonly slot: number;
    readonly toggle: true;
} | {
    readonly key: VehicleNumberMod;
    readonly slot: number;
    readonly toggle: false;
};
export declare const MODS: readonly ModEntry[];
/** The keys of `vehicle.mods`: every mod, then the wheel type and the tyre kind. */
export declare const MOD_FIELDS: readonly string[];
export declare function getMod(h: number, key: unknown): number | boolean;
/** `custom`: custom tyres for a wheel slot, default the current ones. */
export declare function setMod(h: number, key: unknown, v: unknown, custom?: boolean): void;
export declare const getWheelType: (h: number) => number;
export declare const setWheelType: (h: number, v: unknown) => void;
export declare const hasCustomTyres: (h: number) => boolean;
export declare function getMods(h: number): VehicleModsData;
export declare function setMods(h: number, t: VehicleModsData): void;
/** Number of parts of a slot; 1 for an on / off mod. */
export declare function modCount(h: number, key: unknown): number;
/** Name of a part in the game language (the current part when `index` is undefined), undefined for the stock part. */
export declare function modLabel(h: number, key: unknown, index?: number): string | undefined;
export interface VehicleModItem {
    index: number;
    label: string | undefined;
}
export declare function modList(h: number, key: unknown): VehicleModItem[];
export declare function resetMods(h: number, key?: unknown): void;
export declare const COLOR_ORDER: readonly (keyof VehicleColorsData)[];
export declare const getColor: (h: number, key: unknown) => unknown;
export declare const setColor: (h: number, key: unknown, v: unknown) => void;
export declare function getColors(h: number): VehicleColorsData;
export declare function setColors(h: number, t: VehicleColorsData): void;
export declare const DAMAGE_KEYS: readonly string[];
export declare function damageKey(key: unknown, label: string): void;
/** One damage field, with only its own natives. */
export declare function getDamageField(h: number, key: unknown): number | number[];
export declare function getDamage(h: number): Required<VehicleDamageData>;
/**
 * A list gives the whole state of its parts: the parts missing from it are repaired. A broken door can only be
 * repaired by SET_VEHICLE_FIXED, which repairs everything: the rest of the damage is then put back.
 */
export declare function setDamage(h: number, t: VehicleDamageData): void;
/** SET_VEHICLE_FIXED does nothing while the engine is destroyed: the health values go first. */
export declare function repairDamage(h: number): void;
export declare function extraId(key: unknown, label: string): number;
export declare function getExtras(h: number): Record<number, boolean>;
/** One extra: undefined when the vehicle does not have it. */
export declare function getExtra(h: number, key: unknown): boolean | undefined;
export declare function extraIds(h: number): number[];
/** SET_VEHICLE_EXTRA repairs the vehicle: `keepDamage` puts the damage back (the deformation is lost). */
export declare function setExtras(h: number, t: VehicleExtrasData, keepDamage: boolean): void;
export declare function getDetails(h: number): Required<VehicleDetailsData>;
export declare function setDetails(h: number, t: VehicleDetailsData): void;
/** The group named `name`, undefined for an unknown one. */
export declare const groupOf: (name: unknown) => VehiclePropertyGroup | undefined;
export {};
