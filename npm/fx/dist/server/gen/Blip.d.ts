import type { BlipSprite } from "../../shared/enums/BlipSprite.js";
import { Handle } from "../../shared/handle.js";
import type { Vec3Like } from "../../shared/vector3.js";
import type { Entity } from "./Entity.js";
export interface BlipCreateOptions {
    /** Point blip (ADD_BLIP_FOR_COORD). */
    coords?: Vec3Like;
    /** Entity blip (ADD_BLIP_FOR_ENTITY). */
    entity?: Entity | number;
    /** Radius blip (ADD_BLIP_FOR_RADIUS). */
    radius?: {
        coords: Vec3Like;
        radius: number;
    };
    /** Rectangle blip (ADD_BLIP_FOR_AREA). */
    area?: {
        coords: Vec3Like;
        width: number;
        height: number;
    };
    sprite?: BlipSprite | (number & {});
}
export declare class Blip extends Handle {
    static of(h: number): Blip | undefined;
    static is(v: unknown): v is Blip;
    toString(): string;
    /**
     * Adds a rectangular blip for the specified coordinates/area.
     * It is recommended to use [SET_BLIP_ROTATION](#\_0xF87683CDF73C3F6E) and [SET_BLIP_COLOUR](#\_0x03D7FB09E75D6B7E) to make the blip not rotate along with the camera.
     * By default, the blip will show as a *regular* blip with the specified color/sprite if it is outside of the minimap view.
     * (Native name is *likely* to actually be ADD_BLIP_FOR_AREA, but due to the usual reasons this can't be confirmed)
     *
     * **This is the server-side RPC native equivalent of the client native [\_ADD_BLIP_FOR_AREA](?\_0xCE5D0E5E315DB238).**
     * @param coords The coordinate of the center of the blip.
     * @param width The width of the blip.
     * @param height The height of the blip.
     *
     * `ADD_BLIP_FOR_AREA` (0x6228F159)
     */
    static addForArea(coords: Vec3Like, width: number, height: number): Blip | undefined;
    /**
     * Creates a blip for the specified coordinates. You can use `SET_BLIP_` natives to change the blip.
     *
     * **This is the server-side RPC native equivalent of the client native [ADD_BLIP_FOR_COORD](?\_0x5A039BB0BCA604B6).**
     * @param coords The X coordinate to create the blip on. / The Y coordinate. / The Z coordinate.
     *
     * `ADD_BLIP_FOR_COORD` (0xC6F43D0E)
     */
    static addForCoord(coords: Vec3Like): Blip | undefined;
    /**
     * Create a blip with a radius for the specified coordinates (it doesnt create the blip sprite, so you need to use [AddBlipCoords](#\_0xC6F43D0E))
     * Example image:
     * ![example](https://i.imgur.com/fDCmHVD.png)
     *
     * **This is the server-side RPC native equivalent of the client native [ADD_BLIP_FOR_RADIUS](?\_0x46818D79B1F7499A).**
     * @param pos The position of the blip (you can also send a vector3 instead of the bulk coordinates)
     * @param radius The number that defines the radius of the blip circle
     *
     * `ADD_BLIP_FOR_RADIUS` (0x4626756C)
     */
    static addForRadius(pos: Vec3Like, radius: number): Blip | undefined;
    /**
     * Removes the blip from your map.
     * **Note:** This function only works on the script that created the blip, if you wish to remove blips created by other scripts, see [`SET_THIS_SCRIPT_CAN_REMOVE_BLIPS_CREATED_BY_ANY_SCRIPT`](#\_0xB98236CAAECEF897).
     *
     * **This is the server-side RPC native equivalent of the client native [REMOVE_BLIP](?\_0x86A652570E5F25DD).**
     *
     * `REMOVE_BLIP` (0xD8C3C1CD)
     */
    remove(): void;
    /**
     * Sets the displayed sprite for a specific blip.
     * There's a [list of sprites](https://docs.fivem.net/docs/game-references/blips/) on the FiveM documentation site.
     *
     * **This is the server-side RPC native equivalent of the client native [SET_BLIP_SPRITE](?\_0xDF735600A4696DAF).**
     * @param spriteId The sprite ID to set.
     *
     * `SET_BLIP_SPRITE` (0x8DBBB0B9)
     */
    setSprite(spriteId: BlipSprite | (number & {})): this;
    /**
     * Creates a blip for every client (replayed to players joining later). The server only supports creating, the sprite and
     * removal: colour, scale and name are client-only. One anchor: entity, radius, area or coords.
     */
    static create(options: BlipCreateOptions): Blip | undefined;
}
