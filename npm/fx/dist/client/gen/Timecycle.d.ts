/**
 * A timecycle modifier: a named set of variables applied over the game's lighting and post effects ("scanline_cam", "NG_filmic02",
 * or one created with `Timecycle.create`). One object per name.
 * ```ts
 * const night = Timecycle.create("my_night", "NG_filmic02");
 * night.set("lightning", 0);
 * night.set("postfx_desaturation", 0.6);
 * await Timecycle.transitionAsync("my_night", 3);
 * ```
 */
declare class TimecycleModifierRef {
    #private;
    readonly name: string;
    private constructor();
    toString(): string;
    /** (read-only) */
    get exists(): boolean;
    /** Values of a variable, undefined when the modifier does not set it. */
    get(variable: string): [value1: number, value2: number] | undefined;
    /** Sets a variable of the modifier (added when missing). Applied at once when the modifier is shown. `variable` is a name of `Timecycle.vars()`, `value2` defaults to 0. */
    set(variable: string, value1: number, value2?: number): void;
    remove(variable: string): void;
    /** Every variable the modifier sets, with its two values. */
    vars(): Record<string, [value1: number, value2: number]>;
    /** A copy of the modifier under a new name. */
    clone(name: string): TimecycleModifierRef;
    /** Removes the modifier. One of the game's own comes back at the next start of the game. */
    delete(): void;
}
export { TimecycleModifierRef };
export declare class Timecycle {
    private constructor();
    /** The modifier of that name (the Lua `fx.Timecycle(name)`): one object per name, whether it exists or not. */
    static of(name: string): TimecycleModifierRef;
    /** A new modifier, empty or copied from `from`. Throws when the name is taken. */
    static create(name: string, from?: string): TimecycleModifierRef;
    /** Names of every modifier. */
    static all(): string[];
    /** Every variable a modifier can set, with its default value. */
    static vars(): Record<string, number>;
    /** Shows a modifier, like assigning `current` and `strength` (default 1). */
    static apply(name: string, strength?: number): void;
    /** Removes the modifiers shown, `current` and `extra`. */
    static clear(): void;
    /** Fades to a modifier over `seconds`, or out of the current one when `name` is undefined. Resolves at the end, rejects when another change replaces it. */
    static transitionAsync(name: string | undefined, seconds: number): Promise<void>;
    /** The modifier shown, undefined when none. Assign a name to show it, undefined to remove it. */
    static get current(): string | undefined;
    static set current(name: string | undefined);
    /** Strength of `current`, usually 0 to 1. */
    static get strength(): number;
    static set strength(v: number);
    /** A second modifier shown over `current`. Assign a name to show it, undefined to remove it. */
    static get extra(): string | undefined;
    static set extra(name: string | undefined);
}
