import type { CellInput } from "../../shared/enums/CellInput.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Vehicle } from "./Entity.js";
export declare class Mobile {
    private constructor();
    /**
     * ```
     * This one is weird and seems to return a TRUE state regardless of whether the phone is visible on screen or tucked away.
     * I can confirm the above. This function is hard-coded to always return 1.
     * ```
     *
     * `CAN_PHONE_BE_SEEN_ON_SCREEN` (0xC4E2813898C97A4B)
     */
    static get canPhoneBeSeenOnScreen(): boolean;
    /**
     * Activates the cellphone camera. Make sure you have a mobile phone created with [`CREATE_MOBILE_PHONE`](#\_0xA4E8E696C532FBC7) or else the camera will not work.
     * @param active Toggle whether the camera should be active.
     * @param bGoFirstPerson Unused parameter.
     *
     * `CELL_CAM_ACTIVATE` (0xFDE8F069C542D126)
     */
    static cellCamActivate(active: boolean, bGoFirstPerson: boolean): void;
    /**
     * Toggles the selfie mode on the cellphone camera. Only visible when the cell phone camera is active.
     * @param toggle True to activate and false to deactivate the selfie mode.
     *
     * `CELL_CAM_ACTIVATE_SELFIE_MODE` (0x015C49A93E3E086E)
     */
    static cellCamActivateSelfieMode(toggle: boolean): void;
    /**
     * Moves the character's finger in a swiping motion when holding a cellphone in their hand through the use of the [CREATE_MOBILE_PHONE](#\_0xA4E8E696C532FBC7) native.
     *
     * ```cpp
     * enum eCellInput {
     *     CELL_INPUT_NONE = 0,
     *     CELL_INPUT_UP = 1,
     *     CELL_INPUT_DOWN = 2,
     *     CELL_INPUT_LEFT = 3,
     *     CELL_INPUT_RIGHT = 4,
     *     CELL_INPUT_SELECT = 5
     * }
     * ```
     * @param direction The direction to swipe to, refer to `eCellInput` enum.
     *
     * `CELL_CAM_MOVE_FINGER` (0x95C9E72F3D7DEC9B)
     */
    static cellCamMoveFinger(direction: CellInput | (number & {})): void;
    /**
     * @param p0 Value from -1.0 to 1.0
     *
     * `CELL_CAM_SET_DISTANCE` (0x53F4892D18EC90A4)
     */
    static cellCamSetDistance(p0: number): void;
    /**
     * @param p0 Value from -1.0 to 0.0
     *
     * `CELL_CAM_SET_HEAD_HEIGHT` (0x466DA42C89865553)
     */
    static cellCamSetHeadHeight(p0: number): void;
    /**
     * @param p0 Value from -1.0 to 1.0
     *
     * `CELL_CAM_SET_HEAD_PITCH` (0xD6ADE981781FCA09)
     */
    static cellCamSetHeadPitch(p0: number): void;
    /**
     * @param p0 Value from -1.0 to 1.0
     *
     * `CELL_CAM_SET_HEAD_ROLL` (0xF1E22DC13F5EEBAD)
     */
    static cellCamSetHeadRoll(p0: number): void;
    /**
     * @param p0 Value from -1.0 to 1.0
     *
     * `CELL_CAM_SET_HORIZONTAL_OFFSET` (0x1B0B4AEED5B9B41C)
     */
    static cellCamSetHorizontalOffset(p0: number): void;
    /**
     * ```
     * if the bool "Toggle" is "true" so the phone is lean.
     * if the bool "Toggle" is "false" so the phone is not lean.
     * ```
     *
     * `CELL_CAM_SET_LEAN` (0x44E44169EF70138E)
     */
    static cellCamSetLean(toggle: boolean): void;
    /**
     * @param p0 Value from -1.0 to 1.0
     *
     * `CELL_CAM_SET_ROLL` (0x15E69E2802C24B8D)
     */
    static cellCamSetRoll(p0: number): void;
    /**
     * @param p0 Value from 0.0 to 2.0
     *
     * `CELL_CAM_SET_VERTICAL_OFFSET` (0x3117D84EFA60F77B)
     */
    static cellCamSetVerticalOffset(p0: number): void;
    /**
     * ```
     * Creates a mobile phone of the specified type.
     * Possible phone types:
     * 0 - Default phone / Michael's phone
     * 1 - Trevor's phone
     * 2 - Franklin's phone
     * 4 - Prologue phone
     * These values represent bit flags, so a value of '3' would toggle Trevor and Franklin's phones together, causing unexpected behavior and most likely crash the game.
     * ```
     *
     * `CREATE_MOBILE_PHONE` (0xA4E8E696C532FBC7)
     */
    static createMobilePhone(phoneType: number): void;
    /**
     * ```
     * Destroys the currently active mobile phone.
     * ```
     *
     * `DESTROY_MOBILE_PHONE` (0x3BC861DF703E5097)
     */
    static destroyMobilePhone(): void;
    /**
     * `GET_MOBILE_PHONE_POSITION` (0x584FDFDA48805B86)
     */
    static getMobilePhonePosition(): Vector3;
    /**
     * `GET_MOBILE_PHONE_ROTATION` (0x1CEFB61F193070AE)
     */
    static getMobilePhoneRotation(p1: Vehicle | number): Vector3;
    /**
     * ```
     * If bool Toggle = true so the mobile is hide to screen.
     * If bool Toggle = false so the mobile is show to screen.
     * ```
     *
     * `SCRIPT_IS_MOVING_MOBILE_PHONE_OFFSCREEN` (0xF511F759238A5122)
     */
    static scriptIsMovingMobilePhoneOffscreen(toggle: boolean): void;
    /**
     * Toggles depth of field on the cellphone camera.
     * @param toggle true/false to toggle DOF.
     *
     * `SET_MOBILE_PHONE_DOF_STATE` (0x375A706A5C2FD084)
     */
    static setMobilePhoneDofState(toggle: boolean): void;
    /**
     * `SET_MOBILE_PHONE_POSITION` (0x693A5C6D6734085B)
     */
    static setMobilePhonePosition(pos: Vec3Like): void;
    /**
     * ```
     * Last parameter is unknown and always zero.
     * ```
     *
     * `SET_MOBILE_PHONE_ROTATION` (0xBB779C0CA917E865)
     */
    static setMobilePhoneRotation(rot: Vec3Like, p3: number): void;
    /**
     * ```
     * The minimum/default is 500.0f. If you plan to make it bigger set it's position as well. Also this seems to need to be called in a loop as when you close the phone the scale is reset. If not in a loop you'd need to call it everytime before you re-open the phone.
     * ```
     *
     * `SET_MOBILE_PHONE_SCALE` (0xCBDD322A73D6D932)
     */
    static setMobilePhoneScale(scale: number): void;
}
