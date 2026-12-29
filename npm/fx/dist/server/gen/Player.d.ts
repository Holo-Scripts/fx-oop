import type { PeerStatistics } from "../../shared/enums/PeerStatistics.js";
import { Handle } from "../../shared/handle.js";
import { type ModelLike } from "../../shared/model.js";
import { type StateBag } from "../../shared/states.js";
import { Vector3 } from "../../shared/vector3.js";
import { Ped } from "./Entity.js";
export declare class Player extends Handle {
    static is(v: unknown): v is Player;
    toString(): string;
    /**
     * `GET_AIR_DRAG_MULTIPLIER_FOR_PLAYERS_VEHICLE` (0x62FC38D0)
     */
    get airDragMultiplierForPlayersVehicle(): number;
    /**
     * Gets the current camera rotation for a specified player. This native is used server side when using OneSync.
     *
     * `GET_PLAYER_CAMERA_ROTATION` (0x433C765D)
     */
    get cameraRotation(): Vector3;
    /**
     * > This native is deprecated and may be removed in a future version. Use the [Tebex API](https://docs.tebex.io/) instead.
     *
     * Returns whether or not the specified player has enough information to start a commerce session for.
     *
     * `CAN_PLAYER_START_COMMERCE_SESSION` (0x429461C3)
     *
     * @deprecated
     */
    get canStartCommerceSession(): boolean;
    /**
     * ```
     * This executes at the same as speed as PLAYER::SET_PLAYER_WANTED_LEVEL(player, 0, false);
     * PLAYER::GET_PLAYER_WANTED_LEVEL(player); executes in less than half the time. Which means that it's worth first checking if the wanted level needs to be cleared before clearing. However, this is mostly about good code practice and can important in other situations. The difference in time in this example is negligible.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [CLEAR_PLAYER_WANTED_LEVEL](?\_0xB302540597885499).**
     *
     * `CLEAR_PLAYER_WANTED_LEVEL` (0x54EA5BCC)
     */
    clearWantedLevel(): this;
    /**
     * > This native is deprecated and may be removed in a future version. Use [`DOES_PLAYER_OWN_SKU_EXT`](#\_0xDEF0480B) instead.
     *
     * Requests whether or not the player owns the specified SKU.
     * @param skuId The ID of the SKU.
     *
     * `DOES_PLAYER_OWN_SKU` (0x167ABA27)
     *
     * @deprecated
     */
    doesOwnSku(skuId: number): boolean;
    /**
     * Requests whether or not the player owns the specified package.
     * @param skuId The package ID on Tebex.
     *
     * `DOES_PLAYER_OWN_SKU_EXT` (0xDEF0480B)
     */
    doesOwnSkuExt(skuId: number): boolean;
    /**
     * `DROP_PLAYER` (0xBA0613E1)
     */
    drop(reason: string): this;
    /**
     * `GET_PLAYER_ENDPOINT` (0xFEE404F9)
     */
    get endpoint(): string;
    /**
     * Gets the current fake wanted level for a specified player. This native is used server side when using OneSync.
     *
     * `GET_PLAYER_FAKE_WANTED_LEVEL` (0x98D244)
     */
    get fakeWantedLevel(): number;
    /**
     * Gets the focus position (i.e. the position of the active camera in the game world) of a player.
     *
     * `GET_PLAYER_FOCUS_POS` (0x586F80FF)
     */
    get focusPos(): Vector3;
    /**
     * To get the number of identifiers, use [GET_NUM_PLAYER_IDENTIFIERS](#\_0xFF7F66AB)
     *
     * To get a specific type of identifier, use [GET_PLAYER_IDENTIFIER_BY_TYPE](#\_0xA61C8FC6)
     *
     * `GET_PLAYER_IDENTIFIER` (0x7302DBCF)
     */
    getIdentifier(identiferIndex: number): string;
    /**
     * Get an identifier from a player by the type of the identifier.
     * Known [Identifiers](https://docs.fivem.net/docs/scripting-reference/runtimes/lua/functions/GetPlayerIdentifiers/#identifier-types)
     * @param identifierType The string to match in an identifier, this can be `"license"` for example.
     *
     * `GET_PLAYER_IDENTIFIER_BY_TYPE` (0xA61C8FC6)
     */
    getIdentifierByType(identifierType: string): string;
    /**
     * ```cpp
     * const int ENET_PACKET_LOSS_SCALE = 65536;
     *
     * enum PeerStatistics
     * {
     * 	// PacketLoss will only update once every 10 seconds, use PacketLossEpoch if you want the time
     * 	// since the last time the packet loss was updated.
     *
     * 	// the amount of packet loss the player has, needs to be scaled with PACKET_LOSS_SCALE
     * 	PacketLoss = 0,
     * 	// The variance in the packet loss
     * 	PacketLossVariance = 1,
     * 	// The time since the last packet update in ms, relative to the peers connection time
     * 	PacketLossEpoch = 2,
     * 	// The mean amount of time it takes for a packet to get to the client (ping)
     * 	RoundTripTime = 3,
     * 	// The variance in the round trip time
     * 	RoundTripTimeVariance = 4,
     * 	// Despite their name, these are only updated once every 5 seconds, you can get the last time this was updated with PacketThrottleEpoch
     * 	// The last recorded round trip time of a packet
     * 	LastRoundTripTime = 5,
     * 	// The last round trip time variance
     * 	LastRoundTripTimeVariance = 6,
     * 	// The time since the last packet throttle update, relative to the peers connection time
     * 	PacketThrottleEpoch = 7,
     * };
     * ```
     *
     * These statistics only update once every 10 seconds.
     * @param peerStatistic The statistic to get, this will error if its out of range
     *
     * `GET_PLAYER_PEER_STATISTICS` (0x9A928294)
     */
    getPeerStatistics(peerStatistic: number): PeerStatistics | (number & {});
    /**
     * ```
     * Gets the amount of time player has spent evading the cops.
     * Counter starts and increments only when cops are chasing the player.
     * If the player is evading, the timer will pause.
     * ```
     * @param lastPursuit False = CurrentPursuit, True = LastPursuit
     *
     * `GET_PLAYER_TIME_IN_PURSUIT` (0x7ADE63E1)
     */
    getTimeInPursuit(lastPursuit: boolean): number;
    /**
     * Gets a player's token. Tokens can be used to enhance banning logic, however are specific to a server.
     * @param index Index between 0 and GET_NUM_PLAYER_TOKENS.
     *
     * `GET_PLAYER_TOKEN` (0x54C06897)
     */
    getToken(index: number): string;
    /**
     * `GET_PLAYER_GUID` (0xE52D9680)
     */
    get guid(): string;
    /**
     * `GET_PLAYER_INVINCIBLE` (0x680C90EE)
     */
    get invincible(): boolean;
    /**
     * Make the player impervious to all forms of damage.
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PLAYER_INVINCIBLE](?\_0x239528EACDC3E7DE).**
     *
     * `SET_PLAYER_INVINCIBLE` (0xDFB9A2A2)
     */
    set invincible(bInvincible: boolean);
    /**
     * `IS_PLAYER_ACE_ALLOWED` (0xDEDAE23D)
     */
    isAceAllowed(object: string): boolean;
    /**
     * > This native is deprecated and may be removed in a future version. Use [`IS_PLAYER_COMMERCE_INFO_LOADED_EXT`](#\_0x1D14F4FE) instead.
     *
     * Requests whether or not the commerce data for the specified player has loaded.
     *
     * `IS_PLAYER_COMMERCE_INFO_LOADED` (0xBEFE93F4)
     *
     * @deprecated
     */
    get isCommerceInfoLoaded(): boolean;
    /**
     * Requests whether or not the commerce data for the specified player has loaded from Tebex.
     *
     * `IS_PLAYER_COMMERCE_INFO_LOADED_EXT` (0x1D14F4FE)
     */
    get isCommerceInfoLoadedExt(): boolean;
    /**
     * ```
     * This will return true if the player is evading wanted level, meaning that the wanted level stars are blink.
     * Otherwise will return false.
     *
     * If the player is not wanted, it simply returns false.
     * ```
     *
     * `IS_PLAYER_EVADING_WANTED_LEVEL` (0x89A3881A)
     */
    get isEvadingWantedLevel(): boolean;
    /**
     * `IS_PLAYER_IN_FREE_CAM_MODE` (0x1F14F2AC)
     */
    get isInFreeCamMode(): boolean;
    /**
     * `IS_PLAYER_USING_SUPER_JUMP` (0xC7D2C20C)
     */
    get isUsingSuperJump(): boolean;
    /**
     * `GET_PLAYER_LAST_MSG` (0x427E8E6A)
     */
    get lastMsg(): number;
    /**
     * > This native is deprecated and may be removed in a future version. Use [`LOAD_PLAYER_COMMERCE_DATA_EXT`](#\_0x7995539E) instead.
     *
     * Requests the commerce data for the specified player, including the owned SKUs. Use `IS_PLAYER_COMMERCE_INFO_LOADED` to check if it has loaded.
     *
     * `LOAD_PLAYER_COMMERCE_DATA` (0xA8F63EAB)
     *
     * @deprecated
     */
    loadCommerceData(): this;
    /**
     * Requests the commerce data from Tebex for the specified player, including the owned SKUs.
     *
     * Use [`IS_PLAYER_COMMERCE_INFO_LOADED_EXT`](#\_0x1D14F4FE) to check if it has loaded.
     *
     * This will not automatically update whenever a client purchases a package, if you want to fetch new purchases you will need to call this native again.
     *
     * This native will temporarily cache the players commerce data for 10 seconds, a call to this native after 10 seconds will re-fetch the players commerce data.
     *
     * `LOAD_PLAYER_COMMERCE_DATA_EXT` (0x7995539E)
     */
    loadCommerceDataExt(): this;
    /**
     * `GET_PLAYER_MAX_ARMOUR` (0x2A50657)
     */
    get maxArmour(): number;
    /**
     * `GET_PLAYER_MAX_HEALTH` (0x8154E470)
     */
    get maxHealth(): number;
    /**
     * A getter for [SET_PLAYER_MELEE_WEAPON_DAMAGE_MODIFIER](#\_0x4A3DC7ECCC321032).
     *
     * `GET_PLAYER_MELEE_WEAPON_DAMAGE_MODIFIER` (0x8689A825)
     */
    get meleeWeaponDamageModifier(): number;
    /**
     * `GET_PLAYER_NAME` (0x406B4B20)
     */
    get name(): string;
    /**
     * `GET_NUM_PLAYER_IDENTIFIERS` (0xFF7F66AB)
     */
    get numIdentifiers(): number;
    /**
     * `GET_NUM_PLAYER_TOKENS` (0x619E4A3D)
     */
    get numTokens(): number;
    /**
     * See [GET_PLAYER_PEER_STATISTICS](#\_0x9A928294) if you want more detailed information, like packet loss, and packet/rtt variance
     *
     * `GET_PLAYER_PING` (0xFF1290D4)
     */
    get ping(): number;
    /**
     * > This native is deprecated and may be removed in a future version. Use the [Tebex API](https://docs.tebex.io/) instead.
     *
     * Requests the specified player to buy the passed SKU. This'll pop up a prompt on the client, which upon acceptance
     * will open the browser prompting further purchase details.
     * @param skuId The ID of the SKU.
     *
     * `REQUEST_PLAYER_COMMERCE_SESSION` (0x96F93CCE)
     *
     * @deprecated
     */
    requestCommerceSession(skuId: number): this;
    /**
     * Gets the routing bucket for the specified player.
     *
     * Routing buckets are also known as 'dimensions' or 'virtual worlds' in past echoes, however they are population-aware.
     *
     * `GET_PLAYER_ROUTING_BUCKET` (0x52441C34)
     */
    get routingBucket(): number;
    /**
     * Sets the routing bucket for the specified player.
     *
     * Routing buckets are also known as 'dimensions' or 'virtual worlds' in past echoes, however they are population-aware.
     * @param bucket The bucket ID.
     *
     * `SET_PLAYER_ROUTING_BUCKET` (0x6504EB38)
     */
    set routingBucket(bucket: number);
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
     * **This is the server-side RPC native equivalent of the client native [SET_PLAYER_CONTROL](?\_0x8D32347D6D4C40A2).**
     *
     * `SET_PLAYER_CONTROL` (0xD17AFCD8)
     */
    setControl(bHasControl: boolean, flags: number): this;
    /**
     * Sets the culling radius for the specified player.
     * Set to `0.0` to reset.
     *
     * **WARNING**: Culling natives are deprecated and have known, [unfixable issues](https://forum.cfx.re/t/issue-with-culling-radius-and-server-side-entities/4900677/4)
     * @param radius The radius.
     *
     * `SET_PLAYER_CULLING_RADIUS` (0x8A2FBAD4)
     */
    setCullingRadius(radius: number): this;
    /**
     * Set the model for a specific Player. Note that this will destroy the current Ped for the Player and create a new one, any reference to the old ped will be invalid after calling this.
     * As per usual, make sure to request the model first and wait until it has loaded.
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PLAYER_MODEL](?\_0x00A1CADD00108836).**
     * @param model The model to use
     *
     * `SET_PLAYER_MODEL` (0x774A4C54)
     */
    setModel(model: ModelLike): this;
    /**
     * SET_PLAYER_WANTED_LEVEL
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PLAYER_WANTED_LEVEL](?\_0x39FF19C64EF7DA5B).**
     * @param wantedLevel the wanted level 1-5
     * @param delayedResponse false = 0-10sec police spawn response time, true = 10-20sec police spawn response time
     *
     * `SET_PLAYER_WANTED_LEVEL` (0xB7A0914B)
     */
    setWantedLevel(wantedLevel: number, delayedResponse: boolean): this;
    /**
     * `GET_PLAYER_TEAM` (0x9873E404)
     */
    get team(): number;
    /**
     * `TEMP_BAN_PLAYER` (0x1E35DBBA)
     */
    tempBan(reason: string): this;
    /**
     * Gets the current time online for a specified player.
     *
     * `GET_PLAYER_TIME_ONLINE` (0x67D2E605)
     */
    get timeOnline(): number;
    /**
     * `NETWORK_GET_VOICE_PROXIMITY_OVERRIDE_FOR_PLAYER` (0xFFEEF513)
     */
    get voiceProximityOverride(): Vector3;
    /**
     * Gets the current known coordinates for the specified player from cops perspective. This native is used server side when using OneSync.
     *
     * `GET_PLAYER_WANTED_CENTRE_POSITION` (0x821F2D2C)
     */
    get wantedCentrePosition(): Vector3;
    /**
     * ```
     * Returns given players wanted level server-side.
     * ```
     *
     * `GET_PLAYER_WANTED_LEVEL` (0xBDCDD163)
     */
    get wantedLevel(): number;
    /**
     * A getter for [SET_PLAYER_WEAPON_DAMAGE_MODIFIER](#\_0xCE07B9F7817AADA3).
     *
     * `GET_PLAYER_WEAPON_DAMAGE_MODIFIER` (0x2A3D7CDA)
     */
    get weaponDamageModifier(): number;
    /**
     * A getter for [SET_PLAYER_WEAPON_DEFENSE_MODIFIER](#\_0x2D83BC011CA14A3C).
     *
     * `GET_PLAYER_WEAPON_DEFENSE_MODIFIER` (0xF1543251)
     */
    get weaponDefenseModifier(): number;
    /**
     * A getter for [\_SET_PLAYER_WEAPON_DEFENSE_MODIFIER\_2](#\_0xBCFDE9EDE4CF27DC).
     *
     * `GET_PLAYER_WEAPON_DEFENSE_MODIFIER_2` (0x986B65FF)
     */
    get weaponDefenseModifier2(): number;
    /** The player of a server id (a number, its text, or a player itself); undefined when not connected. 0 is the console: never a player. */
    static of(src: Player | number | string): Player | undefined;
    /** The player of a server id even when it already left (what a msgpack player decodes to); undefined for 0. */
    static decode(serverId: number): Player | undefined;
    /** Every connected player. */
    static all(): Player[];
    /** Server id of the player (same as `handle`). */
    get serverId(): number;
    /** DOES_PLAYER_EXIST. */
    get exists(): boolean;
    /** Player ped (GET_PLAYER_PED), recomputed on every access; undefined when the player has none. */
    get ped(): Ped | undefined;
    /** Identifiers by type, whole (`identifiers.license` is `"license:..."`); a type the player lacks is absent. */
    get identifiers(): Record<string, string>;
    /** Hardware tokens of the player (GET_PLAYER_TOKEN). */
    get tokens(): string[];
    /** Player state bag (`player:<src>`), distinct from `ped.states`. */
    get states(): StateBag;
    /** Alias of `states`. */
    get state(): StateBag;
}
