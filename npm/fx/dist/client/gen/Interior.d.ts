import { Handle } from "../../shared/handle.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
export declare class Interior extends Handle {
    static of(h: number): Interior | undefined;
    static is(v: unknown): v is Interior;
    toString(): string;
    /**
     * ```
     * More info: http://gtaforums.com/topic/836367-adding-props-to-interiors/
     * ```
     *
     * `ACTIVATE_INTERIOR_ENTITY_SET` (0x55E86AF2712B36A1)
     */
    activateEntitySet(entitySetName: string): this;
    /**
     * ```
     * Does something similar to INTERIOR::DISABLE_INTERIOR
     * ```
     *
     * `CAP_INTERIOR` (0xD9175F941610DB54)
     */
    cap(toggle: boolean): this;
    /**
     * `CLEAR_ROOM_FOR_GAME_VIEWPORT` (0x23B59D8912F94246)
     */
    static clearRoomForGameViewport(): void;
    /**
     * `DEACTIVATE_INTERIOR_ENTITY_SET` (0x420BD37289EEE162)
     */
    deactivateEntitySet(entitySetName: string): this;
    /**
     * ```
     * Example:
     * This removes the interior from the strip club and when trying to walk inside the player just falls:
     * INTERIOR::DISABLE_INTERIOR(118018, true);
     * ```
     *
     * `DISABLE_INTERIOR` (0x6170941419D7D8EC)
     */
    disable(toggle: boolean): this;
    /**
     * ```
     * This is the native that is used to hide the exterior of GTA Online apartment buildings when you are inside an apartment.
     * ```
     *
     * `ENABLE_EXTERIOR_CULL_MODEL_THIS_FRAME` (0xA97F257D0151A6AB)
     */
    static enableExteriorCullModelThisFrame(mapObjectHash: number | string): void;
    /**
     * `ENABLE_SCRIPT_CULL_MODEL_THIS_FRAME` (0x50C375537449F369)
     */
    static enableScriptCullModelThisFrame(mapObjectHash: number | string): void;
    /**
     * `FORCE_ROOM_FOR_GAME_VIEWPORT` (0x920D853F3E17F1DA)
     */
    forceRoomForGameViewport(roomHashKey: number | string): this;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `GET_INTERIOR_FROM_PRIMARY_VIEW` (0xE7D267EC6CA966C3)
     */
    static get fromPrimaryView(): Interior | undefined;
    /**
     * ```
     * Returns interior ID from specified coordinates. If coordinates are outside, then it returns 0.
     * Example for VB.NET
     * Dim interiorID As Integer = Native.Function.Call(Of Integer)(Hash.GET_INTERIOR_AT_COORDS, X, Y, Z)
     * ```
     *
     * `GET_INTERIOR_AT_COORDS` (0xB0F7F8663821D9C3)
     */
    static getAtCoords(coords: Vec3Like): Interior | undefined;
    /**
     * ```
     * Returns the interior ID representing the requested interior at that location (if found?). The supplied interior string is not the same as the one used to load the interior.
     * Use: INTERIOR::UNPIN_INTERIOR(INTERIOR::GET_INTERIOR_AT_COORDS_WITH_TYPE(x, y, z, interior))
     * Interior types include: "V_Michael", "V_Franklins", "V_Franklinshouse", etc.. you can find them in the scripts.
     * Not a very useful native as you could just use GET_INTERIOR_AT_COORDS instead and get the same result, without even having to specify the interior type.
     * ```
     *
     * `GET_INTERIOR_AT_COORDS_WITH_TYPE` (0x05B7A89BD78797FC)
     */
    static getAtCoordsWithType(coords: Vec3Like, interiorType: string): Interior | undefined;
    /**
     * ```
     * Hashed version of GET_INTERIOR_AT_COORDS_WITH_TYPE
     * ```
     *
     * `GET_INTERIOR_AT_COORDS_WITH_TYPEHASH` (0xF0F77ADB9F67E79D)
     */
    static getAtCoordsWithTypehash(coords: Vec3Like, typeHash: number | string): Interior | undefined;
    /**
     * `GET_INTERIOR_ENTITIES_EXTENTS` (0x322B1192)
     */
    getEntitiesExtents(): [bbMinX: number, bbMinY: number, bbMinZ: number, bbMaxX: number, bbMaxY: number, bbMaxZ: number];
    /**
     * `GET_INTERIOR_FROM_COLLISION` (0xEC4CF9FCB29A4424)
     */
    static getFromCollision(coords: Vec3Like): Interior | undefined;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `GET_INTERIOR_LOCATION_AND_NAMEHASH` (0x252BDC06B73FA6EA)
     */
    getLocationAndNamehash(): [position: Vector3, nameHash: number];
    /**
     * `GET_OFFSET_FROM_INTERIOR_IN_WORLD_COORDS` (0x9E3B3E6D66F6E22F)
     */
    getOffsetFromInWorldCoords(coords: Vec3Like): Vector3;
    /**
     * @param portalIndex Interior portal index.
     * @param cornerIndex Portal's corner index.
     *
     * `GET_INTERIOR_PORTAL_CORNER_POSITION` (0xF772BB2C)
     */
    getPortalCornerPosition(portalIndex: number, cornerIndex: number): [posX: number, posY: number, posZ: number];
    /**
     * @param portalIndex Interior portal index.
     * @param entityIndex Portal entity index.
     *
     * `GET_INTERIOR_PORTAL_ENTITY_ARCHETYPE` (0x9A0E1700)
     */
    getPortalEntityArchetype(portalIndex: number, entityIndex: number): number;
    /**
     * @param portalIndex Interior portal index.
     *
     * `GET_INTERIOR_PORTAL_ENTITY_COUNT` (0xC68021B)
     */
    getPortalEntityCount(portalIndex: number): number;
    /**
     * @param portalIndex Interior portal index.
     * @param entityIndex Portal entity index.
     *
     * `GET_INTERIOR_PORTAL_ENTITY_FLAG` (0x9DA2E811)
     */
    getPortalEntityFlag(portalIndex: number, entityIndex: number): number;
    /**
     * @param portalIndex Interior portal index.
     * @param entityIndex Portal entity index.
     *
     * `GET_INTERIOR_PORTAL_ENTITY_POSITION` (0x9B7AB83C)
     */
    getPortalEntityPosition(portalIndex: number, entityIndex: number): [posX: number, posY: number, posZ: number];
    /**
     * @param portalIndex Interior portal index.
     * @param entityIndex Portal entity index.
     *
     * `GET_INTERIOR_PORTAL_ENTITY_ROTATION` (0x9F9CEB63)
     */
    getPortalEntityRotation(portalIndex: number, entityIndex: number): [rotX: number, rotY: number, rotZ: number, rotW: number];
    /**
     * @param portalIndex Interior portal index.
     *
     * `GET_INTERIOR_PORTAL_FLAG` (0xC74DA47C)
     */
    getPortalFlag(portalIndex: number): number;
    /**
     * @param portalIndex Interior portal index.
     *
     * `GET_INTERIOR_PORTAL_ROOM_FROM` (0xAA9C141D)
     */
    getPortalRoomFrom(portalIndex: number): number;
    /**
     * @param portalIndex Interior portal index.
     *
     * `GET_INTERIOR_PORTAL_ROOM_TO` (0x3F47F0E8)
     */
    getPortalRoomTo(portalIndex: number): number;
    /**
     * `GET_INTERIOR_POSITION` (0x77A435B0)
     */
    getPosition(): [posX: number, posY: number, posZ: number];
    /**
     * @param roomIndex Interior room index.
     *
     * `GET_INTERIOR_ROOM_EXTENTS` (0xF9E795DD)
     */
    getRoomExtents(roomIndex: number): [bbMinX: number, bbMinY: number, bbMinZ: number, bbMaxX: number, bbMaxY: number, bbMaxZ: number];
    /**
     * @param roomIndex Interior room index.
     *
     * `GET_INTERIOR_ROOM_FLAG` (0x6B7AF743)
     */
    getRoomFlag(roomIndex: number): number;
    /**
     * @param roomHash Interior room hash.
     *
     * `GET_INTERIOR_ROOM_INDEX_BY_HASH` (0xE0EE05F8)
     */
    getRoomIndexByHash(roomHash: number): number;
    /**
     * @param roomIndex Interior room index.
     *
     * `GET_INTERIOR_ROOM_NAME` (0x11755DF2)
     */
    getRoomName(roomIndex: number): string;
    /**
     * @param roomIndex Interior room index.
     *
     * `GET_INTERIOR_ROOM_TIMECYCLE` (0x82BA3F88)
     */
    getRoomTimecycle(roomIndex: number): number;
    /**
     * `GET_INTERIOR_ROTATION` (0x5A039998)
     */
    getRotation(): [rotx: number, rotY: number, rotZ: number, rotW: number];
    /**
     * ```
     * Returns the group ID of the specified interior. For example, regular interiors have group 0, subway interiors have group 1. There are a few other groups too.
     * ```
     *
     * `GET_INTERIOR_GROUP_ID` (0xE4A84ABF135EF91A)
     */
    get groupId(): number;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `GET_INTERIOR_HEADING` (0xF49B58631D9E22D9)
     */
    get heading(): number;
    /**
     * `IS_INTERIOR_CAPPED` (0x92BAC8ACF88CEC26)
     */
    get isCapped(): boolean;
    /**
     * Returns true if the collision at the specified coords is marked as being outside (false if there's an interior)
     *
     * `IS_COLLISION_MARKED_OUTSIDE` (0xEEA5AC2EDA7C33E8)
     */
    static isCollisionMarkedOutside(coords: Vec3Like): boolean;
    /**
     * `IS_INTERIOR_DISABLED` (0xBC5115A5A939DD15)
     */
    get isDisabled(): boolean;
    /**
     * `IS_INTERIOR_ENTITY_SET_ACTIVE` (0x35F7DD45E8C0A16D)
     */
    isEntitySetActive(entitySetName: string): boolean;
    /**
     * `IS_INTERIOR_READY` (0x6726BDCCC1932F0E)
     */
    get isReady(): boolean;
    /**
     * `IS_INTERIOR_SCENE` (0xBC72B5D7A1CBD54D)
     */
    static get isScene(): boolean;
    /**
     * `IS_VALID_INTERIOR` (0x26B0E73D7EAAF4D3)
     */
    get isValid(): boolean;
    /**
     * `PIN_INTERIOR_IN_MEMORY` (0x2CA429C029CCF247)
     */
    pinInMemory(): this;
    /**
     * `GET_INTERIOR_PORTAL_COUNT` (0xD05BB8B1)
     */
    get portalCount(): number;
    /**
     * `REFRESH_INTERIOR` (0x41F37C3427C75AE0)
     */
    refresh(): this;
    /**
     * ```
     * STREAMING::REQUEST_MODELS_IN_ROOM(l_13BC, "V_FIB01_cur_elev");
     * STREAMING::REQUEST_MODELS_IN_ROOM(l_13BC, "limbo");
     * STREAMING::REQUEST_MODELS_IN_ROOM(l_13BB, "V_Office_gnd_lifts");
     * STREAMING::REQUEST_MODELS_IN_ROOM(l_13BB, "limbo");
     * STREAMING::REQUEST_MODELS_IN_ROOM(l_13BC, "v_fib01_jan_elev");
     * STREAMING::REQUEST_MODELS_IN_ROOM(l_13BC, "limbo");
     * ```
     *
     * `REQUEST_MODELS_IN_ROOM` (0x8A7A40100EDFEC58)
     */
    requestModelsInRoom(roomName: string): this;
    /**
     * `GET_INTERIOR_ROOM_COUNT` (0xA2737C2C)
     */
    get roomCount(): number;
    /**
     * `GET_ROOM_KEY_FOR_GAME_VIEWPORT` (0xA6575914D2A0B450)
     */
    static get roomKeyForGameViewport(): number;
    /**
     * `SET_INTERIOR_ACTIVE` (0xE37B76C387BE28ED)
     */
    setActive(toggle: boolean): this;
    /**
     * `SET_INTERIOR_ENTITY_SET_COLOR` (0xC1F1920BAF281317)
     */
    setEntitySetColor(entitySetName: string, color: number): this;
    /**
     * Set the interior and room where the light should be active.
     * @param isPortal Attach to a portal or room
     * @param roomIndex The specific room
     *
     * `SET_LIGHT_INTERIOR` (0x1CC72443)
     */
    setLight(isPortal: boolean, roomIndex: number): this;
    /**
     * @param portalIndex Interior portal index.
     * @param cornerIndex Interior corner index.
     *
     * `SET_INTERIOR_PORTAL_CORNER_POSITION` (0x87F43553)
     */
    setPortalCornerPosition(portalIndex: number, cornerIndex: number, pos: Vec3Like): this;
    /**
     * @param portalIndex Interior portal index.
     * @param entityIndex Portal entity index.
     * @param flag New flag value.
     *
     * `SET_INTERIOR_PORTAL_ENTITY_FLAG` (0x8349CD76)
     */
    setPortalEntityFlag(portalIndex: number, entityIndex: number, flag: number): this;
    /**
     * @param portalIndex Interior portal index.
     * @param flag New flag value.
     *
     * `SET_INTERIOR_PORTAL_FLAG` (0x88B2355E)
     */
    setPortalFlag(portalIndex: number, flag: number): this;
    /**
     * @param portalIndex Interior portal index.
     * @param roomFrom New value.
     *
     * `SET_INTERIOR_PORTAL_ROOM_FROM` (0x298FC783)
     */
    setPortalRoomFrom(portalIndex: number, roomFrom: number): this;
    /**
     * @param portalIndex Interior portal index.
     * @param roomTo New value.
     *
     * `SET_INTERIOR_PORTAL_ROOM_TO` (0x58982680)
     */
    setPortalRoomTo(portalIndex: number, roomTo: number): this;
    /**
     * @param roomIndex Interior room index.
     *
     * `SET_INTERIOR_ROOM_EXTENTS` (0x4FDCF51E)
     */
    setRoomExtents(roomIndex: number, bbMin: Vec3Like, bbMax: Vec3Like): this;
    /**
     * @param roomIndex Interior room index.
     * @param flag New flag value.
     *
     * `SET_INTERIOR_ROOM_FLAG` (0x5518D60B)
     */
    setRoomFlag(roomIndex: number, flag: number): this;
    /**
     * @param roomIndex Interior room index.
     * @param timecycleHash Timecycle hash.
     *
     * `SET_INTERIOR_ROOM_TIMECYCLE` (0x31C9A848)
     */
    setRoomTimecycle(roomIndex: number, timecycleHash: number): this;
    /**
     * ```
     * Does something similar to INTERIOR::DISABLE_INTERIOR.
     * You don't fall through the floor but everything is invisible inside and looks the same as when INTERIOR::DISABLE_INTERIOR is used. Peds behaves normally inside.
     * ```
     *
     * `UNPIN_INTERIOR` (0x261CCE7EED010641)
     */
    unpin(): this;
    /** Pins the interior in memory and resolves with it once it is ready (PIN_INTERIOR_IN_MEMORY + IS_INTERIOR_READY). Release it with `unpin()`. */
    loadAsync(timeoutMs?: number): Promise<this>;
}
