import type { Control } from "../../shared/enums/Control.js";
import type { PadType } from "../../shared/enums/PadType.js";
export declare class Pad {
    private constructor();
    /**
     * ```
     * Returns profile setting 17.
     * ```
     *
     * `GET_ALLOW_MOVEMENT_WHILE_ZOOMED` (0xFC859E2374407556)
     */
    static get allowMovementWhileZoomed(): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     *
     * `DISABLE_ALL_CONTROL_ACTIONS` (0x5F4B6931816E599B)
     */
    static disableAllControlActions(padIndex: number): void;
    /**
     * [Control values and meaning](https://docs.fivem.net/docs/game-references/controls/#controls)
     *
     * Example: `CONTROLS::DISABLE_CONTROL_ACTION(2, 19, true)` disables the switching UI from appearing both when using a keyboard and Xbox 360 controller. Needs to be executed each frame.
     * Control group 1 and 0 gives the same results as 2. Same results for all players.
     *
     * `DISABLE_CONTROL_ACTION` (0xFE99B66D079CF6BC)
     */
    static disableControlAction(padIndex: number, control: Control | (number & {}), disable: boolean): void;
    /**
     * `DISABLE_INPUT_GROUP` (0x7F4724035FDCA1DD)
     */
    static disableInputGroup(padIndex: number): void;
    /**
     * ```cpp
     * enum ePadType {
     *   PLAYER_CONTROL = 0,
     *   CAMERA_CONTROL = 1,
     *   FRONTEND_CONTRO = 2
     * };
     * ```
     * @param padIndex The control system instance to use.
     *
     * `ENABLE_ALL_CONTROL_ACTIONS` (0xA5FFE9B05F199DE7)
     */
    static enableAllControlActions(padIndex: PadType | (number & {})): void;
    /**
     * ```
     * control values and meaning: github.com/crosire/scripthookvdotnet/blob/dev_v3/source/scripting/Control.cs
     * and
     * https://docs.fivem.net/game-references/controls/
     * 0, 1 and 2 used in the scripts.
     * Control values from the decompiled scripts:
     * 0,1,2,3,4,5,6,8,9,10,11,14,15,16,17,19,21,22,24,25,26,30,31,32,33,34,35,36,
     * 37,44,46,47,59,60,65,68,69,70,71,72,73,74,75,76,79,80,81,82,86,95,98,99,100
     * ,101,114,140,141,143,172,173,174,175,176,177,178,179,180,181,187,188,189,19
     * 0,195,196,197,198,199,201,202,203,204,205,206,207,208,209,210,217,218,219,2
     * 20,221,225,228,229,230,231,234,235,236,237,238,239,240,241,242,245,246,257,
     * 261,262,263,264,286,287,288,289,337,338,339,340,341,342,343
     * INPUTGROUP_MOVE
     * INPUTGROUP_LOOK
     * INPUTGROUP_WHEEL
     * INPUTGROUP_CELLPHONE_NAVIGATE
     * INPUTGROUP_CELLPHONE_NAVIGATE_UD
     * INPUTGROUP_CELLPHONE_NAVIGATE_LR
     * INPUTGROUP_FRONTEND_DPAD_ALL
     * INPUTGROUP_FRONTEND_DPAD_UD
     * INPUTGROUP_FRONTEND_DPAD_LR
     * INPUTGROUP_FRONTEND_LSTICK_ALL
     * INPUTGROUP_FRONTEND_RSTICK_ALL
     * INPUTGROUP_FRONTEND_GENERIC_UD
     * INPUTGROUP_FRONTEND_GENERIC_LR
     * INPUTGROUP_FRONTEND_GENERIC_ALL
     * INPUTGROUP_FRONTEND_BUMPERS
     * INPUTGROUP_FRONTEND_TRIGGERS
     * INPUTGROUP_FRONTEND_STICKS
     * INPUTGROUP_SCRIPT_DPAD_ALL
     * INPUTGROUP_SCRIPT_DPAD_UD
     * INPUTGROUP_SCRIPT_DPAD_LR
     * INPUTGROUP_SCRIPT_LSTICK_ALL
     * INPUTGROUP_SCRIPT_RSTICK_ALL
     * INPUTGROUP_SCRIPT_BUMPERS
     * INPUTGROUP_SCRIPT_TRIGGERS
     * INPUTGROUP_WEAPON_WHEEL_CYCLE
     * INPUTGROUP_FLY
     * INPUTGROUP_SUB
     * INPUTGROUP_VEH_MOVE_ALL
     * [...]
     *
     * `ENABLE_CONTROL_ACTION` (0x351220255D64C155)
     */
    static enableControlAction(padIndex: number, control: Control | (number & {}), enable: boolean): void;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     *
     * `GET_CONTROL_GROUP_INSTRUCTIONAL_BUTTON` (0x80C2FD58D720C801)
     */
    static getControlGroupInstructionalButton(padIndex: number, controlGroup: number, p2: boolean): string;
    /**
     * ```
     * formerly called _GET_CONTROL_ACTION_NAME incorrectly
     * p2 appears to always be true.
     * p2 is unused variable in function.
     * EG:
     * GET_CONTROL_INSTRUCTIONAL_BUTTON (2, 201, 1) /*INPUT_FRONTEND_ACCEPT (e.g. Enter button)*\/
     * GET_CONTROL_INSTRUCTIONAL_BUTTON (2, 202, 1) /*INPUT_FRONTEND_CANCEL (e.g. ESC button)*\/
     * GET_CONTROL_INSTRUCTIONAL_BUTTON (2, 51, 1) /*INPUT_CONTEXT (e.g. E button)*\/
     * gtaforums.com/topic/819070-c-draw-instructional-buttons-scaleform-movie/#entry1068197378
     * 0, 1 and 2 used in the scripts. 0 is by far the most common of them.
     * ```
     *
     * `GET_CONTROL_INSTRUCTIONAL_BUTTON` (0x0499D7B09FC9B407)
     */
    static getControlInstructionalButton(padIndex: number, control: Control | (number & {}), p2: boolean): string;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `GET_CONTROL_NORMAL` (0xEC3C9B8D5327B563)
     */
    static getControlNormal(padIndex: number, control: Control | (number & {})): number;
    /**
     * ```
     * Seems to return values between -1 and 1 for controls like gas and steering.
     * ```
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `GET_CONTROL_UNBOUND_NORMAL` (0x5B84D09CEC5209C5)
     */
    static getControlUnboundNormal(padIndex: number, control: Control | (number & {})): number;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `GET_CONTROL_VALUE` (0xD95E79E8686D2C27)
     */
    static getControlValue(padIndex: number, control: Control | (number & {})): number;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `GET_DISABLED_CONTROL_NORMAL` (0x11E65974A982637C)
     */
    static getDisabledControlNormal(padIndex: number, control: Control | (number & {})): number;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `GET_DISABLED_CONTROL_UNBOUND_NORMAL` (0x4F8A26A890FD62FB)
     */
    static getDisabledControlUnboundNormal(padIndex: number, control: Control | (number & {})): number;
    /**
     * ```
     * The number of milliseconds since last padIndex registered pressed
     * ```
     *
     * `GET_TIME_SINCE_LAST_INPUT` (0xD7D22F5592AED8BA)
     */
    static getTimeSinceLastInput(padIndex: number): number;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_CONTROL_ENABLED` (0x1CEA6BFDF248E5D9)
     */
    static isControlEnabled(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * Returns whether a control was newly pressed since the last check.
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_CONTROL_JUST_PRESSED` (0x580417101DDB492F)
     */
    static isControlJustPressed(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * Returns whether a control was newly released since the last check.
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_CONTROL_JUST_RELEASED` (0x50F940259D3841E6)
     */
    static isControlJustReleased(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * Returns whether a control is currently pressed.
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_CONTROL_PRESSED` (0xF3A21BCD95725A4A)
     */
    static isControlPressed(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * Returns whether a control is currently *not* pressed.
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_CONTROL_RELEASED` (0x648EE3E7F38877DD)
     */
    static isControlReleased(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_DISABLED_CONTROL_JUST_PRESSED` (0x91AEF906BCA88877)
     */
    static isDisabledControlJustPressed(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_DISABLED_CONTROL_JUST_RELEASED` (0x305C8DCD79DA8B0F)
     */
    static isDisabledControlJustReleased(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_DISABLED_CONTROL_PRESSED` (0xE2587F8CBBD87B1D)
     */
    static isDisabledControlPressed(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `IS_DISABLED_CONTROL_RELEASED` (0xFB6C4072E9A32E92)
     */
    static isDisabledControlReleased(padIndex: number, control: Control | (number & {})): boolean;
    /**
     * `IS_LOOK_INVERTED` (0x77B612531280010D)
     */
    static get isLookInverted(): boolean;
    /**
     * ```
     * Returns profile setting 225.
     * ```
     *
     * `GET_IS_USING_ALTERNATE_DRIVEBY` (0x0F70731BACCFBB96)
     */
    static get isUsingAlternateDriveby(): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     *
     * `IS_USING_KEYBOARD` (0xA571D46727E2B718)
     */
    static isUsingKeyboard(padIndex: number): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     *
     * `IS_USING_KEYBOARD_2` (0x13337B38DB572509)
     */
    static isUsingKeyboard2(padIndex: number): boolean;
    /**
     * Returns the local player's targeting mode. See [`SET_PLAYER_TARGETING_MODE`](#\_0xB1906895227793F3).
     *
     * `GET_LOCAL_PLAYER_AIM_STATE` (0xBB41AFBBBC0A0287)
     */
    static get localPlayerAimState(): number;
    /**
     * ```
     * Same behavior as GET_LOCAL_PLAYER_AIM_STATE but only used on the PC version.
     * ```
     *
     * `GET_LOCAL_PLAYER_AIM_STATE_2` (0x59B9A7AF4C95133C)
     */
    static get localPlayerAimState2(): number;
    /**
     * ```
     * S*
     * ```
     *
     * `RESET_INPUT_MAPPING_SCHEME` (0x643ED62D5EA3BEBD)
     */
    static resetInputMappingScheme(): void;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     *
     * `SET_CONTROL_LIGHT_EFFECT_COLOR` (0x8290252FFF36ACB5)
     */
    static setControlLightEffectColor(padIndex: number, red: number, green: number, blue: number): void;
    /**
     * This is for simulating player input.
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     * @param amount An unbounded normal value.
     *
     * `SET_CONTROL_NORMAL` (0xE8A25867FBA3B05E)
     */
    static setControlNormal(padIndex: number, control: Control | (number & {}), amount: number): boolean;
    /**
     * `SET_CURSOR_LOCATION` (0xFC695459D4D0E219)
     */
    static setCursorLocation(x: number, y: number): boolean;
    /**
     * @param padIndex The control system instance to use. See [`ENABLE_ALL_CONTROL_ACTIONS`](#\_0xA5FFE9B05F199DE7).
     * @param control The [control ID](https://docs.fivem.net/docs/game-references/controls/#controls) to check.
     *
     * `SET_INPUT_EXCLUSIVE` (0xEDE476E5EE29EDB1)
     */
    static setInputExclusive(padIndex: number, control: Control | (number & {})): void;
    /**
     * ```
     * p0 always seems to be 0
     * duration in milliseconds
     * frequency should range from about 10 (slow vibration) to 255 (very fast)
     * example:
     * SET_PAD_SHAKE(0, 100, 200);
     * ```
     *
     * `SET_PAD_SHAKE` (0x48B3886C1358D0D5)
     */
    static setPadShake(padIndex: number, duration: number, frequency: number): void;
    /**
     * `SET_PLAYERPAD_SHAKES_WHEN_CONTROLLER_DISABLED` (0x798FDEB5B1575088)
     */
    static setPlayerpadShakesWhenControllerDisabled(toggle: boolean): void;
    /**
     * `STOP_PAD_SHAKE` (0x38C16A305E8CDC8D)
     */
    static stopPadShake(padIndex: number): void;
    /**
     * ```
     * Used in carsteal3 script with p0 = "Carsteal4_spycar".
     * S*
     * ```
     *
     * `SWITCH_TO_INPUT_MAPPING_SCHEME` (0x3D42B92563939375)
     */
    static switchToInputMappingScheme(name: string): boolean;
    /**
     * ```
     * Same as 0x3D42B92563939375
     *
     * S*
     * ```
     *
     * `SWITCH_TO_INPUT_MAPPING_SCHEME_2` (0x4683149ED1DDE7A1)
     */
    static switchToInputMappingScheme2(name: string): boolean;
}
