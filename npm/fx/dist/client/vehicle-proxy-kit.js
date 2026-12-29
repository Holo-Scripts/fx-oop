import { fieldProxy } from "./proxy-kit.js";
import { COLOR_ORDER, DAMAGE_KEYS, MOD_FIELDS, damageKey, extraIds, getColor, getColors, getDamage, getDamageField, getExtra, getExtras, getMod, getMods, getWheelType, hasCustomTyres, modCount, modLabel, modList, repairDamage, resetMods, setColor, setColors, setDamage, setExtras, setMod, setMods, setWheelType, } from "./vehicle-kit.js";
const modFields = new Set(MOD_FIELDS);
const colorFields = new Set(COLOR_ORDER);
const damageFields = new Set(DAMAGE_KEYS);
const isExtraKey = (key) => /^-?\d+$/.test(key);
export class VehicleModsProxy {
    vehicle;
    constructor(vehicle) {
        this.vehicle = vehicle;
        return fieldProxy(this, {
            keys: () => MOD_FIELDS,
            has: (key) => modFields.has(key),
            read: (key) => {
                const h = vehicle.handle;
                if (key === "wheelType")
                    return getWheelType(h);
                if (key === "customTyres")
                    return hasCustomTyres(h);
                return getMod(h, key);
            },
            write: (key, value) => {
                const h = vehicle.handle;
                if (key === "wheelType")
                    setWheelType(h, value);
                else if (key === "customTyres")
                    setMods(h, { customTyres: Boolean(value) });
                else
                    setMod(h, key, value);
            },
        });
    }
    /** Number of parts this vehicle has for a slot (GET_NUM_VEHICLE_MODS); 1 for an on / off mod. */
    count(key) {
        return modCount(this.vehicle.handle, key);
    }
    /** Display name of a part, in the game language (the current part when `index` is undefined). Undefined for the stock part. */
    label(key, index) {
        return modLabel(this.vehicle.handle, key, index);
    }
    /** Every part of a slot with its name: what a tuning menu lists. Empty for an on / off mod. */
    list(key) {
        return modList(this.vehicle.handle, key);
    }
    /** Puts back the stock part of one slot, or of every slot (and turns the on / off mods off). */
    reset(key) {
        resetMods(this.vehicle.handle, key);
        return this;
    }
    get() {
        return getMods(this.vehicle.handle);
    }
    /** Applies several mods, the wheel type first. */
    set(mods) {
        setMods(this.vehicle.handle, mods);
        return this;
    }
}
export class VehicleColorsProxy {
    vehicle;
    constructor(vehicle) {
        this.vehicle = vehicle;
        return fieldProxy(this, {
            keys: () => COLOR_ORDER,
            has: (key) => colorFields.has(key),
            read: (key) => getColor(vehicle.handle, key),
            write: (key, value) => setColor(vehicle.handle, key, value),
        });
    }
    get() {
        return getColors(this.vehicle.handle);
    }
    /** Applies several colours (the indexes before the custom colours). */
    set(colors) {
        setColors(this.vehicle.handle, colors);
        return this;
    }
}
export class VehicleExtrasProxy {
    vehicle;
    constructor(vehicle) {
        this.vehicle = vehicle;
        return fieldProxy(this, {
            keys: () => extraIds(vehicle.handle).map(String),
            has: isExtraKey,
            read: (key) => getExtra(vehicle.handle, key),
            write: (key, value) => setExtras(vehicle.handle, { [key]: Boolean(value) }, true),
        });
    }
    /** Ids of the extras this vehicle has. */
    list() {
        return extraIds(this.vehicle.handle);
    }
    get() {
        return getExtras(this.vehicle.handle);
    }
    /** @param extras Ids as strings (after a JSON round trip) are accepted. */
    set(extras) {
        setExtras(this.vehicle.handle, extras, true);
        return this;
    }
}
export class VehicleDamageProxy {
    vehicle;
    constructor(vehicle) {
        this.vehicle = vehicle;
        return fieldProxy(this, {
            keys: () => DAMAGE_KEYS,
            has: (key) => damageFields.has(key),
            read: (key) => getDamageField(vehicle.handle, key),
            write: (key, value) => {
                damageKey(key, "vehicle.damage");
                setDamage(vehicle.handle, { [key]: value });
            },
        });
    }
    get() {
        return getDamage(this.vehicle.handle);
    }
    /** Applies damage values; a list given repairs the parts missing from it. */
    set(damage) {
        setDamage(this.vehicle.handle, damage);
        return this;
    }
    /** Repairs everything: health values to 1000, broken parts and body deformation. */
    repair() {
        repairDamage(this.vehicle.handle);
        return this;
    }
    /** @param door 0-5 (Enum.DoorId) @param remove true: the door disappears; false (default): it falls off */
    breakDoor(door, remove) {
        SetVehicleDoorBroken(this.vehicle.handle, Math.trunc(door), remove === true);
        return this;
    }
    /** @param window 0-7 (Enum.WindowId) */
    smashWindow(window) {
        SmashVehicleWindow(this.vehicle.handle, Math.trunc(window));
        return this;
    }
    fixWindow(window) {
        FixVehicleWindow(this.vehicle.handle, Math.trunc(window));
        return this;
    }
    /** @param tyre 0-5, 45 or 47 @param onRim Down to the rim */
    burstTyre(tyre, onRim) {
        SetVehicleTyreBurst(this.vehicle.handle, Math.trunc(tyre), onRim === true, 1000);
        return this;
    }
    fixTyre(tyre) {
        SetVehicleTyreFixed(this.vehicle.handle, Math.trunc(tyre));
        return this;
    }
}
