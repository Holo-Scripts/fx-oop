import { Ped } from "./Entity.js";
/** A part of a gamer tag. */
export type GamerTagPart = "name" | "crew" | "healthArmour" | "bigText" | "audio" | "usingMenu" | "passive" | "wanted" | "driver" | "coDriver" | "tagged" | "nameNearby" | "arrow" | "packages" | "rankText" | "typing";
export interface GamerTagOptions {
    /** Crew tag shown next to the name. */
    crew?: string;
    /** Parts shown (default `["name"]`). */
    parts?: readonly GamerTagPart[];
    /** Colour of the name, an `Enum.HudColours` value. */
    color?: number;
    /** Text shown above the tag. */
    bigText?: string;
}
/** A gamer tag floating over a ped. */
declare class GamerTagRef {
    #private;
    readonly id: number;
    readonly ped: Ped;
    private constructor();
    toString(): string;
    /** The tag still exists in the game. */
    get exists(): boolean;
    get name(): string;
    set name(v: string);
    get bigText(): string;
    set bigText(v: string);
    /** Wanted level shown, 0 to 5. */
    get wanted(): number;
    set wanted(v: number);
    show(...parts: GamerTagPart[]): void;
    hide(...parts: GamerTagPart[]): void;
    /** Colour of a part, an `Enum.HudColours` value. */
    setColor(part: GamerTagPart, color: number): void;
    /** Opacity of a part, 0 to 255. */
    setAlpha(part: GamerTagPart, alpha: number): void;
    /** Removes the tag (nothing happens when it is already removed). */
    remove(): void;
}
export { GamerTagRef };
export declare class GamerTag {
    private constructor();
    /** Creates a gamer tag over a ped; only its name is shown unless `parts` says otherwise. Remove it with `remove()`; they are all removed when the resource stops. */
    static create(ped: Ped, name: string, options?: GamerTagOptions): GamerTagRef;
    /** Distance up to which tags are drawn. */
    static get visibleDistance(): number | undefined;
    static set visibleDistance(d: number);
}
