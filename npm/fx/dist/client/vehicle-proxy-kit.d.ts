import type { Handle } from "../shared/handle.js";
import { type VehicleColorsData, type VehicleDamageData, type VehicleExtrasData, type VehicleModItem, type VehicleModsData } from "./vehicle-kit.js";
/** vehicle.mods: reads and writes one mod at a time (the mod kit is set for you). A value out of range raises in debug mode. */
export interface VehicleModsProxy extends Required<VehicleModsData> {
}
export declare class VehicleModsProxy {
    private readonly vehicle;
    constructor(vehicle: Handle);
    /** Number of parts this vehicle has for a slot (GET_NUM_VEHICLE_MODS); 1 for an on / off mod. */
    count(key: keyof VehicleModsData): number;
    /** Display name of a part, in the game language (the current part when `index` is undefined). Undefined for the stock part. */
    label(key: keyof VehicleModsData, index?: number): string | undefined;
    /** Every part of a slot with its name: what a tuning menu lists. Empty for an on / off mod. */
    list(key: keyof VehicleModsData): VehicleModItem[];
    /** Puts back the stock part of one slot, or of every slot (and turns the on / off mods off). */
    reset(key?: keyof VehicleModsData): this;
    get(): VehicleModsData;
    /** Applies several mods, the wheel type first. */
    set(mods: VehicleModsData): this;
}
/** vehicle.colors: reads and writes one colour at a time. */
export interface VehicleColorsProxy extends Required<VehicleColorsData> {
}
export declare class VehicleColorsProxy {
    private readonly vehicle;
    constructor(vehicle: Handle);
    get(): VehicleColorsData;
    /** Applies several colours (the indexes before the custom colours). */
    set(colors: VehicleColorsData): this;
}
/**
 * vehicle.extras: `vehicle.extras[1] = false`. Reading an extra the vehicle does not have gives undefined.
 * Turning an extra on or off repairs the vehicle in the game: the damage is put back (body deformation aside).
 */
export interface VehicleExtrasProxy {
    [id: number]: boolean | undefined;
}
export declare class VehicleExtrasProxy {
    private readonly vehicle;
    constructor(vehicle: Handle);
    /** Ids of the extras this vehicle has. */
    list(): number[];
    get(): Record<number, boolean>;
    /** @param extras Ids as strings (after a JSON round trip) are accepted. */
    set(extras: VehicleExtrasData): this;
}
/** vehicle.damage: health values and broken parts. */
export interface VehicleDamageProxy extends Required<VehicleDamageData> {
}
export declare class VehicleDamageProxy {
    private readonly vehicle;
    constructor(vehicle: Handle);
    get(): VehicleDamageData;
    /** Applies damage values; a list given repairs the parts missing from it. */
    set(damage: VehicleDamageData): this;
    /** Repairs everything: health values to 1000, broken parts and body deformation. */
    repair(): this;
    /** @param door 0-5 (Enum.DoorId) @param remove true: the door disappears; false (default): it falls off */
    breakDoor(door: number, remove?: boolean): this;
    /** @param window 0-7 (Enum.WindowId) */
    smashWindow(window: number): this;
    fixWindow(window: number): this;
    /** @param tyre 0-5, 45 or 47 @param onRim Down to the rim */
    burstTyre(tyre: number, onRim?: boolean): this;
    fixTyre(tyre: number): this;
}
