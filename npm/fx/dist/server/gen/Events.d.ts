import { type Disposer } from "../../shared/events-kit.js";
import { Vector3 } from "../../shared/vector3.js";
import { Entity, Ped, Vehicle } from "./Entity.js";
import { Player } from "./Player.js";
import { ResourceRef } from "./Resource.js";
export type { Disposer };
export interface Deferrals {
    /** Holds the connection until `done`: call it before any wait. */
    defer(): void;
    /** Text shown on the loading screen. */
    update(message: string): void;
    /** Shows an Adaptive Card (JSON string or object). */
    presentCard(card: string | Record<string, unknown>, cb?: (data: Record<string, unknown>, rawData: string) => void): void;
    /** Accepts the connection, or refuses it with a reason. */
    done(failureReason?: string): void;
    /** Data readable on the loading screen (`nuiHandoverData`). */
    handover(data: Record<string, unknown>): void;
}
/** A player connecting. `source` is a temporary id: the player gets its final server id when it joins. */
export interface PlayerConnection {
    source: number;
    name: string;
    /** The player under its temporary id. */
    player?: Player | undefined;
    deferrals: Deferrals;
    /** Refusal reason shown when the handler cancels without deferrals. */
    setKickReason(reason: string): void;
    /** Refuses the connection: call it before the handler yields. */
    cancel(): void;
}
export declare const DROP_REASON_NAMES: readonly ["RESOURCE", "CLIENT", "SERVER", "CLIENT_REPLACED", "CLIENT_CONNECTION_TIMED_OUT", "CLIENT_CONNECTION_TIMED_OUT_WITH_PENDING_COMMANDS", "SERVER_SHUTDOWN", "STATE_BAG_RATE_LIMIT", "NET_EVENT_RATE_LIMIT", "LATENT_NET_EVENT_RATE_LIMIT", "COMMAND_RATE_LIMIT", "ONE_SYNC_TOO_MANY_MISSED_FRAMES", "NET_GAME_EVENT_RATE_LIMIT"];
/** Why a player dropped (`ClientDropReason`). */
export type DropReasonName = (typeof DROP_REASON_NAMES)[number];
export interface CfxEventPlayerDropped {
    /** Still wraps the server id, but the player no longer exists. */
    player: Player;
    reason: string;
    /** ClientDropReason, 0 when the server did not send one. */
    code: number;
    codeName?: DropReasonName | undefined;
    /** The resource that dropped the player, undefined for FiveM itself. */
    resource?: string | undefined;
    /** As sent, `__cfx_internal:...` for FiveM itself. */
    rawResource?: string | undefined;
}
export interface CfxEventPedHealthChanged {
    ped: Ped;
    oldHealth: number;
    health: number;
    oldArmour: number;
    armour: number;
    attacker?: Entity | undefined;
    /** Weapon hash, 0 when unknown. */
    weapon: number;
}
export interface EventsCfx {
    /** ClientDropReason values: `DropReason.CLIENT === 2`. */
    readonly DropReason: Readonly<Record<DropReasonName, number>>;
    /** An error in the handler after `deferrals.defer()` refuses the connection instead of leaving the player loading. */
    onPlayerConnecting(fn: (connection: PlayerConnection) => void): Disposer;
    /** The player got its final server id (`oldId` is the temporary one). */
    onPlayerJoining(fn: (player: Player, oldId: number) => void): Disposer;
    onPlayerDropped(fn: (e: CfxEventPlayerDropped) => void): Disposer;
    onPlayerNameChanged(fn: (player: Player, oldName: string, newName: string, resource?: string) => void): Disposer;
    /** OneSync: `player` is now in the scope of `viewer`. */
    onPlayerEnteredScope(fn: (player: Player, viewer: Player) => void): Disposer;
    onPlayerLeftScope(fn: (player: Player, viewer: Player) => void): Disposer;
    onPlayerBucketChange(fn: (player: Player, bucket: number, oldBucket: number) => void): Disposer;
    onEntityBucketChange(fn: (entity: Entity, bucket: number, oldBucket: number) => void): Disposer;
    /** A client created a networked entity. `cancel()` deletes it at once (not for player peds): call it before the handler yields. */
    onEntityCreating(fn: (entity: Entity, cancel: () => void) => void): Disposer;
    onEntityCreated(fn: (entity: Entity) => void): Disposer;
    /** A server script created an entity (it may have no owner yet). */
    onServerEntityCreated(fn: (entity: Entity) => void): Disposer;
    onEntityRemoved(fn: (entity: Entity) => void): Disposer;
    /** Recent server builds: the health or armour of a ped changed. */
    onPedHealthChanged(fn: (e: CfxEventPedHealthChanged) => void): Disposer;
    /** Recent server builds: the health of a ped dropped to 0. */
    onPedDeath(fn: (ped: Ped, attacker: Entity | undefined, weapon: number) => void): Disposer;
    onResourceStarting(fn: (resource: ResourceRef, cancel: () => void) => void, resource?: string | ResourceRef): Disposer;
    onResourceStart(fn: (resource: ResourceRef) => void, resource?: string | ResourceRef): Disposer;
    onResourceStop(fn: (resource: ResourceRef) => void, resource?: string | ResourceRef): Disposer;
    /** When the current resource stops. */
    onStop(fn: () => void): Disposer;
    /** After the `refresh` command. */
    onResourceListRefresh(fn: () => void): Disposer;
}
/** A game event a client sent (OneSync). */
export interface GameEvent {
    sender?: Player | undefined;
    /** Raw payload, with the fields fx does not decode. */
    data: Record<string, unknown>;
    /** Keeps it from reaching the other clients: call it before the handler yields. */
    cancel(): void;
}
export interface GameEventRaw extends GameEvent {
    name: string;
}
export interface GameEventSyncedScene extends GameEvent {
    action: "request" | "start" | "update" | "stop";
    sceneId: number;
    /** Start and update. */
    rate?: number | undefined;
    /** Start. */
    position?: Vector3 | undefined;
    /** Start. */
    attachedTo?: Entity | undefined;
    /** Start. */
    looped?: boolean | undefined;
}
export interface GameEventWeaponDamage extends GameEvent {
    /** The entity the damage comes from (`parentGlobalId`), usually the sender's ped. */
    attacker?: Entity | undefined;
    victim?: Entity | undefined;
    /** Every entity hit. */
    victims: Entity[];
    weapon: number;
    /** 0..3. */
    damageType: number;
    /** Damage that overrides the weapon's, undefined when the weapon's default applies. */
    damage?: number | undefined;
    damageFlags: number;
    silenced: boolean;
    /** Only reported for a damage type 3. */
    willKill: boolean;
    /** Body part hit (damage type 2 or 3). */
    component?: number | undefined;
    tyreIndex?: number | undefined;
    suspensionIndex?: number | undefined;
    localPosition?: Vector3 | undefined;
    impactDirection?: Vector3 | undefined;
}
export interface GameEventExplosion extends GameEvent {
    /** Entity responsible (a ped), not a player id. */
    owner?: Entity | undefined;
    explosionType: number;
    position: Vector3;
    damageScale: number;
    cameraShake: number;
    audible: boolean;
    invisible: boolean;
}
export interface GameEventFireInfo {
    entity?: Entity | undefined;
    position: Vector3;
    maxChildren: number;
    weapon: number;
    fireId: number;
}
export interface GameEventFire extends GameEvent {
    fires: GameEventFireInfo[];
}
export interface GameEventStartProjectile extends GameEvent {
    owner?: Entity | undefined;
    target?: Entity | undefined;
    weapon: number;
    /** Projectile hash. */
    ammo: number;
    position: Vector3;
    direction: Vector3;
}
export interface GameEventPtFx extends GameEvent {
    effect: number;
    asset: number;
    entity?: Entity | undefined;
    position: Vector3;
    offset: Vector3;
    /** Degrees. */
    rotation: Vector3;
    scale: number;
}
export interface GameEventGiveWeapon extends GameEvent {
    ped?: Ped | undefined;
    weapon: number;
    ammo: number;
    asPickup: boolean;
}
export interface GameEventRemoveWeapon extends GameEvent {
    ped?: Ped | undefined;
    weapon: number;
}
export interface GameEventRemoveAllWeapons extends GameEvent {
    ped?: Ped | undefined;
}
export interface GameEventClearPedTasks extends GameEvent {
    ped?: Ped | undefined;
    immediately: boolean;
}
export interface GameEventVehicleComponentControl extends GameEvent {
    vehicle?: Vehicle | undefined;
    ped?: Ped | undefined;
    component: number;
    request: boolean;
    isSeat: boolean;
    pedInSeat?: Ped | undefined;
}
export interface GameEventRespawnPlayerPed extends GameEvent {
    position: Vector3;
}
export interface GameEventGivePedScriptedTask extends GameEvent {
    ped?: Ped | undefined;
    taskId: number;
}
/** GTA's game events the clients send through the server (OneSync), decoded. `e.cancel()` blocks one. */
export interface EventsGame {
    /** A routed game event by name, raw. */
    on(name: string, fn: (e: GameEventRaw) => void): Disposer;
    /** Every routed game event, raw. */
    onAny(fn: (e: GameEventRaw) => void): Disposer;
    /** The synced scene events (`request...`, `start...`, `update...`, `stop...`). */
    onSyncedScene(fn: (e: GameEventSyncedScene) => void): Disposer;
    onWeaponDamage(fn: (e: GameEventWeaponDamage) => void): Disposer;
    onExplosion(fn: (e: GameEventExplosion) => void): Disposer;
    onFire(fn: (e: GameEventFire) => void): Disposer;
    onStartProjectile(fn: (e: GameEventStartProjectile) => void): Disposer;
    onPtFx(fn: (e: GameEventPtFx) => void): Disposer;
    onGiveWeapon(fn: (e: GameEventGiveWeapon) => void): Disposer;
    onRemoveWeapon(fn: (e: GameEventRemoveWeapon) => void): Disposer;
    onRemoveAllWeapons(fn: (e: GameEventRemoveAllWeapons) => void): Disposer;
    onClearPedTasks(fn: (e: GameEventClearPedTasks) => void): Disposer;
    onVehicleComponentControl(fn: (e: GameEventVehicleComponentControl) => void): Disposer;
    onRespawnPlayerPed(fn: (e: GameEventRespawnPlayerPed) => void): Disposer;
    onGivePedScriptedTask(fn: (e: GameEventGivePedScriptedTask) => void): Disposer;
}
export interface TxEventAnnouncement {
    author: string;
    message: string;
}
export interface TxEventServerShuttingDown {
    delay: number;
    author: string;
    message: string;
}
export interface TxEventScheduledRestart {
    secondsRemaining: number;
    translatedMessage: string;
}
export interface TxEventScheduledRestartSkipped {
    secondsRemaining: number;
    /** A one-off schedule, not one from the settings. */
    temporary: boolean;
    author?: string | undefined;
}
export interface TxEventPlayerBanned {
    author: string;
    reason: string;
    actionId: string;
    /** Unix time in seconds, undefined when permanent. */
    expiration?: number | undefined;
    permanent: boolean;
    /** "2 days", "permanent"... */
    durationInput: string;
    durationTranslated?: string | undefined;
    /** The banned player when connected. */
    player?: Player | undefined;
    targetNetId?: number | undefined;
    /** Identifiers (`license:...`). */
    targetIds: string[];
    targetHwids: string[];
    targetName: string;
    kickMessage: string;
}
export interface TxEventPlayerWarned {
    author: string;
    reason: string;
    actionId: string;
    player?: Player | undefined;
    targetNetId?: number | undefined;
    targetIds: string[];
    targetName: string;
}
export interface TxEventPlayerKicked {
    /** Server id, -1 for everyone. */
    target: number;
    everyone: boolean;
    player?: Player | undefined;
    author: string;
    reason: string;
    dropMessage: string;
}
export interface TxEventPlayerDirectMessage {
    target: number;
    player?: Player | undefined;
    author: string;
    message: string;
}
export interface TxEventPlayerHealed {
    /** Server id, -1 for everyone. */
    target: number;
    everyone: boolean;
    player?: Player | undefined;
    author: string;
}
export interface TxEventActionRevoked {
    actionId: string;
    actionType: "ban" | "warn";
    actionReason: string;
    actionAuthor: string;
    /** Undefined for a ban on identifiers only. */
    playerName?: string | undefined;
    playerIds: string[];
    playerHwids: string[];
    revokedBy: string;
}
export interface TxEventWhitelistPlayer {
    action: "added" | "removed";
    /** License hash, without `license:`. */
    license: string;
    playerName: string;
    adminName: string;
}
export interface TxEventWhitelistPreApproval {
    action: "added" | "removed";
    /** `discord:123`... */
    identifier: string;
    playerName?: string | undefined;
    adminName: string;
}
export interface TxEventWhitelistRequest {
    action: string;
    playerName?: string | undefined;
    requestId?: string | undefined;
    license?: string | undefined;
    adminName?: string | undefined;
}
export interface TxEventAdminAuth {
    /** -1: every admin lost its rights (they authenticate again). */
    netId: number;
    everyone: boolean;
    player?: Player | undefined;
    isAdmin: boolean;
    username?: string | undefined;
}
export interface TxEventConsoleCommand {
    author: string;
    channel: string;
    command: string;
}
/** txAdmin's events (raised before txAdmin's own handling: a banned player is still connected). */
export interface EventsTxAdmin {
    /** The server runs under txAdmin. */
    readonly enabled: boolean;
    readonly version: string | undefined;
    onAnnouncement(fn: (e: TxEventAnnouncement) => void): Disposer;
    onServerShuttingDown(fn: (e: TxEventServerShuttingDown) => void): Disposer;
    onScheduledRestart(fn: (e: TxEventScheduledRestart) => void): Disposer;
    onScheduledRestartSkipped(fn: (e: TxEventScheduledRestartSkipped) => void): Disposer;
    onPlayerBanned(fn: (e: TxEventPlayerBanned) => void): Disposer;
    onPlayerWarned(fn: (e: TxEventPlayerWarned) => void): Disposer;
    onPlayerKicked(fn: (e: TxEventPlayerKicked) => void): Disposer;
    onPlayerDirectMessage(fn: (e: TxEventPlayerDirectMessage) => void): Disposer;
    onPlayerHealed(fn: (e: TxEventPlayerHealed) => void): Disposer;
    onActionRevoked(fn: (e: TxEventActionRevoked) => void): Disposer;
    onWhitelistPlayer(fn: (e: TxEventWhitelistPlayer) => void): Disposer;
    onWhitelistPreApproval(fn: (e: TxEventWhitelistPreApproval) => void): Disposer;
    onWhitelistRequest(fn: (e: TxEventWhitelistRequest) => void): Disposer;
    onAdminAuth(fn: (e: TxEventAdminAuth) => void): Disposer;
    onAdminsUpdated(fn: (players: Player[], netIds: number[]) => void): Disposer;
    onConfigChanged(fn: () => void): Disposer;
    onConsoleCommand(fn: (e: TxEventConsoleCommand) => void): Disposer;
}
export declare class Events {
    private constructor();
    /** FiveM's own server events. */
    static readonly Cfx: EventsCfx;
    /** The GTA V game events the clients send through the server. */
    static readonly Game: EventsGame;
    /** txAdmin's events. */
    static readonly TxAdmin: EventsTxAdmin;
}
