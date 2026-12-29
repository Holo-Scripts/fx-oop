import { fieldProxy } from "./proxy-kit.js";
import { CLOTHES, FACE, HAIR, OVERLAYS, PROPS, ammoCount, componentCount, componentList, componentTextures, getClothes, getFace, getHair, getHeadBlend, getOverlay, getOverlays, getProps, getTattoos, hash, idOf, HAIR_KEYS, HEAD_BLEND_KEYS, isHairKey, isHeadBlendKey, propCount, propList, propTextures, readComponent, readProp, setClothes, setFace, setHair, setHeadBlend, setOverlay, setOverlays, setProps, setTattoos, tattoo, weaponHash, writeComponent, writeProp, } from "./ped-kit.js";
const names = (list) => new Set(list.map(([key]) => key));
const clothesKeys = names(CLOTHES);
const propKeys = names(PROPS);
const faceKeys = names(FACE);
const overlayKeys = names(OVERLAYS);
export class PedClothesProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => [...clothesKeys],
            has: (key) => clothesKeys.has(key),
            read: (key) => readComponent(ped.handle, idOf(CLOTHES, key, "ped.clothes", "PedClothes")),
            write: (key, value) => writeComponent(ped.handle, idOf(CLOTHES, key, "ped.clothes", "PedClothes"), value, `ped.clothes.${key}`),
        });
    }
    /** Number of drawables of a component (in `collection` when given). */
    count(key, collection) {
        return componentCount(this.ped.handle, idOf(CLOTHES, key, "ped.clothes:count", "PedClothes"), collection);
    }
    /** Number of textures of a drawable. */
    textures(key, drawable, collection) {
        return componentTextures(this.ped.handle, idOf(CLOTHES, key, "ped.clothes:textures", "PedClothes"), drawable, collection);
    }
    /** Every drawable of a component with its collection and number of textures, what a clothing menu lists. The PS5 / Xbox Series exclusives are left out. */
    list(key) {
        return componentList(this.ped.handle, idOf(CLOTHES, key, "ped.clothes:list", "PedClothes"));
    }
    get() {
        return getClothes(this.ped.handle);
    }
    set(clothes) {
        setClothes(this.ped.handle, clothes);
        return this;
    }
    toString() {
        return `${String(this.ped)}.clothes`;
    }
}
export class PedPropsProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => [...propKeys],
            has: (key) => propKeys.has(key),
            read: (key) => readProp(ped.handle, idOf(PROPS, key, "ped.props", "PedProps")),
            write: (key, value) => writeProp(ped.handle, idOf(PROPS, key, "ped.props", "PedProps"), value, `ped.props.${key}`),
        });
    }
    count(key, collection) {
        return propCount(this.ped.handle, idOf(PROPS, key, "ped.props:count", "PedProps"), collection);
    }
    textures(key, drawable, collection) {
        return propTextures(this.ped.handle, idOf(PROPS, key, "ped.props:textures", "PedProps"), drawable, collection);
    }
    list(key) {
        return propList(this.ped.handle, idOf(PROPS, key, "ped.props:list", "PedProps"));
    }
    /** Removes one prop, or all of them. */
    clear(key) {
        const h = this.ped.handle;
        if (key === undefined)
            ClearAllPedProps(h);
        else
            ClearPedProp(h, idOf(PROPS, key, "ped.props:clear", "PedProps"));
        return this;
    }
    get() {
        return getProps(this.ped.handle);
    }
    set(props) {
        setProps(this.ped.handle, props);
        return this;
    }
    toString() {
        return `${String(this.ped)}.props`;
    }
}
export class PedFaceProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => [...faceKeys, "eyeColor"],
            has: (key) => key === "eyeColor" || faceKeys.has(key),
            read: (key) => (key === "eyeColor" ? GetPedEyeColor(ped.handle) : GetPedFaceFeature(ped.handle, idOf(FACE, key, "ped.face", "PedFaceFeatures"))),
            write: (key, value) => setFace(ped.handle, { [key]: value }),
        });
    }
    get() {
        return getFace(this.ped.handle);
    }
    set(face) {
        setFace(this.ped.handle, face);
        return this;
    }
    toString() {
        return `${String(this.ped)}.face`;
    }
}
export class PedHairProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => HAIR_KEYS.filter((key) => key !== "palette"),
            has: (key) => isHairKey(key) && key !== "palette",
            read: (key) => (key === "style" || key === "texture" || key === "collection" || key === "color" || key === "highlight" ? getHair(ped.handle)[key] : undefined),
            write: (key, value) => setHair(ped.handle, { [key]: value }),
        });
    }
    /** Number of hair styles of this model. */
    count() {
        return componentCount(this.ped.handle, HAIR);
    }
    textures(style, collection) {
        return componentTextures(this.ped.handle, HAIR, style, collection);
    }
    /** Every hair style with its collection: assignable to `ped.hair.set({ style: item.drawable, collection: item.collection })`. */
    list() {
        return componentList(this.ped.handle, HAIR);
    }
    /** Number of hair colours of the game. */
    colors() {
        return GetNumHairColors();
    }
    get() {
        return getHair(this.ped.handle);
    }
    set(hair) {
        setHair(this.ped.handle, hair);
        return this;
    }
    toString() {
        return `${String(this.ped)}.hair`;
    }
}
export class PedOverlaysProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => [...overlayKeys],
            has: (key) => overlayKeys.has(key),
            read: (key) => getOverlay(ped.handle, idOf(OVERLAYS, key, "ped.overlays", "PedOverlays")),
            write: (key, value) => setOverlay(ped.handle, idOf(OVERLAYS, key, "ped.overlays", "PedOverlays"), value, `ped.overlays.${key}`),
        });
    }
    /** Number of styles of an overlay. */
    count(key) {
        return GetPedHeadOverlayNum(idOf(OVERLAYS, key, "ped.overlays:count", "PedOverlays"));
    }
    get() {
        return getOverlays(this.ped.handle);
    }
    set(overlays) {
        setOverlays(this.ped.handle, overlays);
        return this;
    }
    toString() {
        return `${String(this.ped)}.overlays`;
    }
}
export class PedHeadBlendProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => HEAD_BLEND_KEYS,
            has: (key) => isHeadBlendKey(key),
            read: (key) => {
                const t = getHeadBlend(ped.handle);
                return t === undefined ? undefined : Reflect.get(t, key);
            },
            write: (key, value) => setHeadBlend(ped.handle, { [key]: value }),
        });
    }
    /** Undefined when the ped has no head blend. */
    get() {
        return getHeadBlend(this.ped.handle);
    }
    set(headBlend) {
        setHeadBlend(this.ped.handle, headBlend);
        return this;
    }
    toString() {
        return `${String(this.ped)}.headBlend`;
    }
}
/** ped.tattoos: decorations, by collection and overlay (hashes or names). */
export class PedTattoosProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => [],
            has: () => false,
            read: () => undefined,
            write: (key) => {
                throw new Error(`ped.tattoos: cannot assign '${key}' (use set(list))`);
            },
        });
    }
    add(collection, overlay) {
        const [c, o] = tattoo({ collection, overlay }, "ped.tattoos:add");
        AddPedDecorationFromHashes(this.ped.handle, c, o);
        return this;
    }
    remove(collection, overlay) {
        const [c, o] = tattoo({ collection, overlay }, "ped.tattoos:remove");
        const h = this.ped.handle;
        setTattoos(h, getTattoos(h).filter((t) => !(t.collection === c && t.overlay === o)));
        return this;
    }
    has(collection, overlay) {
        const [c, o] = tattoo({ collection, overlay }, "ped.tattoos:has");
        return getTattoos(this.ped.handle).some((t) => t.collection === c && t.overlay === o);
    }
    clear() {
        ClearPedDecorations(this.ped.handle);
        return this;
    }
    get() {
        return getTattoos(this.ped.handle);
    }
    /** Replaces every tattoo. */
    set(tattoos) {
        setTattoos(this.ped.handle, tattoos);
        return this;
    }
    toString() {
        return `${String(this.ped)}.tattoos`;
    }
}
const UNARMED = () => GetHashKey("WEAPON_UNARMED") | 0;
export class PedWeaponsProxy {
    ped;
    constructor(ped) {
        this.ped = ped;
        return fieldProxy(this, {
            keys: () => ["current"],
            has: (key) => key === "current",
            read: () => GetSelectedPedWeapon(ped.handle),
            write: (key, value) => {
                if (key !== "current")
                    throw new Error(`ped.weapons: no field '${key}'`);
                SetCurrentPedWeapon(ped.handle, value === undefined ? UNARMED() : weaponHash("ped.weapons.current", value), true);
            },
        });
    }
    /** Hash of the weapon in hand. Assign a name or a hash to put it in hand, undefined for bare hands. */
    give(weapon, options) {
        const h = this.ped.handle;
        const w = weaponHash("ped.weapons:give", weapon);
        if (options !== undefined && (typeof options !== "object" || options === null))
            throw new Error("ped.weapons:give: options must be a table");
        const o = options ?? {};
        GiveWeaponToPed(h, w, o.ammo === undefined ? 0 : ammoCount("ped.weapons:give", o.ammo), false, o.equip === true);
        for (const c of o.components ?? []) {
            if (typeof c !== "string" && !Number.isInteger(c))
                throw new Error("ped.weapons:give: a component must be a name or a hash");
            GiveWeaponComponentToPed(h, w, hash(c));
        }
        if (o.tint !== undefined) {
            if (!Number.isInteger(o.tint))
                throw new Error("ped.weapons:give: tint must be an integer");
            SetPedWeaponTintIndex(h, w, o.tint);
        }
        return this;
    }
    remove(weapon) {
        RemoveWeaponFromPed(this.ped.handle, weaponHash("ped.weapons:remove", weapon));
        return this;
    }
    removeAll() {
        RemoveAllPedWeapons(this.ped.handle, true);
        return this;
    }
    has(weapon) {
        return Boolean(HasPedGotWeapon(this.ped.handle, weaponHash("ped.weapons:has", weapon), false));
    }
    /** Ammo of the weapon's type (weapons of a type share it). */
    ammo(weapon) {
        return GetAmmoInPedWeapon(this.ped.handle, weaponHash("ped.weapons:ammo", weapon));
    }
    setAmmo(weapon, ammo) {
        SetPedAmmo(this.ped.handle, weaponHash("ped.weapons:setAmmo", weapon), ammoCount("ped.weapons:setAmmo", ammo));
        return this;
    }
    toString() {
        return `${String(this.ped)}.weapons`;
    }
}
