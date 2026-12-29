export interface KeybindOptions {
    /** Default key: 'E', 'F5', 'LMENU'... (or a mouse / pad button name with `device`). */
    key: string;
    /** Text shown in Settings > Key Bindings > FiveM (default: the name). */
    description?: string;
    /** 'keyboard' (default), 'mouse_button', 'mouse_wheel', 'pad_digitalbutton'... */
    device?: string;
    /** Called on each press. */
    onPress?: () => void;
    /** Called on release, with the time the key was held. */
    onRelease?: (heldMs: number) => void;
    /** Called once the key has been held for `holdTime`. */
    onHold?: () => void;
    /** Milliseconds for `onHold` (default 500). */
    holdTime?: number;
}
/** A key binding. The player can change its key in the settings: `label` and `token` always show the current one. */
declare class KeyBinding {
    #private;
    readonly name: string;
    /** The +/- command pair: `+<resource>_<name>` / `-<resource>_<name>`. */
    readonly command: string;
    /** Control index of the binding (hash of the + command | 0x80000000), as read by GET_CONTROL_INSTRUCTIONAL_BUTTON. */
    readonly index: number;
    /** `~INPUT_<hash of the + command>~` (no high bit, unlike `index`): shows the bound key inside a HUD / help text. */
    readonly token: string;
    /** Set to false to stop the callbacks (menu open, player dead...); the binding stays. */
    enabled: boolean;
    private constructor();
    toString(): string;
    /** The key is held. */
    get isDown(): boolean;
    /** Key currently bound, e.g. "E" (special keys come as "b_<id>"). */
    get label(): string;
    /** Calls `fn` on each press. Returns a function that removes the handler. */
    onPress(fn: () => void): () => void;
    /** Calls `fn` on each release, with the time the key was held. Returns a function that removes the handler. */
    onRelease(fn: (heldMs: number) => void): () => void;
    /** Calls `fn` once the key has been held for `ms`, once per press. Returns a function that removes the handler. */
    onHold(ms: number, fn: () => void): () => void;
}
export { KeyBinding };
export declare class Keybind {
    private constructor();
    /**
     * Registers a key binding (REGISTER_KEY_MAPPING). The default key only applies the first time a player sees the binding:
     * FiveM then saves the player's choice under the command name, so keep `name` stable.
     * ```ts
     * const inventory = Keybind.register("inventory", { key: "I", description: "Open the inventory", onPress: () => openInventory() });
     * ```
     */
    static register(name: string, options: KeybindOptions): KeyBinding;
    /** The binding registered under this name in this resource, or undefined. */
    static get(name: string): KeyBinding | undefined;
}
