import type { Handle } from "../shared/handle.js";
import type { PedClothes } from "../shared/enums/PedClothes.js";
import type { PedFaceFeatures } from "../shared/enums/PedFaceFeatures.js";
import type { PedOverlays } from "../shared/enums/PedOverlays.js";
import type { PedProps } from "../shared/enums/PedProps.js";
import { type PedClothesData, type PedFaceData, type PedHairData, type PedHeadBlend, type PedOverlayInput, type PedOverlayRead, type PedOverlaysData, type PedPropsData, type PedTattoo, type PedVariation, type PedVariationInput, type PedVariationItem } from "./ped-kit.js";
/** ped.clothes: one component at a time. An invalid drawable or texture raises in debug mode. */
export interface PedClothesProxy {
    get mask(): PedVariation;
    set mask(v: PedVariationInput);
    get arms(): PedVariation;
    set arms(v: PedVariationInput);
    get legs(): PedVariation;
    set legs(v: PedVariationInput);
    get bag(): PedVariation;
    set bag(v: PedVariationInput);
    get shoes(): PedVariation;
    set shoes(v: PedVariationInput);
    get neck(): PedVariation;
    set neck(v: PedVariationInput);
    get undershirt(): PedVariation;
    set undershirt(v: PedVariationInput);
    get armor(): PedVariation;
    set armor(v: PedVariationInput);
    get decals(): PedVariation;
    set decals(v: PedVariationInput);
    get top(): PedVariation;
    set top(v: PedVariationInput);
}
export declare class PedClothesProxy {
    private readonly ped;
    constructor(ped: Handle);
    /** Number of drawables of a component (in `collection` when given). */
    count(key: PedClothes, collection?: string): number;
    /** Number of textures of a drawable. */
    textures(key: PedClothes, drawable: number, collection?: string): number;
    /** Every drawable of a component with its collection and number of textures, what a clothing menu lists. The PS5 / Xbox Series exclusives are left out. */
    list(key: PedClothes): PedVariationItem[];
    get(): PedClothesData;
    set(clothes: PedClothesData): this;
    toString(): string;
}
/** ped.props: one prop at a time, `false` removes it. */
export interface PedPropsProxy {
    get hat(): PedVariation | false;
    set hat(v: PedVariationInput | false);
    get glasses(): PedVariation | false;
    set glasses(v: PedVariationInput | false);
    get ears(): PedVariation | false;
    set ears(v: PedVariationInput | false);
    get watch(): PedVariation | false;
    set watch(v: PedVariationInput | false);
    get bracelet(): PedVariation | false;
    set bracelet(v: PedVariationInput | false);
}
export declare class PedPropsProxy {
    private readonly ped;
    constructor(ped: Handle);
    count(key: PedProps, collection?: string): number;
    textures(key: PedProps, drawable: number, collection?: string): number;
    list(key: PedProps): PedVariationItem[];
    /** Removes one prop, or all of them. */
    clear(key?: PedProps): this;
    get(): PedPropsData;
    set(props: PedPropsData): this;
    toString(): string;
}
/** ped.face: face features (-1.0 to 1.0) and eye colour. */
export type PedFaceFields = {
    -readonly [K in PedFaceFeatures]: number;
} & {
    eyeColor: number;
};
export interface PedFaceProxy extends PedFaceFields {
}
export declare class PedFaceProxy {
    private readonly ped;
    constructor(ped: Handle);
    get(): PedFaceData;
    set(face: PedFaceData): this;
    toString(): string;
}
/** ped.hair: style and colours. A new style keeps the colours. */
export interface PedHairProxy {
    style: number;
    texture: number;
    collection: string | undefined;
    color: number;
    highlight: number;
    /** Write only: the game offers no read for the hair palette, `get()` leaves it out. */
    set palette(v: number);
}
export declare class PedHairProxy {
    private readonly ped;
    constructor(ped: Handle);
    /** Number of hair styles of this model. */
    count(): number;
    textures(style: number, collection?: string): number;
    /** Every hair style with its collection: assignable to `ped.hair.set({ style: item.drawable, collection: item.collection })`. */
    list(): PedVariationItem[];
    /** Number of hair colours of the game. */
    colors(): number;
    get(): PedHairData;
    set(hair: PedHairData | number): this;
    toString(): string;
}
/** ped.overlays: beard, eyebrows, makeup... A number is a style, `false` removes the overlay, a partial object keeps the other values. */
export interface PedOverlaysProxy {
    get blemishes(): PedOverlayRead;
    set blemishes(v: PedOverlayInput);
    get beard(): PedOverlayRead;
    set beard(v: PedOverlayInput);
    get eyebrows(): PedOverlayRead;
    set eyebrows(v: PedOverlayInput);
    get ageing(): PedOverlayRead;
    set ageing(v: PedOverlayInput);
    get makeup(): PedOverlayRead;
    set makeup(v: PedOverlayInput);
    get blush(): PedOverlayRead;
    set blush(v: PedOverlayInput);
    get complexion(): PedOverlayRead;
    set complexion(v: PedOverlayInput);
    get sunDamage(): PedOverlayRead;
    set sunDamage(v: PedOverlayInput);
    get lipstick(): PedOverlayRead;
    set lipstick(v: PedOverlayInput);
    get freckles(): PedOverlayRead;
    set freckles(v: PedOverlayInput);
    get chestHair(): PedOverlayRead;
    set chestHair(v: PedOverlayInput);
    get bodyBlemishes(): PedOverlayRead;
    set bodyBlemishes(v: PedOverlayInput);
    get moreBodyBlemishes(): PedOverlayRead;
    set moreBodyBlemishes(v: PedOverlayInput);
}
export declare class PedOverlaysProxy {
    private readonly ped;
    constructor(ped: Handle);
    /** Number of styles of an overlay. */
    count(key: PedOverlays): number;
    get(): PedOverlaysData;
    set(overlays: PedOverlaysData): this;
    toString(): string;
}
/** ped.headBlend: the parents of a freemode ped. Assigning one value keeps the others. */
export interface PedHeadBlendProxy {
    shapeFirst: number | undefined;
    shapeSecond: number | undefined;
    shapeThird: number | undefined;
    skinFirst: number | undefined;
    skinSecond: number | undefined;
    skinThird: number | undefined;
    shapeMix: number | undefined;
    skinMix: number | undefined;
    thirdMix: number | undefined;
}
export declare class PedHeadBlendProxy {
    private readonly ped;
    constructor(ped: Handle);
    /** Undefined when the ped has no head blend. */
    get(): PedHeadBlend | undefined;
    set(headBlend: PedHeadBlend): this;
    toString(): string;
}
/** ped.tattoos: decorations, by collection and overlay (hashes or names). */
export declare class PedTattoosProxy {
    private readonly ped;
    constructor(ped: Handle);
    add(collection: number | string, overlay: number | string): this;
    remove(collection: number | string, overlay: number | string): this;
    has(collection: number | string, overlay: number | string): boolean;
    clear(): this;
    get(): PedTattoo[];
    /** Replaces every tattoo. */
    set(tattoos: PedTattoo[]): this;
    toString(): string;
}
export interface PedWeaponGiveOptions {
    /** Default 0. */
    ammo?: number;
    /** Names or hashes ("COMPONENT_AT_PI_FLSH"). */
    components?: (string | number)[];
    /** Tint index. */
    tint?: number;
    /** Put it in hand, default false. */
    equip?: boolean;
}
/**
 * ped.weapons: the weapons of the ped, by name ("WEAPON_PISTOL") or hash. An unknown weapon raises.
 * ```ts
 * ped.weapons.give("WEAPON_PISTOL", { ammo: 60, components: ["COMPONENT_AT_PI_FLSH"], equip: true });
 * console.log(ped.weapons.ammo("WEAPON_PISTOL"), ped.weapons.current);
 * ```
 */
export interface PedWeaponsProxy {
    /** Hash of the weapon in hand. Assign a name or a hash to put it in hand, undefined for bare hands. */
    get current(): number;
    set current(v: number | string | undefined);
}
export declare class PedWeaponsProxy {
    private readonly ped;
    constructor(ped: Handle);
    /** Hash of the weapon in hand. Assign a name or a hash to put it in hand, undefined for bare hands. */
    give(weapon: string | number, options?: PedWeaponGiveOptions): this;
    remove(weapon: string | number): this;
    removeAll(): this;
    has(weapon: string | number): boolean;
    /** Ammo of the weapon's type (weapons of a type share it). */
    ammo(weapon: string | number): number;
    setAmmo(weapon: string | number, ammo: number): this;
    toString(): string;
}
