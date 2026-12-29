import type { AnchorPoints } from "../../shared/enums/AnchorPoints.js";
import type { ApplyForceTypes } from "../../shared/enums/ApplyForceTypes.js";
import type { DrivingMode } from "../../shared/enums/DrivingMode.js";
import type { EntityOrphanMode } from "../../shared/enums/EntityOrphanMode.js";
import type { HornTypes } from "../../shared/enums/HornTypes.js";
import type { NMFallType } from "../../shared/enums/NMFallType.js";
import type { NetObjEntityType } from "../../shared/enums/NetObjEntityType.js";
import type { PedConfigFlags } from "../../shared/enums/PedConfigFlags.js";
import type { PedVarComp } from "../../shared/enums/PedVarComp.js";
import type { RotationOrder } from "../../shared/enums/RotationOrder.js";
import type { ScriptedAnimFlags } from "../../shared/enums/ScriptedAnimFlags.js";
import type { SeatPosition } from "../../shared/enums/SeatPosition.js";
import type { VehicleLockState } from "../../shared/enums/VehicleLockState.js";
import type { VehiclePlateIndicies } from "../../shared/enums/VehiclePlateIndicies.js";
import type { VehicleWheelType } from "../../shared/enums/VehicleWheelType.js";
import type { VehicleWheels } from "../../shared/enums/VehicleWheels.js";
import type { WindowId } from "../../shared/enums/WindowId.js";
import type { WindowTints } from "../../shared/enums/WindowTints.js";
import type { neonIndex } from "../../shared/enums/neonIndex.js";
import { Handle } from "../../shared/handle.js";
import { type ModelLike } from "../../shared/model.js";
import { type StateBag } from "../../shared/states.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { type CreateOptions, type Position } from "../entity-kit.js";
import { Blip } from "./Blip.js";
import { Model } from "./Model.js";
export declare class Entity extends Handle {
    static of(h: number): Entity | undefined;
    static is(v: unknown): v is Entity;
    toString(): string;
    /**
     * Create a blip that by default is red (enemy), you can use [SET_BLIP_AS_FRIENDLY](#\_0xC6F43D0E) to make it blue (friend).\
     * Can be used for objects, vehicles and peds.
     * Example of enemy:
     * ![enemy](https://i.imgur.com/LIizV6S.png)
     * Example of friend:
     * ![friend](https://i.imgur.com/XrCuvZP.png)
     *
     * **This is the server-side RPC native equivalent of the client native [ADD_BLIP_FOR_ENTITY](?\_0x5CDE92C702A8FCE7).**
     *
     * `ADD_BLIP_FOR_ENTITY` (0x30822554)
     */
    addBlip(): Blip | undefined;
    /**
     * ```cpp
     * enum eApplyForceTypes {
     * APPLY_TYPE_FORCE = 0,
     * APPLY_TYPE_IMPULSE = 1,
     * APPLY_TYPE_EXTERNAL_FORCE = 2,
     * APPLY_TYPE_EXTERNAL_IMPULSE = 3,
     * APPLY_TYPE_TORQUE = 4,
     * APPLY_TYPE_ANGULAR_IMPULSE = 5
     * }
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [APPLY_FORCE_TO_ENTITY](?\_0xC5F68BE9613E2D18).**
     * @param forceType The force type
     * @param coords The component of the force to apply
     * @param off Offset from center of entity ()
     * @param nComponent Component of the entity to apply the force too. Only matters for breakable or articulated (ragdoll) physics. 0 means the root or parent component
     * @param bLocalForce Specifies whether the force vector passed in is in local or world coordinates. `true` means the force will get automatically transformed into world space before being applied
     * @param bLocalOffset Specifies whether the offset passed in is in local or world coordinates
     * @param bScaleByMass Specifies whether to scale the force by mass
     * @param bPlayAudio Specifies whether to play audio events related to the force being applied. The audio will depend on the entity type. Currently vehicles are the only entity types supported, and will play a suspension squeal depending on the magnitude of the force
     * @param bScaleByTimeWarp Specifies whether to scale the force by time warp. Default is `true`
     *
     * `APPLY_FORCE_TO_ENTITY` (0xC1C0855A)
     */
    applyForce(forceType: ApplyForceTypes | (number & {}), coords: Vec3Like, off: Vec3Like, nComponent: number, bLocalForce: boolean, bLocalOffset: boolean, bScaleByMass: boolean, bPlayAudio: boolean, bScaleByTimeWarp: boolean): this;
    /**
     * Gets the entity that this entity is attached to.
     *
     * `GET_ENTITY_ATTACHED_TO` (0xFE1589F9)
     */
    get attachedTo(): Entity | undefined;
    /**
     * `GET_ENTITY_COLLISION_DISABLED` (0xE8C0C629)
     */
    get collisionDisabled(): boolean;
    /**
     * Deletes the specified entity.
     *
     * **NOTE**: For trains this will only work if called on the train engine, it will not work on its carriages.
     *
     * `DELETE_ENTITY` (0xFAA3D236)
     */
    delete(): void;
    /**
     * Deletes the specified `entity` and any carriage its attached to, or that is attached to it.
     *
     * `DELETE_TRAIN` (0x523BA3DA)
     */
    deleteTrain(): this;
    /**
     * Internal function for ensuring an entity has a state bag.
     *
     * `ENSURE_ENTITY_STATE_BAG` (0x3BB78F05)
     */
    ensureStateBag(): this;
    /**
     * Returns the first owner ID of the specified entity.
     *
     * `NETWORK_GET_FIRST_ENTITY_OWNER` (0x1E546224)
     */
    get firstOwner(): number;
    /**
     * Freezes or unfreezes an entity preventing its coordinates to change by the player if set to `true`. You can still change the entity position using [`SET_ENTITY_COORDS`](#\_0x06843DA7060A026B).
     *
     * **This is the server-side RPC native equivalent of the client native [FREEZE_ENTITY_POSITION](?\_0x428CA6DBD1094446).**
     * @param toggle Freeze or unfreeze entity.
     *
     * `FREEZE_ENTITY_POSITION` (0x65C16D57)
     */
    freeze(toggle: boolean): this;
    /**
     * `NETWORK_GET_ENTITY_FROM_NETWORK_ID` (0x5B912C3F)
     */
    static getFromNetworkId(netId: number): Entity | undefined;
    /**
     * Returns the entity handle for the specified state bag name. For use with [ADD_STATE_BAG_CHANGE_HANDLER](#\_0x5BA35AAF).
     * @param bagName An internal state bag ID from the argument to a state bag change handler.
     *
     * `GET_ENTITY_FROM_STATE_BAG_NAME` (0x4BDF1867)
     */
    static getFromStateBagName(bagName: string): Entity | undefined;
    /**
     * `GET_ENTITY_HEADING` (0x972CC383)
     */
    get heading(): number;
    /**
     * Set the heading of an entity in degrees also known as "Yaw".
     *
     * **This is the server-side RPC native equivalent of the client native [SET_ENTITY_HEADING](?\_0x8E2530AA8ADA980E).**
     * @param heading The heading in degrees.
     *
     * `SET_ENTITY_HEADING` (0xE0FF064D)
     */
    set heading(heading: number);
    /**
     * Only works for vehicle and peds
     *
     * `GET_ENTITY_HEALTH` (0x8E3222B7)
     */
    get health(): number;
    /**
     * A getter for [FREEZE_ENTITY_POSITION](#\_0x428CA6DBD1094446).
     *
     * `IS_ENTITY_POSITION_FROZEN` (0xEDBE6ADD)
     */
    get isPositionFrozen(): boolean;
    /**
     * This native checks if the given entity is visible.
     *
     * `IS_ENTITY_VISIBLE` (0x120B4ED5)
     */
    get isVisible(): boolean;
    /**
     * Currently it only works with peds.
     *
     * `GET_ENTITY_MAX_HEALTH` (0xC7AE6AA1)
     */
    get maxHealth(): number;
    /**
     * `GET_ENTITY_MODEL` (0xDAFCB3EC)
     */
    get model(): Model;
    /**
     * Gets the specific entity type (as an integer), which can be one of the following defined down below:
     *
     * #### FiveM:
     *
     * ```cpp
     * enum eNetObjEntityType
     * {
     *     Automobile = 0,
     *     Bike = 1,
     *     Boat = 2,
     *     Door = 3,
     *     Heli = 4,
     *     Object = 5,
     *     Ped = 6,
     *     Pickup = 7,
     *     PickupPlacement = 8,
     *     Plane = 9,
     *     Submarine = 10,
     *     Player = 11,
     *     Trailer = 12,
     *     Train = 13
     * };
     * ```
     *
     * #### RedM:
     *
     * ```cpp
     * enum eNetObjEntityType
     * {
     *     Animal = 0,
     *     Automobile = 1,
     *     Bike = 2,
     *     Boat = 3,
     *     Door = 4,
     *     Heli = 5,
     *     Object = 6,
     *     Ped = 7,
     *     Pickup = 8,
     *     PickupPlacement = 9,
     *     Plane = 10,
     * [...]
     *
     * `GET_NET_TYPE_FROM_ENTITY` (0x23B2A641)
     */
    get netType(): NetObjEntityType | (number & {});
    /**
     * `NETWORK_GET_NETWORK_ID_FROM_ENTITY` (0x9E35DAB6)
     */
    get networkId(): number;
    /**
     * `GET_ENTITY_ORPHAN_MODE` (0xD16EA02F)
     */
    get orphanMode(): number;
    /**
     * ```cpp
     * enum EntityOrphanMode {
     *     // Default, this will delete the entity when it isn't relevant to any players
     *     // NOTE: this *doesn't* mean when they're no longer in scope
     *     DeleteWhenNotRelevant = 0,
     *     // The entity will be deleted whenever its original owner disconnects
     *     // NOTE: if this is set when the entities original owner has already left it will be
     *     // marked for deletion (similar to just calling DELETE_ENTITY)
     *     DeleteOnOwnerDisconnect = 1,
     *     // The entity will never be deleted by the server when it does relevancy checks
     *     // you should only use this on entities that need to be relatively persistent
     *     KeepEntity = 2
     * }
     * ```
     *
     * Sets what the server will do when the entity no longer has its original owner. By default the server will cleanup entities that it considers "no longer relevant".
     *
     * When used on trains, this native will recursively call onto all attached carriages.
     *
     * **NOTE**: When used with `KeepEntity` (2) this native only guarantees that the ***server*** will not delete the entity, client requests to delete the entity will still work perfectly fine.
     * @param orphanMode The mode that the server should use for determining if an entity should be removed.
     *
     * `SET_ENTITY_ORPHAN_MODE` (0x489E9162)
     */
    set orphanMode(orphanMode: EntityOrphanMode | (number & {}));
    /**
     * Returns the owner ID of the specified entity.
     *
     * `NETWORK_GET_ENTITY_OWNER` (0x526FEE31)
     */
    get owner(): number;
    /**
     * This native gets an entity's population type.
     *
     * `GET_ENTITY_POPULATION_TYPE` (0xFC30DDFF)
     */
    get populationType(): number;
    /**
     * Entity position. Assigning calls SET_ENTITY_COORDS without flags; use setCoords for the flags.
     *
     * Gets the current coordinates for a specified entity. This native is used server side when using OneSync.
     *
     * See [GET_ENTITY_COORDS](#\_0x3FEF770D40960D5A) for client side.
     *
     * `GET_ENTITY_COORDS` (0x1647F1CB)
     */
    get position(): Vector3;
    /**
     * Sets the coordinates (world position) for a specified entity, offset by the radius of the entity on the Z axis.
     *
     * **This is the server-side RPC native equivalent of the client native [SET_ENTITY_COORDS](?\_0x06843DA7060A026B).**
     * @param pos The X coordinate. / The Y coordinate. / The Z coordinate, ground level.
     *
     * `SET_ENTITY_COORDS` (0xDF70B41B)
     */
    set position(pos: Vec3Like);
    /**
     * `GET_ENTITY_REMOTE_SYNCED_SCENES_ALLOWED` (0x91B38FB6)
     */
    get remoteSyncedScenesAllowed(): boolean;
    /**
     * Enables or disables the owner check for the specified entity in network-synchronized scenes. When set to `false`, the entity cannot participate in synced scenes initiated by clients that do not own the entity.
     *
     * By default, this is `false` for all entities, meaning only the entity's owner can include it in networked synchronized scenes.
     * @param allow Whether to allow remote synced scenes for the entity.
     *
     * `SET_ENTITY_REMOTE_SYNCED_SCENES_ALLOWED` (0xD3FC9D88)
     */
    set remoteSyncedScenesAllowed(allow: boolean);
    /**
     * `GET_ENTITY_ROTATION` (0x8FF45B04)
     */
    get rotation(): Vector3;
    /**
     * `GET_ENTITY_ROTATION_VELOCITY` (0x9BF8A73F)
     */
    get rotationVelocity(): Vector3;
    /**
     * Gets the routing bucket for the specified entity.
     *
     * Routing buckets are also known as 'dimensions' or 'virtual worlds' in past echoes, however they are population-aware.
     *
     * `GET_ENTITY_ROUTING_BUCKET` (0xED4B0486)
     */
    get routingBucket(): number;
    /**
     * Sets the routing bucket for the specified entity.
     *
     * Routing buckets are also known as 'dimensions' or 'virtual worlds' in past echoes, however they are population-aware.
     * @param bucket The bucket ID.
     *
     * `SET_ENTITY_ROUTING_BUCKET` (0x635E5289)
     */
    set routingBucket(bucket: number);
    /**
     * `GET_ENTITY_SCRIPT` (0xB7F70784)
     */
    get script(): string;
    /**
     * Sets the coordinates (world position) for a specified entity, offset by the radius of the entity on the Z axis.
     *
     * **This is the server-side RPC native equivalent of the client native [SET_ENTITY_COORDS](?\_0x06843DA7060A026B).**
     * @param pos The X coordinate. / The Y coordinate. / The Z coordinate, ground level.
     * @param alive Unused by the game, potentially used by debug builds of GTA in order to assert whether or not an entity was alive.
     * @param deadFlag Whether to disable physics for dead peds, too, and not just living peds.
     * @param ragdollFlag A special flag used for ragdolling peds.
     * @param clearArea Whether to clear any entities in the target area.
     *
     * `SET_ENTITY_COORDS` (0xDF70B41B)
     */
    setCoords(pos: Vec3Like, alive: boolean, deadFlag: boolean, ragdollFlag: boolean, clearArea: boolean): this;
    /**
     * It overrides the default distance culling radius of an entity. Set to `0.0` to reset.
     * If you want to interact with an entity outside of your players' scopes set the radius to a huge number.
     *
     * **WARNING**: Culling natives are deprecated and have known, [unfixable issues](https://forum.cfx.re/t/issue-with-culling-radius-and-server-side-entities/4900677/4)
     * @param radius The new distance culling radius.
     *
     * `SET_ENTITY_DISTANCE_CULLING_RADIUS` (0xD3A183A3)
     */
    setDistanceCullingRadius(radius: number): this;
    /**
     * It allows to flag an entity to ignore the request control filter policy.
     * @param ignore Define if the entity ignores the request control filter policy.
     *
     * `SET_ENTITY_IGNORE_REQUEST_CONTROL_FILTER` (0x9F7F8D36)
     */
    setIgnoreRequestControlFilter(ignore: boolean): this;
    /**
     * Sets the rotation of a specified entity in the game world.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_ENTITY_ROTATION](?\_0x8524A8B0171D5E07).**
     * @param pitch The pitch (X-axis) rotation in degrees.
     * @param roll The roll (Y-axis) rotation in degrees.
     * @param yaw The yaw (Z-axis) rotation in degrees.
     * @param rotationOrder Specifies the order in which yaw, pitch, and roll are applied, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9) for the available rotation orders.
     * @param bDeadCheck Usually set to `true`. Determines whether to check if the entity is dead before applying the rotation.
     *
     * `SET_ENTITY_ROTATION` (0xA345EFE)
     */
    setRotation(pitch: number, roll: number, yaw: number, rotationOrder: RotationOrder | (number & {}), bDeadCheck: boolean): this;
    /**
     * Gets the current speed of the entity in meters per second.
     *
     * ```
     * To convert to MPH: speed * 2.236936
     * To convert to KPH: speed * 3.6
     * ```
     *
     * `GET_ENTITY_SPEED` (0x9E1E4798)
     */
    get speed(): number;
    /**
     * ```
     * The entity will move towards the target until time is over (duration) or get in target's range (distance). p5 and p6 are unknown, but you could leave p5 = 1073741824 or 100 or even 0 (didn't see any difference but on the decompiled scripts, they use 1073741824 mostly) and p6 = 0
     * Note: I've only tested it on entity -> ped and target -> vehicle. It could work differently on other entities, didn't try it yet.
     * Example: TASK::TASK_GO_TO_ENTITY(pedHandle, vehicleHandle, 5000, 4.0, 100, 1073741824, 0)
     * Ped will run towards the vehicle for 5 seconds and stop when time is over or when he gets 4 meters(?) around the vehicle (with duration = -1, the task duration will be ignored).
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_GO_TO_ENTITY](?\_0x6A071245EB0D1882).**
     *
     * `TASK_GO_TO_ENTITY` (0x374827C2)
     */
    taskGoToEntity(target: Entity | number, duration: number, distance: number, speed: number, p5: number, p6: number): this;
    /**
     * ```
     * //this part of the code is to determine at which entity the player is aiming, for example if you want to create a mod where you give orders to peds
     * Entity aimedentity;
     * Player player = PLAYER::PLAYER_ID();
     * PLAYER::_GET_AIMED_ENTITY(player, &aimedentity);
     * //bg is an array of peds
     * TASK::TASK_SHOOT_AT_ENTITY(bg[i], aimedentity, 5000, MISC::GET_HASH_KEY("FIRING_PATTERN_FULL_AUTO"));
     * in practical usage, getting the entity the player is aiming at and then task the peds to shoot at the entity, at a button press event would be better.
     * Firing Pattern Hash Information: https://pastebin.com/Px036isB
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_SHOOT_AT_ENTITY](?\_0x08DA95E8298AE772).**
     *
     * `TASK_SHOOT_AT_ENTITY` (0xAC0631C9)
     */
    taskShootAtEntity(target: Entity | number, duration: number, firingPattern: number | string): this;
    /**
     * Gets the entity type (as an integer), which can be one of the following defined down below:
     *
     * **The following entities will return type `1`:**
     *
     * *   Ped
     * *   Player
     * *   Animal (Red Dead Redemption 2)
     * *   Horse (Red Dead Redemption 2)
     *
     * **The following entities will return type `2`:**
     *
     * *   Automobile
     * *   Bike
     * *   Boat
     * *   Heli
     * *   Plane
     * *   Submarine
     * *   Trailer
     * *   Train
     * *   DraftVeh (Red Dead Redemption 2)
     *
     * **The following entities will return type `3`:**
     *
     * *   Object
     * *   Door
     * *   Pickup
     *
     * Otherwise, a value of `0` will be returned.
     *
     * `GET_ENTITY_TYPE` (0xB1BD08D)
     */
    get type(): number;
    /**
     * `GET_ENTITY_VELOCITY` (0xC14C9B6B)
     */
    get velocity(): Vector3;
    /**
     * ```
     * Note that the third parameter(denoted as z) is "up and down" with positive numbers encouraging upwards movement.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_ENTITY_VELOCITY](?\_0x1C99BB7B6E96D16F).**
     *
     * `SET_ENTITY_VELOCITY` (0xFF5A1988)
     */
    set velocity(coords: Vec3Like);
    /** DOES_ENTITY_EXIST. Never raises, even on a deleted entity. */
    get exists(): boolean;
    /** Entity state bag (`entity:<netId>`); `states.set(key, value)` is replicated to every client. */
    get states(): StateBag;
    /** Alias of `states`. */
    get state(): StateBag;
    /** Resolves once the entity exists and, unless `waitOwner` is false, has a network owner (it stays -1 until a player is in scope). */
    readyAsync(timeoutMs?: number, waitOwner?: boolean): Promise<this>;
    /** Escape hatch: calls any native (including unnamed ones) with the handle as first argument. */
    invoke(hash: string, ...args: (string | number)[]): unknown;
}
export interface PropCreateOptions extends CreateOptions {
    /** Default false. */
    doorFlag?: boolean;
}
export declare class Prop extends Entity {
    static of(h: number): Prop | undefined;
    static is(v: unknown): v is Prop;
    toString(): string;
    /**
     * Legacy RPC creation: the nearest client creates the entity; returns a temporary handle (0 without clients). Prefer Object.createAsync.
     *
     * Creates an object (prop) with the specified model at the specified position, offset on the Z axis by the radius of the object's model.
     * This object will initially be owned by the creating script as a mission entity, and the model should be loaded already (e.g. using REQUEST_MODEL).
     *
     * **This is the server-side RPC native equivalent of the client native [CREATE_OBJECT](?\_0x509D5878EB39E842).**
     * @param modelHash The model to spawn.
     * @param coords Spawn coordinate X component. / Spawn coordinate Y component. / Spawn coordinate Z component, 'ground level'.
     * @param isNetwork Whether to create a network object for the object. If false, the object exists only locally.
     * @param netMissionEntity Whether to register the object as pinned to the script host in the R\* network model.
     * @param doorFlag False to create a door archetype (archetype flag bit 26 set) as a door. Required to be set to true to create door models in network mode.
     *
     * `CREATE_OBJECT` (0x2F7AA05C)
     */
    static createRpc(modelHash: ModelLike, coords: Vec3Like, isNetwork: boolean, netMissionEntity: boolean, doorFlag: boolean): Prop | undefined;
    /** Raw version: immediate CREATE_OBJECT_NO_OFFSET server setter (it ignores the heading, applied afterwards). */
    static createRaw(model: ModelLike, position: Position, heading?: number, options?: PropCreateOptions): Prop | undefined;
    /** Creates the object (server setter) then waits for `readyAsync()`. Never yields. */
    static createAsync(model: ModelLike, position: Position, heading?: number, options?: PropCreateOptions): Promise<Prop>;
}
export interface PedCreateOptions extends CreateOptions {
    /** Ignored by the server setter (kept for symmetry with the client). Default 4. */
    pedType?: number;
}
export declare class Ped extends Entity {
    static of(h: number): Ped | undefined;
    static is(v: unknown): v is Ped;
    toString(): string;
    /**
     * ```
     * Applies an Item from a PedDecorationCollection to a ped. These include tattoos and shirt decals.
     * collection - PedDecorationCollection filename hash
     * overlay - Item name hash
     * Example:
     * Entry inside "mpbeach_overlays.xml" -
     * <Item>
     * <uvPos x="0.500000" y="0.500000" />
     * <scale x="0.600000" y="0.500000" />
     * <rotation value="0.000000" />
     * <nameHash>FM_Hair_Fuzz</nameHash>
     * <txdHash>mp_hair_fuzz</txdHash>
     * <txtHash>mp_hair_fuzz</txtHash>
     * <zone>ZONE_HEAD</zone>
     * <type>TYPE_TATTOO</type>
     * <faction>FM</faction>
     * <garment>All</garment>
     * <gender>GENDER_DONTCARE</gender>
     * <award />
     * <awardLevel />
     * </Item>
     * Code:
     * PED::_0x5F5D1665E352A839(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("mpbeach_overlays"), MISC::GET_HASH_KEY("fm_hair_fuzz"))
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [ADD_PED_DECORATION_FROM_HASHES](?\_0x5F5D1665E352A839).**
     *
     * `ADD_PED_DECORATION_FROM_HASHES` (0x70559AC7)
     */
    addDecorationFromHashes(collection: number | string, overlay: number | string): this;
    /**
     * `GET_PED_ARMOUR` (0x2CE311A7)
     */
    get armour(): number;
    /**
     * ```
     * Sets the armor of the specified ped.
     * ped: The Ped to set the armor of.
     * amount: A value between 0 and 100 indicating the value to set the Ped's armor to.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_ARMOUR](?\_0xCEA04D83135264CC).**
     *
     * `SET_PED_ARMOUR` (0x4E3A0CC4)
     */
    set armour(amount: number);
    /**
     * `GET_PED_CAUSE_OF_DEATH` (0x63458C27)
     */
    get causeOfDeath(): number;
    /**
     * CLEAR_PED_PROP
     *
     * **This is the server-side RPC native equivalent of the client native [CLEAR_PED_PROP](?\_0x0943E5B8E078E76E).**
     * @param propId The prop id you want to clear from the ped. Refer to [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F).
     *
     * `CLEAR_PED_PROP` (0x2D23D743)
     */
    clearProp(propId: AnchorPoints | (number & {})): this;
    /**
     * CLEAR_PED_SECONDARY_TASK
     *
     * **This is the server-side RPC native equivalent of the client native [CLEAR_PED_SECONDARY_TASK](?\_0x176CECF6F920D707).**
     *
     * `CLEAR_PED_SECONDARY_TASK` (0xA635F451)
     */
    clearSecondaryTask(): this;
    /**
     * Clear a ped's tasks. Stop animations and other tasks created by scripts.
     *
     * **This is the server-side RPC native equivalent of the client native [CLEAR_PED_TASKS](?\_0xE1EF3C1216AFF2CD).**
     *
     * `CLEAR_PED_TASKS` (0xDE3316AB)
     */
    clearTasks(): this;
    /**
     * Immediately stops the pedestrian from whatever it's doing. The difference between this and [CLEAR_PED_TASKS](#\_0xE1EF3C1216AFF2CD) is that this one teleports the ped but does not change the position of the ped.
     *
     * **This is the server-side RPC native equivalent of the client native [CLEAR_PED_TASKS_IMMEDIATELY](?\_0xAAA34F8A7CB32098).**
     *
     * `CLEAR_PED_TASKS_IMMEDIATELY` (0xBC045625)
     */
    clearTasksImmediately(): this;
    /**
     * Returns the hash of weapon the Ped is currently using.
     *
     * `GET_CURRENT_PED_WEAPON` (0xB0237302)
     */
    get currentWeapon(): number;
    /**
     * `GET_PED_DESIRED_HEADING` (0xC182F76E)
     */
    get desiredHeading(): number;
    /**
     * Gets the type of a ped's specific task given an index of the CPedTaskSpecificDataNode nodes.
     * A ped will typically have a task at index 0, if a ped has multiple tasks at once they will be in the order 0, 1, 2, etc.
     * @param index A zero-based index with a maximum value of 7.
     *
     * `GET_PED_SPECIFIC_TASK_TYPE` (0x7F4563D3)
     */
    getSpecificTaskType(index: number): number;
    /**
     * GIVE_WEAPON_TO_PED
     *
     * **This is the server-side RPC native equivalent of the client native [GIVE_WEAPON_TO_PED](?\_0xBF0FD6E56C964FCB).**
     *
     * `GIVE_WEAPON_TO_PED` (0xC4D88A85)
     */
    giveWeapon(weaponHash: number | string, ammoCount: number, isHidden: boolean, bForceInHand: boolean): this;
    /**
     * GIVE_WEAPON_COMPONENT_TO_PED
     *
     * **This is the server-side RPC native equivalent of the client native [GIVE_WEAPON_COMPONENT_TO_PED](?\_0xD966D51AA5B28BB9).**
     *
     * `GIVE_WEAPON_COMPONENT_TO_PED` (0x3E1E286D)
     */
    giveWeaponComponent(weaponHash: number | string, componentHash: number | string): this;
    /**
     * This native checks if the given ped is a player.
     *
     * `IS_PED_A_PLAYER` (0x404794CA)
     */
    get isAPlayer(): boolean;
    /**
     * `IS_FLASH_LIGHT_ON` (0x76876154)
     */
    get isFlashLightOn(): boolean;
    /**
     * `IS_PED_HANDCUFFED` (0x25865633)
     */
    get isHandcuffed(): boolean;
    /**
     * `IS_PED_IN_ANY_VEHICLE` (0x3B0171EE)
     */
    get isInAnyVehicle(): boolean;
    /**
     * @param vehicle the vehicle id
     *
     * `IS_PED_IN_VEHICLE` (0x7DA6BC83)
     */
    isInVehicle(vehicle: Vehicle | number): boolean;
    /**
     * `IS_PED_RAGDOLL` (0xC833BBE1)
     */
    get isRagdoll(): boolean;
    /**
     * `IS_PED_STRAFING` (0xEFEED13C)
     */
    get isStrafing(): boolean;
    /**
     * `IS_PED_USING_ACTION_MODE` (0x5AE7EDA2)
     */
    get isUsingActionMode(): boolean;
    /**
     * Last vehicle used by the ped.
     *
     * Gets the vehicle the specified Ped is/was in depending on bool value. This native is used server side when using OneSync.
     *
     * `GET_VEHICLE_PED_IS_IN` (0xAFE92319)
     */
    get lastVehicle(): Vehicle | undefined;
    /**
     * `GET_PED_MAX_HEALTH` (0xA45B6C8D)
     */
    get maxHealth(): number;
    /**
     * Gets the current relationship group hash of a ped.
     *
     * `GET_PED_RELATIONSHIP_GROUP_HASH` (0x354F283C)
     */
    get relationshipGroupHash(): number;
    /**
     * Parameter `p1` does not seem to be used or referenced in game binaries.\
     * **Note:** When called for networked entities, a `CRemoveAllWeaponsEvent` will be created per request.
     *
     * **This is the server-side RPC native equivalent of the client native [REMOVE_ALL_PED_WEAPONS](?\_0xF25DF915FA38C5F3).**
     *
     * `REMOVE_ALL_PED_WEAPONS` (0xA44CE817)
     */
    removeAllWeapons(p1: boolean): this;
    /**
     * ```
     * This native removes a specified weapon from your selected ped.
     * Weapon Hashes: pastebin.com/0wwDZgkF
     * Example:
     * C#:
     * Function.Call(Hash.REMOVE_WEAPON_FROM_PED, Game.Player.Character, 0x99B507EA);
     * C++:
     * WEAPON::REMOVE_WEAPON_FROM_PED(PLAYER::PLAYER_PED_ID(), 0x99B507EA);
     * The code above removes the knife from the player.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [REMOVE_WEAPON_FROM_PED](?\_0x4899CB088EDF59B8).**
     *
     * `REMOVE_WEAPON_FROM_PED` (0x9C37F220)
     */
    removeWeapon(weaponHash: number | string): this;
    /**
     * REMOVE_WEAPON_COMPONENT_FROM_PED
     *
     * **This is the server-side RPC native equivalent of the client native [REMOVE_WEAPON_COMPONENT_FROM_PED](?\_0x1E8BE90C74FB4C09).**
     *
     * `REMOVE_WEAPON_COMPONENT_FROM_PED` (0x412AA00D)
     */
    removeWeaponComponent(weaponHash: number | string, componentHash: number | string): this;
    /**
     * Gets the script task command currently assigned to the ped.
     *
     * `GET_PED_SCRIPT_TASK_COMMAND` (0x84FE084)
     */
    get scriptTaskCommand(): number;
    /**
     * Gets the stage of the peds scripted task.
     *
     * `GET_PED_SCRIPT_TASK_STAGE` (0x44B0E5E2)
     */
    get scriptTaskStage(): number;
    /**
     * `GET_SEAT_PED_IS_USING` (0x57B78C17)
     */
    get seatIsUsing(): number;
    /**
     * An alias of [GET_CURRENT_PED_WEAPON](#\_0xB0237302).
     *
     * Note, the client-side [GET_SELECTED_PED_WEAPON](#\_0x0A6DB4965674D243) native returns the weapon selected via the HUD (weapon wheel). This data is not available to FXServer.
     *
     * `GET_SELECTED_PED_WEAPON` (0xD240123E)
     */
    get selectedWeapon(): number;
    /**
     * ```
     * NativeDB Added Parameter 4: BOOL p3
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_AMMO](?\_0x14E56BC5B5DB6A19).**
     *
     * `SET_PED_AMMO` (0xBF90DF1A)
     */
    setAmmo(weaponHash: number | string, ammo: number): this;
    /**
     * SET_PED_CAN_RAGDOLL
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_CAN_RAGDOLL](?\_0xB128377056A54E2A).**
     *
     * `SET_PED_CAN_RAGDOLL` (0xCF1384C4)
     */
    setCanRagdoll(toggle: boolean): this;
    /**
     * This native is used to set component variation on a ped. Components, drawables and textures IDs are related to the ped model.
     *
     * ### MP Freemode list of components
     *
     * **0**: Face
     * **1**: Mask
     * **2**: Hair
     * **3**: Torso
     * **4**: Leg
     * **5**: Parachute / bag
     * **6**: Shoes
     * **7**: Accessory
     * **8**: Undershirt
     * **9**: Kevlar
     * **10**: Badge
     * **11**: Torso 2
     * List of Component IDs
     *
     * ```cpp
     * // Components
     * enum ePedVarComp
     * {
     * PV_COMP_INVALID = 0xFFFFFFFF,
     * PV_COMP_HEAD = 0, // "HEAD"
     * PV_COMP_BERD = 1, // "BEARD"
     * PV_COMP_HAIR = 2, // "HAIR"
     * PV_COMP_UPPR = 3, // "UPPER"
     * PV_COMP_LOWR = 4, // "LOWER"
     * PV_COMP_HAND = 5, // "HAND"
     * PV_COMP_FEET = 6, // "FEET"
     * PV_COMP_TEEF = 7, // "TEETH"
     * PV_COMP_ACCS = 8, // "ACCESSORIES"
     * PV_COMP_TASK = 9, // "TASK"
     * PV_COMP_DECL = 10, // "DECL"
     * PV_COMP_JBIB = 11, // "JBIB"
     * PV_COMP_MAX = 12,
     * };
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_COMPONENT_VARIATION](?\_0x262B14F48D29DE80).**
     * @param componentId The component that you want to set.
     * @param drawableId The drawable id that is going to be set. Refer to [GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS](#\_0x27561561732A7842).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_TEXTURE_VARIATIONS](#\_0x8F7156A3142A6BAD).
     * @param paletteId 0 to 3.
     *
     * `SET_PED_COMPONENT_VARIATION` (0xD4F7B05C)
     */
    setComponentVariation(componentId: PedVarComp | (number & {}), drawableId: number, textureId: number, paletteId: number): this;
    /**
     * ```cpp
     * // Potential names and hash collisions included as comments
     * enum ePedConfigFlags {
     * CPED_CONFIG_FLAG_CreatedByFactory = 0,
     * CPED_CONFIG_FLAG_CanBeShotInVehicle = 1,
     * CPED_CONFIG_FLAG_NoCriticalHits = 2,
     * CPED_CONFIG_FLAG_DrownsInWater = 3,
     * CPED_CONFIG_FLAG_DrownsInSinkingVehicle = 4,
     * CPED_CONFIG_FLAG_DiesInstantlyWhenSwimming = 5,
     * CPED_CONFIG_FLAG_HasBulletProofVest = 6,
     * CPED_CONFIG_FLAG_UpperBodyDamageAnimsOnly = 7,
     * CPED_CONFIG_FLAG_NeverFallOffSkis = 8,
     * CPED_CONFIG_FLAG_NeverEverTargetThisPed = 9,
     * CPED_CONFIG_FLAG_ThisPedIsATargetPriority = 10,
     * CPED_CONFIG_FLAG_TargettableWithNoLos = 11,
     * CPED_CONFIG_FLAG_DoesntListenToPlayerGroupCommands = 12,
     * CPED_CONFIG_FLAG_NeverLeavesGroup = 13,
     * CPED_CONFIG_FLAG_DoesntDropWeaponsWhenDead = 14,
     * CPED_CONFIG_FLAG_SetDelayedWeaponAsCurrent = 15,
     * CPED_CONFIG_FLAG_KeepTasksAfterCleanUp = 16,
     * CPED_CONFIG_FLAG_BlockNonTemporaryEvents = 17,
     * CPED_CONFIG_FLAG_HasAScriptBrain = 18,
     * CPED_CONFIG_FLAG_WaitingForScriptBrainToLoad = 19,
     * CPED_CONFIG_FLAG_AllowMedicsToReviveMe = 20,
     * CPED_CONFIG_FLAG_MoneyHasBeenGivenByScript = 21,
     * CPED_CONFIG_FLAG_NotAllowedToCrouch = 22,
     * CPED_CONFIG_FLAG_DeathPickupsPersist = 23,
     * CPED_CONFIG_FLAG_IgnoreSeenMelee = 24,
     * CPED_CONFIG_FLAG_ForceDieIfInjured = 25,
     * CPED_CONFIG_FLAG_DontDragMeOutCar = 26,
     * CPED_CONFIG_FLAG_StayInCarOnJack = 27,
     * CPED_CONFIG_FLAG_ForceDieInCar = 28,
     * CPED_CONFIG_FLAG_GetOutUndriveableVehicle = 29,
     * CPED_CONFIG_FLAG_WillRemainOnBoatAfterMissionEnds = 30,
     * CPED_CONFIG_FLAG_DontStoreAsPersistent = 31,
     * CPED_CONFIG_FLAG_WillFlyThroughWindscreen = 32,
     * CPED_CONFIG_FLAG_DieWhenRagdoll = 33,
     * CPED_CONFIG_FLAG_HasHelmet = 34,
     * CPED_CONFIG_FLAG_UseHelmet = 35,
     * CPED_CONFIG_FLAG_DontTakeOffHelmet = 36,
     * [...]
     *
     * `SET_PED_CONFIG_FLAG` (0x9CFBE10D)
     */
    setConfigFlag(flagId: PedConfigFlags | (number & {}), value: boolean): this;
    /**
     * SET_CURRENT_PED_WEAPON
     *
     * **This is the server-side RPC native equivalent of the client native [SET_CURRENT_PED_WEAPON](?\_0xADF692B254977C0C).**
     *
     * `SET_CURRENT_PED_WEAPON` (0xB8278882)
     */
    setCurrentWeapon(weaponHash: number | string, bForceInHand: boolean): this;
    /**
     * ```
     * Sets Ped Default Clothes
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_DEFAULT_COMPONENT_VARIATION](?\_0x45EEE61580806D63).**
     *
     * `SET_PED_DEFAULT_COMPONENT_VARIATION` (0xC866A984)
     */
    setDefaultComponentVariation(): this;
    /**
     * Used for freemode (online) characters.
     * Indices:
     *
     * 1.  black
     * 2.  very light blue/green
     * 3.  dark blue
     * 4.  brown
     * 5.  darker brown
     * 6.  light brown
     * 7.  blue
     * 8.  light blue
     * 9.  pink
     * 10. yellow
     * 11. purple
     * 12. black
     * 13. dark green
     * 14. light brown
     * 15. yellow/black pattern
     * 16. light colored spiral pattern
     * 17. shiny red
     * 18. shiny half blue/half red
     * 19. half black/half light blue
     * 20. white/red perimter
     * 21. green snake
     * 22. red snake
     * 23. dark blue snake
     * 24. dark yellow
     * 25. bright yellow
     * 26. all black
     * 27. red small pupil
     * 28. devil blue/black
     * 29. white small pupil
     * 30. glossed over
     *
     * **This is the server-side RPC native equivalent of the client native [\_SET_PED_EYE_COLOR](?\_0x50B56988B170AFDF).**
     *
     * `SET_PED_EYE_COLOR` (0xEC09DB1B)
     */
    setEyeColor(index: number): this;
    /**
     * Sets the various freemode face features, e.g. nose length, chin shape.
     * **Indexes (From 0 to 19):**
     * Parentheses indicate morph scale/direction as in (-1.0 to 1.0)
     *
     * *   **0**: Nose Width (Thin/Wide)
     * *   **1**: Nose Peak (Up/Down)
     * *   **2**: Nose Length (Long/Short)
     * *   **3**: Nose Bone Curveness (Crooked/Curved)
     * *   **4**: Nose Tip (Up/Down)
     * *   **5**: Nose Bone Twist (Left/Right)
     * *   **6**: Eyebrow (Up/Down)
     * *   **7**: Eyebrow (In/Out)
     * *   **8**: Cheek Bones (Up/Down)
     * *   **9**: Cheek Sideways Bone Size (In/Out)
     * *   **10**: Cheek Bones Width (Puffed/Gaunt)
     * *   **11**: Eye Opening (Both) (Wide/Squinted)
     * *   **12**: Lip Thickness (Both) (Fat/Thin)
     * *   **13**: Jaw Bone Width (Narrow/Wide)
     * *   **14**: Jaw Bone Shape (Round/Square)
     * *   **15**: Chin Bone (Up/Down)
     * *   **16**: Chin Bone Length (In/Out or Backward/Forward)
     * *   **17**: Chin Bone Shape (Pointed/Square)
     * *   **18**: Chin Hole (Chin Bum)
     * *   **19**: Neck Thickness (Thin/Thick)
     *     **Note:**
     *     You may need to call [`SetPedHeadBlendData`](#\_0x9414E18B9434C2FE) prior to calling this native in order for it to work.
     *
     * **This is the server-side RPC native equivalent of the client native [\_SET_PED_FACE_FEATURE](?\_0x71A5C1DBA060049E).**
     * @param index An integer ranging from 0 to 19
     * @param scale A float ranging from -1.0 to 1.0
     *
     * `SET_PED_FACE_FEATURE` (0x6C8D4458)
     */
    setFaceFeature(index: number, scale: number): this;
    /**
     * Sets the tint index for the hair on the specified ped.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_HAIR_TINT](?\_0x4CFFC65454C93A49).**
     * @param colorID The tint index for the primary hair color.
     * @param highlightColorID The tint index for the hair highlight color.
     *
     * `SET_PED_HAIR_TINT` (0xA23FE32C)
     */
    setHairTint(colorID: number, highlightColorID: number): this;
    /**
     * For more info and the list of faceIDs please refer to [this](https://gtaforums.com/topic/858970-all-gtao-face-ids-pedset-ped-head-blend-data-explained) topic. Note that the Skin and Shape IDs are shared. This native will use this same list for both Skin and Shape IDs.
     * **Other information:**
     * IDs start at zero and go Male Non-DLC, Female Non-DLC, Male DLC, and Female DLC.
     * This native function is often called prior to calling natives such as:
     *
     * *   [`SetPedHairColor`](#\_0xA23FE32C)
     * *   [`SetPedHeadOverlayColor`](#\_0x78935A27)
     * *   [`SetPedHeadOverlay`](#\_0xD28DBA90)
     * *   [`SetPedFaceFeature`](#\_0x6C8D4458)
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_HEAD_BLEND_DATA](?\_0x9414E18B9434C2FE).**
     * @param shapeFirstID Controls the shape of the first ped's face
     * @param shapeSecondID Controls the shape of the second ped's face
     * @param shapeThirdID Controls the shape of the third ped's face
     * @param skinFirstID Controls the first id's skin tone
     * @param skinSecondID Controls the second id's skin tone
     * @param skinThirdID Controls the third id's skin tone
     * @param shapeMix 0.0 - 1.0 Of whose characteristics to take Mother -> Father (shapeFirstID and shapeSecondID)
     * @param skinMix 0.0 - 1.0 Of whose characteristics to take Mother -> Father (skinFirstID and skinSecondID)
     * @param thirdMix Overrides the others in favor of the third IDs.
     * @param isParent IsParent is set for "children" of the player character's grandparents during old-gen character creation. It has unknown effect otherwise.
     *
     * `SET_PED_HEAD_BLEND_DATA` (0x60746B88)
     */
    setHeadBlendData(shapeFirstID: number, shapeSecondID: number, shapeThirdID: number, skinFirstID: number, skinSecondID: number, skinThirdID: number, shapeMix: number, skinMix: number, thirdMix: number, isParent: boolean): this;
    /**
     * ```
     * OverlayID ranges from 0 to 12, index from 0 to _GET_NUM_OVERLAY_VALUES(overlayID)-1, and opacity from 0.0 to 1.0.
     * overlayID       Part                  Index, to disable
     * 0               Blemishes             0 - 23, 255
     * 1               Facial Hair           0 - 28, 255
     * 2               Eyebrows              0 - 33, 255
     * 3               Ageing                0 - 14, 255
     * 4               Makeup                0 - 74, 255
     * 5               Blush                 0 - 6, 255
     * 6               Complexion            0 - 11, 255
     * 7               Sun Damage            0 - 10, 255
     * 8               Lipstick              0 - 9, 255
     * 9               Moles/Freckles        0 - 17, 255
     * 10              Chest Hair            0 - 16, 255
     * 11              Body Blemishes        0 - 11, 255
     * 12              Add Body Blemishes    0 - 1, 255
     * ```
     *
     * **Note:**
     * You may need to call [`SetPedHeadBlendData`](#\_0x9414E18B9434C2FE) prior to calling this native in order for it to work.
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_HEAD_OVERLAY](?\_0x48F44967FA05CC1E).**
     * @param overlayID The overlay id displayed up above.
     * @param index An integer representing the index (from 0 to `_GET_NUM_OVERLAY_VALUES(overlayID)-1`)
     * @param opacity A float ranging from 0.0 to 1.0
     *
     * `SET_PED_HEAD_OVERLAY` (0xD28DBA90)
     */
    setHeadOverlay(overlayID: number, index: number, opacity: number): this;
    /**
     * ```
     * Used for freemode (online) characters.
     * Called after SET_PED_HEAD_OVERLAY().
     * ```
     *
     * **Note:**
     * You may need to call [`SetPedHeadBlendData`](#\_0x9414E18B9434C2FE) prior to calling this native in order for it to work.
     *
     * **This is the server-side RPC native equivalent of the client native [\_SET_PED_HEAD_OVERLAY_COLOR](?\_0x497BF74A7B9CB952).**
     * @param overlayID An integer representing the overlay id
     * @param colorType 1 for eyebrows, beards, makeup, and chest hair; 2 for blush and lipstick; and 0 otherwise, though not called in those cases.
     * @param colorID An integer representing the primary color id
     * @param secondColorID An integer representing the secondary color id
     *
     * `SET_PED_HEAD_OVERLAY_COLOR` (0x78935A27)
     */
    setHeadOverlayColor(overlayID: number, colorType: number, colorID: number, secondColorID: number): this;
    /**
     * SET_PED_INTO_VEHICLE
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_INTO_VEHICLE](?\_0xF75B0D629E1C063D).**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669). -2 for the first available seat.
     *
     * `SET_PED_INTO_VEHICLE` (0x7500C79)
     */
    setIntoVehicle(vehicle: Vehicle | number, seatIndex: SeatPosition | (number & {})): this;
    /**
     * This native is used to set prop variation on a ped. Components, drawables and textures IDs are related to the ped model.
     *
     * ### MP Freemode list of props
     *
     * **0**: Hats
     * **1**: Glasses
     * **2**: Ears
     * **6**: Watches
     * **7**: Bracelets
     * List of Prop IDs
     *
     * ```cpp
     * enum eAnchorPoints
     * {
     * ANCHOR_HEAD = 0, // "p_head"
     * ANCHOR_EYES = 1, // "p_eyes"
     * ANCHOR_EARS = 2, // "p_ears"
     * ANCHOR_MOUTH = 3, // "p_mouth"
     * ANCHOR_LEFT_HAND = 4, // "p_lhand"
     * ANCHOR_RIGHT_HAND = 5, // "p_rhand"
     * ANCHOR_LEFT_WRIST = 6, // "p_lwrist"
     * ANCHOR_RIGHT_WRIST = 7, // "p_rwrist"
     * ANCHOR_HIP = 8, // "p_lhip"
     * ANCHOR_LEFT_FOOT = 9, // "p_lfoot"
     * ANCHOR_RIGHT_FOOT = 10, // "p_rfoot"
     * ANCHOR_PH_L_HAND = 11, // "ph_lhand"
     * ANCHOR_PH_R_HAND = 12, // "ph_rhand"
     * NUM_ANCHORS = 13,
     * };
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_PROP_INDEX](?\_0x93376B65A266EB5F).**
     * @param componentId The component that you want to set. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     * @param drawableId The drawable id that is going to be set. Refer to [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#\_0x5FAF9754E789FB47).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS](#\_0xA6E7F1CEB523E171).
     * @param attach Attached or not.
     *
     * `SET_PED_PROP_INDEX` (0x829F2E2)
     */
    setPropIndex(componentId: AnchorPoints | (number & {}), drawableId: number, textureId: number, attach: boolean): this;
    /**
     * ```
     * p1 is always 0 in R* scripts; and a quick disassembly seems to indicate that p1 is unused.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_RANDOM_COMPONENT_VARIATION](?\_0xC8A9481A01E63C28).**
     *
     * `SET_PED_RANDOM_COMPONENT_VARIATION` (0x4111BA46)
     */
    setRandomComponentVariation(p1: number): this;
    /**
     * SET_PED_RANDOM_PROPS
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_RANDOM_PROPS](?\_0xC44AA05345C992C6).**
     *
     * `SET_PED_RANDOM_PROPS` (0xE3318E0E)
     */
    setRandomProps(): this;
    /**
     * PED::SET_PED_RESET_FLAG(PLAYER::PLAYER_PED_ID(), 240, 1);
     * Known values:
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_RESET_FLAG](?\_0xC1E8A365BF3B29F2).**
     *
     * `SET_PED_RESET_FLAG` (0xCFF6FF66)
     */
    setResetFlag(flagId: number, doReset: boolean): this;
    /**
     * p4/p5: Unusued in TU27
     *
     * ### Ragdoll Types
     *
     * **0**: CTaskNMRelax
     * **1**: CTaskNMScriptControl: Hardcoded not to work in networked environments.
     * **Else**: CTaskNMBalance
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_TO_RAGDOLL](?\_0xAE99FB955581844A).**
     * @param minTime Time(ms) Ped is in ragdoll mode; only applies to ragdoll types 0 and not 1.
     * @param bAbortIfInjured unused
     * @param bAbortIfDead unused
     *
     * `SET_PED_TO_RAGDOLL` (0x83CB5052)
     */
    setToRagdoll(minTime: number, maxTime: number, ragdollType: number, bAbortIfInjured: boolean, bAbortIfDead: boolean, bForceScriptControl: boolean): this;
    /**
     * ```cpp
     * enum eNMFallType {
     * TYPE_FROM_HIGH = 0,
     * TYPE_OVER_WALL = 1,
     * TYPE_DOWN_STAIRS = 2,
     * TYPE_DIE_TYPES = 3,
     * TYPE_DIE_FROM_HIGH = 4,
     * TYPE_DIE_OVER_WALL = 5,
     * TYPE_DIE_DOWN_STAIRS = 6
     * }
     * ```
     *
     * ```
     * Return variable is never used in R*'s scripts.
     * Not sure what p2 does. It seems like it would be a time judging by it's usage in R*'s scripts, but didn't seem to affect anything in my testings.
     * x, y, and z are coordinates, most likely to where the ped will fall.
     * p7 is probably the force of the fall, but untested, so I left the variable name the same.
     * p8 to p13 are always 0f in R*'s scripts.
     * (Simplified) Example of the usage of the function from R*'s scripts:
     * ped::set_ped_to_ragdoll_with_fall(ped, 1500, 2000, 1, -entity::get_entity_forward_vector(ped), 1f, 0f, 0f, 0f, 0f, 0f, 0f);
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_PED_TO_RAGDOLL_WITH_FALL](?\_0xD76632D99E4966C8).**
     * @param nFallType The type of fall.
     * @param dir The direction of the fall.
     * @param fGroundHeight The ground height (z).
     * @param grab1 unused
     * @param grab2 unused
     *
     * `SET_PED_TO_RAGDOLL_WITH_FALL` (0xFA12E286)
     */
    setToRagdollWithFall(minTime: number, maxTime: number, nFallType: NMFallType | (number & {}), dir: Vec3Like, fGroundHeight: number, grab1: Vec3Like, grab2: Vec3Like): this;
    /**
     * Get the last entity that damaged the ped. This native is used server side when using OneSync.
     *
     * `GET_PED_SOURCE_OF_DAMAGE` (0x535DB43F)
     */
    get sourceOfDamage(): Entity | undefined;
    /**
     * Get the entity that killed the ped. This native is used server side when using OneSync.
     *
     * `GET_PED_SOURCE_OF_DEATH` (0x84ADF9EB)
     */
    get sourceOfDeath(): Entity | undefined;
    /**
     * `GET_PED_STEALTH_MOVEMENT` (0x40321B83)
     */
    get stealthMovement(): boolean;
    /**
     * ```
     * Makes the specified ped attack the target ped.
     * p2 should be 0
     * p3 should be 16
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_COMBAT_PED](?\_0xF166E48407BAC484).**
     *
     * `TASK_COMBAT_PED` (0xCB0D8932)
     */
    taskCombat(targetPed: Ped | number, p2: number, p3: number): this;
    /**
     * ```
     * Example:
     * TASK::TASK_DRIVE_BY(l_467[1/*22*\/], PLAYER::PLAYER_PED_ID(), 0, 0.0, 0.0, 2.0, 300.0, 100, 0, ${firing_pattern_burst_fire_driveby});
     * Needs working example. Doesn't seem to do anything.
     * I marked p2 as targetVehicle as all these shooting related tasks seem to have that in common.
     * I marked p6 as distanceToShoot as if you think of GTA's Logic with the native SET_VEHICLE_SHOOT natives, it won't shoot till it gets within a certain distance of the target.
     * I marked p7 as pedAccuracy as it seems it's mostly 100 (Completely Accurate), 75, 90, etc. Although this could be the ammo count within the gun, but I highly doubt it. I will change this comment once I find out if it's ammo count or not.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_DRIVE_BY](?\_0x2F8AF0E82773A171).**
     *
     * `TASK_DRIVE_BY` (0x2B84D1C4)
     */
    taskDriveBy(targetPed: Ped | number, targetVehicle: Vehicle | number, target: Vec3Like, distanceToShoot: number, pedAccuracy: number, p8: boolean, firingPattern: number | string): this;
    /**
     * ```
     * speed 1.0 = walk, 2.0 = run
     * p5 1 = normal, 3 = teleport to vehicle, 8 = normal/carjack ped from seat, 16 = teleport directly into vehicle
     * p6 is always 0
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_ENTER_VEHICLE](?\_0xC20E50AA46D09CA8).**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `TASK_ENTER_VEHICLE` (0xB8689B4E)
     */
    taskEnterVehicle(vehicle: Vehicle | number, timeout: number, seatIndex: SeatPosition | (number & {}), speed: number, flag: number, p6: number): this;
    /**
     * TASK_GO_STRAIGHT_TO_COORD
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_GO_STRAIGHT_TO_COORD](?\_0xD76B57B44F1E6F8B).**
     * @param coords The coordinate.
     * @param speed The ped movement speed.
     * @param timeout \-1 , other values appear to break the ped movement.
     * @param targetHeading The heading you want the ped to be on x,y,z coord.
     * @param distanceToSlide The distance from x,y,z where the ped will start sliding.
     *
     * `TASK_GO_STRAIGHT_TO_COORD` (0x80A9E7A7)
     */
    taskGoStraightToCoord(coords: Vec3Like, speed: number, timeout: number, targetHeading: number, distanceToSlide: number): this;
    /**
     * Tells a ped to go to a coord by any means.
     *
     * ```cpp
     * enum eDrivingMode {
     * DF_StopForCars = 1,
     * DF_StopForPeds = 2,
     * DF_SwerveAroundAllCars = 4,
     * DF_SteerAroundStationaryCars = 8,
     * DF_SteerAroundPeds = 16,
     * DF_SteerAroundObjects = 32,
     * DF_DontSteerAroundPlayerPed = 64,
     * DF_StopAtLights = 128,
     * DF_GoOffRoadWhenAvoiding = 256,
     * DF_DriveIntoOncomingTraffic = 512,
     * DF_DriveInReverse = 1024,
     * // If pathfinding fails, cruise randomly instead of going on a straight line
     * DF_UseWanderFallbackInsteadOfStraightLine = 2048,
     * DF_AvoidRestrictedAreas = 4096,
     * // These only work on MISSION_CRUISE
     * DF_PreventBackgroundPathfinding = 8192,
     * DF_AdjustCruiseSpeedBasedOnRoadSpeed = 16384,
     * DF_UseShortCutLinks =  262144,
     * DF_ChangeLanesAroundObstructions = 524288,
     * // cruise tasks ignore this anyway--only used for goto's
     * DF_UseSwitchedOffNodes =  2097152,
     * // if you're going to be primarily driving off road
     * DF_PreferNavmeshRoute =  4194304,
     * // Only works for planes using MISSION_GOTO, will cause them to drive along the ground instead of fly
     * DF_PlaneTaxiMode =  8388608,
     * DF_ForceStraightLine = 16777216,
     * DF_UseStringPullingAtJunctions = 33554432,
     * DF_AvoidHighways = 536870912,
     * DF_ForceJoinInRoadDirection = 1073741824,
     * // Standard driving mode. stops for cars, peds, and lights, goes around stationary obstructions
     * DRIVINGMODE_STOPFORCARS = 786603, // DF_StopForCars|DF_StopForPeds|DF_SteerAroundObjects|DF_SteerAroundStationaryCars|DF_StopAtLights|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions,		// Obey lights too
     * // Like the above, but doesn't steer around anything in its way - will only wait instead.
     * DRIVINGMODE_STOPFORCARS_STRICT = 262275, // DF_StopForCars|DF_StopForPeds|DF_StopAtLights|DF_UseShortCutLinks, // Doesn't deviate an inch.
     * // Default "alerted" driving mode. drives around everything, doesn't obey lights
     * DRIVINGMODE_AVOIDCARS = 786469, // DF_SwerveAroundAllCars|DF_SteerAroundObjects|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions|DF_StopForCars,
     * // Very erratic driving. difference between this and AvoidCars is that it doesn't use the brakes at ALL to help with steering
     * [...]
     * @param coords The goto target coordinate.
     * @param fMoveBlendRatio 0.0 = still, 1.0 = walk, 2.0 = run, 3.0 = sprint.
     * @param vehicle If defined, the pedestrian will only move if said vehicle exists. If you don't want any sort of association, just set it to `0`.
     * @param bUseLongRangeVehiclePathing Setting to `true` tells the vehicle to use longrange vehicle pathing.
     * @param drivingFlags See `eDrivingMode` enum.
     * @param fMaxRangeToShootTargets Determines the maximum distance at which the `Ped` will engage in combat with threatening targets.
     *
     * `TASK_GO_TO_COORD_ANY_MEANS` (0xF91DF93B)
     */
    taskGoToCoordAnyMeans(coords: Vec3Like, fMoveBlendRatio: number, vehicle: Vehicle | number, bUseLongRangeVehiclePathing: boolean, drivingFlags: DrivingMode | (number & {}), fMaxRangeToShootTargets: number): this;
    /**
     * ```
     * In the scripts, p3 was always -1.
     * p3 seems to be duration or timeout of turn animation.
     * Also facingPed can be 0 or -1 so ped will just raise hands up.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_HANDS_UP](?\_0xF2EAB31979A7F910).**
     *
     * `TASK_HANDS_UP` (0x8DCC19C5)
     */
    taskHandsUp(duration: number, facingPed: Ped | number, p3: number, p4: boolean): this;
    /**
     * Flags are the same flags used in [`TASK_LEAVE_VEHICLE`](#\_0xD3DBCE61A490BE02)
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_LEAVE_ANY_VEHICLE](?\_0x504D54DF3F6F2247).**
     *
     * `TASK_LEAVE_ANY_VEHICLE` (0xDBDD79FA)
     */
    taskLeaveAnyVehicle(p1: number, flags: number): this;
    /**
     * ```
     * Flags from decompiled scripts:
     * 0 = normal exit and closes door.
     * 1 = normal exit and closes door.
     * 16 = teleports outside, door kept closed.  (This flag does not seem to work for the front seats in buses, NPCs continue to exit normally)
     * 64 = normal exit and closes door, maybe a bit slower animation than 0.
     * 256 = normal exit but does not close the door.
     * 4160 = ped is throwing himself out, even when the vehicle is still.
     * 262144 = ped moves to passenger seat first, then exits normally
     * Others to be tried out: 320, 512, 131072.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_LEAVE_VEHICLE](?\_0xD3DBCE61A490BE02).**
     *
     * `TASK_LEAVE_VEHICLE` (0x7B1141C6)
     */
    taskLeaveVehicle(vehicle: Vehicle | number, flags: number): this;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * ```cpp
     * enum eScriptedAnimFlags
     * {
     * AF_LOOPING = 1,
     * AF_HOLD_LAST_FRAME = 2,
     * AF_REPOSITION_WHEN_FINISHED = 4,
     * AF_NOT_INTERRUPTABLE = 8,
     * AF_UPPERBODY = 16,
     * AF_SECONDARY = 32,
     * AF_REORIENT_WHEN_FINISHED = 64,
     * AF_ABORT_ON_PED_MOVEMENT = 128,
     * AF_ADDITIVE = 256,
     * AF_TURN_OFF_COLLISION = 512,
     * AF_OVERRIDE_PHYSICS = 1024,
     * AF_IGNORE_GRAVITY = 2048,
     * AF_EXTRACT_INITIAL_OFFSET = 4096,
     * AF_EXIT_AFTER_INTERRUPTED = 8192,
     * AF_TAG_SYNC_IN = 16384,
     * AF_TAG_SYNC_OUT = 32768,
     * AF_TAG_SYNC_CONTINUOUS = 65536,
     * AF_FORCE_START = 131072,
     * AF_USE_KINEMATIC_PHYSICS = 262144,
     * AF_USE_MOVER_EXTRACTION = 524288,
     * AF_HIDE_WEAPON = 1048576,
     * AF_ENDS_IN_DEAD_POSE = 2097152,
     * AF_ACTIVATE_RAGDOLL_ON_COLLISION = 4194304,
     * AF_DONT_EXIT_ON_DEATH = 8388608,
     * AF_ABORT_ON_WEAPON_DAMAGE = 16777216,
     * AF_DISABLE_FORCED_PHYSICS_UPDATE = 33554432,
     * AF_PROCESS_ATTACHMENTS_ON_START = 67108864,
     * AF_EXPAND_PED_CAPSULE_FROM_SKELETON = 134217728,
     * AF_USE_ALTERNATIVE_FP_ANIM = 268435456,
     * AF_BLENDOUT_WRT_LAST_FRAME = 536870912,
     * AF_USE_FULL_BLENDING = 1073741824
     * }
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_PLAY_ANIM](?\_0xEA47FE3719165B94).**
     * @param animDictionary The animation dictionary
     * @param animationName The animation name
     * @param blendInSpeed The speed at which the animation blends in. Lower is slower and higher is faster, 1.0 is normal, 8.0 is basically instant
     * @param blendOutSpeed The speed at which the animation blends out. Lower is slower and higher is faster, 1.0 is normal, 8.0 is basically instant
     * @param duration The duration of the animation in milliseconds. -1 will play the animation until canceled
     * @param flag The animation flags (see enum)
     * @param playbackRate The playback rate (between 0.0 and 1.0)
     *
     * `TASK_PLAY_ANIM` (0x5AB552C6)
     */
    taskPlayAnim(animDictionary: string, animationName: string, blendInSpeed: number, blendOutSpeed: number, duration: number, flag: ScriptedAnimFlags | (number & {}), playbackRate: number, lockX: boolean, lockY: boolean, lockZ: boolean): this;
    /**
     * Similar in functionality to [`TASK_PLAY_ANIM`](#\_0xEA47FE3719165B94), except the position and rotation parameters let you specify the initial position and rotation of the task. The ped is teleported to the position specified.
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_PLAY_ANIM_ADVANCED](?\_0x83CDB10EA29B370B).**
     * @param animDictionary The animation dictionary
     * @param animationName The animation name
     * @param pos Initial position of the task
     * @param rot Initial rotation of the task
     * @param blendInSpeed The speed at which the animation blends in. Lower is slower and higher is faster, 1.0 is normal, 8.0 is basically instant
     * @param blendOutSpeed The speed at which the animation blends out. Lower is slower and higher is faster, 1.0 is normal, 8.0 is basically instant
     * @param duration The duration of the animation in milliseconds. -1 will play the animation until canceled
     * @param flag See [`TASK_PLAY_ANIM`](#\_0xEA47FE3719165B94)
     * @param animTime Value between 0.0 and 1.0, lets you start an animation from the given point
     *
     * `TASK_PLAY_ANIM_ADVANCED` (0x3DDEB0E6)
     */
    taskPlayAnimAdvanced(animDictionary: string, animationName: string, pos: Vec3Like, rot: Vec3Like, blendInSpeed: number, blendOutSpeed: number, duration: number, flag: number, animTime: number, p14: number, p15: number): this;
    /**
     * TASK_REACT_AND_FLEE_PED
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_REACT_AND_FLEE_PED](?\_0x72C896464915D1B1).**
     *
     * `TASK_REACT_AND_FLEE_PED` (0x8A632BD8)
     */
    taskReactAndFlee(fleeTarget: Ped | number): this;
    /**
     * ```
     * Firing Pattern Hash Information: https://pastebin.com/Px036isB
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_SHOOT_AT_COORD](?\_0x46A6CC01E0826106).**
     *
     * `TASK_SHOOT_AT_COORD` (0x601C22E3)
     */
    taskShootAtCoord(coords: Vec3Like, duration: number, firingPattern: number | string): this;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * Warp a ped into a vehicle.
     * **Note**: It's better to use [`TASK_ENTER_VEHICLE`](#\_0xC20E50AA46D09CA8) with the flag "warp" flag instead of this native.
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_WARP_PED_INTO_VEHICLE](?\_0x9A7D091411C5F684).**
     * @param vehicle The target vehicle into which the ped will be warped.
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `TASK_WARP_PED_INTO_VEHICLE` (0x65D4A35D)
     */
    taskWarpIntoVehicle(vehicle: Vehicle | number, seatIndex: SeatPosition | (number & {})): this;
    /**
     * Current vehicle of the ped (nil when not in a vehicle).
     *
     * Gets the vehicle the specified Ped is/was in depending on bool value. This native is used server side when using OneSync.
     *
     * `GET_VEHICLE_PED_IS_IN` (0xAFE92319)
     */
    get vehicle(): Vehicle | undefined;
    /** Raw version: immediate CREATE_PED server setter (it ignores pedType and the network flags). */
    static createRaw(model: ModelLike, position: Position, heading?: number, options?: PedCreateOptions): Ped | undefined;
    /** Creates the ped (server setter) then waits for `readyAsync()` (exists + network owner). Never yields. */
    static createAsync(model: ModelLike, position: Position, heading?: number, options?: PedCreateOptions): Promise<Ped>;
}
export type ServerVehicleType = "automobile" | "bike" | "boat" | "heli" | "plane" | "submarine" | "trailer" | "train";
export interface VehicleCreateOptions extends CreateOptions {
    /** The server cannot infer the vehicle type from the model. Default "automobile". */
    type?: ServerVehicleType;
}
export interface PedInsideOptions extends CreateOptions {
    /** Default 4 (PED_TYPE_CIVMALE). */
    pedType?: number;
}
export declare class Vehicle extends Entity {
    static of(h: number): Vehicle | undefined;
    static is(v: unknown): v is Vehicle;
    toString(): string;
    /**
     * `GET_VEHICLE_BODY_HEALTH` (0x2B2FCC28)
     */
    get bodyHealth(): number;
    /**
     * ```
     * p2 often set to 1000.0 in the decompiled scripts.
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_BODY_HEALTH](?\_0xB77D05AC8C78AADB).**
     *
     * `SET_VEHICLE_BODY_HEALTH` (0x920C2517)
     */
    set bodyHealth(value: number);
    /**
     * CREATE_PED_INSIDE_VEHICLE
     *
     * **This is the server-side RPC native equivalent of the client native [CREATE_PED_INSIDE_VEHICLE](?\_0x7DD959874C1FD534).**
     * @param pedType See [`CREATE_PED`](#\_0xD49F9B0955C367DE)
     *
     * `CREATE_PED_INSIDE_VEHICLE` (0x3000F092)
     */
    createPedInside(pedType: number, modelHash: ModelLike, seat: SeatPosition | (number & {}), isNetwork: boolean, bScriptHostPed: boolean): Ped | undefined;
    /**
     * Legacy RPC creation: the nearest client creates the entity; returns a temporary handle (0 without clients). Prefer Vehicle.createAsync.
     *
     * Creates a vehicle with the specified model at the specified position. This vehicle will initially be owned by the creating
     * script as a mission entity, and the model should be loaded already (e.g. using REQUEST_MODEL).
     *
     * ```
     * NativeDB Added Parameter 8: BOOL p7
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [CREATE_VEHICLE](?\_0xAF35D0D2583051B0).**
     * @param modelHash The model of vehicle to spawn.
     * @param coords Spawn coordinate component.
     * @param heading Heading to face towards, in degrees.
     * @param isNetwork Whether to create a network object for the vehicle. If false, the vehicle exists only locally.
     * @param netMissionEntity Whether to register the vehicle as pinned to the script host in the R\* network model.
     *
     * `CREATE_VEHICLE` (0xDD75460A)
     */
    static createRpc(modelHash: ModelLike, coords: Vec3Like, heading: number, isNetwork: boolean, netMissionEntity: boolean): Vehicle | undefined;
    /**
     * `GET_VEHICLE_DIRT_LEVEL` (0xFD15C065)
     */
    get dirtLevel(): number;
    /**
     * Sets the dirt level of the passed vehicle.
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_DIRT_LEVEL](?\_0x79D3B596FE44EE8B).**
     * @param dirtLevel A number between 0.0 and 15.0 representing the vehicles dirt level.
     *
     * `SET_VEHICLE_DIRT_LEVEL` (0x2B39128B)
     */
    set dirtLevel(dirtLevel: number);
    /**
     * `DOES_BOAT_SINK_WHEN_WRECKED` (0x43F15989)
     */
    get doesBoatSinkWhenWrecked(): boolean;
    /**
     * `DOES_TRAIN_STOP_AT_STATIONS` (0x77CC80DC)
     */
    get doesTrainStopAtStations(): boolean;
    /**
     * ```lua
     * enum_VehicleLockStatus = {
     *     None = 0,
     *     Locked = 2,
     *     LockedForPlayer = 3,
     *     StickPlayerInside = 4, -- Doesn't allow players to exit the vehicle with the exit vehicle key.
     *     CanBeBrokenInto = 7, -- Can be broken into the car. If the glass is broken, the value will be set to 1
     *     CanBeBrokenIntoPersist = 8, -- Can be broken into persist
     *     CannotBeTriedToEnter = 10, -- Cannot be tried to enter (Nothing happens when you press the vehicle enter key).
     * }
     * ```
     *
     * It should be [noted](https://forum.cfx.re/t/4863241) that while the [client-side command](#\_0x25BC98A59C2EA962) and its
     * setter distinguish between states 0 (unset) and 1 (unlocked), the game will synchronize both as state 0, so the server-side
     * command will return only '0' if unlocked.
     *
     * `GET_VEHICLE_DOOR_LOCK_STATUS` (0xD72CEF2)
     */
    get doorLockStatus(): number;
    /**
     * Currently it only works when set to "all players".
     *
     * `GET_VEHICLE_DOORS_LOCKED_FOR_PLAYER` (0x1DC50247)
     */
    get doorsLockedForPlayer(): number;
    /**
     * `GET_VEHICLE_ENGINE_HEALTH` (0x8880038A)
     */
    get engineHealth(): number;
    /**
     * Gets the flight nozzel position for the specified vehicle. See the client-side [\_GET_VEHICLE_FLIGHT_NOZZLE_POSITION](#\_0xDA62027C8BDB326E) native for usage examples.
     *
     * `GET_VEHICLE_FLIGHT_NOZZLE_POSITION` (0xAD40AD55)
     */
    get flightNozzlePosition(): number;
    /**
     * `GET_VEHICLE_COLOURS` (0x40D82D88)
     */
    getColours(): [colorPrimary: number, colorSecondary: number];
    /**
     * `GET_VEHICLE_CUSTOM_PRIMARY_COLOUR` (0x1C2B9FEF)
     */
    getCustomPrimaryColour(): [r_: number, g: number, b: number];
    /**
     * `GET_VEHICLE_CUSTOM_SECONDARY_COLOUR` (0x3FF247A2)
     */
    getCustomSecondaryColour(): [r_: number, g: number, b: number];
    /**
     * `GET_VEHICLE_DASHBOARD_COLOUR` (0xA0DBD08D)
     */
    getDashboardColour(color: number): number;
    /**
     * Returns the open position of the specified door on the target vehicle.
     * @param doorIndex Index of door to check (0-6).
     *
     * `GET_VEHICLE_DOOR_STATUS` (0x6E35C49C)
     */
    getDoorStatus(doorIndex: number): number;
    /**
     * `GET_VEHICLE_EXTRA_COLOURS` (0x80E4659B)
     */
    getExtraColours(): [pearlescentColor: number, wheelColor: number];
    /**
     * `GET_VEHICLE_INTERIOR_COLOUR` (0xCCFF3B6E)
     */
    getInteriorColour(color: number): number;
    /**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `GET_LAST_PED_IN_VEHICLE_SEAT` (0xF7C6792D)
     */
    getLastPedInSeat(seatIndex: SeatPosition | (number & {})): Ped | undefined;
    /**
     * `GET_VEHICLE_LIGHTS_STATE` (0x7C278621)
     */
    getLightsState(): [result: boolean, lightsOn: boolean, highbeamsOn: boolean];
    /**
     * Getter to check the neon colour of a vehicle. This native is the server side getter of [GET_VEHICLE_NEON_LIGHTS_COLOUR](#\_0x7619EEE8C886757F).
     *
     * `GET_VEHICLE_NEON_COLOUR` (0xD9319DCB)
     */
    getNeonColour(): [red: number, green: number, blue: number];
    /**
     * Getter to check if one of the neon lights of a vehicle is enabled. This native is the server side getter of [IS_VEHICLE_NEON_LIGHT_ENABLED](#\_0x8C4B92553E4766A5).
     *
     * ```cpp
     * enum neonIndex
     * {
     *     NEON_BACK = 0,   // Back neon
     *     NEON_RIGHT = 1,  // Right neon
     *     NEON_LEFT = 2,   // Left neon
     *     NEON_FRONT = 3   // Front neon
     * };
     * ```
     * @param neonIndex A value from the neonIndex enum representing the neon light to check.
     *
     * `GET_VEHICLE_NEON_ENABLED` (0x684BDBF2)
     */
    getNeonEnabled(neonIndex: neonIndex | (number & {})): boolean;
    /**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `GET_PED_IN_VEHICLE_SEAT` (0x388FDE9A)
     */
    getPedInSeat(seatIndex: SeatPosition | (number & {})): Ped | undefined;
    /**
     * `GET_VEHICLE_TYRE_SMOKE_COLOR` (0x75280015)
     */
    getTyreSmokeColor(): [r_: number, g: number, b: number];
    /**
     * `GET_VEHICLE_HANDBRAKE` (0x483B013C)
     */
    get handbrake(): boolean;
    /**
     * `HAS_VEHICLE_BEEN_DAMAGED_BY_BULLETS` (0xB8AF3137)
     */
    get hasBeenDamagedByBullets(): boolean;
    /**
     * `HAS_VEHICLE_BEEN_OWNED_BY_PLAYER` (0xE4E83A5B)
     */
    get hasBeenOwnedByPlayer(): boolean;
    /**
     * `HAS_ENTITY_BEEN_MARKED_AS_NO_LONGER_NEEDED` (0x9C9A3BE0)
     */
    get hasEntityBeenMarkedAsNoLongerNeeded(): boolean;
    /**
     * `GET_VEHICLE_HEADLIGHTS_COLOUR` (0xD7147656)
     */
    get headlightsColour(): number;
    /**
     * **Note** This native will always return `1000.0` unless [SET_VEHICLE_BODY_HEALTH](#\_0xB77D05AC8C78AADB), [SET_VEHICLE_ENGINE_HEALTH](#\_0x45F6D8EEF34ABEF1), or [SET_VEHICLE_PETROL_TANK_HEALTH](#\_0x70DB57649FA8D0D8) have been called with a value greater than `1000.0`.
     *
     * `GET_HELI_BODY_HEALTH` (0xA886495D)
     */
    get heliBodyHealth(): number;
    /**
     * This is a getter for [SET_DISABLE_HELI_EXPLODE_FROM_BODY_DAMAGE](#\_0xEDBC8405B3895CC9)
     *
     * `GET_HELI_DISABLE_EXPLODE_FROM_BODY_DAMAGE` (0x82AFC0A3)
     */
    get heliDisableExplodeFromBodyDamage(): boolean;
    /**
     * **Note** This native will always return `1000.0` unless [SET_VEHICLE_BODY_HEALTH](#\_0xB77D05AC8C78AADB), [SET_VEHICLE_ENGINE_HEALTH](#\_0x45F6D8EEF34ABEF1), or [SET_VEHICLE_PETROL_TANK_HEALTH](#\_0x70DB57649FA8D0D8) have been called with a value greater than `1000.0`.
     *
     * `GET_HELI_ENGINE_HEALTH` (0xA0FA0354)
     */
    get heliEngineHealth(): number;
    /**
     * **Note** This native will always return `1000.0` unless [SET_VEHICLE_BODY_HEALTH](#\_0xB77D05AC8C78AADB), [SET_VEHICLE_ENGINE_HEALTH](#\_0x45F6D8EEF34ABEF1), or [SET_VEHICLE_PETROL_TANK_HEALTH](#\_0x70DB57649FA8D0D8) have been called with a value greater than `1000.0`.
     *
     * `GET_HELI_GAS_TANK_HEALTH` (0xD4EC7858)
     */
    get heliGasTankHealth(): number;
    /**
     * `GET_HELI_MAIN_ROTOR_DAMAGE_SCALE` (0xC37D668)
     */
    get heliMainRotorDamageScale(): number;
    /**
     * `GET_HELI_MAIN_ROTOR_HEALTH` (0xF01E2AAB)
     */
    get heliMainRotorHealth(): number;
    /**
     * `GET_HELI_PITCH_CONTROL` (0x1944AC95)
     */
    get heliPitchControl(): number;
    /**
     * `GET_HELI_REAR_ROTOR_DAMAGE_SCALE` (0xC40161E2)
     */
    get heliRearRotorDamageScale(): number;
    /**
     * This native is a getter for [SET_HELI_TAIL_ROTOR_HEALTH](#\_0xFE205F38AAA58E5B)
     *
     * `GET_HELI_REAR_ROTOR_HEALTH` (0x33EE6E2B)
     */
    get heliRearRotorHealth(): number;
    /**
     * `GET_HELI_ROLL_CONTROL` (0x12948DE9)
     */
    get heliRollControl(): number;
    /**
     * `GET_HELI_TAIL_ROTOR_DAMAGE_SCALE` (0x22239130)
     */
    get heliTailRotorDamageScale(): number;
    /**
     * **Note**: This native is deprecated, please use [`GET_HELI_REAR_ROTOR_HEALTH`](#\_0x33EE6E2B) instead.
     *
     * `GET_HELI_TAIL_ROTOR_HEALTH` (0xA41BC13D)
     *
     * @deprecated
     */
    get heliTailRotorHealth(): number;
    /**
     * `GET_HELI_THROTTLE_CONTROL` (0x8E86238D)
     */
    get heliThrottleControl(): number;
    /**
     * `GET_HELI_YAW_CONTROL` (0x8FDC0768)
     */
    get heliYawControl(): number;
    /**
     * Gets the lock on state for the specified vehicle. See the client-side [GET_VEHICLE_HOMING_LOCKON_STATE](#\_0xE6B0E8CFC3633BF0) native for a description of lock on states.
     *
     * `GET_VEHICLE_HOMING_LOCKON_STATE` (0xFBDE9FD8)
     */
    get homingLockonState(): number;
    /**
     * This is a getter for the client-side native [`START_VEHICLE_HORN`](#\_0x9C8C6504B5B63D2C), which allows you to return the horn type of the vehicle.
     *
     * **Note**: This native only gets the hash value set with `START_VEHICLE_HORN`. If a wrong hash is passed into `START_VEHICLE_HORN`, it will return this wrong hash.
     *
     * ```cpp
     * enum eHornTypes
     * {
     *     NORMAL = 1330140148,
     *     HELDDOWN = -2087385909,
     *     AGGRESSIVE = -92810745
     * }
     * ```
     *
     * `GET_VEHICLE_HORN_TYPE` (0xDEA49773)
     */
    get hornType(): HornTypes | (number & {});
    /**
     * `IS_BOAT_ANCHORED_AND_FROZEN` (0xD5C39EE6)
     */
    get isBoatAnchoredAndFrozen(): boolean;
    /**
     * `IS_BOAT_WRECKED` (0x9049DB44)
     */
    get isBoatWrecked(): boolean;
    /**
     * `GET_IS_VEHICLE_ENGINE_RUNNING` (0x7DC6D022)
     */
    get isEngineRunning(): boolean;
    /**
     * `IS_VEHICLE_ENGINE_STARTING` (0xBB340D04)
     */
    get isEngineStarting(): boolean;
    /**
     * `IS_VEHICLE_EXTRA_TURNED_ON` (0x42098B5)
     */
    isExtraTurnedOn(extraId: number): boolean;
    /**
     * `GET_IS_HELI_ENGINE_RUNNING` (0x3EFE38D1)
     */
    get isHeliEngineRunning(): boolean;
    /**
     * This is a getter for [SET_HELI_TAIL_EXPLODE_THROW_DASHBOARD](#\_0x3EC8BF18AA453FE9)
     *
     * `IS_HELI_TAIL_BOOM_BREAKABLE` (0x23E46BD7)
     */
    get isHeliTailBoomBreakable(): boolean;
    /**
     * `IS_HELI_TAIL_BOOM_BROKEN` (0x2C59F987)
     */
    get isHeliTailBoomBroken(): boolean;
    /**
     * `GET_IS_VEHICLE_PRIMARY_COLOUR_CUSTOM` (0xD7EC8760)
     */
    get isPrimaryColourCustom(): boolean;
    /**
     * `GET_IS_VEHICLE_SECONDARY_COLOUR_CUSTOM` (0x288AD228)
     */
    get isSecondaryColourCustom(): boolean;
    /**
     * `IS_VEHICLE_SIREN_ON` (0x25EB5873)
     */
    get isSirenOn(): boolean;
    /**
     * `IS_TRAIN_CABOOSE` (0xFA9336E5)
     */
    get isTrainCaboose(): boolean;
    /**
     * `IS_VEHICLE_TYRE_BURST` (0x48C80210)
     */
    isTyreBurst(wheelID: VehicleWheels | (number & {}), completely: boolean): boolean;
    /**
     * See the client-side [IS_VEHICLE_WINDOW_INTACT](#\_0x46E571A0E20D01F1) for a window indexes list.
     * @param windowIndex The window index.
     *
     * `IS_VEHICLE_WINDOW_INTACT` (0xAC4EF23D)
     */
    isWindowIntact(windowIndex: WindowId | (number & {})): boolean;
    /**
     * See the client-side [GET_LANDING_GEAR_STATE](#\_0x9B0F3DCA3DB0F4CD) native for a description of landing gear states.
     *
     * `GET_LANDING_GEAR_STATE` (0xA6F02670)
     */
    get landingGearState(): number;
    /**
     * `GET_VEHICLE_LIVERY` (0xEC82A51D)
     */
    get livery(): number;
    /**
     * Gets the vehicle that is locked on to for the specified vehicle.
     *
     * `GET_VEHICLE_LOCK_ON_TARGET` (0x4A557117)
     */
    get lockOnTarget(): Vehicle | undefined;
    /**
     * `GET_VEHICLE_NUMBER_PLATE_TEXT` (0xE8522D58)
     */
    get numberPlateText(): string;
    /**
     * SET_VEHICLE_NUMBER_PLATE_TEXT
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_NUMBER_PLATE_TEXT](?\_0x95A88F0B409CDA47).**
     * @param plateText The text to set the plate to, 8 chars maximum
     *
     * `SET_VEHICLE_NUMBER_PLATE_TEXT` (0x400F9556)
     */
    set numberPlateText(plateText: string);
    /**
     * `GET_VEHICLE_NUMBER_PLATE_TEXT_INDEX` (0x499747B6)
     */
    get numberPlateTextIndex(): VehiclePlateIndicies | (number & {});
    /**
     * `GET_VEHICLE_PETROL_TANK_HEALTH` (0xE41595CE)
     */
    get petrolTankHealth(): number;
    /**
     * `GET_VEHICLE_RADIO_STATION_INDEX` (0x57037960)
     */
    get radioStationIndex(): number;
    /**
     * `GET_VEHICLE_ROOF_LIVERY` (0x872CF42)
     */
    get roofLivery(): number;
    /**
     * SET_VEHICLE_ALARM
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_ALARM](?\_0xCDE5E70C1DDB954C).**
     *
     * `SET_VEHICLE_ALARM` (0x24877D84)
     */
    setAlarm(state: boolean): this;
    /**
     * Sets the selected vehicle's colors to their default value (specific variant specified using the colorCombination parameter).
     * Range of possible values for colorCombination is currently unknown, I couldn't find where these values are stored either (Disquse's guess was vehicles.meta but I haven't seen it in there.)
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_COLOUR_COMBINATION](?\_0x33E8CD3322E2FE31).**
     * @param colorCombination One of the default color values of the vehicle.
     *
     * `SET_VEHICLE_COLOUR_COMBINATION` (0xA557AEAD)
     */
    setColourCombination(colorCombination: number): this;
    /**
     * colorPrimary & colorSecondary are the paint indexes for the vehicle.
     * For a list of valid paint indexes, view: pastebin.com/pwHci0xK
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_COLOURS](?\_0x4F1D4BE3A7F24601).**
     *
     * `SET_VEHICLE_COLOURS` (0x57F24253)
     */
    setColours(colorPrimary: number, colorSecondary: number): this;
    /**
     * ```
     * p1, p2, p3 are RGB values for color (255,0,0 for Red, ect)
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_CUSTOM_PRIMARY_COLOUR](?\_0x7141766F91D15BEA).**
     *
     * `SET_VEHICLE_CUSTOM_PRIMARY_COLOUR` (0x8DF9F9BC)
     */
    setCustomPrimaryColour(r_: number, g: number, b: number): this;
    /**
     * ```
     * p1, p2, p3 are RGB values for color (255,0,0 for Red, ect)
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_CUSTOM_SECONDARY_COLOUR](?\_0x36CED73BFED89754).**
     *
     * `SET_VEHICLE_CUSTOM_SECONDARY_COLOUR` (0x9D77259E)
     */
    setCustomSecondaryColour(r_: number, g: number, b: number): this;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_DOOR_BROKEN](?\_0xD4D4F6A4AB575A33).**
     *
     * `SET_VEHICLE_DOOR_BROKEN` (0x8147FEA7)
     */
    setDoorBroken(doorIndex: number, deleteDoor: boolean): this;
    /**
     * Locks the doors of a specified vehicle to a defined lock state, affecting how players and NPCs can interact with the vehicle.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * ```cpp
     * enum eVehicleLockState {
     * // No specific lock state, vehicle behaves according to the game's default settings.
     * VEHICLELOCK_NONE = 0,
     * // Vehicle is fully unlocked, allowing free entry by players and NPCs.
     * VEHICLELOCK_UNLOCKED = 1,
     * // Vehicle is locked, preventing entry by players and NPCs.
     * VEHICLELOCK_LOCKED = 2,
     * // Vehicle locks out only players, allowing NPCs to enter.
     * VEHICLELOCK_LOCKOUT_PLAYER_ONLY = 3,
     * // Vehicle is locked once a player enters, preventing others from entering.
     * VEHICLELOCK_LOCKED_PLAYER_INSIDE = 4,
     * // Vehicle starts in a locked state, but may be unlocked through game events.
     * VEHICLELOCK_LOCKED_INITIALLY = 5,
     * // Forces the vehicle's doors to shut and lock.
     * VEHICLELOCK_FORCE_SHUT_DOORS = 6,
     * // Vehicle is locked but can still be damaged.
     * VEHICLELOCK_LOCKED_BUT_CAN_BE_DAMAGED = 7,
     * // Vehicle is locked, but its trunk/boot remains unlocked.
     * VEHICLELOCK_LOCKED_BUT_BOOT_UNLOCKED = 8,
     * // Vehicle is locked and does not allow passengers, except for the driver.
     * VEHICLELOCK_LOCKED_NO_PASSENGERS = 9,
     * // Vehicle is completely locked, preventing entry entirely, even if previously inside.
     * VEHICLELOCK_CANNOT_ENTER = 10
     * };
     * ```
     *
     * **This is the server-side RPC native equivalent of the client native [SET_VEHICLE_DOORS_LOCKED](?\_0xB664292EAECF7FA6).**
     * @param doorLockStatus The lock state to apply to the vehicle's doors, see `eVehicleLockState`.
     *
     * `SET_VEHICLE_DOORS_LOCKED` (0x4CDD35D0)
     */
    setDoorsLocked(doorLockStatus: VehicleLockState | (number & {})): this;
    /**
     * `GET_VEHICLE_STEERING_ANGLE` (0x1382FCEA)
     */
    get steeringAngle(): number;
    /**
     * TASK_EVERYONE_LEAVE_VEHICLE
     *
     * **This is the server-side RPC native equivalent of the client native [TASK_EVERYONE_LEAVE_VEHICLE](?\_0x7F93691AB4B92272).**
     *
     * `TASK_EVERYONE_LEAVE_VEHICLE` (0xC1971F30)
     */
    taskEveryoneLeave(): this;
    /**
     * `GET_THRUSTER_SIDE_RCS_THROTTLE` (0x1C939E87)
     */
    get thrusterSideRcsThrottle(): number;
    /**
     * `GET_THRUSTER_THROTTLE` (0x94E24C96)
     */
    get thrusterThrottle(): number;
    /**
     * `GET_VEHICLE_TOTAL_REPAIRS` (0x9963D5F9)
     */
    get totalRepairs(): number;
    /**
     * `GET_TRAIN_BACKWARD_CARRIAGE` (0x456E34A)
     */
    get trainBackwardCarriage(): number;
    /**
     * `GET_TRAIN_CARRIAGE_ENGINE` (0x95070FA)
     */
    get trainCarriageEngine(): number;
    /**
     * `GET_TRAIN_CARRIAGE_INDEX` (0x4B8285CF)
     */
    get trainCarriageIndex(): number;
    /**
     * Gets the trains desired speed.
     *
     * `GET_TRAIN_CRUISE_SPEED` (0xA4921EF5)
     */
    get trainCruiseSpeed(): number;
    /**
     * Gets the direction the train is facing
     *
     * `GET_TRAIN_DIRECTION` (0x8DAF79B6)
     */
    get trainDirection(): boolean;
    /**
     * `GET_TRAIN_FORWARD_CARRIAGE` (0x24DC88D9)
     */
    get trainForwardCarriage(): number;
    /**
     * `GET_TRAIN_STATE` (0x81B50033)
     */
    get trainState(): number;
    /**
     * `GET_TRAIN_TRACK_INDEX` (0x9AA339D)
     */
    get trainTrackIndex(): number;
    /**
     * Returns the type of the passed vehicle.
     *
     * For client scripts, reference the more detailed [GET_VEHICLE_TYPE_RAW](#\_0xDE73BC10) native.
     *
     * ### Vehicle types
     *
     * *   automobile
     * *   bike
     * *   boat
     * *   heli
     * *   plane
     * *   submarine
     * *   trailer
     * *   train
     *
     * `GET_VEHICLE_TYPE` (0xA273060E)
     */
    get vehicleType(): string;
    /**
     * `GET_VEHICLE_WHEEL_TYPE` (0xDA58D7AE)
     */
    get wheelType(): VehicleWheelType | (number & {});
    /**
     * `GET_VEHICLE_WINDOW_TINT` (0x13D53892)
     */
    get windowTint(): WindowTints | (number & {});
    /** Raw version: immediate CREATE_VEHICLE_SERVER_SETTER; the entity exists at once but has no owner yet. */
    static createRaw(model: ModelLike, position: Position, heading?: number, options?: VehicleCreateOptions): Vehicle | undefined;
    /** Creates the vehicle (server setter) then waits for `readyAsync()` (exists + network owner). Never yields. */
    static createAsync(model: ModelLike, position: Position, heading?: number, options?: VehicleCreateOptions): Promise<Vehicle>;
    /** Creates a ped in a seat of the vehicle (CREATE_PED_INSIDE_VEHICLE) then waits for `readyAsync()`. Seat: -1 driver (default), 0 front passenger, 1 and up the back seats. */
    createPedInsideAsync(model: ModelLike, seat?: number, options?: PedInsideOptions): Promise<Ped>;
}
