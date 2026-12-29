import { Handle } from "../../shared/handle.js";
import type { Vec3Like } from "../../shared/vector3.js";
import { type Color } from "../color-kit.js";
export interface CheckpointCreateOptions {
    /** Checkpoint type (ids shifted about +3 in build 2189: no default). */
    type: number;
    coords: Vec3Like;
    /** Where the arrow points (default `coords`). */
    next?: Vec3Like;
    /** Default 2. */
    diameter?: number;
    /** Cylinder colour, default 255, 255, 0, 127. */
    color?: Color;
    iconColor?: Color;
    /** Number / icon for types 42-44. */
    reserved?: number;
}
export declare class Checkpoint extends Handle {
    static of(h: number): Checkpoint | undefined;
    static is(v: unknown): v is Checkpoint;
    toString(): string;
    /**
     * ```
     * Creates a checkpoint. Returns the handle of the checkpoint.
     * 20/03/17 : Attention, checkpoints are already handled by the game itself, so you must not loop it like markers.
     * Parameters:
     * * type - The type of checkpoint to create. See below for a list of checkpoint types.
     * * pos1 - The position of the checkpoint.
     * * pos2 - The position of the next checkpoint to point to.
     * * diameter - The diameter of the checkpoint.
     * * color - The color of the checkpoint.
     * * reserved - Special parameter, see below for details. Usually set to 0 in the scripts.
     * Checkpoint types (prior to game build 2189):
     * 0-4---------Cylinder: 1 arrow, 2 arrow, 3 arrows, CycleArrow, Checker
     * 5-9---------Cylinder: 1 arrow, 2 arrow, 3 arrows, CycleArrow, Checker
     * 10-14-------Ring: 1 arrow, 2 arrow, 3 arrows, CycleArrow, Checker
     * 15-19-------1 arrow, 2 arrow, 3 arrows, CycleArrow, Checker
     * 20-24-------Cylinder: 1 arrow, 2 arrow, 3 arrows, CycleArrow, Checker
     * 25-29-------Cylinder: 1 arrow, 2 arrow, 3 arrows, CycleArrow, Checker
     * 30-34-------Cylinder: 1 arrow, 2 arrow, 3 arrows, CycleArrow, Checker
     * 35-38-------Ring: Airplane Up, Left, Right, UpsideDown
     * 39----------?
     * 40----------Ring: just a ring
     * 41----------?
     * 42-44-------Cylinder w/ number (uses 'reserved' parameter)
     * 45-47-------Cylinder no arrow or number
     * If using type 42-44, reserved sets number / number and shape to display
     * 0-99------------Just numbers (0-99)
     * 100-109-----------------Arrow (0-9)
     * 110-119------------Two arrows (0-9)
     * 120-129----------Three arrows (0-9)
     * 130-139----------------Circle (0-9)
     * 140-149------------CycleArrow (0-9)
     * 150-159----------------Circle (0-9)
     * 160-169----Circle  w/ pointer (0-9)
     * 170-179-------Perforated ring (0-9)
     * 180-189----------------Sphere (0-9)
     * ```
     *
     * [Checkpoint Types](https://docs.fivem.net/docs/game-references/checkpoints/) as of game build 2189
     *
     * `CREATE_CHECKPOINT` (0x0134F0835AB6BFCB)
     */
    static createNative(type_: number, posX1: number, posY1: number, posZ1: number, posX2: number, posY2: number, posZ2: number, diameter: number, red: number, green: number, blue: number, alpha: number, reserved: number): Checkpoint | undefined;
    /**
     * `DELETE_CHECKPOINT` (0xF5ED37F54CD4D52E)
     */
    delete(): void;
    /**
     * ```
     * Sets the cylinder height of the checkpoint.
     * Parameters:
     * * nearHeight - The height of the checkpoint when inside of the radius.
     * * farHeight - The height of the checkpoint when outside of the radius.
     * * radius - The radius of the checkpoint.
     * ```
     *
     * `SET_CHECKPOINT_CYLINDER_HEIGHT` (0x2707AAE9D9297D89)
     */
    setCylinderHeight(nearHeight: number, farHeight: number, radius: number): this;
    /**
     * This multiplies the height of the icon inside a checkpoint with the default height of about 2 units above the checkpoint's coordinates.
     * @param height_multiplier The multiplier for the icon height above the checkpoint's coordinates. Default is 1.0
     *
     * `SET_CHECKPOINT_ICON_HEIGHT` (0x4B5B4DA5D79F1943)
     */
    setIconHeight(height_multiplier: number): this;
    /**
     * `SET_CHECKPOINT_ICON_SCALE` (0x44621483FF966526)
     */
    setIconScale(scale: number): this;
    /**
     * ```
     * Sets the checkpoint color.
     * ```
     *
     * `SET_CHECKPOINT_RGBA` (0x7167371E8AD747F7)
     */
    setRgba(red: number, green: number, blue: number, alpha: number): this;
    /**
     * ```
     * Sets the checkpoint icon color.
     * ```
     *
     * `SET_CHECKPOINT_RGBA2` (0xB9EA40907C680580)
     */
    setRgba2(red: number, green: number, blue: number, alpha: number): this;
    /** Creates a checkpoint once (the game draws it). Delete it with `delete()`. */
    static create(options: CheckpointCreateOptions): Checkpoint | undefined;
    /** (write-only) Cylinder colour (SET_CHECKPOINT_RGBA). */
    set color(c: Color);
    /** (write-only) Icon colour (SET_CHECKPOINT_RGBA2). */
    set iconColor(c: Color);
}
