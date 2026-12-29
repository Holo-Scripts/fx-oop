import { type Disposer } from "../../shared/events-kit.js";
import { Vector3 } from "../../shared/vector3.js";
import { Entity, Ped, Vehicle } from "./Entity.js";
import { Player } from "./Player.js";
import { ResourceRef } from "./Resource.js";
export type { Disposer };
export interface EventsCfx {
    /** A resource is about to start; `cancel()` keeps it from starting: call it before the handler yields. */
    onResourceStarting(fn: (resource: ResourceRef, cancel: () => void) => void, resource?: string | ResourceRef): Disposer;
    /** `onClientResourceStart`. */
    onResourceStart(fn: (resource: ResourceRef) => void, resource?: string | ResourceRef): Disposer;
    /** `onClientResourceStop`. */
    onResourceStop(fn: (resource: ResourceRef) => void, resource?: string | ResourceRef): Disposer;
    /** When the current resource stops (also on `restart`). */
    onStop(fn: () => void): Disposer;
    /** Connected to the voice server (`reconnecting` after a lost connection). */
    onMumbleConnected(fn: (address: string, reconnecting: boolean) => void): Disposer;
    /** The voice connection is lost and will not be retried. */
    onMumbleDisconnected(fn: (address: string) => void): Disposer;
    /** Sent by the server: a player joined or entered this client's scope (OneSync). */
    onPlayerJoining(fn: (player: Player, name: string, slot: number) => void): Disposer;
    /** Sent by the server: a player left or left this client's scope (OneSync). */
    onPlayerDropped(fn: (player: Player, name: string, slot: number) => void): Disposer;
    /** Sent by the server (`SetPlayerName`); `resource` is undefined when no resource changed it. */
    onPlayerNameChanged(fn: (player: Player, oldName: string, newName: string, resource?: string) => void): Disposer;
}
/** Every argument of a game event is the low 32 bits of a script slot; floats, hashes, entities and players are decoded. */
export interface GameEvent {
    /** Raw arguments. */
    args: number[];
}
export interface GameEventEntityDamage extends GameEvent {
    victim: Entity;
    /** Undefined for a fall, a fire, drowning... */
    attacker?: Entity | undefined;
    damage: number;
    /** 0 on builds before 2060. */
    enduranceDamage: number;
    /** False on builds before 2189. */
    incapacitated: boolean;
    fatal: boolean;
    weapon: number;
    victimSpeed: number;
    attackerSpeed: number;
    collision: boolean;
    headshot: boolean;
    melee: boolean;
    material: number;
}
export interface GameEventPlayerEnteredVehicle extends GameEvent {
    player: Player;
    vehicle: Vehicle;
}
export interface GameEventVehicleUndrivable extends GameEvent {
    vehicle: Vehicle;
    attacker?: Entity | undefined;
    weapon: number;
}
export interface GameEventPickupCollected extends GameEvent {
    pickup: number;
    player?: Player | undefined;
    pickupType: number;
    amount: number;
    model: number;
    collected: number;
}
export interface GameEventAmbientPickupCollected extends GameEvent {
    pickupType: number;
    amount: number;
    player?: Player | undefined;
    model: number;
    playerGift: boolean;
    droppedByPed: boolean;
    collected: number;
    pickupIndex: number;
}
export interface GameEventPortablePickup extends GameEvent {
    pickup?: Entity | undefined;
    networkId: number;
    player?: Player | undefined;
    model: number;
}
export interface GameEventPickupRespawned extends GameEvent {
    pickupIndex: number;
    pickupType: number;
    model: number;
}
export interface GameEventPedLeftBehind extends GameEvent {
    ped?: Ped | undefined;
    /** 0 default, 1 the player left the session. */
    reason: number;
}
export interface GameEventPlayerArrest extends GameEvent {
    arrester?: Ped | undefined;
    arrestee?: Ped | undefined;
    result: number;
}
export interface GameEventTimedExplosion extends GameEvent {
    vehicle?: Vehicle | undefined;
    culprit?: Ped | undefined;
}
export interface GameEventFiredDummyProjectile extends GameEvent {
    ped?: Ped | undefined;
    projectile?: Entity | undefined;
    weapon: number;
}
export interface GameEventFiredVehicleProjectile extends GameEvent {
    vehicle?: Vehicle | undefined;
    ped?: Ped | undefined;
    projectile?: Entity | undefined;
    weapon: number;
}
export interface GameEventStuntPerformed extends GameEvent {
    stuntType: number;
    value: number;
}
export interface GameEventConnectionTimeout extends GameEvent {
    player?: Player | undefined;
}
export interface GameEventCheatTriggered extends GameEvent {
    /** 0 invincible, 1 weapons, 2 health, 3 vehicle, 4 warp. */
    cheatType: number;
}
export interface GameEventSpecialAbility extends GameEvent {
    player?: Player | undefined;
    ability: number;
    state: "activated" | "deactivated" | "failed";
}
/** A network game event, raw. */
export interface GameEventRaw {
    name: string;
    /** Low 32 bits of each argument: floats as their bits, hashes signed. */
    args: number[];
}
/** A game AI event fired under its own name (`CEventShockingCarCrash`, `CEventGunShot`...). */
export interface GameEventAi {
    name: string;
    entities: Entity[];
    entity?: Entity | undefined;
    /** Position of the `CEventShocking*` events. */
    position?: Vector3 | undefined;
    data: unknown[];
}
export interface GameEventPopulationPedCreating {
    position: Vector3;
    model: number;
    /** Creates another model. */
    setModel(model: string | number): void;
    /** Creates it elsewhere. */
    setPosition(position: Vector3): void;
    /** The ped is not created: call it before the handler yields. */
    cancel(): void;
}
export interface EventsGame {
    /** A network game event by name, raw. */
    on(name: string, fn: (e: GameEventRaw) => void): Disposer;
    /** Every network game event, raw. */
    onAny(fn: (e: GameEventRaw) => void): Disposer;
    /** Decodes the raw arguments of a game event; undefined for an event it does not know. */
    decode(name: string, args: readonly number[]): GameEvent | undefined;
    onEntityDamage(fn: (e: GameEventEntityDamage) => void): Disposer;
    /** `CEventNetworkEntityDamage` when the damage killed or destroyed the victim. */
    onEntityKilled(fn: (e: GameEventEntityDamage) => void): Disposer;
    onPlayerEnteredVehicle(fn: (e: GameEventPlayerEnteredVehicle) => void): Disposer;
    onVehicleUndrivable(fn: (e: GameEventVehicleUndrivable) => void): Disposer;
    onPickupCollected(fn: (e: GameEventPickupCollected) => void): Disposer;
    onAmbientPickupCollected(fn: (e: GameEventAmbientPickupCollected) => void): Disposer;
    onPortablePickupCollected(fn: (e: GameEventPortablePickup) => void): Disposer;
    onPortablePickupDropped(fn: (e: GameEventPortablePickup) => void): Disposer;
    onPickupRespawned(fn: (e: GameEventPickupRespawned) => void): Disposer;
    onPedLeftBehind(fn: (e: GameEventPedLeftBehind) => void): Disposer;
    onPlayerArrest(fn: (e: GameEventPlayerArrest) => void): Disposer;
    onTimedExplosion(fn: (e: GameEventTimedExplosion) => void): Disposer;
    onFiredDummyProjectile(fn: (e: GameEventFiredDummyProjectile) => void): Disposer;
    onFiredVehicleProjectile(fn: (e: GameEventFiredVehicleProjectile) => void): Disposer;
    onStuntPerformed(fn: (e: GameEventStuntPerformed) => void): Disposer;
    onConnectionTimeout(fn: (e: GameEventConnectionTimeout) => void): Disposer;
    /** The game's own cheat detection. */
    onCheatTriggered(fn: (e: GameEventCheatTriggered) => void): Disposer;
    /** A special ability activated, deactivated or that failed to activate (game build 3258+). */
    onSpecialAbility(fn: (e: GameEventSpecialAbility) => void): Disposer;
    /** A game AI event under its own name (recent builds), e.g. `"CEventShockingCarCrash"`. */
    onAiEvent(name: string, fn: (e: GameEventAi) => void): Disposer;
    /** Change or cancel the ambient peds the game creates. */
    onPopulationPedCreating(fn: (e: GameEventPopulationPedCreating) => void): Disposer;
    /** A map data file (ymap) was loaded. */
    onMapDataLoaded(fn: (hash: number) => void): Disposer;
    onMapDataUnloaded(fn: (hash: number) => void): Disposer;
}
export declare class Events {
    private constructor();
    /** FiveM's own client events. */
    static readonly Cfx: EventsCfx;
    /** GTA's game events, decoded. */
    static readonly Game: EventsGame;
}
