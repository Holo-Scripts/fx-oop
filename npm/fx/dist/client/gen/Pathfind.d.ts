import type { BlockingObjectFlags } from "../../shared/enums/BlockingObjectFlags.js";
import type { GpsSlotType } from "../../shared/enums/GpsSlotType.js";
import type { NodeFlags } from "../../shared/enums/NodeFlags.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Vehicle } from "./Entity.js";
export declare class Pathfind {
    private constructor();
    /**
     * Creates a navmesh blocking object, vehicles will avoid driving through this area.
     *
     * Only 32 blocking objects may exist at a given time and must be manually managed. See [`REMOVE_NAVMESH_BLOCKING_OBJECT`](#\_0x46399A7895957C0E) and [`onResourceStop`](https://docs.fivem.net/docs/scripting-reference/events/list/onResourceStop/)
     *
     * ```cpp
     * enum eBlockingObjectFlags {
     *     // Default Flag
     *     BLOCKING_OBJECT_DEFAULT = 0,
     *     // Blocking object will block wander paths
     *     BLOCKING_OBJECT_WANDERPATH = 1,
     *     // Blocking object will block (regular) shortest-paths
     *     BLOCKING_OBJECT_SHORTESTPATH = 2,
     *     // Blocking object will block flee paths
     *     BLOCKING_OBJECT_FLEEPATH = 4,
     *     // Blocking object will block all paths
     *     BLOCKING_OBJECT_ALLPATHS = 7,
     * }
     * ```
     * @param coords The x coordinate to create the block on. / The y coordinate. / The z coordinate.
     * @param width The width of the block.
     * @param length The length of the block.
     * @param height The height of the block.
     * @param heading The heading of object in degrees.
     * @param bPermanent A boolean indicating if the blocking object is permanent (`true`/`false`).
     * @param flags Flag for the blocking object, refer to `eBlockingObjectFlags`.
     *
     * `ADD_NAVMESH_BLOCKING_OBJECT` (0xFCD5C8E06E502F5A)
     */
    static addNavmeshBlockingObject(coords: Vec3Like, width: number, length: number, height: number, heading: number, bPermanent: boolean, flags: BlockingObjectFlags | (number & {})): number;
    /**
     * `ADD_NAVMESH_REQUIRED_REGION` (0x387EAD7EE42F6685)
     */
    static addNavmeshRequiredRegion(x: number, y: number, radius: number): void;
    /**
     * `ARE_ALL_NAVMESH_REGIONS_LOADED` (0x8415D95B194A3AEA)
     */
    static get areAllNavmeshRegionsLoaded(): boolean;
    /**
     * `ARE_NODES_LOADED_FOR_AREA` (0xF7B79A50B905A30D)
     */
    static areNodesLoadedForArea(x1: number, y1: number, x2: number, y2: number): boolean;
    /**
     * Calculates the travel distance between a set of points.
     * Doesn't seem to correlate with distance on gps sometimes.
     *
     * This function returns the value 100000.0 over long distances, seems to be a failure mode result, potentially occurring when not all path nodes are loaded into pathfind.
     *
     * `CALCULATE_TRAVEL_DISTANCE_BETWEEN_POINTS` (0xADD95C7005C4A197)
     */
    static calculateTravelDistanceBetweenPoints(coords1: Vec3Like, coords2: Vec3Like): number;
    /**
     * Clears a disabled GPS route area from a certain index previously set using [`SET_GPS_DISABLED_ZONE_AT_INDEX`](#\_0xD0BC1C6FB18EE154).
     * @param index Index of disabled zone.
     *
     * `CLEAR_GPS_DISABLED_ZONE_AT_INDEX` (0x2801D0012266DF07)
     */
    static clearGpsDisabledZoneAtIndex(index: number): void;
    /**
     * Use this if you want to completely disable a large area of navmesh.
     * For smaller areas, use [`ADD_NAVMESH_BLOCKING_OBJECT`](#\_0xFCD5C8E06E502F5A) instead.
     * @param posMin Min Coordinate.
     * @param posMax Max Coordinate.
     * @param bDisable Whether to disable the navmesh or not.
     *
     * `DISABLE_NAVMESH_IN_AREA` (0x4C8872D8CDBE1B8B)
     */
    static disableNavmeshInArea(posMin: Vec3Like, posMax: Vec3Like, bDisable: boolean): void;
    /**
     * `DOES_NAVMESH_BLOCKING_OBJECT_EXIST` (0x0EAEB0DB4B132399)
     */
    static doesNavmeshBlockingObjectExist(p0: number): boolean;
    /**
     * ```
     * p3 is 0 in the only game script occurrence (trevor3) but 1 doesn't seem to make a difference
     * distToNxJunction seems to be the distance in metres * 10.0f
     * direction:
     * 0 = This happens randomly during the drive for seemingly no reason but if you consider that this native is only used in trevor3, it seems to mean "Next frame, stop whatever's being said and tell the player the direction."
     * 1 = Route is being calculated or the player is going in the wrong direction
     * 2 = Please Proceed the Highlighted Route
     * 3 = In (distToNxJunction) Turn Left
     * 4 = In (distToNxJunction) Turn Right
     * 5 = In (distToNxJunction) Keep Straight
     * 6 = In (distToNxJunction) Turn Sharply To The Left
     * 7 = In (distToNxJunction) Turn Sharply To The Right
     * 8 = Route is being recalculated or the navmesh is confusing. This happens randomly during the drive but consistently at {2044.0358, 2996.6116, 44.9717} if you face towards the bar and the route needs you to turn right. In that particular case, it could be a bug with how the turn appears to be 270 deg. CCW instead of "right." Either way, this seems to be the engine saying "I don't know the route right now."
     * return value set to 0 always
     * ```
     *
     * `GENERATE_DIRECTIONS_TO_COORD` (0xF90125F1F79ECDF8)
     */
    static generateDirectionsToCoord(coords: Vec3Like, p3: boolean): [result: number, direction: number, vehicle: number, distToNxJunction: number];
    /**
     * ```
     * Get the closest vehicle node to a given position, unknown1 = 3.0, unknown2 = 0
     * ```
     *
     * `GET_CLOSEST_MAJOR_VEHICLE_NODE` (0x2EABE3B06F58C1BE)
     */
    static getClosestMajorVehicleNode(coords: Vec3Like, unknown1: number, unknown2: number): [result: boolean, outPosition: Vector3];
    /**
     * Finds an edge (node connection to another node) that satisfies the specified criteria.
     * @param coords position
     * @param minimumEdgeLength Minimum distance the srcNode must be from the targetNode.
     * @param minimumLaneCount Minimum number of lanes the connection must have.
     * @param onlyMajorRoads Return major roads only.
     *
     * `GET_CLOSEST_ROAD` (0x132F52BBA570FE92)
     */
    static getClosestRoad(coords: Vec3Like, minimumEdgeLength: number, minimumLaneCount: number, onlyMajorRoads: boolean): [result: boolean, srcNode: Vector3, targetNode: Vector3, laneCountForward: number, laneCountBackward: number, width: number];
    /**
     * ```
     * FYI: When falling through the map (or however you got under it) you will respawn when your player ped's height is <= -200.0 meters (I think you all know this) and when in a vehicle you will actually respawn at the closest vehicle node.
     * ----------
     * Vector3 nodePos;
     * GET_CLOSEST_VEHICLE_NODE(x,y,z,&nodePos,...)
     * p4 is either 0, 1 or 8. 1 means any path/road. 0 means node in the middle of the closest main (asphalt) road.
     * p5, p6 are always the same:
     * 0x40400000 (3.0), 0
     * p5 can also be 100.0 and p6 can be 2.5:
     * PATHFIND::GET_CLOSEST_VEHICLE_NODE(a_0, &v_5, v_9, 100.0, 2.5)
     * Known node types: simple path/asphalt road, only asphalt road, water, under the map at always the same coords.
     * The node types follows a pattern. For example, every fourth node is of the type water i.e. 3, 7, 11, 15, 19, 23, 27, 31, 35, 39... 239. Could not see any difference between nodes within certain types.
     * Starting at 2, every fourth node is under the map, always same coords.
     * Same with only asphalt road (0, 4, 8, etc) and simple path/asphalt road (1, 5, 9, etc).
     * gtaforums.com/topic/843561-pathfind-node-types
     * ```
     *
     * `GET_CLOSEST_VEHICLE_NODE` (0x240A18690AE96513)
     */
    static getClosestVehicleNode(coords: Vec3Like, nodeType: number, p5: number, p6: number): [result: boolean, outPosition: Vector3];
    /**
     * ```
     * p5, p6 and p7 seems to be about the same as p4, p5 and p6 for GET_CLOSEST_VEHICLE_NODE. p6 and/or p7 has something to do with finding a node on the same path/road and same direction(at least for this native, something to do with the heading maybe). Edit this when you find out more.
     * p5 is either 1 or 12. 1 means any path/road. 12, 8, 0 means node in the middle of the closest main (asphalt) road.
     * p6 is always 3.0
     * p7 is always 0.
     * Known node types: simple path/asphalt road, only asphalt road, water, under the map at always the same coords.
     * The node types follows a pattern. For example, every fourth node is of the type water i.e. 3, 7, 11, 15, 19, 23, 27, 31, 35, 39... 239. Could not see any difference between nodes within certain types.
     * Starting at 2, every fourth node is under the map, always same coords.
     * Same with only asphalt road (0, 4, 8, etc) and simple path/asphalt road (1, 5, 9, etc).
     * gtaforums.com/topic/843561-pathfind-node-types
     * Example of usage, moving vehicle to closest path/road:
     * Vector3 coords = ENTITY::GET_ENTITY_COORDS(playerVeh, true);
     * Vector3 closestVehicleNodeCoords;
     * float roadHeading;
     * PATHFIND::GET_CLOSEST_VEHICLE_NODE_WITH_HEADING(coords.x, coords.y, coords.z, &closestVehicleNodeCoords, &roadHeading, 1, 3, 0);
     * ENTITY::SET_ENTITY_HEADING(playerVeh, roadHeading);
     * ENTITY::SET_ENTITY_COORDS(playerVeh, closestVehicleNodeCoords.x, closestVehicleNodeCoords.y, closestVehicleNodeCoords.z, 1, 0, 0, 1);
     * VEHICLE::SET_VEHICLE_ON_GROUND_PROPERLY(playerVeh);
     * ------------------------------------------------------------------
     * C# Example (ins1de) : pastebin.com/fxtMWAHD
     * ```
     *
     * `GET_CLOSEST_VEHICLE_NODE_WITH_HEADING` (0xFF071FB798B803B0)
     */
    static getClosestVehicleNodeWithHeading(coords: Vec3Like, nodeType: number, p6: number, p7: number): [result: boolean, outPosition: Vector3, outHeading: number];
    /**
     * ```
     * Returns CGameWorldHeightMap's minimum Z among all grid nodes that intersect with the specified rectangle.
     * ```
     *
     * `GET_HEIGHTMAP_BOTTOM_Z_FOR_AREA` (0x3599D741C9AC6310)
     */
    static getHeightmapBottomZForArea(x1: number, y1: number, x2: number, y2: number): number;
    /**
     * ```
     * Returns CGameWorldHeightMap's minimum Z value at specified point (grid node).
     * ```
     *
     * `GET_HEIGHTMAP_BOTTOM_Z_FOR_POSITION` (0x336511A34F2E5185)
     */
    static getHeightmapBottomZForPosition(x: number, y: number): number;
    /**
     * ```
     * Returns CGameWorldHeightMap's maximum Z among all grid nodes that intersect with the specified rectangle.
     * ```
     *
     * `GET_HEIGHTMAP_TOP_Z_FOR_AREA` (0x8ABE8608576D9CE3)
     */
    static getHeightmapTopZForArea(x1: number, y1: number, x2: number, y2: number): number;
    /**
     * ```
     * Returns CGameWorldHeightMap's maximum Z value at specified point (grid node).
     * ```
     *
     * `GET_HEIGHTMAP_TOP_Z_FOR_POSITION` (0x29C24BFBED8AB8FB)
     */
    static getHeightmapTopZForPosition(x: number, y: number): number;
    /**
     * Gets the next zone that has been disabled using SET_GPS_DISABLED_ZONE_AT_INDEX.
     *
     * ```
     * NativeDB Removed Parameter 1: int index
     * ```
     *
     * `GET_NEXT_GPS_DISABLED_ZONE_INDEX` (0xD3A6A0EF48823A8C)
     */
    static getNextGpsDisabledZoneIndex(index: number): number;
    /**
     * `GET_NTH_CLOSEST_VEHICLE_NODE` (0xE50E52416CCF948B)
     */
    static getNthClosestVehicleNode(coords: Vec3Like, nthClosest: number, unknown1: number, unknown2: number, unknown3: number): [result: boolean, outPosition: Vector3];
    /**
     * ```
     * See gtaforums.com/topic/843561-pathfind-node-types for node type info. 0 = paved road only, 1 = any road, 3 = water
     * p10 always equal 0x40400000
     * p11 always equal 0
     * ```
     *
     * `GET_NTH_CLOSEST_VEHICLE_NODE_FAVOUR_DIRECTION` (0x45905BE8654AE067)
     */
    static getNthClosestVehicleNodeFavourDirection(coords: Vec3Like, desired: Vec3Like, nthClosest: number, nodetype: number, p10: number, p11: number): [result: boolean, outPosition: Vector3, outHeading: number];
    /**
     * ```
     * Returns the id.
     * ```
     *
     * `GET_NTH_CLOSEST_VEHICLE_NODE_ID` (0x22D7275A79FE8215)
     */
    static getNthClosestVehicleNodeId(coords: Vec3Like, nth: number, nodetype: number, p5: number, p6: number): number;
    /**
     * `GET_NTH_CLOSEST_VEHICLE_NODE_ID_WITH_HEADING` (0x6448050E9C2A7207)
     */
    static getNthClosestVehicleNodeIdWithHeading(coords: Vec3Like, nthClosest: number, p6: number, p7: number, p8: number): [result: number, outPosition: Vector3, outHeading: number];
    /**
     * Get the nth closest vehicle node with its heading and total lane count.
     * If you need specific forward and backward lane counts use [GET_CLOSEST_ROAD](#\_0x132F52BBA570FE92)
     *
     * ```cpp
     * enum eNodeFlags {
     * 	NONE = 0,
     * 	INCLUDE_SWITCHED_OFF_NODES = 1,
     * 	INCLUDE_BOAT_NODES = 2,
     * 	IGNORE_SLIPLANES = 4,
     * 	IGNORE_SWITCHED_OFF_DEAD_ENDS = 8,
     * }
     * ```
     * @param coords position
     * @param nthClosest nth closest node
     * @param searchFlags Flags used when searching for a node, see `eNodeFlags`
     * @param zMeasureMult How strongly the difference in z direction should be weighted (defaults to 3.0)
     * @param zTolerance How far apart the Z coords have to be before the zMeasureMult kicks in
     *
     * `GET_NTH_CLOSEST_VEHICLE_NODE_WITH_HEADING` (0x80CA6A8B6C094CC4)
     */
    static getNthClosestVehicleNodeWithHeading(coords: Vec3Like, nthClosest: number, searchFlags: NodeFlags | (number & {}), zMeasureMult: number, zTolerance: number): [result: boolean, outPosition: Vector3, heading: number, totalLanes: number];
    /**
     * @param posMin Min Coordinate.
     * @param posMax Max Coordinate.
     *
     * `GET_NUM_NAVMESHES_EXISTING_IN_AREA` (0x01708E8DD3FF8C65)
     */
    static getNumNavmeshesExistingInArea(posMin: Vec3Like, posMax: Vec3Like): number;
    /**
     * `GET_POINT_ON_ROAD_SIDE` (0x16F46FB18C8009E4)
     */
    static getPointOnRoadSide(coords: Vec3Like, p3: number): [result: boolean, outPosition: Vector3];
    /**
     * Native to get a position along current player GPS route using supplied slot.
     * This native was previously named `GET_GPS_WAYPOINT_ROUTE_END`, but its named changed.
     *
     * ```cpp
     * enum eGpsSlotType {
     * 	GPS_SLOT_WAYPOINT = 0,
     * 	GPS_SLOT_RADAR_BLIP = 1,
     * 	GPS_SLOT_DISCRETE = 2
     * }
     * ```
     * @param bStartAtPlayerPos Should we project distance from the player position or from next node.
     * @param fDistanceAlongRoute Distance we want to get the position along the route.
     * @param slotType Type of gps route to check against. See `eGpsSlotType`.
     *
     * `GET_POS_ALONG_GPS_TYPE_ROUTE` (0xF3162836C28F9DA5)
     */
    static getPosAlongGpsTypeRoute(bStartAtPlayerPos: boolean, fDistanceAlongRoute: number, slotType: GpsSlotType | (number & {})): [result: boolean, result2: Vector3];
    /**
     * `GET_RANDOM_VEHICLE_NODE` (0x93E0DB8440B73A7D)
     */
    static getRandomVehicleNode(coords: Vec3Like, radius: number, p4: boolean, p5: boolean, p6: boolean): [result: boolean, outPosition: Vector3, nodeId: number];
    /**
     * `GET_ROAD_BOUNDARY_USING_HEADING` (0xA0F8A7517A273C05)
     */
    static getRoadBoundaryUsingHeading(coords: Vec3Like, heading: number): [result: boolean, outPosition: Vector3];
    /**
     * ```
     * Flags are:
     * 1 = 1 = B02_IsFootpath
     * 2 = 4 = !B15_InteractionUnk
     * 4 = 0x20 = !B14_IsInterior
     * 8 = 0x40 = !B07_IsWater
     * 16 = 0x200 = B17_IsFlatGround
     * When onGround == true outPosition is a position located on the nearest pavement.
     * When a safe coord could not be found the result of a function is false and outPosition == Vector3.Zero.
     * In the scripts these flags are used: 0, 14, 12, 16, 20, 21, 28. 0 is most commonly used, then 16.
     * 16 works for me, 0 crashed the script.
     * ```
     *
     * `GET_SAFE_COORD_FOR_PED` (0xB61C8E878A4199CA)
     */
    static getSafeCoordForPed(coords: Vec3Like, onGround: boolean, flags: number): [result: boolean, outPosition: Vector3];
    /**
     * ```
     * Determines the name of the street which is the closest to the given coordinates.
     * x,y,z - the coordinates of the street
     * streetName - returns a hash to the name of the street the coords are on
     * crossingRoad - if the coordinates are on an intersection, a hash to the name of the crossing road
     * Note: the names are returned as hashes, the strings can be returned using the function HUD::GET_STREET_NAME_FROM_HASH_KEY.
     * ```
     *
     * `GET_STREET_NAME_AT_COORD` (0x2EB41072B4C1E4C0)
     */
    static getStreetNameAtCoord(coords: Vec3Like): [streetName: number, crossingRoad: number];
    /**
     * ```
     * Returns false for nodes that aren't used for GPS routes.
     * Example:
     * Nodes in Fort Zancudo and LSIA are false
     * ```
     *
     * `GET_VEHICLE_NODE_IS_GPS_ALLOWED` (0xA2AE5C478B96E3B6)
     */
    static getVehicleNodeIsGpsAllowed(nodeID: number): boolean;
    /**
     * ```
     * Returns true when the node is Offroad. Alleys, some dirt roads, and carparks return true.
     * Normal roads where plenty of Peds spawn will return false
     * ```
     *
     * `GET_VEHICLE_NODE_IS_SWITCHED_OFF` (0x4F5070AA58F69279)
     */
    static getVehicleNodeIsSwitchedOff(nodeID: number): boolean;
    /**
     * ```
     * Calling this with an invalid node id, will crash the game.
     * Note that IS_VEHICLE_NODE_ID_VALID simply checks if nodeId is not zero. It does not actually ensure that the id is valid.
     * Eg. IS_VEHICLE_NODE_ID_VALID(1) will return true, but will crash when calling GET_VEHICLE_NODE_POSITION().
     * ```
     *
     * `GET_VEHICLE_NODE_POSITION` (0x703123E5E7D429C2)
     */
    static getVehicleNodePosition(nodeId: number): Vector3;
    /**
     * Gets the density and flags of the closest node to the specified position.\
     * Density is a value between 0 and 15, indicating how busy the road is.
     *
     * ```cpp
     * enum eVehicleNodeProperties {
     * 	OFF_ROAD = 1 << 0,
     * 	ON_PLAYERS_ROAD =  1 << 1,
     * 	NO_BIG_VEHICLES = 1 << 2,
     * 	SWITCHED_OFF = 1 << 3,
     * 	TUNNEL_OR_INTERIOR = 1 << 4,
     * 	LEADS_TO_DEAD_END = 1 << 5,
     * 	HIGHWAY = 1 << 6,
     * 	JUNCTION = 1 << 7,
     * 	TRAFFIC_LIGHT = 1 << 8,
     * 	GIVE_WAY = 1 << 9,
     * 	WATER = 1 << 10,
     * }
     * ```
     * @param coords position of search
     *
     * `GET_VEHICLE_NODE_PROPERTIES` (0x0568566ACBB5DEDC)
     */
    static getVehicleNodeProperties(coords: Vec3Like): [result: boolean, density: number, flags: number];
    /**
     * `GET_GPS_BLIP_ROUTE_FOUND` (0x869DAACBBE9FA006)
     */
    static get gpsBlipRouteFound(): boolean;
    /**
     * `GET_GPS_BLIP_ROUTE_LENGTH` (0xBBB45C3CF5C8AA85)
     */
    static get gpsBlipRouteLength(): number;
    /**
     * ```
     * Returns whether navmesh for the region is loaded. The region is a rectangular prism defined by it's top left deepest corner to it's bottom right shallowest corner.
     * If you can re-word this so it makes more sense, please do. I'm horrible with words sometimes...
     * ```
     *
     * `IS_NAVMESH_LOADED_IN_AREA` (0xF813C7E63F9062A5)
     */
    static isNavmeshLoadedInArea(coords1: Vec3Like, coords2: Vec3Like): boolean;
    /**
     * ```
     * IS_*
     * ```
     *
     * `IS_NAVMESH_REQUIRED_REGION_OWNED_BY_ANY_THREAD` (0x705A844002B39DC0)
     */
    static get isNavmeshRequiredRegionOwnedByAnyThread(): boolean;
    /**
     * ```
     * Gets a value indicating whether the specified position is on a road.
     * The vehicle parameter is not implemented (ignored).
     * ```
     *
     * `IS_POINT_ON_ROAD` (0x125BF4ABFC536B09)
     */
    static isPointOnRoad(coords: Vec3Like, vehicle: Vehicle | number): boolean;
    /**
     * ```
     * Returns true if the id is non zero.
     * ```
     *
     * `IS_VEHICLE_NODE_ID_VALID` (0x1EAF30FCFBF5AF74)
     */
    static isVehicleNodeIdValid(vehicleNodeId: number): boolean;
    /**
     * ```
     * This native has been removed in v1180.
     * ```
     * @param keepInMemory if true, all path nodes will be loaded and be kept in memory; otherwise, all path nodes will be loaded, but unloaded as the game sees fit.
     *
     * `LOAD_ALL_PATH_NODES` (0x80E4A6EDDB0BE8D9)
     */
    static loadAllPathNodes(keepInMemory: boolean): boolean;
    /**
     * `REMOVE_NAVMESH_BLOCKING_OBJECT` (0x46399A7895957C0E)
     */
    static removeNavmeshBlockingObject(p0: number): void;
    /**
     * `REMOVE_NAVMESH_REQUIRED_REGIONS` (0x916F0A3CDEC3445E)
     */
    static removeNavmeshRequiredRegions(): void;
    /**
     * ```
     * Used internally for long range tasks
     * ```
     *
     * `REQUEST_PATHS_PREFER_ACCURATE_BOUNDINGSTRUCT` (0x07FB139B592FA687)
     */
    static requestPathsPreferAccurateBoundingstruct(x1: number, y1: number, x2: number, y2: number): boolean;
    /**
     * Activates Cayo Perico path nodes if passed `1`. GPS navigation will start working, maybe more stuff will change, not sure. It seems if you try to unload (pass `0`) when close to the island, your game might crash.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `SET_AI_GLOBAL_PATH_NODES_TYPE` (0xF74B1FFA4A15FBEA)
     */
    static setAiGlobalPathNodesType(type_: number): void;
    /**
     * ```
     * Toggles a global boolean, name is probably a hash collision but describes its functionality.
     * ```
     *
     * `SET_ALL_PATHS_CACHE_BOUNDINGSTRUCT` (0x228E5C6AD4D74BFD)
     */
    static setAllPathsCacheBoundingstruct(toggle: boolean): void;
    /**
     * `SET_AMBIENT_PED_RANGE_MULTIPLIER_THIS_FRAME` (0x0B919E1FB47CC4E0)
     */
    static setAmbientPedRangeMultiplierThisFrame(multiplier: number): void;
    /**
     * `SET_GPS_DISABLED_ZONE` (0xDC20483CD3DD5201)
     */
    static setGpsDisabledZone(coords1: Vec3Like, coords2: Vec3Like): void;
    /**
     * Disables the GPS route displayed on the minimap while within a certain zone (area). When in a disabled zone and creating a waypoint, the GPS route is not shown on the minimap until you are outside of the zone. When disabled, the direct distance is shown on minimap opposed to distance to travel. Seems to only work before setting a waypoint.
     *
     * You can clear the disabled zone with CLEAR_GPS_DISABLED_ZONE_AT_INDEX.
     *
     * **Setting a waypoint at the same coordinate:**
     *
     * Disabled Zone: <https://i.imgur.com/P9VUuxM.png>
     *
     * Enabled Zone (normal): <https://i.imgur.com/BPi24aw.png>
     * @param coords1 coordinate of first vector.
     * @param coords2 coordinate of second vector.
     * @param index Index of zone.
     *
     * `SET_GPS_DISABLED_ZONE_AT_INDEX` (0xD0BC1C6FB18EE154)
     */
    static setGpsDisabledZoneAtIndex(coords1: Vec3Like, coords2: Vec3Like, index: number): void;
    /**
     * `SET_IGNORE_NO_GPS_FLAG` (0x72751156E7678833)
     */
    static setIgnoreNoGpsFlag(toggle: boolean): void;
    /**
     * ```
     * See: SET_BLIP_ROUTE
     * ```
     *
     * `SET_IGNORE_SECONDARY_ROUTE_NODES` (0x1FC289A0C3FF470F)
     */
    static setIgnoreSecondaryRouteNodes(toggle: boolean): void;
    /**
     * ```
     * NativeDB Added Parameter 7: Any p6
     * ```
     *
     * `SET_PED_PATHS_BACK_TO_ORIGINAL` (0xE04B48F2CC926253)
     */
    static setPedPathsBackToOriginal(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * ```
     * NativeDB Added Parameter 8: Any p7
     * ```
     *
     * `SET_PED_PATHS_IN_AREA` (0x34F060F4BF92E018)
     */
    static setPedPathsInArea(coords1: Vec3Like, coords2: Vec3Like, unknown: boolean): void;
    /**
     * ```
     * missing a last parameter int p6
     * ```
     *
     * ```
     * NativeDB Added Parameter 7: Any p6
     * ```
     *
     * `SET_ROADS_BACK_TO_ORIGINAL` (0x1EE7063B80FFC77C)
     */
    static setRoadsBackToOriginal(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     *
     * ```
     * NativeDB Added Parameter 8: Any p7
     *
     * bool p7 - always 1
     * ```
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `SET_ROADS_BACK_TO_ORIGINAL_IN_ANGLED_AREA` (0x0027501B9F3B407E)
     */
    static setRoadsBackToOriginalInAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number): void;
    /**
     * unknown3 is related to `SEND_SCRIPT_WORLD_STATE_EVENT > CNetworkRoadNodeWorldStateData` in networked environments.
     *
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `SET_ROADS_IN_ANGLED_AREA` (0x1A5AA1208AF5DB59)
     */
    static setRoadsInAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number, unknown1: boolean, unknown2: boolean, unknown3: boolean): void;
    /**
     * When this is set to false, all nodes in the area get disabled.
     *
     * `GET_VEHICLE_NODE_IS_SWITCHED_OFF` returns true afterwards.
     *
     * If it's true,
     *
     * `GET_VEHICLE_NODE_IS_SWITCHED_OFF` returns false.
     *
     * `SET_ROADS_IN_AREA` (0xBF1A602B5BA52FEE)
     */
    static setRoadsInArea(coords1: Vec3Like, coords2: Vec3Like, nodeEnabled: boolean, unknown2: boolean): void;
}
