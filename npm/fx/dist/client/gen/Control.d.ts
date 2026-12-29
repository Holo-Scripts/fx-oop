import type { Control as ControlInput } from "../../shared/enums/Control.js";
export type ControlId = ControlInput | (number & {});
export interface ControlDisableOptions {
    /** With "all": the controls that stay enabled. */
    except?: readonly ControlId[];
    /** Control type, default 0 (PLAYER_CONTROL). */
    pad?: number;
}
export interface InstructionalButton {
    /** The key shown, several keys for one label (movement keys for instance). */
    control: ControlId | readonly ControlId[];
    label: string;
}
export declare class Control {
    private constructor();
    /**
     * Disables controls every frame until the returned function is called. Disabled controls still report through `Control.pressed` and
     * the other readers here.
     * ```ts
     * const stop = Control.disable([Enum.Control.INPUT_ATTACK, Enum.Control.INPUT_AIM]);
     * const stopAll = Control.disable("all", { except: [Enum.Control.INPUT_LOOK_LR, Enum.Control.INPUT_LOOK_UD] });
     * ```
     */
    static disable(controls: readonly ControlId[] | "all", options?: ControlDisableOptions): () => void;
    /** Whether the control is held, enabled or not. `pad` default 0. */
    static pressed(control: ControlId, pad?: number): boolean;
    /** Whether the control went down this frame, enabled or not. */
    static justPressed(control: ControlId, pad?: number): boolean;
    /** Whether the control went up this frame, enabled or not. */
    static justReleased(control: ControlId, pad?: number): boolean;
    /** Position of an axis or trigger: -1 to 1 for a stick or the mouse, 0 to 1 for a trigger. Enabled or not. */
    static value(control: ControlId, pad?: number): number;
    /**
     * Calls `fn` each time the control goes down, enabled or not; `fn` may be async, its failures are logged. For a key of the
     * resource's own, `Keybind` lets the player change it in the settings.
     */
    static onPress(control: ControlId, fn: () => unknown, pad?: number): () => void;
    /**
     * Shows the key hints at the bottom right of the screen until the returned function is called. Shown again with the keys of the pad
     * when the player switches to it. A later call replaces the hints.
     * ```ts
     * const hide = Control.instructional([
     *   { control: Enum.Control.INPUT_CONTEXT, label: "Open" },
     *   { control: [Enum.Control.INPUT_MOVE_LR, Enum.Control.INPUT_MOVE_UD], label: "Move" },
     * ]);
     * ```
     */
    static instructional(buttons: readonly InstructionalButton[]): () => void;
}
