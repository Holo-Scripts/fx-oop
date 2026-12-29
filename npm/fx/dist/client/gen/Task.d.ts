import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Ped, Vehicle } from "./Entity.js";
export declare class Task {
    private constructor();
    /**
     * `ADD_COVER_BLOCKING_AREA` (0x45C597097DD7CB81)
     */
    static addCoverBlockingArea(player: Vec3Like, radius: Vec3Like, p6: boolean, p7: boolean, p8: boolean, p9: boolean): void;
    /**
     * `ADD_COVER_POINT` (0xD5C12A75C7B9497F)
     */
    static addCoverPoint(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: boolean): number;
    /**
     * connects/links 2 [route nodes](#\_0x8EDF950167586B7C)\
     * image representing the cyclic example below:\
     * ![image](https://user-images.githubusercontent.com/55803068/188470866-c32c6a9f-a25d-4772-9b18-5be46e2c14a1.png)
     * @param id1 the id representing the first route node
     * @param id2 the id representing the second route node
     *
     * `ADD_PATROL_ROUTE_LINK` (0x23083260DEC3A551)
     */
    static addPatrolRouteLink(id1: number, id2: number): void;
    /**
     * x2,y2 and z2 are the coordinates to which the ped should look at
     * @param id is an integer that "identifies" the route node for linking to the route with ADD_PATROL_ROUTE_LINK.
     * @param guardScenario can be "WORLD_HUMAN_GUARD_STAND" or "StandGuard"
     * @param coords1 destination
     * @param coords2 coordinates to which the ped should look
     * @param waitTime written in ms
     *
     * `ADD_PATROL_ROUTE_NODE` (0x8EDF950167586B7C)
     */
    static addPatrolRouteNode(id: number, guardScenario: string, coords1: Vec3Like, coords2: Vec3Like, waitTime: number): void;
    /**
     * `ASSISTED_MOVEMENT_IS_ROUTE_LOADED` (0x60F9A4393A21F741)
     */
    static assistedMovementIsRouteLoaded(route: string): boolean;
    /**
     * `ASSISTED_MOVEMENT_OVERRIDE_LOAD_DISTANCE_THIS_FRAME` (0x13945951E16EF912)
     */
    static assistedMovementOverrideLoadDistanceThisFrame(dist: number): void;
    /**
     * `ASSISTED_MOVEMENT_REMOVE_ROUTE` (0x3548536485DD792B)
     */
    static assistedMovementRemoveRoute(route: string): void;
    /**
     * ```
     * Routes: "1_FIBStairs", "2_FIBStairs", "3_FIBStairs", "4_FIBStairs", "5_FIBStairs", "5_TowardsFire", "6a_FIBStairs", "7_FIBStairs", "8_FIBStairs", "Aprtmnt_1", "AssAfterLift", "ATM_1", "coroner2", "coroner_stairs", "f5_jimmy1", "fame1", "family5b", "family5c", "Family5d", "family5d", "FIB_Glass1", "FIB_Glass2", "FIB_Glass3", "finaBroute1A", "finalb1st", "finalB1sta", "finalbround", "finalbroute2", "Hairdresser1", "jan_foyet_ft_door", "Jo_3", "Lemar1", "Lemar2", "mansion_1", "Mansion_1", "pols_1", "pols_2", "pols_3", "pols_4", "pols_5", "pols_6", "pols_7", "pols_8", "Pro_S1", "Pro_S1a", "Pro_S2", "Towards_case", "trev_steps", "tunrs1", "tunrs2", "tunrs3", "Wave01457s"
     * ```
     *
     * `ASSISTED_MOVEMENT_REQUEST_ROUTE` (0x817268968605947A)
     */
    static assistedMovementRequestRoute(route: string): void;
    /**
     * `ASSISTED_MOVEMENT_SET_ROUTE_PROPERTIES` (0xD5002D78B7162E1B)
     */
    static assistedMovementSetRouteProperties(route: string, props: number): void;
    /**
     * `CLOSE_PATROL_ROUTE` (0xB043ECA801B8CBC1)
     */
    static closePatrolRoute(): void;
    /**
     * For an example on how to use this please refer to [OPEN_SEQUENCE_TASK](#\_0xE8854A4326B9E12B)
     *
     * #### NOTE
     *
     * If you fail to call `CLOSE_SEQUENCE_TASK` and [`CLEAR_SEQUENCE_TASK`](#\_0x3841422E9C488D8C) this can get stuck in a broken state until you restart your client.
     * @param taskSequenceId The task sequence to close
     *
     * `CLOSE_SEQUENCE_TASK` (0x39E72BC99E6360CB)
     */
    static closeSequenceTask(taskSequenceId: number): void;
    /**
     * `CREATE_PATROL_ROUTE` (0xAF8A443CCC8018DC)
     */
    static createPatrolRoute(): void;
    /**
     * ```
     * From the b617d scripts:
     * TASK::DELETE_PATROL_ROUTE("miss_merc0");
     * TASK::DELETE_PATROL_ROUTE("miss_merc1");
     * TASK::DELETE_PATROL_ROUTE("miss_merc2");
     * TASK::DELETE_PATROL_ROUTE("miss_dock");
     * ```
     *
     * `DELETE_PATROL_ROUTE` (0x7767DD9D65E91319)
     */
    static deletePatrolRoute(patrolRoute: string): void;
    /**
     * `DOES_SCENARIO_EXIST_IN_AREA` (0x5A59271FFADD33C1)
     */
    static doesScenarioExistInArea(coords: Vec3Like, radius: number, b: boolean): boolean;
    /**
     * ```
     * Occurrences in the b617d scripts:
     * "ARMY_GUARD",
     * "ARMY_HELI",
     * "Cinema_Downtown",
     * "Cinema_Morningwood",
     * "Cinema_Textile",
     * "City_Banks",
     * "Countryside_Banks",
     * "DEALERSHIP",
     * "GRAPESEED_PLANES",
     * "KORTZ_SECURITY",
     * "LOST_BIKERS",
     * "LSA_Planes",
     * "LSA_Planes",
     * "MP_POLICE",
     * "Observatory_Bikers",
     * "POLICE_POUND1",
     * "POLICE_POUND2",
     * "POLICE_POUND3",
     * "POLICE_POUND4",
     * "POLICE_POUND5"
     * "QUARRY",
     * "SANDY_PLANES",
     * "SCRAP_SECURITY",
     * "SEW_MACHINE",
     * "SOLOMON_GATE",
     * "Triathlon_1_Start",
     * "Triathlon_2_Start",
     * "Triathlon_3_Start"
     * Sometimes used with IS_SCENARIO_GROUP_ENABLED:
     * if (TASK::DOES_SCENARIO_GROUP_EXIST("Observatory_Bikers") && (!TASK::IS_SCENARIO_GROUP_ENABLED("Observatory_Bikers"))) {
     * else if (TASK::IS_SCENARIO_GROUP_ENABLED("BLIMP")) {
     * ```
     *
     * `DOES_SCENARIO_GROUP_EXIST` (0xF9034C136C9E00D3)
     */
    static doesScenarioGroupExist(scenarioGroup: string): boolean;
    /**
     * `DOES_SCENARIO_OF_TYPE_EXIST_IN_AREA` (0x0A9D0C2A3BBC86C1)
     */
    static doesScenarioOfTypeExistInArea(p0: number, p1: number, p2: number, p3: string, p4: number, p5: boolean): boolean;
    /**
     * ```
     * Checks if there is a cover point at position
     * ```
     *
     * `DOES_SCRIPTED_COVER_POINT_EXIST_AT_COORDS` (0xA98B8E3C088E5A31)
     */
    static doesScriptedCoverPointExistAtCoords(coords: Vec3Like): boolean;
    /**
     * `GET_CLIP_SET_FOR_SCRIPTED_GUN_TASK` (0x3A8CADC7D37AACC5)
     */
    static getClipSetForScriptedGunTask(p0: number): string;
    /**
     * `GET_PED_WAYPOINT_DISTANCE` (0xE6A877C64CAF1BC5)
     */
    static getPedWaypointDistance(p0: number): number;
    /**
     * `GET_SCRIPTED_COVER_POINT_COORDS` (0x594A1028FC2A3E85)
     */
    static getScriptedCoverPointCoords(coverpoint: number): Vector3;
    /**
     * `GET_WAYPOINT_DISTANCE_ALONG_ROUTE` (0xA5B769058763E497)
     */
    static getWaypointDistanceAlongRoute(p0: string, p1: number): number;
    /**
     * ```
     *  Occurrences in the b617d scripts:
     *  "ARMY_GUARD",
     *  "ARMY_HELI",
     *  "BLIMP",
     *  "Cinema_Downtown",
     *  "Cinema_Morningwood",
     *  "Cinema_Textile",
     *  "City_Banks",
     *  "Countryside_Banks",
     *  "DEALERSHIP",
     *  "KORTZ_SECURITY",
     *  "LSA_Planes",
     *  "MP_POLICE",
     *  "Observatory_Bikers",
     *  "POLICE_POUND1",
     *  "POLICE_POUND2",
     *  "POLICE_POUND3",
     *  "POLICE_POUND4",
     *  "POLICE_POUND5",
     *  "Rampage1",
     *  "SANDY_PLANES",
     *  "SCRAP_SECURITY",
     *  "SEW_MACHINE",
     *  "SOLOMON_GATE"
     * Sometimes used with DOES_SCENARIO_GROUP_EXIST:
     * if (TASK::DOES_SCENARIO_GROUP_EXIST("Observatory_Bikers") &&   (!TASK::IS_SCENARIO_GROUP_ENABLED("Observatory_Bikers"))) {
     * else if (TASK::IS_SCENARIO_GROUP_ENABLED("BLIMP")) {
     * ```
     *
     * `IS_SCENARIO_GROUP_ENABLED` (0x367A09DED4E05B99)
     */
    static isScenarioGroupEnabled(scenarioGroup: string): boolean;
    /**
     * `IS_SCENARIO_OCCUPIED` (0x788756D73AC2E07C)
     */
    static isScenarioOccupied(p0: number, p1: number, p2: number, p3: number, p4: boolean): boolean;
    /**
     * ```
     * Occurrences in the b617d scripts:
     * "PROP_HUMAN_SEAT_CHAIR",
     * "WORLD_HUMAN_DRINKING",
     * "WORLD_HUMAN_HANG_OUT_STREET",
     * "WORLD_HUMAN_SMOKING",
     * "WORLD_MOUNTAIN_LION_WANDER",
     * "WORLD_HUMAN_DRINKING"
     * Sometimes used together with MISC::IS_STRING_NULL_OR_EMPTY in the scripts.
     * scenarioType could be the same as scenarioName, used in for example TASK::TASK_START_SCENARIO_AT_POSITION.
     * ```
     *
     * `IS_SCENARIO_TYPE_ENABLED` (0x3A815DB3EA088722)
     */
    static isScenarioTypeEnabled(scenarioType: string): boolean;
    /**
     * `IS_WAYPOINT_PLAYBACK_GOING_ON_FOR_PED` (0xE03B3F2D3DC59B64)
     */
    static isWaypointPlaybackGoingOnForPed(p0: number): boolean;
    /**
     * `GET_IS_WAYPOINT_RECORDING_LOADED` (0xCB4E8BE8A0063C5D)
     */
    static isWaypointRecordingLoaded(name: string): boolean;
    /**
     * ```
     * The patrol route name must starts with "miss_" to be properly created.
     *
     *  patrolRoutes found in the b617d scripts:
     *  "miss_Ass0",
     *  "miss_Ass1",
     *  "miss_Ass2",
     *  "miss_Ass3",
     *  "miss_Ass4",
     *  "miss_Ass5",
     *  "miss_Ass6",
     *  "MISS_PATROL_6",
     *  "MISS_PATROL_7",
     *  "MISS_PATROL_8",
     *  "MISS_PATROL_9",
     *  "miss_Tower_01",
     *  "miss_Tower_02",
     *  "miss_Tower_03",
     *  "miss_Tower_04",
     *  "miss_Tower_05",
     *  "miss_Tower_06",
     *  "miss_Tower_07",
     *  "miss_Tower_08",
     *  "miss_Tower_10"
     * ```
     *
     * `OPEN_PATROL_ROUTE` (0xA36BFB5EE89F3D82)
     */
    static openPatrolRoute(patrolRoute: string): void;
    /**
     * `PLAY_ENTITY_SCRIPTED_ANIM` (0x77A1EEC547E7FCF1)
     */
    static playEntityScriptedAnim(p0: number, p4: number, p5: number): [p1: number, p2: number, p3: number];
    /**
     * `REMOVE_ALL_COVER_BLOCKING_AREAS` (0xDB6708C0B46F56D8)
     */
    static removeAllCoverBlockingAreas(): void;
    /**
     * `REMOVE_COVER_POINT` (0xAE287C923D891715)
     */
    static removeCoverPoint(coverpoint: number): void;
    /**
     * `REMOVE_WAYPOINT_RECORDING` (0xFF1B8B4AA1C25DC8)
     */
    static removeWaypointRecording(name: string): void;
    /**
     * ```
     * For a full list of the points, see here: goo.gl/wIH0vn
     * Max number of loaded recordings is 32.
     * ```
     *
     * `REQUEST_WAYPOINT_RECORDING` (0x9EEFB62EB27B5792)
     */
    static requestWaypointRecording(name: string): void;
    /**
     * `RESET_EXCLUSIVE_SCENARIO_GROUP` (0x4202BBCB8684563D)
     */
    static resetExclusiveScenarioGroup(): void;
    /**
     * `RESET_SCENARIO_GROUPS_ENABLED` (0xDD902D0349AFAD3A)
     */
    static resetScenarioGroupsEnabled(): void;
    /**
     * `RESET_SCENARIO_TYPES_ENABLED` (0x0D40EE2A7F2B2D6D)
     */
    static resetScenarioTypesEnabled(): void;
    /**
     * `SET_ANIM_LOOPED` (0x70033C3CC29A1FF4)
     */
    static setAnimLooped(p0: number, p1: boolean, p2: number, p3: boolean): void;
    /**
     * `SET_ANIM_RATE` (0x032D49C5E359C847)
     */
    static setAnimRate(p0: number, p1: number, p2: number, p3: boolean): void;
    /**
     * `SET_ANIM_WEIGHT` (0x207F1A47C0342F48)
     */
    static setAnimWeight(p0: number, p1: number, p2: number, p3: number, p4: boolean): void;
    /**
     * `SET_DRIVE_TASK_MAX_CRUISE_SPEED` (0x404A5AA9B9F0B746)
     */
    static setDriveTaskMaxCruiseSpeed(p0: number, p1: number): void;
    /**
     * ```
     * Groups found in the scripts used with this native:
     * "AMMUNATION",
     * "QUARRY",
     * "Triathlon_1",
     * "Triathlon_2",
     * "Triathlon_3"
     * ```
     *
     * `SET_EXCLUSIVE_SCENARIO_GROUP` (0x535E97E1F7FC0C6A)
     */
    static setExclusiveScenarioGroup(scenarioGroup: string): void;
    /**
     * ```
     * Birds will try to reach the given height.
     * ```
     *
     * `SET_GLOBAL_MIN_BIRD_FLIGHT_HEIGHT` (0x6C6B148586F934F7)
     */
    static setGlobalMinBirdFlightHeight(height: number): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `SET_NEXT_DESIRED_MOVE_STATE` (0xF1B9F16E89E2C93A)
     */
    static setNextDesiredMoveState(p0: number): void;
    /**
     * `SET_PED_WAYPOINT_ROUTE_OFFSET` (0xED98E10B0AFCE4B4)
     */
    static setPedWaypointRouteOffset(p0: number, p1: number, p2: number, p3: number): number;
    /**
     * ```
     * Occurrences in the b617d scripts: pastebin.com/Tvg2PRHU
     * ```
     *
     * `SET_SCENARIO_GROUP_ENABLED` (0x02C8E5B49848664E)
     */
    static setScenarioGroupEnabled(scenarioGroup: string, p1: boolean): void;
    /**
     * ```
     * seems to enable/disable specific scenario-types from happening in the game world.
     * Here are some scenario types from the scripts:
     * "WORLD_MOUNTAIN_LION_REST"
     * "WORLD_MOUNTAIN_LION_WANDER"
     * "DRIVE"
     * "WORLD_VEHICLE_POLICE_BIKE"
     * "WORLD_VEHICLE_POLICE_CAR"
     * "WORLD_VEHICLE_POLICE_NEXT_TO_CAR"
     * "WORLD_VEHICLE_DRIVE_SOLO"
     * "WORLD_VEHICLE_BIKER"
     * "WORLD_VEHICLE_DRIVE_PASSENGERS"
     * "WORLD_VEHICLE_SALTON_DIRT_BIKE"
     * "WORLD_VEHICLE_BICYCLE_MOUNTAIN"
     * "PROP_HUMAN_SEAT_CHAIR"
     * "WORLD_VEHICLE_ATTRACTOR"
     * "WORLD_HUMAN_LEANING"
     * "WORLD_HUMAN_HANG_OUT_STREET"
     * "WORLD_HUMAN_DRINKING"
     * "WORLD_HUMAN_SMOKING"
     * "WORLD_HUMAN_GUARD_STAND"
     * "WORLD_HUMAN_CLIPBOARD"
     * "WORLD_HUMAN_HIKER"
     * "WORLD_VEHICLE_EMPTY"
     * "WORLD_VEHICLE_BIKE_OFF_ROAD_RACE"
     * "WORLD_HUMAN_PAPARAZZI"
     * "WORLD_VEHICLE_PARK_PERPENDICULAR_NOSE_IN"
     * "WORLD_VEHICLE_PARK_PARALLEL"
     * "WORLD_VEHICLE_CONSTRUCTION_SOLO"
     * "WORLD_VEHICLE_CONSTRUCTION_PASSENGERS"
     * "WORLD_VEHICLE_TRUCK_LOGS"
     * scenarioType could be the same as scenarioName, used in for example TASK::TASK_START_SCENARIO_AT_POSITION.
     * ```
     *
     * `SET_SCENARIO_TYPE_ENABLED` (0xEB47EC4E34FB7EE1)
     */
    static setScenarioTypeEnabled(scenarioType: string, toggle: boolean): void;
    /**
     * `SET_SEQUENCE_TO_REPEAT` (0x58C70CF3A41E4AE7)
     */
    static setSequenceToRepeat(taskSequenceId: number, repeat_: boolean): void;
    /**
     * `TASK_CLEAR_DEFENSIVE_AREA` (0x95A6C46A31D1917D)
     */
    static taskClearDefensiveArea(p0: number): void;
    /**
     * `TASK_COMBAT_HATED_TARGETS_AROUND_PED_TIMED` (0x2BBA30B854534A0C)
     */
    static taskCombatHatedTargetsAroundPedTimed(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `TASK_COMBAT_PED_TIMED` (0x944F30DCB7096BDE)
     */
    static taskCombatPedTimed(p0: number, ped: Ped | number, p2: number, p3: number): void;
    /**
     * `TASK_EXIT_COVER` (0x79B258E397854D29)
     */
    static taskExitCover(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * Adds a new point to the current point route; a maximum of 8 points can be added.
     *
     * Call [TASK_FLUSH_ROUTE](#\_0x841142A1376E9006) before the first call to this. Call [TASK_FOLLOW_POINT_ROUTE](#\_0x595583281858626E) to make the Ped go the route.
     *
     * `TASK_EXTEND_ROUTE` (0x1E7889778264843A)
     */
    static taskExtendRoute(coords: Vec3Like): void;
    /**
     * Clears the current point route. Call this before [TASK_EXTEND_ROUTE](#\_0x1E7889778264843A) and [TASK_FOLLOW_POINT_ROUTE](#\_0x595583281858626E).
     *
     * `TASK_FLUSH_ROUTE` (0x841142A1376E9006)
     */
    static taskFlushRoute(): void;
    /**
     * `TASK_FOLLOW_WAYPOINT_RECORDING` (0x0759591819534F7B)
     */
    static taskFollowWaypointRecording(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * `TASK_GO_TO_ENTITY_WHILE_AIMING_AT_COORD` (0x04701832B739DCE5)
     */
    static taskGoToEntityWhileAimingAtCoord(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: boolean, p7: number, p8: number, p9: boolean, p10: boolean, p11: number): void;
    /**
     * `TASK_GUARD_ASSIGNED_DEFENSIVE_AREA` (0xD2A207EEBDF9889B)
     */
    static taskGuardAssignedDefensiveArea(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): void;
    /**
     * `TASK_SEEK_COVER_TO_COVER_POINT` (0xD43D95C7A869447F)
     */
    static taskSeekCoverToCoverPoint(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: boolean): void;
    /**
     * `TASK_SET_SPHERE_DEFENSIVE_AREA` (0x933C06518B52A9A4)
     */
    static taskSetSphereDefensiveArea(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * Used in am_vehicle_spawn.ysc and am_mp_submarine.ysc.
     * p0 is always 0, p5 is always 1
     * p1 is the vehicle handle of the submarine. Submarine must have a driver, but the ped handle is not passed to the native.
     * Speed can be set by calling SET_DRIVE_TASK_CRUISE_SPEED after
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `TASK_SUBMARINE_GOTO_AND_STOP` (0xC22B40579A498CA4)
     */
    static taskSubmarineGotoAndStop(p0: number, submarine: Vehicle | number, coords: Vec3Like, p5: number): void;
    /**
     * `TASK_SWEEP_AIM_POSITION` (0x7AFE8FDC10BC07D2)
     */
    static taskSweepAimPosition(p0: number, p5: number, p6: number, p7: number, p8: number, p9: number, p10: number): [p1: number, p2: number, p3: number, p4: number];
    /**
     * ```
     * used in sequence task
     * both parameters seems to be always 0
     * ```
     *
     * `TASK_TOGGLE_DUCK` (0xAC96609B9995EDF8)
     */
    static taskToggleDuck(p0: boolean, p1: boolean): void;
    /**
     * `TASK_USE_NEAREST_SCENARIO_CHAIN_TO_COORD` (0x9FDA1B3D7E7028B3)
     */
    static taskUseNearestScenarioChainToCoord(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * `TASK_USE_NEAREST_SCENARIO_CHAIN_TO_COORD_WARP` (0x97A28E63F0BA5631)
     */
    static taskUseNearestScenarioChainToCoordWarp(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `TASK_WANDER_SPECIFIC` (0x6919A2F136426098)
     */
    static taskWanderSpecific(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `UPDATE_TASK_SWEEP_AIM_POSITION` (0xBB106883F5201FC4)
     */
    static updateTaskSweepAimPosition(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * @param name Waypoint recording name.
     *
     * `USE_WAYPOINT_RECORDING_AS_ASSISTED_MOVEMENT_ROUTE` (0x5A353B8E6B1095B5)
     */
    static useWaypointRecordingAsAssistedMovementRoute(name: string, p1: boolean, p2: number, p3: number): void;
    /**
     * `WAYPOINT_PLAYBACK_GET_IS_PAUSED` (0x701375A7D43F01CB)
     */
    static waypointPlaybackGetIsPaused(p0: number): boolean;
    /**
     * `WAYPOINT_PLAYBACK_OVERRIDE_SPEED` (0x7D7D2B47FA788E85)
     */
    static waypointPlaybackOverrideSpeed(p0: number, p1: number, p2: boolean): void;
    /**
     * `WAYPOINT_PLAYBACK_PAUSE` (0x0F342546AA06FED5)
     */
    static waypointPlaybackPause(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `WAYPOINT_PLAYBACK_RESUME` (0x244F70C84C547D2D)
     */
    static waypointPlaybackResume(p0: number, p1: boolean, p2: number, p3: number): void;
    /**
     * `WAYPOINT_PLAYBACK_START_AIMING_AT_COORD` (0x8968400D900ED8B3)
     */
    static waypointPlaybackStartAimingAtCoord(p0: number, p1: number, p2: number, p3: number, p4: boolean): void;
    /**
     * `WAYPOINT_PLAYBACK_START_AIMING_AT_PED` (0x20E330937C399D29)
     */
    static waypointPlaybackStartAimingAtPed(p0: number, p1: number, p2: boolean): void;
    /**
     * `WAYPOINT_PLAYBACK_START_SHOOTING_AT_COORD` (0x057A25CFCC9DB671)
     */
    static waypointPlaybackStartShootingAtCoord(p0: number, p1: number, p2: number, p3: number, p4: boolean, p5: number): void;
    /**
     * `WAYPOINT_PLAYBACK_START_SHOOTING_AT_PED` (0xE70BA7B90F8390DC)
     */
    static waypointPlaybackStartShootingAtPed(p0: number, p1: number, p2: boolean, p3: number): void;
    /**
     * `WAYPOINT_PLAYBACK_STOP_AIMING_OR_SHOOTING` (0x47EFA040EBB8E2EA)
     */
    static waypointPlaybackStopAimingOrShooting(p0: number): void;
    /**
     * `WAYPOINT_PLAYBACK_USE_DEFAULT_SPEED` (0x6599D834B12D0800)
     */
    static waypointPlaybackUseDefaultSpeed(p0: number): void;
    /**
     * ```
     * For a full list of the points, see here: goo.gl/wIH0vn
     * ```
     *
     * `WAYPOINT_RECORDING_GET_CLOSEST_WAYPOINT` (0xB629A298081F876F)
     */
    static waypointRecordingGetClosestWaypoint(name: string, coords: Vec3Like, point: number): [result: boolean, point: number];
    /**
     * ```
     * For a full list of the points, see here: goo.gl/wIH0vn
     * ```
     *
     * `WAYPOINT_RECORDING_GET_COORD` (0x2FB897405C90B361)
     */
    static waypointRecordingGetCoord(name: string, point: number): [result: boolean, coord: Vector3];
    /**
     * ```
     * For a full list of the points, see here: goo.gl/wIH0vn
     * ```
     *
     * `WAYPOINT_RECORDING_GET_NUM_POINTS` (0x5343532C01A07234)
     */
    static waypointRecordingGetNumPoints(name: string, points: number): [result: boolean, points: number];
    /**
     * `WAYPOINT_RECORDING_GET_SPEED_AT_POINT` (0x005622AEBC33ACA9)
     */
    static waypointRecordingGetSpeedAtPoint(name: string, point: number): number;
}
