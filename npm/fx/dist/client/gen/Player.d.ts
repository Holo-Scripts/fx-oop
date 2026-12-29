import type { RotationOrder } from "../../shared/enums/RotationOrder.js";
import type { ViolationType } from "../../shared/enums/ViolationType.js";
import { Handle } from "../../shared/handle.js";
import { type ModelLike } from "../../shared/model.js";
import { type StateBag } from "../../shared/states.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity, Ped, Vehicle } from "./Entity.js";
import { PedGroup } from "./PedGroup.js";
/** The client player of a server id; an index only lives as long as the player is in scope, the server id does not change. */
export declare class Player extends Handle {
    #private;
    static is(v: unknown): v is Player;
    /**
     * `ACTIVATE_DAMAGE_TRACKER_ON_PLAYER` (0xBEC0816FF5ACBCDA)
     */
    activateDamageTracker(toggle: boolean): this;
    /**
     * `NETWORK_AM_I_BLOCKED_BY_PLAYER` (0x87F395D957D4353D)
     */
    amIBlocked(): boolean;
    /**
     * `NETWORK_AM_I_MUTED_BY_PLAYER` (0x9D6981DFC91A8604)
     */
    amIMuted(): boolean;
    /**
     * `ARE_PLAYER_FLASHING_STARS_ABOUT_TO_DROP` (0xAFAF86043E5874E9)
     */
    get areFlashingStarsAboutToDrop(): boolean;
    /**
     * `ARE_PLAYER_STARS_GREYED_OUT` (0x0A6EB355EE14A2DB)
     */
    get areStarsGreyedOut(): boolean;
    /**
     * `ASSISTED_MOVEMENT_CLOSE_ROUTE` (0xAEBF081FFC0A0E5E)
     */
    static assistedMovementCloseRoute(): void;
    /**
     * `ASSISTED_MOVEMENT_FLUSH_ROUTE` (0x8621390F0CDCFE1F)
     */
    static assistedMovementFlushRoute(): void;
    /**
     * ```
     * Only 1 match. ob_sofa_michael.
     * PLAYER::PLAYER_ATTACH_VIRTUAL_BOUND(-804.5928f, 173.1801f, 71.68436f, 0f, 0f, 0.590625f, 1f, 0.7f);1.0.335.2, 1.0.350.1/2, 1.0.372.2, 1.0.393.2, 1.0.393.4, 1.0.463.1;
     * ```
     *
     * `PLAYER_ATTACH_VIRTUAL_BOUND` (0xED51733DC73AED51)
     */
    static attachVirtualBound(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_AVERAGE_LATENCY_FOR_PLAYER` (0xD414BE129BB81B32)
     */
    get averageLatency(): number;
    /**
     * ```
     * Same as _NETWORK_GET_AVERAGE_LATENCY_FOR_PLAYER (0xD414BE129BB81B32)
     * ```
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_AVERAGE_LATENCY_FOR_PLAYER_2` (0x0E3A041ED6AC2B45)
     */
    get averageLatencyFor2(): number;
    /**
     * ```
     * NETWORK_GET_*
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_AVERAGE_PACKET_LOSS_FOR_PLAYER` (0x350C23949E43686C)
     */
    get averagePacketLoss(): number;
    /**
     * `CAN_PED_HEAR_PLAYER` (0xF297383AA91DCA29)
     */
    canPedHear(ped: Ped | number): boolean;
    /**
     * `CAN_PLAYER_START_MISSION` (0xDE7465A27D403C06)
     */
    get canStartMission(): boolean;
    /**
     * `GET_CAUSE_OF_MOST_RECENT_FORCE_CLEANUP` (0x9A41CF4674A12272)
     */
    static get causeOfMostRecentForceCleanup(): number;
    /**
     * `CHANGE_PLAYER_PED` (0x048189FAC643DEEE)
     */
    changePed(ped: Ped | number, b2: boolean, resetDamage: boolean): this;
    /**
     * `CLEAR_PLAYER_HAS_DAMAGED_AT_LEAST_ONE_NON_ANIMAL_PED` (0x4AACB96203D11A31)
     */
    clearHasDamagedAtLeastOneNonAnimalPed(): this;
    /**
     * `CLEAR_PLAYER_HAS_DAMAGED_AT_LEAST_ONE_PED` (0xF0B67A4DE6AB5F98)
     */
    clearHasDamagedAtLeastOnePed(): this;
    /**
     * `CLEAR_PLAYER_PARACHUTE_MODEL_OVERRIDE` (0x8753997EB5F6EE3F)
     */
    clearParachuteModelOverride(): this;
    /**
     * `CLEAR_PLAYER_PARACHUTE_PACK_MODEL_OVERRIDE` (0x10C54E4389C12B42)
     */
    clearParachutePackModelOverride(): this;
    /**
     * `CLEAR_PLAYER_PARACHUTE_VARIATION_OVERRIDE` (0x0F4CC924CF8C7B21)
     */
    clearParachuteVariationOverride(): this;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `CLEAR_PLAYER_RESERVE_PARACHUTE_MODEL_OVERRIDE` (0x290D248E25815AE8)
     */
    clearReserveParachuteModelOverride(): this;
    /**
     * ```
     * This executes at the same as speed as PLAYER::SET_PLAYER_WANTED_LEVEL(player, 0, false);
     * PLAYER::GET_PLAYER_WANTED_LEVEL(player); executes in less than half the time. Which means that it's worth first checking if the wanted level needs to be cleared before clearing. However, this is mostly about good code practice and can important in other situations. The difference in time in this example is negligible.
     * ```
     *
     * `CLEAR_PLAYER_WANTED_LEVEL` (0xB302540597885499)
     */
    clearWantedLevel(): this;
    /**
     * This is what R\* uses to hide players in MP interiors.
     *
     * To manage player visibility with NetworkConcealPlayer, here’s a solid approach:
     *
     * **General Population (players not in any instance):**
     *
     * *   Use NetworkConcealPlayer to hide players who are in any instance. This way, general population players won’t see or interact with instance players.
     *
     * **Instance Players (players in a specific instance):**
     *
     * *   Use NetworkConcealPlayer to hide players who aren’t in the same instance. Instance players can still see and interact with the general population but not with players in other instances.
     *
     * This setup keeps instance players separate from each other while allowing interaction with the general population.
     *
     * `NETWORK_CONCEAL_PLAYER` (0xBBDF066252829606)
     */
    conceal(toggle: boolean, bAllowDamagingWhileConcealed: boolean): this;
    /**
     * Returns the coordinates of another player.
     *
     * Does not work if you enter your own player id as p0 (will return `(0.0, 0.0, 0.0)` in that case).
     *
     * `NETWORK_GET_PLAYER_COORDS` (0x125E6D638B8605D4)
     */
    get coords(): Vector3;
    /**
     * Creates a gamer tag for the specified local player ID, automatically attached to the player's current ped.
     * The created gamer tag will have the same ID as the player. You can use [IS_MP_GAMER_TAG_ACTIVE](#\_0x4E929E7A5796FD26) to check if a gamer tag already exists for a player.
     * After the gamer tag is created, all components will be set as invisible. Use [SET_MP_GAMER_TAG_VISIBILITY](#\_0x63BB75ABEDC1F6A0) to change the visibility of individual components or [\_SET_MP_GAMER_TAG_VISIBILITY_ALL](#\_0xEE76FF7E6A0166B0) to set all of them at once.
     *
     * To create a gamer tag for a ped that is not a player, see [CREATE_FAKE_MP_GAMER_TAG](#\_0xBFEFE3321A3F5015).
     * @param username The name displayed on the gamer tag.
     * @param crewIsPrivate If the crew is private. Public crews have a pointed end cap, private crews do not.
     * @param crewIsRockstar If the crew is a Rockstar crew. Rockstar crews include a Rockstar logo before the name.
     * @param crewName The name of the crew.
     * @param crewRank The rank from 1-5 that the player is within the crew. Use 0 if the player is the founder of the crew. Only relevant for private crews.
     * @param crewR Red component of the crew colour.
     * @param crewG Green component of the crew colour.
     * @param crewB Blue component of the crew colour.
     *
     * `CREATE_MP_GAMER_TAG_WITH_CREW_COLOR` (0x6DD05E9D83EFA4C9)
     */
    createMpGamerTagWithCrewColor(username: string, crewIsPrivate: boolean, crewIsRockstar: boolean, crewName: string, crewRank: number, crewR: number, crewG: number, crewB: number): this;
    /**
     * `GET_PLAYER_CURRENT_STEALTH_NOISE` (0x2F395D61F3A1F877)
     */
    get currentStealthNoise(): number;
    /**
     * ```
     * 1.0.335.2, 1.0.350.1/2, 1.0.372.2, 1.0.393.2, 1.0.393.4, 1.0.463.1;
     * ```
     *
     * `PLAYER_DETACH_VIRTUAL_BOUND` (0x1DD5897E2FA6E7C9)
     */
    static detachVirtualBound(): void;
    /**
     * Inhibits the player from using any method of combat including melee and firearms.\
     * NOTE: Only disables the firing for one frame
     * @param toggle Unused, as this native will disable combat regardless of the value of this parameter.
     *
     * `DISABLE_PLAYER_FIRING` (0x5E6CC07646BBEAB8)
     */
    disableFiring(toggle: boolean): this;
    /**
     * `NETWORK_DISABLE_INVINCIBLE_FLASHING` (0x9DD368BF06983221)
     */
    disableInvincibleFlashing(toggle: boolean): this;
    /**
     * Disables vehicle rewards for the current frame.
     *
     * `DISABLE_PLAYER_VEHICLE_REWARDS` (0xC142BE3BB9CE125F)
     */
    disableVehicleRewards(): this;
    /**
     * ```
     * Purpose of the BOOL currently unknown.
     * Both, true and false, work
     * ```
     *
     * `DISPLAY_SYSTEM_SIGNIN_UI` (0x94DD7888C10A979E)
     */
    static displaySystemSigninUi(unk: boolean): void;
    /**
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `ENABLE_SPECIAL_ABILITY` (0x181EC197DAEFE121)
     */
    enableSpecialAbility(toggle: boolean): this;
    /**
     * ```
     * Appears only 3 times in the scripts, more specifically in michael1.ysc
     * -
     * This can be used to prevent dying if you are "out of the world"
     * ```
     *
     * `EXTEND_WORLD_BOUNDARY_FOR_PLAYER` (0x5006D96C995A5827)
     */
    static extendWorldBoundary(coords: Vec3Like): void;
    /**
     * `GET_PLAYER_FAKE_WANTED_LEVEL` (0x56105E599CAB0EFA)
     */
    get fakeWantedLevel(): number;
    /**
     * `GET_FINAL_RENDERED_IN_WHEN_FRIENDLY_FOV` (0x5F35F6732C3FBBA0)
     */
    get finalRenderedInWhenFriendlyFov(): number;
    /**
     * ```
     * used with 1,2,8,64,128 in the scripts
     * ```
     *
     * `FORCE_CLEANUP` (0xBC8983F38F78ED51)
     */
    static forceCleanup(cleanupFlags: number): void;
    /**
     * ```
     * PLAYER::FORCE_CLEANUP_FOR_ALL_THREADS_WITH_THIS_NAME("pb_prostitute", 1); // Found in decompilation
     * ```
     *
     * `FORCE_CLEANUP_FOR_ALL_THREADS_WITH_THIS_NAME` (0x4C68DDDDF0097317)
     */
    static forceCleanupForAllThreadsWithThisName(name: string, cleanupFlags: number): void;
    /**
     * `FORCE_CLEANUP_FOR_THREAD_WITH_THIS_ID` (0xF745B37630DF176B)
     */
    static forceCleanupForThreadWithThisId(id: number, cleanupFlags: number): void;
    /**
     * ```
     * For Steam.
     * Always returns 0 in retail version of the game.
     * ```
     *
     * `GET_ACHIEVEMENT_PROGRESS` (0x1C186837D0619335)
     */
    static getAchievementProgress(achievement: number): number;
    /**
     * ```
     * Returns TRUE if it found an entity in your crosshair within range of your weapon. Assigns the handle of the target to the *entity that you pass it.
     * Returns false if no entity found.
     * ```
     *
     * `GET_ENTITY_PLAYER_IS_FREE_AIMING_AT` (0x2975C866E6713290)
     */
    getEntityIsFreeAimingAt(entity: Entity | number): [result: boolean, entity: Entity | undefined];
    /**
     * `NETWORK_GET_ENTITY_KILLER_OF_PLAYER` (0x42B2DAA6B596F5F8)
     */
    getEntityKiller(weaponHash: number | string): [result: Entity | undefined, weaponHash: number];
    /**
     * `GET_FINAL_RENDERED_IN_WHEN_FRIENDLY_ROT` (0x26903D9CD1175F2C)
     */
    getFinalRenderedInWhenFriendlyRot(rotationOrder: RotationOrder | (number & {})): Vector3;
    /**
     * `NETWORK_GET_PLAYER_FROM_GAMER_HANDLE` (0xCE5F689CF5A0A49D)
     */
    static getFromGamerHandle(networkHandle: number): [result: Player | undefined, networkHandle: number];
    /**
     * ```
     * scriptName examples:
     * "freemode", "AM_CR_SecurityVan", ...
     * Most of the time, these values are used:
     * p1 = -1
     * p2 = 0
     * ```
     *
     * `NETWORK_GET_HOST_OF_SCRIPT` (0x1D6A14F1F9A736FC)
     */
    static getHostOfScript(scriptName: string, p1: number, p2: number): Player | undefined;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `GET_NUMBER_OF_PLAYERS_IN_TEAM` (0x1FC200409F10E6F1)
     */
    static getNumberOfPlayersInTeam(team: number): number;
    /**
     * `GET_PLAYER_PARACHUTE_PACK_TINT_INDEX` (0x6E9C742F340CE5A2)
     */
    getParachutePackTintIndex(tintIndex: number): number;
    /**
     * `GET_PLAYER_PARACHUTE_SMOKE_TRAIL_COLOR` (0xEF56DBABD3CD4887)
     */
    getParachuteSmokeTrailColor(): [r_: number, g: number, b: number];
    /**
     * ```
     * Tints:
     * None = -1,
     * Rainbow = 0,
     * Red = 1,
     * SeasideStripes = 2,
     * WidowMaker = 3,
     * Patriot = 4,
     * Blue = 5,
     * Black = 6,
     * Hornet = 7,
     * AirFocce = 8,
     * Desert = 9,
     * Shadow = 10,
     * HighAltitude = 11,
     * Airbone = 12,
     * Sunrise = 13,
     * ```
     *
     * `GET_PLAYER_PARACHUTE_TINT_INDEX` (0x75D3F7A1B0D9B145)
     */
    getParachuteTintIndex(tintIndex: number): number;
    /**
     * ```
     * Tints:
     * None = -1,
     * Rainbow = 0,
     * Red = 1,
     * SeasideStripes = 2,
     * WidowMaker = 3,
     * Patriot = 4,
     * Blue = 5,
     * Black = 6,
     * Hornet = 7,
     * AirFocce = 8,
     * Desert = 9,
     * Shadow = 10,
     * HighAltitude = 11,
     * Airbone = 12,
     * Sunrise = 13,
     * ```
     *
     * `GET_PLAYER_RESERVE_PARACHUTE_TINT_INDEX` (0xD5A016BC3C09CF40)
     */
    getReserveParachuteTintIndex(index: number): number;
    /**
     * `GET_PLAYER_RGB_COLOUR` (0xE902EF951DCE178F)
     */
    getRgbColour(): [r_: number, g: number, b: number];
    /**
     * ```
     * Assigns the handle of locked-on melee target to *entity that you pass it.
     * Returns false if no entity found.
     * ```
     *
     * `GET_PLAYER_TARGET_ENTITY` (0x13EDE1A5DBF797C9)
     */
    getTargetEntity(entity: Entity | number): [result: boolean, entity: Entity | undefined];
    /**
     * ```
     * Takes a 24 char buffer. Returns the buffer or "**Invalid**" if CPlayerInfo of the given player cannot be retrieved or the player doesn't exist.
     * ```
     *
     * `NETWORK_PLAYER_GET_USERID` (0x4927FC39CD0869A0)
     */
    getUserid(userID: number): [result: string, userID: number];
    /**
     * ```
     * Drft
     * ```
     *
     * `GET_WANTED_LEVEL_THRESHOLD` (0xFDD179EAF45B556C)
     */
    static getWantedLevelThreshold(wantedLevel: number): number;
    /**
     * ```
     * Achievements from 0-57
     * more achievements came with update 1.29 (freemode events update), I'd say that they now go to 60, but I'll need to check.
     * ```
     *
     * `GIVE_ACHIEVEMENT_TO_PLAYER` (0xBEC7076D64130195)
     */
    static giveAchievement(achievement: number): boolean;
    /**
     * `GIVE_PLAYER_RAGDOLL_CONTROL` (0x3C49C870E66F0A28)
     */
    giveRagdollControl(toggle: boolean): this;
    /**
     * ```
     * Returns the group ID the player is member of.
     * ```
     *
     * `GET_PLAYER_GROUP` (0x0D127585F77030AF)
     */
    get group(): PedGroup | undefined;
    /**
     * ```
     * Returns a handle to networkHandle* from the specified player handle and stores it in a given buffer.
     * * Currently unknown struct
     * Example:
     * std::vector<UINT64> GetPlayerNetworkHandle(Player player) {
     *     const int size = 13;
     *     uint64_t *buffer = std::make_unique<uint64_t[]>(size).get();
     *     NETWORK::NETWORK_HANDLE_FROM_PLAYER(player, reinterpret_cast<int *>(buffer), 13);
     *     for (int i = 0; i < size; i++) {
     *         Log::Msg("networkhandle[%i]: %llx", i, buffer[i]);
     *     }
     *     std::vector<UINT64> result(buffer, buffer + sizeof(buffer));
     *     return result;
     * }
     * ```
     *
     * `NETWORK_HANDLE_FROM_PLAYER` (0x388EB2B86C73B6B3)
     */
    handleNative(bufferSize: number): number;
    /**
     * `HAS_ACHIEVEMENT_BEEN_PASSED` (0x867365E111A3B6EB)
     */
    static hasAchievementBeenPassed(achievement: number): boolean;
    /**
     * @param ms Time since last bullet fired
     * @param p2 Always false
     *
     * `HAS_PLAYER_BEEN_SHOT_BY_COP` (0xBC0753C9CA14B506)
     */
    hasBeenShotByCop(ms: number, p2: boolean): boolean;
    /**
     * `HAS_PLAYER_BEEN_SPOTTED_IN_STOLEN_VEHICLE` (0xD705740BB0A1CF4C)
     */
    get hasBeenSpottedInStolenVehicle(): boolean;
    /**
     * `NETWORK_HAS_CACHED_PLAYER_HEAD_BLEND_DATA` (0x237D5336A9A54108)
     */
    get hasCachedHeadBlendData(): boolean;
    /**
     * `HAS_PLAYER_DAMAGED_AT_LEAST_ONE_NON_ANIMAL_PED` (0xE4B90F367BD81752)
     */
    get hasDamagedAtLeastOneNonAnimalPed(): boolean;
    /**
     * `HAS_PLAYER_DAMAGED_AT_LEAST_ONE_PED` (0x20CE80B0C2BF4ACC)
     */
    get hasDamagedAtLeastOnePed(): boolean;
    /**
     * `HAS_FORCE_CLEANUP_OCCURRED` (0xC968670BFACE42D9)
     */
    static hasForceCleanupOccurred(cleanupFlags: number): boolean;
    /**
     * `NETWORK_PLAYER_HAS_HEADSET` (0x3FB99A8B08D18FD6)
     */
    get hasHeadset(): boolean;
    /**
     * `NETWORK_HASH_FROM_PLAYER_HANDLE` (0xBC1D768F2F5D6C05)
     */
    hashFromHandle(): number;
    /**
     * `HAS_PLAYER_LEFT_THE_WORLD` (0xD55DDFB47991A294)
     */
    get hasLeftTheWorld(): boolean;
    /**
     * `GET_PLAYER_HAS_RESERVE_PARACHUTE` (0x5DDFE2FF727F3CA3)
     */
    get hasReserveParachute(): boolean;
    /**
     * `NETWORK_HAS_PLAYER_STARTED_TRANSITION` (0x9AC9CCBFA8C29795)
     */
    get hasStartedTransition(): boolean;
    /**
     * `GET_PLAYER_HEALTH_RECHARGE_LIMIT` (0x8BC515BAE4AAF8FF)
     */
    get healthRechargeLimit(): number;
    /**
     * @param limit A value between 0.0 and 1.0, 0.5 is default.
     *
     * `SET_PLAYER_HEALTH_RECHARGE_LIMIT` (0xC388A0F065F5BC34)
     */
    set healthRechargeLimit(limit: number);
    /**
     * `NETWORK_GET_HOST_OF_THIS_SCRIPT` (0xC7B4D79B01FA7A5C)
     */
    static get hostOfThisScript(): Player | undefined;
    /**
     * ```
     * Does exactly the same thing as PLAYER_ID()
     * ```
     *
     * `NETWORK_PLAYER_ID_TO_INT` (0xEE68096F9F37341E)
     */
    static idToInt(): number;
    /**
     * `NETWORK_GET_PLAYER_INDEX` (0x24FB80D107371267)
     */
    get index(): number;
    /**
     * ```
     * Returns the same as PLAYER_ID and NETWORK_PLAYER_ID_TO_INT
     * ```
     *
     * `GET_PLAYER_INDEX` (0xA5EDC40EF369B48D)
     */
    static get index(): Player | undefined;
    /**
     * `NETWORK_PLAYER_INDEX_IS_CHEATER` (0x565E430DB3B05BEC)
     */
    indexIsCheater(): boolean;
    /**
     * ```
     * Simply returns whatever is passed to it (Regardless of whether the handle is valid or not).
     * --------------------------------------------------------
     * if (NETWORK::NETWORK_IS_PARTICIPANT_ACTIVE(PLAYER::INT_TO_PARTICIPANTINDEX(i)))
     * ```
     *
     * `INT_TO_PARTICIPANTINDEX` (0x9EC6603812C24710)
     */
    static intToParticipantindex(value: number): number;
    /**
     * ```
     * Simply returns whatever is passed to it (Regardless of whether the handle is valid or not).
     * ```
     *
     * `INT_TO_PLAYERINDEX` (0x41BD2A6B006AF756)
     */
    static intToPlayerindex(value: number): Player | undefined;
    /**
     * ```
     * Returns the Player's Invincible status.
     * This function will always return false if 0x733A643B5B0C53C1 is used to set the invincibility status. To always get the correct result, use this:
     * 	bool IsPlayerInvincible(Player player)
     * 	{
     * auto addr = getScriptHandleBaseAddress(GET_PLAYER_PED(player));
     * if (addr)
     * {
     * 	DWORD flag = *(DWORD *)(addr + 0x188);
     * 	return ((flag & (1 << 8)) != 0) || ((flag & (1 << 9)) != 0);
     * }
     * return false;
     * 	}
     * ============================================================
     * This has bothered me for too long, whoever may come across this, where did anyone ever come up with this made up hash? 0x733A643B5B0C53C1 I've looked all over old hash list, and this nativedb I can not find that PC hash anywhere. What native name is it now or was it?
     * ```
     *
     * `GET_PLAYER_INVINCIBLE` (0xB721981B2B939E07)
     */
    get invincible(): boolean;
    /**
     * Make the player impervious to all forms of damage.
     *
     * `SET_PLAYER_INVINCIBLE` (0x239528EACDC3E7DE)
     */
    set invincible(bInvincible: boolean);
    /**
     * Unlike [GET_PLAYER_INVINCIBLE](#\_0xB721981B2B939E07) this native gets both [SET_PLAYER_INVINCIBLE_KEEP_RAGDOLL_ENABLED](#\_0x6BC97F4F4BB3C04B) and [SET_PLAYER_INVINCIBLE](#\_0x239528EACDC3E7DE) invincibility state.
     *
     * `GET_PLAYER_INVINCIBLE_2` (0xF2E3912B)
     */
    get invincible2(): boolean;
    /**
     * `NETWORK_IS_PLAYER_ACTIVE` (0xB8DFD30D6973E135)
     */
    get isActive(): boolean;
    /**
     * `NETWORK_IS_PLAYER_A_PARTICIPANT` (0x3CA58F6CB7CBD784)
     */
    get isAParticipant(): boolean;
    /**
     * `NETWORK_IS_PLAYER_A_PARTICIPANT_ON_SCRIPT` (0x1AD5B71586B94820)
     */
    isAParticipantOnScript(script: string, player2: Player | number): boolean;
    /**
     * ```
     * Returns true if an unk value is greater than 0.0f
     * ```
     *
     * `IS_PLAYER_BATTLE_AWARE` (0x38D28DA81E4E9BF9)
     */
    get isBattleAware(): boolean;
    /**
     * ```
     * Return true while player is being arrested / busted.
     * If atArresting is set to 1, this function will return 1 when player is being arrested (while player is putting his hand up, but still have control)
     * If atArresting is set to 0, this function will return 1 only when the busted screen is shown.
     * ```
     *
     * `IS_PLAYER_BEING_ARRESTED` (0x388A47C51ABDAC8E)
     */
    isBeingArrested(atArresting: boolean): boolean;
    /**
     * `NETWORK_IS_PLAYER_BLOCKED_BY_ME` (0x57AF1F8E27483721)
     */
    get isBlockedByMe(): boolean;
    /**
     * `IS_PLAYER_BLUETOOTH_ENABLE` (0x65FAEE425DE637B0)
     */
    get isBluetoothEnable(): boolean;
    /**
     * ```
     * Returns true when the player is not able to control the cam i.e. when running a benchmark test, switching the player or viewing a cutscene.
     * Note: I am not 100% sure if the native actually checks if the cam control is disabled but it seems promising.
     * ```
     *
     * `IS_PLAYER_CAM_CONTROL_DISABLED` (0x7C814D2FB49F40C0)
     */
    static get isCamControlDisabled(): boolean;
    /**
     * ```
     * Returns TRUE if the player ('s ped) is climbing at the moment.
     * ```
     *
     * `IS_PLAYER_CLIMBING` (0x95E8F73DC65EFB9C)
     */
    get isClimbing(): boolean;
    /**
     * `NETWORK_IS_PLAYER_CONCEALED` (0x919B3C98ED8292F9)
     */
    get isConcealed(): boolean;
    /**
     * `NETWORK_IS_PLAYER_CONNECTED` (0x93DC1BE4E1ABE9D1)
     */
    get isConnected(): boolean;
    /**
     * ```
     * NETWORK_IS_*
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_IS_CONNECTION_ENDPOINT_RELAY_SERVER` (0x16D3D49902F697BB)
     */
    get isConnectionEndpointRelayServer(): boolean;
    /**
     * ```
     * Can the player control himself, used to disable controls for player for things like a cutscene.
     * ---
     * You can't disable controls with this, use SET_PLAYER_CONTROL(...) for this.
     * ```
     *
     * `IS_PLAYER_CONTROL_ON` (0x49C32D60007AFA47)
     */
    get isControlOn(): boolean;
    /**
     * `IS_DAMAGE_TRACKER_ACTIVE_ON_PLAYER` (0xB2092A1EAA7FD45F)
     */
    get isDamageTrackerActive(): boolean;
    /**
     * `IS_PLAYER_DEAD` (0x424D4687FA1E5652)
     */
    get isDead(): boolean;
    /**
     * ```cpp
     * enum eViolationType {
     *   // Checks if the player is driving on pedestrians walk ways
     *   VT_PAVED_PEDESTRIAN_AREAS = 0,
     *   // Checks if the player is running through red lights
     *   // This takes some time to return true.
     *   VT_RUNNING_REDS = 1,
     *   // checks if the player is driving on the wrong side of the road
     *   VT_AGAINST_TRAFFIC = 2
     * };
     * ```
     *
     * Used solely in "Al Di Napoli" with type 2 for a voiceline.
     * @param type_ Refer to `eViolationType`.
     *
     * `IS_PLAYER_DRIVING_DANGEROUSLY` (0xF10B44FD479D69F3)
     */
    isDrivingDangerously(type_: ViolationType | (number & {})): boolean;
    /**
     * `GET_IS_PLAYER_DRIVING_ON_HIGHWAY` (0x5FC472C501CCADB3)
     */
    get isDrivingOnHighway(): boolean;
    /**
     * ```
     * NETWORK_ARE_*
     * ```
     *
     * `NETWORK_IS_PLAYER_EQUAL_TO_INDEX` (0x9DE986FC9A87C474)
     */
    isEqualToIndex(index: number): boolean;
    /**
     * `NETWORK_IS_PLAYER_FADING` (0x631DC5DFF4B110E3)
     */
    get isFading(): boolean;
    /**
     * ```
     * Gets a value indicating whether the specified player is currently aiming freely.
     * ```
     *
     * `IS_PLAYER_FREE_AIMING` (0x2E397FD2ECD37C87)
     */
    get isFreeAiming(): boolean;
    /**
     * ```
     * Gets a value indicating whether the specified player is currently aiming freely at the specified entity.
     * ```
     *
     * `IS_PLAYER_FREE_AIMING_AT_ENTITY` (0x3C06B5C839B38F7B)
     */
    isFreeAimingAtEntity(entity: Entity | number): boolean;
    /**
     * `IS_PLAYER_FREE_FOR_AMBIENT_TASK` (0xDCCFD3F106C36AB4)
     */
    get isFreeForAmbientTask(): boolean;
    /**
     * `IS_PLAYER_IN_CUTSCENE` (0xE73092F4157CD126)
     */
    get isInCutscene(): boolean;
    /**
     * `NETWORK_IS_PLAYER_IN_MP_CUTSCENE` (0x63F9EE203C3619F2)
     */
    get isInMpCutscene(): boolean;
    /**
     * ```
     * this function is hard-coded to always return 0.
     * ```
     *
     * `IS_PLAYER_LOGGING_IN_NP` (0x74556E1420867ECA)
     */
    static get isLoggingInNp(): boolean;
    /**
     * `NETWORK_IS_PLAYER_MUTED_BY_ME` (0x8C71288AE68EDE39)
     */
    get isMutedByMe(): boolean;
    /**
     * It returns true if the player is online, suggesting they are also logged in locally. Note that this is an alias for `NETWORK_IS_SIGNED_ONLINE`.
     *
     * `IS_PLAYER_ONLINE` (0xF25D331DC2627BBC)
     */
    static get isOnline(): boolean;
    /**
     * ```
     * Checks whether the specified player has a Ped, the Ped is not dead, is not injured and is not arrested.
     * ```
     *
     * `IS_PLAYER_PLAYING` (0x5E9564D8246B909A)
     */
    get isPlaying(): boolean;
    /**
     * `IS_PLAYER_PRESSING_HORN` (0xFA1E2BF8B10598F9)
     */
    get isPressingHorn(): boolean;
    /**
     * `IS_PLAYER_READY_FOR_CUTSCENE` (0x908CBECC2CAA3690)
     */
    get isReadyForCutscene(): boolean;
    /**
     * ```
     * Returns true if the player is riding a train.
     * ```
     *
     * `IS_PLAYER_RIDING_TRAIN` (0x4EC12697209F2196)
     */
    get isRidingTrain(): boolean;
    /**
     * ```
     * Checks if a specific value (BYTE) in CPlayerInfo is nonzero.
     * Returns always false in Singleplayer.
     * No longer used for dev checks since first mods were released on PS3 & 360.
     * R* now checks with the is_dlc_present native for the dlc hash 2532323046,
     * if that is present it will unlock dev stuff.
     * ```
     *
     * `NETWORK_PLAYER_IS_ROCKSTAR_DEV` (0x544ABDDA3B409B6D)
     */
    get isRockstarDev(): boolean;
    /**
     * `IS_PLAYER_SCRIPT_CONTROL_ON` (0x8A876A65283DD7D7)
     */
    get isScriptControlOn(): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `IS_SPECIAL_ABILITY_ACTIVE` (0x3E5F7FC85D854E15)
     */
    get isSpecialAbilityActive(): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `IS_SPECIAL_ABILITY_ENABLED` (0xB1D200FE26AEF3CB)
     */
    get isSpecialAbilityEnabled(): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `IS_SPECIAL_ABILITY_METER_FULL` (0x05A1FE504B7F2587)
     */
    get isSpecialAbilityMeterFull(): boolean;
    /**
     * `IS_SPECIAL_ABILITY_UNLOCKED` (0xC6017F6A6CDFA694)
     */
    static isSpecialAbilityUnlocked(playerModel: number | string): boolean;
    /**
     * `IS_SYSTEM_UI_BEING_DISPLAYED` (0x5D511E3867C87139)
     */
    static get isSystemUiBeingDisplayed(): boolean;
    /**
     * ```
     * returns true if someone is screaming or talking in a microphone
     * ```
     *
     * `NETWORK_IS_PLAYER_TALKING` (0x031E11F3D447647E)
     */
    get isTalking(): boolean;
    /**
     * `IS_PLAYER_TARGETTING_ANYTHING` (0x78CFE51896B6B8A4)
     */
    get isTargettingAnything(): boolean;
    /**
     * `IS_PLAYER_TARGETTING_ENTITY` (0x7912F7FC4F6264B6)
     */
    isTargettingEntity(entity: Entity | number): boolean;
    /**
     * `IS_PLAYER_TELEPORT_ACTIVE` (0x02B15662D7F8886F)
     */
    static get isTeleportActive(): boolean;
    /**
     * `IS_PLAYER_WANTED_LEVEL_GREATER` (0x238DB2A2C23EE9EF)
     */
    isWantedLevelGreater(wantedLevel: number): boolean;
    /**
     * ```
     * int handle[76];
     * NETWORK_HANDLE_FROM_FRIEND(iSelectedPlayer, &handle[0], 13);
     * Player uVar2 = NETWORK_GET_PLAYER_FROM_GAMER_HANDLE(&handle[0]);
     * NETWORK_JOIN_TRANSITION(uVar2);
     * 		nothing doin.
     * ```
     *
     * `NETWORK_JOIN_TRANSITION` (0x9D060B08CD63321A)
     */
    joinTransition(): boolean;
    /**
     * `NETWORK_GET_PLAYER_LOUDNESS` (0x21A1684A25C2867F)
     */
    get loudness(): number;
    /**
     * `GET_PLAYER_MAX_ARMOUR` (0x92659B4CE1863CB3)
     */
    get maxArmour(): number;
    /**
     * ```
     * Default is 100. Use player id and not ped id. For instance: PLAYER::SET_PLAYER_MAX_ARMOUR(PLAYER::PLAYER_ID(), 100); // main_persistent.ct4
     * ```
     *
     * `SET_PLAYER_MAX_ARMOUR` (0x77DFCCF5948B8C71)
     */
    set maxArmour(value: number);
    /**
     * `GET_PLAYER_MAX_STAMINA` (0xD014AB79)
     */
    get maxStamina(): number;
    /**
     * ```
     * Gets the maximum wanted level the player can get.
     * Ranges from 0 to 5.
     * ```
     *
     * `GET_MAX_WANTED_LEVEL` (0x462E0DB9B137DC5F)
     */
    static get maxWantedLevel(): number;
    /**
     * `SET_MAX_WANTED_LEVEL` (0xAA5F02DB48D704B9)
     */
    static set maxWantedLevel(maxWantedLevel: number);
    /**
     * A getter for [SET_PLAYER_MELEE_WEAPON_DAMAGE_MODIFIER](#\_0x4A3DC7ECCC321032).
     *
     * `GET_PLAYER_MELEE_WEAPON_DAMAGE_MODIFIER` (0x8689A825)
     */
    get meleeWeaponDamageModifier(): number;
    /**
     * ```
     * NativeDB Added Parameter 3: BOOL p2
     * ```
     *
     * `SET_PLAYER_MELEE_WEAPON_DAMAGE_MODIFIER` (0x4A3DC7ECCC321032)
     */
    set meleeWeaponDamageModifier(modifier: number);
    /**
     * A getter for [SET_PLAYER_MELEE_WEAPON_DEFENSE_MODIFIER](#\_0xAE540335B4ABC4E2).
     *
     * `GET_PLAYER_MELEE_WEAPON_DEFENSE_MODIFIER` (0x27E94EF8)
     */
    get meleeWeaponDefenseModifier(): number;
    /**
     * ```
     * modifier's min value is 0.1
     * ```
     *
     * `SET_PLAYER_MELEE_WEAPON_DEFENSE_MODIFIER` (0xAE540335B4ABC4E2)
     */
    set meleeWeaponDefenseModifier(modifier: number);
    /**
     * Returns the players name from a specified player index
     *
     * `GET_PLAYER_NAME` (0x6D0DE6A7B5DA71F8)
     */
    get name(): string;
    /**
     * ```
     * Returns the name of a given player. Returns "**Invalid**" if CPlayerInfo of the given player cannot be retrieved or the player doesn't exist.
     * ```
     *
     * `NETWORK_PLAYER_GET_NAME` (0x7718D2E2060837D2)
     */
    get networkName(): string;
    /**
     * ```
     * Gets the number of players in the current session.
     * If not multiplayer, always returns 1.
     * ```
     *
     * `GET_NUMBER_OF_PLAYERS` (0x407C7F91DDB46C16)
     */
    static get numberOfPlayers(): number;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_NUM_UNACKED_FOR_PLAYER` (0xFF8FCF9FFC458A1C)
     */
    get numUnacked(): number;
    /**
     * ```
     * NETWORK_GET_*
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_OLDEST_RESEND_COUNT_FOR_PLAYER` (0x52C1EADAF7B10302)
     */
    get oldestResendCount(): number;
    /**
     * ```
     * Could possibly bypass being muted or automatically muted
     * ```
     *
     * `NETWORK_OVERRIDE_CHAT_RESTRICTIONS` (0x3039AE5AD2C9C0C4)
     */
    overrideChatRestrictions(toggle: boolean): this;
    /**
     * ```
     * R* uses this to hear all player when spectating.
     * It allows you to hear other online players when their chat is on none, crew and or friends
     * ```
     *
     * `NETWORK_OVERRIDE_RECEIVE_RESTRICTIONS` (0xDDF73E2B1FEC5AB4)
     */
    overrideReceiveRestrictions(toggle: boolean): this;
    /**
     * ```
     * This is used alongside the native,
     * 'NETWORK_OVERRIDE_RECEIVE_RESTRICTIONS'. Read its description for more info.
     * ```
     *
     * `NETWORK_OVERRIDE_SEND_RESTRICTIONS` (0x97DD4C5944CC2E6A)
     */
    overrideSendRestrictions(toggle: boolean): this;
    /**
     * `NETWORK_GET_PLAYER_OWNS_WAYPOINT` (0x82377B65E943F72D)
     */
    get ownsWaypoint(): boolean;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `GET_PLAYER_PARACHUTE_MODEL_OVERRIDE` (0xC219887CA3E65C41)
     */
    get parachuteModelOverride(): number;
    /**
     * ```
     * example:
     * PLAYER::SET_PLAYER_PARACHUTE_MODEL_OVERRIDE(PLAYER::PLAYER_ID(), 0x73268708);
     * ```
     *
     * `SET_PLAYER_PARACHUTE_MODEL_OVERRIDE` (0x977DB4641F6FC3DB)
     */
    set parachuteModelOverride(model: ModelLike);
    /**
     * ```
     * Return the local Participant ID
     * ```
     *
     * `PARTICIPANT_ID` (0x90986E8876CE0A83)
     */
    static participantId(): Player | undefined;
    /**
     * ```
     * Does the same like PLAYER::GET_PLAYER_PED
     * ```
     *
     * `GET_PLAYER_PED_SCRIPT_INDEX` (0x50FAC3A3E030A6E1)
     */
    get pedScriptIndex(): Ped | undefined;
    /**
     * `REMOVE_PLAYER_HELMET` (0xF3AC26D3CC576528)
     */
    removeHelmet(p2: boolean): this;
    /**
     * ```
     * PLAYER::REPORT_CRIME(PLAYER::PLAYER_ID(), 37, PLAYER::GET_WANTED_LEVEL_THRESHOLD(1));
     * From am_armybase.ysc.c4:
     * PLAYER::REPORT_CRIME(PLAYER::PLAYER_ID(4), 36, PLAYER::GET_WANTED_LEVEL_THRESHOLD(4));
     * -----
     * This was taken from the GTAV.exe v1.334. The function is called sub_140592CE8. For a full decompilation of the function, see here: pastebin.com/09qSMsN7
     * -----
     * crimeType:
     * 1: Firearms possession
     * 2: Person running a red light ("5-0-5")
     * 3: Reckless driver
     * 4: Speeding vehicle (a "5-10")
     * 5: Traffic violation (a "5-0-5")
     * 6: Motorcycle rider without a helmet
     * 7: Vehicle theft (a "5-0-3")
     * 8: Grand Theft Auto
     * 9: ???
     * 10: ???
     * 11: Assault on a civilian (a "2-40")
     * 12: Assault on an officer
     * 13: Assault with a deadly weapon (a "2-45")
     * 14: Officer shot (a "2-45")
     * 15: Pedestrian struck by a vehicle
     * 16: Officer struck by a vehicle
     * 17: Helicopter down (an "AC"?)
     * 18: Civilian on fire (a "2-40")
     * 19: Officer set on fire (a "10-99")
     * 20: Car on fire
     * 21: Air unit down (an "AC"?)
     * 22: An explosion (a "9-96")
     * 23: A stabbing (a "2-45") (also something else I couldn't understand)
     * 24: Officer stabbed (also something else I couldn't understand)
     * 25: Attack on a vehicle ("MDV"?)
     * 26: Damage to property
     * 27: Suspect threatening officer with a firearm
     * 28: Shots fired
     * 29: ???
     * 30: ???
     * 31: ???
     * 32: ???
     * [...]
     *
     * `REPORT_CRIME` (0xE9B09589827545E7)
     */
    reportCrime(crimeType: number, wantedLvlThresh: number): this;
    /**
     * `REPORT_POLICE_SPOTTED_PLAYER` (0xDC64D2C53493ED12)
     */
    reportPoliceSpotted(): this;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `GET_PLAYER_RESERVE_PARACHUTE_MODEL_OVERRIDE` (0x37FAAA68DCA9D08D)
     */
    get reserveParachuteModelOverride(): number;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_PLAYER_RESERVE_PARACHUTE_MODEL_OVERRIDE` (0x0764486AEDE748DB)
     */
    set reserveParachuteModelOverride(model: ModelLike);
    /**
     * `RESET_PLAYER_ARREST_STATE` (0x2D03E13C460760D6)
     */
    resetArrestState(): this;
    /**
     * `RESET_PLAYER_INPUT_GAIT` (0x19531C47A2ABD691)
     */
    resetInputGait(): this;
    /**
     * `RESET_PLAYER_STAMINA` (0xA6F312FCCE9C1DFE)
     */
    resetStamina(): this;
    /**
     * `RESET_WANTED_LEVEL_DIFFICULTY` (0xB9D0DD990DC141DD)
     */
    resetWantedLevelDifficulty(): this;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `RESET_WORLD_BOUNDARY_FOR_PLAYER` (0xDA1DF03D5A315F4E)
     */
    static resetWorldBoundary(): void;
    /**
     * ```
     * p4 and p5 are always 0 in scripts
     * ```
     *
     * `NETWORK_RESPAWN_COORDS` (0x9769F811D1785B03)
     */
    respawnCoords(coords: Vec3Like, p4: boolean, p5: boolean): this;
    /**
     * Adds a percentage to a players stamina
     * @param percentage seems to be a percentage that ranges from 0.0 to 1.0 (1.0 being 100%)
     *
     * `RESTORE_PLAYER_STAMINA` (0xA352C1B864CAFD33)
     */
    restoreStamina(percentage: number): this;
    /**
     * `SCRIPT_RACE_GET_PLAYER_SPLIT_TIME` (0x8EF5573A1F801A5C)
     */
    scriptRaceGetSplitTime(): [result: boolean, p1: number, p2: number];
    /**
     * `NETWORK_SESSION_GET_KICK_VOTE` (0xD6D09A6F32F49EF1)
     */
    sessionGetKickVote(): boolean;
    /**
     * ```
     * Only works as host.
     * ```
     *
     * `NETWORK_SESSION_KICK_PLAYER` (0xFA8904DC5F304220)
     */
    sessionKick(): this;
    /**
     * For Steam.
     * Does nothing and always returns false in the retail version of the game.
     *
     * `SET_ACHIEVEMENT_PROGRESS` (0xC2AFFFDABBDC2C5C)
     */
    static setAchievementProgress(achievement: number, progress: number): boolean;
    /**
     * `SET_PLAYER_AIR_DEFENSE_ZONE_FLAG` (0xECDC202B25E5CF48)
     */
    setAirDefenseZoneFlag(zoneId: number, enable: boolean): this;
    /**
     * ```
     * This can be between 1.0f - 14.9f
     * You can change the max in IDA from 15.0. I say 15.0 as the function blrs if what you input is greater than or equal to 15.0 hence why it's 14.9 max default.
     * On PC the multiplier can be between 0.0f and 50.0f (inclusive).
     * ```
     *
     * `SET_AIR_DRAG_MULTIPLIER_FOR_PLAYERS_VEHICLE` (0xCA7DC8329F0A1E9E)
     */
    setAirDragMultiplierForPlayersVehicle(multiplier: number): this;
    /**
     * Sets whether all random peds will run away from the player if they are agitated (threatened) (bool=true), or if they will stand their ground (bool=false).
     * @param toggle true/false.
     *
     * `SET_ALL_RANDOM_PEDS_FLEE` (0x056E0FE8534C2949)
     */
    setAllRandomPedsFlee(toggle: boolean): this;
    /**
     * `SET_ALL_RANDOM_PEDS_FLEE_THIS_FRAME` (0x471D2FF42A94B4F2)
     */
    setAllRandomPedsFleeThisFrame(): this;
    /**
     * `SET_AUTO_GIVE_PARACHUTE_WHEN_ENTER_PLANE` (0x9F343285A00B4BB6)
     */
    setAutoGiveParachuteWhenEnterPlane(toggle: boolean): this;
    /**
     * `SET_AUTO_GIVE_SCUBA_GEAR_WHEN_EXIT_VEHICLE` (0xD2B315B6689D537D)
     */
    setAutoGiveScubaGearWhenExitVehicle(toggle: boolean): this;
    /**
     * `SET_BEAST_MODE_ACTIVE` (0x438822C279B73B93)
     */
    setBeastModeActive(): this;
    /**
     * `SET_PLAYER_BLUETOOTH_STATE` (0x5DC40A8869C22141)
     */
    setBluetoothState(state: boolean): this;
    /**
     * ```
     * Sets whether this player can be hassled by gangs.
     * ```
     *
     * `SET_PLAYER_CAN_BE_HASSLED_BY_GANGS` (0xD5E460AD7020A246)
     */
    setCanBeHassledByGangs(toggle: boolean): this;
    /**
     * Sets whether the player is able to do drive-bys in vehicle (shooting & aiming in vehicles), this also includes middle finger taunts.
     *
     * This is a toggle, it does not have to be ran every frame.
     * @param toggle If set to false, disables the players ability to do drive bys.
     *
     * `SET_PLAYER_CAN_DO_DRIVE_BY` (0x6E8834B52EC20C77)
     */
    setCanDoDriveBy(toggle: boolean): this;
    /**
     * `SET_PLAYER_CAN_LEAVE_PARACHUTE_SMOKE_TRAIL` (0xF401B182DBA8AF53)
     */
    setCanLeaveParachuteSmokeTrail(enabled: boolean): this;
    /**
     * ```
     * Sets whether this player can take cover.
     * ```
     *
     * `SET_PLAYER_CAN_USE_COVER` (0xD465A8599DFF6814)
     */
    setCanUseCover(toggle: boolean): this;
    /**
     * ```
     * 6 matches across 4 scripts. 5 occurrences were 240. The other was 255.
     * ```
     *
     * `SET_PLAYER_CLOTH_LOCK_COUNTER` (0x14D913B777DFF5DA)
     */
    static setClothLockCounter(value: number): void;
    /**
     * ```
     * Every occurrence was either 0 or 2.
     * ```
     *
     * `SET_PLAYER_CLOTH_PACKAGE_INDEX` (0x9F7BBA2EA6372500)
     */
    static setClothPackageIndex(index: number): void;
    /**
     * `SET_PLAYER_CLOTH_PIN_FRAMES` (0x749FADDF97DFE930)
     */
    setClothPinFrames(p1: number): this;
    /**
     * ```
     * Flags:
     * SPC_AMBIENT_SCRIPT = (1 << 1),
     * SPC_CLEAR_TASKS = (1 << 2),
     * SPC_REMOVE_FIRES = (1 << 3),
     * SPC_REMOVE_EXPLOSIONS = (1 << 4),
     * SPC_REMOVE_PROJECTILES = (1 << 5),
     * SPC_DEACTIVATE_GADGETS = (1 << 6),
     * SPC_REENABLE_CONTROL_ON_DEATH = (1 << 7),
     * SPC_LEAVE_CAMERA_CONTROL_ON = (1 << 8),
     * SPC_ALLOW_PLAYER_DAMAGE = (1 << 9),
     * SPC_DONT_STOP_OTHER_CARS_AROUND_PLAYER = (1 << 10),
     * SPC_PREVENT_EVERYBODY_BACKOFF = (1 << 11),
     * SPC_ALLOW_PAD_SHAKE = (1 << 12)
     * See: https://alloc8or.re/gta5/doc/enums/eSetPlayerControlFlag.txt
     * ```
     *
     * `SET_PLAYER_CONTROL` (0x8D32347D6D4C40A2)
     */
    setControl(bHasControl: boolean, flags: number): this;
    /**
     * `SET_DISABLE_AMBIENT_MELEE_MOVE` (0x2E8AABFA40A84F8C)
     */
    setDisableAmbientMeleeMove(toggle: boolean): this;
    /**
     * `SET_DISPATCH_COPS_FOR_PLAYER` (0xDB172424876553F4)
     */
    setDispatchCops(toggle: boolean): this;
    /**
     * `SET_EVERYONE_IGNORE_PLAYER` (0x8EEDA153AD141BA4)
     */
    setEveryoneIgnore(toggle: boolean): this;
    /**
     * `SET_EXPLOSIVE_AMMO_THIS_FRAME` (0xA66C71C98D5F2CFB)
     */
    setExplosiveAmmoThisFrame(): this;
    /**
     * `SET_EXPLOSIVE_MELEE_THIS_FRAME` (0xFF1BED81BFDC0FE0)
     */
    setExplosiveMeleeThisFrame(): this;
    /**
     * `SET_PLAYER_FALL_DISTANCE` (0xEFD79FA81DFBA9CB)
     */
    setFallDistance(distance: number): this;
    /**
     * `SET_FIRE_AMMO_THIS_FRAME` (0x11879CDD803D30F4)
     */
    setFireAmmoThisFrame(): this;
    /**
     * `SET_PLAYER_FORCED_AIM` (0x0FEE4F80AC44A726)
     */
    setForcedAim(toggle: boolean): this;
    /**
     * `SET_PLAYER_FORCED_ZOOM` (0x75E7D505F2B15902)
     */
    setForcedZoom(toggle: boolean): this;
    /**
     * `SET_PLAYER_FORCE_SKIP_AIM_INTRO` (0x7651BC64AE59E128)
     */
    setForceSkipAimIntro(toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `SET_FORCE_PLAYER_TO_JUMP` (0xA1183BCFEE0F93D1)
     */
    setForceToJump(): this;
    /**
     * `SET_PLAYER_HAS_RESERVE_PARACHUTE` (0x7DDAB28D31FAC363)
     */
    setHasReserveParachute(): this;
    /**
     * This multiplier is reset to `1.0` every time the player ped is changed, often times via [`SET_PLAYER_MODEL`](#\_0x00A1CADD00108836) or [`CHANGE_PLAYER_PED`](#\_0x048189FAC643DEEE).
     * @param regenRate The recharge multiplier, this value needs to be a positive float value to work.
     *
     * `SET_PLAYER_HEALTH_RECHARGE_MULTIPLIER` (0x5DB660B38DD98A31)
     */
    setHealthRechargeMultiplier(regenRate: number): this;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `SET_PLAYER_HOMING_ROCKET_DISABLED` (0xEE4EBDD2593BA844)
     */
    setHomingRocketDisabled(p1: boolean): this;
    /**
     * `SET_IGNORE_LOW_PRIORITY_SHOCKING_EVENTS` (0x596976B02B6B5700)
     */
    setIgnoreLowPriorityShockingEvents(toggle: boolean): this;
    /**
     * `SET_PLAYER_INVINCIBLE_KEEP_RAGDOLL_ENABLED` (0x6BC97F4F4BB3C04B)
     */
    setInvincibleKeepRagdollEnabled(toggle: boolean): this;
    /**
     * `SET_PLAYER_INVISIBLE_LOCALLY` (0x12B37D54667DB0B8)
     */
    setInvisibleLocally(toggle: boolean): this;
    /**
     * `SET_PLAYER_LEAVE_PED_BEHIND` (0xFF300C7649724A0B)
     */
    setLeavePedBehind(toggle: boolean): this;
    /**
     * ```
     * Used to toggle the square up aim.
     * ```
     * @param toggle Set to false to prevent lock on, set to true to allow for lock on.
     *
     * `SET_PLAYER_LOCKON` (0x5C8B2F450EE4328E)
     */
    setLockon(toggle: boolean): this;
    /**
     * ```
     * Affects the range of auto aim target.
     * ```
     *
     * `SET_PLAYER_LOCKON_RANGE_OVERRIDE` (0x29961D490E5814FD)
     */
    setLockonRangeOverride(range: number): this;
    /**
     * @param maxStamina The value you want to set
     *
     * `SET_PLAYER_MAX_STAMINA` (0x35594F67)
     */
    setMaxStamina(maxStamina: number): boolean;
    /**
     * Establishes a reset flag to prevent the player from entering any vehicle. Not that this native must be called every frame.
     *
     * `SET_PLAYER_MAY_NOT_ENTER_ANY_VEHICLE` (0x1DE37BBF9E9CC14A)
     */
    setMayNotEnterAnyVehicle(): this;
    /**
     * Limit the player to only enter this vehicle. Note set vehicle to false if you want them to access any vehicle.
     * @param vehicle Vehicle id.
     *
     * `SET_PLAYER_MAY_ONLY_ENTER_THIS_VEHICLE` (0x8026FF78F208978A)
     */
    setMayOnlyEnterThisVehicle(vehicle: Vehicle | number): this;
    /**
     * Set the model for a specific Player. Note that this will destroy the current Ped for the Player and create a new one, any reference to the old ped will be invalid after calling this.
     *
     * As per usual, make sure to request the model first and wait until it has loaded.
     * @param model The model to use
     *
     * `SET_PLAYER_MODEL` (0x00A1CADD00108836)
     */
    setModel(model: ModelLike): this;
    /**
     * `SET_PLAYER_NOISE_MULTIPLIER` (0xDB89EF50FF25FCE9)
     */
    setNoiseMultiplier(multiplier: number): this;
    /**
     * `SET_PLAYER_PARACHUTE_PACK_MODEL_OVERRIDE` (0xDC80A4C2F18A2B64)
     */
    setParachutePackModelOverride(model: ModelLike): this;
    /**
     * ```
     * tints 0- 13
     * 0 - unkown
     * 1 - unkown
     * 2 - unkown
     * 3 - unkown
     * 4 - unkown
     * ```
     *
     * `SET_PLAYER_PARACHUTE_PACK_TINT_INDEX` (0x93B0FB27C9A04060)
     */
    setParachutePackTintIndex(tintIndex: number): this;
    /**
     * `SET_PLAYER_PARACHUTE_SMOKE_TRAIL_COLOR` (0x8217FD371A4625CF)
     */
    setParachuteSmokeTrailColor(r_: number, g: number, b: number): this;
    /**
     * ```
     * Tints:
     * None = -1,
     * Rainbow = 0,
     * Red = 1,
     * SeasideStripes = 2,
     * WidowMaker = 3,
     * Patriot = 4,
     * Blue = 5,
     * Black = 6,
     * Hornet = 7,
     * AirFocce = 8,
     * Desert = 9,
     * Shadow = 10,
     * HighAltitude = 11,
     * Airbone = 12,
     * Sunrise = 13,
     * ```
     *
     * `SET_PLAYER_PARACHUTE_TINT_INDEX` (0xA3D0E54541D9A5E5)
     */
    setParachuteTintIndex(tintIndex: number): this;
    /**
     * ```
     * p1 was always 5.
     * p4 was always false.
     * ```
     *
     * `SET_PLAYER_PARACHUTE_VARIATION_OVERRIDE` (0xD9284A8C0D48352C)
     */
    setParachuteVariationOverride(p1: number, p2: number, p3: number, p4: boolean): this;
    /**
     * ```
     * The player will be ignored by the police if toggle is set to true
     * ```
     *
     * `SET_POLICE_IGNORE_PLAYER` (0x32C62AA929C2DA6A)
     */
    setPoliceIgnore(toggle: boolean): this;
    /**
     * ```
     * If toggle is set to false:
     *  The police won't be shown on the (mini)map
     * If toggle is set to true:
     *  The police will be shown on the (mini)map
     * ```
     *
     * `SET_POLICE_RADAR_BLIPS` (0x43286D561B72B8BF)
     */
    static setPoliceRadarBlips(toggle: boolean): void;
    /**
     * Enables ghosting between specific players. Name is between `_SET_RELATIONSHIP_GROUP_DONT_AFFECT_WANTED_LEVEL` and `SET_ROADS_BACK_TO_ORIGINAL`.
     *
     * `SET_RELATIONSHIP_TO_PLAYER` (0xA7C511FA1C5BDA38)
     */
    setRelationship(p1: boolean): this;
    /**
     * ```
     * Tints:
     * None = -1,
     * Rainbow = 0,
     * Red = 1,
     * SeasideStripes = 2,
     * WidowMaker = 3,
     * Patriot = 4,
     * Blue = 5,
     * Black = 6,
     * Hornet = 7,
     * AirFocce = 8,
     * Desert = 9,
     * Shadow = 10,
     * HighAltitude = 11,
     * Airbone = 12,
     * Sunrise = 13,
     * ```
     *
     * `SET_PLAYER_RESERVE_PARACHUTE_TINT_INDEX` (0xAF04C87F5DC1DF38)
     */
    setReserveParachuteTintIndex(index: number): this;
    /**
     * ```
     * example:
     * flags: 0-6
     * PLAYER::SET_PLAYER_RESET_FLAG_PREFER_REAR_SEATS(PLAYER::PLAYER_ID(), 6);
     * wouldnt the flag be the seatIndex?
     * ```
     *
     * `SET_PLAYER_RESET_FLAG_PREFER_REAR_SEATS` (0x11D5F725F0E780E0)
     */
    setResetFlagPreferRearSeats(flags: number): this;
    /**
     * ```
     * Multiplier goes up to 1.49 any value above will be completely overruled by the game and the multiplier will not take effect, this can be edited in memory however.
     * Just call it one time, it is not required to be called once every tick.
     * Note: At least the IDA method if you change the max float multiplier from 1.5 it will change it for both this and SWIM above. I say 1.5 as the function blrs if what you input is greater than or equal to 1.5 hence why it's 1.49 max default.
     * It is not possible to "decrease" speed. Anything below 1 will be ignored.
     * ```
     *
     * `SET_RUN_SPRINT_MULTIPLIER_FOR_PLAYER` (0x6DB47AA77FD94E09)
     */
    setRunSprintMultiplier(multiplier: number): this;
    /**
     * `SET_PLAYER_SIMULATE_AIMING` (0xC54C95DA968EC5B5)
     */
    setSimulateAiming(toggle: boolean): this;
    /**
     * ```
     * Values around 1.0f to 2.0f used in game scripts.
     * ```
     *
     * `SET_PLAYER_SNEAKING_NOISE_MULTIPLIER` (0xB2C1A29588A9F47C)
     */
    setSneakingNoiseMultiplier(multiplier: number): this;
    /**
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `SET_SPECIAL_ABILITY` (0xB214D570EAD7F81A)
     */
    setSpecialAbility(p1: number): this;
    /**
     * `SET_SPECIAL_ABILITY_MULTIPLIER` (0xA49C426ED0CA4AB7)
     */
    static setSpecialAbilityMultiplier(multiplier: number): void;
    /**
     * `SET_PLAYER_SPRINT` (0xA01B8075D8B92DF4)
     */
    setSprint(toggle: boolean): this;
    /**
     * @param stamina The value you want to set
     *
     * `SET_PLAYER_STAMINA` (0xA9EC16C7)
     */
    setStamina(stamina: number): boolean;
    /**
     * `SET_PLAYER_STEALTH_PERCEPTION_MODIFIER` (0x4E9021C1FCDD507A)
     */
    setStealthPerceptionModifier(value: number): this;
    /**
     * Allows the player to perform super jumps. This function must be called every frame for it to work.
     * It basically OR's a flag for a single frame, allowing the ped to perform a super jump only when the flag is set.
     *
     * `SET_SUPER_JUMP_THIS_FRAME` (0x57FFF03E423A4C0B)
     */
    setSuperJumpThisFrame(): this;
    /**
     * ```
     * Swim speed multiplier.
     * Multiplier goes up to 1.49
     * Just call it one time, it is not required to be called once every tick. - Note copied from below native.
     * Note: At least the IDA method if you change the max float multiplier from 1.5 it will change it for both this and RUN_SPRINT below. I say 1.5 as the function blrs if what you input is greater than or equal to 1.5 hence why it's 1.49 max default.
     * ```
     *
     * `SET_SWIM_MULTIPLIER_FOR_PLAYER` (0xA91C6F0FF7D16A13)
     */
    setSwimMultiplier(multiplier: number): this;
    /**
     * the status of default voip system. It affects on `NETWORK_IS_PLAYER_TALKING` and `mp_facial` animation.
     * This function doesn't need to be called every frame, it works like a switcher.
     * @param state Overriding state.
     *
     * `SET_PLAYER_TALKING_OVERRIDE` (0xFC02CAF6)
     */
    setTalkingOverride(state: boolean): this;
    /**
     * ```
     * Sets your targeting mode.
     * 0 = Assisted Aim - Full
     * 1 = Assisted Aim - Partial
     * 2 = Free Aim - Assisted
     * 3 = Free Aim
     * ```
     *
     * `SET_PLAYER_TARGETING_MODE` (0xB1906895227793F3)
     */
    static setTargetingMode(targetMode: number): void;
    /**
     * `SET_PLAYER_TARGET_LEVEL` (0x5702B917B99DB1CD)
     */
    static setTargetLevel(targetLevel: number): void;
    /**
     * Seems to lock the underwater timer of the specified player. Set `percentage` to `50.0` will reduce the value of [GET_PLAYER_UNDERWATER_TIME_REMAINING](#\_0xA1FCF8E6AF40B731) to 5.0.
     *
     * If you want to increase the underwater time for ped, use [SET_PED_MAX_TIME_UNDERWATER](#\_0x6BA428C528D9E522) instead.
     *
     * Using this native after [SET_PED_MAX_TIME_UNDERWATER](#\_0x6BA428C528D9E522) **WILL NOT** get what you want. For example, if you set the max time underwater to `100.0` seconds using [SET_PED_MAX_TIME_UNDERWATER](#\_0x6BA428C528D9E522) and then call this native and set the `percentage` to 50.0, you will not get `50.0`, instead `2.0`.
     * @param percentage Maximum is `100.0`. Any value above `100.0` and less than `0.0` will have no effect on [GET_PLAYER_UNDERWATER_TIME_REMAINING](#\_0xA1FCF8E6AF40B731).
     *
     * `SET_PLAYER_UNDERWATER_TIME_REMAINING` (0xA0D3E4F7AAFB7E78)
     */
    setUnderwaterTimeRemaining(percentage: number): number;
    /**
     * `SET_PLAYER_VISIBLE_LOCALLY` (0xFAA10F1FAFB11AF2)
     */
    setVisibleLocally(toggle: boolean): this;
    /**
     * ```
     * # Predominant call signatures
     * PLAYER::SET_PLAYER_WANTED_CENTRE_POSITION(PLAYER::PLAYER_ID(), ENTITY::GET_ENTITY_COORDS(PLAYER::PLAYER_PED_ID(), 1));
     * # Parameter value ranges
     * P0: PLAYER::PLAYER_ID()
     * P1: ENTITY::GET_ENTITY_COORDS(PLAYER::PLAYER_PED_ID(), 1)
     * P2: Not set by any call
     * ```
     *
     * `SET_PLAYER_WANTED_CENTRE_POSITION` (0x520E541A97A13354)
     */
    setWantedCentrePosition(p2: boolean, p3: boolean): Vector3;
    /**
     * @param wantedLevel the wanted level 1-5
     * @param delayedResponse false = 0-10sec police spawn response time, true = 10-20sec police spawn response time
     *
     * `SET_PLAYER_WANTED_LEVEL` (0x39FF19C64EF7DA5B)
     */
    setWantedLevel(wantedLevel: number, delayedResponse: boolean): this;
    /**
     * ```
     * Max value is 1.0
     * ```
     *
     * `SET_WANTED_LEVEL_DIFFICULTY` (0x9B0BB33B04405E7A)
     */
    setWantedLevelDifficulty(difficulty: number): this;
    /**
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `SET_WANTED_LEVEL_HIDDEN_EVASION_TIME` (0x49B856B1360C47C7)
     */
    setWantedLevelHiddenEvasionTime(wantedLevel: number, lossTime: number): this;
    /**
     * `SET_WANTED_LEVEL_MULTIPLIER` (0x020E5F00CDA207BA)
     */
    static setWantedLevelMultiplier(multiplier: number): void;
    /**
     * @param wantedLevel the wanted level 1-5
     * @param delayedResponse false = 0-10sec police spawn response time, true = 10-20sec police spawn response time
     *
     * `SET_PLAYER_WANTED_LEVEL_NO_DROP` (0x340E61DE7F471565)
     */
    setWantedLevelNoDrop(wantedLevel: number, delayedResponse: boolean): this;
    /**
     * ```
     * Forces any pending wanted level to be applied to the specified player immediately.
     * Call SET_PLAYER_WANTED_LEVEL with the desired wanted level, followed by SET_PLAYER_WANTED_LEVEL_NOW.
     * Second parameter is unknown (always false).
     * ```
     *
     * `SET_PLAYER_WANTED_LEVEL_NOW` (0xE0A7D1E497FFCD6F)
     */
    setWantedLevelNow(p1: boolean): this;
    /**
     * This is to make the player walk without accepting input.
     *
     * Call this native every frame so you can control the direction of your ped.
     * @param amount For game pads, using anything less than 1.0 will make it partially press analog controls (like sticks/triggers).
     * @param gaitType Value in increments of 100's. 2000, 500, 300, 200, etc. Set to -1 if you want your ped to walk forever.
     * @param rotationSpeed Determines the counterclockwise rotation angle when walking.
     * @param p4 Always true
     * @param p5 Always false
     *
     * `SIMULATE_PLAYER_INPUT_GAIT` (0x477D5D63E63ECA5D)
     */
    simulateInputGait(amount: number, gaitType: number, rotationSpeed: number, p4: boolean, p5: boolean): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_ACTIVATE` (0x821FDC827D6F4090)
     */
    static specialAbilityActivate(player: number): void;
    /**
     * ```
     * p1 appears as 5, 10, 15, 25, or 30. p2 is always true.
     * ```
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `SPECIAL_ABILITY_CHARGE_ABSOLUTE` (0xB7B0870EB531D08D)
     */
    specialAbilityChargeAbsolute(p1: number, p2: boolean): this;
    /**
     * ```
     * p1 appears to always be 1 (only comes up twice)
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `SPECIAL_ABILITY_CHARGE_CONTINUOUS` (0xED481732DFF7E997)
     */
    specialAbilityChargeContinuous(p2: Ped | number): this;
    /**
     * ```
     * 2 matches. p1 was always true.
     * ```
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `SPECIAL_ABILITY_CHARGE_LARGE` (0xF733F45FA4497D93)
     */
    specialAbilityChargeLarge(p1: boolean, p2: boolean): this;
    /**
     * ```
     * Only 1 match. Both p1 & p2 were true.
     * ```
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `SPECIAL_ABILITY_CHARGE_MEDIUM` (0xF113E3AA9BC54613)
     */
    specialAbilityChargeMedium(p1: boolean, p2: boolean): this;
    /**
     * ```
     * normalizedValue is from 0.0 - 1.0
     * p2 is always 1
     * ```
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `SPECIAL_ABILITY_CHARGE_NORMALIZED` (0xA0696A65F009EE18)
     */
    specialAbilityChargeNormalized(normalizedValue: number, p2: boolean): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_CHARGE_ON_MISSION_FAILED` (0xC9A763D8FE87436A)
     */
    specialAbilityChargeOnMissionFailed(): this;
    /**
     * ```
     * Every occurrence of p1 & p2 were both true.
     * ```
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `SPECIAL_ABILITY_CHARGE_SMALL` (0x2E7B9B683481687D)
     */
    specialAbilityChargeSmall(p1: boolean, p2: boolean): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_DEACTIVATE` (0xD6A953C6D1492057)
     */
    specialAbilityDeactivate(): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_DEACTIVATE_FAST` (0x9CB5CE07A3968D5A)
     */
    specialAbilityDeactivateFast(): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_DEPLETE` (0x17F7471EACA78290)
     */
    static specialAbilityDeplete(p0: number): void;
    /**
     * ```
     * p1 was always true.
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `SPECIAL_ABILITY_DEPLETE_METER` (0x1D506DBBBC51E64B)
     */
    specialAbilityDepleteMeter(p1: boolean): this;
    /**
     * ```
     * Also known as _RECHARGE_SPECIAL_ABILITY
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `SPECIAL_ABILITY_FILL_METER` (0x3DACA8DDC6FD4980)
     */
    specialAbilityFillMeter(p1: boolean): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_LOCK` (0x6A09D0D590A47D13)
     */
    static specialAbilityLock(playerModel: number | string): void;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_RESET` (0x375F0E738F861A94)
     */
    specialAbilityReset(): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SPECIAL_ABILITY_UNLOCK` (0xF145F3BE2EFA9A3B)
     */
    static specialAbilityUnlock(playerModel: number | string): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_SPENT_NIGHTCLUB_ENTRY_FEE` (0x876056684281655D)
     */
    spentNightclubEntryFee(amount: number, p1: number, p2: boolean, p3: boolean): this;
    /**
     * `GET_PLAYER_SPRINT_STAMINA_REMAINING` (0x3F9F16F8E65A7ED7)
     */
    get sprintStaminaRemaining(): number;
    /**
     * `GET_PLAYER_SPRINT_TIME_REMAINING` (0x1885BC9B108B4C99)
     */
    get sprintTimeRemaining(): number;
    /**
     * `GET_PLAYER_STAMINA` (0xE415EC5C)
     */
    get stamina(): number;
    /**
     * `START_FIRING_AMNESTY` (0xBF9BD71691857E48)
     */
    static startFiringAmnesty(duration: number): void;
    /**
     * ```
     * One of the first things it does is get the players ped.
     * Then it calls a function that is used in some tasks and ped based functions.
     * ```
     *
     * p5, p6, p7 is another coordinate (or zero), often related to `GET_BLIP_COORDS`, in the decompiled scripts.
     *
     * `NETWORK_START_RESPAWN_SEARCH_FOR_PLAYER` (0x5A6FFA2433E2F14C)
     */
    startRespawnSearch(coords: Vec3Like, radius: number, p5: number, p6: number, p7: number, flags: number): boolean;
    /**
     * p8, p9, p10 is another coordinate, or zero, often related to `GET_BLIP_COORDS` in the decompiled scripts.
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     *
     * `NETWORK_START_RESPAWN_SEARCH_IN_ANGLED_AREA_FOR_PLAYER` (0x4BA92A18502BCA61)
     */
    startRespawnSearchInAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number, p8: number, p9: number, p10: number, flags: number): boolean;
    /**
     * Teleports the player to the given coordinates.
     *
     * If findCollisionLand is true it will try to find the Z value for you, this however has a timeout of 100 frames.
     *
     * When trying to find the Z value the native will take longer the higher the difference from the given Z to the ground, this combined with the timeout can cause the teleport to just teleport to the given Z value, so try to estimate the z value, so don't just pass in 1000.0.
     *
     * Also if you're in a vehicle and teleportWithVehicle is true it will not find the Z value for you.
     * @param teleportWithVehicle Teleports the player along with the vehicle they are in.
     * @param findCollisionLand Attempt to find a ground coordinate at the given XY location; overriding the Z value.
     *
     * `START_PLAYER_TELEPORT` (0xAD15F075A4DA0FDE)
     */
    startTeleport(coords: Vec3Like, heading: number, teleportWithVehicle: boolean, findCollisionLand: boolean, p7: boolean): this;
    /**
     * ```
     * Disables the player's teleportation
     * ```
     *
     * `STOP_PLAYER_TELEPORT` (0xC449EDED9D73009C)
     */
    static stopTeleport(): void;
    /**
     * Suppresses a crime for a given player for this frame only.
     *
     * **Note:** This native needs to be executed inside a thread if a crime is meant to be suppressed for a given amount of time.
     * @param crimeType The crime to suppress, see [`REPORT_CRIME`](#\_0xE9B09589827545E7) for available types.
     *
     * `SUPPRESS_CRIME_THIS_FRAME` (0x9A987297ED8BD838)
     */
    suppressCrimeThisFrame(crimeType: number): this;
    /**
     * ```
     * Gets the player's team.
     * Does nothing in singleplayer.
     * ```
     *
     * `GET_PLAYER_TEAM` (0x37039302F4E0A008)
     */
    get team(): number;
    /**
     * Set the player's current team.
     *
     * `SET_PLAYER_TEAM` (0x0299FA38396A4940)
     */
    set team(team: number);
    /**
     * `GET_TIME_SINCE_PLAYER_DROVE_AGAINST_TRAFFIC` (0xDB89591E290D9182)
     */
    get timeSinceDroveAgainstTraffic(): number;
    /**
     * `GET_TIME_SINCE_PLAYER_DROVE_ON_PAVEMENT` (0xD559D2BE9E37853B)
     */
    get timeSinceDroveOnPavement(): number;
    /**
     * `GET_TIME_SINCE_PLAYER_HIT_PED` (0xE36A25322DC35F42)
     */
    get timeSinceHitPed(): number;
    /**
     * `GET_TIME_SINCE_PLAYER_HIT_VEHICLE` (0x5D35ECF3A81A0EE0)
     */
    get timeSinceHitVehicle(): number;
    /**
     * ```
     * Returns the time since the character was arrested in (ms) milliseconds.
     * example
     * var time = Function.call<int>(Hash.GET_TIME_SINCE_LAST_ARREST();
     * UI.DrawSubtitle(time.ToString());
     * if player has not been arrested, the int returned will be -1.
     * ```
     *
     * `GET_TIME_SINCE_LAST_ARREST` (0x5063F92F07C2A316)
     */
    static get timeSinceLastArrest(): number;
    /**
     * ```
     * Returns the time since the character died in (ms) milliseconds.
     * example
     * var time = Function.call<int>(Hash.GET_TIME_SINCE_LAST_DEATH();
     * UI.DrawSubtitle(time.ToString());
     * if player has not died, the int returned will be -1.
     * ```
     *
     * `GET_TIME_SINCE_LAST_DEATH` (0xC7034807558DDFCA)
     */
    static get timeSinceLastDeath(): number;
    /**
     * ```
     * Disabling/enabling a player from getting pickups. From the scripts:
     * OBJECT::_616093EC6B139DD9(PLAYER::PLAYER_ID(), ${pickup_portable_package}, 0);
     * OBJECT::_616093EC6B139DD9(PLAYER::PLAYER_ID(), ${pickup_portable_package}, 0);
     * OBJECT::_616093EC6B139DD9(PLAYER::PLAYER_ID(), ${pickup_portable_package}, 1);
     * OBJECT::_616093EC6B139DD9(PLAYER::PLAYER_ID(), ${pickup_portable_package}, 0);
     * OBJECT::_616093EC6B139DD9(PLAYER::PLAYER_ID(), ${pickup_armour_standard}, 0);
     * OBJECT::_616093EC6B139DD9(PLAYER::PLAYER_ID(), ${pickup_armour_standard}, 1);
     * SET_PLAYER_*
     * ```
     *
     * `TOGGLE_USE_PICKUPS_FOR_PLAYER` (0x616093EC6B139DD9)
     */
    toggleUsePickups(pickupHash: number | string, toggle: boolean): this;
    /**
     * ```
     * p1 = 6
     * ```
     *
     * `TRIGGER_SCRIPT_CRC_CHECK_ON_PLAYER` (0x46FB3ED415C7641C)
     */
    triggerScriptCrcCheck(p1: number, scriptHash: number | string): boolean;
    /**
     * `NETWORK_GET_PLAYER_TUTORIAL_SESSION_INSTANCE` (0x3B39236746714134)
     */
    get tutorialSessionInstance(): number;
    /**
     * `GET_PLAYER_UNDERWATER_TIME_REMAINING` (0xA1FCF8E6AF40B731)
     */
    get underwaterTimeRemaining(): number;
    /**
     * ```
     * NETWORK_*
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_UNRELIABLE_RESEND_COUNT_FOR_PLAYER` (0x3765C3A3E8192E10)
     */
    get unreliableResendCount(): number;
    /**
     * `UPDATE_PLAYER_TELEPORT` (0xE23D5873C2394C61)
     */
    updateTeleport(): boolean;
    /**
     * A getter for [SET_PLAYER_VEHICLE_DAMAGE_MODIFIER](#\_0xA50E117CDDF82F0C).
     *
     * `GET_PLAYER_VEHICLE_DAMAGE_MODIFIER` (0x78F27B1F)
     */
    get vehicleDamageModifier(): number;
    /**
     * ```
     * modifier's min value is 0.1
     * ```
     *
     * `SET_PLAYER_VEHICLE_DAMAGE_MODIFIER` (0xA50E117CDDF82F0C)
     */
    set vehicleDamageModifier(modifier: number);
    /**
     * A getter for [SET_PLAYER_VEHICLE_DEFENSE_MODIFIER](#\_0x4C60E6EFDAFF2462).
     *
     * `GET_PLAYER_VEHICLE_DEFENSE_MODIFIER` (0x8326E7CD)
     */
    get vehicleDefenseModifier(): number;
    /**
     * ```
     * modifier's min value is 0.1
     * ```
     *
     * `SET_PLAYER_VEHICLE_DEFENSE_MODIFIER` (0x4C60E6EFDAFF2462)
     */
    set vehicleDefenseModifier(modifier: number);
    /**
     * `GET_PLAYER_WANTED_CENTRE_POSITION` (0x0C92BA89F1AF26F8)
     */
    get wantedCentrePosition(): Vector3;
    /**
     * `GET_PLAYER_WANTED_LEVEL` (0xE28E54788CE8F12D)
     */
    get wantedLevel(): number;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `GET_WANTED_LEVEL_PAROLE_DURATION` (0xA72200F51875FEA4)
     */
    static get wantedLevelParoleDuration(): number;
    /**
     * ```
     * Remnant from GTA IV. Does nothing in GTA V.
     * ```
     *
     * `GET_WANTED_LEVEL_RADIUS` (0x085DEB493BE80812)
     */
    get wantedLevelRadius(): number;
    /**
     * A getter for [SET_PLAYER_WEAPON_DAMAGE_MODIFIER](#\_0xCE07B9F7817AADA3).
     *
     * `GET_PLAYER_WEAPON_DAMAGE_MODIFIER` (0x2A3D7CDA)
     */
    get weaponDamageModifier(): number;
    /**
     * The native ensures the 'modifier' parameter is 0.1 or greater.
     *
     * `SET_PLAYER_WEAPON_DAMAGE_MODIFIER` (0xCE07B9F7817AADA3)
     */
    set weaponDamageModifier(modifier: number);
    /**
     * A getter for [SET_PLAYER_WEAPON_DEFENSE_MODIFIER](#\_0x2D83BC011CA14A3C).
     *
     * `GET_PLAYER_WEAPON_DEFENSE_MODIFIER` (0xF1543251)
     */
    get weaponDefenseModifier(): number;
    /**
     * `SET_PLAYER_WEAPON_DEFENSE_MODIFIER` (0x2D83BC011CA14A3C)
     */
    set weaponDefenseModifier(modifier: number);
    /**
     * A getter for [\_SET_PLAYER_WEAPON_DEFENSE_MODIFIER\_2](#\_0xBCFDE9EDE4CF27DC).
     *
     * `GET_PLAYER_WEAPON_DEFENSE_MODIFIER_2` (0x986B65FF)
     */
    get weaponDefenseModifier2(): number;
    /**
     * `SET_PLAYER_WEAPON_DEFENSE_MODIFIER_2` (0xBCFDE9EDE4CF27DC)
     */
    set weaponDefenseModifier2(modifier: number);
    protected constructor(serverId: number, isLocal: boolean);
    /** The player of a local index (`PlayerId()`, `GetActivePlayers()`...); undefined for -1 or an index with no player. */
    static of(index: number): Player | undefined;
    /** Same as `of`. */
    static fromIndex(index: number): Player | undefined;
    /** The player of a server id, undefined when it is out of scope; the local player for its own id. */
    static fromServerId(serverId: number): Player | undefined;
    /** The player of a server id even when out of scope (no index, no ped then): what a msgpack player decodes to. */
    static ofServerId(serverId: number): Player;
    /** The local player. */
    static get local(): Player;
    /** Every player this client knows of (in scope), the local one included. */
    static all(): Player[];
    /**
     * Resolves with the local player once it can play: the network session has started, the player is active and it has a ped.
     * Waits forever by default (one shared promise); with `timeoutMs`, rejects with a TimeoutError.
     */
    static readyAsync(timeoutMs?: number): Promise<Player>;
    static get serverId(): number;
    static get id(): number;
    static get handle(): number;
    /** The local player ped, recomputed on every access. */
    static get ped(): Ped | undefined;
    static get states(): StateBag;
    static get state(): StateBag;
    /** Server id of the player (`source` on the server). Do not confuse with `id`. */
    get serverId(): number;
    /** Local index of the player, -1 when it is out of scope. */
    get id(): number;
    /** Local index used by the player natives; raises when out of scope (most player natives read -1 as the local player). */
    get handle(): number;
    /** The player ped, recomputed on every access (it changes on death, respawn and model change); undefined out of scope. */
    get ped(): Ped | undefined;
    /** Player state bag (`player:<serverId>`), distinct from `ped.states`. */
    get states(): StateBag;
    /** Alias of `states`. */
    get state(): StateBag;
    equals(other: Player): boolean;
    toString(): string;
}
