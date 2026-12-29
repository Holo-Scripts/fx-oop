import { isDebug } from "../shared/logger.js";
/** Applied in this order: wheel type and mods, colours, extras (they repair the vehicle), damage, details. */
export const VEHICLE_GROUPS = ["mods", "colors", "extras", "damage", "details"];
const part = (key, slot) => ({ key, slot, toggle: false });
const onOff = (key, slot) => ({ key, slot, toggle: true });
// the keys of Enum.VehicleMods, with their slot
export const MODS = [
    part("spoiler", 0), part("frontBumper", 1), part("rearBumper", 2), part("sideSkirt", 3), part("exhaust", 4), part("frame", 5),
    part("grille", 6), part("hood", 7), part("leftFender", 8), part("rightFender", 9), part("roof", 10), part("engine", 11),
    part("brakes", 12), part("transmission", 13), part("horn", 14), part("suspension", 15), part("armor", 16),
    onOff("turbo", 18), onOff("tyreSmoke", 20), onOff("xenon", 22), part("frontWheels", 23), part("rearWheels", 24),
    part("plateHolder", 25), part("vanityPlate", 26), part("trimA", 27), part("ornaments", 28), part("dashboard", 29), part("dial", 30),
    part("doorSpeaker", 31), part("seats", 32), part("steeringWheel", 33), part("shifter", 34), part("plaque", 35), part("speakers", 36),
    part("trunk", 37), part("hydraulics", 38), part("engineBlock", 39), part("airFilter", 40), part("struts", 41), part("archCover", 42),
    part("aerials", 43), part("trimB", 44), part("tank", 45), part("leftDoor", 46), part("rightDoor", 47), part("livery", 48),
    part("lightbar", 49),
];
const MOD_BY_KEY = new Map(MODS.map((m) => [m.key, m]));
/** The keys of `vehicle.mods`: every mod, then the wheel type and the tyre kind. */
export const MOD_FIELDS = [...MODS.map((m) => m.key), "wheelType", "customTyres"];
const TYRES = [0, 1, 2, 3, 4, 5, 45, 47];
// eNeonIndex
const NEONS = new Map([["left", 2], ["right", 1], ["front", 3], ["back", 0]]);
const int = (x) => Math.trunc(x);
function intOf(v, label) {
    if (typeof v !== "number" || Number.isNaN(v))
        throw new Error(`${label}: expected a number, got ${String(v)}`);
    return int(v);
}
function numberOf(v, label) {
    if (typeof v !== "number")
        throw new Error(`${label}: expected a number, got ${String(v)}`);
    return v;
}
function slotOf(key, label) {
    const m = typeof key === "string" ? MOD_BY_KEY.get(key) : undefined;
    if (m === undefined)
        throw new Error(`${label}: unknown mod '${String(key)}' (see Enum.VehicleMods)`);
    return m;
}
/** The mod kit must be 0 before reading the mod counts or setting a mod. */
function kit(h) {
    if (GetVehicleModKit(h) !== 0)
        SetVehicleModKit(h, 0);
}
function rgb(v, label) {
    if (Array.isArray(v)) {
        const [r, g, b] = v;
        if (typeof r === "number" && typeof g === "number" && typeof b === "number")
            return [int(r), int(g), int(b)];
    }
    throw new Error(`${label}: expected [r, g, b], got ${String(v)}`);
}
function indexSet(list, label) {
    if (!Array.isArray(list))
        throw new Error(`${label}: expected a list of indexes, got ${String(list)}`);
    const found = new Set();
    for (const item of list) {
        const i = item;
        found.add(intOf(typeof i === "string" && i.trim() !== "" ? Number(i) : i, label));
    }
    return found;
}
export function getMod(h, key) {
    const m = slotOf(key, "vehicle.mods");
    return m.toggle ? Boolean(IsToggleModOn(h, m.slot)) : GetVehicleMod(h, m.slot);
}
/** `custom`: custom tyres for a wheel slot, default the current ones. */
export function setMod(h, key, v, custom) {
    const m = slotOf(key, "vehicle.mods");
    kit(h);
    if (m.toggle) {
        if (typeof v !== "boolean")
            throw new Error(`vehicle.mods.${m.key}: expected a boolean, got ${String(v)}`);
        ToggleVehicleMod(h, m.slot, v);
        return;
    }
    if (typeof v !== "number" || Number.isNaN(v))
        throw new Error(`vehicle.mods.${m.key}: expected an integer, got ${String(v)}`);
    const index = int(v);
    if (isDebug()) {
        const count = GetNumVehicleMods(h, m.slot);
        if (index < -1 || index >= count)
            throw new Error(`vehicle.mods.${m.key}: ${index} is out of range (-1 to ${count - 1} on this vehicle)`);
    }
    const wheels = m.slot === 23 || m.slot === 24;
    const tyres = custom ?? (wheels && Boolean(GetVehicleModVariation(h, m.slot)));
    // stock wheels (-1) can still carry custom tyres: RemoveVehicleMod would drop them
    if (index === -1 && !(wheels && tyres))
        RemoveVehicleMod(h, m.slot);
    else
        SetVehicleMod(h, m.slot, index, tyres);
}
export const getWheelType = (h) => GetVehicleWheelType(h);
export const setWheelType = (h, v) => SetVehicleWheelType(h, intOf(v, "vehicle.mods.wheelType"));
export const hasCustomTyres = (h) => Boolean(GetVehicleModVariation(h, 23));
export function getMods(h) {
    kit(h);
    const t = { wheelType: getWheelType(h), customTyres: hasCustomTyres(h) };
    for (const m of MODS) {
        if (m.toggle) {
            t[m.key] = Boolean(IsToggleModOn(h, m.slot));
        }
        else {
            const v = GetVehicleMod(h, m.slot);
            if (v !== -1 || GetNumVehicleMods(h, m.slot) > 0)
                t[m.key] = v;
        }
    }
    return t;
}
export function setMods(h, t) {
    for (const k of Object.keys(t)) {
        if (k !== "wheelType" && k !== "customTyres")
            slotOf(k, "mods");
    }
    kit(h);
    // the wheel type first: it decides which wheel list the wheel mods index
    if (t.wheelType !== undefined)
        setWheelType(h, t.wheelType);
    for (const m of MODS) {
        const v = t[m.key];
        if (v !== undefined)
            setMod(h, m.key, v, m.slot === 23 || m.slot === 24 ? t.customTyres : undefined);
    }
    if (t.customTyres !== undefined) {
        const custom = Boolean(t.customTyres);
        if (t.frontWheels === undefined)
            SetVehicleMod(h, 23, GetVehicleMod(h, 23), custom);
        // motorbikes keep a separate flag on the rear wheel
        if (t.rearWheels === undefined && Boolean(IsThisModelABike(GetEntityModel(h))))
            SetVehicleMod(h, 24, GetVehicleMod(h, 24), custom);
    }
}
/** Number of parts of a slot; 1 for an on / off mod. */
export function modCount(h, key) {
    const m = slotOf(key, "vehicle.mods:count");
    if (m.toggle)
        return 1;
    kit(h);
    return GetNumVehicleMods(h, m.slot);
}
/** Name of a part in the game language (the current part when `index` is undefined), undefined for the stock part. */
export function modLabel(h, key, index) {
    const m = slotOf(key, "vehicle.mods:label");
    if (m.toggle)
        return undefined;
    kit(h);
    const i = index === undefined ? GetVehicleMod(h, m.slot) : intOf(index, "vehicle.mods:label");
    if (i < 0)
        return undefined;
    const name = GetModTextLabel(h, m.slot, i);
    if (!name)
        return undefined;
    const text = GetLabelText(name);
    return !text || text === "NULL" ? name : text;
}
export function modList(h, key) {
    const m = slotOf(key, "vehicle.mods:list");
    const out = [];
    if (m.toggle)
        return out;
    kit(h);
    const n = GetNumVehicleMods(h, m.slot);
    for (let i = 0; i < n; i++)
        out.push({ index: i, label: modLabel(h, key, i) });
    return out;
}
export function resetMods(h, key) {
    if (key !== undefined) {
        const m = slotOf(key, "vehicle.mods:reset");
        setMod(h, m.key, m.toggle ? false : -1);
        return;
    }
    for (const m of MODS)
        setMod(h, m.key, m.toggle ? false : -1);
}
function customColor(isCustom, get, set, clear, name) {
    return {
        get: (h) => (isCustom(h) ? get(h) : false),
        set: (h, v) => {
            if (v === false)
                clear(h);
            else
                set(h, ...rgb(v, `vehicle.colors.${name}`));
        },
    };
}
const COLORS = {
    primary: { get: (h) => GetVehicleColours(h)[0], set: (h, v) => SetVehicleColours(h, intOf(v, "vehicle.colors.primary"), GetVehicleColours(h)[1]) },
    secondary: { get: (h) => GetVehicleColours(h)[1], set: (h, v) => SetVehicleColours(h, GetVehicleColours(h)[0], intOf(v, "vehicle.colors.secondary")) },
    pearl: { get: (h) => GetVehicleExtraColours(h)[0], set: (h, v) => SetVehicleExtraColours(h, intOf(v, "vehicle.colors.pearl"), GetVehicleExtraColours(h)[1]) },
    wheels: { get: (h) => GetVehicleExtraColours(h)[1], set: (h, v) => SetVehicleExtraColours(h, GetVehicleExtraColours(h)[0], intOf(v, "vehicle.colors.wheels")) },
    primaryRgb: customColor((h) => Boolean(GetIsVehiclePrimaryColourCustom(h)), (h) => GetVehicleCustomPrimaryColour(h), (h, r, g, b) => SetVehicleCustomPrimaryColour(h, r, g, b), (h) => ClearVehicleCustomPrimaryColour(h), "primaryRgb"),
    secondaryRgb: customColor((h) => Boolean(GetIsVehicleSecondaryColourCustom(h)), (h) => GetVehicleCustomSecondaryColour(h), (h, r, g, b) => SetVehicleCustomSecondaryColour(h, r, g, b), (h) => ClearVehicleCustomSecondaryColour(h), "secondaryRgb"),
    interior: { get: (h) => GetVehicleInteriorColor(h), set: (h, v) => SetVehicleInteriorColor(h, intOf(v, "vehicle.colors.interior")) },
    dashboard: { get: (h) => GetVehicleDashboardColor(h), set: (h, v) => SetVehicleDashboardColor(h, intOf(v, "vehicle.colors.dashboard")) },
    xenon: { get: (h) => GetVehicleXenonLightsColor(h), set: (h, v) => SetVehicleXenonLightsColor(h, intOf(v, "vehicle.colors.xenon")) },
    xenonRgb: {
        get: (h) => {
            const [has, r, g, b] = GetVehicleXenonLightsCustomColor(h);
            return has ? [r, g, b] : false;
        },
        set: (h, v) => {
            if (v === false)
                ClearVehicleXenonLightsCustomColor(h);
            else
                SetVehicleXenonLightsCustomColor(h, ...rgb(v, "vehicle.colors.xenonRgb"));
        },
    },
    neon: { get: (h) => GetVehicleNeonLightsColour(h), set: (h, v) => SetVehicleNeonLightsColour(h, ...rgb(v, "vehicle.colors.neon")) },
    neonEnabled: {
        get: (h) => ({
            left: Boolean(IsVehicleNeonLightEnabled(h, 2)), right: Boolean(IsVehicleNeonLightEnabled(h, 1)),
            front: Boolean(IsVehicleNeonLightEnabled(h, 3)), back: Boolean(IsVehicleNeonLightEnabled(h, 0)),
        }),
        set: (h, v) => {
            if (typeof v !== "object" || v === null)
                throw new Error("vehicle.colors.neonEnabled: expected { left, right, front, back }");
            for (const [side, on] of Object.entries(v)) {
                const i = NEONS.get(side);
                if (i === undefined)
                    throw new Error(`vehicle.colors.neonEnabled: unknown side '${side}' (left, right, front, back)`);
                SetVehicleNeonLightEnabled(h, i, Boolean(on));
            }
        },
    },
    tyreSmoke: { get: (h) => GetVehicleTyreSmokeColor(h), set: (h, v) => SetVehicleTyreSmokeColor(h, ...rgb(v, "vehicle.colors.tyreSmoke")) },
    windowTint: { get: (h) => GetVehicleWindowTint(h), set: (h, v) => SetVehicleWindowTint(h, intOf(v, "vehicle.colors.windowTint")) },
    livery: { get: (h) => GetVehicleLivery(h), set: (h, v) => SetVehicleLivery(h, intOf(v, "vehicle.colors.livery")) },
    roofLivery: { get: (h) => GetVehicleRoofLivery(h), set: (h, v) => SetVehicleRoofLivery(h, intOf(v, "vehicle.colors.roofLivery")) },
};
// the indexes before the custom colours: SET_VEHICLE_COLOURS clears them
export const COLOR_ORDER = [
    "primary", "secondary", "pearl", "wheels", "primaryRgb", "secondaryRgb", "interior", "dashboard", "xenon", "xenonRgb", "neon",
    "neonEnabled", "tyreSmoke", "windowTint", "livery", "roofLivery",
];
const COLOR_BY_KEY = new Map(COLOR_ORDER.map((k) => [k, COLORS[k]]));
function colorOf(key, label) {
    const c = typeof key === "string" ? COLOR_BY_KEY.get(key) : undefined;
    if (c === undefined)
        throw new Error(`${label}: unknown key '${String(key)}'`);
    return c;
}
export const getColor = (h, key) => colorOf(key, "vehicle.colors").get(h);
export const setColor = (h, key, v) => colorOf(key, "vehicle.colors").set(h, v);
export function getColors(h) {
    return {
        primary: COLORS.primary.get(h), secondary: COLORS.secondary.get(h), pearl: COLORS.pearl.get(h), wheels: COLORS.wheels.get(h),
        primaryRgb: COLORS.primaryRgb.get(h), secondaryRgb: COLORS.secondaryRgb.get(h), interior: COLORS.interior.get(h),
        dashboard: COLORS.dashboard.get(h), xenon: COLORS.xenon.get(h), xenonRgb: COLORS.xenonRgb.get(h), neon: COLORS.neon.get(h),
        neonEnabled: COLORS.neonEnabled.get(h), tyreSmoke: COLORS.tyreSmoke.get(h), windowTint: COLORS.windowTint.get(h),
        livery: COLORS.livery.get(h), roofLivery: COLORS.roofLivery.get(h),
    };
}
export function setColors(h, t) {
    for (const k of Object.keys(t))
        colorOf(k, "colors");
    for (const k of COLOR_ORDER) {
        const v = t[k];
        if (v !== undefined)
            COLORS[k].set(h, v);
    }
}
export const DAMAGE_KEYS = ["engine", "body", "tank", "dirt", "brokenDoors", "brokenWindows", "burstTyres", "rimTyres"];
export function damageKey(key, label) {
    if (typeof key !== "string" || !DAMAGE_KEYS.includes(key))
        throw new Error(`${label}: unknown key '${String(key)}'`);
}
const DOORS = [0, 1, 2, 3, 4, 5];
const WINDOWS = [0, 1, 2, 3, 4, 5, 6, 7];
const brokenDoors = (h) => DOORS.filter((d) => IsVehicleDoorDamaged(h, d));
const brokenWindows = (h) => WINDOWS.filter((w) => !IsVehicleWindowIntact(h, w));
const burstTyres = (h) => TYRES.filter((i) => IsVehicleTyreBurst(h, i, false));
const rimsOf = (h, burst) => burst.filter((i) => IsVehicleTyreBurst(h, i, true));
const rimTyres = (h) => rimsOf(h, burstTyres(h));
const DAMAGE_READ = {
    engine: (h) => GetVehicleEngineHealth(h),
    body: (h) => GetVehicleBodyHealth(h),
    tank: (h) => GetVehiclePetrolTankHealth(h),
    dirt: (h) => GetVehicleDirtLevel(h),
    brokenDoors,
    brokenWindows,
    burstTyres,
    rimTyres,
};
/** One damage field, with only its own natives. */
export function getDamageField(h, key) {
    damageKey(key, "vehicle.damage");
    switch (key) {
        case "engine":
        case "body":
        case "tank":
        case "dirt":
        case "brokenDoors":
        case "brokenWindows":
        case "burstTyres":
        case "rimTyres":
            return DAMAGE_READ[key](h);
        default:
            throw new Error(`vehicle.damage: unknown key '${String(key)}'`);
    }
}
export function getDamage(h) {
    const burst = burstTyres(h);
    return {
        engine: DAMAGE_READ.engine(h), body: DAMAGE_READ.body(h), tank: DAMAGE_READ.tank(h), dirt: DAMAGE_READ.dirt(h),
        brokenDoors: brokenDoors(h), brokenWindows: brokenWindows(h), burstTyres: burst, rimTyres: rimsOf(h, burst),
    };
}
/**
 * A list gives the whole state of its parts: the parts missing from it are repaired. A broken door can only be
 * repaired by SET_VEHICLE_FIXED, which repairs everything: the rest of the damage is then put back.
 */
