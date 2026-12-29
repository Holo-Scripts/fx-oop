import type { BlipColor } from "../../shared/enums/BlipColor.js";
import type { BlipSprite } from "../../shared/enums/BlipSprite.js";
import { Handle } from "../../shared/handle.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity } from "./Entity.js";
import { Pickup } from "./Pickup.js";
import { Player } from "./Player.js";
export interface BlipCreateOptions {
    /** Point blip (ADD_BLIP_FOR_COORD). */
    coords?: Vec3Like;
    /** Entity blip (ADD_BLIP_FOR_ENTITY), red by default (see `friendly`). */
    entity?: Entity | number;
    /** Radius blip: it has no sprite, add a coord blip alongside. */
    radius?: {
        coords: Vec3Like;
        radius: number;
    };
    /** Rectangle blip. */
    area?: {
        coords: Vec3Like;
        width: number;
        height: number;
        rotation?: number;
    };
    sprite?: BlipSprite | (number & {});
    /** Also accepts an RGBA integer such as 0x3A7F3AFF. */
    color?: BlipColor | (number & {});
    scale?: number;
    /** 2 = map + minimap, 3/4 = map only, 5 = minimap only, 8 = both but not selectable. */
    display?: number;
    /** Only shown on the minimap when nearby. */
    shortRange?: boolean;
    /** 1 = no distance in the legend, 2 = distance, 7 = other players, 10 = property, 11 = owned property. */
    category?: number;
    /** SET_BLIP_AS_FRIENDLY (blue entity blip). */
    friendly?: boolean;
    /** GPS route to the blip. */
    route?: boolean;
    /** Map / legend name. */
    name?: string;
}
export declare class Blip extends Handle {
    static of(h: number): Blip | undefined;
    static is(v: unknown): v is Blip;
    toString(): string;
    /**
     * Adds a rectangular blip for the specified coordinates/area.
     *
     * It is recommended to use [SET_BLIP_ROTATION](#\_0xF87683CDF73C3F6E) and [SET_BLIP_COLOUR](#\_0x03D7FB09E75D6B7E) to make the blip not rotate along with the camera.
     *
     * By default, the blip will show as a *regular* blip with the specified color/sprite if it is outside of the minimap view.
     *
     * Example image:
     * ![minimap](https://i.imgur.com/qLbXWcQ.png)
     * ![big map](https://i.imgur.com/0j7O7Rh.png)
     *
     * (Native name is *likely* to actually be ADD_BLIP_FOR_AREA, but due to the usual reasons this can't be confirmed)
     * @param coords The coordinate of the center of the blip.
     * @param width The width of the blip.
     * @param height The height of the blip.
     *
     * `ADD_BLIP_FOR_AREA` (0xCE5D0E5E315DB238)
     */
    static addForArea(coords: Vec3Like, width: number, height: number): Blip | undefined;
    /**
     * Creates a blip for the specified coordinates. You can use `SET_BLIP_` natives to change the blip.
     * @param coords The X coordinate to create the blip on. / The Y coordinate. / The Z coordinate.
     *
     * `ADD_BLIP_FOR_COORD` (0x5A039BB0BCA604B6)
     */
    static addForCoord(coords: Vec3Like): Blip | undefined;
    /**
     * Create a blip with a radius for the specified coordinates (it doesnt create the blip sprite, so you need to use [AddBlipCoords](#\_0xC6F43D0E))
     *
     * Example image:
     * ![example](https://i.imgur.com/9hQl3DB.png)
     * @param pos The position of the blip (you can also send a vector3 instead of the bulk coordinates)
     * @param radius The number that defines the radius of the blip circle
     *
     * `ADD_BLIP_FOR_RADIUS` (0x46818D79B1F7499A)
     */
    static addForRadius(pos: Vec3Like, radius: number): Blip | undefined;
    /**
     * `ADD_TEXT_COMPONENT_SUBSTRING_BLIP_NAME` (0x80EAD8E2E1D5D52E)
     */
    addTextComponentSubstringName(): this;
    /**
     * `GET_BLIP_ALPHA` (0x970F608F0EE6C885)
     */
    get alpha(): number;
    /**
     * ```
     * Sets alpha-channel for blip color.
     * Example:
     * Blip blip = HUD::ADD_BLIP_FOR_ENTITY(entity);
     * HUD::SET_BLIP_COLOUR(blip , 3);
     * HUD::SET_BLIP_ALPHA(blip , 64);
     * ```
     *
     * `SET_BLIP_ALPHA` (0x45FF974EEE1C8734)
     */
    set alpha(alpha: number);
    /**
     * `GET_BLIP_COLOUR` (0xDF729E8D20CF7327)
     */
    get colour(): BlipColor | (number & {});
    /**
     * @param color This can be a hex color code, or a [blip color](https://docs.fivem.net/docs/game-references/blips/#blip-colors).
     *
     * `SET_BLIP_COLOUR` (0x03D7FB09E75D6B7E)
     */
    set colour(color: BlipColor | (number & {}));
    /**
     * `GET_BLIP_COORDS` (0x586AFE3FF72D996E)
     */
    get coords(): Vector3;
    /**
     * `SET_BLIP_COORDS` (0xAE2AF67E9D9AF65D)
     */
    set coords(pos: Vec3Like);
    /**
     * `DOES_BLIP_HAVE_GPS_ROUTE` (0xDD2238F57B977751)
     */
    get doesHaveGpsRoute(): boolean;
    /**
     * Finalizes a text command started with [`BEGIN_TEXT_COMMAND_SET_BLIP_NAME`](#\_0xF9113A30DE5C6670), setting the name
     * of the specified blip.
     *
     * `END_TEXT_COMMAND_SET_BLIP_NAME` (0xBC38B49BCB83BC9B)
     */
    endTextCommandSetName(): this;
    /**
     * `GET_BLIP_INFO_ID_ENTITY_INDEX` (0x4BA4E2553AFEDC2C)
     */
    get entity(): Entity | undefined;
    /**
     * `DOES_BLIP_EXIST` (0xA6DB27D19ECBB7DA)
     */
    get exists(): boolean;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `GET_CLOSEST_BLIP_OF_TYPE` (0xD484BF71050CA1EE)
     */
    static getClosestOfType(blipSprite: number): Blip | undefined;
    /**
     * Also see [`GET_NEXT_BLIP_INFO_ID`](#\_0x14F96AA50D6FBEA7) for an example.
     * @param blipSprite Sprite ID, see the [Blips Game Reference](https://docs.fivem.net/docs/game-references/blips/) for the full list.
     *
     * `GET_FIRST_BLIP_INFO_ID` (0x1BEDE233E6CD2A1F)
     */
    static getFirstInfoId(blipSprite: number): Blip | undefined;
    /**
     * @param blipSprite Sprite ID, see the [Game Reference](https://docs.fivem.net/docs/game-references/blips/) for the full list.
     *
     * `GET_NEXT_BLIP_INFO_ID` (0x14F96AA50D6FBEA7)
     */
    static getNextInfoId(blipSprite: number): Blip | undefined;
    /**
     * `HIDE_NUMBER_ON_BLIP` (0x532CFF637EF80148)
     */
    hideNumber(): this;
    /**
     * `GET_BLIP_HUD_COLOUR` (0x729B5F1EFBC0AAEE)
     */
    get hudColour(): number;
    /**
     * `GET_BLIP_INFO_ID_COORD` (0xFA7C7F0AADF25D09)
     */
    get infoIdCoord(): Vector3;
    /**
     * `GET_BLIP_INFO_ID_DISPLAY` (0x1E314167F701DC3B)
     */
    get infoIdDisplay(): number;
    /**
     * ```
     * This function is hard-coded to always return 0.
     * ```
     *
     * `GET_BLIP_INFO_ID_PICKUP_INDEX` (0x9B6786E4C03DD382)
     */
    get infoIdPickupIndex(): Pickup | undefined;
    /**
     * ```
     * Returns a value based on what the blip is attached to
     * 1 - Vehicle
     * 2 - Ped
     * 3 - Object
     * 4 - Coord
     * 5 - unk
     * 6 - Pickup
     * 7 - Radius
     * ```
     *
     * `GET_BLIP_INFO_ID_TYPE` (0xBE9B0959FFD0779B)
     */
    get infoIdType(): number;
    /**
     * `IS_BLIP_FLASHING` (0xA5E41FD83AD6CEF0)
     */
    get isFlashing(): boolean;
    /**
     * `IS_MISSION_CREATOR_BLIP` (0x26F49BF3381D933D)
     */
    get isMissionCreator(): boolean;
    /**
     * `IS_BLIP_ON_MINIMAP` (0xE41CA53051197A27)
     */
    get isOnMinimap(): boolean;
    /**
     * `IS_BLIP_SHORT_RANGE` (0xDA5F8727EB75B926)
     */
    get isShortRange(): boolean;
    /**
     * `GET_MAIN_PLAYER_BLIP_ID` (0xDCD4EC3F419D02FA)
     */
    static get mainPlayerId(): Blip | undefined;
    /**
     * `GET_NEW_SELECTED_MISSION_CREATOR_BLIP` (0x5C90988E7C8E1AF4)
     */
    static get newSelectedMissionCreator(): Blip | undefined;
    /**
     * `GET_NORTH_RADAR_BLIP` (0x3F0CF9CB7E589B88)
     */
    static get northRadar(): Blip | undefined;
    /**
     * `PULSE_BLIP` (0x742D6FD43115AF73)
     */
    pulse(): this;
    /**
     * Removes the blip from your map.
     *
     * **Note:** This function only works on the script that created the blip, if you wish to remove blips created by other scripts, see [`SET_THIS_SCRIPT_CAN_REMOVE_BLIPS_CREATED_BY_ANY_SCRIPT`](#\_0x86A652570E5F25DD).
     *
     * `REMOVE_BLIP` (0x86A652570E5F25DD)
     */
    remove(): void;
    /**
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `GET_BLIP_ROTATION` (0x003E92BA477F9D7F)
     */
    get rotation(): number;
    /**
     * ```
     * After some testing, looks like you need to use CEIL() on the rotation (vehicle/ped heading) before using it there.
     * ```
     *
     * `SET_BLIP_ROTATION` (0xF87683CDF73C3F6E)
     */
    set rotation(rotation: number);
    /**
     * Allows the user to set a blip as friendly or enemy based on the toggle.
     * @param toggle True for friendly, false for enemy
     *
     * `SET_BLIP_AS_FRIENDLY` (0x6F6F290102C02AB4)
     */
    setAsFriendly(toggle: boolean): this;
    /**
     * `SET_BLIP_AS_MISSION_CREATOR_BLIP` (0x24AC0137444F9FD5)
     */
    setAsMissionCreatorBlip(toggle: boolean): this;
    /**
     * Sets whether or not the specified blip should only be displayed when nearby, or on the minimap.
     * @param toggle True to only display the blip as 'short range', false to display the blip from a longer distance.
     *
     * `SET_BLIP_AS_SHORT_RANGE` (0xBE8BE4FE60E27B72)
     */
    setAsShortRange(toggle: boolean): this;
    /**
     * `SET_BLIP_BRIGHT` (0xB203913733F27884)
     */
    setBright(toggle: boolean): this;
    /**
     * Examples result:
     *
     * ![](https://i.imgur.com/skY6vAJ.png)
     *
     * **index:**
     *
     * ```
     * 1 = No distance shown in legend
     * 2 = Distance shown in legend
     * 7 = "Other Players" category, also shows distance in legend
     * 10 = "Property" category
     * 11 = "Owned Property" category
     * ```
     *
     * Any other value behaves like `index = 1`, `index` wraps around after 255
     *
     * Blips with categories `7`, `10` or `11` will all show under the specific categories listing in the map legend, regardless of sprite or name.
     *
     * **Legend entries**
     *
     * | index | Legend entry | Label |
     * | --- | --- | --- |
     * | 7 | Other Players | `BLIP_OTHPLYR` |
     * | 10 | Property | `BLIP_PROPCAT` |
     * | 11 | Owned Property | `BLIP_APARTCAT` |
     * @param index The category index to change to
     *
     * `SET_BLIP_CATEGORY` (0x234CDD44D996FD9A)
     */
    setCategory(index: number): this;
    /**
     * **displayId Behaviour**
     *
     * | display ID 	| Behaviour                                                   	|
     * |------------	|-------------------------------------------------------------	|
     * | 0          	| Doesn't show up, ever, anywhere.                            	|
     * | 1          	| Doesn't show up, ever, anywhere.                            	|
     * | 2          	| Shows on both main map and minimap. (Selectable on map)     	|
     * | 3          	| Shows on main map only. (Selectable on map)                 	|
     * | 4          	| Shows on main map only. (Selectable on map)                 	|
     * | 5          	| Shows on minimap only.                                      	|
     * | 6          	| Shows on both main map and minimap. (Selectable on map)     	|
     * | 7          	| Doesn't show up, ever, anywhere.                            	|
     * | 8          	| Shows on both main map and minimap. (Not selectable on map) 	|
     * | 9          	| Shows on minimap only.                                      	|
     * | 10         	| Shows on both main map and minimap. (Not selectable on map) 	|
     *
     * Anything higher than 10 seems to be exactly the same as 10.
     *
     * Rockstar seem to only use 0, 2, 3, 4, 5 and 8 in the decompiled scripts.
     *
     * `SET_BLIP_DISPLAY` (0x9029B2F3DA924928)
     */
    setDisplay(displayId: number): this;
    /**
     * ```
     * Must be toggled before being queued for animation
     * ```
     *
     * `SET_BLIP_DISPLAY_INDICATOR_ON_BLIP` (0xC4278F70131BAA6D)
     */
    setDisplayIndicatorOnBlip(toggle: boolean): this;
    /**
     * `SET_BLIP_FADE` (0x2AEE8F8390D2298C)
     */
    setFade(opacity: number, duration: number): this;
    /**
     * `SET_BLIP_FLASHES` (0xB14552383D39CE3E)
     */
    setFlashes(toggle: boolean): this;
    /**
     * `SET_BLIP_FLASHES_ALTERNATE` (0x2E8D9498C56DD0D1)
     */
    setFlashesAlternate(toggle: boolean): this;
    /**
     * Sets the interval in milliseconds before flashing the blip.
     * @param interval Interval in milliseconds before flashing the blip
     *
     * `SET_BLIP_FLASH_INTERVAL` (0xAA51DB313C010A7E)
     */
    setFlashInterval(interval: number): this;
    /**
     * Flashes blip for time in milliseconds before stopping.
     * @param duration Time in milliseconds to flash the blip before stopping
     *
     * `SET_BLIP_FLASH_TIMER` (0xD3CD6FD297AE87CC)
     */
    setFlashTimer(duration: number): this;
    /**
     * `SET_BLIP_HIDDEN_ON_LEGEND` (0x54318C915D27E4CE)
     */
    setHiddenOnLegend(toggle: boolean): this;
    /**
     * `SET_BLIP_HIGH_DETAIL` (0xE2590BC29220CEBB)
     */
    setHighDetail(toggle: boolean): this;
    /**
     * ```
     * Doesn't work if the label text of gxtEntry is >= 80.
     * ```
     *
     * `SET_BLIP_NAME_FROM_TEXT_FILE` (0xEAA0FFE120D92784)
     */
    setNameFromTextFile(gxtEntry: string): this;
    /**
     * `SET_BLIP_NAME_TO_PLAYER_NAME` (0x127DE7B20C60A6A3)
     */
    setNameToPlayerName(player: Player | number): this;
    /**
     * ```
     * See this topic for more details : gtaforums.com/topic/717612-v-scriptnative-documentation-and-research/page-35?p=1069477935
     * ```
     *
     * `SET_BLIP_PRIORITY` (0xAE9FC9EF6A9FAC79)
     */
    setPriority(priority: number): this;
    /**
     * `SET_RADAR_ZOOM_TO_BLIP` (0xF98E4B3E56AFC7B1)
     */
    setRadarZoom(zoom: number): this;
    /**
     * Enabling this on a radius blip will make it outline only.\
     * Please note that this only works on a **radius** blip (i.e. one generated using [`ADD_BLIP_FOR_RADIUS`](#\_0x46818D79B1F7499A)), not a normal blip.
     *
     * **Example result:**\
     * ![example-image](https://i.imgur.com/hS6ki7p.png)
     * @param toggle Whether to turn off or on the effect
     *
     * `SET_RADIUS_BLIP_EDGE` (0x25615540D894B814)
     */
    setRadiusEdge(toggle: boolean): this;
    /**
     * ```
     * Enable / disable showing route for the Blip-object.
     * ```
     *
     * `SET_BLIP_ROUTE` (0x4F7D8A9BFB0B43E9)
     */
    setRoute(enabled: boolean): this;
    /**
     * `SET_BLIP_ROUTE_COLOUR` (0x837155CD2F63DA09)
     */
    setRouteColour(colour: BlipColor | (number & {})): this;
    /**
     * `SET_BLIP_SCALE` (0xD38744167B2FA257)
     */
    setScale(scale: number): this;
    /**
     * See https://imgur.com/a/lLkEsMN
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `SET_BLIP_SCALE_TRANSFORMATION` (0xCD6524439909C979)
     */
    setScaleTransformation(xScale: number, yScale: number): this;
    /**
     * `SET_BLIP_SECONDARY_COLOUR` (0x14892474891E09EB)
     */
    setSecondaryColour(r_: number, g: number, b: number): this;
    /**
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `SET_BLIP_SHOW_CONE` (0x13127EC3665E8EE1)
     */
    setShowCone(toggle: boolean): this;
    /**
     * ```
     * Makes a blip go small when off the minimap.
     * SET_BLIP_AS_*
     * ```
     *
     * `SET_BLIP_SHRINK` (0x2B6D467DAB714E8D)
     */
    setShrink(toggle: boolean): this;
    /**
     * ```
     * Does not require whole number/integer rotations.
     * ```
     *
     * `SET_BLIP_SQUARED_ROTATION` (0xA8B6AFDAC320AC87)
     */
    setSquaredRotation(heading: number): this;
    /**
     * Enables or disables the blue half circle ![](https://i.imgur.com/iZes9Ec.png) around the specified blip on the left side of the blip. This is used to indicate that the player is in your crew in GTA:O. Color is changeable by using [`SET_BLIP_SECONDARY_COLOUR`](#\_0x14892474891E09EB).
     *
     * To toggle the right side of the circle use: [`SHOW_FRIEND_INDICATOR_ON_BLIP`](#\_0x23C3EB807312F01A).
     *
     * Example code result:
     * ![](https://i.imgur.com/iZ9tNWl.png)
     * @param toggle Enables or disables the half blue circle around the blip (on the left side).
     *
     * `SHOW_CREW_INDICATOR_ON_BLIP` (0xDCFB5D4DB8BF367E)
     */
    showCrewIndicator(toggle: boolean): this;
    /**
     * Highlights a blip by a half cyan circle on the right side of the blip. ![](https://i.imgur.com/FrV9M4e.png) Indicating that that player is a friend (in GTA:O). This color can not be changed.
     *
     * To toggle the left side (crew member indicator) of the half circle around the blip, use: [`SHOW_CREW_INDICATOR_ON_BLIP`](#\_0xDCFB5D4DB8BF367E).
     * @param toggle Enables or disables the half circle around the blip (on the right side of the blip).
     *
     * `SHOW_FRIEND_INDICATOR_ON_BLIP` (0x23C3EB807312F01A)
     */
    showFriendIndicator(toggle: boolean): this;
    /**
     * ```
     * Adds a orange checkmark on top of a given blip handle: https://imgur.com/a/aw5OTMF
     * _SHOW_FRIEND_INDICATOR_ON_BLIP* - _SHOW_HEADING_INDICATOR_ON_BLIP*
     * ```
     *
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `SHOW_HAS_COMPLETED_INDICATOR_ON_BLIP` (0xCAC2031EBF79B1A8)
     */
    showHasCompletedIndicator(toggle: boolean): this;
    /**
     * ```
     * Adds the GTA: Online player heading indicator to a blip.
     * ```
     *
     * `SHOW_HEADING_INDICATOR_ON_BLIP` (0x5FBCA48327B914DF)
     */
    showHeadingIndicator(toggle: boolean): this;
    /**
     * `SHOW_HEIGHT_ON_BLIP` (0x75A16C3DA34F1245)
     */
    showHeight(toggle: boolean): this;
    /**
     * `SHOW_NUMBER_ON_BLIP` (0xA3C0B359DCB848B6)
     */
    showNumber(number: number): this;
    /**
     * Toggles a cyan outline around the blip.
     *
     * Color can be changed with [`SET_BLIP_SECONDARY_COLOUR`](#\_0x14892474891E09EB). Enabling this circle will override the "crew" and "friend" half-circles (see [`SHOW_CREW_INDICATOR_ON_BLIP`](#\_0xDCFB5D4DB8BF367E) and [`SHOW_FRIEND_INDICATOR_ON_BLIP`](#\_0x23C3EB807312F01A)).
     * @param toggle Enables or disables the outline.
     *
     * `SHOW_OUTLINE_INDICATOR_ON_BLIP` (0xB81656BC81FE24D1)
     */
    showOutlineIndicator(toggle: boolean): this;
    /**
     * ```
     * Adds a green checkmark on top of a blip.
     * ```
     *
     * `SHOW_TICK_ON_BLIP` (0x74513EA3E505181E)
     */
    showTick(toggle: boolean): this;
    /**
     * Gets the sprite id of the specified blip. Blip sprite ids and images can be found [here](https://docs.fivem.net/docs/game-references/blips/).
     *
     * `GET_BLIP_SPRITE` (0x1FC877464A04FC4F)
     */
    get sprite(): BlipSprite | (number & {});
    /**
     * Sets the displayed sprite for a specific blip.
     *
     * There's a [list of sprites](https://docs.fivem.net/game-references/blips/) on the FiveM documentation site.
     * @param spriteId The sprite ID to set.
     *
     * `SET_BLIP_SPRITE` (0xDF735600A4696DAF)
     */
    set sprite(spriteId: BlipSprite | (number & {}));
    /** Creates a blip and applies the usual settings in the right order. Exactly one anchor: coords, entity, radius or area. */
    static create(options: BlipCreateOptions): Blip | undefined;
    /** (write-only) Map / legend name (BEGIN_TEXT_COMMAND_SET_BLIP_NAME sequence). */
    set name(name: string);
}
