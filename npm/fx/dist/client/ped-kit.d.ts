import type { PedClothes } from "../shared/enums/PedClothes.js";
import type { PedFaceFeatures } from "../shared/enums/PedFaceFeatures.js";
import type { PedOverlays } from "../shared/enums/PedOverlays.js";
import type { PedProps } from "../shared/enums/PedProps.js";
/** A drawable and its texture; a drawable of an addon or DLC pack is read as its collection and its index in it. */
export interface PedVariation {
    /** Index in `collection` when there is one, else the global index. */
    drawable: number;
    /** Default 0. */
    texture?: number;
    /** Default 0. */
    palette?: number;
    collection?: string;
}
/** An entry of `clothes.list` / `props.list`: assignable as it is. */
export interface PedVariationItem extends PedVariation {
    /** Number of textures of this drawable. */
    textures: number;
}
/** A number is a drawable with texture 0. */
export type PedVariationInput = PedVariation | number;
export type PedClothesData = {
    [K in PedClothes]?: PedVariationInput;
};
/** `false`: nothing on this anchor point. */
export type PedPropsData = {
    [K in PedProps]?: PedVariationInput | false;
};
export interface PedOutfit {
    /** Model hash: `setOutfit` raises in debug mode on another model. */
    model?: number;
    clothes?: PedClothesData;
    props?: PedPropsData;
}
export interface PedHeadBlend {
    shapeFirst?: number;
    shapeSecond?: number;
    shapeThird?: number;
    skinFirst?: number;
    skinSecond?: number;
    skinThird?: number;
    /** 0.0 (first) to 1.0 (second). */
    shapeMix?: number;
    /** 0.0 (first) to 1.0 (second). */
    skinMix?: number;
    thirdMix?: number;
}
/** Face features (-1.0 to 1.0) and eye colour. */
export type PedFaceData = {
    [K in PedFaceFeatures]?: number;
} & {
    eyeColor?: number;
};
export interface PedHairData {
    /** Hair drawable (component 2), an index in `collection` when there is one. */
    style?: number;
    texture?: number;
    collection?: string;
    color?: number;
    highlight?: number;
    palette?: number;
}
/** A head overlay. style -1: none. */
export interface PedOverlay {
    /** Default: the current style. */
    style?: number;
    /** 0.0 to 1.0. */
    opacity?: number;
    color?: number;
    secondColor?: number;
}
/** An overlay as read: every field is set. */
export interface PedOverlayRead extends PedOverlay {
    style: number;
    opacity: number;
    color: number;
    secondColor: number;
}
export type PedOverlayInput = PedOverlay | number | false;
export type PedOverlaysData = {
    [K in PedOverlays]?: PedOverlayInput;
};
/** A tattoo (decoration): collection and overlay hashes; names are accepted when applying. */
export interface PedTattoo {
    collection: number | string;
    overlay: number | string;
}
export interface PedAppearance {
    model?: number;
    /** Freemode models; undefined when the ped has no head blend. */
    headBlend?: PedHeadBlend;
    face?: PedFaceData;
    /** Component 0: the head of the non-freemode models. */
    head?: PedVariationInput;
    hair?: PedHairData;
    overlays?: PedOverlaysData;
    tattoos?: PedTattoo[];
}
export type PedOutfitGroup = "clothes" | "props";
export type PedAppearanceGroup = "headBlend" | "face" | "head" | "hair" | "overlays" | "tattoos";
export declare const OUTFIT_GROUPS: readonly PedOutfitGroup[];
export declare const APPEARANCE_GROUPS: readonly PedAppearanceGroup[];
type KeyId<K extends string> = readonly [key: K, id: number];
export declare const CLOTHES: readonly KeyId<PedClothes>[];
export declare const PROPS: readonly KeyId<PedProps>[];
export declare const FACE: readonly KeyId<PedFaceFeatures>[];
export declare const OVERLAYS: readonly KeyId<PedOverlays>[];
/** Native id of a key; the key may come from untyped code. */
export declare function idOf(list: readonly KeyId<string>[], key: string, label: string, enumName: string): number;
/** Raises on a key of a data object that is not in the list. */
export declare function checkKeys(list: readonly KeyId<string>[], data: object, label: string, enumName: string): void;
export declare const HEAD = 0;
export declare const HAIR = 2;
export declare const HAIR_KEYS: readonly string[];
export declare const HEAD_BLEND_KEYS: readonly string[];
export declare const isHairKey: (key: string) => boolean;
export declare const isHeadBlendKey: (key: string) => boolean;
export declare const named: (c: unknown) => c is string;
/** Test-only (not exported by the package index): forgets the probed answer so a test can change which natives exist. */
export declare function resetCollectionsProbe(): void;
export declare function hasCollections(h: number): boolean;
export declare function variation(v: unknown, label: string): PedVariation;
export declare function readComponent(h: number, id: number): PedVariation;
export declare function writeComponent(h: number, id: number, input: unknown, label: string): void;
export declare function componentCount(h: number, id: number, coll?: string): number;
export declare function componentTextures(h: number, id: number, drawable: number, coll?: string): number;
/** Every drawable of a component, as assignable values; the gen9 (PS5 / Xbox Series) exclusives are left out. */
export declare function componentList(h: number, id: number): PedVariationItem[];
/** False when the anchor point is empty. */
export declare function readProp(h: number, id: number): PedVariation | false;
export declare function propCount(h: number, id: number, coll?: string): number;
export declare function propTextures(h: number, id: number, drawable: number, coll?: string): number;
export declare function writeProp(h: number, id: number, input: unknown, label: string): void;
export declare function propList(h: number, id: number): PedVariationItem[];
export declare function getClothes(h: number): PedClothesData;
export declare function setClothes(h: number, t: PedClothesData): void;
export declare function getProps(h: number): PedPropsData;
export declare function setProps(h: number, t: PedPropsData): void;
export declare function getHeadBlend(h: number): PedHeadBlend | undefined;
export declare function setHeadBlend(h: number, v: unknown): void;
export declare function getFace(h: number): PedFaceData;
export declare function setFace(h: number, t: object): void;
export declare function getHair(h: number): PedHairData;
export declare function setHair(h: number, input: unknown): void;
export declare function getOverlay(h: number, id: number): PedOverlayRead;
export declare function setOverlay(h: number, id: number, input: unknown, label: string): void;
export declare function getOverlays(h: number): PedOverlaysData;
export declare function setOverlays(h: number, t: PedOverlaysData): void;
export declare function hash(x: number | string): number;
export declare function getTattoos(h: number): PedTattoo[];
/** Hashes of a tattoo given as hashes or names. */
export declare function tattoo(v: unknown, label: string): [collection: number, overlay: number];
export declare function setTattoos(h: number, list: unknown): void;
/** The drawables are streamed in before they are put on: no ped in underwear for a few frames. */
export declare function preloadOutfit(h: number, outfit: PedOutfit): void;
export declare function preloadFinished(h: number): boolean;
export declare function releasePreload(h: number): void;
export declare function weaponHash(label: string, weapon: unknown): number;
export declare function ammoCount(label: string, n: unknown): number;
export {};