export function setDamage(h, t) {
    for (const k of Object.keys(t))
        damageKey(k, "damage");
    let base = {};
    if (t.brokenDoors !== undefined) {
        const want = indexSet(t.brokenDoors, "damage.brokenDoors");
        for (let d = 0; d <= 5; d++) {
            if (IsVehicleDoorDamaged(h, d) && !want.has(d)) {
                base = getDamage(h);
                SetVehicleFixed(h);
                break;
            }
        }
    }
    const pick = (k) => t[k] ?? base[k];
    const burst = pick("burstTyres");
    const rims = pick("rimTyres");
    if (burst !== undefined || rims !== undefined) {
        const b = indexSet(burst ?? [], "damage.burstTyres");
        const r = indexSet(rims ?? [], "damage.rimTyres");
        for (const i of TYRES) {
            if (b.has(i) || r.has(i))
                SetVehicleTyreBurst(h, i, r.has(i), 1000);
            else if (burst !== undefined && IsVehicleTyreBurst(h, i, false))
                SetVehicleTyreFixed(h, i);
        }
    }
    const windows = pick("brokenWindows");
    if (windows !== undefined) {
        const want = indexSet(windows, "damage.brokenWindows");
        for (let w = 0; w <= 7; w++) {
            if (want.has(w)) {
                if (IsVehicleWindowIntact(h, w))
                    SmashVehicleWindow(h, w);
            }
            else if (!IsVehicleWindowIntact(h, w)) {
                FixVehicleWindow(h, w);
            }
        }
    }
    const doors = pick("brokenDoors");
    if (doors !== undefined) {
        for (const d of indexSet(doors, "damage.brokenDoors")) {
            if (!IsVehicleDoorDamaged(h, d))
                SetVehicleDoorBroken(h, d, true);
        }
    }
    const engine = pick("engine");
    if (engine !== undefined)
        SetVehicleEngineHealth(h, numberOf(engine, "damage.engine"));
    const body = pick("body");
    if (body !== undefined)
        SetVehicleBodyHealth(h, numberOf(body, "damage.body"));
    const tank = pick("tank");
    if (tank !== undefined)
        SetVehiclePetrolTankHealth(h, numberOf(tank, "damage.tank"));
    const dirt = pick("dirt");
    if (dirt !== undefined)
        SetVehicleDirtLevel(h, numberOf(dirt, "damage.dirt"));
}
/** SET_VEHICLE_FIXED does nothing while the engine is destroyed: the health values go first. */
export function repairDamage(h) {
    SetVehicleEngineHealth(h, 1000);
    SetVehicleBodyHealth(h, 1000);
    SetVehiclePetrolTankHealth(h, 1000);
    SetVehicleFixed(h);
    SetVehicleDeformationFixed(h);
}
export function extraId(key, label) {
    // a JSON round trip turns the keys into strings
    const n = typeof key === "string" && key.trim() !== "" ? Number(key) : key;
    if (typeof n !== "number" || Number.isNaN(n))
        throw new Error(`${label}: invalid extra id '${String(key)}'`);
    return int(n);
}
export function getExtras(h) {
    const t = {};
    for (let id = 0; id <= 20; id++)
        if (DoesExtraExist(h, id))
            t[id] = Boolean(IsVehicleExtraTurnedOn(h, id));
    return t;
}
/** One extra: undefined when the vehicle does not have it. */
export function getExtra(h, key) {
    const id = extraId(key, "vehicle.extras");
    return DoesExtraExist(h, id) ? Boolean(IsVehicleExtraTurnedOn(h, id)) : undefined;
}
export function extraIds(h) {
    const ids = [];
    for (let id = 0; id <= 20; id++)
        if (DoesExtraExist(h, id))
            ids.push(id);
    return ids;
}
/** SET_VEHICLE_EXTRA repairs the vehicle: `keepDamage` puts the damage back (the deformation is lost). */
export function setExtras(h, t, keepDamage) {
    const saved = keepDamage ? getDamage(h) : undefined;
    for (const [k, on] of Object.entries(t)) {
        const id = extraId(k, "extras");
        if (DoesExtraExist(h, id))
            SetVehicleExtra(h, id, !on);
        else if (isDebug())
            throw new Error(`vehicle.extras: extra ${id} does not exist on this vehicle`);
    }
    if (saved !== undefined)
        setDamage(h, saved);
}
export function getDetails(h) {
    return {
        plate: (GetVehicleNumberPlateText(h) || "").trim(), plateStyle: GetVehicleNumberPlateTextIndex(h),
        fuel: GetVehicleFuelLevel(h), oil: GetVehicleOilLevel(h),
    };
}
export function setDetails(h, t) {
    for (const [k, v] of Object.entries(t)) {
        if (k === "plate") {
            if (typeof v !== "string" || v.length > 8)
                throw new Error("details.plate must be a string of at most 8 characters");
            SetVehicleNumberPlateText(h, v);
        }
        else if (k === "plateStyle") {
            SetVehicleNumberPlateTextIndex(h, intOf(v, "details.plateStyle"));
        }
        else if (k === "fuel") {
            SetVehicleFuelLevel(h, numberOf(v, "details.fuel"));
        }
        else if (k === "oil") {
            SetVehicleOilLevel(h, numberOf(v, "details.oil"));
        }
        else {
            throw new Error(`details: unknown key '${k}'`);
        }
    }
}
/** The group named `name`, undefined for an unknown one. */
export const groupOf = (name) => VEHICLE_GROUPS.find((g) => g === name);
