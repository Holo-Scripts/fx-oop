import { Vector2 } from "../../shared/vector2.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
export declare class Screen {
    private constructor();
    /** Where a world position is on the screen (0..1 from the top left), undefined when the camera does not see it. */
    static fromWorld(position: Vec3Like): Vector2 | undefined;
    /** The line under a point of the screen (0..1): where it starts in the world and its direction. */
    static toWorld(x: number, y: number): [origin: Vector3, direction: Vector3];
    /** (read-only) Width of the game window, in pixels. */
    static get width(): number;
    /** (read-only) Height of the game window, in pixels. */
    static get height(): number;
    /** (read-only) */
    static get aspectRatio(): number;
    /** (read-only) Scale of the safe zone set in the settings, 0.9 to 1 (1 = the whole screen). */
    static get safeZone(): number;
    /** (read-only) The NUI cursor (0..1 from the top left), meaningful while a NUI page has the focus. */
    static get cursor(): Vector2;
}
