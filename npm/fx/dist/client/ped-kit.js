import { isDebug } from "../shared/logger.js";
export const OUTFIT_GROUPS = ["clothes", "props"];
// the head blend first: it resets what depends on the head
export const APPEARANCE_GROUPS = ["headBlend", "face", "head", "hair", "overlays", "tattoos"];
export const CLOTHES = [
    ["mask", 1], ["arms", 3], ["legs", 4], ["bag", 5], ["shoes", 6], ["neck", 7], ["undershirt", 8], ["armor", 9], ["decals", 10], ["top", 11],
];
export const PROPS = [["hat", 0], ["glasses", 1], ["ears", 2], ["watch", 6], ["bracelet", 7]];
export const FACE = [
    ["noseWidth", 0], ["nosePeakHeight", 1], ["nosePeakLength", 2], ["noseBoneHeight", 3], ["nosePeakLowering", 4],
    ["noseBoneTwist", 5], ["eyebrowHeight", 6], ["eyebrowDepth", 7], ["cheekBoneHeight", 8], ["cheekBoneWidth", 9],
    ["cheekWidth", 10], ["eyeOpening", 11], ["lipThickness", 12], ["jawBoneWidth", 13], ["jawBoneLength", 14],
    ["chinBoneHeight", 15], ["chinBoneLength", 16], ["chinBoneWidth", 17], ["chinDimple", 18], ["neckThickness", 19],
];
export const OVERLAYS = [
    ["blemishes", 0], ["beard", 1], ["eyebrows", 2], ["ageing", 3], ["makeup", 4], ["blush", 5], ["complexion", 6],
    ["sunDamage", 7], ["lipstick", 8], ["freckles", 9], ["chestHair", 10], ["bodyBlemishes", 11], ["moreBodyBlemishes", 12],
];
/** Native id of a key; the key may come from untyped code. */
export function idOf(list, key, label, enumName) {
    for (const [name, id] of list)
        if (name === key)
            return id;
    throw new Error(`${label}: unknown key '${key}' (see Enum.${enumName})`);
}
/** Raises on a key of a data object that is not in the list. */
export function checkKeys(list, data, label, enumName) {
    for (const key of Object.keys(data))
        idOf(list, key, label, enumName);
}
// colour type of SET_PED_HEAD_OVERLAY_COLOR: 1 hair colours, 2 makeup colours
const OVERLAY_COLOR = new Map([[1, 1], [2, 1], [10, 1], [4, 2], [5, 2], [8, 2]]);
export const HEAD = 0;
export const HAIR = 2;
export const HAIR_KEYS = ["style", "texture", "collection", "palette", "color", "highlight"];
export const HEAD_BLEND_KEYS = ["shapeFirst", "shapeSecond", "shapeThird", "skinFirst", "skinSecond", "skinThird", "shapeMix", "skinMix", "thirdMix"];
export const isHairKey = (key) => HAIR_KEYS.includes(key);
export const isHeadBlendKey = (key) => HEAD_BLEND_KEYS.includes(key);
const int = (x) => Math.trunc(x);
const isObject = (v) => typeof v === "object" && v !== null;
const isVariation = (v) => isObject(v) && "drawable" in v && typeof v.drawable === "number";
const isHeadBlend = (v) => isObject(v);
const isHair = (v) => isObject(v);
const isOverlay = (v) => isObject(v);
const isHashable = (x) => typeof x === "number" || typeof x === "string";
export const named = (c) => typeof c === "string" && c !== "";
/** A native BOOL result may come as 0 / 1. */
const yes = (r) => Boolean(r);
// the collection natives need a recent game build: without them, the global indexes are used
let collections;
/** Test-only (not exported by the package index): forgets the probed answer so a test can change which natives exist. */
export function resetCollectionsProbe() {
    collections = undefined;
}
export function hasCollections(h) {
    if (collections === undefined) {
        try {
            collections = typeof GetPedDrawableVariationCollectionName === "function";
            if (collections)
                GetPedDrawableVariationCollectionName(h, 0);
        }
        catch {
            collections = false;
        }
    }
    return collections;
}
export function variation(v, label) {
    if (typeof v === "number")
        return { drawable: v };
    if (isVariation(v))
        return v;
    throw new Error(`${label}: expected a drawable index or { drawable, texture?, collection? }, got ${String(v)}`);
}
export function readComponent(h, id) {
    const t = { drawable: GetPedDrawableVariation(h, id), texture: GetPedTextureVariation(h, id) };
    const palette = GetPedPaletteVariation(h, id);
    if (palette > 0)
        t.palette = palette;
    if (hasCollections(h)) {
        const name = GetPedDrawableVariationCollectionName(h, id);
        if (named(name)) {
            t.collection = name;
            t.drawable = GetPedDrawableVariationCollectionLocalIndex(h, id);
        }
    }
    return t;
}
export function writeComponent(h, id, input, label) {
    const v = variation(input, label);
    const d = int(v.drawable);
    const tx = int(v.texture ?? 0);
    const pal = int(v.palette ?? 0);
    const coll = v.collection;
    if (named(coll) && hasCollections(h)) {
        if (isDebug() && !yes(IsPedCollectionComponentVariationValid(h, id, coll, d, tx))) {
            throw new Error(`${label}: drawable ${d} / texture ${tx} of '${coll}' does not exist on this model`);
        }
        SetPedCollectionComponentVariation(h, id, coll, d, tx, pal);
    }
    else {
        if (isDebug() && !yes(IsPedComponentVariationValid(h, id, d, tx))) {
            throw new Error(`${label}: drawable ${d} / texture ${tx} does not exist on this model`);
        }
        SetPedComponentVariation(h, id, d, tx, pal);
    }
}
export function componentCount(h, id, coll) {
    if (named(coll) && hasCollections(h))
        return GetNumberOfPedCollectionDrawableVariations(h, id, coll);
    return GetNumberOfPedDrawableVariations(h, id);
}
export function componentTextures(h, id, drawable, coll) {
    const d = int(drawable);
    if (named(coll) && hasCollections(h))
        return GetNumberOfPedCollectionTextureVariations(h, id, coll, d);
    return GetNumberOfPedTextureVariations(h, id, d);
}
/** Every drawable of a component, as assignable values; the gen9 (PS5 / Xbox Series) exclusives are left out. */
export function componentList(h, id) {
    const out = [];
    const coll = hasCollections(h);
    const gen9 = typeof IsPedComponentVariationGen9Exclusive === "function" ? IsPedComponentVariationGen9Exclusive : undefined;
    const count = GetNumberOfPedDrawableVariations(h, id);
    for (let d = 0; d < count; d++) {
        if (coll && gen9 !== undefined && yes(gen9(h, id, d)))
            continue;
        const item = { drawable: d, textures: GetNumberOfPedTextureVariations(h, id, d) };
        if (coll) {
            const name = GetPedCollectionNameFromDrawable(h, id, d);
            if (named(name)) {
                item.collection = name;
                item.drawable = GetPedCollectionLocalIndexFromDrawable(h, id, d);
            }
        }
        out.push(item);
    }
    return out;
}
/** False when the anchor point is empty. */
export function readProp(h, id) {
    const d = GetPedPropIndex(h, id);
    if (d === -1)
        return false;
    const t = { drawable: d, texture: GetPedPropTextureIndex(h, id) };
    if (hasCollections(h)) {
        const name = GetPedPropCollectionName(h, id);
        if (named(name)) {
            t.collection = name;
            t.drawable = GetPedPropCollectionLocalIndex(h, id);
        }
    }
    return t;
}
export function propCount(h, id, coll) {
    if (named(coll) && hasCollections(h))
        return GetNumberOfPedCollectionPropDrawableVariations(h, id, coll);
    return GetNumberOfPedPropDrawableVariations(h, id);
}
export function propTextures(h, id, drawable, coll) {
    const d = int(drawable);
    if (named(coll) && hasCollections(h))
        return GetNumberOfPedCollectionPropTextureVariations(h, id, coll, d);
    return GetNumberOfPedPropTextureVariations(h, id, d);
}
export function writeProp(h, id, input, label) {
    if (input === false || input === -1) {
        ClearPedProp(h, id);
        return;
    }
    const v = variation(input, label);
    const d = int(v.drawable);
    const tx = int(v.texture ?? 0);
    const coll = v.collection;
    if (isDebug() && (d < 0 || d >= propCount(h, id, coll) || tx < 0 || tx >= propTextures(h, id, d, coll))) {
        throw new Error(`${label}: drawable ${d} / texture ${tx} does not exist on this model`);
    }
    if (named(coll) && hasCollections(h))
        SetPedCollectionPropIndex(h, id, coll, d, tx, true);
    else
        SetPedPropIndex(h, id, d, tx, true);
}
export function propList(h, id) {
    const out = [];
    const coll = hasCollections(h);
    const count = GetNumberOfPedPropDrawableVariations(h, id);
    for (let d = 0; d < count; d++) {
        const item = { drawable: d, textures: GetNumberOfPedPropTextureVariations(h, id, d) };
        if (coll) {
            const name = GetPedCollectionNameFromProp(h, id, d);
            if (named(name)) {
                item.collection = name;
                item.drawable = GetPedCollectionLocalIndexFromProp(h, id, d);
            }
        }
        out.push(item);
    }
    return out;
}
export function getClothes(h) {
    const t = {};
    for (const [key, id] of CLOTHES)
        t[key] = readComponent(h, id);
    return t;
}
export function setClothes(h, t) {
    checkKeys(CLOTHES, t, "clothes", "PedClothes");
    for (const [key, id] of CLOTHES) {
        const v = t[key];
        if (v !== undefined)
            writeComponent(h, id, v, `ped.clothes.${key}`);
    }
}
export function getProps(h) {
    const t = {};
    for (const [key, id] of PROPS)
        t[key] = readProp(h, id);
    return t;
}
export function setProps(h, t) {
    checkKeys(PROPS, t, "props", "PedProps");
    for (const [key, id] of PROPS) {
        const v = t[key];
        if (v !== undefined)
            writeProp(h, id, v, `ped.props.${key}`);
    }
}
// GET_PED_HEAD_BLEND_DATA fills a struct of 10 fields of 8 bytes (4 of padding after each): 6 ints, then 3 floats
export function getHeadBlend(h) {
    const ints = new Int32Array(20);
    const found = Citizen.invokeNative("0x2746BD9D88C5C5D0", h, ints, Citizen.returnResultAnyway());
    if (!found)
        return undefined;
    const floats = new Float32Array(ints.buffer);
    return {
        shapeFirst: ints[0], shapeSecond: ints[2], shapeThird: ints[4],
        skinFirst: ints[6], skinSecond: ints[8], skinThird: ints[10],
        shapeMix: floats[12], skinMix: floats[14], thirdMix: floats[16],
    };
}
export function setHeadBlend(h, v) {
    if (!isHeadBlend(v))
        throw new Error("headBlend: expected a table");
    for (const key of Object.keys(v)) {
        if (!isHeadBlendKey(key))
            throw new Error(`headBlend: unknown key '${key}'`);
    }
    const cur = getHeadBlend(h) ?? {};
    const n = (k) => int(v[k] ?? cur[k] ?? 0);
    const mix = (k) => v[k] ?? cur[k] ?? 0;
    SetPedHeadBlendData(h, n("shapeFirst"), n("shapeSecond"), n("shapeThird"), n("skinFirst"), n("skinSecond"), n("skinThird"), mix("shapeMix"), mix("skinMix"), mix("thirdMix"), false);
}
export function getFace(h) {
    const t = { eyeColor: GetPedEyeColor(h) };
    for (const [key, id] of FACE)
        t[key] = GetPedFaceFeature(h, id);
    return t;
}
export function setFace(h, t) {
    const entries = Object.entries(t);
    for (const [k, v] of entries) {
        if (v === undefined)
            continue;
        const id = k === "eyeColor" ? -1 : idOf(FACE, k, "face", "PedFaceFeatures");
        if (typeof v !== "number")
            throw new Error(`face.${k}: expected a number${id === -1 ? "" : " from -1.0 to 1.0"}, got ${String(v)}`);
        if (id === -1)
            SetPedEyeColor(h, int(v));
        else
            SetPedFaceFeature(h, id, v);
    }
}
export function getHair(h) {
    const c = readComponent(h, HAIR);
    const t = { style: c.drawable, color: GetPedHairColor(h), highlight: GetPedHairHighlightColor(h) };
    if (c.texture !== undefined)
        t.texture = c.texture;
    if (c.collection !== undefined)
        t.collection = c.collection;
    return t;
}
// a new hair drawable resets the tint: the colours are applied after it
export function setHair(h, input) {
    const t = typeof input === "number" ? { style: input } : input;
    if (!isHair(t))
        throw new Error("hair: expected a table");
    for (const key of Object.keys(t)) {
        if (!isHairKey(key))
            throw new Error(`hair: unknown key '${key}'`);
    }
    let color = t.color;
    let highlight = t.highlight;
    if (t.style !== undefined || t.texture !== undefined || t.collection !== undefined) {
        color ??= GetPedHairColor(h);
        highlight ??= GetPedHairHighlightColor(h);
        const cur = readComponent(h, HAIR);
        const coll = t.collection === undefined && t.style === undefined ? cur.collection : t.collection;
        const next = { drawable: t.style ?? cur.drawable, texture: t.texture ?? 0 };
        if (coll !== undefined)
            next.collection = coll;
        if (t.palette !== undefined)
            next.palette = t.palette;
        writeComponent(h, HAIR, next, "ped.hair");
    }
    if (color !== undefined || highlight !== undefined) {
        const c = int(color ?? GetPedHairColor(h));
        SetPedHairTint(h, c, int(highlight ?? GetPedHairHighlightColor(h)));
    }
}
// the natives use 255 for no overlay
export function getOverlay(h, id) {
    const [ok, value, , first, second, opacity] = GetPedHeadOverlayData(h, id);
    if (!yes(ok))
        return { style: -1, opacity: 0, color: 0, secondColor: 0 };
    return { style: value === 255 ? -1 : value, opacity, color: first, secondColor: second };
}
export function setOverlay(h, id, input, label) {
    const v = input === false ? { style: -1 } : typeof input === "number" ? { style: input } : input;
    if (!isOverlay(v))
        throw new Error(`${label}: expected a style index or { style, opacity?, color?, secondColor? }`);
    const cur = getOverlay(h, id);
    const style = int(v.style ?? cur.style);
    const opacity = v.opacity ?? (cur.style === -1 || cur.opacity === 0 ? 1 : cur.opacity);
    SetPedHeadOverlay(h, id, style === -1 ? 255 : style, opacity);
    const colorType = OVERLAY_COLOR.get(id);
    if (colorType !== undefined && (v.color !== undefined || v.secondColor !== undefined || cur.style === -1)) {
        const color = int(v.color ?? cur.color);
        SetPedHeadOverlayColor(h, id, colorType, color, int(v.secondColor ?? cur.secondColor));
    }
}
export function getOverlays(h) {
    const t = {};
    for (const [key, id] of OVERLAYS)
        t[key] = getOverlay(h, id);
    return t;
}
export function setOverlays(h, t) {
    checkKeys(OVERLAYS, t, "overlays", "PedOverlays");
    for (const [key, id] of OVERLAYS) {
        const v = t[key];
        if (v !== undefined)
            setOverlay(h, id, v, `ped.overlays.${key}`);
    }
}
export function hash(x) {
    return typeof x === "string" ? GetHashKey(x) | 0 : int(x);
}
export function getTattoos(h) {
    const raw = GetPedDecorations(h);
    const out = [];
    if (!Array.isArray(raw))
        return out;
    for (const d of raw) {
        if (Array.isArray(d) && typeof d[0] === "number" && typeof d[1] === "number")
            out.push({ collection: d[0], overlay: d[1] });
    }
    return out;
}
/** Hashes of a tattoo given as hashes or names. */
export function tattoo(v, label) {
    if (!isObject(v) || !("collection" in v) || !("overlay" in v) || !isHashable(v.collection) || !isHashable(v.overlay)) {
        throw new Error(`${label}: expected { collection, overlay }, got ${String(v)}`);
    }
    return [hash(v.collection), hash(v.overlay)];
}
export function setTattoos(h, list) {
    if (!Array.isArray(list))
        throw new Error("tattoos: expected a list of { collection, overlay }");
    const hashes = list.map((v, i) => tattoo(v, `tattoos[${i + 1}]`));
    ClearPedDecorations(h);
    for (const [c, o] of hashes)
        AddPedDecorationFromHashes(h, c, o);
}
/** The drawables are streamed in before they are put on: no ped in underwear for a few frames. */
export function preloadOutfit(h, outfit) {
    const coll = hasCollections(h);
    for (const [key, id] of CLOTHES) {
        const v = outfit.clothes?.[key];
        if (v === undefined)
            continue;
        const p = variation(v, `ped.clothes.${key}`);
        if (named(p.collection) && coll)
            SetPedCollectionPreloadVariationData(h, id, p.collection, int(p.drawable), int(p.texture ?? 0));
        else
            SetPedPreloadVariationData(h, id, int(p.drawable), int(p.texture ?? 0));
    }
    for (const [key, id] of PROPS) {
        const v = outfit.props?.[key];
        if (v === undefined || v === false || v === -1)
            continue;
        const p = variation(v, `ped.props.${key}`);
        if (named(p.collection) && coll)
            SetPedCollectionPreloadPropData(h, id, p.collection, int(p.drawable), int(p.texture ?? 0));
        else
            SetPedPreloadPropData(h, id, int(p.drawable), int(p.texture ?? 0));
    }
}
export function preloadFinished(h) {
    return yes(HasPedPreloadVariationDataFinished(h)) && yes(HasPedPreloadPropDataFinished(h));
}
export function releasePreload(h) {
    ReleasePedPreloadVariationData(h);
    ReleasePedPreloadPropData(h);
}
export function weaponHash(label, weapon) {
    const h = typeof weapon === "string" ? GetHashKey(weapon) | 0 : typeof weapon === "number" && Number.isInteger(weapon) ? weapon | 0 : undefined;
    if (h === undefined || !yes(IsWeaponValid(h)))
        throw new Error(`${label}: unknown weapon '${String(weapon)}'`);
    return h;
}
export function ammoCount(label, n) {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 0)
        throw new Error(`${label}: ammo must be a positive integer`);
    return n;
}
