import type { RotationOrder } from "../../shared/enums/RotationOrder.js";
import { type ModelLike } from "../../shared/model.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity, Ped } from "./Entity.js";
import { Player } from "./Player.js";
export declare class Network {
    private constructor();
    /**
     * ```
     * NETWORK_RE*
     *
     * Triggers a CEventNetworkInviteConfirmed event
     * ```
     *
     * `NETWORK_ACCEPT_INVITE` (0x62A0296C1BB1CEB3)
     */
    static acceptInvite(): boolean;
    /**
     * `NETWORK_ACCEPT_PRESENCE_INVITE` (0xFA91550DF9318B22)
     */
    static acceptPresenceInvite(p0: number): boolean;
    /**
     * `NETWORK_ACCESS_TUNABLE_BOOL` (0xAA6A47A573ABB75A)
     */
    static accessTunableBool(tunableContext: string, tunableName: string): boolean;
    /**
     * `NETWORK_ACCESS_TUNABLE_BOOL_HASH` (0xEA16B69D93D71A45)
     */
    static accessTunableBoolHash(tunableContext: number | string, tunableName: number | string): boolean;
    /**
     * `NETWORK_ACCESS_TUNABLE_FLOAT` (0xE5608CA7BC163A5F)
     */
    static accessTunableFloat(tunableContext: string, tunableName: string, value: number): [result: boolean, value: number];
    /**
     * `NETWORK_ACCESS_TUNABLE_FLOAT_HASH` (0x972BC203BBC4C4D5)
     */
    static accessTunableFloatHash(tunableContext: number | string, tunableName: number | string, value: number): [result: boolean, value: number];
    /**
     * `NETWORK_ACCESS_TUNABLE_INT` (0x8BE1146DFD5D4468)
     */
    static accessTunableInt(tunableContext: string, tunableName: string, value: number): [result: boolean, value: number];
    /**
     * `NETWORK_ACCESS_TUNABLE_INT_HASH` (0x40FCE03E50E8DBE8)
     */
    static accessTunableIntHash(tunableContext: number | string, tunableName: number | string, value: number): [result: boolean, value: number];
    /**
     * `NETWORK_ACTION_FOLLOW_INVITE` (0xC88156EBB786F8D5)
     */
    static actionFollowInvite(): number;
    /**
     * `ACTIVATE_DAMAGE_TRACKER_ON_NETWORK_ID` (0xD45B1FFCCD52FF19)
     */
    static activateDamageTrackerOnNetworkId(netID: number, toggle: boolean): void;
    /**
     * To remove, see: [`NETWORK_REMOVE_ENTITY_AREA`](#\_0x93CF869BAA0C4874).
     *
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `NETWORK_ADD_ENTITY_ANGLED_AREA` (0x376C6375BA60293A)
     */
    static addEntityAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number): number;
    /**
     * `NETWORK_ADD_ENTITY_AREA` (0x494C8FB299290269)
     */
    static addEntityArea(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): number;
    /**
     * `NETWORK_ADD_ENTITY_DISPLAYED_BOUNDARIES` (0x25B99872D588A101)
     */
    static addEntityDisplayedBoundaries(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): number;
    /**
     * ```
     * ..
     * ```
     *
     * `NETWORK_ADD_FOLLOWERS` (0x236406F60CF216D6)
     */
    static addFollowers(p1: number): number;
    /**
     * `NETWORK_ADD_FRIEND` (0x8E02D73914064223)
     */
    static addFriend(message: string): [result: boolean, networkHandle: number];
    /**
     * Adds a map entity to a network synchronized scene. This native function is utilized only once as of game build 2944 within the casino_slots script.
     * Please note that it's only possible to add a single map entity to synchronised scenes.
     *
     * It's advisable to initially locate the object and retrieve its actual coordinates using [`GET_CLOSEST_OBJECT_OF_TYPE`](#\_0xE143FA2249364369).
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     * @param netScene Net scene ID returned by [`NETWORK_CREATE_SYNCHRONISED_SCENE`](#\_0x7CD6BC4C2BBDD526)
     * @param modelHash Model hash of the object the script should look for.
     * @param coords Object coord.
     * @param animDict Anim dictionary to play on this object.
     * @param animName Anim name to play on this object.
     * @param blendInSpeed Float representing how quickly the animation should be blended into. Default is `8.0`.
     * @param blendOutSpeed Float representing how quickly the animation should be blended out of. Default is `-8.0`
     * @param flags See [`NETWORK_ADD_PED_TO_SYNCHRONISED_SCENE`](#\_0x742A637471BCECD9).
     *
     * `NETWORK_ADD_MAP_ENTITY_TO_SYNCHRONISED_SCENE` (0x45F35C0EDC33B03B)
     */
    static addMapEntityToSynchronisedScene(netScene: number, modelHash: ModelLike, coords: Vec3Like, animDict: string, animName: string, blendInSpeed: number, blendOutSpeed: number, flags: number): void;
    /**
     * `NETWORK_ADD_SYNCHRONISED_SCENE_CAMERA` (0xCF8BD3B0BD6D42D7)
     */
    static addSynchronisedSceneCamera(netScene: number, animDict: string, animName: string): void;
    /**
     * `NETWORK_GET_AGE_GROUP` (0x9614B71F8ADB982B)
     */
    static get ageGroup(): number;
    /**
     * `NETWORK_ALLOCATE_TUNABLES_REGISTRATION_DATA_MAP` (0xFAFC23AEE23868DB)
     */
    static allocateTunablesRegistrationDataMap(): boolean;
    /**
     * `NETWORK_AM_I_BLOCKED_BY_GAMER` (0x15337C7C268A27B2)
     */
    static amIBlockedByGamer(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_AM_I_MUTED_BY_GAMER` (0xDF02A2C93F1F26DA)
     */
    static amIMutedByGamer(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_APPLY_TRANSITION_PARAMETER` (0x521638ADA1BA0D18)
     */
    static applyTransitionParameter(p0: number, p1: number): void;
    /**
     * `NETWORK_APPLY_TRANSITION_PARAMETER_STRING` (0xEBEFC2E77084F599)
     */
    static applyTransitionParameterString(p0: number, string_: string, p2: boolean): void;
    /**
     * `NETWORK_APPLY_VOICE_PROXIMITY_OVERRIDE` (0xDBD2056652689917)
     */
    static applyVoiceProximityOverride(coords: Vec3Like): void;
    /**
     * ```
     * Getter for SET_NETWORK_CUTSCENE_ENTITIES.
     * ```
     *
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_ARE_CUTSCENE_ENTITIES` (0x66D6A5E9C511214A)
     */
    static get areCutsceneEntities(): boolean;
    /**
     * `NETWORK_ARE_HANDLES_THE_SAME` (0x57DBA049E110F217)
     */
    static areHandlesTheSame(): [result: boolean, netHandle1: number, netHandle2: number];
    /**
     * `NETWORK_ARE_SOCIAL_CLUB_POLICIES_CURRENT` (0xBA9775570DB788CF)
     */
    static get areSocialClubPoliciesCurrent(): boolean;
    /**
     * `NETWORK_ARE_TRANSITION_DETAILS_VALID` (0x2615AA2A695930C1)
     */
    static areTransitionDetailsValid(p0: number): boolean;
    /**
     * `NETWORK_ATTACH_SYNCHRONISED_SCENE_TO_ENTITY` (0x478DCBD2A98B705A)
     */
    static attachSynchronisedSceneToEntity(netScene: number, entity: Entity | number, bone: number): void;
    /**
     * `BAD_SPORT_PLAYER_LEFT_DETECTED` (0xEC5E3AF5289DCA81)
     */
    static badSportPlayerLeftDetected(event: number, amountReceived: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * NativeDB Added Parameter 1: int p0
     * NativeDB Added Parameter 2: int p1
     * NativeDB Added Parameter 3: int p2
     * ```
     *
     * `NETWORK_BAIL_TRANSITION` (0xEAA572036990CD1B)
     */
    static bailTransition(): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_BAIL_TRANSITION_QUICKMATCH` (0x023782EFC70585EE)
     */
    static bailTransitionQuickmatch(): void;
    /**
     * `NETWORK_BLOCK_INVITES` (0x34F9E9049454A7A0)
     */
    static blockInvites(toggle: boolean): void;
    /**
     * `NETWORK_BLOCK_JOIN_QUEUE_INVITES` (0xCFEB8AF24FC1D0BB)
     */
    static blockJoinQueueInvites(toggle: boolean): void;
    /**
     * `NETWORK_BLOCK_KICKED_PLAYERS` (0x6B07B9CE4D390375)
     */
    static blockKickedPlayers(p0: boolean): void;
    /**
     * `NETWORK_CACHE_LOCAL_PLAYER_HEAD_BLEND_DATA` (0xBD0BE0BFC927EAC1)
     */
    static cacheLocalPlayerHeadBlendData(): void;
    /**
     * ```
     * 11 - Need to download tunables.
     * 12 - Need to download background script.
     * Returns 1 if the multiplayer is loaded, otherwhise 0.
     * ```
     *
     * `NETWORK_CAN_ACCESS_MULTIPLAYER` (0xAF50DA1A3F8B1BA4)
     */
    static canAccessMultiplayer(loadingState: number): [result: boolean, loadingState: number];
    /**
     * `NETWORK_CAN_BAIL` (0x580CE4438479CC61)
     */
    static get canBail(): boolean;
    /**
     * `NETWORK_CANCEL_RESPAWN_SEARCH` (0xFB8F2A6F3DF08CBE)
     */
    static cancelRespawnSearch(): void;
    /**
     * `NETWORK_CAN_COMMUNICATE_WITH_GAMER` (0xA150A4F065806B1F)
     */
    static canCommunicateWithGamer(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * Same as NETWORK_CAN_COMMUNICATE_WITH_GAMER
     *
     * NETWORK_CAN_*
     * ```
     *
     * `NETWORK_CAN_COMMUNICATE_WITH_GAMER_2` (0x8F5D1AD832AEB06C)
     */
    static canCommunicateWithGamer2(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_CAN_ENTER_MULTIPLAYER` (0x7E782A910C362C25)
     */
    static get canEnterMultiplayer(): boolean;
    /**
     * `NETWORK_CAN_GAMER_PLAY_MULTIPLAYER_WITH_ME` (0x135F9B7B7ADD2185)
     */
    static canGamerPlayMultiplayerWithMe(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_CAN_PLAY_MULTIPLAYER_WITH_GAMER` (0x07DD29D5E22763F1)
     */
    static canPlayMultiplayerWithGamer(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `CAN_REGISTER_MISSION_ENTITIES` (0x69778E7564BADE6D)
     */
    static canRegisterMissionEntities(ped_amt: number, vehicle_amt: number, object_amt: number, pickup_amt: number): boolean;
    /**
     * `CAN_REGISTER_MISSION_OBJECTS` (0x800DD4721A8B008B)
     */
    static canRegisterMissionObjects(amount: number): boolean;
    /**
     * `CAN_REGISTER_MISSION_PEDS` (0xBCBF4FEF9FA5D781)
     */
    static canRegisterMissionPeds(amount: number): boolean;
    /**
     * `CAN_REGISTER_MISSION_PICKUPS` (0x0A49D1CB6E34AF72)
     */
    static canRegisterMissionPickups(amount: number): boolean;
    /**
     * `CAN_REGISTER_MISSION_VEHICLES` (0x7277F1F2E085EE74)
     */
    static canRegisterMissionVehicles(amount: number): boolean;
    /**
     * `NETWORK_CAN_SESSION_END` (0x4EEBC3694E49C572)
     */
    static get canSessionEnd(): boolean;
    /**
     * `NETWORK_CAN_SET_WAYPOINT` (0xC927EC229934AF60)
     */
    static get canSetWaypoint(): boolean;
    /**
     * `NETWORK_CAN_VIEW_GAMER_USER_CONTENT` (0xB57A49545BA53CE7)
     */
    static canViewGamerUserContent(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_CHANGE_TRANSITION_SLOTS` (0xEEEDA5E6D7080987)
     */
    static changeTransitionSlots(p0: number, p1: number): void;
    /**
     * `NETWORK_CHECK_COMMUNICATION_PRIVILEGES` (0x83F28CE49FBBFFBA)
     */
    static checkCommunicationPrivileges(p0: number, p1: number, p2: boolean): boolean;
    /**
     * Checks if the friendDataIndex in the friend data manager contains the data for the specified networkHandle
     *
     * `NETWORK_CHECK_DATA_MANAGER_SUCCEEDED_FOR_HANDLE` (0x44B37CDCAE765AAE)
     */
    static checkDataManagerSucceededForHandle(friendDataIndex: number, networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_CHECK_USER_CONTENT_PRIVILEGES` (0x595F028698072DD9)
     */
    static checkUserContentPrivileges(p0: number, p1: number, p2: boolean): boolean;
    /**
     * ```
     * Only documented...
     * ```
     *
     * `NETWORK_CLAN_ANIMATION` (0x729E3401F0430686)
     */
    static clanAnimation(animDict: string, animName: string): boolean;
    /**
     * `NETWORK_CLAN_ANY_DOWNLOAD_MEMBERSHIP_PENDING` (0xB3F64A6A91432477)
     */
    static clanAnyDownloadMembershipPending(): boolean;
    /**
     * `NETWORK_CLAN_DOWNLOAD_MEMBERSHIP` (0xA989044E70010ABE)
     */
    static clanDownloadMembership(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_CLAN_DOWNLOAD_MEMBERSHIP_PENDING` (0x5B9E023DC6EBEDC0)
     */
    static clanDownloadMembershipPending(p0: number): [result: boolean, p0: number];
    /**
     * `NETWORK_CLAN_GET_EMBLEM_TXD_NAME` (0x5835D9CD92E83184)
     */
    static clanGetEmblemTxdName(txdName: string): [result: boolean, netHandle: number];
    /**
     * `NETWORK_CLAN_GET_LOCAL_MEMBERSHIPS_COUNT` (0x1F471B79ACC90BEF)
     */
    static clanGetLocalMembershipsCount(): number;
    /**
     * Retrieves a membership for a player, from the cache (i.e. downloaded via NETWORK_CLAN_DOWNLOAD_MEMBERSHIP).
     *
     * Test C++ code:
     * https://pastebin.com/CD8wni4C
     * @param membershipIndex If the player has multiple crews/memberships, use \[0-9], or -1 to get the active crew/membership.
     *
     * `NETWORK_CLAN_GET_MEMBERSHIP` (0xC8BC2011F67B3411)
     */
    static clanGetMembership(membershipIndex: number): [result: boolean, networkHandle: number, clanMembership: number];
    /**
     * `NETWORK_CLAN_GET_MEMBERSHIP_COUNT` (0xAAB11F6C4ADBC2C1)
     */
    static clanGetMembershipCount(p0: number): [result: number, p0: number];
    /**
     * `NETWORK_CLAN_GET_MEMBERSHIP_DESC` (0x48DE78AF2C8885B8)
     */
    static clanGetMembershipDesc(p1: number): [result: boolean, memberDesc: number];
    /**
     * Checks if a crew/membership for a player, from the cache (i.e. downloaded via NETWORK_CLAN_DOWNLOAD_MEMBERSHIP) is valid.
     * @param membershipIndex If the player has multiple crews/memberships, use \[0-9], or -1 to get the active crew/membership.
     *
     * `NETWORK_CLAN_GET_MEMBERSHIP_VALID` (0x48A59CF88D43DF0E)
     */
    static clanGetMembershipValid(membershipIndex: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * bufferSize is 35 in the scripts.
     * ```
     *
     * `NETWORK_CLAN_GET_UI_FORMATTED_TAG` (0xF45352426FF3A4F0)
     */
    static clanGetUiFormattedTag(bufferSize: number, formattedTag: string): number;
    /**
     * `NETWORK_CLAN_IS_EMBLEM_READY` (0xA134777FF7F33331)
     */
    static clanIsEmblemReady(p0: number, p1: number): [result: boolean, p1: number];
    /**
     * ```
     * bufferSize is 35 in the scripts.
     * ```
     *
     * `NETWORK_CLAN_IS_ROCKSTAR_CLAN` (0x7543BB439F63792B)
     */
    static clanIsRockstarClan(bufferSize: number): [result: boolean, clanDesc: number];
    /**
     * `NETWORK_CLAN_JOIN` (0x9FAAA4F4FC71F87F)
     */
    static clanJoin(clanDesc: number): boolean;
    /**
     * ```
     * bufferSize is 35 in the scripts.
     * bufferSize is the elementCount of p0(desc), sizeof(p0) == 280 == p1*8 == 35 * 8, p2(netHandle) is obtained from NETWORK::NETWORK_HANDLE_FROM_PLAYER.  And no, I can't explain why 35 * sizeof(int) == 280 and not 140, but I'll get back to you on that.
     * the answer is: because p0 an int64_t* / int64_t[35].  and FYI p2 is an int64_t[13]
     * pastebin.com/cSZniHak
     * ```
     *
     * `NETWORK_CLAN_PLAYER_GET_DESC` (0xEEE6EACBE8874FBA)
     */
    static clanPlayerGetDesc(bufferSize: number): [result: boolean, clanDesc: number, networkHandle: number];
    /**
     * `NETWORK_CLAN_PLAYER_IS_ACTIVE` (0xB124B57F571D8F18)
     */
    static clanPlayerIsActive(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_CLAN_RELEASE_EMBLEM` (0x113E6E3E50E286B0)
     */
    static clanReleaseEmblem(p0: number): void;
    /**
     * `NETWORK_CLAN_REMOTE_MEMBERSHIPS_ARE_IN_CACHE` (0xBB6E6FEE99D866B2)
     */
    static clanRemoteMembershipsAreInCache(p0: number): [result: boolean, p0: number];
    /**
     * `NETWORK_CLAN_REQUEST_EMBLEM` (0x13518FF1C6B28938)
     */
    static clanRequestEmblem(p0: number): boolean;
    /**
     * `NETWORK_CLAN_SERVICE_IS_VALID` (0x579CCED0265D4896)
     */
    static clanServiceIsValid(): boolean;
    /**
     * `NETWORK_CLEAR_CLOCK_TIME_OVERRIDE` (0xD972DF67326F966E)
     */
    static clearClockTimeOverride(): void;
    /**
     * `NETWORK_CLEAR_FOLLOWERS` (0x058F43EC59A8631A)
     */
    static clearFollowers(): void;
    /**
     * `NETWORK_CLEAR_FOLLOW_INVITE` (0x439BFDE3CD0610F6)
     */
    static clearFollowInvite(): number;
    /**
     * `NETWORK_CLEAR_FOUND_GAMERS` (0x6D14CCEE1B40381A)
     */
    static clearFoundGamers(): void;
    /**
     * `NETWORK_CLEAR_GET_GAMER_STATUS` (0x86E0660E4F5C956D)
     */
    static clearGetGamerStatus(): void;
    /**
     * `NETWORK_CLEAR_GROUP_ACTIVITY` (0x1888694923EF4591)
     */
    static clearGroupActivity(): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `CLEAR_LAUNCH_PARAMS` (0x966DD84FB6A46017)
     */
    static clearLaunchParams(): void;
    /**
     * `NETWORK_CLEAR_PROPERTY_ID` (0xC2B82527CA77053E)
     */
    static clearPropertyId(): void;
    /**
     * `NETWORK_CLEAR_TRANSITION_CREATOR_HANDLE` (0xFB3272229A82C759)
     */
    static clearTransitionCreatorHandle(): void;
    /**
     * `NETWORK_CLEAR_VOICE_CHANNEL` (0xE036A705F989E049)
     */
    static clearVoiceChannel(): void;
    /**
     * `NETWORK_CLEAR_VOICE_PROXIMITY_OVERRIDE` (0xF03755696450470C)
     */
    static clearVoiceProximityOverride(): void;
    /**
     * `NETWORK_CLOSE_TRANSITION_MATCHMAKING` (0x43F4DBA69710E01E)
     */
    static closeTransitionMatchmaking(): void;
    /**
     * ```
     * Downloads prod.cloud.rockstargames.com/titles/gta5/[platform]/check.json
     * ```
     *
     * `CLOUD_CHECK_AVAILABILITY` (0x4F18196C8D38768D)
     */
    static cloudCheckAvailability(): void;
    /**
     * `CLOUD_DELETE_MEMBER_FILE` (0xC64DED7EF0D2FE37)
     */
    static cloudDeleteMemberFile(p0: string): number;
    /**
     * `CLOUD_DID_REQUEST_SUCCEED` (0x3A3D5568AF297CD5)
     */
    static cloudDidRequestSucceed(handle: number): boolean;
    /**
     * `CLOUD_GET_AVAILABILITY_CHECK_RESULT` (0x0B0CC10720653F3B)
     */
    static cloudGetAvailabilityCheckResult(): boolean;
    /**
     * `CLOUD_HAS_REQUEST_COMPLETED` (0x4C61B39930D045DA)
     */
    static cloudHasRequestCompleted(handle: number): boolean;
    /**
     * `CLOUD_IS_CHECKING_AVAILABILITY` (0xC7ABAC5DE675EE3B)
     */
    static cloudIsCheckingAvailability(): boolean;
    /**
     * Returns POSIX timestamp.
     *
     * Renamed from `_GET_POSIX_TIME` to `GET_CLOUD_TIME_AS_INT` because of conflicting native names ([`0xDA488F299A5B164E`](#\_0xDA488F299A5B164E))
     *
     * `GET_CLOUD_TIME_AS_INT` (0x9A73240B49945C76)
     */
    static get cloudTimeAsInt(): number;
    /**
     * ```
     * Same as GET_CLOUD_TIME_AS_INT but returns the value as a hex string (%I64X).
     * ```
     *
     * `GET_CLOUD_TIME_AS_STRING` (0xF12E6CD06C73D69E)
     */
    static get cloudTimeAsString(): string;
    /**
     * ```
     * Takes the specified time and writes it to the structure specified in the second argument.
     * struct date_time
     * {
     *     alignas(8) int year;
     *     alignas(8) int month;
     *     alignas(8) int day;
     *     alignas(8) int hour;
     *     alignas(8) int minute;
     *     alignas(8) int second;
     * };
     * ```
     *
     * `CONVERT_POSIX_TIME` (0xAC97AF97FA68E5D5)
     */
    static convertPosixTime(posixTime: number, timeStructure: number): number;
    /**
     * Creates a networked synchronized scene.
     * Be sure to actually start the scene with [`NETWORK_START_SYNCHRONISED_SCENE`](#\_0x9A1B3FCDB36C8697) after you're done adding peds or entities to the scene.
     * @param coords X coord of the scene position (If the scene is for an object, the position should be of the object's coordinates most of the time) / Y coord of the scene position. / Z coord of the scene position.
     * @param rot Value x of the scene rotation. / Value y of the scene rotation. / Value z of the scene rotation (It's heading).
     * @param rotationOrder Rotation order. Default is 2.
     * @param holdLastFrame If true, the scene stays on the last frame once it finishes, making `GetSynchronizedScenePhase` keep returning `1.0`. Script is expected to clean up it's memory and stop the animation if this is passed as true and the phase reaches `1.0`.
     * @param looped If true, the scene will be looped and `holdLastFrame` will be disregarded.
     * @param phaseToStopScene Which phase (from `0.0` to `1.0` to stop the scene. Default is `1.0`)
     * @param phaseToStartScene Which phase (from `0.0` to `1.0` to start the scene. Default is `0.0`)
     * @param animSpeed Speed of the animation. Default is `1.0`
     *
     * `NETWORK_CREATE_SYNCHRONISED_SCENE` (0x7CD6BC4C2BBDD526)
     */
    static createSynchronisedScene(coords: Vec3Like, rot: Vec3Like, rotationOrder: RotationOrder | (number & {}), holdLastFrame: boolean, looped: boolean, phaseToStopScene: number, phaseToStartScene: number, animSpeed: number): number;
    /**
     * `NETWORK_DID_FIND_GAMERS_SUCCEED` (0xF9B83B77929D8863)
     */
    static didFindGamersSucceed(): boolean;
    /**
     * `NETWORK_DID_GET_GAMER_STATUS_SUCCEED` (0x5AE17C6B0134B7F1)
     */
    static didGetGamerStatusSucceed(): boolean;
    /**
     * `NETWORK_DISABLE_LEAVE_REMOTE_PED_BEHIND` (0xC505036A35AFD01B)
     */
    static disableLeaveRemotePedBehind(toggle: boolean): void;
    /**
     * `NETWORK_DISABLE_PROXIMITY_MIGRATION` (0x407091CF6037118E)
     */
    static disableProximityMigration(netID: number): void;
    /**
     * ```
     * Hardcoded to return -1.
     * ```
     *
     * `NETWORK_DISPLAYNAMES_FROM_HANDLES_START` (0xD66C9E72B3CC4982)
     */
    static displaynamesFromHandlesStart(p1: number): [result: number, p0: number];
    /**
     * `NETWORK_DOES_ENTITY_EXIST_WITH_NETWORK_ID` (0x18A47D074708FD68)
     */
    static doesEntityExistWithNetworkId(netId: number): boolean;
    /**
     * `NETWORK_DOES_NETWORK_ID_EXIST` (0x38CE16C96BD11344)
     */
    static doesNetworkIdExist(netId: number): boolean;
    /**
     * `NETWORK_DOES_TUNABLE_EXIST` (0x85E5F8B9B898B20A)
     */
    static doesTunableExist(tunableContext: string, tunableName: string): boolean;
    /**
     * `NETWORK_DOES_TUNABLE_EXIST_HASH` (0xE4E53E1419D81127)
     */
    static doesTunableExistHash(tunableContext: number | string, tunableName: number | string): boolean;
    /**
     * ```
     * NativeDB Added Parameter 5: Any p4
     * NativeDB Added Parameter 6: Any p5
     * ```
     *
     * `NETWORK_DO_TRANSITION_QUICKMATCH` (0x71FB0EBCD4915D56)
     */
    static doTransitionQuickmatch(p0: number, p1: number, p2: number, p3: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 5: Any p4
     * NativeDB Added Parameter 6: Any p5
     * ```
     *
     * `NETWORK_DO_TRANSITION_QUICKMATCH_ASYNC` (0xA091A5E44F0072E5)
     */
    static doTransitionQuickmatchAsync(p0: number, p1: number, p2: number, p3: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 7: Any p6
     * NativeDB Added Parameter 8: Any p7
     * ```
     *
     * `NETWORK_DO_TRANSITION_QUICKMATCH_WITH_GROUP` (0x9C4AB58491FDC98A)
     */
    static doTransitionQuickmatchWithGroup(p0: number, p1: number, p2: number, p3: number, p5: number): [result: boolean, p4: number];
    /**
     * ```
     * p2 is true 3/4 of the occurrences I found.
     * 'players' is the number of players for a session. On PS3/360 it's always 18. On PC it's 32.
     * ```
     *
     * `NETWORK_DO_TRANSITION_TO_FREEMODE` (0x3AAD8B2FCA1E289F)
     */
    static doTransitionToFreemode(p1: number, p2: boolean, players: number, p4: boolean): [result: boolean, p0: number];
    /**
     * `NETWORK_DO_TRANSITION_TO_GAME` (0x3E9BB38102A589B0)
     */
    static doTransitionToGame(p0: boolean, maxPlayers: number): boolean;
    /**
     * `NETWORK_DO_TRANSITION_TO_NEW_FREEMODE` (0x9E80A5BA8109F974)
     */
    static doTransitionToNewFreemode(players: number, p3: boolean, p4: boolean, p5: boolean): [result: boolean, p0: number, p1: number];
    /**
     * `NETWORK_DO_TRANSITION_TO_NEW_GAME` (0x4665F51EFED00034)
     */
    static doTransitionToNewGame(p0: boolean, maxPlayers: number, p2: boolean): boolean;
    /**
     * `NETWORK_END_TUTORIAL_SESSION` (0xD0AFAFF5A51D72F7)
     */
    static endTutorialSession(): void;
    /**
     * `NETWORK_ENTITY_AREA_DOES_EXIST` (0xE64A3CA08DFA37A9)
     */
    static entityAreaDoesExist(areaHandle: number): boolean;
    /**
     * `NETWORK_ENTITY_AREA_IS_OCCUPIED` (0x4A2D4E8BF4265B0F)
     */
    static entityAreaIsOccupied(areaHandle: number): boolean;
    /**
     * `FACEBOOK_DO_UNK_CHECK` (0xA75E2B6733DA5142)
     */
    static facebookDoUnkCheck(): boolean;
    /**
     * `FACEBOOK_IS_AVAILABLE` (0x43865688AE10F0D7)
     */
    static facebookIsAvailable(): boolean;
    /**
     * `FACEBOOK_IS_SENDING_DATA` (0x62B9FEC9A11F10EF)
     */
    static facebookIsSendingData(): boolean;
    /**
     * `FACEBOOK_SET_CREATE_CHARACTER_COMPLETE` (0xDC48473142545431)
     */
    static facebookSetCreateCharacterComplete(): boolean;
    /**
     * `FACEBOOK_SET_HEIST_COMPLETE` (0x098AB65B9ED9A9EC)
     */
    static facebookSetHeistComplete(heistName: string, cashEarned: number, xpEarned: number): boolean;
    /**
     * ```
     * milestoneId:
     * 0 = "percentcomplete"
     * 1 = "storycomplete"
     * 2 = "vehicles"
     * 3 = "properties"
     * 4 = "psych"
     * 5 = "mapreveal"
     * 6 = "prologue"
     * ```
     *
     * `FACEBOOK_SET_MILESTONE_COMPLETE` (0x0AE1F1653B554AB9)
     */
    static facebookSetMilestoneComplete(milestoneId: number): boolean;
    /**
     * ```
     * Hardcoded to not work in SP.
     * ```
     *
     * `FADE_OUT_LOCAL_PLAYER` (0x416DBD4CD6ED8DD2)
     */
    static fadeOutLocalPlayer(p0: boolean): void;
    /**
     * `FILLOUT_PM_PLAYER_LIST` (0xCBBD7C4991B64809)
     */
    static filloutPmPlayerList(p1: number, p2: number): [result: boolean, networkHandle: number];
    /**
     * `FILLOUT_PM_PLAYER_LIST_WITH_NAMES` (0x716B6DB9D1886106)
     */
    static filloutPmPlayerListWithNames(p2: number, p3: number): [result: boolean, p0: number, p1: number];
    /**
     * `NETWORK_FIND_GAMERS_IN_CREW` (0xE532D6811B3A4D2A)
     */
    static findGamersInCrew(p0: number): boolean;
    /**
     * `NETWORK_FIND_MATCHED_GAMERS` (0xF7B2CFDE5C9F700D)
     */
    static findMatchedGamers(p0: number, p1: number, p2: number, p3: number): boolean;
    /**
     * `NETWORK_FINISH_BROADCASTING_DATA` (0x64F62AFB081E260D)
     */
    static finishBroadcastingData(): void;
    /**
     * `NETWORK_FORCE_LOCAL_USE_OF_SYNCED_SCENE_CAMERA` (0xC9B43A33D09CADA7)
     */
    static forceLocalUseOfSyncedSceneCamera(sceneId: number): void;
    /**
     * `NETWORK_GET_FRIEND_COUNT` (0x203F1CFD823B27A4)
     */
    static get friendCount(): number;
    /**
     * `NETWORK_GAMER_HAS_HEADSET` (0xF2FD55CB574BCC55)
     */
    static gamerHasHeadset(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_GET_GAMER_STATUS_FROM_QUEUE` (0x2CC848A861D01493)
     */
    static get gamerStatusFromQueue(): boolean;
    /**
     * `NETWORK_GAMERTAG_FROM_HANDLE_PENDING` (0xB071E27958EF4CF0)
     */
    static gamertagFromHandlePending(): boolean;
    /**
     * `NETWORK_GAMERTAG_FROM_HANDLE_START` (0x9F0C0A981D73FA56)
     */
    static gamertagFromHandleStart(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_GAMERTAG_FROM_HANDLE_SUCCEEDED` (0xFD00798DBA7523DD)
     */
    static gamertagFromHandleSucceeded(): boolean;
    /**
     * `NETWORK_GET_ACTIVITY_PLAYER_NUM` (0x73E2B500410DA5A2)
     */
    static getActivityPlayerNum(p0: boolean): number;
    /**
     * `NETWORK_GET_BACKGROUND_LOADING_RECIPIENTS` (0x97A770BEEF227E2B)
     */
    static getBackgroundLoadingRecipients(p0: number, p1: number): [result: boolean, p2: number, p3: number];
    /**
     * ```
     * index2 is unused
     * ```
     *
     * `GET_COMMERCE_ITEM_CAT` (0x6F44CBF56D79FAC0)
     */
    static getCommerceItemCat(index: number, index2: number): string;
    /**
     * `GET_COMMERCE_ITEM_ID` (0x662635855957C411)
     */
    static getCommerceItemId(index: number): string;
    /**
     * `GET_COMMERCE_ITEM_NAME` (0xB4271092CA7EDF48)
     */
    static getCommerceItemName(index: number): string;
    /**
     * `GET_COMMERCE_ITEM_NUM_CATS` (0x2A7776C709904AB0)
     */
    static getCommerceItemNumCats(index: number): number;
    /**
     * ```
     * NativeDB Added Parameter 3: int p2
     * ```
     *
     * `GET_COMMERCE_ITEM_TEXTURENAME` (0x722F5D28B61C5EA8)
     */
    static getCommerceItemTexturename(index: number): string;
    /**
     * `GET_COMMERCE_PRODUCT_PRICE` (0xCA94551B50B4932C)
     */
    static getCommerceProductPrice(index: number): string;
    /**
     * ```
     * Return the content modifier id (the tunables context if you want) of a specific content.
     * It takes the content hash (which is the mission id hash), and return the content modifier id, used as the tunables context.
     * The mission id can be found on the Social club, for example, 'socialclub.rockstargames.com/games/gtav/jobs/job/A8M6Bz8MLEC5xngvDCzGwA'
     * 'A8M6Bz8MLEC5xngvDCzGwA' is the mission id, so the game hash this and use it as the parameter for this native.
     * ```
     *
     * `NETWORK_GET_CONTENT_MODIFIER_LIST_ID` (0x187382F8A3E0A6C3)
     */
    static getContentModifierListId(contentHash: number | string): number;
    /**
     * `NETWORK_GET_CURRENTLY_SELECTED_GAMER_HANDLE_FROM_INVITE_MENU` (0x74881E6BCAE2327C)
     */
    static getCurrentlySelectedGamerHandleFromInviteMenu(p0: number): [result: boolean, p0: number];
    /**
     * `NETWORK_GET_DESTROYER_OF_ENTITY` (0x4CACA84440FA26F6)
     */
    static getDestroyerOfEntity(p0: number, p1: number, weaponHash: number | string): [result: boolean, weaponHash: number];
    /**
     * `NETWORK_GET_DESTROYER_OF_NETWORK_ID` (0x7A1ADEEF01740A24)
     */
    static getDestroyerOfNetworkId(netId: number, weaponHash: number | string): [result: number, weaponHash: number];
    /**
     * `NETWORK_GET_DISPLAYNAMES_FROM_HANDLES` (0x58CC181719256197)
     */
    static getDisplaynamesFromHandles(p0: number, p1: number, p2: number): number;
    /**
     * `NETWORK_GET_FOUND_GAMER` (0x9DCFF2AFB68B3476)
     */
    static getFoundGamer(p1: number): [result: boolean, p0: number];
    /**
     * `NETWORK_GET_FRIEND_NAME` (0xE11EBBB2A783FE8B)
     */
    static getFriendName(friendIndex: number): string;
    /**
     * `NETWORK_GET_FRIEND_NAME_FROM_INDEX` (0x4164F227D052E293)
     */
    static getFriendNameFromIndex(friendIndex: number): string;
    /**
     * `NETWORK_GET_GAMER_STATUS_RESULT` (0x02A8BEC6FD9AF660)
     */
    static getGamerStatusResult(p1: number): [result: boolean, p0: number];
    /**
     * `NETWORK_GET_GAMERTAG_FROM_HANDLE` (0x426141162EBE5CDB)
     */
    static getGamertagFromHandle(networkHandle: number): [result: string, networkHandle: number];
    /**
     * `NETWORK_GET_GLOBAL_MULTIPLAYER_CLOCK` (0x6D03BFBD643B2A02)
     */
    static getGlobalMultiplayerClock(): [hours: number, minutes: number, seconds: number];
    /**
     * ```
     * Retrieves the local player's NetworkHandle* and stores it in the given buffer.
     * * Currently unknown struct
     * ```
     *
     * `NETWORK_GET_LOCAL_HANDLE` (0xE86051786B66CD8E)
     */
    static getLocalHandle(bufferSize: number): number;
    /**
     * Returns a local synchronized scene handle of a networked synchronised scene.
     * @param netSceneId Network synchronised scene ID (returned by [`NETWORK_CREATE_SYNCHRONISED_SCENE`](#\_0x7CD6BC4C2BBDD526)).
     *
     * `NETWORK_GET_LOCAL_SCENE_FROM_NETWORK_ID` (0x02C40BF885C567B6)
     */
    static getLocalSceneFromNetworkId(netSceneId: number): number;
    /**
     * `GET_NUM_CREATED_MISSION_OBJECTS` (0x12B6281B6C6706C0)
     */
    static getNumCreatedMissionObjects(p0: boolean): number;
    /**
     * `GET_NUM_CREATED_MISSION_PEDS` (0xCB215C4B56A7FAE7)
     */
    static getNumCreatedMissionPeds(p0: boolean): number;
    /**
     * `GET_NUM_CREATED_MISSION_VEHICLES` (0x0CD9AB83489430EA)
     */
    static getNumCreatedMissionVehicles(p0: boolean): number;
    /**
     * ```
     * p0 appears to be for MP
     * ```
     *
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `GET_NUM_RESERVED_MISSION_OBJECTS` (0xAA81B5F10BC43AC2)
     */
    static getNumReservedMissionObjects(p0: boolean): number;
    /**
     * ```
     * p0 appears to be for MP
     * ```
     *
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `GET_NUM_RESERVED_MISSION_PEDS` (0x1F13D5AE5CB17E17)
     */
    static getNumReservedMissionPeds(p0: boolean): number;
    /**
     * ```
     * p0 appears to be for MP
     * ```
     *
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `GET_NUM_RESERVED_MISSION_VEHICLES` (0xCF3A965906452031)
     */
    static getNumReservedMissionVehicles(p0: boolean): number;
    /**
     * `NETWORK_GET_NUM_SCRIPT_PARTICIPANTS` (0x3658E8CD94FC121A)
     */
    static getNumScriptParticipants(p1: number, p2: number): [result: number, p0: number];
    /**
     * `NETWORK_GET_PARTICIPANT_INDEX` (0x1B84DF6AF2A46938)
     */
    static getParticipantIndex(index: number): number;
    /**
     * `NETWORK_GET_PLATFORM_PARTY_MEMBERS` (0x120364DE2845DAF8)
     */
    static getPlatformPartyMembers(dataSize: number): [result: number, data: number];
    /**
     * `NETWORK_GET_PRESENCE_INVITE_CONTENT_ID` (0x24409FC4C55CB22D)
     */
    static getPresenceInviteContentId(p0: number): string;
    /**
     * `NETWORK_GET_PRESENCE_INVITE_FROM_ADMIN` (0x3DBF2DF0AEB7D289)
     */
    static getPresenceInviteFromAdmin(p0: number): boolean;
    /**
     * `NETWORK_GET_PRESENCE_INVITE_HANDLE` (0x38D5B0FEBB086F75)
     */
    static getPresenceInviteHandle(p0: number, p1: number): [result: boolean, p1: number];
    /**
     * `NETWORK_GET_PRESENCE_INVITE_ID` (0xDFF09646E12EC386)
     */
    static getPresenceInviteId(p0: number): number;
    /**
     * Returns the Name of the inviter of the specific selected Invite.
     *
     * `NETWORK_GET_PRESENCE_INVITE_INVITER` (0x4962CC4AA2F345B7)
     */
    static getPresenceInviteInviter(inviteIndex: number): string;
    /**
     * `NETWORK_GET_PRESENCE_INVITE_IS_TOURNAMENT` (0x8806CEBFABD3CE05)
     */
    static getPresenceInviteIsTournament(p0: number): boolean;
    /**
     * `NETWORK_GET_PRESENCE_INVITE_PLAYLIST_CURRENT` (0x728C4CC7920CD102)
     */
    static getPresenceInvitePlaylistCurrent(p0: number): number;
    /**
     * `NETWORK_GET_PRESENCE_INVITE_PLAYLIST_LENGTH` (0xD39B3FFF8FFDD5BF)
     */
    static getPresenceInvitePlaylistLength(p0: number): number;
    /**
     * The Native returns a hash of the session id as string from the specific invite index!
     *
     * `NETWORK_GET_PRESENCE_INVITE_SESSION_ID` (0x26E1CD96B0903D60)
     */
    static getPresenceInviteSessionId(inviteIndex: number): number;
    /**
     * `NETWORK_GET_PRIMARY_CLAN_DATA_CANCEL` (0x042E4B70B93E6054)
     */
    static getPrimaryClanDataCancel(): void;
    /**
     * `NETWORK_GET_PRIMARY_CLAN_DATA_NEW` (0xC080FF658B2E41DA)
     */
    static getPrimaryClanDataNew(): [result: boolean, p0: number, p1: number];
    /**
     * `NETWORK_GET_PRIMARY_CLAN_DATA_START` (0xCE86D8191B762107)
     */
    static getPrimaryClanDataStart(p1: number): [result: boolean, p0: number];
    /**
     * ```
     * Same as GET_RANDOM_INT_IN_RANGE
     * ```
     *
     * `NETWORK_GET_RANDOM_INT_RANGED` (0xE30CF56F1EFA5F43)
     */
    static getRandomIntRanged(rangeStart: number, rangeEnd: number): number;
    /**
     * ```
     * Based on scripts such as in freemode.c how they call their vars vVar and fVar the 2nd and 3rd param it a Vector3 and Float, but the first is based on get_random_int_in_range..
     * ```
     *
     * `NETWORK_GET_RESPAWN_RESULT` (0x371EA43692861CF1)
     */
    static getRespawnResult(randomInt: number): [coordinates: Vector3, heading: number];
    /**
     * `NETWORK_GET_RESPAWN_RESULT_FLAGS` (0x6C34F1208B8923FD)
     */
    static getRespawnResultFlags(p0: number): number;
    /**
     * ```
     * 0 = succeeded
     * 1 = pending
     * 2 = failed
     * ```
     *
     * `GET_STATUS_OF_TEXTURE_DOWNLOAD` (0x8BD6C6DEA20E82C6)
     */
    static getStatusOfTextureDownload(p0: number): number;
    /**
     * `GET_TIME_AS_STRING` (0x9E23B1777A927DAD)
     */
    static getTimeAsString(time: number): string;
    /**
     * ```
     * Subtracts the second argument from the first.
     * ```
     *
     * `GET_TIME_DIFFERENCE` (0xA2C6FC031D46FFF0)
     */
    static getTimeDifference(timeA: number, timeB: number): number;
    /**
     * ```
     * Adds the first argument to the second.
     * ```
     *
     * `GET_TIME_OFFSET` (0x017008CCDAD48503)
     */
    static getTimeOffset(timeA: number, timeB: number): number;
    /**
     * `NETWORK_GET_TRANSITION_HOST` (0x65042B9774C4435E)
     */
    static getTransitionHost(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * Returns count.
     * ```
     *
     * `NETWORK_GET_TRANSITION_MEMBERS` (0x73B000F7FBC55829)
     */
    static getTransitionMembers(dataCount: number): [result: number, data: number];
    /**
     * `NETWORK_HANDLE_FROM_FRIEND` (0xD45CB817D7E177D2)
     */
    static handleFromFriend(friendIndex: number, bufferSize: number): number;
    /**
     * ```
     * Returns a NetworkHandle* from the specified member ID and stores it in a given buffer.
     * * Currently unknown struct
     * ```
     *
     * `NETWORK_HANDLE_FROM_MEMBER_ID` (0xA0FD21BED61E5C4C)
     */
    static handleFromMemberId(memberId: string, bufferSize: number): number;
    /**
     * ```
     * Returns a NetworkHandle* from the specified user ID and stores it in a given buffer.
     * * Currently unknown struct
     * ```
     *
     * `NETWORK_HANDLE_FROM_USER_ID` (0xDCD51DD8F87AEC5C)
     */
    static handleFromUserId(userId: string, bufferSize: number): number;
    /**
     * `NETWORK_HAS_AGE_RESTRICTED_PROFILE` (0x1353F87E89946207)
     */
    static get hasAgeRestrictedProfile(): boolean;
    /**
     * `NETWORK_HAS_CONTROL_OF_DOOR` (0xCB3C68ADB06195DF)
     */
    static hasControlOfDoor(doorHash: number | string): boolean;
    /**
     * `NETWORK_HAS_CONTROL_OF_NETWORK_ID` (0x4D36070FE0215186)
     */
    static hasControlOfNetworkId(netId: number): boolean;
    /**
     * `NETWORK_HAS_FOLLOW_INVITE` (0x76D9B976C4C09FDE)
     */
    static get hasFollowInvite(): boolean;
    /**
     * ```
     * Returns true if dinput8.dll is present in the game directory.
     * You will get following error message if that is true: "You are attempting to access GTA Online servers with an altered version of the game."
     * ```
     *
     * `NETWORK_HAS_GAME_BEEN_ALTERED` (0x659CF2EF7F550C4F)
     */
    static get hasGameBeenAltered(): boolean;
    /**
     * `NETWORK_HAS_HEADSET` (0xE870F9F1F7B4F1FA)
     */
    static get hasHeadset(): boolean;
    /**
     * `NETWORK_HASH_FROM_GAMER_HANDLE` (0x58575AC3CF2CA8EC)
     */
    static hashFromGamerHandle(networkHandle: number): [result: number, networkHandle: number];
    /**
     * `NETWORK_HAS_INVITE_BEEN_ACKED` (0x71DC455F5CD1C2B1)
     */
    static hasInviteBeenAcked(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_HAS_INVITED_GAMER` (0x4D86CD31E8976ECE)
     */
    static hasInvitedGamer(p0: number): [result: boolean, p0: number];
    /**
     * `NETWORK_HAS_INVITED_GAMER_TO_TRANSITION` (0x7284A47B3540E6CF)
     */
    static hasInvitedGamerToTransition(p0: number): [result: boolean, p0: number];
    /**
     * `HAS_NETWORK_TIME_STARTED` (0x46718ACEEDEAFC84)
     */
    static get hasNetworkTimeStarted(): boolean;
    /**
     * `NETWORK_HAS_PENDING_INVITE` (0xAC8C7B9B88C4A668)
     */
    static get hasPendingInvite(): boolean;
    /**
     * `NETWORK_HAS_RECEIVED_HOST_BROADCAST_DATA` (0x5D10B3795F3FC886)
     */
    static get hasReceivedHostBroadcastData(): boolean;
    /**
     * ```
     * index is always 18 in scripts
     * ```
     *
     * `NETWORK_HAS_ROS_PRIVILEGE` (0xA699957E60D80214)
     */
    static hasRosPrivilege(index: number): boolean;
    /**
     * `NETWORK_HAS_ROS_PRIVILEGE_END_DATE` (0xC22912B1D85F26B1)
     */
    static hasRosPrivilegeEndDate(privilege: number): [result: boolean, banType: number, timeData: Vector3];
    /**
     * `NETWORK_HAS_SOCIAL_CLUB_ACCOUNT` (0x67A5589628E0CFF6)
     */
    static get hasSocialClubAccount(): boolean;
    /**
     * `NETWORK_HAS_SOCIAL_NETWORKING_SHARING_PRIV` (0x76BF03FADBF154F5)
     */
    static get hasSocialNetworkingSharingPriv(): boolean;
    /**
     * `NETWORK_HAS_TRANSITION_INVITE_BEEN_ACKED` (0x3F9990BF5F22759C)
     */
    static hasTransitionInviteBeenAcked(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * Returns whether the signed-in user has valid Rockstar Online Services (ROS) credentials.
     * ```
     *
     * `NETWORK_HAS_VALID_ROS_CREDENTIALS` (0x85443FF4C328F53B)
     */
    static get hasValidRosCredentials(): boolean;
    /**
     * `NETWORK_HAS_VIEW_GAMER_USER_CONTENT_RESULT` (0xCCA4318E1AB03F1F)
     */
    static hasViewGamerUserContentResult(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_HAVE_COMMUNICATION_PRIVILEGES` (0xAEEF48CDF5B6CE7C)
     */
    static haveCommunicationPrivileges(p0: number, player: Player | number): boolean;
    /**
     * `NETWORK_HAVE_ONLINE_PRIVILEGE_2` (0x5EA784D197556507)
     */
    static haveOnlinePrivilege2(): boolean;
    /**
     * `NETWORK_HAVE_ONLINE_PRIVILEGES` (0x25CB5A9F37BFD063)
     */
    static haveOnlinePrivileges(): boolean;
    /**
     * `NETWORK_HAVE_ROS_BANNED_PRIV` (0x8020A73847E0CA7D)
     */
    static haveRosBannedPriv(): boolean;
    /**
     * `NETWORK_HAVE_ROS_CREATE_TICKET_PRIV` (0xA0AD7E2AF5349F61)
     */
    static haveRosCreateTicketPriv(): boolean;
    /**
     * `NETWORK_HAVE_ROS_LEADERBOARD_WRITE_PRIV` (0x422D396F80A96547)
     */
    static haveRosLeaderboardWritePriv(): boolean;
    /**
     * `NETWORK_HAVE_ROS_MULTIPLAYER_PRIV` (0x5F91D5D0B36AA310)
     */
    static haveRosMultiplayerPriv(): boolean;
    /**
     * `NETWORK_HAVE_ROS_SOCIAL_CLUB_PRIV` (0x606E4D3E3CCCF3EB)
     */
    static haveRosSocialClubPriv(): boolean;
    /**
     * `NETWORK_HAVE_USER_CONTENT_PRIVILEGES` (0x72D918C99BCACC54)
     */
    static haveUserContentPrivileges(p0: number): boolean;
    /**
     * From what I can tell it looks like it does the following:
     *
     * Creates/hosts a new transition to another online session, using this in FiveM will result in other players being disconencted from the server/preventing them from joining. This is most likely because I entered the wrong session parameters since they're pretty much all unknown right now.
     *
     * You also need to use `NetworkJoinTransition(Player player)` and `NetworkLaunchTransition()`.
     * @param p0 Unknown int
     * @param p1 Unknown int
     * @param p2 Unknown int
     * @param p3 Unknown int
     * @param p4 Unknown always 0 in decompiled scripts
     * @param p5 BOOL purpose unknown, both 0 and 1 are used in decompiled scripts.
     * @param p6 BOOL purpose unknown, both 0 and 1 are used in decompiled scripts.
     * @param p7 Unknown int, it's an int according to decompiled scripts, however the value is always 0 or 1.
     * @param p8 Unknown int, it's an int according to decompiled scripts, however the value is always 0 or 1.
     * @param p9 Unknown int, sometimes 0, but also 32768 or 16384 appear in decompiled scripst, maybe a flag of some sort?
     *
     * `NETWORK_HOST_TRANSITION` (0xA60BB5CE242BB254)
     */
    static hostTransition(p0: number, p1: number, p2: number, p3: number, p4: number, p5: boolean, p6: boolean, p7: number, p8: number, p9: number): boolean;
    /**
     * `NETWORK_GET_INSTANCE_ID_OF_THIS_SCRIPT` (0x638A3A81733086DB)
     */
    static get instanceIdOfThisScript(): number;
    /**
     * `NETWORK_INVITE_GAMERS` (0x9D80CD1D0E6327DE)
     */
    static inviteGamers(p1: number): [result: boolean, p0: number, p2: number, p3: number];
    /**
     * `NETWORK_INVITE_GAMERS_TO_TRANSITION` (0x4A595C32F77DFF76)
     */
    static inviteGamersToTransition(p1: number): [result: boolean, p0: number];
    /**
     * `NETWORK_IS_ACTIVITY_SESSION` (0x05095437424397FA)
     */
    static get isActivitySession(): boolean;
    /**
     * `NETWORK_IS_ACTIVITY_SPECTATOR` (0x12103B9E0C9F92FB)
     */
    static get isActivitySpectator(): boolean;
    /**
     * `NETWORK_IS_ACTIVITY_SPECTATOR_FROM_HANDLE` (0x2763BBAA72A7BCB9)
     */
    static isActivitySpectatorFromHandle(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_ADDING_FRIEND` (0x6EA101606F6E4D81)
     */
    static isAddingFriend(): number;
    /**
     * `NETWORK_IS_CABLE_CONNECTED` (0xEFFB25453D8600F9)
     */
    static get isCableConnected(): boolean;
    /**
     * ```
     * This would be nice to see if someone is in party chat, but 2 sad notes.
     * 1) It only becomes true if said person is speaking in that party at the time.
     * 2) It will never, become true unless you are in that party with said person.
     * ```
     *
     * `NETWORK_IS_CHATTING_IN_PLATFORM_PARTY` (0x8DE9945BCC9AEC52)
     */
    static isChattingInPlatformParty(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_CLOCK_TIME_OVERRIDDEN` (0xD7C95D322FF57522)
     */
    static get isClockTimeOverridden(): boolean;
    /**
     * `NETWORK_IS_CLOUD_AVAILABLE` (0x9A4CF4F48AD77302)
     */
    static get isCloudAvailable(): boolean;
    /**
     * `NETWORK_IS_CLOUD_BACKGROUND_SCRIPT_REQUEST_PENDING` (0x8132C0EB8B2B3293)
     */
    static get isCloudBackgroundScriptRequestPending(): boolean;
    /**
     * `IS_COMMERCE_DATA_VALID` (0xEA14EEF5B7CD2C30)
     */
    static get isCommerceDataValid(): boolean;
    /**
     * `IS_COMMERCE_STORE_OPEN` (0x2EAC52B4019E2782)
     */
    static get isCommerceStoreOpen(): boolean;
    /**
     * `IS_DAMAGE_TRACKER_ACTIVE_ON_NETWORK_ID` (0x6E192E33AD436366)
     */
    static isDamageTrackerActiveOnNetworkId(netID: number): boolean;
    /**
     * `NETWORK_IS_DOOR_NETWORKED` (0xC01E93FAC20C3346)
     */
    static isDoorNetworked(doorHash: number | string): boolean;
    /**
     * `NETWORK_IS_FINDING_GAMERS` (0xDDDF64C91BFCF0AA)
     */
    static get isFindingGamers(): boolean;
    /**
     * `NETWORK_IS_FRIEND` (0x1A24A179F9B31654)
     */
    static isFriend(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_FRIEND_HANDLE_ONLINE` (0x87EB7A3FFCB314DB)
     */
    static isFriendHandleOnline(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_FRIEND_INDEX_ONLINE` (0xBAD8F2A42B844821)
     */
    static isFriendIndexOnline(friendIndex: number): boolean;
    /**
     * `NETWORK_IS_FRIEND_IN_MULTIPLAYER` (0x57005C18827F3A28)
     */
    static isFriendInMultiplayer(friendName: string): boolean;
    /**
     * ```
     * In scripts R* calls 'NETWORK_GET_FRIEND_NAME' in this param.
     * ```
     *
     * `NETWORK_IS_FRIEND_IN_SAME_TITLE` (0x2EA9A3BEDF3F17B8)
     */
    static isFriendInSameTitle(friendName: string): boolean;
    /**
     * `NETWORK_IS_FRIEND_ONLINE` (0x425A44533437B64D)
     */
    static isFriendOnline(name: string): boolean;
    /**
     * `NETWORK_IS_GAME_IN_PROGRESS` (0x10FAB35428CCC9D7)
     */
    static get isGameInProgress(): boolean;
    /**
     * `NETWORK_IS_GAMER_BLOCKED_BY_ME` (0xE944C4F5AF1B5883)
     */
    static isGamerBlockedByMe(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_GAMER_IN_MY_SESSION` (0x0F10B05DDF8D16E9)
     */
    static isGamerInMySession(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_GAMER_MUTED_BY_ME` (0xCE60DE011B6C7978)
     */
    static isGamerMutedByMe(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_GAMER_TALKING` (0x71C33B22606CD88A)
     */
    static isGamerTalking(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_GETTING_GAMER_STATUS` (0x94A8394D150B013A)
     */
    static get isGettingGamerStatus(): boolean;
    /**
     * `NETWORK_IS_HANDLE_VALID` (0x6F79B93B0A8E4133)
     */
    static isHandleValid(bufferSize: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * If you are host, returns true else returns false.
     * ```
     *
     * `NETWORK_IS_HOST` (0x8DB296B814EDDA07)
     */
    static get isHost(): boolean;
    /**
     * `NETWORK_IS_HOST_OF_THIS_SCRIPT` (0x83CD99A1E6061AB5)
     */
    static get isHostOfThisScript(): boolean;
    /**
     * Checks if the networkHandle is the same as any other user that is signed in on the local machine.
     * For example, if your console has two or more users signed in (on different controllers), the profile that is not controlling the game would be "inactive".
     *
     * `NETWORK_IS_INACTIVE_PROFILE` (0x7E58745504313A2E)
     */
    static isInactiveProfile(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_IN_MP_CUTSCENE` (0x6CC27C9FA2040220)
     */
    static get isInMpCutscene(): boolean;
    /**
     * ```
     * Note according to IDA TU27 X360(Console),
     * This native & 'NETWORK_IS_PARTY_MEMBER' both jump to the same location.
     * Side note: This location just stops where it's at once jumped to.
     * Screenshot for side note,
     * h t t p ://i.imgur.com/m2ci1mF.png
     * h t t p://i.imgur.com/Z0Wx2B6.png
     * ```
     *
     * `NETWORK_IS_IN_PARTY` (0x966C2BC2A7FE3F30)
     */
    static get isInParty(): boolean;
    /**
     * ```
     * Hardcoded to return false.
     * ```
     *
     * `NETWORK_IS_IN_PLATFORM_PARTY` (0x2FC5650B0271CB57)
     */
    static get isInPlatformParty(): boolean;
    /**
     * ```
     * Hardcoded to return false.
     * ```
     *
     * `NETWORK_IS_IN_PLATFORM_PARTY_CHAT` (0xFD8B834A8BA05048)
     */
    static get isInPlatformPartyChat(): boolean;
    /**
     * `NETWORK_IS_IN_SESSION` (0xCA97246103B63917)
     */
    static get isInSession(): boolean;
    /**
     * `NETWORK_IS_IN_SPECTATOR_MODE` (0x048746E388762E11)
     */
    static get isInSpectatorMode(): boolean;
    /**
     * `NETWORK_IS_IN_TRANSITION` (0x68049AEFF83D8F0A)
     */
    static get isInTransition(): boolean;
    /**
     * `NETWORK_IS_IN_TUTORIAL_SESSION` (0xADA24309FE08DACF)
     */
    static get isInTutorialSession(): boolean;
    /**
     * `NETWORK_IS_LOCAL_PLAYER_INVINCIBLE` (0x8A8694B48715B000)
     */
    static get isLocalPlayerInvincible(): boolean;
    /**
     * `NETWORK_IS_LOCAL_TALKING` (0xC0D2AF00BCC234CA)
     */
    static get isLocalTalking(): boolean;
    /**
     * `NETWORK_IS_MULTIPLAYER_DISABLED` (0x9747292807126EDA)
     */
    static get isMultiplayerDisabled(): boolean;
    /**
     * Returns true if the specified network id is controlled by someone else.
     * @param netId The network id for an object or entity.
     *
     * `NETWORK_IS_NETWORK_ID_A_CLONE` (0x7242F8B741CE1086)
     */
    static isNetworkIdAClone(netId: number): boolean;
    /**
     * `IS_NETWORK_ID_OWNED_BY_PARTICIPANT` (0xA1607996431332DF)
     */
    static isNetworkIdOwnedByParticipant(netId: number): boolean;
    /**
     * `NETWORK_IS_OFFLINE_INVITE_PENDING` (0x74698374C45701D2)
     */
    static get isOfflineInvitePending(): boolean;
    /**
     * `NETWORK_IS_PARTICIPANT_ACTIVE` (0x6FF8FF40B6357D45)
     */
    static isParticipantActive(p0: number): boolean;
    /**
     * ```
     * Note according to IDA TU27 X360(Console),
     * This native & 'NETWORK_IS_PARTY_MEMBER' both jump to the same location.
     * Side note: This location just stops where it's at once jumped to.
     * Screenshot for side note,
     * h t t p ://i.imgur.com/m2ci1mF.png
     * h t t p://i.imgur.com/Z0Wx2B6.png
     * ```
     *
     * `NETWORK_IS_PARTY_MEMBER` (0x676ED266AADD31E0)
     */
    static isPartyMember(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * This function is hard-coded to always return 0.
     * ```
     *
     * `NETWORK_IS_PENDING_FRIEND` (0x0BE73DA6984A6E33)
     */
    static isPendingFriend(p0: number): number;
    /**
     * `NETWORK_IS_PSN_AVAILABLE` (0x8D11E61A4ABF49CC)
     */
    static get isPsnAvailable(): boolean;
    /**
     * `NETWORK_IS_SCRIPT_ACTIVE` (0x9D40DF90FAD26098)
     */
    static isScriptActive(scriptName: string, player: Player | number, p2: boolean, p3: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v2245
     * ```
     *
     * `NETWORK_IS_SCRIPT_ACTIVE_BY_HASH` (0xDA7DE67F5FE5EE13)
     */
    static isScriptActiveByHash(scriptHash: number | string, p1: number, p2: boolean, p3: number): boolean;
    /**
     * `NETWORK_IS_SESSION_ACTIVE` (0xD83C2B94E7508980)
     */
    static get isSessionActive(): boolean;
    /**
     * `NETWORK_IS_SESSION_BUSY` (0xF4435D66A8E2905E)
     */
    static get isSessionBusy(): boolean;
    /**
     * ```
     * This checks if player is playing on gta online or not.
     * Please add an if and block your mod if this is "true".
     * ```
     *
     * `NETWORK_IS_SESSION_STARTED` (0x9DE624D2FC4B603F)
     */
    static get isSessionStarted(): boolean;
    /**
     * ```
     * Returns whether the player is signed into Social Club.
     * ```
     *
     * `NETWORK_IS_SIGNED_IN` (0x054354A99211EB96)
     */
    static get isSignedIn(): boolean;
    /**
     * ```
     * Returns whether the game is not in offline mode.
     * seemed not to work for some ppl
     * ```
     *
     * `NETWORK_IS_SIGNED_ONLINE` (0x1077788E268557C2)
     */
    static get isSignedOnline(): boolean;
    /**
     * `IS_SPHERE_VISIBLE_TO_ANOTHER_MACHINE` (0xD82CF8E64C8729D8)
     */
    static isSphereVisibleToAnotherMachine(p0: number, p1: number, p2: number, p3: number): boolean;
    /**
     * `IS_SPHERE_VISIBLE_TO_PLAYER` (0xDC3A310219E5DA62)
     */
    static isSphereVisibleToPlayer(p0: number, p1: number, p2: number, p3: number, p4: number): boolean;
    /**
     * `IS_STORE_AVAILABLE_TO_USER` (0x883D79C4071E18B3)
     */
    static get isStoreAvailableToUser(): boolean;
    /**
     * ```
     * Same as _IS_TEXT_CHAT_ACTIVE, except it does not check if the text chat HUD component is initialized, and therefore may crash.
     * ```
     *
     * `NETWORK_IS_TEXT_CHAT_ACTIVE` (0x5FCF4D7069B09026)
     */
    static get isTextChatActive(): boolean;
    /**
     * `NETWORK_IS_THIS_SCRIPT_MARKED` (0xD1110739EEADB592)
     */
    static isThisScriptMarked(p0: number, p1: boolean, p2: number): boolean;
    /**
     * ```
     * Returns true if the two times are equal; otherwise returns false.
     * ```
     *
     * `IS_TIME_EQUAL_TO` (0xF5BC95857BD6D512)
     */
    static isTimeEqualTo(timeA: number, timeB: number): boolean;
    /**
     * ```
     * Subtracts the second argument from the first, then returns whether the result is negative.
     * ```
     *
     * `IS_TIME_LESS_THAN` (0xCB2CF5148012C8D0)
     */
    static isTimeLessThan(timeA: number, timeB: number): boolean;
    /**
     * ```
     * Subtracts the first argument from the second, then returns whether the result is negative.
     * ```
     *
     * `IS_TIME_MORE_THAN` (0xDE350F8651E4346C)
     */
    static isTimeMoreThan(timeA: number, timeB: number): boolean;
    /**
     * `NETWORK_IS_TRANSITION_BUSY` (0x520F3282A53D26B7)
     */
    static get isTransitionBusy(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_CLOSED_CREW` (0x0DBD5D7E3C5BEC3B)
     */
    static get isTransitionClosedCrew(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_CLOSED_FRIENDS` (0x6512765E3BE78C50)
     */
    static get isTransitionClosedFriends(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_HOST` (0x0B824797C9BF2159)
     */
    static get isTransitionHost(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_HOST_FROM_HANDLE` (0x6B5C83BA3EFE6A10)
     */
    static isTransitionHostFromHandle(networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_IS_TRANSITION_MATCHMAKING` (0x292564C735375EDF)
     */
    static get isTransitionMatchmaking(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_OPEN_TO_MATCHMAKING` (0x37A4494483B9F5C9)
     */
    static get isTransitionOpenToMatchmaking(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_PRIVATE` (0x5A6AA44FF8E931E6)
     */
    static get isTransitionPrivate(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_SOLO` (0x5DC577201723960A)
     */
    static get isTransitionSolo(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_STARTED` (0x53FA83401D9C07FE)
     */
    static get isTransitionStarted(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_TO_GAME` (0x9D7696D8F4FA6CB7)
     */
    static get isTransitionToGame(): boolean;
    /**
     * `NETWORK_IS_TRANSITION_VISIBILITY_LOCKED` (0xD0A484CB2F829FBE)
     */
    static get isTransitionVisibilityLocked(): boolean;
    /**
     * `NETWORK_IS_TUNABLE_CLOUD_REQUEST_PENDING` (0x0467C11ED88B7D28)
     */
    static get isTunableCloudRequestPending(): boolean;
    /**
     * `NETWORK_IS_TUTORIAL_SESSION_CHANGE_PENDING` (0x35F0B98A8387274D)
     */
    static get isTutorialSessionChangePending(): boolean;
    /**
     * `NETWORK_JOIN_GROUP_ACTIVITY` (0xA06509A691D12BE4)
     */
    static joinGroupActivity(): number;
    /**
     * `NETWORK_JOIN_PREVIOUSLY_FAILED_SESSION` (0x59DF79317F85A7E0)
     */
    static joinPreviouslyFailedSession(): boolean;
    /**
     * `NETWORK_JOIN_PREVIOUSLY_FAILED_TRANSITION` (0xFFE1E5B792D92B34)
     */
    static joinPreviouslyFailedTransition(): boolean;
    /**
     * `NETWORK_LAUNCH_TRANSITION` (0x2DCF46CB1A4F0884)
     */
    static launchTransition(): boolean;
    /**
     * `NETWORK_LEAVE_TRANSITION` (0xD23A1A815D21DB19)
     */
    static leaveTransition(): boolean;
    /**
     * `NETWORK_MARK_TRANSITION_GAMER_AS_FULLY_JOINED` (0x5728BB6D63E3FF1D)
     */
    static markTransitionGamerAsFullyJoined(p0: number): [result: boolean, p0: number];
    /**
     * `NETWORK_GET_MAX_FRIENDS` (0xAFEBB0D5D8F687D2)
     */
    static get maxFriends(): number;
    /**
     * `GET_MAX_NUM_NETWORK_OBJECTS` (0xC7BE335216B5EC7C)
     */
    static get maxNumNetworkObjects(): number;
    /**
     * `GET_MAX_NUM_NETWORK_PEDS` (0x0C1F7D49C39D2289)
     */
    static get maxNumNetworkPeds(): number;
    /**
     * `GET_MAX_NUM_NETWORK_PICKUPS` (0xA72835064DD63E4C)
     */
    static get maxNumNetworkPickups(): number;
    /**
     * `GET_MAX_NUM_NETWORK_VEHICLES` (0x0AFCE529F69B21FF)
     */
    static get maxNumNetworkVehicles(): number;
    /**
     * ```
     * Seems to always return 0, but it's used in quite a few loops.
     * for (num3 = 0; num3 < NETWORK::0xCCD8C02D(); num3++)
     *     {
     *         if (NETWORK::NETWORK_IS_PARTICIPANT_ACTIVE(PLAYER::0x98F3B274(num3)) != 0)
     *         {
     *             var num5 = NETWORK::NETWORK_GET_PLAYER_INDEX(PLAYER::0x98F3B274(num3));
     * ```
     *
     * `NETWORK_GET_MAX_NUM_PARTICIPANTS` (0xA6C90FBC38E395EE)
     */
    static get maxNumParticipants(): number;
    /**
     * `NETWORK_MEMBER_ID_FROM_GAMER_HANDLE` (0xC82630132081BB6F)
     */
    static memberIdFromGamerHandle(networkHandle: number): [result: string, networkHandle: number];
    /**
     * ```
     * NativeDB Added Parameter 1: int p0
     * NativeDB Added Parameter 2: int p1
     * NativeDB Added Parameter 3: int p2
     * ```
     *
     * `NETWORK_BAIL` (0x95914459A87EBA28)
     */
    static networkBail(): void;
    /**
     * `GET_NETWORK_TIME` (0x7A5487FE9FAA6B48)
     */
    static get networkTime(): number;
    /**
     * Returns the same value as [`GetNetworkTime`](#\_0x7A5487FE9FAA6B48) in freemode, but as opposed to `GetNetworkTime` it always gets the most recent time, instead of once per tick.
     *
     * Could be used for benchmarking since it can return times in ticks.
     *
     * `GET_NETWORK_TIME_ACCURATE` (0x89023FBBF9200E9F)
     */
    static get networkTimeAccurate(): number;
    /**
     * `NETWORK_GET_NUM_BODY_TRACKERS` (0xD38C4A6D047C019D)
     */
    static get numBodyTrackers(): number;
    /**
     * `GET_NUM_COMMERCE_ITEMS` (0xF2EAC213D5EA0623)
     */
    static get numCommerceItems(): number;
    /**
     * ```
     * Returns the amount of players connected in the current session. Only works when connected to a session/server.
     * ```
     *
     * `NETWORK_GET_NUM_CONNECTED_PLAYERS` (0xA4A79DD2D9600654)
     */
    static get numConnectedPlayers(): number;
    /**
     * `NETWORK_GET_NUM_FOUND_GAMERS` (0xA1B043EE79A916FB)
     */
    static get numFoundGamers(): number;
    /**
     * `NETWORK_GET_NUM_PARTICIPANTS` (0x18D0456E86604654)
     */
    static get numParticipants(): number;
    /**
     * `NETWORK_GET_NUM_PRESENCE_INVITES` (0xCEFA968912D0F78D)
     */
    static get numPresenceInvites(): number;
    /**
     * ```
     * Online version is defined here: update\update.rpf\common\data\version.txt
     * Example:
     * [ONLINE_VERSION_NUMBER]
     * 1.33
     * _GET_ONLINE_VERSION() will return "1.33"
     * ```
     *
     * `GET_ONLINE_VERSION` (0xFCA9373EF340AC0A)
     */
    static get onlineVersion(): string;
    /**
     * ```
     * Has a 3rd param (int) since patch [???].
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: int p2
     * ```
     *
     * `OPEN_COMMERCE_STORE` (0x58C21165F6545892)
     */
    static openCommerceStore(p0: string, p1: string): void;
    /**
     * `NETWORK_OPEN_TRANSITION_MATCHMAKING` (0x2B3A8F7CA3A38FDE)
     */
    static openTransitionMatchmaking(): void;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `NETWORK_OVERRIDE_CLOCK_MILLISECONDS_PER_GAME_MINUTE` (0x42BF1D2E723B6D7E)
     */
    static overrideClockMillisecondsPerGameMinute(ms: number): void;
    /**
     * Overrides the game clock time for the local player, allowing for manipulation of the in-game time. This native is effective in both multiplayer and singleplayer modes.
     *
     * **Note:** Passing wrong data (e.g. hours above 23) will cause the game to crash.
     * @param hours The hour to set (0-23).
     * @param minutes The minute to set (0-59).
     * @param seconds The second to set (0-59).
     *
     * `NETWORK_OVERRIDE_CLOCK_TIME` (0xE679E3E06E363892)
     */
    static overrideClockTime(hours: number, minutes: number, seconds: number): void;
    /**
     * ```
     * p0 is always false in scripts.
     * ```
     *
     * `NETWORK_OVERRIDE_RECEIVE_RESTRICTIONS_ALL` (0x0FF2862B61A58AF9)
     */
    static overrideReceiveRestrictionsAll(toggle: boolean): void;
    /**
     * `NETWORK_OVERRIDE_SEND_RESTRICTIONS_ALL` (0x57B192B4D4AD23D5)
     */
    static overrideSendRestrictionsAll(toggle: boolean): void;
    /**
     * `NETWORK_OVERRIDE_TEAM_RESTRICTIONS` (0x6F697A66CE78674E)
     */
    static overrideTeamRestrictions(team: number, toggle: boolean): void;
    /**
     * `NETWORK_OVERRIDE_TRANSITION_CHAT` (0xAF66059A131AA269)
     */
    static overrideTransitionChat(p0: boolean): void;
    /**
     * ```
     * Return the local Participant ID.
     * This native is exactly the same as 'PARTICIPANT_ID' native.
     * ```
     *
     * `PARTICIPANT_ID_TO_INT` (0x57A3BDDAD8E5AA0A)
     */
    static participantIdToInt(): number;
    /**
     * `NETWORK_GET_PLATFORM_PARTY_UNK` (0x01ABCE5E7CBDA196)
     */
    static get platformPartyUnk(): number;
    /**
     * `NETWORK_PLAYER_GET_CHEATER_REASON` (0x172F75B6EE2233BA)
     */
    static playerGetCheaterReason(): number;
    /**
     * `NETWORK_PLAYER_IS_BADSPORT` (0x19D8DA0E5A68045A)
     */
    static playerIsBadsport(): boolean;
    /**
     * `NETWORK_PLAYER_IS_CHEATER` (0x655B91F1495A9090)
     */
    static playerIsCheater(): boolean;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_GET_POSITION_HASH_OF_THIS_SCRIPT` (0x257ED0FADF750BCF)
     */
    static get positionHashOfThisScript(): number;
    /**
     * `NETWORK_GET_PRIMARY_CLAN_DATA_CLEAR` (0x9AA46BADAD0E27ED)
     */
    static get primaryClanDataClear(): number;
    /**
     * `NETWORK_GET_PRIMARY_CLAN_DATA_PENDING` (0xB5074DB804E28CE7)
     */
    static get primaryClanDataPending(): number;
    /**
     * `NETWORK_GET_PRIMARY_CLAN_DATA_SUCCESS` (0x5B4F04F19376A0BA)
     */
    static get primaryClanDataSuccess(): number;
    /**
     * `NETWORK_QUERY_RESPAWN_RESULTS` (0x3C891A251567DFCE)
     */
    static queryRespawnResults(p0: number): [result: number, p0: number];
    /**
     * `NETWORK_QUEUE_GAMER_FOR_STATUS` (0x85A0EF54A500882C)
     */
    static queueGamerForStatus(p0: number): [result: boolean, p0: number];
    /**
     * Forces the "Are you sure you want to quit Grand Theft Auto V?" warning message (Same as when you Alt+F4) to show.
     * Doesn't work in singleplayer.
     *
     * `NETWORK_QUIT_MP_TO_DESKTOP` (0x45A83257ED02D9BC)
     */
    static quitMpToDesktop(): void;
    /**
     * `NETWORK_GET_RANDOM_INT` (0x599E4FA1F87EB5FF)
     */
    static get randomInt(): number;
    /**
     * `REFRESH_PLAYER_LIST_STATS` (0xE26CCFF8094D8C74)
     */
    static refreshPlayerListStats(p0: number): boolean;
    /**
     * `NETWORK_REGISTER_HOST_BROADCAST_VARIABLES` (0x3E9B2F01C50DF595)
     */
    static registerHostBroadcastVariables(numVars: number): number;
    /**
     * `NETWORK_REGISTER_PLAYER_BROADCAST_VARIABLES` (0x3364AA97340CA215)
     */
    static registerPlayerBroadcastVariables(numVars: number): number;
    /**
     * `NETWORK_REGISTER_TUNABLE_BOOL_HASH` (0x697F508861875B42)
     */
    static registerTunableBoolHash(contextHash: number | string, nameHash: number | string): [result: boolean, value: boolean];
    /**
     * `NETWORK_REGISTER_TUNABLE_FLOAT_HASH` (0x1950DAE9848A4739)
     */
    static registerTunableFloatHash(contextHash: number | string, nameHash: number | string, value: number): [result: boolean, value: number];
    /**
     * `NETWORK_REGISTER_TUNABLE_INT_HASH` (0x3A8B55FDA4C8DDEF)
     */
    static registerTunableIntHash(contextHash: number | string, nameHash: number | string, value: number): [result: boolean, value: number];
    /**
     * `RELEASE_ALL_COMMERCE_ITEM_IMAGES` (0x72D0706CD6CCDB58)
     */
    static releaseAllCommerceItemImages(): void;
    /**
     * ```
     * NativeDB Added Parameter 1: Player player
     * NativeDB Added Parameter 2: int a
     * NativeDB Added Parameter 3: int b
     * ```
     *
     * `REMOTE_CHEAT_DETECTED` (0x472841A026D26D8B)
     */
    static remoteCheatDetected(): boolean;
    /**
     * `NETWORK_REMOVE_ALL_TRANSITION_INVITE` (0x726E0375C7A26368)
     */
    static removeAllTransitionInvite(): void;
    /**
     * `NETWORK_REMOVE_ENTITY_AREA` (0x93CF869BAA0C4874)
     */
    static removeEntityArea(p0: number): boolean;
    /**
     * `NETWORK_REMOVE_PRESENCE_INVITE` (0xF0210268DB0974B1)
     */
    static removePresenceInvite(p0: number): boolean;
    /**
     * `NETWORK_REPORT_MYSELF` (0x5626D9D6810730D5)
     */
    static reportMyself(): void;
    /**
     * `NETWORK_REQUEST_CLOUD_BACKGROUND_SCRIPTS` (0x924426BFFD82E915)
     */
    static requestCloudBackgroundScripts(): boolean;
    /**
     * `NETWORK_REQUEST_CLOUD_TUNABLES` (0x42FB3B532D526E6C)
     */
    static requestCloudTunables(): void;
    /**
     * `REQUEST_COMMERCE_ITEM_IMAGE` (0xA2F952104FC6DD4B)
     */
    static requestCommerceItemImage(index: number): boolean;
    /**
     * `NETWORK_REQUEST_CONTROL_OF_DOOR` (0x870DDFD5A4A796E4)
     */
    static requestControlOfDoor(doorID: number): boolean;
    /**
     * `NETWORK_REQUEST_CONTROL_OF_NETWORK_ID` (0xA670B3662FAFFBD0)
     */
    static requestControlOfNetworkId(netId: number): boolean;
    /**
     * ```
     * Internal logging string: SCRIPT_RESERVING_LOCAL_OBJECTS
     * ```
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `RESERVE_NETWORK_LOCAL_OBJECTS` (0x797F9C5E661D920E)
     */
    static reserveNetworkLocalObjects(amount: number): void;
    /**
     * ```
     * Internal logging string: SCRIPT_RESERVING_LOCAL_PEDS
     * ```
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `RESERVE_NETWORK_LOCAL_PEDS` (0x2C8DF5D129595281)
     */
    static reserveNetworkLocalPeds(amount: number): void;
    /**
     * `RESERVE_NETWORK_LOCAL_VEHICLES` (0x42613035157E4208)
     */
    static reserveNetworkLocalVehicles(amount: number): void;
    /**
     * `RESERVE_NETWORK_MISSION_OBJECTS` (0x4E5C93BD0C32FBF8)
     */
    static reserveNetworkMissionObjects(amount: number): void;
    /**
     * `RESERVE_NETWORK_MISSION_PEDS` (0xB60FEBA45333D36F)
     */
    static reserveNetworkMissionPeds(amount: number): void;
    /**
     * `RESERVE_NETWORK_MISSION_VEHICLES` (0x76B02E21ED27A469)
     */
    static reserveNetworkMissionVehicles(amount: number): void;
    /**
     * `NETWORK_RESET_BODY_TRACKER` (0x72433699B4E6DD64)
     */
    static resetBodyTracker(): void;
    /**
     * Sets the alpha value used by [`_SET_LOCAL_PLAYER_AS_GHOST`](#\_0x5FFE9B4144F9712F), [`SET_NETWORK_VEHICLE_AS_GHOST`](#\_0x6274C4712850841E), and [`_NETWORK_SET_ENTITY_GHOSTED_WITH_OWNER`](#\_0x4BA166079D658ED4).
     *
     * `RESET_GHOSTED_ENTITY_ALPHA` (0x17330EBF2F2124A8)
     */
    static resetGhostedEntityAlpha(): void;
    /**
     * Revives our local player who was previously dead.
     *
     * **Note:** Call this once you resurrect the player (this does not need to be called every frame).
     *
     * ```cpp
     * enum ePlayerSpawnLocation {
     *   // system will decide
     *   SPAWN_LOCATION_AUTOMATIC = 0,
     *   SPAWN_LOCATION_NEAR_DEATH = 1,
     *   SPAWN_LOCATION_NEAR_TEAM_MATES = 2,
     *   // script defined area
     *   SPAWN_LOCATION_MISSION_AREA = 3,
     *   SPAWN_LOCATION_NEAR_OTHER_PLAYERS = 4,
     *   SPAWN_LOCATION_NEAR_CURRENT_POSITION = 5,
     *   SPAWN_LOCATION_AT_CURRENT_POSITION = 6,
     *   SPAWN_LOCATION_NET_TEST_BED = 7,
     *   SPAWN_LOCATION_CUSTOM_SPAWN_POINTS = 8,
     *   SPAWN_LOCATION_OUTSIDE_SIMEON_GARAGE = 9,
     *   SPAWN_LOCATION_NEAR_SPECIFIC_COORDS = 10,
     *   SPAWN_LOCATION_AT_SPECIFIC_COORDS = 11,
     *   SPAWN_LOCATION_AT_AIRPORT_ARRIVALS = 12,
     *   SPAWN_LOCATION_AT_SPECIFIC_COORDS_IF_POSSIBLE = 13,
     *   SPAWN_LOCATION_IN_SPECIFIC_ANGLED_AREA = 14,
     *   SPAWN_LOCATION_NEAREST_RESPAWN_POINT = 15,
     *   SPAWN_LOCATION_AT_SPECIFIC_COORDS_RACE_CORONA = 16,
     *   SPAWN_LOCATION_INSIDE_GARAGE = 17,
     *   SPAWN_LOCATION_INSIDE_PROPERTY = 18,
     *   SPAWN_LOCATION_INSIDE_PROPERTY_OR_GARAGE = 19,
     *   SPAWN_LOCATION_NEAR_DEATH_IMPROMPTU = 20,
     *   SPAWN_LOCATION_NEAR_CURRENT_POSITION_SPREAD_OUT = 21,
     *   SPAWN_LOCATION_NEAREST_RESPAWN_POINT_TO_SPECIFIC_COORDS = 22,
     *   SPAWN_LOCATION_NEAREST_HOSPITAL = 23,
     *   SPAWN_LOCATION_NEAREST_POLICE_STATION = 24,
     *   SPAWN_LOCATION_NEAREST_HOTEL_TO_SPECIFIC_COORDS = 25,
     *   SPAWN_LOCATION_MISSION_AREA_NEAR_CURRENT_POSITION = 26,
     *   SPAWN_LOCATION_PRIVATE_YACHT = 27,
     *   SPAWN_LOCATION_PRIVATE_YACHT_APARTMENT = 28,
     *   SPAWN_LOCATION_PRIVATE_FRIEND_YACHT = 29,
     *   SPAWN_LOCATION_PRIVATE_YACHT_NEAR_SHORE = 30,
     *   SPAWN_LOCATION_NEAR_GANG_BOSS = 31,
     * [...]
     * @param nInvincibilityTime This is the length of time in milliseconds that the player will be invincible for after resurrection.
     * @param bLeaveDeadPed Leaves the dead ped behind when resurrecting.
     *
     * `NETWORK_RESURRECT_LOCAL_PLAYER` (0xEA23C49EAA83ACFB)
     */
    static resurrectLocalPlayer(coords: Vec3Like, heading: number, nInvincibilityTime: number, bLeaveDeadPed: boolean): void;
    /**
     * `NETWORK_GET_ROS_PRIVILEGE_24` (0x593570C289A77688)
     */
    static get rosPrivilege24(): boolean;
    /**
     * `NETWORK_GET_ROS_PRIVILEGE_25` (0x91B87C55093DE351)
     */
    static get rosPrivilege25(): boolean;
    /**
     * `NETWORK_GET_ROS_PRIVILEGE_9` (0x66B59CFFD78467AF)
     */
    static get rosPrivilege9(): boolean;
    /**
     * `NETWORK_GET_SCRIPT_STATUS` (0x57D158647A6BFABF)
     */
    static get scriptStatus(): number;
    /**
     * `NETWORK_SEED_RANDOM_NUMBER_GENERATOR` (0xF1B84178F8674195)
     */
    static seedRandomNumberGenerator(seed: number): void;
    /**
     * `NETWORK_SEND_INVITE_VIA_PRESENCE` (0xC3C7A6AFDB244624)
     */
    static sendInviteViaPresence(p2: number, p3: number): [result: boolean, networkHandle: number, p1: number];
    /**
     * ```
     * String "NETWORK_SEND_PRESENCE_TRANSITION_INVITE" is contained in the function in ida so this one is correct.
     * ```
     *
     * `NETWORK_SEND_PRESENCE_TRANSITION_INVITE` (0xC116FF9B4D488291)
     */
    static sendPresenceTransitionInvite(p2: number, p3: number): [result: boolean, p0: number, p1: number];
    /**
     * ```
     * Message is limited to 64 characters.
     * ```
     *
     * `NETWORK_SEND_TEXT_MESSAGE` (0x3A214F2EC889B100)
     */
    static sendTextMessage(message: string, networkHandle: number): [result: boolean, networkHandle: number];
    /**
     * ```
     * the first arg seems to be the network player handle (&handle) and the second var is pretty much always "" and the third seems to be a number between 0 and ~10 and the 4th is is something like 0 to 5 and I guess the 5th is a bool cuz it is always 0 or 1
     * does this send an invite to a player?
     * ```
     *
     * `NETWORK_SEND_TRANSITION_GAMER_INSTRUCTION` (0x31D1D2B858D25E6B)
     */
    static sendTransitionGamerInstruction(p1: string, p2: number, p3: number, p4: boolean): [result: boolean, networkHandle: number];
    /**
     * `NETWORK_SESSION_ACTIVITY_QUICKMATCH` (0xBE3E347A87ACEB82)
     */
    static sessionActivityQuickmatch(p0: number, p1: number, p2: number, p3: number): boolean;
    /**
     * `NETWORK_SESSION_BLOCK_JOIN_REQUESTS` (0xA73667484D7037C3)
     */
    static sessionBlockJoinRequests(toggle: boolean): void;
    /**
     * `NETWORK_SESSION_CANCEL_INVITE` (0x2FBF47B1B36D36F9)
     */
    static sessionCancelInvite(): void;
    /**
     * `NETWORK_SESSION_CHANGE_SLOTS` (0xB4AB419E0D86ACAE)
     */
    static sessionChangeSlots(p0: number, p1: boolean): void;
    /**
     * `NETWORK_SESSION_CREW_MATCHMAKING` (0x94BC51E9449D917F)
     */
    static sessionCrewMatchmaking(p0: number, p1: number, p2: number, maxPlayers: number, p4: boolean): boolean;
    /**
     * ```
     * p0 is always false and p1 varies.
     * NETWORK_SESSION_END(0, 1)
     * NETWORK_SESSION_END(0, 0)
     * Results in: "Connection to session lost due to an unknown network error. Please return to Grand Theft Auto V and try again later."
     * ```
     *
     * `NETWORK_SESSION_END` (0xA02E59562D711006)
     */
    static sessionEnd(p0: boolean, p1: boolean): boolean;
    /**
     * ```
     * unknown params
     * p0 = 0, 2, or 999 (The global is 999 by default.)
     * p1 = 0 (Always in every script it's found in atleast.)
     * p2 = 0, 3, or 4 (Based on a var that is determined by a function.)
     * p3 = maxPlayers (It's obvious in x360 scripts it's always 18)
     * p4 = 0 (Always in every script it's found in atleast.)
     * p5 = 0 or 1. (1 if network_can_enter_multiplayer, but set to 0 if other checks after that are passed.)
     * p5 is reset to 0 if,
     * Global_1315318 = 0 or Global_1315323 = 9 or 12 or (Global_1312629 = 0 && Global_1312631 = true/1) those are passed.
     * ```
     *
     * `NETWORK_SESSION_ENTER` (0x330ED4D05491934F)
     */
    static sessionEnter(p0: number, p1: number, p2: number, maxPlayers: number, p4: number, p5: number): number;
    /**
     * `NETWORK_SESSION_FORCE_CANCEL_INVITE` (0xA29177F7703B5644)
     */
    static sessionForceCancelInvite(): void;
    /**
     * `NETWORK_SESSION_FRIEND_MATCHMAKING` (0x2CFC76E0D087C994)
     */
    static sessionFriendMatchmaking(p0: number, p1: number, maxPlayers: number, p3: boolean): boolean;
    /**
     * `NETWORK_SESSION_GET_MATCHMAKING_GROUP_FREE` (0x56CE820830EF040B)
     */
    static sessionGetMatchmakingGroupFree(p0: number): number;
    /**
     * `NETWORK_SESSION_GET_PRIVATE_SLOTS` (0x53AFD64C6758F2F9)
     */
    static sessionGetPrivateSlots(): number;
    /**
     * ```
     * Does nothing in online but in offline it will cause the screen to fade to black. Nothing happens past then, the screen will sit at black until you restart GTA. Other stuff must be needed to actually host a session.
     * ```
     *
     * `NETWORK_SESSION_HOST` (0x6F3D4ED9BEE4E61D)
     */
    static sessionHost(p0: number, maxPlayers: number, p2: boolean): boolean;
    /**
     * `NETWORK_SESSION_HOST_CLOSED` (0xED34C0C02C098BB7)
     */
    static sessionHostClosed(p0: number, maxPlayers: number): boolean;
    /**
     * ```
     * Does nothing in online but in offline it will cause the screen to fade to black. Nothing happens past then, the screen will sit at black until you restart GTA. Other stuff must be needed to actually host a session.
     * ```
     *
     * `NETWORK_SESSION_HOST_FRIENDS_ONLY` (0xB9CFD27A5D578D83)
     */
    static sessionHostFriendsOnly(p0: number, maxPlayers: number): boolean;
    /**
     * ```
     * Loads up the map that is loaded when beeing in mission creator
     * Player gets placed in a mix between online/offline mode
     * p0 is always 2 in R* scripts.
     * Appears to be patched in gtav b757 (game gets terminated) alonside with most other network natives to prevent online modding ~ghost30812
     * ```
     *
     * `NETWORK_SESSION_HOST_SINGLE_PLAYER` (0xC74C33FCA52856D5)
     */
    static sessionHostSinglePlayer(p0: number): void;
    /**
     * `NETWORK_SESSION_IS_CLOSED_CREW` (0x74732C6CA90DA2B4)
     */
    static sessionIsClosedCrew(): boolean;
    /**
     * `NETWORK_SESSION_IS_CLOSED_FRIENDS` (0xFBCFA2EA2E206890)
     */
    static sessionIsClosedFriends(): boolean;
    /**
     * `NETWORK_SESSION_IS_IN_VOICE_SESSION` (0x855BC38818F6F684)
     */
    static sessionIsInVoiceSession(): boolean;
    /**
     * `NETWORK_SESSION_IS_PRIVATE` (0xCEF70AA5B3F89BA1)
     */
    static sessionIsPrivate(): boolean;
    /**
     * `NETWORK_SESSION_IS_SOLO` (0xF3929C2379B60CCE)
     */
    static sessionIsSolo(): boolean;
    /**
     * `NETWORK_SESSION_IS_VISIBLE` (0xBA416D68C631496A)
     */
    static sessionIsVisible(): boolean;
    /**
     * `NETWORK_SESSION_IS_VOICE_SESSION_BUSY` (0xEF0912DDF7C4CB4B)
     */
    static sessionIsVoiceSessionBusy(): boolean;
    /**
     * `NETWORK_SESSION_JOIN_INVITE` (0xC6F8AB8A4189CF3A)
     */
    static sessionJoinInvite(): void;
    /**
     * `NETWORK_SESSION_LEAVE_SINGLE_PLAYER` (0x3442775428FD2DAA)
     */
    static sessionLeaveSinglePlayer(): void;
    /**
     * `NETWORK_SESSION_MARK_VISIBLE` (0x271CC6AB59EBF9A5)
     */
    static sessionMarkVisible(toggle: boolean): void;
    /**
     * `NETWORK_SESSION_SET_MATCHMAKING_GROUP` (0x49EC8030F5015F8B)
     */
    static sessionSetMatchmakingGroup(matchmakingGroup: number): void;
    /**
     * ```
     * playerTypes:
     * 0 = regular joiner
     * 4 = spectator
     * 8 = unknown
     * ```
     *
     * `NETWORK_SESSION_SET_MATCHMAKING_GROUP_MAX` (0x8B6A4DD0AF9CE215)
     */
    static sessionSetMatchmakingGroupMax(playerType: number, playerCount: number): void;
    /**
     * `NETWORK_SESSION_SET_MATCHMAKING_MENTAL_STATE` (0xF1EEA2DDA9FFA69D)
     */
    static sessionSetMatchmakingMentalState(p0: number): void;
    /**
     * `NETWORK_SESSION_SET_MATCHMAKING_PROPERTY_ID` (0x3F52E880AAF6C8CA)
     */
    static sessionSetMatchmakingPropertyId(p0: boolean): void;
    /**
     * `NETWORK_SESSION_VALIDATE_JOIN` (0xC19F6C8E7865A6FF)
     */
    static sessionValidateJoin(p0: boolean): void;
    /**
     * `NETWORK_SESSION_VOICE_HOST` (0x9C1556705F864230)
     */
    static sessionVoiceHost(): void;
    /**
     * `NETWORK_SESSION_VOICE_LEAVE` (0x6793E42BE02B575D)
     */
    static sessionVoiceLeave(): void;
    /**
     * `NETWORK_SESSION_VOICE_RESPOND_TO_REQUEST` (0x7F8413B7FC2AA6B9)
     */
    static sessionVoiceRespondToRequest(p0: boolean, p1: number): void;
    /**
     * `NETWORK_SESSION_VOICE_SET_TIMEOUT` (0x5B8ED3DB018927B1)
     */
    static sessionVoiceSetTimeout(timeout: number): void;
    /**
     * `NETWORK_SESSION_WAS_INVITED` (0x23DFB504655D0CE4)
     */
    static sessionWasInvited(): boolean;
    /**
     * `NETWORK_SET_ACTIVITY_PLAYER_MAX` (0x0E4F77F7B9D74D84)
     */
    static setActivityPlayerMax(playerCount: number): void;
    /**
     * `NETWORK_SET_ACTIVITY_SPECTATOR` (0x75138790B4359A74)
     */
    static setActivitySpectator(toggle: boolean): void;
    /**
     * `NETWORK_SET_ACTIVITY_SPECTATOR_MAX` (0x9D277B76D1D12222)
     */
    static setActivitySpectatorMax(maxSpectators: number): void;
    /**
     * `SET_BALANCE_ADD_MACHINE` (0x815E5E3073DA1D67)
     */
    static setBalanceAddMachine(contentId: string, contentTypeName: string): boolean;
    /**
     * `SET_BALANCE_ADD_MACHINES` (0xB8322EEB38BE7C26)
     */
    static setBalanceAddMachines(dataCount: number, contentTypeName: string): [result: boolean, data: number];
    /**
     * `NETWORK_SET_CHOICE_MIGRATE_OPTIONS` (0x5C707A667DF8B9FA)
     */
    static setChoiceMigrateOptions(toggle: boolean, player: Player | number): void;
    /**
     * `NETWORK_SET_CURRENT_DATA_MANAGER_HANDLE` (0x796A87B3B68D1F3D)
     */
    static setCurrentDataManagerHandle(p0: number): [result: boolean, p0: number];
    /**
     * `NETWORK_SET_CURRENTLY_SELECTED_GAMER_HANDLE_FROM_INVITE_MENU` (0x7206F674F2A3B1BB)
     */
    static setCurrentlySelectedGamerHandleFromInviteMenu(p0: number): [result: boolean, p0: number];
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SET_CURRENT_MISSION_ID` (0x2C863ACDCD12B3DB)
     */
    static setCurrentMissionId(missionId: string): void;
    /**
     * ```cpp
     * enum eMpSettingSpawn
     * {
     * 	MP_SETTING_SPAWN_NULL = 0,
     * 	MP_SETTING_SPAWN_PROPERTY = 1,
     * 	MP_SETTING_SPAWN_LAST_POSITION = 2,
     * 	MP_SETTING_SPAWN_GARAGE = 3,
     * 	MP_SETTING_SPAWN_RANDOM = 4,
     * 	MP_SETTING_SPAWN_PRIVATE_YACHT = 5,
     * 	MP_SETTING_SPAWN_OFFICE = 6,
     * 	MP_SETTING_SPAWN_CLUBHOUSE = 7,
     * 	MP_SETTING_SPAWN_IE_WAREHOUSE = 8,
     * 	MP_SETTING_SPAWN_BUNKER = 9,
     * 	MP_SETTING_SPAWN_HANGAR = 10,
     * 	MP_SETTING_SPAWN_DEFUNCT_BASE = 11,
     * 	MP_SETTING_SPAWN_NIGHTCLUB = 12,
     * 	MP_SETTING_SPAWN_ARENA_GARAGE = 13,
     * 	MP_SETTING_SPAWN_CASINO_APARTMENT = 14,
     * 	MP_SETTING_SPAWN_ARCADE = 15,
     * 	MP_SETTING_SPAWN_SUBMARINE = 16,
     * 	MP_SETTING_SPAWN_CAR_MEET = 17,
     * 	MP_SETTING_SPAWN_AUTO_SHOP = 18,
     * 	MP_SETTING_SPAWN_FIXER_HQ = 19,
     * 	MP_SETTING_SPAWN_MAX = 20,
     * };
     * ```
     *
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SET_CURRENT_SPAWN_SETTING` (0xAA6D5451DC3448B6)
     */
    static setCurrentSpawnSetting(mpSettingSpawn: number | string): void;
    /**
     * `SET_ENTITY_VISIBLE_IN_CUTSCENE` (0xE0031D3C8F36AB82)
     */
    static setEntityVisibleInCutscene(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SET_FRIENDLY_FIRE_OPTION` (0xF808475FA571D823)
     */
    static setFriendlyFireOption(toggle: boolean): void;
    /**
     * Sets the alpha value used by [`_SET_LOCAL_PLAYER_AS_GHOST`](#\_0x5FFE9B4144F9712F), [`SET_NETWORK_VEHICLE_AS_GHOST`](#\_0x6274C4712850841E), and [`_NETWORK_SET_ENTITY_GHOSTED_WITH_OWNER`](#\_0x4BA166079D658ED4).
     *
     * 'Solidness' cannot be achieved using 255 - this will have the opposite effect of it defaulting to 128 it seems (or just having no effect at all).
     * @param alpha A value between 1 and 254. Default: 128
     *
     * `SET_GHOSTED_ENTITY_ALPHA` (0x658500AE6D723A7E)
     */
    static setGhostedEntityAlpha(alpha: number): void;
    /**
     * `NETWORK_SET_IN_FREE_CAM_MODE` (0xFC18DB55AE19E046)
     */
    static setInFreeCamMode(toggle: boolean): void;
    /**
     * `NETWORK_SET_IN_MP_CUTSCENE` (0x9CA5DE655269FEC4)
     */
    static setInMpCutscene(p0: boolean, p1: boolean): void;
    /**
     * `NETWORK_SET_IN_SPECTATOR_MODE` (0x423DE3854BB50894)
     */
    static setInSpectatorMode(toggle: boolean, playerPed: Ped | number): void;
    /**
     * `NETWORK_SET_IN_SPECTATOR_MODE_EXTENDED` (0x419594E137637120)
     */
    static setInSpectatorModeExtended(toggle: boolean, playerPed: Ped | number, p2: boolean): void;
    /**
     * Formerly incorrectly named `USE_PLAYER_COLOUR_INSTEAD_OF_TEAM_COLOUR` due to incorrect treatment of console vs. PC native registration.
     *
     * Native name guessed through ordering.
     *
     * ```
     * NativeDB Added Parameter 2: BOOL p1
     * ```
     *
     * `SET_LOCAL_PLAYER_AS_GHOST` (0x5FFE9B4144F9712F)
     */
    static setLocalPlayerAsGhost(toggle: boolean): void;
    /**
     * `NETWORK_SET_LOCAL_PLAYER_INVINCIBLE_TIME` (0x2D95C7E2D7E07307)
     */
    static setLocalPlayerInvincibleTime(time: number): void;
    /**
     * `SET_LOCAL_PLAYER_INVISIBLE_LOCALLY` (0xE5F773C1A1D9D168)
     */
    static setLocalPlayerInvisibleLocally(p0: boolean): void;
    /**
     * `NETWORK_SET_LOCAL_PLAYER_SYNC_LOOK_AT` (0x524FF0AEFF9C3973)
     */
    static setLocalPlayerSyncLookAt(toggle: boolean): void;
    /**
     * `SET_LOCAL_PLAYER_VISIBLE_IN_CUTSCENE` (0xD1065D68947E7B6E)
     */
    static setLocalPlayerVisibleInCutscene(p0: boolean, p1: boolean): void;
    /**
     * `SET_LOCAL_PLAYER_VISIBLE_LOCALLY` (0x7619364C82D3BF14)
     */
    static setLocalPlayerVisibleLocally(p0: boolean): void;
    /**
     * `NETWORK_SET_MISSION_FINISHED` (0x3B3D11CD9FFCDFC9)
     */
    static setMissionFinished(): void;
    /**
     * `SET_NETWORK_CUTSCENE_ENTITIES` (0xAAA553E7DD28A457)
     */
    static setNetworkCutsceneEntities(toggle: boolean): void;
    /**
     * `SET_NETWORK_ID_ALWAYS_EXISTS_FOR_PLAYER` (0xA8A024587329F36A)
     */
    static setNetworkIdAlwaysExistsForPlayer(netId: number, player: Player | number, toggle: boolean): void;
    /**
     * ```
     * Whether or not another player is allowed to take control of the entity
     * ```
     *
     * `SET_NETWORK_ID_CAN_MIGRATE` (0x299EEB23175895FC)
     */
    static setNetworkIdCanMigrate(netId: number, toggle: boolean): void;
    /**
     * `SET_NETWORK_ID_EXISTS_ON_ALL_MACHINES` (0xE05E81A888FA63C8)
     */
    static setNetworkIdExistsOnAllMachines(netId: number, toggle: boolean): void;
    /**
     * `SET_NETWORK_ID_VISIBLE_IN_CUTSCENE` (0xA6928482543022B4)
     */
    static setNetworkIdVisibleInCutscene(netId: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Added Parameter 3: Any p2
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `SET_NETWORK_VEHICLE_RESPOT_TIMER` (0xEC51713AB6EC36E8)
     */
    static setNetworkVehicleRespotTimer(netId: number, time: number): void;
    /**
     * `NETWORK_SET_NO_SPECTATOR_CHAT` (0xF46A1E03E8755980)
     */
    static setNoSpectatorChat(toggle: boolean): void;
    /**
     * `NETWORK_SET_OVERRIDE_SPECTATOR_MODE` (0x70DA3BF8DACD3210)
     */
    static setOverrideSpectatorMode(toggle: boolean): void;
    /**
     * `NETWORK_SET_PLAYER_IS_PASSIVE` (0x1B857666604B1A74)
     */
    static setPlayerIsPassive(toggle: boolean): void;
    /**
     * ```
     * value must be < 255
     * ```
     *
     * `NETWORK_SET_PROPERTY_ID` (0x1775961C2FBBCB5C)
     */
    static setPropertyId(id: number): void;
    /**
     * ```
     * On PC it's a nullsub which means it does absolutely nothing.
     * Now that Discord supports Rich Presence, R* might finally implement this for PC. Or maybe in future games like RDR2, GTA VI...
     * ```
     *
     * `NETWORK_SET_RICH_PRESENCE` (0x1DCCACDCFC569362)
     */
    static setRichPresence(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * This native does absolutely nothing, just a nullsub
     *
     * `NETWORK_SET_RICH_PRESENCE_STRING` (0x3E200C2BCF4164EB)
     */
    static setRichPresenceString(p0: number, textLabel: string): void;
    /**
     * `NETWORK_SET_SCRIPT_READY_FOR_EVENTS` (0x7AC752103856FB20)
     */
    static setScriptReadyForEvents(toggle: boolean): void;
    /**
     * ```
     * Access to the store for shark cards etc...
     * ```
     *
     * `SET_STORE_ENABLED` (0x9641A9FF718E9C5E)
     */
    static setStoreEnabled(toggle: boolean): void;
    /**
     * `NETWORK_SET_TEAM_ONLY_CHAT` (0xD5B4883AC32F24C3)
     */
    static setTeamOnlyChat(toggle: boolean): void;
    /**
     * `NETWORK_SET_THIS_SCRIPT_IS_NETWORK_SCRIPT` (0x1CA59E306ECB80A5)
     */
    static setThisScriptIsNetworkScript(maxNumMissionParticipants: number, p1: boolean, instanceId: number): void;
    /**
     * `NETWORK_SET_TRANSITION_ACTIVITY_ID` (0x30DE938B516F0AD2)
     */
    static setTransitionActivityId(p0: number): void;
    /**
     * `NETWORK_SET_TRANSITION_VISIBILITY_LOCK` (0x0C978FDA19692C2C)
     */
    static setTransitionVisibilityLock(p0: boolean, p1: boolean): void;
    /**
     * ```
     * Used by Metric VEHICLE_DIST_DRIVEN
     * ```
     *
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SET_VEHICLE_TEST_DRIVE` (0x8C70252FC40F320B)
     */
    static setVehicleTestDrive(toggle: boolean): void;
    /**
     * `NETWORK_SET_VOICE_ACTIVE` (0xBABEC9E69A91C57B)
     */
    static setVoiceActive(toggle: boolean): void;
    /**
     * `NETWORK_SET_VOICE_CHANNEL` (0xEF6212C2EFEF1A23)
     */
    static setVoiceChannel(channel: number): void;
    /**
     * ```
     * Returns true if the NAT type is Strict (3) and a certain number of connections have failed.
     * ```
     *
     * `NETWORK_SHOULD_SHOW_CONNECTIVITY_TROUBLESHOOTING` (0x82A2B386716608F1)
     */
    static shouldShowConnectivityTroubleshooting(): boolean;
    /**
     * ```
     * Starts a new singleplayer game (at the prologue).
     * ```
     *
     * `SHUTDOWN_AND_LAUNCH_SINGLE_PLAYER_GAME` (0x593850C16A36B692)
     */
    static shutdownAndLaunchSinglePlayerGame(): void;
    /**
     * Disconnects you from the session, and starts loading single player, however you still remain connected to the server (only if you're the host, if you're not then you also (most likely) get disconnected from the server) and other players will not be able to join until you exit the game.
     *
     * If you're already in SP then it'll re-load singleplayer.
     *
     * You might need to DoScreenFadeIn and ShutdownLoadingScreen otherwise you probably won't end up loading into SP at all.
     *
     * Somewhat related note: opening the pause menu after loading into this 'singleplayer' mode crashes the game.
     *
     * `SHUTDOWN_AND_LOAD_MOST_RECENT_SAVE` (0x9ECA15ADFE141431)
     */
    static shutdownAndLoadMostRecentSave(): boolean;
    /**
     * `NETWORK_START_SOLO_TUTORIAL_SESSION` (0x17E0198B3882C2CB)
     */
    static startSoloTutorialSession(): void;
    /**
     * `NETWORK_START_SYNCHRONISED_SCENE` (0x9A1B3FCDB36C8697)
     */
    static startSynchronisedScene(netScene: number): void;
    /**
     * ```
     * Always returns -1. Seems to be XB1 specific.
     * ```
     *
     * `NETWORK_START_USER_CONTENT_PERMISSIONS_CHECK` (0xDEB2B99A1AF1A2A6)
     */
    static startUserContentPermissionsCheck(netHandle: number): number;
    /**
     * `NETWORK_STOP_SYNCHRONISED_SCENE` (0xC254481A4574CB2F)
     */
    static stopSynchronisedScene(netScene: number): void;
    /**
     * `NETWORK_SUPPRESS_INVITE` (0xA0682D67EF1FBA3D)
     */
    static suppressInvite(toggle: boolean): void;
    /**
     * `NETWORK_GET_TALKER_PROXIMITY` (0x84F0F13120B4E098)
     */
    static get talkerProximity(): number;
    /**
     * `NETWORK_SET_TALKER_PROXIMITY` (0xCBF12D65F95AD686)
     */
    static set talkerProximity(value: number);
    /**
     * `NETWORK_GET_TARGETING_MODE` (0xDFFA5BE8381C3314)
     */
    static get targetingMode(): number;
    /**
     * `TEXTURE_DOWNLOAD_GET_NAME` (0x3448505B6E35262D)
     */
    static textureDownloadGetName(p0: number): string;
    /**
     * `TEXTURE_DOWNLOAD_HAS_FAILED` (0x5776ED562C134687)
     */
    static textureDownloadHasFailed(p0: number): boolean;
    /**
     * `TEXTURE_DOWNLOAD_RELEASE` (0x487EB90B98E9FB19)
     */
    static textureDownloadRelease(p0: number): void;
    /**
     * `TEXTURE_DOWNLOAD_REQUEST` (0x16160DA74A8E74A2)
     */
    static textureDownloadRequest(FilePath: string, Name: string, p3: boolean): [result: number, PlayerHandle: number];
    /**
     * `NETWORK_GET_THIS_SCRIPT_IS_NETWORK_SCRIPT` (0x2910669969E9535E)
     */
    static get thisScriptIsNetworkScript(): boolean;
    /**
     * `NETWORK_GET_TIMEOUT_TIME` (0x5ED0356A0CE3A34F)
     */
    static get timeoutTime(): number;
    /**
     * `TITLE_TEXTURE_DOWNLOAD_REQUEST` (0x0B203B4AFDE53A4F)
     */
    static titleTextureDownloadRequest(FilePath: string, Name: string, p2: boolean): number;
    /**
     * `NETWORK_GET_TOTAL_NUM_PLAYERS` (0xCF61D4B4702EE9EB)
     */
    static get totalNumPlayers(): number;
    /**
     * `NETWORK_TRANSITION_TRACK` (0xC3BFED92026A2AAD)
     */
    static transitionTrack(hash: number | string, p1: number, p2: number, state: number, p4: number): void;
    /**
     * ```
     * Returns defaultValue if the tunable doesn't exist.
     * ```
     *
     * `NETWORK_TRY_ACCESS_TUNABLE_BOOL_HASH` (0xC7420099936CE286)
     */
    static tryAccessTunableBoolHash(tunableContext: number | string, tunableName: number | string, defaultValue: boolean): boolean;
    /**
     * ```
     * Actually returns the version (TUNABLE_VERSION)
     * ```
     *
     * `NETWORK_GET_TUNABLE_CLOUD_CRC` (0x10BD227A753B0D84)
     */
    static get tunableCloudCrc(): number;
    /**
     * `UGC_CANCEL_QUERY` (0xE9B99B6853181409)
     */
    static ugcCancelQuery(): void;
    /**
     * `UGC_CLEAR_CREATE_RESULT` (0x17440AA15D1D3739)
     */
    static ugcClearCreateResult(): void;
    /**
     * `UGC_CLEAR_MODIFY_RESULT` (0xA1E5E0204A6FCC70)
     */
    static ugcClearModifyResult(): void;
    /**
     * `UGC_CLEAR_OFFLINE_QUERY` (0x61A885D3F7CFEE9A)
     */
    static ugcClearOfflineQuery(): void;
    /**
     * `UGC_CLEAR_QUERY_RESULTS` (0xBA96394A0EECFA65)
     */
    static ugcClearQueryResults(): void;
    /**
     * `UGC_COPY_CONTENT` (0x152D90E4C1B4738A)
     */
    static ugcCopyContent(): [result: boolean, p0: number, p1: number];
    /**
     * `UGC_DID_GET_SUCCEED` (0x941E5306BCD7C2C7)
     */
    static ugcDidGetSucceed(): number;
    /**
     * `UGC_GET_BOOKMARKED_CONTENT` (0xD5A4B59980401588)
     */
    static ugcGetBookmarkedContent(p0: number, p1: number): [result: boolean, p2: number, p3: number];
    /**
     * `UGC_GET_CACHED_DESCRIPTION` (0x40F7E66472DF3E5C)
     */
    static ugcGetCachedDescription(p0: number, p1: number): string;
    /**
     * `UGC_GET_CONTENT_CATEGORY` (0xA7BAB11E7C9C6C5A)
     */
    static ugcGetContentCategory(p0: number): number;
    /**
     * `UGC_GET_CONTENT_DESCRIPTION_HASH` (0x7CF0448787B23758)
     */
    static ugcGetContentDescriptionHash(p0: number): number;
    /**
     * `UGC_GET_CONTENT_FILE_VERSION` (0x37025B27D9B658B1)
     */
    static ugcGetContentFileVersion(p0: number, p1: number): number;
    /**
     * `UGC_GET_CONTENT_HASH` (0x3A17A27D75C74887)
     */
    static ugcGetContentHash(): number;
    /**
     * `UGC_GET_CONTENT_HAS_PLAYER_BOOKMARKED` (0x993CBE59D350D225)
     */
    static ugcGetContentHasPlayerBookmarked(p0: number): boolean;
    /**
     * `UGC_GET_CONTENT_HAS_PLAYER_RECORD` (0x70EA8DA57840F9BE)
     */
    static ugcGetContentHasPlayerRecord(p0: number): boolean;
    /**
     * ```
     * Return the mission id of a job.
     * ```
     *
     * `UGC_GET_CONTENT_ID` (0x55AA95F481D694D2)
     */
    static ugcGetContentId(p0: number): string;
    /**
     * `UGC_GET_CONTENT_IS_PUBLISHED` (0x3054F114121C21EA)
     */
    static ugcGetContentIsPublished(p0: number): boolean;
    /**
     * `UGC_GET_CONTENT_IS_VERIFIED` (0xA9240A96C74CCA13)
     */
    static ugcGetContentIsVerified(p0: number): boolean;
    /**
     * `UGC_GET_CONTENT_LANGUAGE` (0x32DD916F3F7C9672)
     */
    static ugcGetContentLanguage(p0: number): number;
    /**
     * `UGC_GET_CONTENT_NAME` (0xBF09786A7FCAB582)
     */
    static ugcGetContentName(p0: number): string;
    /**
     * `UGC_GET_CONTENT_NUM` (0xE0A6138401BCB837)
     */
    static ugcGetContentNum(): number;
    /**
     * `UGC_GET_CONTENT_PATH` (0xBAF6BABF9E7CCC13)
     */
    static ugcGetContentPath(p0: number, p1: number): string;
    /**
     * `UGC_GET_CONTENT_RATING` (0x1ACCFBA3D8DAB2EE)
     */
    static ugcGetContentRating(p0: number, p1: number): number;
    /**
     * `UGC_GET_CONTENT_RATING_COUNT` (0x759299C5BB31D2A9)
     */
    static ugcGetContentRatingCount(p0: number, p1: number): number;
    /**
     * `UGC_GET_CONTENT_RATING_NEGATIVE_COUNT` (0x4E548C0D7AE39FF9)
     */
    static ugcGetContentRatingNegativeCount(p0: number, p1: number): number;
    /**
     * `UGC_GET_CONTENT_RATING_POSITIVE_COUNT` (0x87E5C46C187FE0AE)
     */
    static ugcGetContentRatingPositiveCount(p0: number, p1: number): number;
    /**
     * `UGC_GET_CONTENT_TOTAL` (0x769951E2455E2EB5)
     */
    static ugcGetContentTotal(): number;
    /**
     * `UGC_GET_CONTENT_UPDATED_DATE` (0xCFD115B373C0DF63)
     */
    static ugcGetContentUpdatedDate(p0: number, p1: number): number;
    /**
     * `UGC_GET_CONTENT_USER_ID` (0xCD67AD041A394C9C)
     */
    static ugcGetContentUserId(p0: number): string;
    /**
     * `UGC_GET_CONTENT_USER_NAME` (0x703F12425ECA8BF5)
     */
    static ugcGetContentUserName(p0: number): string;
    /**
     * `UGC_GET_CREATE_CONTENT_ID` (0xC55A0B40FFB1ED23)
     */
    static ugcGetCreateContentId(): string;
    /**
     * `UGC_GET_CREATE_RESULT` (0xFBC5E768C7A77A6A)
     */
    static ugcGetCreateResult(): number;
    /**
     * `UGC_GET_CREATOR_NUM` (0x597F8DBA9B206FC7)
     */
    static ugcGetCreatorNum(): number;
    /**
     * `UGC_GET_CREW_CONTENT` (0x9F6E2821885CAEE2)
     */
    static ugcGetCrewContent(p0: number, p1: number, p2: number): [result: boolean, p3: number, p4: number];
    /**
     * `UGC_GET_FRIEND_CONTENT` (0xF9E1CCAE8BA4C281)
     */
    static ugcGetFriendContent(p0: number, p1: number): [result: boolean, p2: number, p3: number];
    /**
     * `UGC_GET_GET_BY_CATEGORY` (0x678BB03C1A3BD51E)
     */
    static ugcGetGetByCategory(p0: number, p1: number, p2: number): [result: boolean, p3: number, p4: number];
    /**
     * `UGC_GET_MODIFY_RESULT` (0x5A0A3D1A186A5508)
     */
    static ugcGetModifyResult(): number;
    /**
     * `UGC_GET_MY_CONTENT` (0x3195F8DD0D531052)
     */
    static ugcGetMyContent(p0: number, p1: number): [result: boolean, p2: number, p3: number];
    /**
     * `UGC_GET_QUERY_RESULT` (0xEDF7F927136C224B)
     */
    static ugcGetQueryResult(): number;
    /**
     * ```
     * Return the root content id of a job.
     * ```
     *
     * `UGC_GET_ROOT_CONTENT_ID` (0xC0173D6BFF4E0348)
     */
    static ugcGetRootContentId(p0: number): string;
    /**
     * `UGC_HAS_CREATE_FINISHED` (0x5E24341A7F92A74B)
     */
    static ugcHasCreateFinished(): boolean;
    /**
     * `UGC_HAS_GET_FINISHED` (0x02ADA21EA2F6918F)
     */
    static ugcHasGetFinished(): boolean;
    /**
     * `UGC_HAS_MODIFY_FINISHED` (0x299EF3C576773506)
     */
    static ugcHasModifyFinished(): boolean;
    /**
     * `UGC_IS_GETTING` (0xD53ACDBEF24A46E8)
     */
    static ugcIsGetting(): boolean;
    /**
     * `UGC_IS_LANGUAGE_SUPPORTED` (0xF53E48461B71EECB)
     */
    static ugcIsLanguageSupported(p0: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_UGC_NAV` (0xC1447451DDB512F0)
     */
    static ugcNav(p0: number, p1: number): void;
    /**
     * `UGC_POLICIES_MAKE_PRIVATE` (0x5CAE833B0EE0C500)
     */
    static ugcPoliciesMakePrivate(p0: number): boolean;
    /**
     * `UGC_PUBLISH` (0x1DE0F5F50D723CAA)
     */
    static ugcPublish(contentId: string, baseContentId: string, contentTypeName: string): boolean;
    /**
     * `UGC_QUERY_BY_CONTENT_ID` (0x158EC424F35EC469)
     */
    static ugcQueryByContentId(contentId: string, latestVersion: boolean, contentTypeName: string): boolean;
    /**
     * `UGC_QUERY_BY_CONTENT_IDS` (0xC7397A83F7A2A462)
     */
    static ugcQueryByContentIds(count: number, latestVersion: boolean, contentTypeName: string): [result: boolean, data: number];
    /**
     * `UGC_QUERY_MY_CONTENT` (0x9BF438815F5D96EA)
     */
    static ugcQueryMyContent(p0: number, p1: number, p3: number, p4: number, p5: number): [result: boolean, p2: number];
    /**
     * `UGC_QUERY_RECENTLY_CREATED_CONTENT` (0x6D4CB481FAC835E8)
     */
    static ugcQueryRecentlyCreatedContent(offset: number, count: number, contentTypeName: string, p3: number): boolean;
    /**
     * `UGC_REQUEST_CACHED_DESCRIPTION` (0x5E0165278F6339EE)
     */
    static ugcRequestCachedDescription(p0: number): number;
    /**
     * `UGC_REQUEST_CONTENT_DATA_FROM_INDEX` (0x171DF6A0C07FB3DC)
     */
    static ugcRequestContentDataFromIndex(p0: number, p1: number): number;
    /**
     * `UGC_REQUEST_CONTENT_DATA_FROM_PARAMS` (0x7FD2990AF016795E)
     */
    static ugcRequestContentDataFromParams(contentTypeName: string, contentId: string, p2: number, p3: number, p4: number): number;
    /**
     * `UGC_SET_BOOKMARKED` (0x274A1519DFC1094F)
     */
    static ugcSetBookmarked(contentId: string, bookmarked: boolean, contentTypeName: string): boolean;
    /**
     * `UGC_SET_DELETED` (0xD05D1A6C74DA3498)
     */
    static ugcSetDeleted(p1: boolean): [result: boolean, p0: number, p2: number];
    /**
     * `UGC_SET_QUERY_DATA_FROM_OFFLINE` (0xF98DDE0A8ED09323)
     */
    static ugcSetQueryDataFromOffline(p0: boolean): void;
    /**
     * `UGC_TEXTURE_DOWNLOAD_REQUEST` (0x308F96458B7087CC)
     */
    static ugcTextureDownloadRequest(p1: number, p2: number, p3: number, p5: boolean): [result: number, p0: number, p4: number];
    /**
     * `NETWORK_UPDATE_PLAYER_SCARS` (0xB7C7F6AD6424304B)
     */
    static updatePlayerScars(): void;
    /**
     * ```
     * Old name: _NETWORK_SET_NETWORK_ID_DYNAMIC
     * ```
     *
     * `NETWORK_USE_HIGH_PRECISION_BLENDING` (0x2B1813ABA29016C5)
     */
    static useHighPrecisionBlending(netID: number, toggle: boolean): void;
    /**
     * `USE_PLAYER_COLOUR_INSTEAD_OF_TEAM_COLOUR` (0x77758139EC9B66C7)
     */
    static usePlayerColourInsteadOfTeamColour(toggle: boolean): void;
}
