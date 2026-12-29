import type { AimFlag } from "../../shared/enums/AimFlag.js";
import type { AnchorPoints } from "../../shared/enums/AnchorPoints.js";
import type { ApplyForceTypes } from "../../shared/enums/ApplyForceTypes.js";
import type { AudAnimalMood } from "../../shared/enums/AudAnimalMood.js";
import type { AudAnimalType } from "../../shared/enums/AudAnimalType.js";
import type { AudDamageReason } from "../../shared/enums/AudDamageReason.js";
import type { AudVehiclePriority } from "../../shared/enums/AudVehiclePriority.js";
import type { BoatMissionFlags } from "../../shared/enums/BoatMissionFlags.js";
import type { CargobobHook } from "../../shared/enums/CargobobHook.js";
import type { CombatAttribute } from "../../shared/enums/CombatAttribute.js";
import type { CombatRange } from "../../shared/enums/CombatRange.js";
import type { DoorId } from "../../shared/enums/DoorId.js";
import type { DriveBehaviorFlags } from "../../shared/enums/DriveBehaviorFlags.js";
import type { DrivingMode } from "../../shared/enums/DrivingMode.js";
import type { FollowPointRouteMode } from "../../shared/enums/FollowPointRouteMode.js";
import type { HeadlightColors } from "../../shared/enums/HeadlightColors.js";
import type { HeliMissionFlags } from "../../shared/enums/HeliMissionFlags.js";
import type { IkPart } from "../../shared/enums/IkPart.js";
import type { IkTargetFlags } from "../../shared/enums/IkTargetFlags.js";
import type { NavScriptFlags } from "../../shared/enums/NavScriptFlags.js";
import type { ObjectPaintVariants } from "../../shared/enums/ObjectPaintVariants.js";
import type { PedBoneId } from "../../shared/enums/PedBoneId.js";
import type { PedCompFlags } from "../../shared/enums/PedCompFlags.js";
import type { PedConfigFlags } from "../../shared/enums/PedConfigFlags.js";
import type { PedDecorationZone } from "../../shared/enums/PedDecorationZone.js";
import type { PedType } from "../../shared/enums/PedType.js";
import type { PedVarComp } from "../../shared/enums/PedVarComp.js";
import type { PlaneDamageSection } from "../../shared/enums/PlaneDamageSection.js";
import type { PlayerSwitchType } from "../../shared/enums/PlayerSwitchType.js";
import type { RoofState } from "../../shared/enums/RoofState.js";
import type { RotationOrder } from "../../shared/enums/RotationOrder.js";
import type { ScriptedAnimFlags } from "../../shared/enums/ScriptedAnimFlags.js";
import type { SeatPosition } from "../../shared/enums/SeatPosition.js";
import type { SwitchFlags } from "../../shared/enums/SwitchFlags.js";
import type { TempAction } from "../../shared/enums/TempAction.js";
import type { TrafficlightOverrideMode } from "../../shared/enums/TrafficlightOverrideMode.js";
import type { VehicleDrivingFlags } from "../../shared/enums/VehicleDrivingFlags.js";
import type { VehicleHeadlightShadowFlags } from "../../shared/enums/VehicleHeadlightShadowFlags.js";
import type { VehicleLightSetting } from "../../shared/enums/VehicleLightSetting.js";
import type { VehicleLockState } from "../../shared/enums/VehicleLockState.js";
import type { VehicleMissionType } from "../../shared/enums/VehicleMissionType.js";
import type { VehicleModType } from "../../shared/enums/VehicleModType.js";
import type { VehiclePlateIndicies } from "../../shared/enums/VehiclePlateIndicies.js";
import type { VehiclePlateType } from "../../shared/enums/VehiclePlateType.js";
import type { VehicleType } from "../../shared/enums/VehicleType.js";
import type { VehicleWheelType } from "../../shared/enums/VehicleWheelType.js";
import type { VehicleWheels } from "../../shared/enums/VehicleWheels.js";
import type { WindowId } from "../../shared/enums/WindowId.js";
import type { WindowTints } from "../../shared/enums/WindowTints.js";
import { Handle } from "../../shared/handle.js";
import { type ModelLike } from "../../shared/model.js";
import { type StateBag } from "../../shared/states.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { type CreateOptions, type Position } from "../entity-kit.js";
import { type PedAppearance, type PedAppearanceGroup, type PedOutfit, type PedOutfitGroup } from "../ped-kit.js";
import { PedClothesProxy, PedFaceProxy, PedHairProxy, PedHeadBlendProxy, PedOverlaysProxy, PedPropsProxy, PedTattoosProxy, PedWeaponsProxy } from "../ped-proxy-kit.js";
import { type VehicleProperties, type VehiclePropertyGroup } from "../vehicle-kit.js";
import { VehicleColorsProxy, VehicleDamageProxy, VehicleExtrasProxy, VehicleModsProxy } from "../vehicle-proxy-kit.js";
import { Blip } from "./Blip.js";
import { Checkpoint } from "./Checkpoint.js";
import { Interior } from "./Interior.js";
import { Model } from "./Model.js";
import { PedGroup } from "./PedGroup.js";
import { Player } from "./Player.js";
import { Rope } from "./Rope.js";
export interface TeleportOptions {
    /** Put the entity on the ground under the position (its z then only guides the search). */
    ground?: boolean;
    /** Default: the w of a vector4, else unchanged. */
    heading?: number;
    /** Default 10000. */
    timeout?: number;
}
export declare class Entity extends Handle {
    static of(h: number): Entity | undefined;
    static is(v: unknown): v is Entity;
    toString(): string;
    /**
     * `ACTIVATE_PHYSICS` (0x710311ADF0E20730)
     */
    activatePhysics(): this;
    /**
     * Create a blip that by default is red (enemy), you can use [SET_BLIP_AS_FRIENDLY](#\_0xC6F43D0E) to make it blue (friend).\
     * Can be used for objects, vehicles and peds.
     *
     * Example of enemy:
     * ![enemy](https://i.imgur.com/fl78svv.png)
     * Example of friend:
     * ![friend](https://i.imgur.com/Q16ho5d.png)
     *
     * `ADD_BLIP_FOR_ENTITY` (0x5CDE92C702A8FCE7)
     */
    addBlip(): Blip | undefined;
    /**
     * ```
     * Example:
     * GRAPHICS::ADD_ENTITY_ICON(a_0, "MP_Arrow");
     * I tried this and nothing happened...
     * ```
     *
     * `ADD_ENTITY_ICON` (0x9CD43EEE12BF4DD0)
     */
    addIcon(icon: string): number;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Returns the memory address of an entity.
     *
     * This native is intended for singleplayer debugging, and may not be available during multiplayer.
     *
     * `GET_ENTITY_ADDRESS` (0x9A3144BC)
     */
    get address(): number;
    /**
     * ```
     * All found occurrences in b678d:
     * pastebin.com/ceu67jz8
     * ```
     *
     * `ADD_ENTITY_TO_AUDIO_MIX_GROUP` (0x153973AB99FE8980)
     */
    addToAudioMixGroup(groupName: string, fadeIn: number): this;
    /**
     * Adds an entity to a network synchronised scene.
     * @param netScene Which network scene to add this entity to (Returned by [`NETWORK_CREATE_SYNCHRONISED_SCENE`](#\_0x7CD6BC4C2BBDD526))
     * @param animDict Animation dictionary to play on this entity.
     * @param animName Animation clip from the dictionary to play on this entity.
     * @param blendIn Blend in speed of the animation. Default is `8.0`.
     * @param blendOut Blend out speed of the animation. Default is `-8.0`.
     * @param flag Synchronized scene flags. See [`NETWORK_ADD_PED_TO_SYNCHRONISED_SCENE`](#\_0x742A637471BCECD9) for more info.
     *
     * `NETWORK_ADD_ENTITY_TO_SYNCHRONISED_SCENE` (0xF2404D68CBC855FA)
     */
    addToSynchronisedScene(netScene: number, animDict: string, animName: string, blendIn: number, blendOut: number, flag: number): this;
    /**
     * Allows scripts to use attachment commands on entities (eg. [`ATTACH_ENTITY_TO_ENTITY`](#\_0x6B9BBD38AB0796DF)) that are not controlled by the client.
     *
     * **Note:** This is only local and does not affect entities on other machines. This is used by the ferris wheel script to sync players on carts.
     * @param toggle true/false.
     *
     * `NETWORK_ALLOW_REMOTE_ATTACHMENT_MODIFICATION` (0x267C78C60E806B9A)
     */
    allowRemoteAttachmentModification(toggle: boolean): this;
    /**
     * `GET_ENTITY_ALPHA` (0x5A47B3B5E63E94C6)
     */
    get alpha(): number;
    /**
     * Applies a force to the specified entity.
     *
     * ```cpp
     * enum eForceType
     * {
     *     MinForce = 0,
     *     MaxForceRot = 1,
     *     MinForce2 = 2,
     *     MaxForceRot2 = 3,
     *     ForceNoRot = 4,
     *     ForceRotPlusForce = 5
     * }
     * ```
     *
     * Research/documentation on the gtaforums can be found [here](https://gtaforums.com/topic/885669-precisely-define-object-physics/) and [here](https://gtaforums.com/topic/887362-apply-forces-and-momentums-to-entityobject/).
     * @param forceType Refer to `eForceType`
     * @param coords Force amount ()
     * @param off Rotation/offset force ()
     * @param boneIndex (Often 0) Entity bone index
     * @param isDirectionRel (Usually false) Vector defined in local (body-fixed) coordinate frame
     * @param ignoreUpVec (Usually true)
     * @param isForceRel (Usually true) When true, force gets multiplied with the objects mass and different objects will have the same acceleration
     * @param p12 (Usually false)
     * @param p13 (Usually true)
     *
     * `APPLY_FORCE_TO_ENTITY` (0xC5F68BE9613E2D18)
     */
    applyForce(forceType: ApplyForceTypes | (number & {}), coords: Vec3Like, off: Vec3Like, boneIndex: number, isDirectionRel: boolean, ignoreUpVec: boolean, isForceRel: boolean, p12: boolean, p13: boolean): this;
    /**
     * @param forceType Refer to [APPLY_FORCE_TO_ENTITY](#\_0xC5F68BE9613E2D18)
     *
     * `APPLY_FORCE_TO_ENTITY_CENTER_OF_MASS` (0x18FF00FC7EFF559E)
     */
    applyForceToCenterOfMass(forceType: number, coords: Vec3Like, p5: boolean, isDirectionRel: boolean, isForceRel: boolean, p8: boolean): this;
    /**
     * Returns entity's archetype name, if available.
     *
     * `GET_ENTITY_ARCHETYPE_NAME` (0x47B870F5)
     */
    get archetypeName(): string;
    /**
     * `ATTACH_ENTITY_BONE_TO_ENTITY_BONE` (0x5C48B75732C8456C)
     */
    attachBoneToEntityBone(entity2: Entity | number, entityBone: number, entityBone2: number, p4: boolean, p5: boolean): this;
    /**
     * `ATTACH_ENTITY_BONE_TO_ENTITY_BONE_PHYSICALLY` (0xFD1695C5D3B05439)
     */
    attachBoneToEntityBonePhysically(entity2: Entity | number, entityBone: number, entityBone2: number, p4: boolean, p5: boolean): this;
    /**
     * `GET_ENTITY_ATTACHED_TO` (0x48C2BED9180FE123)
     */
    get attachedTo(): Entity | undefined;
    /**
     * Attach an entity to the specified entity.
     * @param entity2 Entity to attach `entity1` with.
     * @param boneIndex This is different to boneID, use ['GET_PED_BONE_INDEX'](#\_0x3F428D08BE5AAE31) to get the index from the ID. use the index for attaching to specific bones. `entity1` will be attached to the center of `entity2` if bone index given doesn't correspond to bone indexes for that entity type.
     * @param pos -axis offset from the center of `entity2`.
     * @param rot -axis rotation.
     * @param p9 Unknown. Does not seem to have any effect.
     * @param useSoftPinning If set to false attached entity will not detach when fixed.
     * @param collision Controls collision between the two entities (FALSE disables collision).
     * @param isPed Pitch doesnt work when false and roll will only work on negative numbers (only peds)
     * @param rotationOrder The order in which the rotation is applied. See [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9)
     * @param syncRot If false it ignores entity rotation.
     *
     * `ATTACH_ENTITY_TO_ENTITY` (0x6B9BBD38AB0796DF)
     */
    attachToEntity(entity2: Entity | number, boneIndex: number, pos: Vec3Like, rot: Vec3Like, p9: boolean, useSoftPinning: boolean, collision: boolean, isPed: boolean, rotationOrder: RotationOrder | (number & {}), syncRot: boolean): this;
    /**
     * ```
     * breakForce is the amount of force required to break the bond.
     * p14 - is always 1 in scripts
     * p15 - is 1 or 0 in scripts - unknown what it does
     * p16 - controls collision between the two entities (FALSE disables collision).
     * p17 - do not teleport entity to be attached to the position of the bone Index of the target entity (if 1, entity will not be teleported to target bone)
     * p18 - is always 2 in scripts.
     * ```
     *
     * `ATTACH_ENTITY_TO_ENTITY_PHYSICALLY` (0xC3675780C92F90F9)
     */
    attachToEntityPhysically(entity2: Entity | number, boneIndex1: number, boneIndex2: number, pos1: Vec3Like, pos2: Vec3Like, rot: Vec3Like, breakForce: number, fixedRot: boolean, p15: boolean, collision: boolean, teleport: boolean, p18: number): this;
    /**
     * ```
     * Might be more appropriate in AUDIO?
     * ```
     *
     * `ATTACH_TV_AUDIO_TO_ENTITY` (0x845BAD77CC770633)
     */
    attachTvAudio(): this;
    /**
     * ```
     * Returns the Blip handle of given Entity.
     * ```
     *
     * `GET_BLIP_FROM_ENTITY` (0xBC8DBDCA2436F7E8)
     */
    get blip(): Blip | undefined;
    /**
     * `GET_ENTITY_BONE_COUNT` (0xB328DCC3A3AA401B)
     */
    get boneCount(): number;
    /**
     * `BREAK_ENTITY_GLASS` (0x2E648D16F6E308F3)
     */
    breakGlass(p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number, p10: boolean): this;
    /**
     * `GET_ENTITY_CAN_BE_DAMAGED` (0xD95CC5D2AB15A09F)
     */
    get canBeDamaged(): boolean;
    /**
     * `CELL_CAM_IS_CHAR_VISIBLE_NO_FACE_CHECK` (0x439E9BC95B7E7FBE)
     */
    cellCamIsCharVisibleNoFaceCheck(): boolean;
    /**
     * `GET_CGOFFSET` (0x8214A4B5A7A33612)
     */
    get cgoffset(): Vector3;
    /**
     * `SET_CGOFFSET` (0xD8FA3908D7B86904)
     */
    set cgoffset(coords: Vec3Like);
    /**
     * Immediately removes entity from an interior. Like sets entity to `limbo` room.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `CLEAR_INTERIOR_FOR_ENTITY` (0x85D5422B2039A70D)
     */
    clearInterior(): this;
    /**
     * This native **could affect** the arguments of the `CEventNetworkEntityDamage` game event, by clearing the damaging entity before the event is fired.
     *
     * `CLEAR_ENTITY_LAST_DAMAGE_ENTITY` (0xA72CD9CA74A5ECBA)
     */
    clearLastDamageEntity(): this;
    /**
     * `CLEAR_ENTITY_LAST_WEAPON_DAMAGE` (0xAC678E40BE7C74D2)
     */
    clearLastWeaponDamage(): this;
    /**
     * `CLEAR_ROOM_FOR_ENTITY` (0xB365FC0C4E27FFA7)
     */
    clearRoom(): this;
    /**
     * `GET_ENTITY_COLLISION_DISABLED` (0xCCF1E97BEFDAE480)
     */
    get collisionDisabled(): boolean;
    /**
     * `GET_COLLISION_NORMAL_OF_LAST_HIT_FOR_ENTITY` (0xE465D4AB7CA6AE72)
     */
    get collisionNormalOfLastHit(): Vector3;
    /**
     * `NETWORK_CONCEAL_ENTITY` (0x1632BE0AC1E62876)
     */
    conceal(toggle: boolean): this;
    /**
     * `CREATE_FORCED_OBJECT` (0x150E808B375A385A)
     */
    static createForcedObject(coords: Vec3Like, p3: number, modelHash: ModelLike, p5: boolean): void;
    /**
     * ```
     * p5 = sets as true in scripts
     * Same as the comment for CREATE_MODEL_SWAP unless for some reason p5 affects it this only works with objects as well.
     * Network players do not see changes done with this.
     * ```
     *
     * `CREATE_MODEL_HIDE` (0x8A97BCA30A0CE478)
     */
    static createModelHide(coords: Vec3Like, radius: number, model: ModelLike, p5: boolean): void;
    /**
     * `CREATE_MODEL_HIDE_EXCLUDING_SCRIPT_OBJECTS` (0x3A52AE588830BF7F)
     */
    static createModelHideExcludingScriptObjects(coords: Vec3Like, radius: number, model: ModelLike, p5: boolean): void;
    /**
     * ```
     * Only works with objects!
     * Network players do not see changes done with this.
     * ```
     *
     * `CREATE_MODEL_SWAP` (0x92C47782FDA8B2A3)
     */
    static createModelSwap(coords: Vec3Like, radius: number, originalModel: number | string, newModel: number | string, p6: boolean): void;
    /**
     * ```
     * Returns whether or not the specified property is set for the entity.
     * ```
     *
     * `DECOR_EXIST_ON` (0x05661B80A8C9165F)
     */
    decorExistOn(propertyName: string): boolean;
    /**
     * `DECOR_GET_BOOL` (0xDACE671663F2F5DB)
     */
    decorGetBool(propertyName: string): boolean;
    /**
     * `DECOR_GET_FLOAT` (0x6524A2F114706F43)
     */
    decorGetFloat(propertyName: string): number;
    /**
     * `DECOR_GET_INT` (0xA06C969B02A97298)
     */
    decorGetInt(propertyName: string): number;
    /**
     * `DECOR_REMOVE` (0x00EE9F297C738720)
     */
    decorRemove(propertyName: string): boolean;
    /**
     * ```
     * This function sets metadata of type bool to specified entity.
     * ```
     *
     * `DECOR_SET_BOOL` (0x6B1E8E2ED1335B71)
     */
    decorSetBool(propertyName: string, value: boolean): boolean;
    /**
     * `DECOR_SET_FLOAT` (0x211AB1DD8D0F363A)
     */
    decorSetFloat(propertyName: string, value: number): boolean;
    /**
     * ```
     * Sets property to int.
     * ```
     *
     * `DECOR_SET_INT` (0x0CE3AA5E1CA19E10)
     */
    decorSetInt(propertyName: string, value: number): boolean;
    /**
     * `DECOR_SET_TIME` (0x95AED7B8E39ECAA4)
     */
    decorSetTime(propertyName: string, timestamp: number): boolean;
    /**
     * Delete the specified entity, and invalidate the passed handle (i.e., the in/out argument).
     * You might want to check if the entity exists before with [DOES_ENTITY_EXIST](#\_0x7239B21A38F536BA).
     *
     * `DELETE_ENTITY` (0xAE3CBE5BF394C9C9)
     */
    delete(): void;
    /**
     * @param dynamic Set to `true` to keep velocity after detaching
     *
     * `DETACH_ENTITY` (0x961AC54BF0613F5D)
     */
    detach(dynamic: boolean, collision: boolean): this;
    /**
     * `DISABLE_CAM_COLLISION_FOR_ENTITY` (0x2AED6301F67007D5)
     */
    disableCamCollision(): this;
    /**
     * `DISABLE_CAM_COLLISION_FOR_OBJECT` (0x49482F9FCD825AAA)
     */
    disableCamCollisionForObject(): this;
    /**
     * `DOES_ENTITY_BELONG_TO_THIS_SCRIPT` (0xDDE6DF5AE89981D2)
     */
    doesBelongToThisScript(p2: boolean): boolean;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `DOES_ENTITY_HAVE_ANIM_DIRECTOR` (0x2158E81A6AF65EA9)
     */
    get doesHaveAnimDirector(): boolean;
    /**
     * `DOES_ENTITY_HAVE_DRAWABLE` (0x060D6E96F8B8E48D)
     */
    get doesHaveDrawable(): boolean;
    /**
     * `DOES_ENTITY_HAVE_PHYSICS` (0xDA95EA3317CC5064)
     */
    get doesHavePhysics(): boolean;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `DOES_ENTITY_HAVE_SKELETON_DATA` (0x764EB96874EFFDC1)
     */
    get doesHaveSkeletonData(): boolean;
    /**
     * ```
     * ENABLE_*
     * ```
     *
     * `ENABLE_ENTITY_UNK` (0x6CE177D014502E8A)
     */
    enableUnk(): this;
    /**
     * Internal function for ensuring an entity has a state bag.
     *
     * `ENSURE_ENTITY_STATE_BAG` (0x3BB78F05)
     */
    ensureStateBag(): this;
    /**
     * This native is not implemented.
     *
     * `EXPERIMENTAL_LOAD_CLONE_CREATE` (0xD2CB95A3)
     */
    static experimentalLoadCloneCreate(data: string, objectId: number, tree: string): Entity | undefined;
    /**
     * This native is not implemented.
     *
     * `EXPERIMENTAL_LOAD_CLONE_SYNC` (0x6BC189AC)
     */
    experimentalLoadCloneSync(data: string): this;
    /**
     * This native is not implemented.
     *
     * `EXPERIMENTAL_SAVE_CLONE_CREATE` (0x9D65CAD2)
     */
    experimentalSaveCloneCreate(): string;
    /**
     * This native is not implemented.
     *
     * `EXPERIMENTAL_SAVE_CLONE_SYNC` (0x38D19210)
     */
    experimentalSaveCloneSync(): string;
    /**
     * ```
     * normal - transition like when your coming out of LSC
     * slow - transition like when you walk into a mission
     * ```
     *
     * `NETWORK_FADE_OUT_ENTITY` (0xDE564951F95E09ED)
     */
    fadeOut(normal: boolean, slow: boolean): this;
    /**
     * ```
     * In the script "player_scene_t_bbfight.c4":
     * "if (ENTITY::FIND_ANIM_EVENT_PHASE(&l_16E, &l_19F[v_4/*16*\/], v_9, &v_A, &v_B))"
     * -- &l_16E (p0) is requested as an anim dictionary earlier in the script.
     * -- &l_19F[v_4/*16*\/] (p1) is used in other natives in the script as the "animation" param.
     * -- v_9 (p2) is instantiated as "victim_fall"; I'm guessing that's another anim
     * --v_A and v_B (p3 & p4) are both set as -1.0, but v_A is used immediately after this native for:
     * "if (v_A < ENTITY::GET_ENTITY_ANIM_CURRENT_TIME(...))"
     * Both v_A and v_B are seemingly used to contain both Vector3's and floats, so I can't say what either really is other than that they are both output parameters. p4 looks more like a *Vector3 though
     * -alphazolam
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `FIND_ANIM_EVENT_PHASE` (0x07F1BE2BCCAA27A7)
     */
    static findAnimEventPhase(animDictionary: string, animName: string, p2: string): [result: boolean, p3: number, p4: number];
    /**
     * `FIND_FIRST_OBJECT` (0xFAA6CB5D)
     */
    findFirstObject(): number;
    /**
     * `FIND_FIRST_PED` (0xFB012961)
     */
    findFirstPed(): number;
    /**
     * `FIND_FIRST_PICKUP` (0x3FF9D340)
     */
    findFirstPickup(): number;
    /**
     * `FIND_FIRST_VEHICLE` (0x15E55694)
     */
    findFirstVehicle(): number;
    /**
     * ```
     * Finds the vehicle that is carrying this entity with a handler frame.
     * The model of the entity must be prop_contr_03b_ld or the function will return 0.
     * ```
     *
     * `FIND_VEHICLE_CARRYING_THIS_ENTITY` (0x375E7FC44F21C8AB)
     */
    findVehicleCarryingThis(): Vehicle | undefined;
    /**
     * ```
     * Based on carmod_shop script decompile this takes a vehicle parameter. It is called when repair is done on initial enter.
     * ```
     *
     * `FORCE_ENTITY_AI_AND_ANIMATION_UPDATE` (0x40FDEDB72F8293B2)
     */
    forceAiAndAnimationUpdate(): this;
    /**
     * ```
     * Forces the particular room in an interior to load incase not teleporting into the portal.
     * ```
     *
     * `FORCE_ROOM_FOR_ENTITY` (0x52923C4710DD9907)
     */
    forceRoom(interior: Interior | number, roomHashKey: number | string): this;
    /**
     * ```
     * Gets the entity's forward vector.
     * ```
     *
     * `GET_ENTITY_FORWARD_VECTOR` (0x0A794A5A57F8DF91)
     */
    get forwardVector(): Vector3;
    /**
     * ```
     * Gets the X-component of the entity's forward vector.
     * ```
     *
     * `GET_ENTITY_FORWARD_X` (0x8BB4EF4214E0E6D5)
     */
    get forwardX(): number;
    /**
     * ```
     * Gets the Y-component of the entity's forward vector.
     * ```
     *
     * `GET_ENTITY_FORWARD_Y` (0x866A4A5FAE349510)
     */
    get forwardY(): number;
    /**
     * Freezes or unfreezes an entity preventing its coordinates to change by the player if set to `true`. You can still change the entity position using [`SET_ENTITY_COORDS`](#\_0x06843DA7060A026B).
     * @param toggle Freeze or unfreeze entity.
     *
     * `FREEZE_ENTITY_POSITION` (0x428CA6DBD1094446)
     */
    freeze(toggle: boolean): this;
    /**
     * ```
     * Returns a float value representing animation's current playtime with respect to its total playtime. This value increasing in a range from [0 to 1] and wrap back to 0 when it reach 1.
     * Example:
     * 0.000000 - mark the starting of animation.
     * 0.500000 - mark the midpoint of the animation.
     * 1.000000 - mark the end of animation.
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `GET_ENTITY_ANIM_CURRENT_TIME` (0x346D81500D088F42)
     */
    getAnimCurrentTime(animDict: string, animName: string): number;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `GET_ANIM_DURATION` (0xFEDDF04D62B8D790)
     */
    static getAnimDuration(animDict: string, animName: string): number;
    /**
     * ```
     * Returns a float value representing animation's total playtime in milliseconds.
     * Example:
     * GET_ENTITY_ANIM_TOTAL_TIME(PLAYER_ID(),"amb@world_human_yoga@female@base","base_b")
     * return 20800.000000
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `GET_ENTITY_ANIM_TOTAL_TIME` (0x50BD2730B191E360)
     */
    getAnimTotalTime(animDict: string, animName: string): number;
    /**
     * ```
     * Returns the index of the bone. If the bone was not found, -1 will be returned.
     * list:
     * pastebin.com/D7JMnX1g
     * BoneNames:
     * 	chassis,
     * 	windscreen,
     * 	seat_pside_r,
     * 	seat_dside_r,
     * 	bodyshell,
     * 	suspension_lm,
     * 	suspension_lr,
     * 	platelight,
     * 	attach_female,
     * 	attach_male,
     * 	bonnet,
     * 	boot,
     * 	chassis_dummy,	//Center of the dummy
     * 	chassis_Control,	//Not found yet
     * 	door_dside_f,	//Door left, front
     * 	door_dside_r,	//Door left, back
     * 	door_pside_f,	//Door right, front
     * 	door_pside_r,	//Door right, back
     * 	Gun_GripR,
     * 	windscreen_f,
     * 	platelight,	//Position where the light above the numberplate is located
     * 	VFX_Emitter,
     * 	window_lf,	//Window left, front
     * 	window_lr,	//Window left, back
     * 	window_rf,	//Window right, front
     * 	window_rr,	//Window right, back
     * 	engine,	//Position of the engine
     * 	gun_ammo,
     * 	ROPE_ATTATCH,	//Not misspelled. In script "finale_heist2b.c4".
     * 	wheel_lf,	//Wheel left, front
     * 	wheel_lr,	//Wheel left, back
     * 	wheel_rf,	//Wheel right, front
     * 	wheel_rr,	//Wheel right, back
     * 	exhaust,	//Exhaust. shows only the position of the stock-exhaust
     * 	overheat,	//A position on the engine(not exactly sure, how to name it)
     * [...]
     *
     * `GET_ENTITY_BONE_INDEX_BY_NAME` (0xFB71170B7E76ACBA)
     */
    getBoneIndexByName(boneName: string): number;
    /**
     * ```
     * Gets the world rotation of the specified bone of the specified entity.
     * This native is used in casinoroulette.c but I don't know yet what is the difference with _GET_ENTITY_BONE_ROTATION
     * ```
     *
     * `GET_ENTITY_BONE_POSITION_2` (0x46F8696933A63C9B)
     */
    getBonePosition2(boneIndex: number): Vector3;
    /**
     * ```
     * Gets the world rotation of the specified bone of the specified entity.
     * ```
     *
     * `GET_ENTITY_BONE_ROTATION` (0xCE6294A232D03786)
     */
    getBoneRotation(boneIndex: number): Vector3;
    /**
     * Gets the local rotation of the specified bone of the specified entity.
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `GET_ENTITY_BONE_ROTATION_LOCAL` (0xBD8D32550E5CEBFE)
     */
    getBoneRotationLocal(boneIndex: number): Vector3;
    /**
     * Gets the current coordinates (world position) for a specified entity.
     * @param alive Unused by the game, potentially used by debug builds of GTA in order to assert whether or not an entity was alive.
     *
     * `GET_ENTITY_COORDS` (0x3FEF770D40960D5A)
     */
    getCoords(alive: boolean): Vector3;
    /**
     * Get the local entity handle of the given network id
     *
     * Through this native you can get back the entity that you previously converted to netid with [NetworkGetNetworkIdFromEntity](#\_0x9E35DAB6) or with the `ToNet` natives
     * @param netId the network id of the entity
     *
     * `NETWORK_GET_ENTITY_FROM_NETWORK_ID` (0xCE4E5D9B0A4FF560)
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
     * `GET_HASH_NAME_FOR_COMPONENT` (0x0368B3A838070348)
     */
    getHashNameForComponent(componentId: number, drawableVariant: number, textureVariant: number): number;
    /**
     * `GET_HASH_NAME_FOR_PROP` (0x5D6160275CAEC8DD)
     */
    getHashNameForProp(componentId: number, propIndex: number, propTextureIndex: number): number;
    /**
     * `GET_ENTITY_HEIGHT` (0x5A504562485944DD)
     */
    getHeight(coords: Vec3Like, atTop: boolean, inWorldCoords: boolean): number;
    /**
     * Returns the handle of a cutscene entity, can be ped
     * @param cutsceneEntName I.E MP\_1, MP\_4, Michael, Trevor
     * @param modelHash Not strictly neccasary, can get 0
     *
     * `GET_ENTITY_INDEX_OF_CUTSCENE_ENTITY` (0x0A2E9FDB9A8C62F6)
     */
    static getIndexOfCutsceneEntity(cutsceneEntName: string, modelHash: ModelLike): Entity | undefined;
    /**
     * `GET_ENTITY_INDEX_OF_REGISTERED_ENTITY` (0xC0741A26499654CD)
     */
    static getIndexOfRegisteredEntity(cutsceneEntName: string, modelHash: ModelLike): Entity | undefined;
    /**
     * ```
     * Returns a handle to the first entity within the a circle spawned inside the 2 points from a radius.
     * ```
     * @param explosionType See [`ADD_EXPLOSION`](#\_0xE3AD2BDBAEE269AC).
     *
     * `GET_ENTITY_INSIDE_EXPLOSION_AREA` (0x14BA4BA137AF6CEC)
     */
    static getInsideExplosionArea(explosionType: number, coords1: Vec3Like, coords2: Vec3Like, radius: number): Entity | undefined;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `GET_ENTITY_INSIDE_EXPLOSION_SPHERE` (0xB3CD51E3DB86F176)
     */
    static getInsideExplosionSphere(explosionType: number, coords: Vec3Like, radius: number): Entity | undefined;
    /**
     * Retrieves the map data and entity handles from a specific entity.
     * This function supports SDK infrastructure and is not intended to be used directly from your code.
     *
     * `GET_ENTITY_MAPDATA_OWNER` (0xF6B815C5)
     */
    getMapdataOwner(): [result: boolean, mapdataHandle: number, entityHandle: number];
    /**
     * `GET_ENTITY_MATRIX` (0xECB2FC7235A7D137)
     */
    getMatrix(): [forwardVector: Vector3, rightVector: Vector3, upVector: Vector3, position: Vector3];
    /**
     * `GET_NEAREST_PLAYER_TO_ENTITY_ON_TEAM` (0x4DC9A62F844D9337)
     */
    getNearestPlayerToOnTeam(team: number): Player | undefined;
    /**
     * ```
     * Converts world coords (posX - Z) to coords relative to the entity
     * Example:
     * posX = 50
     * posY = 1000
     * posZ = 60
     * Entity's coords are: x=30, y=1000, z=60.
     * All three returned coords will then be in range of [-20,20] depending on rotation of the entity.
     * ```
     *
     * `GET_OFFSET_FROM_ENTITY_GIVEN_WORLD_COORDS` (0x2274BC1C4885E333)
     */
    getOffsetFromGivenWorldCoords(pos: Vec3Like): Vector3;
    /**
     * ```
     * Offset values are relative to the entity.
     * x = left/right
     * y = forward/backward
     * z = up/down
     * ```
     *
     * `GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS` (0x1899F328B0E12848)
     */
    getOffsetFromInWorldCoords(offset: Vec3Like): Vector3;
    /**
     * ```
     * GET_ENTITY_*
     *
     * Seems to return the handle of the entity's portable pickup.
     *
     * NativeDB Introduced: v1180
     * ```
     *
     * `GET_ENTITY_PICKUP` (0x1F922734E259BD26)
     */
    getPickup(modelHash: ModelLike): Entity | undefined;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `GET_ENTITY_PROOFS` (0xBE8CD9BE829BBEBF)
     */
    getProofs(): [result: boolean, bulletProof: boolean, fireProof: boolean, explosionProof: boolean, collisionProof: boolean, meleeProof: boolean, steamProof: boolean, p7: boolean, drownProof: boolean];
    /**
     * ```
     * w is the correct parameter name!
     * ```
     *
     * `GET_ENTITY_QUATERNION` (0x7B3703D2D32DFA18)
     */
    getQuaternion(): [x: number, y: number, z: number, w: number];
    /**
     * **NOTE**: What you use for rotationOrder when getting must be the same as rotationOrder when setting the rotation.
     *
     * ```cpp
     * enum eRotationOrder {
     *     // Rotate around the z-axis, then the y-axis and finally the x-axis.
     *     ROT_ZYX = 0,
     *     // Rotate around the y-axis, then the z-axis and finally the x-axis.
     *     ROT_YZX = 1,
     *     // Rotate around the z-axis, then the x-axis and finally the y-axis.
     *     ROT_ZXY = 2,
     *     // Rotate around the x-axis, then the z-axis and finally the y-axis.
     *     ROT_XZY = 3,
     *     // Rotate around the y-axis, then the x-axis and finally the z-axis.
     *     ROT_YXZ = 4,
     *     // Rotate around the x-axis, then the y-axis and finally the z-axis.
     *     ROT_XYZ = 5,
     * }
     * ```
     * @param rotationOrder The order yaw, pitch and roll is applied. Usually 2.
     *
     * `GET_ENTITY_ROTATION` (0xAFBD61CC738D9EB9)
     */
    getRotation(rotationOrder: RotationOrder | (number & {})): Vector3;
    /**
     * ```
     * All ambient entities in-world seem to have the same value for the second argument (Any *script), depending on when the scripthook was activated/re-activated. I've seen numbers from ~5 to almost 70 when the value was translated with to_string. The function return value seems to always be 0.
     * ```
     *
     * `GET_ENTITY_SCRIPT` (0xA6E9C38DB51D7748)
     */
    getScript(script: number): [result: string, script: number];
    /**
     * ```
     * Relative can be used for getting speed relative to the frame of the vehicle, to determine for example, if you are going in reverse (-y speed) or not (+y speed).
     * ```
     *
     * `GET_ENTITY_SPEED_VECTOR` (0x9A8D700A51CB7B0D)
     */
    getSpeedVector(relative: boolean): Vector3;
    /**
     * ```
     * Returns the coordinates of an entity-bone.
     * ```
     *
     * `GET_WORLD_POSITION_OF_ENTITY_BONE` (0x44A8FCB8ED227738)
     */
    getWorldPositionOfBone(boneIndex: number): Vector3;
    /**
     * ```
     * if (ENTITY::HAS_ANIM_EVENT_FIRED(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("CreateObject")))
     * ```
     *
     * `HAS_ANIM_EVENT_FIRED` (0xEAF4CD9EA3E7E922)
     */
    hasAnimEventFired(actionHash: number | string): boolean;
    /**
     * ```
     * P3 is always 3 as far as i cant tell
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `HAS_ENTITY_ANIM_FINISHED` (0x20B711662962B472)
     */
    hasAnimFinished(animDict: string, animName: string, p3: number): boolean;
    /**
     * `HAS_ENTITY_BEEN_DAMAGED_BY_ANY_OBJECT` (0x95EB9964FF5C5C65)
     */
    get hasBeenDamagedByAnyObject(): boolean;
    /**
     * `HAS_ENTITY_BEEN_DAMAGED_BY_ANY_PED` (0x605F5A140F202491)
     */
    get hasBeenDamagedByAnyPed(): boolean;
    /**
     * `HAS_ENTITY_BEEN_DAMAGED_BY_ANY_VEHICLE` (0xDFD5033FDBA0A9C8)
     */
    get hasBeenDamagedByAnyVehicle(): boolean;
    /**
     * @param damager The entity that caused the damage.
     * @param bCheckDamagerVehicle If the damager is driving a vehicle then check to see if the entity was damaged by the vehicle.
     *
     * `HAS_ENTITY_BEEN_DAMAGED_BY_ENTITY` (0xC86D67D52A707CF8)
     */
    hasBeenDamagedByEntity(damager: Entity | number, bCheckDamagerVehicle: boolean): boolean;
    /**
     * ```
     * It determines what weapons caused damage:
     * If you want to define only a specific weapon, second parameter=weapon hash code, third parameter=0
     * If you want to define any melee weapon, second parameter=0, third parameter=1.
     * If you want to identify any weapon (firearms, melee, rockets, etc.), second parameter=0, third parameter=2.
     * ```
     *
     * `HAS_ENTITY_BEEN_DAMAGED_BY_WEAPON` (0x131D401334815E94)
     */
    hasBeenDamagedByWeapon(weaponHash: number | string, weaponType: number): boolean;
    /**
     * `NETWORK_HAS_ENTITY_BEEN_REGISTERED_WITH_THIS_THREAD` (0xB07D3185E11657A5)
     */
    get hasBeenRegisteredWithThisThread(): boolean;
    /**
     * Checks if entity1 has a clear line of sight to entity2. So a simple raycast which if it collides with any of the given colliderTypes returns false.
     *
     * The direction of the check matters with for example bushes, so checking from inside to outside a bush with traceType 256 returns true, but the other way around returns false.
     * @param entity2 Entity to check to
     * @param flags A bit mask with bits 1, 2, 4, etc, relating to collider types (see: [START_EXPENSIVE_SYNCHRONOUS_SHAPE_TEST_LOS_PROBE](#\_0x377906D8A31E5586)). 17 is most common in GTA scripts.
     *
     * `HAS_ENTITY_CLEAR_LOS_TO_ENTITY` (0xFCDFF7B72D23A1AC)
     */
    hasClearLosToEntity(entity2: Entity | number, flags: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `HAS_ENTITY_CLEAR_LOS_TO_ENTITY_2` (0x394BDE2A7BBA031E)
     */
    hasClearLosToEntity2(entity2: Entity | number, traceType: number): number;
    /**
     * ```
     * Has the entity1 got a clear line of sight to the other entity2 from the direction entity1 is facing.
     * This is one of the most CPU demanding BOOL natives in the game; avoid calling this in things like nested for-loops
     * ```
     *
     * `HAS_ENTITY_CLEAR_LOS_TO_ENTITY_IN_FRONT` (0x0267D00AF114F17A)
     */
    hasClearLosToEntityInFront(entity2: Entity | number): boolean;
    /**
     * ```
     * Called on tick.
     * Tested with vehicles, returns true whenever the vehicle is touching any entity.
     * Note: for vehicles, the wheels can touch the ground and it will still return false, but if the body of the vehicle touches the ground, it will return true.
     * ```
     *
     * `HAS_ENTITY_COLLIDED_WITH_ANYTHING` (0x8BAD02F0368D9E14)
     */
    get hasCollidedWithAnything(): boolean;
    /**
     * `HAS_COLLISION_LOADED_AROUND_ENTITY` (0xE9676F61BC0B3321)
     */
    get hasCollisionLoadedAround(): boolean;
    /**
     * `NETWORK_HAS_CONTROL_OF_ENTITY` (0x01BF60A500E28887)
     */
    get hasControl(): boolean;
    /**
     * ```
     * Returns the heading of the entity in degrees. Also know as the "Yaw" of an entity.
     * ```
     *
     * `GET_ENTITY_HEADING` (0xE83D4F9BA2A38914)
     */
    get heading(): number;
    /**
     * Set the heading of an entity in degrees also known as "Yaw".
     * @param heading The heading in degrees.
     *
     * `SET_ENTITY_HEADING` (0x8E2530AA8ADA980E)
     */
    set heading(heading: number);
    /**
     * Gets the heading of the entity physics in degrees, which tends to be more accurate than just [`GET_ENTITY_HEADING`](#\_0xE83D4F9BA2A38914). This can be clearly seen while, for example, ragdolling a ped/player.
     *
     * `GET_ENTITY_HEADING_FROM_EULERS` (0x846BF6291198A71E)
     */
    get headingFromEulers(): number;
    /**
     * ```
     * Returns an integer value of entity's current health.
     * Example of range for ped:
     * - Player [0 to 200]
     * - Ped [100 to 200]
     * - Vehicle [0 to 1000]
     * - Object [0 to 1000]
     * Health is actually a float value but this native casts it to int.
     * In order to get the actual value, do:
     * float health = *(float *)(entityAddress + 0x280);
     * ```
     *
     * `GET_ENTITY_HEALTH` (0xEEF059FAD016D209)
     */
    get health(): number;
    /**
     * When setting health for a player ped, the game will clamp the health value to ensure it does not exceed the maximum health. This maximum health can be retrieved by calling [`GET_PED_MAX_HEALTH`](#\_0x4700A416E8324EF3). It can also be modified by calling [`SET_PED_MAX_HEALTH`](#\_0xF5F6378C4F3419D3).
     *
     * When setting the health for non-player peds or entities, the maximum health will be increased if the new health value exceeds the current maximum.
     *
     * Default health for male peds is `200`, for female peds it is `175`.
     *
     * ### Added parameters
     *
     * *   **inflictor**: The handle for the entity that caused the damage.
     * @param health The health we should set this entity to.
     *
     * `SET_ENTITY_HEALTH` (0x6B76DC1F3AE6E6A3)
     */
    set health(health: number);
    /**
     * ```
     * Return height (z-dimension) above ground.
     * Example: The pilot in a titan plane is 1.844176 above ground.
     * How can i convert it to meters?
     * Everything seems to be in meters, probably this too.
     * ```
     *
     * `GET_ENTITY_HEIGHT_ABOVE_GROUND` (0x1DD55701034110E5)
     */
    get heightAboveGround(): number;
    /**
     * ```
     * Returns the handle of the interior that the entity is in. Returns 0 if outside.
     * ```
     *
     * `GET_INTERIOR_FROM_ENTITY` (0x2107BA504071A6BB)
     */
    get interior(): Interior | undefined;
    /**
     * `IS_ENTITY_A_MISSION_ENTITY` (0x0A7B270912999B3C)
     */
    get isAMissionEntity(): boolean;
    /**
     * `IS_AN_ENTITY` (0x731EC8A916BD11A1)
     */
    static isAn(handle: number): boolean;
    /**
     * `IS_ENTITY_AN_OBJECT` (0x8D68C8FD0FACA94E)
     */
    get isAnObject(): boolean;
    /**
     * `IS_ENTITY_A_PED` (0x524AC5ECEA15343E)
     */
    get isAPed(): boolean;
    /**
     * ```
     * Checks if entity is within x/y/zSize distance of x/y/z.
     * Last three are unknown ints, almost always p7 = 0, p8 = 1, p9 = 0
     * ```
     *
     * `IS_ENTITY_AT_COORD` (0x20B60995556D004F)
     */
    isAtCoord(pos: Vec3Like, size: Vec3Like, p7: boolean, p8: boolean, p9: number): boolean;
    /**
     * ```
     * Checks if entity1 is within the box defined by x/y/zSize of entity2.
     * Last three parameters are almost alwasy p5 = 0, p6 = 1, p7 = 0
     * ```
     *
     * `IS_ENTITY_AT_ENTITY` (0x751B70C3D034E187)
     */
    isAtEntity(entity2: Entity | number, size: Vec3Like, p5: boolean, p6: boolean, p7: number): boolean;
    /**
     * `IS_ENTITY_ATTACHED` (0xB346476EF1A64897)
     */
    get isAttached(): boolean;
    /**
     * `IS_ENTITY_ATTACHED_TO_ANY_OBJECT` (0xCF511840CEEDE0CC)
     */
    get isAttachedToAnyObject(): boolean;
    /**
     * `IS_ENTITY_ATTACHED_TO_ANY_PED` (0xB1632E9A5F988D11)
     */
    get isAttachedToAnyPed(): boolean;
    /**
     * `IS_ENTITY_ATTACHED_TO_ANY_VEHICLE` (0x26AA915AD89BFB4B)
     */
    get isAttachedToAnyVehicle(): boolean;
    /**
     * `IS_ENTITY_ATTACHED_TO_ENTITY` (0xEFBE71898A993728)
     */
    isAttachedToEntity(to: Entity | number): boolean;
    /**
     * `IS_ENTITY_A_VEHICLE` (0x6AC7003FA6E5575E)
     */
    get isAVehicle(): boolean;
    /**
     * Note: This only works for vehicles, which appears to be a bug (since the setter *does* work for every entity type and the name is 99% correct).
     *
     * `NETWORK_IS_ENTITY_CONCEALED` (0x71302EC70689052A)
     */
    get isConcealed(): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: BOOL p1
     * ```
     *
     * `IS_ENTITY_DEAD` (0x5F9532F3B5CC2551)
     */
    get isDead(): boolean;
    /**
     * `NETWORK_IS_ENTITY_FADING` (0x422F32CC7E56ABAD)
     */
    get isFading(): boolean;
    /**
     * `IS_ENTITY_FOCUS` (0x2DDFF3FB9075D747)
     */
    get isFocus(): boolean;
    /**
     * `IS_ENTITY_GHOSTED_TO_LOCAL_PLAYER` (0x21D04D7BC538C146)
     */
    get isGhostedToLocalPlayer(): boolean;
    /**
     * `IS_ENTITY_IN_AIR` (0x886E37EC497200B6)
     */
    get isInAir(): boolean;
    /**
     * p10 is some entity flag check, also used in [`IS_ENTITY_AT_ENTITY`](#\_0x751B70C3D034E187), [`IS_ENTITY_IN_AREA`](#\_0x54736AA40E271165) and [`IS_ENTITY_AT_COORD`](#\_0x20B60995556D004F).
     *
     * See [`IS_POINT_IN_ANGLED_AREA`](#\_0x2A70BAE8883E4C81) for the definition of an angled area.
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     * @param debug a debug flag invoking functions in the same path as `DRAW_MARKER`
     * @param includez If true, include the Z dimension when doing the height check; otherwise the query becomes two-dimensional
     *
     * `IS_ENTITY_IN_ANGLED_AREA` (0x51210CED3DA1C78A)
     */
    isInAngledArea(coords1: Vec3Like, coords2: Vec3Like, width: number, debug: boolean, includez: boolean, p10: number): boolean;
    /**
     * `IS_ENTITY_IN_AREA` (0x54736AA40E271165)
     */
    isInArea(coords1: Vec3Like, coords2: Vec3Like, p7: boolean, p8: boolean, p9: number): boolean;
    /**
     * `IS_ENTITY_IN_WATER` (0xCFB0A0D8EDD145A3)
     */
    get isInWater(): boolean;
    /**
     * `IS_ENTITY_IN_ZONE` (0xB6463CF6AF527071)
     */
    isInZone(zone: string): boolean;
    /**
     * `NETWORK_GET_ENTITY_IS_LOCAL` (0x0991549DE4D64762)
     */
    get isLocal(): boolean;
    /**
     * `NETWORK_GET_ENTITY_IS_NETWORKED` (0xC7827959479DCC78)
     */
    get isNetworked(): boolean;
    /**
     * `IS_ENTITY_OCCLUDED` (0xE31C2C72B8692B64)
     */
    get isOccluded(): boolean;
    /**
     * `IS_ENTITY_ON_FIRE` (0x28D3FED7190D3A0B)
     */
    get isOnFire(): boolean;
    /**
     * Determines whether the screen position of the specified entity is within the 2D bounds of the screen.
     *
     * This native will not check if the entity is not visible due to being occluded (for example, behind a wall). To check if a entity is on screen and is not occluded, use [IS_ENTITY_OCCLUDED](#\_0xE31C2C72B8692B64).
     *
     * `IS_ENTITY_ON_SCREEN` (0xE659E47AF827484B)
     */
    get isOnScreen(): boolean;
    /**
     * See also [`IS_SCRIPTED_SCENARIO_PED_USING_CONDITIONAL_ANIM`](#\_0x6EC47A344923E1ED)
     *
     * ```
     * Taken from ENTITY::IS_ENTITY_PLAYING_ANIM(PLAYER::PLAYER_PED_ID(), "creatures@shark@move", "attack_player", 3)
     * p4 is always 3 in the scripts.
     * taskFlag:
     * 2 - Check synchronized scene
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `IS_ENTITY_PLAYING_ANIM` (0x1F0B79228E461EC9)
     */
    isPlayingAnim(animDict: string, animName: string, taskFlag: number): boolean;
    /**
     * A getter for [FREEZE_ENTITY_POSITION](#\_0x428CA6DBD1094446).
     *
     * `IS_ENTITY_POSITION_FROZEN` (0xEDBE6ADD)
     */
    get isPositionFrozen(): boolean;
    /**
     * ```
     * A static ped will not react to natives like "APPLY_FORCE_TO_ENTITY" or "SET_ENTITY_VELOCITY" and oftentimes will not react to task-natives like "AI::TASK_COMBAT_PED". The only way I know of to make one of these peds react is to ragdoll them (or sometimes to use CLEAR_PED_TASKS_IMMEDIATELY(). Static peds include almost all far-away peds, beach-combers, peds in certain scenarios, peds crossing a crosswalk, peds walking to get back into their cars, and others. If anyone knows how to make a ped non-static without ragdolling them, please edit this with the solution.
     * ^ Attach a phCollider to the ped.
     * ```
     *
     * `IS_ENTITY_STATIC` (0x1218E6886D3D8327)
     */
    get isStatic(): boolean;
    /**
     * `IS_ENTITY_TOUCHING_ENTITY` (0x17FFC1B2BA35A494)
     */
    isTouchingEntity(targetEntity: Entity | number): boolean;
    /**
     * `IS_ENTITY_TOUCHING_MODEL` (0x0F42323798A58C8C)
     */
    isTouchingModel(modelHash: ModelLike): boolean;
    /**
     * `IS_ENTITY_UPRIGHT` (0x5333F526F6AB19AA)
     */
    isUpright(angle: number): boolean;
    /**
     * `IS_ENTITY_UPSIDEDOWN` (0x1DBD58820FA61D71)
     */
    get isUpsidedown(): boolean;
    /**
     * `IS_ENTITY_VISIBLE` (0x47D6F43D77935C75)
     */
    get isVisible(): boolean;
    /**
     * `IS_ENTITY_VISIBLE_TO_SCRIPT` (0xD796CB5BA8F20E32)
     */
    get isVisibleToScript(): boolean;
    /**
     * `IS_ENTITY_WAITING_FOR_WORLD_COLLISION` (0xD05BFF0C0A12C68F)
     */
    get isWaitingForWorldCollision(): boolean;
    /**
     * ```
     * Seems to do the exact same as INTERIOR::GET_ROOM_KEY_FROM_ENTITY
     * ```
     *
     * `GET_KEY_FOR_ENTITY_IN_ROOM` (0x399685DB942336BC)
     */
    get keyForInRoom(): number;
    /**
     * `GET_LAST_MATERIAL_HIT_BY_ENTITY` (0x5C3D0A935F535C4C)
     */
    get lastMaterialHit(): number;
    /**
     * ```
     * Used by NetBlender
     * ```
     *
     * `NETWORK_GET_LAST_VELOCITY_RECEIVED` (0x33DE49EDF4DDE77A)
     */
    get lastVelocityReceived(): Vector3;
    /**
     * ```
     * Returns the LOD distance of an entity.
     * ```
     *
     * `GET_ENTITY_LOD_DIST` (0x4159C2762B5791D6)
     */
    get lodDist(): number;
    /**
     * ```
     * LOD distance can be 0 to 0xFFFF (higher values will result in 0xFFFF) as it is actually stored as a 16-bit value (aka uint16_t).
     * ```
     *
     * `SET_ENTITY_LOD_DIST` (0x5927F96A78577363)
     */
    set lodDist(value: number);
    /**
     * ```
     * Return an integer value of entity's maximum health.
     * Example:
     * - Player = 200
     * ```
     *
     * `GET_ENTITY_MAX_HEALTH` (0x15D757606D170C3C)
     */
    get maxHealth(): number;
    /**
     * ```
     * For instance: ENTITY::SET_ENTITY_MAX_HEALTH(PLAYER::PLAYER_PED_ID(), 200); // director_mode.c4: 67849
     * ```
     *
     * `SET_ENTITY_MAX_HEALTH` (0x166E7CF68597D8B5)
     */
    set maxHealth(value: number);
    /**
     * Returns the model hash from an entity.
     *
     * `GET_ENTITY_MODEL` (0x9F47B058362C84B5)
     */
    get model(): Model;
    /**
     * `GET_NEAREST_PLAYER_TO_ENTITY` (0x7196842CB375CDB3)
     */
    get nearestPlayer(): Player | undefined;
    /**
     * `NETWORK_GET_ENTITY_NET_SCRIPT_ID` (0x815F18AD865F057F)
     */
    get netScriptId(): number;
    /**
     * ```
     * gets the entity id of a network id
     * ```
     *
     * `NET_TO_ENT` (0xBFFEAB45A9A9094A)
     */
    static netToEnt(netHandle: number): Entity | undefined;
    /**
     * Fade the given entity back in, usually used after the entity has been faded out with [NETWORK_FADE_OUT_ENTITY](#\_0xDE564951F95E09ED)
     *
     * When used on a entity which isn't invisible or faded out then the native will still work, it will just instanly make the ped invisible before fading in.
     *
     * **Additional Parameters**:
     *
     * *   **flash**: If set to true the entity will flash while fading in.
     * @param bNetwork When set to true the fade in will be networked.
     *
     * `NETWORK_FADE_IN_ENTITY` (0x1F4ED342ACEFE62D)
     */
    networkFadeIn(bNetwork: boolean): this;
    /**
     * Get the network id of the given entity
     *
     * An entity network id represents a given entity for other clients, it's a handle shared between clients, can be reconverted to a client entity handle.\
     * These (entity network IDs) can and will be reused, the network id will not change.
     * If you need to refer to an entity across machines (clients, or the server), you should use its network id.
     *
     * Read more at [Network and local IDs](https://docs.fivem.net/docs/scripting-manual/networking/ids/)
     *
     * `NETWORK_GET_NETWORK_ID_FROM_ENTITY` (0xA11700682F3AD45C)
     */
    get networkId(): number;
    /**
     * ```
     * Simply returns whatever is passed to it (Regardless of whether the handle is valid or not).
     * ```
     *
     * `GET_OBJECT_INDEX_FROM_ENTITY_INDEX` (0xD7E3B9735C0F89D6)
     */
    get objectIndexFromIndex(): Prop | undefined;
    /**
     * `NETWORK_OVERRIDE_COORDS_AND_HEADING` (0xA7E30DE9272B6D49)
     */
    overrideCoordsAndHeading(coords: Vec3Like, heading: number): this;
    /**
     * Returns the owner ID of the specified entity.
     *
     * `NETWORK_GET_ENTITY_OWNER` (0x526FEE31)
     */
    get owner(): number;
    /**
     * ```
     * Simply returns whatever is passed to it (Regardless of whether the handle is valid or not).
     * ```
     *
     * `GET_PED_INDEX_FROM_ENTITY_INDEX` (0x04A2A40C73395041)
     */
    get pedIndexFromIndex(): Ped | undefined;
    /**
     * `GET_ENTITY_PITCH` (0xD45DC2893621E1FE)
     */
    get pitch(): number;
    /**
     * ```
     * delta and bitset are guessed fields. They are based on the fact that most of the calls have 0 or nil field types passed in.
     * The only time bitset has a value is 0x4000 and the only time delta has a value is during stealth with usually <1.0f values.
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `PLAY_ENTITY_ANIM` (0x7FB218262B810701)
     */
    playAnim(animName: string, animDict: string, p3: number, loop: boolean, stayInAnim: boolean, p6: boolean, delta: number, bitset: number): boolean;
    /**
     * ```
     * p4 and p7 are usually 1000.0f.
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `PLAY_SYNCHRONIZED_ENTITY_ANIM` (0xC77720A12FE14A86)
     */
    playSynchronizedAnim(syncedScene: number, animation: string, propName: string, p4: number, p5: number, p6: number, p7: number): boolean;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `PLAY_SYNCHRONIZED_MAP_ENTITY_ANIM` (0xB9C54555ED30FBC4)
     */
    static playSynchronizedMapAnim(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p8: number, p9: number, p10: number, p11: number): [result: boolean, p6: number, p7: number];
    /**
     * A population type, from the following enum: https://alloc8or.re/gta5/doc/enums/ePopulationType.txt
     *
     * `GET_ENTITY_POPULATION_TYPE` (0xF6F5161F4534EDFF)
     */
    get populationType(): number;
    /**
     * Entity position. Assigning calls SET_ENTITY_COORDS without flags (alive/dead/ragdoll/clearArea = false); use setCoords for the flags.
     *
     * Gets the current coordinates (world position) for a specified entity.
     *
     * `GET_ENTITY_COORDS` (0x3FEF770D40960D5A)
     */
    get position(): Vector3;
    /**
     * Sets the coordinates (world position) for a specified entity, offset by the radius of the entity on the Z axis.
     * @param pos The X coordinate. / The Y coordinate. / The Z coordinate, ground level.
     *
     * `SET_ENTITY_COORDS` (0x06843DA7060A026B)
     */
    set position(pos: Vec3Like);
    /**
     * ```
     * Called to update entity attachments.
     * ```
     *
     * `PROCESS_ENTITY_ATTACHMENTS` (0xF4080490ADC51C6F)
     */
    processAttachments(): this;
    /**
     * `NETWORK_REGISTER_ENTITY_AS_NETWORKED` (0x06FAACD625D80CAA)
     */
    registerAsNetworked(): this;
    /**
     * This can only be run once [`CAN_REQUEST_ASSETS_FOR_CUTSCENE_ENTITY`](#\_0xB56BBBCC2955D9CB) is true, but can be run before [`HAS_CUTSCENE_LOADED`](#\_0xC59F528E9AB9F339)
     * @param cutsceneEntName cHandle of cutscene entity, i.e Michael, MP\_1, MP\_4, Lamar
     * @param modelHash Not strictly neccasary, often 0 in R\* scripts
     * @param p4 0 for SP, 64 for MP seemingly
     *
     * `REGISTER_ENTITY_FOR_CUTSCENE` (0xE40C1C56DF95C2E8)
     */
    registerForCutscene(cutsceneEntName: string, p2: number, modelHash: ModelLike, p4: number): this;
    /**
     * Invalidates the entity handle passed by removing the fwScriptGuid from the entity. This should be used when receiving an
     * ambient entity from shape testing natives, but can also be used for other natives returning an 'irrelevant' entity handle.
     *
     * `RELEASE_SCRIPT_GUID_FROM_ENTITY` (0x2B3334BCA57CD799)
     */
    releaseScriptGuid(): this;
    /**
     * ```
     * Used in am_mp_property_ext and am_mp_property_int
     * ```
     *
     * ```
     * NativeDB Added Parameter 2: Ped ped
     * ```
     *
     * `REMOVE_ALL_STICKY_BOMBS_FROM_ENTITY` (0x715135F4B82AC90D)
     */
    removeAllStickyBombs(): this;
    /**
     * `REMOVE_FORCED_OBJECT` (0x61B6775E83C0DB6F)
     */
    static removeForcedObject(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * Removes an entity from its current mix group.
     * @param fadeOut Defaults to 0.0
     *
     * `REMOVE_ENTITY_FROM_AUDIO_MIX_GROUP` (0x18EB48CFC41F2EA0)
     */
    removeFromAudioMixGroup(fadeOut: number): this;
    /**
     * p5 requires more research. See also [`CREATE_MODEL_HIDE`](#\_0x8A97BCA30A0CE478) and [`CREATE_MODEL_SWAP`](#\_0x92C47782FDA8B2A3).
     *
     * Network players do not see changes done with this.
     * @param radius The radius specified in gta units
     * @param model The model that you want to make visible
     *
     * `REMOVE_MODEL_HIDE` (0xD9E3006FB3CBD765)
     */
    static removeModelHide(coords: Vec3Like, radius: number, model: ModelLike, p5: boolean): void;
    /**
     * `REMOVE_MODEL_SWAP` (0x033C0F9A64E229AE)
     */
    static removeModelSwap(coords: Vec3Like, radius: number, originalModel: number | string, newModel: number | string, p6: boolean): void;
    /**
     * `REMOVE_PARTICLE_FX_FROM_ENTITY` (0xB8FEAEEBCC127425)
     */
    removeParticleFx(): this;
    /**
     * `NETWORK_REQUEST_CONTROL_OF_ENTITY` (0xB69317BF5E782347)
     */
    requestControl(): boolean;
    /**
     * `REQUEST_WEAPON_HIGH_DETAIL_MODEL` (0x48164DBB970AC3F0)
     */
    requestWeaponHighDetailModel(): this;
    /**
     * `RESET_ENTITY_ALPHA` (0x9B1E824FFBB7027A)
     */
    resetAlpha(): this;
    /**
     * ```
     * Displays the current ROLL axis of the entity [-180.0000/180.0000+]
     * (Sideways Roll) such as a vehicle tipped on its side
     * ```
     *
     * `GET_ENTITY_ROLL` (0x831E0242595560DF)
     */
    get roll(): number;
    /**
     * ```
     * Gets the room hash key from the room that the specified entity is in. Each room in every interior has a unique key. Returns 0 if the entity is outside.
     * ```
     *
     * `GET_ROOM_KEY_FROM_ENTITY` (0x47C2A06D4F5F424B)
     */
    get roomKey(): number;
    /**
     * `GET_ENTITY_ROTATION_VELOCITY` (0x213B91045D09B983)
     */
    get rotationVelocity(): Vector3;
    /**
     * Gets the selected entity at the current mouse cursor position, and changes the current selection depth. This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param hitFlags A bit mask of entity types to match.
     * @param precise Whether to do a *precise* test, i.e. of visual coordinates, too.
     *
     * `SELECT_ENTITY_AT_CURSOR` (0x3DD8130F)
     */
    static selectAtCursor(hitFlags: number, precise: boolean): Entity | undefined;
    /**
     * Gets the selected entity at the specified mouse cursor position, and changes the current selection depth. This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param fracX Mouse cursor X fraction.
     * @param fracY Mouse cursor Y fraction.
     * @param hitFlags A bit mask of entity types to match.
     * @param precise Whether to do a *precise* test, i.e. of visual coordinates, too.
     *
     * `SELECT_ENTITY_AT_POS` (0xAFE8D405)
     */
    static selectAtPos(fracX: number, fracY: number, hitFlags: number, precise: boolean): Entity | undefined;
    /**
     * This native sets the entity's alpha level.
     * @param alphaLevel The alpha level ranges from 0 to 255, but changes occur every 20% (every 51).
     * @param skin Whether or not to change the alpha of the entity's skin.
     *
     * `SET_ENTITY_ALPHA` (0x44A0870B7E92D7C0)
     */
    setAlpha(alphaLevel: number, skin: boolean): this;
    /**
     * `SET_ENTITY_ALWAYS_PRERENDER` (0xACAD101E1FB66689)
     */
    setAlwaysPrerender(toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_ENTITY_ANGULAR_VELOCITY` (0x8339643499D1222E)
     */
    setAngularVelocity(coords: Vec3Like): this;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `SET_ENTITY_ANIM_CURRENT_TIME` (0x4487C259F0F70977)
     */
    setAnimCurrentTime(animDictionary: string, animName: string, time: number): this;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_ANIM_PHASE` (0xDDF3CB5A0A4C0B49)
     */
    setAnimPhase(p1: number, p2: number, p3: boolean): this;
    /**
     * `SET_ENTITY_ANIM_SPEED` (0x28D1A16553C51776)
     */
    setAnimSpeed(animDictionary: string, animName: string, speedMultiplier: number): this;
    /**
     * Assigns an existing entity to be owned by the current script. If the entity was not owned by a script yet, this also means the entity will remain persistent until released.
     *
     * Note that this is not needed right after creating an entity as a script-created entity will automatically be assigned.
     * @param scriptHostObject Whether or not to assign script info to this entity, if set to false the entity will only be protected from despawning locally.
     * @param bGrabFromOtherScript Changes the entity so it's owned by the current script if the entity is already a mission entity. This will only work on entities the machine has control of (non-remote entities).
     *
     * `SET_ENTITY_AS_MISSION_ENTITY` (0xAD738C3085FE7E11)
     */
    setAsMissionEntity(scriptHostObject: boolean, bGrabFromOtherScript: boolean): this;
    /**
     * ```
     * Marks the specified entity (ped, vehicle or object) as no longer needed.
     * Entities marked as no longer needed, will be deleted as the engine sees fit.
     * ```
     *
     * `SET_ENTITY_AS_NO_LONGER_NEEDED` (0xB736A491E64A32CF)
     */
    setAsNoLongerNeeded(): this;
    /**
     * `SET_CAN_AUTO_VAULT_ON_ENTITY` (0xE12ABE5E3A389A6C)
     */
    setCanAutoVault(toggle: boolean): this;
    /**
     * `SET_ENTITY_CAN_BE_DAMAGED` (0x1760FFA8AB074D66)
     */
    setCanBeDamaged(toggle: boolean): this;
    /**
     * `SET_ENTITY_CAN_BE_DAMAGED_BY_RELATIONSHIP_GROUP` (0xE22D8FDE858B8119)
     */
    setCanBeDamagedByRelationshipGroup(bCanBeDamaged: boolean, relGroup: number): this;
    /**
     * ```
     * Sets whether the entity can be targeted without being in line-of-sight.
     * ```
     *
     * `SET_ENTITY_CAN_BE_TARGETED_WITHOUT_LOS` (0xD3997889736FD899)
     */
    setCanBeTargetedWithoutLos(toggle: boolean): this;
    /**
     * `NETWORK_SET_ENTITY_CAN_BLEND` (0xD830567D88A1E873)
     */
    setCanBlend(toggle: boolean): this;
    /**
     * `SET_CAN_CLIMB_ON_ENTITY` (0xA80AE305E0A3044F)
     */
    setCanClimb(toggle: boolean): this;
    /**
     * `SET_CG_AT_BOUNDCENTER` (0xBE520D9761FF811F)
     */
    setCgAtBoundcenter(): this;
    /**
     * ```
     * True means it can be deleted by the engine when switching lobbies/missions/etc, false means the script is expected to clean it up.
     * ```
     *
     * `SET_ENTITY_CLEANUP_BY_ENGINE` (0x3910051CCECDB00C)
     */
    setCleanupByEngine(toggle: boolean): this;
    /**
     * `SET_ENTITY_COLLISION` (0x1A9205C1B9EE827F)
     */
    setCollision(toggle: boolean, keepPhysics: boolean): this;
    /**
     * `SET_ENTITY_COMPLETELY_DISABLE_COLLISION` (0x9EBC85ED0FFFE51C)
     */
    setCompletelyDisableCollision(toggle: boolean, keepPhysics: boolean): this;
    /**
     * Sets the coordinates (world position) for a specified entity, offset by the radius of the entity on the Z axis.
     * @param pos The X coordinate. / The Y coordinate. / The Z coordinate, ground level.
     * @param alive Unused by the game, potentially used by debug builds of GTA in order to assert whether or not an entity was alive.
     * @param deadFlag Whether to disable physics for dead peds, too, and not just living peds.
     * @param ragdollFlag A special flag used for ragdolling peds.
     * @param clearArea Whether to clear any entities in the target area.
     *
     * `SET_ENTITY_COORDS` (0x06843DA7060A026B)
     */
    setCoords(pos: Vec3Like, alive: boolean, deadFlag: boolean, ragdollFlag: boolean, clearArea: boolean): this;
    /**
     * Teleports an entity to specified coordinates directly, with options to maintain certain behaviors post-teleportation.
     *
     * **Note**:
     *
     * *   This native allows precise placement of entities without the usual adjustments for collision or interaction with the environment that may occur with other teleportation natives.
     * *   The `keepTasks` and `keepIK` parameters are specifically useful for maintaining the current state of a ped, ensuring actions or animations are not abruptly stopped due to the teleportation.
     * *   Setting `doWarp` to `false` is useful when simulating continuous movement or when the entity should interact with its immediate surroundings upon arrival.
     * @param coords coordinate for the new position.
     * @param keepTasks If `true`, the tasks currently assigned to the ped are not removed upon teleportation. Applies only to peds.
     * @param keepIK If `true`, the Inverse Kinematics (IK) on the ped are not reset upon teleportation. Applies only to peds.
     * @param doWarp If `false`, the entity will maintain continuous motion and will not clear contacts nor create space for itself upon teleportation.
     *
     * `SET_ENTITY_COORDS_NO_OFFSET` (0x239A3351AC1DA385)
     */
    setCoordsNoOffset(coords: Vec3Like, keepTasks: boolean, keepIK: boolean, doWarp: boolean): this;
    /**
     * `SET_ENTITY_COORDS_WITHOUT_PLANTS_RESET` (0x621873ECE1178967)
     */
    setCoordsWithoutPlantsReset(pos: Vec3Like, alive: boolean, deadFlag: boolean, ragdollFlag: boolean, clearArea: boolean): this;
    /**
     * `SET_DAMPING` (0xEEA3B200A6FEB65B)
     */
    setDamping(vertex: number, value: number): this;
    /**
     * ```
     * SET_ENTITY_*
     * ```
     *
     * `SET_ENTITY_DECALS_DISABLED` (0x2C2E3DC128F44309)
     */
    setDecalsDisabled(p1: boolean): this;
    /**
     * Draws an outline around a given entity. This function supports SDK infrastructure and is not intended to be used directly from your code.
     * @param enabled Whether or not to draw an outline.
     *
     * `SET_ENTITY_DRAW_OUTLINE` (0x76180407)
     */
    setDrawOutline(enabled: boolean): this;
    /**
     * `SET_ENTITY_DYNAMIC` (0x1718DE8E3F2823CA)
     */
    setDynamic(toggle: boolean): this;
    /**
     * ```
     * It seems to make the entity's coords mark the point from which LOD-distances are measured. In my testing, setting a vehicle as the focus entity and moving that vehicle more than 300 distance units away from the player will make the level of detail around the player go down drastically (shadows disappear, textures go extremely low res, etc). The player seems to be the default focus entity.
     * ```
     *
     * `SET_FOCUS_ENTITY` (0x198F77705FA0931D)
     */
    setFocus(): this;
    /**
     * ```
     * p6 & p7 - possibly length or time
     * ```
     *
     * `SET_GAMEPLAY_ENTITY_HINT` (0x189E955A8313E298)
     */
    setGameplayHint(offset: Vec3Like, p4: boolean, p5: number, p6: number, p7: number, p8: number): this;
    /**
     * `NETWORK_SET_ENTITY_GHOSTED_WITH_OWNER` (0x4BA166079D658ED4)
     */
    setGhostedWithOwner(p1: boolean): this;
    /**
     * `SET_ENTITY_HAS_GRAVITY` (0x4A4722448F18EEF5)
     */
    setHasGravity(toggle: boolean): this;
    /**
     * `SET_ENTITY_ICON_COLOR` (0x1D5F595CCAE2E238)
     */
    setIconColor(red: number, green: number, blue: number, alpha: number): this;
    /**
     * `SET_ENTITY_ICON_VISIBILITY` (0xE0E8BEECCA96BA31)
     */
    setIconVisibility(toggle: boolean): this;
    /**
     * ```
     * Sets a ped or an object totally invincible. It doesn't take any kind of damage. Peds will not ragdoll on explosions and the tazer animation won't apply either.
     * If you use this for a ped and you want Ragdoll to stay enabled, then do:
     * *(DWORD *)(pedAddress + 0x188) |= (1 << 9);
     * Use this if you want to get the invincibility status:
     * 	bool IsPedInvincible(Ped ped)
     * 	{
     * auto addr = getScriptHandleBaseAddress(ped);
     * if (addr)
     * {
     * 	DWORD flag = *(DWORD *)(addr + 0x188);
     * 	return ((flag & (1 << 8)) != 0) || ((flag & (1 << 9)) != 0);
     * }
     * return false;
     * 	}
     * ```
     *
     * `SET_ENTITY_INVINCIBLE` (0x3882114BDE571AD4)
     */
    setInvincible(toggle: boolean): this;
    /**
     * ```
     * if set to true other network players can't see it
     * if set to false other network player can see it
     * =========================================
     * ^^ I attempted this by grabbing an object with GET_ENTITY_PLAYER_IS_FREE_AIMING_AT and setting this naive no matter the toggle he could still see it.
     * pc or last gen?
     * ^^ last-gen
     * ```
     *
     * `NETWORK_SET_ENTITY_INVISIBLE_TO_NETWORK` (0xF1CA12B18AEF5298)
     */
    setInvisibleToNetwork(toggle: boolean): this;
    /**
     * `SET_ENTITY_IS_TARGET_PRIORITY` (0xEA02E132F5C68722)
     */
    setIsTargetPriority(p1: boolean, p2: number): this;
    /**
     * `SET_ENTITY_LIGHTS` (0x7CFBA6A80BDF3874)
     */
    setLights(toggle: boolean): this;
    /**
     * Loads collision grid for an entity spawned outside of a player's loaded area. This allows peds to execute tasks rather than sit dormant because of a lack of a physics grid.
     *
     * Certainly not the main usage of this native but when set to true for a Vehicle, it will prevent the vehicle to explode if it is spawned far away from the player.
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `SET_ENTITY_LOAD_COLLISION_FLAG` (0x0DC7CABAB1E9B67E)
     */
    setLoadCollisionFlag(toggle: boolean): this;
    /**
     * Sets the provided entity not visible for yourself for the current frame.
     *
     * `SET_ENTITY_LOCALLY_INVISIBLE` (0xE135A9FF3F5D05D8)
     */
    setLocallyInvisible(): this;
    /**
     * Sets the provided entity visible for yourself for the current frame.
     *
     * `SET_ENTITY_LOCALLY_VISIBLE` (0x241E289B5C059EDC)
     */
    setLocallyVisible(): this;
    /**
     * Sets an entity's matrix. Arguments are in the same order as with GET_ENTITY_MATRIX.
     *
     * `SET_ENTITY_MATRIX` (0xFB0639B)
     */
    setMatrix(forward: Vec3Like, right: Vec3Like, up: Vec3Like, at: Vec3Like): this;
    /**
     * @param speed Speed in meters per second
     *
     * `SET_ENTITY_MAX_SPEED` (0x0E46A3FCBDE2A1B1)
     */
    setMaxSpeed(speed: number): this;
    /**
     * `SET_ENTITY_MOTION_BLUR` (0x295D82A8559F9150)
     */
    setMotionBlur(toggle: boolean): this;
    /**
     * ```
     * Calling this function disables collision between two entities.
     * The importance of the order for entity1 and entity2 is unclear.
     * The third parameter, `thisFrame`, decides whether the collision is to be disabled until it is turned back on, or if it's just this frame.
     * ```
     *
     * `SET_ENTITY_NO_COLLISION_ENTITY` (0xA53ED5520C07654A)
     */
    setNoCollisionEntity(entity2: Entity | number, thisFrameOnly: boolean): this;
    /**
     * `SET_ENTITY_ONLY_DAMAGED_BY_PLAYER` (0x79F020FF9EDC0748)
     */
    setOnlyDamagedByPlayer(toggle: boolean): this;
    /**
     * `SET_ENTITY_ONLY_DAMAGED_BY_RELATIONSHIP_GROUP` (0x7022BD828FA0B082)
     */
    setOnlyDamagedByRelationshipGroup(p1: boolean, relationshipHash: number | string): this;
    /**
     * Configures an entity to either allow or prevent it from being picked up by Cargobobs.
     *
     * ```
     * NativeDB Introduced: v1180
     * ```
     * @param toggle A boolean value where `true` prevents the entity from being picked up by Cargobobs, and `false` allows it.
     *
     * `SET_PICK_UP_BY_CARGOBOB_DISABLED` (0xD7B80E7C3BEFC396)
     */
    setPickUpByCargobobDisabled(toggle: boolean): this;
    /**
     * ```
     * Enable / disable each type of damage.
     * --------------
     * p7 is to to '1' in am_mp_property_ext/int: entity::set_entity_proofs(uParam0->f_19, true, true, true, true, true, true, 1, true);
     * ```
     *
     * `SET_ENTITY_PROOFS` (0xFAEE099C6F890BB8)
     */
    setProofs(bulletProof: boolean, fireProof: boolean, explosionProof: boolean, collisionProof: boolean, meleeProof: boolean, steamProof: boolean, p7: boolean, drownProof: boolean): this;
    /**
     * `SET_ENTITY_PROOF_UNK` (0x15F944730C832252)
     */
    setProofUnk(toggle: boolean): this;
    /**
     * ```
     * w is the correct parameter name!
     * ```
     *
     * `SET_ENTITY_QUATERNION` (0x77B21BE7AC540F07)
     */
    setQuaternion(coords: Vec3Like, w: number): this;
    /**
     * `SET_ENTITY_RECORDS_COLLISIONS` (0x0A50A1EEDAD01E65)
     */
    setRecordsCollisions(toggle: boolean): this;
    /**
     * `SET_ENTITY_RENDER_SCORCHED` (0x730F5F8D3F0F2050)
     */
    setRenderScorched(toggle: boolean): this;
    /**
     * `SET_ENTITY_REQUIRES_MORE_EXPENSIVE_RIVER_CHECK` (0x694E00132F2823ED)
     */
    setRequiresMoreExpensiveRiverCheck(toggle: boolean): this;
    /**
     * Sets the rotation of a specified entity in the game world.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param pitch The pitch (X-axis) rotation in degrees.
     * @param roll The roll (Y-axis) rotation in degrees.
     * @param yaw The yaw (Z-axis) rotation in degrees.
     * @param rotationOrder Specifies the order in which yaw, pitch, and roll are applied, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9) for the available rotation orders.
     * @param bDeadCheck Usually set to `true`. Determines whether to check if the entity is dead before applying the rotation.
     *
     * `SET_ENTITY_ROTATION` (0x8524A8B0171D5E07)
     */
    setRotation(pitch: number, roll: number, yaw: number, rotationOrder: RotationOrder | (number & {}), bDeadCheck: boolean): this;
    /**
     * Changing traffic-lights will not change the behavior of NPCs.
     *
     * Example: [here](https://www.gtaforums.com/topic/830463-help-with-turning-lights-green-and-causing-peds-to-crash-into-each-other/#entry1068211340)
     *
     * ```cpp
     * enum eTrafficlightOverrideMode
     * {
     *     TLO_RED = 0,
     *     TLO_AMBER = 1,
     *     TLO_GREEN = 2,
     *     TLO_NONE = 3
     * }
     * ```
     *
     * `SET_ENTITY_TRAFFICLIGHT_OVERRIDE` (0x57C5DB656185EAC4)
     */
    setTrafficlightOverride(state: TrafficlightOverrideMode | (number & {})): this;
    /**
     * Toggle the visibility of a given entity.
     * @param toggle Whether or not the entity will be visible
     * @param unk Always 0 in scripts
     *
     * `SET_ENTITY_VISIBLE` (0xEA1C610A04DB6BBB)
     */
    setVisible(toggle: boolean, unk: boolean): this;
    /**
     * ```
     * SET_*
     * Only called within 1 script for x360. 'fm_mission_controller' and it used on an object.
     * Ran after these 2 natives,
     * set_object_targettable(uParam0, 0);
     * set_entity_invincible(uParam0, 1);
     * ```
     *
     * `SET_WAIT_FOR_COLLISIONS_BEFORE_PROBE` (0xDC6F8601FAF2E893)
     */
    setWaitForCollisionsBeforeProbe(toggle: boolean): this;
    /**
     * Get the speed of a entity.
     *
     * `GET_ENTITY_SPEED` (0xD5037BA82E12416F)
     */
    get speed(): number;
    /**
     * `START_ENTITY_FIRE` (0xF6A9D9708F6F23DF)
     */
    startFire(): number;
    /**
     * See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E) for flags.
     *
     * `START_SHAPE_TEST_BOUND` (0x37181417CE7C8900)
     */
    startShapeTestBound(flags1: number, flags2: number): number;
    /**
     * See [`START_SHAPE_TEST_LOS_PROBE`](#\_0x7EE9F5D83DD4F90E) for flags.
     *
     * `START_SHAPE_TEST_BOUNDING_BOX` (0x052837721A854EC7)
     */
    startShapeTestBoundingBox(flags1: number, flags2: number): number;
    /**
     * ```
     * RAGEPluginHook list: docs.ragepluginhook.net/html/62951c37-a440-478c-b389-c471230ddfc5.htm
     * ```
     *
     * `STOP_ENTITY_ANIM` (0x28004F88151E03E0)
     */
    stopAnim(animation: string, animGroup: string, p3: number): number;
    /**
     * `STOP_ENTITY_FIRE` (0x7F0DD2EBBB651AFF)
     */
    stopFire(): this;
    /**
     * ```
     * p1 sync task id?
     * ```
     *
     * `STOP_SYNCHRONIZED_ENTITY_ANIM` (0x43D3807C077261E3)
     */
    stopSynchronizedAnim(p1: number, p2: boolean): boolean;
    /**
     * `STOP_SYNCHRONIZED_MAP_ENTITY_ANIM` (0x11E79CAB7183B6F5)
     */
    static stopSynchronizedMapAnim(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): boolean;
    /**
     * ```
     * Get how much of the entity is submerged.  1.0f is whole entity.
     * ```
     *
     * `GET_ENTITY_SUBMERGED_LEVEL` (0xE81AFC1BC4CC41CE)
     */
    get submergedLevel(): number;
    /**
     * `TASK_GO_STRAIGHT_TO_COORD_RELATIVE_TO_ENTITY` (0x61E360B7E040D12E)
     */
    taskGoStraightToCoordRelativeToEntity(entity2: Entity | number, p2: number, p3: number, p4: number, p5: number, p6: number): this;
    /**
     * ```
     * The entity will move towards the target until time is over (duration) or get in target's range (distance). p5 and p6 are unknown, but you could leave p5 = 1073741824 or 100 or even 0 (didn't see any difference but on the decompiled scripts, they use 1073741824 mostly) and p6 = 0
     * Note: I've only tested it on entity -> ped and target -> vehicle. It could work differently on other entities, didn't try it yet.
     * Example: TASK::TASK_GO_TO_ENTITY(pedHandle, vehicleHandle, 5000, 4.0, 100, 1073741824, 0)
     * Ped will run towards the vehicle for 5 seconds and stop when time is over or when he gets 4 meters(?) around the vehicle (with duration = -1, the task duration will be ignored).
     * ```
     *
     * `TASK_GO_TO_ENTITY` (0x6A071245EB0D1882)
     */
    taskGoToEntity(target: Entity | number, duration: number, distance: number, speed: number, p5: number, p6: number): this;
    /**
     * `TASK_LOOK_AT_COORD` (0x6FA46612594F7973)
     */
    taskLookAtCoord(coords: Vec3Like, duration: number, p5: number, p6: number): this;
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
     * `TASK_SHOOT_AT_ENTITY` (0x08DA95E8298AE772)
     */
    taskShootAtEntity(target: Entity | number, duration: number, firingPattern: number | string): this;
    /**
     * ```
     * Returns:
     * 0 = no entity
     * 1 = ped
     * 2 = vehicle
     * 3 = object
     * ```
     *
     * `GET_ENTITY_TYPE` (0x8ACD366038D14505)
     */
    get type(): number;
    /**
     * `NETWORK_UNREGISTER_NETWORKED_ENTITY` (0x7368E683BB9038D6)
     */
    unregisterNetworked(): this;
    /**
     * `UPDATE_LIGHTS_ON_ENTITY` (0xDEADC0DEDEADC0DE)
     */
    updateLights(): this;
    /**
     * `GET_ENTITY_UPRIGHT_VALUE` (0x95EED5A694951F9F)
     */
    get uprightValue(): number;
    /**
     * `NETWORK_USE_LOGARITHMIC_BLENDING_THIS_FRAME` (0xCD71A4ECAB22709E)
     */
    useLogarithmicBlendingThisFrame(): this;
    /**
     * ```
     * Simply returns whatever is passed to it (Regardless of whether the handle is valid or not).
     * ```
     *
     * `GET_VEHICLE_INDEX_FROM_ENTITY_INDEX` (0x4B53F92932ADFAC0)
     */
    get vehicleIndexFromIndex(): Vehicle | undefined;
    /**
     * `GET_ENTITY_VELOCITY` (0x4805D2B1D8CF94A9)
     */
    get velocity(): Vector3;
    /**
     * ```
     * Note that the third parameter(denoted as z) is "up and down" with positive numbers encouraging upwards movement.
     * ```
     *
     * `SET_ENTITY_VELOCITY` (0x1C99BB7B6E96D16F)
     */
    set velocity(coords: Vec3Like);
    /**
     * `WOULD_ENTITY_BE_OCCLUDED` (0xEE5D2A122E09EC42)
     */
    static wouldBeOccluded(entityModelHash: number | string, coords: Vec3Like, p4: boolean): boolean;
    /** DOES_ENTITY_EXIST. Never raises, even on a deleted entity. */
    get exists(): boolean;
    /** Entity state bag (`entity:<netId>`, or `localEntity:<handle>` before the entity is networked). */
    get states(): StateBag;
    /** Alias of `states`. */
    get state(): StateBag;
    /** Resolves once the entity exists and, when networked, has its network id (a freshly created one may not yet). */
    readyAsync(timeoutMs?: number): Promise<this>;
    /** Requests network control until granted, resolves at once for a local entity. Rejects when the entity disappears. */
    takeControlAsync(timeoutMs?: number): Promise<this>;
    /** Requests the collision around the entity until it is loaded: use it after a teleport, before unfreezing the entity. */
    loadCollisionAsync(timeoutMs?: number): Promise<this>;
    /** Escape hatch: calls any native (including unnamed ones) with the handle as first argument. */
    invoke(hash: string, ...args: (string | number)[]): unknown;
    /**
     * Moves the entity, holding it frozen until the collision around it is loaded so it does not fall through the map.
     * This client must control the entity (the local player ped, or after `takeControlAsync`).
     */
    teleportAsync(position: Position, options?: TeleportOptions): Promise<this>;
}
export interface PropCreateOptions extends CreateOptions {
    /** Default true. */
    networked?: boolean;
    /** Default true. */
    missionEntity?: boolean;
    /** Default false. */
    doorFlag?: boolean;
    /** Use CREATE_OBJECT_NO_OFFSET. */
    noOffset?: boolean;
}
export interface WeaponPropCreateOptions extends CreateOptions {
    /** Default 0. */
    ammo?: number;
    /** Default true. */
    defaultComponents?: boolean;
    /** Default 1. */
    scale?: number;
    /** Default 0. */
    customModel?: number | string;
}
export declare class Prop extends Entity {
    static of(h: number): Prop | undefined;
    static is(v: unknown): v is Prop;
    toString(): string;
    /**
     * p5 only set to true in single player native scripts. Door hashes normally look like `PROP_[int]_DOOR_[int]` for interior doors and `PROP_BUILDING_[int]_DOOR_[int]` exterior doors but you can just make up your own hash if you want.
     *
     * If scriptDoor is true, register the door on the script handler host (note: there's a hardcap on the number of script IDs that can be added to the system at a given time). If scriptDoor and isLocal are both false, the door is considered to be in a "Persists w/o netobj" state.
     *
     * A simple "localized" door-system (with hundreds/thousands of doors) can be created by setting p5, p6, and p7 to false and using EventHandlers to synchronize the states to: [DOOR_SYSTEM_SET_DOOR_STATE](#\_0x6BAB9442830C7F53), [DOOR_SYSTEM_SET_OPEN_RATIO](#\_0xB6E6FBA95C7324AC), [DOOR_SYSTEM_SET_HOLD_OPEN](#\_0xD9B71952F78A2640), etc.
     * @param doorHash A (unique) door system identifier
     * @param modelHash Entity model hash
     * @param coords The coordinate of the door object
     * @param scriptDoor false; relies upon getNetworkGameScriptHandler.
     * @param isLocal On true disables the creation `CRequestDoorEvent's` in [DOOR_SYSTEM_SET_DOOR_STATE](#\_0x6BAB9442830C7F53).
     *
     * `ADD_DOOR_TO_SYSTEM` (0x6F8838D03D1DC226)
     */
    static addDoorToSystem(doorHash: number | string, modelHash: ModelLike, coords: Vec3Like, p5: boolean, scriptDoor: boolean, isLocal: boolean): void;
    /**
     * `ARE_ENTITIES_ENTIRELY_INSIDE_GARAGE` (0x85B6C850546FDDE2)
     */
    static areEntitiesEntirelyInsideGarage(garageHash: number | string, p1: boolean, p2: boolean, p3: boolean, p4: number): boolean;
    /**
     * `ATTACH_PORTABLE_PICKUP_TO_PED` (0x8DC39368BDD57755)
     */
    attachPortablePickupToPed(ped: Ped | number): this;
    /**
     * `BREAK_OBJECT_FRAGMENT_CHILD` (0xE7E4C198B0185900)
     */
    breakFragmentChild(p1: number, p2: boolean): this;
    /**
     * `CLEAR_GARAGE_AREA` (0xDA05194260CDCDF9)
     */
    static clearGarageArea(garageHash: number | string, isNetwork: boolean): void;
    /**
     * `CLEAR_OBJECTS_INSIDE_GARAGE` (0x190428512B240692)
     */
    static clearObjectsInsideGarage(garageHash: number | string, vehicles: boolean, peds: boolean, objects: boolean, isNetwork: boolean): void;
    /**
     * ```
     * Spawns one or more money pickups.
     * x: The X-component of the world position to spawn the money pickups at.
     * y: The Y-component of the world position to spawn the money pickups at.
     * z: The Z-component of the world position to spawn the money pickups at.
     * value: The combined value of the pickups (in dollars).
     * amount: The number of pickups to spawn.
     * model: The model to use, or 0 for default money model.
     * Example:
     * CREATE_MONEY_PICKUPS(x, y, z, 1000, 3, 0x684a97ae);
     * Spawns 3 spray cans that'll collectively give $1000 when picked up. (Three spray cans, each giving $334, $334, $332 = $1000).
     * ==============================================
     * Max is 2000 in MP. So if you put the amount to 20, but the value to $400,000 eg. They will only be able to pickup 20 - $2,000 bags. So, $40,000
     * ```
     *
     * `CREATE_MONEY_PICKUPS` (0x0589B5E791CE9B2B)
     */
    static createMoneyPickups(coords: Vec3Like, value: number, amount: number, model: ModelLike): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `CREATE_NON_NETWORKED_AMBIENT_PICKUP` (0x9C93764223E29C50)
     */
    static createNonNetworkedAmbientPickup(pickupHash: number, pos: Vec3Like, flags: number, value: number, modelHash: number, p7: boolean, p8: boolean): number;
    /**
     * `CREATE_NON_NETWORKED_PORTABLE_PICKUP` (0x125494B98A21AAF7)
     */
    static createNonNetworkedPortablePickup(pickupHash: number | string, coords: Vec3Like, placeOnGround: boolean, modelHash: ModelLike): Prop | undefined;
    /**
     * Pickup hashes can be found [here](https://gist.github.com/4mmonium/1eabfb6b3996e3aa6b9525a3eccf8a0b).
     *
     * `CREATE_PORTABLE_PICKUP` (0x2EAF1FDB2FB55698)
     */
    static createPortablePickup(pickupHash: number | string, coords: Vec3Like, placeOnGround: boolean, modelHash: ModelLike): Prop | undefined;
    /**
     * Deletes the specified object.
     *
     * **Note**: If for some reason the entity won't delete, you might want to check if the object is a mission entity.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `DELETE_OBJECT` (0x539E0AE3E6634B9F)
     */
    delete(): void;
    /**
     * `DETACH_PORTABLE_PICKUP_FROM_PED` (0xCF463D1E9A0AECB1)
     */
    detachPortablePickupFromPed(): this;
    /**
     * ```
     * p5 is usually 0.
     * ```
     *
     * `DOES_OBJECT_OF_TYPE_EXIST_AT_COORDS` (0xBFA48E2FF417213F)
     */
    static doesOfTypeExistAtCoords(coords: Vec3Like, radius: number, hash: number | string, p5: boolean): boolean;
    /**
     * `DOES_PICKUP_OBJECT_EXIST` (0xD9EFB6DBF7DAAEA3)
     */
    get doesPickupExist(): boolean;
    /**
     * Pickup hashes can be found [here](https://gist.github.com/4mmonium/1eabfb6b3996e3aa6b9525a3eccf8a0b).
     *
     * `DOES_PICKUP_OF_TYPE_EXIST_IN_AREA` (0xF9C36251F6E48E33)
     */
    static doesPickupOfTypeExistInArea(pickupHash: number | string, coords: Vec3Like, radius: number): boolean;
    /**
     * ```
     * Returns true if a destructible object with this handle exists, false otherwise.
     * ```
     *
     * `DOES_RAYFIRE_MAP_OBJECT_EXIST` (0x52AF537A0C5B8AAD)
     */
    get doesRayfireMapExist(): boolean;
    /**
     * Search radius: 0.5
     * @param coords The coordinate of the door object
     * @param modelHash Entity model hash
     *
     * `DOOR_SYSTEM_FIND_EXISTING_DOOR` (0x589F80B325CC82C5)
     */
    static doorSystemFindExistingDoor(coords: Vec3Like, modelHash: ModelLike, doorOutPointer: number | string): [result: boolean, doorOutPointer: number];
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `DOOR_SYSTEM_GET_AUTOMATIC_DISTANCE` (0xE851471AEFC3374F)
     */
    static doorSystemGetAutomaticDistance(doorHash: number | string): number;
    /**
     * `DOOR_SYSTEM_GET_DOOR_PENDING_STATE` (0x4BC2854478F3A749)
     */
    static doorSystemGetDoorPendingState(doorHash: number | string): number;
    /**
     * `DOOR_SYSTEM_GET_DOOR_STATE` (0x160AA1B32F6139B8)
     */
    static doorSystemGetDoorState(doorHash: number | string): number;
    /**
     * `DOOR_SYSTEM_GET_IS_PHYSICS_LOADED` (0xDF97CDD4FC08FD34)
     */
    static doorSystemGetIsPhysicsLoaded(doorHash: number | string): boolean;
    /**
     * `DOOR_SYSTEM_GET_OPEN_RATIO` (0x65499865FCA6E5EC)
     */
    static doorSystemGetOpenRatio(doorHash: number | string): number;
    /**
     * @param doorHash Door system identifier
     * @param forceUpdate On true invokes [DOOR_SYSTEM_SET_DOOR_STATE](#\_0x6BAB9442830C7F53); otherwise requestDoor is unused.
     *
     * `DOOR_SYSTEM_SET_AUTOMATIC_DISTANCE` (0x9BA001CB45CBF627)
     */
    static doorSystemSetAutomaticDistance(doorHash: number | string, distance: number, requestDoor: boolean, forceUpdate: boolean): void;
    /**
     * Includes networking check: ownership vs. or the door itself **isn't** networked.
     * @param doorHash Door system identifier
     * @param forceUpdate On true invokes [DOOR_SYSTEM_SET_DOOR_STATE](#\_0x6BAB9442830C7F53); otherwise requestDoor is unused.
     *
     * `DOOR_SYSTEM_SET_AUTOMATIC_RATE` (0x03C27E13B42A0E82)
     */
    static doorSystemSetAutomaticRate(doorHash: number | string, rate: number, requestDoor: boolean, forceUpdate: boolean): void;
    /**
     * Lockstates not applied and CNetObjDoor's not created until [DOOR_SYSTEM_GET_IS_PHYSICS_LOADED](#\_0xDF97CDD4FC08FD34) returns true.
     *
     * ### Door lock states: (v323)
     *
     * *   **0**: UNLOCKED
     * *   **1**: LOCKED
     * *   **2**: DOORSTATE_FORCE_LOCKED_UNTIL_OUT_OF_AREA
     * *   **3**: DOORSTATE_FORCE_UNLOCKED_THIS_FRAME
     * *   **4**: DOORSTATE_FORCE_LOCKED_THIS_FRAME
     * *   **5**: DOORSTATE_FORCE_OPEN_THIS_FRAME
     * *   **6**: DOORSTATE_FORCE_CLOSED_THIS_FRAME
     * @param requestDoor On true, and when door system is configured to, i.e., "persists w/o netobj", generate a CRequestDoorEvent.
     * @param forceUpdate On true, forces an update on the door system (same path as netObjDoor_applyDoorStuff)
     *
     * `DOOR_SYSTEM_SET_DOOR_STATE` (0x6BAB9442830C7F53)
     */
    static doorSystemSetDoorState(doorHash: number | string, state: number, requestDoor: boolean, forceUpdate: boolean): void;
    /**
     * Includes networking check: ownership vs. or the door itself **isn't** networked.
     * @param doorHash Door system identifier
     *
     * `DOOR_SYSTEM_SET_HOLD_OPEN` (0xD9B71952F78A2640)
     */
    static doorSystemSetHoldOpen(doorHash: number | string, toggle: boolean): void;
    /**
     * ```
     * Sets the ajar angle of a door.
     * Ranges from -1.0 to 1.0, and 0.0 is closed / default.
     * ```
     * @param doorHash Door system identifier
     * @param forceUpdate On true invokes [DOOR_SYSTEM_SET_DOOR_STATE](#\_0x6BAB9442830C7F53); otherwise requestDoor is unused.
     *
     * `DOOR_SYSTEM_SET_OPEN_RATIO` (0xB6E6FBA95C7324AC)
     */
    static doorSystemSetOpenRatio(doorHash: number | string, ajar: number, requestDoor: boolean, forceUpdate: boolean): void;
    /**
     * Includes networking check: ownership vs. or the door itself **isn't** networked.
     * @param doorHash Door system identifier
     * @param forceUpdate On true invokes [DOOR_SYSTEM_SET_DOOR_STATE](#\_0x6BAB9442830C7F53); otherwise requestDoor is unused.
     *
     * `DOOR_SYSTEM_SET_SPRING_REMOVED` (0xC485E07E4F0B7958)
     */
    static doorSystemSetSpringRemoved(doorHash: number | string, removed: boolean, requestDoor: boolean, forceUpdate: boolean): void;
    /**
     * `ENABLE_SAVING_IN_GARAGE` (0xF2E1A7133DD356A6)
     */
    static enableSavingInGarage(garageHash: number | string, toggle: boolean): void;
    /**
     * Resets and brings back all the children of a fragment based object.
     * This should be used when attaching or detaching an object from another entity, especially when the object being detached consists of multiple fragments.
     *
     * Attempting to teleport a fragment-based object using [`SET_ENTITY_COORDS`](#\_0x06843DA7060A026B) such as a flag object, will result in it remaining in place and failing to teleport, given the condition mentioned in the preceding statement.
     *
     * The native should be executed after detaching the object from its parent entity and before calling [`SET_ENTITY_COORDS`](#\_0x06843DA7060A026B).
     *
     * Example given down below.
     *
     * `FIX_OBJECT_FRAGMENT` (0xF9C1681347C8BD15)
     */
    fixFragment(): this;
    /**
     * `FORCE_PICKUP_REGENERATE` (0x758A5C1B3B1E1990)
     */
    static forcePickupRegenerate(p0: number): void;
    /**
     * ```
     * Has 8 params in the latest patches.
     * isMission - if true doesn't return mission objects
     * ```
     *
     * `GET_CLOSEST_OBJECT_OF_TYPE` (0xE143FA2249364369)
     */
    static getClosestOfType(coords: Vec3Like, radius: number, modelHash: ModelLike, isMission: boolean, p6: boolean, p7: boolean): Prop | undefined;
    /**
     * `GET_COORDS_AND_ROTATION_OF_CLOSEST_OBJECT_OF_TYPE` (0x163F8B586BC95F2A)
     */
    static getCoordsAndRotationOfClosestOfType(coords: Vec3Like, radius: number, modelHash: ModelLike, rotationOrder: RotationOrder | (number & {})): [result: number, outPosition: Vector3, outRotation: Vector3];
    /**
     * `GET_OBJECT_FRAGMENT_DAMAGE_HEALTH` (0xB6FBFD079B8D0596)
     */
    static getFragmentDamageHealth(p0: number, p1: boolean): number;
    /**
     * Calculates the world coordinates after applying the specified offsets to the given position, relative to a certain heading.
     * This native is similar to [`GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS`](#\_0x1899F328B0E12848), but uses a world position and heading as the reference point.
     * @param pos The coordinate of the original position.
     * @param heading The heading (in degrees) relative to which the offsets are applied.
     * @param offset Left/right offset from the coord. / Forward/backward offset from the coord. / Upward/downward offset from the coord.
     *
     * `GET_OFFSET_FROM_COORD_AND_HEADING_IN_WORLD_COORDS` (0x163E252DE035A133)
     */
    static getOffsetFromCoordAndHeadingInWorldCoords(pos: Vec3Like, heading: number, offset: Vec3Like): Vector3;
    /**
     * ```
     * returns pickup hash.
     * ```
     *
     * `GET_PICKUP_HASH` (0x5EAAD83F8CFB4575)
     */
    static getPickupHash(pickupHash: number | string): number;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `GET_PICKUP_HASH_FROM_WEAPON` (0xD6429A016084F1A5)
     */
    static getPickupHashFromWeapon(weapon: number | string): number;
    /**
     * ```
     * Example:
     * OBJECT::GET_RAYFIRE_MAP_OBJECT(-809.9619750976562, 170.919, 75.7406997680664, 3.0, "des_tvsmash");
     * ```
     *
     * `GET_RAYFIRE_MAP_OBJECT` (0xB48FCED898292E52)
     */
    static getRayfireMap(coords: Vec3Like, radius: number, name: string): Prop | undefined;
    /**
     * `GET_SAFE_PICKUP_COORDS` (0x6E16BC2503FF1FF0)
     */
    static getSafePickupCoords(coords: Vec3Like, p3: number, p4: number): Vector3;
    /**
     * ```
     * locked is 0 if no door is found
     * locked is 0 if door is unlocked
     * locked is 1 if door is found and unlocked.
     * -------------
     * the locked bool is either 0(unlocked)(false) or 1(locked)(true)
     * ```
     *
     * `GET_STATE_OF_CLOSEST_DOOR_OF_TYPE` (0xEDC1A5B84AEF33FF)
     */
    static getStateOfClosestDoorOfType(type_: number | string, coords: Vec3Like): [locked: boolean, heading: number];
    /**
     * `GET_WEAPON_OBJECT_LIVERY_COLOR` (0xB3EA4FEABF41464B)
     */
    getWeaponLiveryColor(camoComponentHash: number | string): number;
    /**
     * `GET_WEAPON_TYPE_FROM_PICKUP_TYPE` (0x08F96CA6C551AD51)
     */
    static getWeaponTypeFromPickupType(pickupHash: number | string): number;
    /**
     * ```
     * addonHash:
     * (use WEAPON::GET_WEAPON_COMPONENT_TYPE_MODEL() to get hash value)
     * ${component_at_ar_flsh}, ${component_at_ar_supp}, ${component_at_pi_flsh}, ${component_at_scope_large}, ${component_at_ar_supp_02}
     * ```
     *
     * `GIVE_WEAPON_COMPONENT_TO_WEAPON_OBJECT` (0x33E179436C0B31DB)
     */
    giveWeaponComponentToWeapon(addonHash: number | string): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `HAS_OBJECT_BEEN_BROKEN` (0x8ABFB70C49CC43E2)
     */
    get hasBeenBroken(): boolean;
    /**
     * `HAS_CLOSEST_OBJECT_OF_TYPE_BEEN_BROKEN` (0x761B0E69AC4D007E)
     */
    static hasClosestOfTypeBeenBroken(p0: number, p1: number, p2: number, p3: number, modelHash: ModelLike, p5: number): boolean;
    /**
     * `HAS_CLOSEST_OBJECT_OF_TYPE_BEEN_COMPLETELY_DESTROYED` (0x46494A2475701343)
     */
    static hasClosestOfTypeBeenCompletelyDestroyed(coords: Vec3Like, radius: number, modelHash: ModelLike, p5: boolean): boolean;
    /**
     * ```
     * GET_*
     * ```
     *
     * `GET_HAS_OBJECT_FRAG_INST` (0x0C112765300C7E1E)
     */
    get hasFragInst(): boolean;
    /**
     * `HAS_WEAPON_GOT_WEAPON_COMPONENT` (0x76A18844E743BF91)
     */
    hasWeaponGotWeaponComponent(addonHash: number | string): boolean;
    /**
     * `IS_ANY_ENTITY_ENTIRELY_INSIDE_GARAGE` (0x673ED815D6E323B7)
     */
    static isAnyEntityEntirelyInsideGarage(garageHash: number | string, p1: boolean, p2: boolean, p3: boolean, p4: number): boolean;
    /**
     * `IS_ANY_OBJECT_NEAR_POINT` (0x397DC58FF00298D1)
     */
    static isAnyNearPoint(coords: Vec3Like, range: number, p4: boolean): boolean;
    /**
     * `IS_OBJECT_A_PICKUP` (0xFC481C641EBBD27D)
     */
    get isAPickup(): boolean;
    /**
     * ```
     * NativeDB Introduced: v1365
     * ```
     *
     * `IS_OBJECT_A_PORTABLE_PICKUP` (0x0378C08504160D0D)
     */
    get isAPortablePickup(): boolean;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `GET_IS_ARENA_PROP_PHYSICS_DISABLED` (0x43C677F1E1158005)
     */
    isArenaPropPhysicsDisabled(p1: number): boolean;
    /**
     * `IS_DOOR_CLOSED` (0xC531EE8A1145A149)
     */
    static isDoorClosed(doorHash: number | string): boolean;
    /**
     * ```
     * if (OBJECT::IS_DOOR_REGISTERED_WITH_SYSTEM(doorHash))
     * {
     *     OBJECT::REMOVE_DOOR_FROM_SYSTEM(doorHash);
     * }
     * ```
     *
     * `IS_DOOR_REGISTERED_WITH_SYSTEM` (0xC153C43EA202C8C1)
     */
    static isDoorRegisteredWithSystem(doorHash: number | string): boolean;
    /**
     * `IS_OBJECT_ENTIRELY_INSIDE_GARAGE` (0x372EF6699146A1E4)
     */
    static isEntirelyInsideGarage(garageHash: number | string, entity: Entity | number, p2: number, p3: number): boolean;
    /**
     * `IS_GARAGE_EMPTY` (0x90E47239EA1980B8)
     */
    static isGarageEmpty(garageHash: number | string, p1: boolean, p2: number): boolean;
    /**
     * `IS_OBJECT_NEAR_POINT` (0x8C90FE4B381BA60A)
     */
    static isNearPoint(objectHash: number | string, coords: Vec3Like, range: number): boolean;
    /**
     * `IS_OBJECT_PARTIALLY_INSIDE_GARAGE` (0xF0EED5A6BC7B237A)
     */
    static isPartiallyInsideGarage(garageHash: number | string, entity: Entity | number, p2: number): boolean;
    /**
     * `IS_PICKUP_WEAPON_OBJECT_VALID` (0x11D1E53A726891FE)
     */
    get isPickupWeaponValid(): boolean;
    /**
     * `IS_PLAYER_ENTIRELY_INSIDE_GARAGE` (0x024A60DEB0EA69F0)
     */
    static isPlayerEntirelyInsideGarage(garageHash: number | string, player: Player | number, p2: number, p3: number): boolean;
    /**
     * `IS_PLAYER_PARTIALLY_INSIDE_GARAGE` (0x1761DC5D8471CBAA)
     */
    static isPlayerPartiallyInsideGarage(garageHash: number | string, player: Player | number, p2: number): boolean;
    /**
     * An **angled area** is an X-Z oriented rectangle with three parameters:
     *
     * 1.  **origin**: the mid-point along a base edge of the rectangle;
     * 2.  **extent**: the mid-point of opposite base edge on the other Z;
     * 3.  **width**: the length of the base edge; (named derived from logging strings `CNetworkRoadNodeWorldStateData`).
     *
     * The oriented rectangle can then be derived from the direction of the two points (`norm(origin - extent)`), its orthonormal, and the width, e.g:
     *
     * 1.  [golf_mp](https://i.imgur.com/JhsQAK9.png)
     * 2.  [am_taxi](https://i.imgur.com/TJWCZaT.jpg)
     * @param pos The coordinate.
     * @param coords1 dimension of the angled area 'origin'
     * @param coords2 dimension of the angled area 'extent'
     * @param width Width of the angled area
     * @param p10 a debug flag invoking functions in the same path as `DRAW_MARKER`
     * @param includez If true, include the Z dimension when doing the height check; otherwise the query becomes two-dimensional
     *
     * `IS_POINT_IN_ANGLED_AREA` (0x2A70BAE8883E4C81)
     */
    static isPointInAngledArea(pos: Vec3Like, coords1: Vec3Like, coords2: Vec3Like, width: number, p10: boolean, includez: boolean): boolean;
    /**
     * `IS_OBJECT_VISIBLE` (0x8B32ACE6326A7546)
     */
    get isVisible(): boolean;
    /**
     * `IS_OBJECT_WITHIN_BRAIN_ACTIVATION_RANGE` (0xCCBA154209823057)
     */
    get isWithinBrainActivationRange(): boolean;
    /**
     * ```
     * is this like setting is as no longer needed?
     * ```
     *
     * `MARK_OBJECT_FOR_DELETION` (0xADBE4809F19F927A)
     */
    markForDeletion(): this;
    /**
     * ```
     * gets the object id of a network id
     * ```
     *
     * `NET_TO_OBJ` (0xD8515F5FEA14CB3F)
     */
    static net(netHandle: number): Prop | undefined;
    /**
     * `GET_PICKUP_GENERATION_RANGE_MULTIPLIER` (0xB3ECA65C7317F174)
     */
    static get pickupGenerationRangeMultiplier(): number;
    /**
     * `SET_PICKUP_GENERATION_RANGE_MULTIPLIER` (0x318516E02DE3ECE2)
     */
    static set pickupGenerationRangeMultiplier(multiplier: number);
    /**
     * `PLACE_OBJECT_ON_GROUND_PROPERLY` (0x58A850EAEE20FAA3)
     */
    placeOnGroundProperly(): boolean;
    /**
     * `PLACE_OBJECT_ON_GROUND_PROPERLY_2` (0xD76EEEF746057FD6)
     */
    placeOnGroundProperly2(): boolean;
    /**
     * Plays a preloaded stream back from the specified object.
     *
     * `PLAY_STREAM_FROM_OBJECT` (0xEBAA9B64D76356FD)
     */
    playStream(): this;
    /**
     * `PREVENT_COLLECTION_OF_PORTABLE_PICKUP` (0x92AEFB5F6E294023)
     */
    preventCollectionOfPortablePickup(p1: boolean, p2: boolean): this;
    /**
     * ```
     * `object`: The des-object handle to get the animation progress from.
     * Return value is a float between 0.0 and 1.0, 0.0 is the beginning of the animation, 1.0 is the end. Value resets to 0.0 instantly after reaching 1.0.
     * ```
     *
     * `GET_RAYFIRE_MAP_OBJECT_ANIM_PHASE` (0x260EE4FDBDF4DB01)
     */
    get rayfireMapAnimPhase(): number;
    /**
     * Pickup hashes can be found [here](https://gist.github.com/4mmonium/1eabfb6b3996e3aa6b9525a3eccf8a0b).
     *
     * `REMOVE_ALL_PICKUPS_OF_TYPE` (0x27F9D613092159CF)
     */
    static removeAllPickupsOfType(pickupHash: number | string): void;
    /**
     * `REMOVE_DECALS_FROM_OBJECT` (0xCCF71CBDDF5B6CB9)
     */
    removeDecals(): this;
    /**
     * `REMOVE_DECALS_FROM_OBJECT_FACING` (0xA6F6F70FDC6D144C)
     */
    removeDecalsFromFacing(coords: Vec3Like): this;
    /**
     * CDoor and CDoorSystemData still internally allocated (and their associations between doorHash, modelHash, and coordinates).
     *
     * Only its NetObj removed and flag `*(v2 + 192) |= 8u` (1604 retail) toggled.
     *
     * `REMOVE_DOOR_FROM_SYSTEM` (0x464D8E1427156FE4)
     */
    static removeDoorFromSystem(doorHash: number | string): void;
    /**
     * `REMOVE_OBJECT_HIGH_DETAIL_MODEL` (0x4A39DB43E47CF3AA)
     */
    removeHighDetailModel(): this;
    /**
     * `REMOVE_WEAPON_COMPONENT_FROM_WEAPON_OBJECT` (0xF7D82B0D66777611)
     */
    removeWeaponComponentFromWeapon(addonHash: number | string): this;
    /**
     * ```
     * draws circular marker at pos
     * -1 = none
     * 0 = red
     * 1 = green
     * 2 = blue
     * 3 = green larger
     * 4 = nothing
     * 5 = green small
     * ```
     *
     * `RENDER_FAKE_PICKUP_GLOW` (0x3430676B11CDF21D)
     */
    static renderFakePickupGlow(coords: Vec3Like, colorIndex: number): void;
    /**
     * `SET_ACTIVATE_OBJECT_PHYSICS_AS_SOON_AS_IT_IS_UNFROZEN` (0x406137F8EF90EAF5)
     */
    setActivatePhysicsAsSoonAsItIsUnfrozen(toggle: boolean): this;
    /**
     * ```
     * Overrides the climbing/blocking flags of the object, used in the native scripts mostly for "prop_dock_bouy_*"
     * ```
     *
     * `SET_OBJECT_ALLOW_LOW_LOD_BUOYANCY` (0x4D89D607CB3DD1D2)
     */
    setAllowLowLodBuoyancy(toggle: boolean): this;
    /**
     * ```
     * This is an alias of SET_ENTITY_AS_NO_LONGER_NEEDED.
     * ```
     *
     * `SET_OBJECT_AS_NO_LONGER_NEEDED` (0x3AE22DEB5BA5A3E6)
     */
    setAsNoLongerNeeded(): this;
    /**
     * ```
     * Requires a component_at_*_flsh to be attached to the weapon object
     * ```
     *
     * `SET_CREATE_WEAPON_OBJECT_LIGHT_SOURCE` (0xBCE595371A5FBAAF)
     */
    setCreateWeaponLightSource(toggle: boolean): this;
    /**
     * `SET_DISABLE_BREAKING` (0x5CEC1A84620E7D5B)
     */
    setDisableBreaking(toggle: boolean): this;
    /**
     * `SET_DISABLE_FRAG_DAMAGE` (0x01BA3AED21C16CFB)
     */
    setDisableFragDamage(toggle: boolean): this;
    /**
     * ```
     * Activate the physics to: "xs_prop_arena_{flipper,wall,bollard,turntable,pit}"
     * ```
     *
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `SET_ENABLE_ARENA_PROP_PHYSICS` (0x911024442F4898F0)
     */
    setEnableArenaPropPhysics(toggle: boolean, p2: number): this;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `SET_ENABLE_ARENA_PROP_PHYSICS_ON_PED` (0xB20834A7DD3D8896)
     */
    setEnableArenaPropPhysicsOnPed(toggle: boolean, p2: number, ped: Ped | number): this;
    /**
     * Sets whether or not an object (created using `CREATE_OBJECT`, or similar) should have its position/rotation synchronized,
     * even if it is a 'static' object (for example, having flag 32 - Static - set in its archetype definition).
     *
     * This has to be called during the same frame the object is created/registered for network, as otherwise it may already
     * have a remote clone created.
     *
     * Once a remote clone is created, changing this value will not have any effect on said clone.
     * @param enabled `true` to enable forced blending.
     *
     * `NETWORK_SET_OBJECT_FORCE_STATIC_BLEND` (0x0379DAF89BA09AA5)
     */
    setForceStaticBlend(enabled: boolean): this;
    /**
     * `SET_FORCE_OBJECT_THIS_FRAME` (0xF538081986E49E9D)
     */
    static setForceThisFrame(coords: Vec3Like, p3: number): void;
    /**
     * Overrides a flag on the object which determines if the object should be avoided by a vehicle in task: CTaskVehicleGoToPointWithAvoidanceAutomobile.
     * Tested on vehicles that were created by the vehicle generators.
     *
     * `SET_OBJECT_FORCE_VEHICLES_TO_AVOID` (0x77F33F2CCF64B3AA)
     */
    setForceVehiclesToAvoid(toggle: boolean): this;
    /**
     * Sets color of embedded light source.
     * Only appears in am_mp_nightclub.c for the nightclub dancefloor.
     *
     * Not sure what p1 does, seems to only ever be '1' in scripts.
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_OBJECT_LIGHT_COLOR` (0x5F048334B4A4E774)
     */
    setLightColor(p1: boolean, r_: number, g: number, b: number): number;
    /**
     * `SET_LOCAL_PLAYER_CAN_COLLECT_PORTABLE_PICKUPS` (0x78857FC65CADB909)
     */
    static setLocalPlayerCanCollectPortablePickups(p0: boolean): void;
    /**
     * ```
     * rage::phArchetypeDamp
     * p9: Some phBoundGeometry margin value, limited to (0.0, 0.1) exclusive.
     * ```
     *
     * `SET_OBJECT_PHYSICS_PARAMS` (0xF6DF6E90DE7DF90F)
     */
    setPhysicsParams(mass: number, gravityFactor: number, linearC: number, linearV: number, linearV2: number, angularC: number, angularV: number, angularV2: number, p9: number, maxAngSpeed: number, buoyancyFactor: number): this;
    /**
     * `SET_PICKUP_HIDDEN_WHEN_UNCOLLECTABLE` (0x3ED2B83AB2E82799)
     */
    static setPickupHiddenWhenUncollectable(p0: number, p1: number): void;
    /**
     * `SET_PICKUP_UNCOLLECTABLE` (0x1C1B69FAE509BA97)
     */
    static setPickupUncollectable(p0: number, p1: number): void;
    /**
     * ```
     * Hardcoded to not work in multiplayer.
     * Used to lock/unlock doors to interior areas of the game.
     * (Possible) Door Types:
     * pastebin.com/9S2m3qA4
     * Heading is either 1, 0 or -1 in the scripts. Means default closed(0) or opened either into(1) or out(-1) of the interior.
     * Locked means that the heading is locked.
     * p6 is always 0.
     * 225 door types, model names and coords found in stripclub.c4:
     * pastebin.com/gywnbzsH
     * get door info: pastebin.com/i14rbekD
     * ```
     *
     * `SET_STATE_OF_CLOSEST_DOOR_OF_TYPE` (0xF82D8F1926A02C3D)
     */
    static setStateOfClosestDoorOfType(type_: number | string, coords: Vec3Like, locked: boolean, heading: number, p6: boolean): void;
    /**
     * `SET_OBJECT_STUNT_PROP_DURATION` (0xDF6CA0330F2E737B)
     */
    setStuntPropDuration(duration: number): this;
    /**
     * Sets the intensity of Speed Boost and Slow Down props.
     *
     * The corresponding values for Speed Boosts in the Creator are:\
     * Weak: `15`\
     * Normal: `25`\
     * Strong: `35`\
     * Extra Strong: `45`\
     * Ultra Strong: `100`
     *
     * For Slow Downs:\
     * Weak: `44`\
     * Normal: `30`\
     * Strong: `16`
     * @param intensity Ranges from `1`-`254`, other values are ignored. Higher values will increase the effect of Speed Boosts and decrease the effect of Slow Downs.
     *
     * `SET_OBJECT_STUNT_PROP_SPEEDUP` (0x96EE0EBA0163DF80)
     */
    setStuntPropSpeedup(intensity: number): this;
    /**
     * `SET_OBJECT_TARGETTABLE` (0x8A7391690F5AFD81)
     */
    setTargettable(targettable: boolean): this;
    /**
     * `SET_OBJECT_TARGETTABLE_BY_PLAYER` (0xB39F03368DB0CAA2)
     */
    setTargettableByPlayer(setFlag34: boolean, setFlag35: boolean): this;
    /**
     * `SET_TEAM_PICKUP_OBJECT` (0x53E0DF1A2A3CF0CA)
     */
    setTeamPickup(p1: number, p2: boolean): this;
    /**
     * `SET_TEXTURE_VARIATION_OF_CLOSEST_OBJECT_OF_TYPE` (0xF12E33034D887F66)
     */
    static setTextureVariationOfClosestOfType(coords: Vec3Like, radius: number, modelHash: ModelLike, textureVariation: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1365
     * ```
     *
     * `SET_UNK_GLOBAL_BOOL_RELATED_TO_DAMAGE` (0xABDABF4E1EDECBFA)
     */
    static setUnkGlobalBoolRelatedToDamage(value: boolean): void;
    /**
     * `SET_WEAPON_OBJECT_LIVERY_COLOR` (0x5DA825A85D0EA6E6)
     */
    setWeaponLiveryColor(camoComponentHash: number | string, colorIndex: number): this;
    /**
     * ```
     * Returns true if the object has finished moving.
     * If false, moves the object towards the specified X, Y and Z coordinates with the specified X, Y and Z speed.
     * See also: https://gtagmodding.com/opcode-database/opcode/034E/
     * Has to be looped until it returns true.
     * ```
     *
     * `SLIDE_OBJECT` (0x2FDFF4107B8C1147)
     */
    slide(to: Vec3Like, speed: Vec3Like, collision: boolean): boolean;
    /**
     * See [`SET_STATE_OF_RAYFIRE_MAP_OBJECT`](#\_0x5C29F698D404C5E1) to see the different states
     *
     * Get a destructible object's state. Substract 1 to get the real state. For example, if the object just spawned (state 2), the native will return 3.
     *
     * `GET_STATE_OF_RAYFIRE_MAP_OBJECT` (0x899BA936634A322E)
     */
    get stateOfRayfireMap(): number;
    /**
     * ```
     * Defines the state of a destructible object.
     * Use the GET_RAYFIRE_MAP_OBJECT native to find an object's handle with its name / coords.
     * State 2 == object just spawned
     * State 4 == Beginning of the animation
     * State 6 == Start animation
     * State 9 == End of the animation
     * ```
     *
     * `SET_STATE_OF_RAYFIRE_MAP_OBJECT` (0x5C29F698D404C5E1)
     */
    set stateOfRayfireMap(state: number);
    /**
     * `GET_OBJECT_TEXTURE_VARIATION` (0xE84EB93729C5F36A)
     */
    get textureVariation(): number;
    /**
     * ```cpp
     * enum eObjectPaintVariants
     * {
     * 	Pacific = 0,
     * 	Azure = 1,
     * 	Nautical = 2,
     * 	Continental = 3,
     * 	Battleship = 4,
     * 	Intrepid = 5,
     * 	Uniform = 6,
     * 	Classico = 7,
     * 	Mediterranean = 8,
     * 	Command = 9,
     * 	Mariner = 10,
     * 	Ruby = 11,
     * 	Vintage = 12,
     * 	Pristine = 13,
     * 	Merchant = 14,
     * 	Voyager = 15
     * };
     * ```
     *
     * `SET_OBJECT_TEXTURE_VARIATION` (0x971DA0055324D033)
     */
    set textureVariation(textureVariation: ObjectPaintVariants | (number & {}));
    /**
     * ```
     * Lets objects spawn online simply do it like this:
     * int createdObject = OBJ_TO_NET(CREATE_OBJECT_NO_OFFSET(oball, pCoords.x, pCoords.y, pCoords.z, 1, 0, 0));
     * ```
     *
     * `OBJ_TO_NET` (0x99BFDC94A603E541)
     */
    toNet(): number;
    /**
     * `TRACK_OBJECT_VISIBILITY` (0xB252BC036B525623)
     */
    trackVisibility(): this;
    /**
     * @param pos position coordinate.
     * @param scale Scale.
     * @param heading Heading of the blocking object.
     * @param flags Flags for the blocking object, see [`ADD_NAVMESH_BLOCKING_OBJECT`](#\_0xFCD5C8E06E502F5A) for list of blocking object flags.
     *
     * `UPDATE_NAVMESH_BLOCKING_OBJECT` (0x109E99373F290687)
     */
    updateNavmeshBlocking(pos: Vec3Like, scale: Vec3Like, heading: number, flags: number): this;
    /**
     * `GET_WEAPON_OBJECT_TINT_INDEX` (0xCD183314F7CD2E57)
     */
    get weaponTintIndex(): number;
    /**
     * `SET_WEAPON_OBJECT_TINT_INDEX` (0xF827589017D4E4A9)
     */
    set weaponTintIndex(tintIndex: number);
    /** Raw version: immediate CREATE_OBJECT, the model must be loaded (undefined otherwise, an error in debug mode). */
    static createRaw(model: ModelLike, position: Position, heading?: number, options?: PropCreateOptions): Prop | undefined;
    /** Loads the model, creates the object, releases the model, then waits for `readyAsync()`. */
    static createAsync(model: ModelLike, position: Position, heading?: number, options?: PropCreateOptions): Promise<Prop>;
    /** Raw version of `createWeaponAsync`: the weapon asset must already be loaded. */
    static createWeaponRaw(weapon: number | string, position: Position, heading?: number, options?: WeaponPropCreateOptions): Prop | undefined;
    /** Loads the weapon asset, creates the weapon object (CREATE_WEAPON_OBJECT), then waits for `readyAsync()`. */
    static createWeaponAsync(weapon: number | string, position: Position, heading?: number, options?: WeaponPropCreateOptions): Promise<Prop>;
}
export interface PedCreateOptions extends CreateOptions {
    /** Default true. */
    networked?: boolean;
    /** Default false. */
    scriptHostPed?: boolean;
    /** Default 4 (PED_TYPE_CIVMALE). */
    pedType?: number;
}
export interface PedCloneOptions {
    /** Default true. */
    networked?: boolean;
    /** Default false. */
    scriptHostPed?: boolean;
    /** Copy the head blend (parents, face mix) too, default true. */
    copyHeadBlend?: boolean;
    /** readyAsync timeout in ms, default 10000. */
    timeout?: number;
}
export interface PlayAnimOptions {
    /** Animation flags: 1 loop, 16 upper body only, 32 can move, 48 = 16 + 32 (default 0). */
    flag?: number;
    /** Milliseconds, -1 for the length of the animation (default). */
    duration?: number;
    /** Default 8.0. */
    blendIn?: number;
    /** Default -8.0. */
    blendOut?: number;
    /** 0.0 to 1.0 (default 0.0). */
    startPhase?: number;
    /** Timeout of the dictionary load in ms (default 10000). */
    timeout?: number;
}
export declare class Ped extends Entity {
    static of(h: number): Ped | undefined;
    static is(v: unknown): v is Ped;
    toString(): string;
    /**
     * `GET_PED_ACCURACY` (0x37F4AD56ECBC0CD6)
     */
    get accuracy(): number;
    /**
     * ```
     * accuracy = 0-100, 100 being perfectly accurate
     * ```
     *
     * `SET_PED_ACCURACY` (0x7AEFB85C1D49DEB6)
     */
    set accuracy(accuracy: number);
    /**
     * `ADD_AMMO_TO_PED` (0x78F0424C34306220)
     */
    addAmmo(weaponHash: number | string, ammo: number): this;
    /**
     * `ADD_AMMO_TO_PED_BY_TYPE` (0x2472622CE1F2D45F)
     */
    addAmmoToByType(ammoType: number | string, ammo: number): this;
    /**
     * ```
     * Same as SET_PED_ARMOUR, but ADDS 'amount' to the armor the Ped already has.
     * ```
     *
     * `ADD_ARMOUR_TO_PED` (0x5BA652A0CD14DF2F)
     */
    addArmour(amount: number): this;
    /**
     * ```
     * Applies an Item from a PedDecorationCollection to a ped. These include tattoos and shirt decals.
     * collection - PedDecorationCollection filename hash
     * overlay - Item name hash
     * Example:
     * Entry inside "mpbeach_overlays.xml" -
     * <Item>
     *   <uvPos x="0.500000" y="0.500000" />
     *   <scale x="0.600000" y="0.500000" />
     *   <rotation value="0.000000" />
     *   <nameHash>FM_Hair_Fuzz</nameHash>
     *   <txdHash>mp_hair_fuzz</txdHash>
     *   <txtHash>mp_hair_fuzz</txtHash>
     *   <zone>ZONE_HEAD</zone>
     *   <type>TYPE_TATTOO</type>
     *   <faction>FM</faction>
     *   <garment>All</garment>
     *   <gender>GENDER_DONTCARE</gender>
     *   <award />
     *   <awardLevel />
     * </Item>
     * Code:
     * PED::_0x5F5D1665E352A839(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("mpbeach_overlays"), MISC::GET_HASH_KEY("fm_hair_fuzz"))
     * ```
     *
     * `ADD_PED_DECORATION_FROM_HASHES` (0x5F5D1665E352A839)
     */
    addDecorationFromHashes(collection: number | string, overlay: number | string): this;
    /**
     * `ADD_PED_DECORATION_FROM_HASHES_IN_CORONA` (0x5619BFA07CFD7833)
     */
    addDecorationFromHashesInCorona(collection: number | string, overlay: number | string): this;
    /**
     * @param explosionType See [`ADD_EXPLOSION`](#\_0xE3AD2BDBAEE269AC).
     * @param isAudible If explosion makes a sound.
     * @param isInvisible If the explosion is invisible or not.
     *
     * `ADD_OWNED_EXPLOSION` (0x172AA1B624FA1013)
     */
    addOwnedExplosion(coords: Vec3Like, explosionType: number, damageScale: number, isAudible: boolean, isInvisible: boolean, cameraShake: number): this;
    /**
     * ```
     * Can't select void. This function returns nothing. The hash of the created relationship group is output in the second parameter.
     * ```
     *
     * `ADD_RELATIONSHIP_GROUP` (0xF372BC22FCB88606)
     */
    static addRelationshipGroup(name: string, groupHash: number | string): [result: number, groupHash: number];
    /**
     * Sets an area where scenarios are blocked
     * @param posMin Min Coordinate.
     * @param posMax Max Coordinate.
     * @param network Optionally networked to all other players
     * @param cancelActive Should this cause peds already in active scenario points in the area specified to leave
     * @param blockPeds if this area effects scenarios with peds
     * @param blockVehicles if this area effects scenarios with vehicles
     *
     * `ADD_SCENARIO_BLOCKING_AREA` (0x1B5C85C612E5256E)
     */
    static addScenarioBlockingArea(posMin: Vec3Like, posMax: Vec3Like, network: boolean, cancelActive: boolean, blockPeds: boolean, blockVehicles: boolean): number;
    /**
     * Adds a ped to a networked synchronised scene.
     *
     * Synchronized scene playback flags (Also works in other `NETWORK_ADD_*_TO_SYNCHRONISED_SCENE` natives):
     * | Value     |                  Name                     |                                                             Notes                                                                |
     * | :-------: | :---------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------: |
     * | `0`       |  None                                     | No flag set.                                                                                                                     |
     * | `1`       | USE_PHYSICS                               | Allows the ped to have physics during the scene.                                                                                 |
     * | `2`       | TAG_SYNC_OUT                              | The task will do a tag synchronized blend out with the movement behaviour of the ped.                                            |
     * | `4`       | DONT_INTERRUPT                            | The scene will not be interrupted by external events.                                                                            |
     * | `8`       | ON_ABORT_STOP_SCENE                       | The scene will be stopped if the scripted task is aborted.                                                                       |
     * | `16`      | ABORT_ON_WEAPON_DAMAGE                    | The scene will be stopped if the ped is damaged by a weapon.                                                                     |
     * | `32`      | BLOCK_MOVER_UPDATE                        | The task will not update the mover.                                                                                              |
     * | `64`      | LOOP_WITHIN_SCENE                         | Animations within this scene will be looped until the scene is finished.                                                         |
     * | `128`     | PRESERVE_VELOCITY                         | The task will keep it's velocity when the scene is cleaned up/stopped. Do note that the `USE_PHYSICS` flag must also be present. |
     * | `256`     | EXPAND_PED_CAPSULE_FROM_SKELETON          | The task will apply the `ExpandPedCapsuleFromSkeleton` reset flag to the ped (See [`SET_PED_RESET_FLAG`](#\_0xC1E8A365BF3B29F2)). |
     * | `512`     | ACTIVATE_RAGDOLL_ON_COLLISION             | The ped will be ragdoll if it comes in contact with an object.                                                                   |
     * | `1024`    | HIDE_WEAPON                               | The ped's current weapon will be hidden during the scene.                                                                        |
     * | `2048`    | ABORT_ON_DEATH                            | The synchronised scene will be aborted if the ped dies.                                                                          |
     * | `4096`    | VEHICLE_ABORT_ON_LARGE_IMPACT             | If the scene is running on a vehicle, then it will be aborted if the vehicle takes a heavy collision with another vehicle.       |
     * | `8192`    | VEHICLE_ALLOW_PLAYER_ENTRY                | If the scene is on a vehicle, it allows players to enter it.                                                                     |
     * | `16384`   | PROCESS_ATTACHMENTS_ON_START              | Attachments will be processed at the start of the scene.                                                                         |
     * | `32768`   | NET_ON_EARLY_NON_PED_STOP_RETURN_TO_START | A non-ped entity will be returned to their starting position if the scene finishes early.                                        |
     * | `65536`   | SET_PED_OUT_OF_VEHICLE_AT_START           | If the ped is in a vehicle when the scene starts, it will be set out of the vehicle.                                             |
     * | `131072`  | NET_DISREGARD_ATTACHMENT_CHECKS           | Attachment checks will be disregarded when the scene is running.                                                                 |
     *
     * These flags can be combined with the `|` operator.
     * @param netScene Network scene handle (Returned by [`NETWORK_CREATE_SYNCHRONISED_SCENE`](#\_0x7CD6BC4C2BBDD526))
     * @param animDict Dictionary of the animation that the ped will play. Network synchronised scenes don't require the animation dictionary to be loaded, unlike [`TASK_SYNCHRONIZED_SCENE`](#\_0xEEA929141F699854).
     * @param animClip Clip name from the anim dictionary that the ped will play.
     * @param blendInSpeed Blend in speed. The lower the value, the slower the blend in speed is. Default is `8.0`.
     * @param blendOutSpeed Blend out speed. This should be the negative value of `blendInSpeed`. Default is `-8.0`.
     * @param syncedSceneFlags Synchronized scene flags bit field from the above table.
     * @param ragdollFlags Ragdoll blocking flags. Default is `0`.
     * @param moverBlendInDelta Determines the rate at which the mover blends in to the scene. Useful for ensuring a seamless entry onto a synchronized scene. Default is `1000.0`.
     * @param ikFlags Inverse kinematics flags. Default is `0`.
     *
     * `NETWORK_ADD_PED_TO_SYNCHRONISED_SCENE` (0x742A637471BCECD9)
     */
    addToSynchronisedScene(netScene: number, animDict: string, animClip: string, blendInSpeed: number, blendOutSpeed: number, syncedSceneFlags: number, ragdollFlags?: number, moverBlendInDelta?: number, ikFlags?: number): this;
    /**
     * Adds a ped to a networked synchronized scene but extends [`NETWORK_ADD_PED_TO_SYNCHRONISED_SCENE`](#\_0x742A637471BCECD9) to support IK flags.
     * There is barely any difference between this and [`NETWORK_ADD_PED_TO_SYNCHRONISED_SCENE`](#\_0x742A637471BCECD9).
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     * @param netSceneID Network scene ID returned by [`NETWORK_CREATE_SYNCHRONISED_SCENE`](#\_0x7CD6BC4C2BBDD526).
     * @param animDict Which anim dictionary to use on this ped.
     * @param animClip Which clip from the anim dictionary to use on this ped.
     * @param blendIn Blend in speed of the animation. Default is `8.0`.
     * @param blendOut Blend out speed of the animation. Default is `-8.0`.
     * @param sceneFlags Synchronized scene flags. See [`NETWORK_ADD_PED_TO_SYNCHRONISED_SCENE`](#\_0x742A637471BCECD9).
     * @param ragdollFlags Ragdoll blocking flags. Default is 0.
     * @param moverBlendInDelta Determines the rate at which the mover blends in to the scene. Useful for ensuring a seamless entry onto a synchronized scene. Default is `1000.0`.
     * @param ikFlags Inverse kinematics flags. Default is `0`.
     *
     * `NETWORK_ADD_PED_TO_SYNCHRONISED_SCENE_WITH_IK` (0xA5EAFE473E45C442)
     */
    addToSynchronisedSceneWithIk(netSceneID: number, animDict: string, animClip: string, blendIn: number, blendOut: number, sceneFlags: number, ragdollFlags: number, moverBlendInDelta: number, ikFlags: number): this;
    /**
     * `ADD_VEHICLE_SUBTASK_ATTACK_PED` (0x85F462BADC7DA47F)
     */
    addVehicleSubtaskAttack(ped2: Ped | number): this;
    /**
     * ```
     * x, y, z: offset in world coords from some entity.
     * ```
     *
     * `ADD_VEHICLE_SUBTASK_ATTACK_COORD` (0x5CF0D8F9BBA0DD75)
     */
    addVehicleSubtaskAttackCoord(coords: Vec3Like): this;
    /**
     * ```
     * Returns the current AI BLIP for the specified ped
     * ```
     *
     * `GET_AI_BLIP` (0x56176892826A4FE8)
     */
    get aiBlip(): Blip | undefined;
    /**
     * `GET_AI_BLIP_2` (0x7CD934010E115C2C)
     */
    get aiBlip2(): Blip | undefined;
    /**
     * ```
     * Returns the ped's alertness (0-3).
     * Values :
     * 0 : Neutral
     * 1 : Heard something (gun shot, hit, etc)
     * 2 : Knows (the origin of the event)
     * 3 : Fully alerted (is facing the event?)
     * If the Ped does not exist, returns -1.
     * ```
     *
     * `GET_PED_ALERTNESS` (0xF6AA118530443FD2)
     */
    get alertness(): number;
    /**
     * ```
     * value ranges from 0 to 3.
     * ```
     *
     * `SET_PED_ALERTNESS` (0xDBA71115ED9941A6)
     */
    set alertness(value: number);
    /**
     * `GET_AMBIENT_VOICE_NAME_HASH` (0x5E203DA2BA15D436)
     */
    get ambientVoiceNameHash(): number;
    /**
     * Sets the specified ped to use a specific voice different to the one associated with their model.
     *
     * `SET_AMBIENT_VOICE_NAME_HASH` (0x9A53DED9921DE990)
     */
    set ambientVoiceNameHash(hash: number | string);
    /**
     * ```
     * Found one occurence in re_crashrescue.c4
     * PED::APPLY_PED_BLOOD(l_4B, 3, 0.0, 0.0, 0.0, "wound_sheet");
     * ```
     *
     * `APPLY_PED_BLOOD` (0x83F7E01C7B769A26)
     */
    applyBlood(boneIndex: number, rot: Vec3Like, woundType: string): this;
    /**
     * `APPLY_PED_BLOOD_BY_ZONE` (0x3311E47B91EDCBBC)
     */
    applyBloodByZone(p1: number, p2: number, p3: number, p4: number): number;
    /**
     * `APPLY_PED_BLOOD_DAMAGE_BY_ZONE` (0x816F6981C60BF53B)
     */
    applyBloodDamageByZone(p1: number, p2: number, p3: number, p4: number): this;
    /**
     * Applies blood damage to a ped with specific parameters for zone, UV offsets, rotation, scale, and initial aging.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param component Specific component or body part.
     * @param u UV texture coordinates for placing the decal in the specified zone.
     * @param v UV texture coordinates for placing the decal in the specified zone.
     * @param rotation Angle in degrees for the rotation of the blood decal.
     * @param scale Scale factor for the damage, ranging from 0.0 to 1.0.
     * @param forcedFrame Allows a specific frame of damage to be chosen (-1 for random selection).
     * @param preAge Number of seconds to pre-age the damage for an "old wound" effect (0.0 for fresh wound).
     * @param bloodName Name of the blood type, matching an entry in peddamage.xml.
     *
     * `APPLY_PED_BLOOD_SPECIFIC` (0xEF0D582CBF2D9B0F)
     */
    applyBloodSpecific(component: number, u: number, v: number, rotation: number, scale: number, forcedFrame: number, preAge: number, bloodName: string): this;
    /**
     * `NETWORK_APPLY_CACHED_PLAYER_HEAD_BLEND_DATA` (0x99B72C7ABDE5C910)
     */
    applyCachedPlayerHeadBlendData(player: Player | number): boolean;
    /**
     * ```
     * damages a ped with the given amount
     * ----
     * armorFirst means it will damage/lower the armor first before damaging the player.
     * setting damageAmount to a negative amount will cause the player or the armor (depending on armorFirst) to be healed by damageAmount instead.
     * ```
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `APPLY_DAMAGE_TO_PED` (0x697157CED63F18D4)
     */
    applyDamage(damageAmount: number, armorFirst: boolean): this;
    /**
     * ```
     * scar
     * blushing
     * cs_flush_anger
     * cs_flush_anger_face
     * bruise
     * bruise_large
     * herpes
     * ArmorBullet
     * basic_dirt_cloth
     * basic_dirt_skin
     * cs_trev1_dirt
     * ```
     * @param damageZone Refer to `ePedDecorationZone` in [GET_PED_DECORATION_ZONE_FROM_HASHES](#\_0x9FD452BFBE7A7A8B)
     *
     * `APPLY_PED_DAMAGE_DECAL` (0x397C38AA7B4A5F83)
     */
    applyDamageDecal(damageZone: PedDecorationZone | (number & {}), xOffset: number, yOffset: number, heading: number, scale: number, alpha: number, variation: number, fadeIn: boolean, decalName: string): this;
    /**
     * ```
     * Damage Packs:
     * "SCR_TrevorTreeBang"
     * "HOSPITAL_0"
     * "HOSPITAL_1"
     * "HOSPITAL_2"
     * "HOSPITAL_3"
     * "HOSPITAL_4"
     * "HOSPITAL_5"
     * "HOSPITAL_6"
     * "HOSPITAL_7"
     * "HOSPITAL_8"
     * "HOSPITAL_9"
     * "SCR_Dumpster"
     * "BigHitByVehicle"
     * "SCR_Finale_Michael_Face"
     * "SCR_Franklin_finb"
     * "SCR_Finale_Michael"
     * "SCR_Franklin_finb2"
     * "Explosion_Med"
     * "SCR_Torture"
     * "SCR_TracySplash"
     * "Skin_Melee_0"
     * Additional damage packs:
     * gist.github.com/alexguirre/f3f47f75ddcf617f416f3c8a55ae2227
     * ```
     *
     * `APPLY_PED_DAMAGE_PACK` (0x46DF918788CB093F)
     */
    applyDamagePack(damagePack: string, damage: number, mult: number): this;
    /**
     * `NETWORK_APPLY_PED_SCAR_DATA` (0xE66C690248F11150)
     */
    applyScarData(p1: number): this;
    /**
     * `GET_PED_ARMOUR` (0x9483AF821605B1D8)
     */
    get armour(): number;
    /**
     * ```
     * Sets the armor of the specified ped.
     * ped: The Ped to set the armor of.
     * amount: A value between 0 and 100 indicating the value to set the Ped's armor to.
     * ```
     *
     * `SET_PED_ARMOUR` (0xCEA04D83135264CC)
     */
    set armour(amount: number);
    /**
     * `ATTACH_SYNCHRONIZED_SCENE_TO_ENTITY` (0x272E4723B56A3B96)
     */
    static attachSynchronizedSceneToEntity(sceneID: number, entity: Entity | number, boneIndex: number): void;
    /**
     * Blocks *all* speech playing on the given ped, including speech triggered by natives such as [PLAY_PED_AMBIENT_SPEECH_WITH_VOICE_NATIVE](#\_0x3523634255FC3318)
     *
     * The flag itself is not synced, it must be called on each machine that wishes to suppress the speech.
     *
     * The `SuppressOutgoingNetworkSpeech` flag can be set to `false` if you want speech triggered locally through `PLAY_PED_AMBIENT_SPEECH_*` related native calls to still be audible on remote machines, even though it was blocked on the local one.
     * @param suppressOutgoingNetworkSpeech Defaults to `true`.
     *
     * `BLOCK_ALL_SPEECH_FROM_PED` (0xF8AD2EED7C47E8FE)
     */
    blockAllSpeech(shouldBlock: boolean, suppressOutgoingNetworkSpeech: boolean): this;
    /**
     * `BLOCK_PED_DEAD_BODY_SHOCKING_EVENTS` (0xE43A13C9E4CCCBCF)
     */
    blockDeadBodyShockingEvents(toggle: boolean): this;
    /**
     * `CAN_CREATE_RANDOM_PED` (0x3E8349C08E4B82E4)
     */
    static canCreateRandom(unk: boolean): boolean;
    /**
     * `CAN_CREATE_RANDOM_BIKE_RIDER` (0xEACEEDA81751915C)
     */
    static get canCreateRandomBikeRider(): boolean;
    /**
     * `CAN_CREATE_RANDOM_COPS` (0x5EE2CAFF7F17770D)
     */
    static get canCreateRandomCops(): boolean;
    /**
     * `CAN_CREATE_RANDOM_DRIVER` (0xB8EB95E5B4E56978)
     */
    static get canCreateRandomDriver(): boolean;
    /**
     * `CAN_PED_IN_COMBAT_SEE_TARGET` (0xEAD42DE3610D0721)
     */
    canInCombatSeeTarget(target: Ped | number): boolean;
    /**
     * `CAN_KNOCK_PED_OFF_VEHICLE` (0x51AC07A44D4F5B8A)
     */
    get canKnockOffVehicle(): boolean;
    /**
     * ```
     * Prevents the ped from going limp.
     * [Example: Can prevent peds from falling when standing on moving vehicles.]
     * ```
     *
     * `CAN_PED_RAGDOLL` (0x128F79EDCECE4FD5)
     */
    get canRagdoll(): boolean;
    /**
     * `CAN_PED_SEE_HATED_PED` (0x6CD5A433374D4CFB)
     */
    canSeeHatedPed(ped2: Ped | number): boolean;
    /**
     * ```
     * Returns the hash of the weapon/model/object that killed the ped.
     * ```
     *
     * `GET_PED_CAUSE_OF_DEATH` (0x16FFE42AB2D2DC59)
     */
    get causeOfDeath(): number;
    /**
     * `CLEAR_ALL_PED_PROPS` (0xCD8A7537A9B52F06)
     */
    clearAllProps(): this;
    /**
     * `CLEAR_ALL_PED_VEHICLE_FORCED_SEAT_USAGE` (0xE6CA85E7259CE16B)
     */
    clearAllVehicleForcedSeatUsage(): this;
    /**
     * `CLEAR_PED_ALTERNATE_MOVEMENT_ANIM` (0xD8D19675ED5FBDCE)
     */
    clearAlternateMovementAnim(stance: number, p2: number): this;
    /**
     * `CLEAR_PED_ALTERNATE_WALK_ANIM` (0x8844BBFCE30AA9E9)
     */
    clearAlternateWalkAnim(p1: number): this;
    /**
     * Clears the blood on a ped.
     *
     * `CLEAR_PED_BLOOD_DAMAGE` (0x8FE22675A5A45817)
     */
    clearBloodDamage(): this;
    /**
     * ```
     * Somehow related to changing ped's clothes.
     * ```
     *
     * `CLEAR_PED_BLOOD_DAMAGE_BY_ZONE` (0x56E3B78C5408D9F4)
     */
    clearBloodDamageByZone(p1: number): this;
    /**
     * ```
     * CLEAR_PED_*
     * ```
     *
     * `CLEAR_PED_COVER_CLIPSET_OVERRIDE` (0xC79196DCB36F6121)
     */
    clearCoverClipsetOverride(): this;
    /**
     * ```
     * p1: from 0 to 5 in the b617d scripts.
     * p2: "blushing" and "ALL" found in the b617d scripts.
     * ```
     *
     * `CLEAR_PED_DAMAGE_DECAL_BY_ZONE` (0x523C79AEEFCC4A2A)
     */
    clearDamageDecalByZone(p1: number, p2: string): this;
    /**
     * `CLEAR_PED_DECORATIONS` (0x0E5173C163976E38)
     */
    clearDecorations(): this;
    /**
     * `CLEAR_PED_DECORATIONS_LEAVE_SCARS` (0xE3B27E70CEAB9F0C)
     */
    clearDecorationsLeaveScars(): this;
    /**
     * `CLEAR_PED_DRIVE_BY_CLIPSET_OVERRIDE` (0x4AFE3690D7E0B5AC)
     */
    clearDriveByClipsetOverride(): this;
    /**
     * `CLEAR_DRIVEBY_TASK_UNDERNEATH_DRIVING_TASK` (0xC35B5CDB2824CF69)
     */
    clearDrivebyTaskUnderneathDrivingTask(): this;
    /**
     * `CLEAR_PED_ENV_DIRT` (0x6585D955A68452A5)
     */
    clearEnvDirt(): this;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `CLEAR_FACIAL_CLIPSET_OVERRIDE` (0x637822DC2AFEEBF8)
     */
    clearFacialClipsetOverride(): this;
    /**
     * `CLEAR_FACIAL_IDLE_ANIM_OVERRIDE` (0x726256CC1EEB182F)
     */
    clearFacialIdleAnimOverride(): this;
    /**
     * `CLEAR_PED_LAST_DAMAGE_BONE` (0x8EF6B7AC68E2F01B)
     */
    clearLastDamageBone(): this;
    /**
     * Does NOT seem to work with HAS_PED_BEEN_DAMAGED_BY_WEAPON. Use CLEAR_ENTITY_LAST_WEAPON_DAMAGE and HAS_ENTITY_BEEN_DAMAGED_BY_WEAPON instead.
     *
     * `CLEAR_PED_LAST_WEAPON_DAMAGE` (0x0E98F88A24C5F4B8)
     */
    clearLastWeaponDamage(): this;
    /**
     * `CLEAR_PED_NON_CREATION_AREA` (0x2E05208086BA0651)
     */
    static clearNonCreationArea(): void;
    /**
     * `CLEAR_PED_PARACHUTE_PACK_VARIATION` (0x1280804F7CFD2D6C)
     */
    clearParachutePackVariation(): this;
    /**
     * @param propId The prop id you want to clear from the ped. Refer to [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F).
     *
     * `CLEAR_PED_PROP` (0x0943E5B8E078E76E)
     */
    clearProp(propId: AnchorPoints | (number & {})): this;
    /**
     * ```
     * There seem to be 26 flags
     * ```
     *
     * `CLEAR_RAGDOLL_BLOCKING_FLAGS` (0xD86D101FCFD00A4B)
     */
    clearRagdollBlockingFlags(flags: number): this;
    /**
     * ```
     * Clears the relationship between two groups. This should be called twice (once for each group).
     * Relationship types:
     * 0 = Companion
     * 1 = Respect
     * 2 = Like
     * 3 = Neutral
     * 4 = Dislike
     * 5 = Hate
     * 255 = Pedestrians
     * (Credits: Inco)
     * Example:
     * PED::CLEAR_RELATIONSHIP_BETWEEN_GROUPS(2, l_1017, 0xA49E591C);
     * PED::CLEAR_RELATIONSHIP_BETWEEN_GROUPS(2, 0xA49E591C, l_1017);
     * ```
     *
     * `CLEAR_RELATIONSHIP_BETWEEN_GROUPS` (0x5E29243FB56FC6D4)
     */
    static clearRelationshipBetweenGroups(relationship: number, group1: number | string, group2: number | string): void;
    /**
     * Removes the scubagear (for mp male: component id: 8, drawableId: 123, textureId: any) from peds. Does not play the 'remove scuba gear' animation, but instantly removes it.
     *
     * `CLEAR_PED_SCUBA_GEAR_VARIATION` (0xB50EB4CCB29704AC)
     */
    clearScubaGearVariation(): this;
    /**
     * `CLEAR_PED_SECONDARY_TASK` (0x176CECF6F920D707)
     */
    clearSecondaryTask(): this;
    /**
     * `CLEAR_PED_STORED_HAT_PROP` (0x687C0B594907D2E8)
     */
    clearStoredHatProp(): this;
    /**
     * Clear a ped's tasks. Stop animations and other tasks created by scripts.
     *
     * `CLEAR_PED_TASKS` (0xE1EF3C1216AFF2CD)
     */
    clearTasks(): this;
    /**
     * Immediately stops the pedestrian from whatever it's doing. The difference between this and [CLEAR_PED_TASKS](#\_0xE1EF3C1216AFF2CD) is that this one teleports the ped but does not change the position of the ped.
     *
     * `CLEAR_PED_TASKS_IMMEDIATELY` (0xAAA34F8A7CB32098)
     */
    clearTasksImmediately(): this;
    /**
     * ```
     * It clears the wetness of the selected Ped/Player. Clothes have to be wet to notice the difference.
     * ```
     *
     * `CLEAR_PED_WETNESS` (0x9C720776DAA43E7E)
     */
    clearWetness(): this;
    /**
     * Creates a copy of the passed ped, optionally setting it as local and/or shallow-copying the head blend data.
     * @param isNetwork Whether or not the ped should be registered as a network object.
     * @param bScriptHostPed Script host flag.
     * @param copyHeadBlendFlag If true, head blend data is referenced, not copied.
     *
     * `CLONE_PED` (0xEF29A16337FACADB)
     */
    clone(isNetwork: boolean, bScriptHostPed: boolean, copyHeadBlendFlag: boolean): Ped | undefined;
    /**
     * Used one time in fmmc_launcher.c instead of CLONE_PED because ?
     *
     * `CLONE_PED_EX` (0x668FD40BCBA5DE48)
     */
    cloneEx(heading: number, isNetwork: boolean, bScriptHostPed: boolean, p4: number): Ped | undefined;
    /**
     * ```
     * Copies ped's components and props to targetPed.
     * ```
     *
     * `CLONE_PED_TO_TARGET` (0xE952D6431689AD9A)
     */
    cloneToTarget(targetPed: Ped | number): this;
    /**
     * `CLONE_PED_TO_TARGET_EX` (0x148B08C2D2ACB884)
     */
    cloneToTargetEx(targetPed: Ped | number, p2: number): this;
    /**
     * Returns number of variation collections available for the given Ped.
     *
     * Collections are groups of drawable components or props available for the given Ped. Usually collection corresponds to a certain DLC or the base game. See [SET_PED_COLLECTION_COMPONENT_VARIATION](#\_0x88711BBA), [SET_PED_COLLECTION_PROP_INDEX](#\_0x75240BCB), [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271) etc natives for more details on how to work with collections.
     *
     * `GET_PED_COLLECTIONS_COUNT` can be used together with [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) to list all collections attached to Ped.
     *
     * `GET_PED_COLLECTIONS_COUNT` (0x45946359)
     */
    get collectionsCount(): number;
    /**
     * `GET_PED_COMBAT_MOVEMENT` (0xDEA92412FCAEB3F5)
     */
    get combatMovement(): number;
    /**
     * ```
     * 0 - Stationary (Will just stand in place)
     * 1 - Defensive (Will try to find cover and very likely to blind fire)
     * 2 - Offensive (Will attempt to charge at enemy but take cover as well)
     * 3 - Suicidal Offensive (Will try to flank enemy in a suicidal attack)
     * ```
     *
     * `SET_PED_COMBAT_MOVEMENT` (0x4D9CA1009AFBD057)
     */
    set combatMovement(combatMovement: number);
    /**
     * `GET_PED_COMBAT_RANGE` (0xF9D9F7F2DB8E2FA0)
     */
    get combatRange(): number;
    /**
     * Define the scope within which the ped will engage in combat with the target.
     *
     * ```cpp
     * enum eCombatRange {
     *     CR_NEAR = 0, // keeps within 5-15m
     *     CR_MEDIUM = 1, // keeps within 7-30m
     *     CR_FAR = 2, // keeps within 15-40m
     *     CR_VERY_FAR = 3 // keeps within 22-45m
     * };
     * ```
     * @param range See `eCombatRange` enum.
     *
     * `SET_PED_COMBAT_RANGE` (0x3C606747B23E497B)
     */
    set combatRange(range: CombatRange | (number & {}));
    /**
     * ```
     * Forces the ped to use the mounted weapon.
     * Returns false if task is not possible.
     * ```
     *
     * `CONTROL_MOUNTED_WEAPON` (0xDCFE42068FE0135A)
     */
    controlMountedWeapon(): boolean;
    /**
     * As per the name, this native creates a "fake" gamer tag that is attached to a specific ped.
     * Unlike "real" gamer tags, you cannot set the crew colour of these gamer tags.
     *
     * To create gamer tags for actual players and for more gamer tag information, see [CREATE_MP_GAMER_TAG_WITH_CREW_COLOR](#\_0x6DD05E9D83EFA4C9).
     * @param username The name displayed on the gamer tag.
     * @param crewIsPrivate If the crew is private. Public crews have a pointed end cap, private crews do not.
     * @param crewIsRockstar If the crew is a Rockstar crew. Rockstar crews include a Rockstar logo before the name.
     * @param crewName The name of the crew.
     * @param crewRank The rank from 1-5 that the player is within the crew. Use 0 if the player is the founder of the crew. Only relevant for private crews.
     *
     * `CREATE_FAKE_MP_GAMER_TAG` (0xBFEFE3321A3F5015)
     */
    createFakeMpGamerTag(username: string, crewIsPrivate: boolean, crewIsRockstar: boolean, crewName: string, crewRank: number): number;
    /**
     * ```
     * Creates a new NaturalMotion message.
     * startImmediately: If set to true, the character will perform the message the moment it receives it by GIVE_PED_NM_MESSAGE. If false, the Ped will get the message but won't perform it yet. While it's a boolean value, if negative, the message will not be initialized.
     * messageId: The ID of the NaturalMotion message.
     * If a message already exists, this function does nothing. A message exists until the point it has been successfully dispatched by GIVE_PED_NM_MESSAGE.
     * ```
     *
     * `CREATE_NM_MESSAGE` (0x418EF2A1BCE56685)
     */
    static createNmMessage(startImmediately: boolean, messageId: number): void;
    /**
     * `CREATE_PARACHUTE_BAG_OBJECT` (0x8C4F3BF23B6237DB)
     */
    createParachuteBagObject(p1: boolean, p2: boolean): Prop | undefined;
    /**
     * ```
     * vb.net
     * Dim ped_handle As Integer
     *                     With Game.Player.Character
     *                         Dim pos As Vector3 = .Position + .ForwardVector * 3
     *                         ped_handle = Native.Function.Call(Of Integer)(Hash.CREATE_RANDOM_PED, pos.X, pos.Y, pos.Z)
     *                     End With
     * Creates a Ped at the specified location, returns the Ped Handle.
     * Ped will not act until SET_PED_AS_NO_LONGER_NEEDED is called.
     * ```
     *
     * `CREATE_RANDOM_PED` (0xB4AC7D0CF06BFE8F)
     */
    static createRandom(pos: Vec3Like): Ped | undefined;
    /**
     * ```
     * p6 always 2 (but it doesnt seem to matter...)
     * roll and pitch 0
     * yaw to Ped.rotation
     * ```
     *
     * `CREATE_SYNCHRONIZED_SCENE` (0x8C18E0F9080ADD73)
     */
    static createSynchronizedScene(coords: Vec3Like, roll: number, pitch: number, yaw: number, p6: number): number;
    /**
     * `CREATE_SYNCHRONIZED_SCENE_2` (0x62EC273D00187DCA)
     */
    static createSynchronizedScene2(coords: Vec3Like, radius: number, object: number | string): number;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `GET_CURRENT_PED_WEAPON_ENTITY_INDEX` (0x3B390A939AF0B5FC)
     */
    get currentWeaponEntityIndex(): Entity | undefined;
    /**
     * Returns a list of decorations applied to a ped.
     *
     * The data returned adheres to the following layout:
     *
     * ```
     * [ [ collectionHash1, overlayHash1 ], ..., [c ollectionHashN, overlayHashN ] ]
     * ```
     *
     * This command will return undefined data if invoked on a remote player ped.
     *
     * `GET_PED_DECORATIONS` (0x7CCE1163)
     */
    get decorations(): unknown;
    /**
     * `GET_PED_DECORATIONS_STATE` (0x71EAB450D86954A1)
     */
    get decorationsState(): number;
    /**
     * ```
     * Deletes the specified ped, then sets the handle pointed to by the pointer to NULL.
     * ```
     *
     * `DELETE_PED` (0x9614299DCB53E54B)
     */
    delete(): void;
    /**
     * `GET_PED_DESIRED_MOVE_BLEND_RATIO` (0x8517D4A6CA8513ED)
     */
    get desiredMoveBlendRatio(): number;
    /**
     * `SET_PED_DESIRED_MOVE_BLEND_RATIO` (0x1E982AC8716912C5)
     */
    set desiredMoveBlendRatio(p1: number);
    /**
     * `DETACH_SYNCHRONIZED_SCENE` (0x6D38F1F04CBB37EA)
     */
    static detachSynchronizedScene(sceneID: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `GET_PED_DIES_IN_WATER` (0x65671A4FB8218930)
     */
    get diesInWater(): boolean;
    /**
     * `SET_PED_DIES_IN_WATER` (0x56CEF0AC79073BDE)
     */
    set diesInWater(toggle: boolean);
    /**
     * `DISABLE_HEAD_BLEND_PALETTE_COLOR` (0xA21C118553BBDF02)
     */
    disableHeadBlendPaletteColor(): this;
    /**
     * `DISABLE_PED_HEATSCALE_OVERRIDE` (0x600048C60D5C2C51)
     */
    disableHeatscaleOverride(): this;
    /**
     * `DISABLE_PED_PAIN_AUDIO` (0xA9A41C1E940FB0E8)
     */
    disablePainAudio(shouldDisable: boolean): this;
    /**
     * Checks if the context exists for the ped, searching through the voices in its PedVoiceGroup.
     *
     * The final argument can be set to true to allow searching in backup PVGs
     *
     * `DOES_CONTEXT_EXIST_FOR_THIS_PED` (0x49B99BF3FDA89A7A)
     */
    doesContextExistForThis(speechName: string, allowBackupPVGs: boolean): boolean;
    /**
     * ```
     * Returns whether the ped's blip is controlled by the game.
     * It's the default blip you can see on enemies during freeroam in singleplayer (the one that fades out quickly).
     * ```
     *
     * `DOES_PED_HAVE_AI_BLIP` (0x15B8ECF844EE67ED)
     */
    get doesHaveAiBlip(): boolean;
    /**
     * `DOES_RELATIONSHIP_GROUP_EXIST` (0xCC6E3B6BB69501F1)
     */
    static doesRelationshipGroupExist(groupHash: number | string): boolean;
    /**
     * `DOES_SCENARIO_BLOCKING_AREA_EXIST` (0x8A24B067D175A7BD)
     */
    static doesScenarioBlockingAreaExist(coords1: Vec3Like, coords2: Vec3Like): boolean;
    /**
     * `DROP_AMBIENT_PROP` (0xAFF4710E2A0A6C12)
     */
    dropAmbientProp(): this;
    /**
     * Use [`SetPedIlluminatedClothingGlowIntensity`](#\_0x4E90D746056E273D) to set the illuminated clothing glow intensity for a specific ped.
     *
     * `GET_PED_EMISSIVE_INTENSITY` (0x1461B28A06717D68)
     */
    get emissiveIntensity(): number;
    /**
     * This native sets the glow intensity of illuminated clothing items.
     *
     * This native does **NOT** need to be executed every tick.
     * This native is **NOT** synced with other connected players, you will have to set the opacity on the ped on all clients individually.
     *
     * Glow intensity is a value between `0.0` and `1.0`.
     *
     * In some older decompiled scripts this is known as `_SET_PED_REFLECTION_INTENSITY`.
     * Since there's no joaat hash for this, I find `_SET_PED_ILLUMINATED_CLOTHING_GLOW_INTENSITY` more descriptive than `_SET_PED_REFLECTION_INTENSITY`.
     *
     * Use [`GetPedIlluminatedClothingGlowIntensity`](#\_0x1461B28A06717D68) to get the illuminated clothing glow intensity of a specific ped.
     *
     * Intensity: `1.0`:
     * ![](https://www.vespura.com/hi/i/2018-11-13\_17-03\_c2e23\_229.png)
     *
     * Intensity: `0.0`:
     * ![](https://www.vespura.com/hi/i/2018-11-13\_17-03\_35c33\_230.png)
     *
     * **Examples code result**:
     * ![](https://www.vespura.com/hi/i/2018-11-13\_17-11\_10199\_232.gif)
     *
     * (Direct link if embed doesn't work: [here](https://www.vespura.com/hi/i/2018-11-13\_17-11\_10199\_232.gif))
     * @param intensity The glow intensity, value between `0.0` and `1.0`.
     *
     * `SET_PED_EMISSIVE_INTENSITY` (0x4E90D746056E273D)
     */
    set emissiveIntensity(intensity: number);
    /**
     * ```
     * Makes the ped jump around like they're in a tennis match
     * ```
     *
     * `ENABLE_TENNIS_MODE` (0x28A04B411933F8A6)
     */
    enableTennisMode(toggle: boolean, p2: boolean): this;
    /**
     * `GET_PED_ENVEFF_SCALE` (0x9C14D30395A51A3C)
     */
    get enveffScale(): number;
    /**
     * ```
     * Values look to be between 0.0 and 1.0
     * From decompiled scripts: 0.0, 0.6, 0.65, 0.8, 1.0
     * You are correct, just looked in IDA it breaks from the function if it's less than 0.0f or greater than 1.0f.
     * ```
     *
     * `SET_PED_ENVEFF_SCALE` (0xBF29516833893561)
     */
    set enveffScale(value: number);
    /**
     * Applies lethal damage (FLT_MAX) to the `SKEL_Head` bone of the specified ped using the weapon passed, leading to the
     * ped's untimely demise.
     *
     * The naming of the native is a legacy leftover (formerly EXPLODE_CHAR_HEAD in GTA3) as in the early 3D GTA games, lethal
     * damage to a ped head would 'explode' it.
     *
     * Do note that this native function does not work in multiplayer/network environment.
     * @param weaponHash The weapon to attribute the damage to.
     *
     * `EXPLODE_PED_HEAD` (0x2D05CED3A38D0F3A)
     */
    explodeHead(weaponHash: number | string): this;
    /**
     * ```
     * WEAPON::EXPLODE_PROJECTILES(PLAYER::PLAYER_PED_ID(), func_221(0x00000003), 0x00000001);
     * ```
     *
     * `EXPLODE_PROJECTILES` (0xFC4BD125DE7611E4)
     */
    explodeProjectiles(weaponHash: number | string, p2: boolean): this;
    /**
     * A getter for [\_SET_PED_EYE_COLOR](#\_0x50B56988B170AFDF). Returns -1 if fails to get.
     *
     * `GET_PED_EYE_COLOR` (0xA47B860F)
     */
    get eyeColor(): number;
    /**
     * Used for freemode (online) characters.
     *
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
     * `SET_PED_EYE_COLOR` (0x50B56988B170AFDF)
     */
    set eyeColor(index: number);
    /**
     * `FINALIZE_HEAD_BLEND` (0x4668D80430D6C299)
     */
    finalizeHeadBlend(): this;
    /**
     * Native is significantly more complicated than simply generating a random vector & length.
     *
     * The 'point' is either 400.0 or 250.0 units away from the Ped's current coordinates; and paths into functions like rage::grcViewport\_\__IsSphereVisible.
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `FIND_RANDOM_POINT_IN_SPACE` (0x8DC9675797123522)
     */
    findRandomPointInSpace(): Vector3;
    /**
     * `FORCE_PED_AI_AND_ANIMATION_UPDATE` (0x2208438012482A1A)
     */
    forceAiAndAnimationUpdate(p1?: boolean, p2?: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_PED_FORCE_GAME_STATE_UPDATE` (0xF0BC9BCD24A511D5)
     */
    forceGameStateUpdate(): this;
    /**
     * ```cpp
     * enum ePedMotionState
     * {
     *     MOTIONSTATE_NONE = -294553821, // MotionState_None
     *     MOTIONSTATE_IDLE = -1871534317, // MotionState_Idle
     *     MOTIONSTATE_WALK = -668482597, // MotionState_Walk
     *     MOTIONSTATE_RUN = -530524, // MotionState_Run
     *     MOTIONSTATE_SPRINT = -1115154469, // MotionState_Sprint
     *     MOTIONSTATE_CROUCH_IDLE = 1140525470, // MotionState_Crouch_Idle
     *     MOTIONSTATE_CROUCH_WALK = 147004056, // MotionState_Crouch_Walk
     *     MOTIONSTATE_CROUCH_RUN = 898879241, // MotionState_Crouch_Run
     *     MOTIONSTATE_DONOTHING = 247561816, // MotionState_DoNothing
     *     MOTIONSTATE_ANIMATEDVELOCITY = 1427811395, // MotionState_AnimatedVelocity
     *     MOTIONSTATE_INVEHICLE = -1797663347, // MotionState_InVehicle
     *     MOTIONSTATE_AIMING = 1063765679, // MotionState_Aiming
     *     MOTIONSTATE_DIVING_IDLE = 1212730861, // MotionState_Diving_Idle
     *     MOTIONSTATE_DIVING_SWIM = -1855028596, // MotionState_Diving_Swim
     *     MOTIONSTATE_SWIMMING_TREADWATER = -776007225, // MotionState_Swimming_TreadWater
     *     MOTIONSTATE_DEAD = 230360860, // MotionState_Dead
     *     MOTIONSTATE_STEALTH_IDLE = 1110276645, // MotionState_Stealth_Idle
     *     MOTIONSTATE_STEALTH_WALK = 69908130, // MotionState_Stealth_Walk
     *     MOTIONSTATE_STEALTH_RUN = -83133983, // MotionState_Stealth_Run
     *     MOTIONSTATE_PARACHUTING = -1161760501, // MotionState_Parachuting
     *     MOTIONSTATE_ACTIONMODE_IDLE = -633298724, // MotionState_ActionMode_Idle
     *     MOTIONSTATE_ACTIONMODE_WALK = -762290521, // MotionState_ActionMode_Walk
     *     MOTIONSTATE_ACTIONMODE_RUN = 834330132, // MotionState_ActionMode_Run
     *     MOTIONSTATE_JETPACK = 1398696542 // MotionState_Jetpack
     * }
     * ```
     * @param motionStateHash The motion state hash.
     * @param shouldReset If the motion state should be set even if the ped is already in the specified motion state.
     * @param updateState Integer but treated as a boolean (only allows 1 or 0). Sets ped reset flags `CPED_RESET_FLAG_ForcePreCameraAiAnimUpdateIfFirstPerson` and `CPED_RESET_FLAG_ForcePostCameraAnimUpdate`.
     * @param forceAIPreCameraUpdate If `updateState` is 1, will set either `CPED_RESET_FLAG_ForcePreCameraAIUpdate` (if true) or `CPED_RESET_FLAG_ForcePostCameraAIUpdate` (if false) ped reset flags.
     *
     * `FORCE_PED_MOTION_STATE` (0xF28965D04F570DCA)
     */
    forceMotionState(motionStateHash: number | string, shouldReset: boolean, updateState: number, forceAIPreCameraUpdate: boolean): boolean;
    /**
     * `FORCE_PED_TO_OPEN_PARACHUTE` (0x16E42E800B472221)
     */
    forceToOpenParachute(): this;
    /**
     * `FREEZE_PED_CAMERA_ROTATION` (0xFF287323B0E2C69A)
     */
    freezeCameraRotation(): this;
    /**
     * `GET_PED_AMMO_BY_TYPE` (0x39D22031557946C1)
     */
    getAmmoByType(ammoType: number | string): number;
    /**
     * `GET_AMMO_IN_CLIP` (0x2E1202248937775C)
     */
    getAmmoInClip(weaponHash: number | string, ammo: number): [result: boolean, ammo: number];
    /**
     * ```
     * WEAPON::GET_AMMO_IN_PED_WEAPON(PLAYER::PLAYER_PED_ID(), a_0)
     * From decompiled scripts
     * Returns total ammo in weapon
     * GTALua Example :
     * natives.WEAPON.GET_AMMO_IN_PED_WEAPON(plyPed, WeaponHash)
     * ```
     *
     * `GET_AMMO_IN_PED_WEAPON` (0x015A522136D7F951)
     */
    getAmmoInWeapon(weaponhash: number | string): number;
    /**
     * ```
     * Returns the current ammo type of the specified ped's specified weapon.
     *
     * MkII magazines will change the return value, like Pistol MkII returning AMMO_PISTOL without any components and returning AMMO_PISTOL_TRACER after Tracer Rounds component is attached.
     *
     * Use 0xF489B44DD5AF4BD9 if you always want AMMO_PISTOL.
     * ```
     *
     * `GET_PED_AMMO_TYPE_FROM_WEAPON` (0x7FEAD38B326B9F74)
     */
    getAmmoTypeFromWeapon(weaponHash: number | string): number;
    /**
     * ```
     * Returns the base/default ammo type of the specified ped's specified weapon.
     *
     * Use GET_PED_AMMO_TYPE_FROM_WEAPON if you want current ammo type (like AMMO_MG_INCENDIARY/AMMO_MG_TRACER while using MkII magazines) and use this if you want base ammo type. (AMMO_MG)
     * ```
     *
     * `GET_PED_AMMO_TYPE_FROM_WEAPON_2` (0xF489B44DD5AF4BD9)
     */
    getAmmoTypeFromWeapon2(weaponHash: number | string): number;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `GET_ANIM_INITIAL_OFFSET_POSITION` (0xBE22B26DD764C040)
     */
    static getAnimInitialOffsetPosition(animDict: string, animName: string, coords: Vec3Like, rot: Vec3Like, p8: number, p9: number): Vector3;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `GET_ANIM_INITIAL_OFFSET_ROTATION` (0x4B805E6046EE9E47)
     */
    static getAnimInitialOffsetRotation(animDict: string, animName: string, coords: Vec3Like, rot: Vec3Like, p8: number, p9: number): Vector3;
    /**
     * `GET_PED_AS_GROUP_LEADER` (0x5CCE68DBD5FE93EC)
     */
    static getAsGroupLeader(groupID: number): Ped | undefined;
    /**
     * ```
     * from fm_mission_controller.c4 (variable names changed for clarity):
     * int groupID = PLAYER::GET_PLAYER_GROUP(PLAYER::PLAYER_ID());
     * PED::GET_GROUP_SIZE(group, &unused, &groupSize);
     * if (groupSize >= 1) {
     * . . . . for (int memberNumber = 0; memberNumber < groupSize; memberNumber++) {
     * . . . . . . . . Ped ped1 = PED::GET_PED_AS_GROUP_MEMBER(groupID, memberNumber);
     * . . . . . . . . //and so on
     * ```
     *
     * `GET_PED_AS_GROUP_MEMBER` (0x51455483CF23ED97)
     */
    static getAsGroupMember(groupID: number, memberNumber: number): Ped | undefined;
    /**
     * @param ignoreAmmoCount If set to true, the best weapon can have no ammo, otherwise, it will return the best weapon with ammo. Default value is `0`.
     *
     * `GET_BEST_PED_WEAPON` (0x8483E98E8B888AE2)
     */
    getBestWeapon(ignoreAmmoCount: boolean): number;
    /**
     * ```
     * Gets the position of the specified bone of the specified ped.
     * ped: The ped to get the position of a bone from.
     * boneId: The ID of the bone to get the position from. This is NOT the index.
     * offsetX: The X-component of the offset to add to the position relative to the bone's rotation.
     * offsetY: The Y-component of the offset to add to the position relative to the bone's rotation.
     * offsetZ: The Z-component of the offset to add to the position relative to the bone's rotation.
     * ```
     *
     * `GET_PED_BONE_COORDS` (0x17C07FC640E86B4E)
     */
    getBoneCoords(boneId: number, offset: Vec3Like): Vector3;
    /**
     * ```cpp
     * enum ePedBoneId : uint16_t
     * {
     *     SKEL_ROOT = 0x0,
     *     SKEL_Pelvis = 0x2E28,
     *     SKEL_L_Thigh = 0xE39F,
     *     SKEL_L_Calf = 0xF9BB,
     *     SKEL_L_Foot = 0x3779,
     *     SKEL_L_Toe0 = 0x83C,
     *     EO_L_Foot = 0x84C5,
     *     EO_L_Toe = 0x68BD,
     *     IK_L_Foot = 0xFEDD,
     *     PH_L_Foot = 0xE175,
     *     MH_L_Knee = 0xB3FE,
     *     SKEL_R_Thigh = 0xCA72,
     *     SKEL_R_Calf = 0x9000,
     *     SKEL_R_Foot = 0xCC4D,
     *     SKEL_R_Toe0 = 0x512D,
     *     EO_R_Foot = 0x1096,
     *     EO_R_Toe = 0x7163,
     *     IK_R_Foot = 0x8AAE,
     *     PH_R_Foot = 0x60E6,
     *     MH_R_Knee = 0x3FCF,
     *     RB_L_ThighRoll = 0x5C57,
     *     RB_R_ThighRoll = 0x192A,
     *     SKEL_Spine_Root = 0xE0FD,
     *     SKEL_Spine0 = 0x5C01,
     *     SKEL_Spine1 = 0x60F0,
     *     SKEL_Spine2 = 0x60F1,
     *     SKEL_Spine3 = 0x60F2,
     *     SKEL_L_Clavicle = 0xFCD9,
     *     SKEL_L_UpperArm = 0xB1C5,
     *     SKEL_L_Forearm = 0xEEEB,
     *     SKEL_L_Hand = 0x49D9,
     *     SKEL_L_Finger00 = 0x67F2,
     *     SKEL_L_Finger01 = 0xFF9,
     *     SKEL_L_Finger02 = 0xFFA,
     *     SKEL_L_Finger10 = 0x67F3,
     *     SKEL_L_Finger11 = 0x1049,
     *     SKEL_L_Finger12 = 0x104A,
     * [...]
     *
     * `GET_PED_BONE_INDEX` (0x3F428D08BE5AAE31)
     */
    getBoneIndex(boneId: number): PedBoneId | (number & {});
    /**
     * ```
     * Gets the closest ped in a radius.
     * Ped Types:
     * Any ped = -1
     * Player = 1
     * Male = 4
     * Female = 5
     * Cop = 6
     * Human = 26
     * SWAT = 27
     * Animal = 28
     * Army = 29
     * ------------------
     * P4 P5 P7 P8
     * 1  0  x  x  = return nearest walking Ped
     * 1  x  0  x  = return nearest walking Ped
     * x  1  1  x  = return Ped you are using
     * 0  0  x  x  = no effect
     * 0  x  0  x  = no effect
     * x = can be 1 or 0. Does not have any obvious changes.
     * This function does not return ped who is:
     * 1. Standing still
     * 2. Driving
     * 3. Fleeing
     * 4. Attacking
     * This function only work if the ped is:
     * 1. walking normally.
     * 2. waiting to cross a road.
     * Note: PED::GET_PED_NEARBY_PEDS works for more peds.
     * ```
     *
     * `GET_CLOSEST_PED` (0xC33AB876A77F8164)
     */
    static getClosest(coords: Vec3Like, radius: number, p4: boolean, p5: boolean, p7: boolean, p8: boolean, pedType: number): [result: boolean, outPed: Ped | undefined];
    /**
     * Gets local index inside a collection (which can be obtained using [GET_PED_COLLECTION_NAME_FROM_DRAWABLE](#\_0xD6BBA48B)) for the given global drawable ID. The collection name and index are used in functions like [SET_PED_COLLECTION_COMPONENT_VARIATION](#\_0x88711BBA).
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param drawableId Global drawable ID. Same as set in [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80). Global drawable ID points to drawables as if drawables from all collections for the given component are placed into one continuous array.
     *
     * `GET_PED_COLLECTION_LOCAL_INDEX_FROM_DRAWABLE` (0x94EB1FE4)
     */
    getCollectionLocalIndexFromDrawable(componentId: number, drawableId: number): number;
    /**
     * Gets local index inside a collection (which can be obtained using [GET_PED_COLLECTION_NAME_FROM_PROP](#\_0x8ED0C17)) for the given global prop index. The collection name and index are used in functions like [SET_PED_COLLECTION_PROP_INDEX](#\_0x75240BCB).
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param propIndex Global prop index. Same as set by `drawableId` in [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F). Global prop index points to prop as if props from all collections for the given component are placed into one continuous array.
     *
     * `GET_PED_COLLECTION_LOCAL_INDEX_FROM_PROP` (0xFBDB885F)
     */
    getCollectionLocalIndexFromProp(anchorPoint: number, propIndex: number): number;
    /**
     * Returns name of collection under given index for the given Ped.
     *
     * Collections are groups of drawable components or props available for the given Ped. Usually collection corresponds to a certain DLC or the base game. See [SET_PED_COLLECTION_COMPONENT_VARIATION](#\_0x88711BBA), [SET_PED_COLLECTION_PROP_INDEX](#\_0x75240BCB), [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271) etc natives for more details on how to work with collections.
     *
     * `GET_PED_COLLECTION_NAME` can be used together with [GET_PED_COLLECTIONS_COUNT](#\_0x45946359) to list all collections attached to Ped.
     * @param index The target collection index
     *
     * `GET_PED_COLLECTION_NAME` (0xFED5D83A)
     */
    getCollectionName(index: number): string;
    /**
     * Gets collection name for the given global drawable ID. Together with [GET_PED_COLLECTION_LOCAL_INDEX_FROM_DRAWABLE](#\_0x94EB1FE4) is used to get collection and local index (inside the given collection) of the drawable. The collection name and index are used in functions like [SET_PED_COLLECTION_COMPONENT_VARIATION](#\_0x88711BBA).
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param drawableId Global drawable ID. Same as set in [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80). Global drawable ID points to drawables as if drawables from all collections for the given component are placed into one continuous array.
     *
     * `GET_PED_COLLECTION_NAME_FROM_DRAWABLE` (0xD6BBA48B)
     */
    getCollectionNameFromDrawable(componentId: number, drawableId: number): string;
    /**
     * Gets collection name for the given global prop index. Together with [GET_PED_COLLECTION_LOCAL_INDEX_FROM_PROP](#\_0xFBDB885F) is used to get collection and local index (inside the given collection) of the prop. The collection name and index are used in functions like [SET_PED_COLLECTION_PROP_INDEX](#\_0x75240BCB).
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param propIndex Global prop index. Same as set by `drawableId` in [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F). Global prop index points to prop as if props from all collections for the given component are placed into one continuous array.
     *
     * `GET_PED_COLLECTION_NAME_FROM_PROP` (0x8ED0C17)
     */
    getCollectionNameFromProp(anchorPoint: number, propIndex: number): string;
    /**
     * ```
     * p0: Ped Handle
     * p1: int i | 0 <= i <= 27
     * p1 probably refers to the attributes configured in combatbehavior.meta. There are 13. Example:
     * <BlindFireChance value="0.1"/>
     * <WeaponShootRateModifier value="1.0"/>
     * <TimeBetweenBurstsInCover value="1.25"/>
     * <BurstDurationInCover value="2.0"/>
     * <TimeBetweenPeeks value="10.0"/>
     * <WeaponAccuracy value="0.18"/>
     * <FightProficiency value="0.8"/>
     * <StrafeWhenMovingChance value="1.0"/>
     * <WalkWhenStrafingChance value="0.0"/>
     * <AttackWindowDistanceForCover value="55.0"/>
     * <TimeToInvalidateInjuredTarget value="9.0"/>
     * <TriggerChargeTime_Near value="4.0"/>
     * <TriggerChargeTime_Far value="10.0"/>
     * -------------Confirmed by editing combatbehavior.meta:
     * p1:
     * 0=BlindFireChance
     * 1=BurstDurationInCover
     * 3=TimeBetweenBurstsInCover
     * 4=TimeBetweenPeeks
     * 5=StrafeWhenMovingChance
     * 8=WalkWhenStrafingChance
     * 11=AttackWindowDistanceForCover
     * 12=TimeToInvalidateInjuredTarget
     * 16=OptimalCoverDistance
     * ```
     *
     * `GET_COMBAT_FLOAT` (0x52DFF8A10508090A)
     */
    getCombatFloat(p1: number): number;
    /**
     * See [`SET_PED_CONFIG_FLAG`](#\_0x1913FE4CBF41C463).
     *
     * `GET_PED_CONFIG_FLAG` (0x7EE53118C892B513)
     */
    getConfigFlag(flagId: PedConfigFlags | (number & {}), p2: boolean): boolean;
    /**
     * `GET_COORDS_OF_PROJECTILE_TYPE_WITHIN_DISTANCE` (0xDFB4138EEFED7B81)
     */
    getCoordsOfProjectileTypeWithinDistance(weaponHash: number | string, distance: number, ownedByPlayer: boolean): [result: boolean, outCoords: Vector3];
    /**
     * `GET_PED_CURRENT_MOVEMENT_SPEED` (0xF60165E1D2C5370B)
     */
    getCurrentMovementSpeed(): [result: boolean, speedX: number, speedY: number];
    /**
     * `GET_CURRENT_PED_VEHICLE_WEAPON` (0x1017582BCD3832DC)
     */
    getCurrentVehicleWeapon(weaponHash: number | string): [result: boolean, weaponHash: number];
    /**
     * ```
     * The return value seems to indicate returns true if the hash of the weapon object weapon equals the weapon hash.
     * p2 seems to be 1 most of the time; and is not implemented.
     * ```
     *
     * `GET_CURRENT_PED_WEAPON` (0x3A87E44BB9A01D54)
     */
    getCurrentWeapon(p2: boolean): [result: boolean, weaponHash: number];
    /**
     * `GET_DEAD_PED_PICKUP_COORDS` (0xCD5003B097200F36)
     */
    getDeadPickupCoords(p1: number, p2: number): Vector3;
    /**
     * ```cpp
     * enum ePedDecorationZone
     * {
     * 	ZONE_TORSO = 0,
     * 	ZONE_HEAD = 1,
     * 	ZONE_LEFT_ARM = 2,
     * 	ZONE_RIGHT_ARM = 3,
     * 	ZONE_LEFT_LEG = 4,
     * 	ZONE_RIGHT_LEG = 5,
     * 	ZONE_UNKNOWN = 6,
     * 	ZONE_NONE = 7
     * };
     * ```
     *
     * `GET_PED_DECORATION_ZONE_FROM_HASHES` (0x9FD452BFBE7A7A8B)
     */
    static getDecorationZoneFromHashes(collection: number | string, overlay: number | string): PedDecorationZone | (number & {});
    /**
     * `GET_PED_DEFENSIVE_AREA_POSITION` (0x3C06B8786DD94CD1)
     */
    getDefensiveAreaPosition(p1: boolean): Vector3;
    /**
     * Returns global drawable index based on the local one. Is it a reverse to [GET_PED_COLLECTION_NAME_FROM_DRAWABLE](#\_0xD6BBA48B) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_DRAWABLE](#\_0x94EB1FE4) natives.
     *
     * Drawables are stored inside collections. Each collection usually corresponds to a certain DCL or the base game.
     *
     * If all drawables from all collections are placed into one continuous array - the global index will correspond to the index of drawable in such array. Local index is index of drawable in this array relative to the start of the given collection.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param drawableId Local drawable Id inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271).
     *
     * `GET_PED_DRAWABLE_GLOBAL_INDEX_FROM_COLLECTION` (0x280F1FC3)
     */
    getDrawableGlobalIndexFromCollection(componentId: number, collection: string, drawableId: number): number;
    /**
     * ```
     * Ids
     * 0 - Head
     * 1 - Beard
     * 2 - Hair
     * 3 - Torso
     * 4 - Legs
     * 5 - Hands
     * 6 - Foot
     * 7 - Scarfs/Neck Accessories
     * 8 - Accessories 1
     * 9 - Accessories 2
     * 10- Decals
     * 11 - Auxiliary parts for torso
     * ```
     *
     * `GET_PED_DRAWABLE_VARIATION` (0x67F3780DD425D4FC)
     */
    getDrawableVariation(componentId: PedVarComp | (number & {})): number;
    /**
     * An analogue to [GET_PED_DRAWABLE_VARIATION](#\_0x67F3780DD425D4FC) that returns collection local drawable index (inside [GET_PED_DRAWABLE_VARIATION_COLLECTION_NAME](#\_0xBCE0AB63) collection) instead of the global drawable index.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     *
     * `GET_PED_DRAWABLE_VARIATION_COLLECTION_LOCAL_INDEX` (0x9970386F)
     */
    getDrawableVariationCollectionLocalIndex(componentId: number): number;
    /**
     * An analogue to [GET_PED_DRAWABLE_VARIATION](#\_0x67F3780DD425D4FC) that returns collection name instead of the global drawable index.
     *
     * Should be used together with [GET_PED_DRAWABLE_VARIATION_COLLECTION_LOCAL_INDEX](#\_0x9970386F).
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     *
     * `GET_PED_DRAWABLE_VARIATION_COLLECTION_NAME` (0xBCE0AB63)
     */
    getDrawableVariationCollectionName(componentId: number): string;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `GET_PED_EVENT_DATA` (0xBA656A3BB01BDEA3)
     */
    getEventData(eventType: number, outData: number): [result: boolean, outData: number];
    /**
     * ```
     * Gets the offset the specified ped has moved since the previous tick.
     * If worldSpace is false, the returned offset is relative to the ped. That is, if the ped has moved 1 meter right and 5 meters forward, it'll return 1,5,0.
     * If worldSpace is true, the returned offset is relative to the world. That is, if the ped has moved 1 meter on the X axis and 5 meters on the Y axis, it'll return 1,5,0.
     * ```
     *
     * `GET_PED_EXTRACTED_DISPLACEMENT` (0xE0AF41401ADF87E3)
     */
    getExtractedDisplacement(worldSpace: boolean): Vector3;
    /**
     * A getter for [\_SET_PED_FACE_FEATURE](#\_0x71A5C1DBA060049E). Returns 0.0 if fails to get.
     * @param index Face feature index
     *
     * `GET_PED_FACE_FEATURE` (0xBA352ADD)
     */
    getFaceFeature(index: number): number;
    /**
     * `GET_FOCUS_PED_ON_SCREEN` (0x89215EC747DF244A)
     */
    static getFocusOnScreen(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number): Ped | undefined;
    /**
     * ```
     * p1 may be a BOOL representing whether or not the group even exists
     * ```
     *
     * `GET_GROUP_SIZE` (0x8DE69FE35CA09A45)
     */
    static getGroupSize(groupID: number): [unknown: number, sizeInMembers: number];
    /**
     * Input: Haircolor index, value between 0 and 63 (inclusive).
     * Output: RGB values for the haircolor specified in the input.
     *
     * This is used with the hair color swatches scaleform.
     *
     * Use [`_0x013E5CFC38CD5387`](#\_0x013E5CFC38CD5387) to get the makeup colors.
     * @param hairColorIndex The hair color index. Value between 0-63 (inclusive).
     *
     * `GET_PED_HAIR_RGB_COLOR` (0x4852FC386E2E1BB5)
     */
    static getHairRgbColor(hairColorIndex: number): [outR: number, outG: number, outB: number];
    /**
     * ```
     * The pointer is to a padded struct that matches the arguments to SET_PED_HEAD_BLEND_DATA(...). There are 4 bytes of padding after each field.
     * pass this struct in the second parameter
     * typedef struct
     * {
     *         int shapeFirst, shapeSecond, shapeThird;
     *         int skinFirst, skinSecond, skinThird;
     * 	float shapeMix, skinMix, thirdMix;
     * } headBlendData;
     * ```
     *
     * `GET_PED_HEAD_BLEND_DATA` (0x2746BD9D88C5C5D0)
     */
    getHeadBlendData(headBlendData: number): [result: boolean, headBlendData: number];
    /**
     * ```
     * Type equals 0 for male non-dlc, 1 for female non-dlc, 2 for male dlc, and 3 for female dlc.
     * Used when calling SET_PED_HEAD_BLEND_DATA.
     * ```
     *
     * `GET_PED_HEAD_BLEND_FIRST_INDEX` (0x68D353AB88B97E0C)
     */
    static getHeadBlendFirstIndex(type_: number): number;
    /**
     * ```
     * Type equals 0 for male non-dlc, 1 for female non-dlc, 2 for male dlc, and 3 for female dlc.
     * ```
     *
     * `GET_PED_HEAD_BLEND_NUM_HEADS` (0x5EF37013A6539C9D)
     */
    static getHeadBlendNumHeads(type_: number): number;
    /**
     * A getter for [SET_PED_HEAD_OVERLAY](#\_0x48F44967FA05CC1E) and [\_SET_PED_HEAD_OVERLAY_COLOR](#\_0x497BF74A7B9CB952) natives.
     * @param index Overlay index
     *
     * `GET_PED_HEAD_OVERLAY_DATA` (0xC46EE605)
     */
    getHeadOverlayData(index: number): [result: boolean, overlayValue: number, colourType: number, firstColour: number, secondColour: number, overlayOpacity: number];
    /**
     * ```
     * Used with freemode (online) characters.
     * ```
     *
     * `GET_PED_HEAD_OVERLAY_NUM` (0xCF1CE768BB43480E)
     */
    static getHeadOverlayNum(overlayID: number): number;
    /**
     * ```
     * Likely a char, if that overlay is not set, e.i. "None" option, returns 255;
     * This might be the once removed native GET_PED_HEAD_OVERLAY.
     * ```
     *
     * `GET_PED_HEAD_OVERLAY_VALUE` (0xA60EF3B6461A4D43)
     */
    getHeadOverlayValue(overlayID: number): number;
    /**
     * `GET_PED_LAST_DAMAGE_BONE` (0xD75960F6BD9EA49C)
     */
    getLastDamageBone(outBone: number): [result: boolean, outBone: number];
    /**
     * ```
     * Pass ped. Pass address of Vector3.
     * The coord will be put into the Vector3.
     * The return will determine whether there was a coord found or not.
     * ```
     *
     * `GET_PED_LAST_WEAPON_IMPACT_COORD` (0x6C4D0409BA1A2BC2)
     */
    getLastWeaponImpactCoord(): [result: boolean, coords: Vector3];
    /**
     * Input: Makeup color index, value between 0 and 63 (inclusive).
     * Output: RGB values for the makeup color specified in the input.
     *
     * This is used with the makeup color swatches scaleform.
     *
     * Use [`_0x4852FC386E2E1BB5`](#\_0x4852FC386E2E1BB5) to get the hair colors.
     * @param makeupColorIndex The hair color index. Value between 0-63 (inclusive).
     *
     * `GET_PED_MAKEUP_RGB_COLOR` (0x013E5CFC38CD5387)
     */
    static getMakeupRgbColor(makeupColorIndex: number): [outR: number, outG: number, outB: number];
    /**
     * `GET_MAX_AMMO` (0xDC16122C7A20C933)
     */
    getMaxAmmo(weaponHash: number | string, ammo: number): [result: boolean, ammo: number];
    /**
     * `GET_MAX_AMMO_BY_TYPE` (0x585847C5E4E11709)
     */
    getMaxAmmoByType(ammoType: number | string, ammo: number): [result: boolean, ammo: number];
    /**
     * ```
     * p2 is mostly 1 in the scripts.
     * ```
     *
     * `GET_MAX_AMMO_IN_CLIP` (0xA38DCFFCEA8962FA)
     */
    getMaxAmmoInClip(weaponHash: number | string, p2: boolean): number;
    /**
     * ```
     * Looks like the last parameter returns true if the path has been calculated, while the first returns the remaining distance to the end of the path.
     * Return value of native is the same as GET_NAVMESH_ROUTE_RESULT
     * Looks like the native returns an int for the path's state:
     * 1 - ???
     * 2 - ???
     * 3 - Finished Generating
     * ```
     *
     * `GET_NAVMESH_ROUTE_DISTANCE_REMAINING` (0xC6F5C0BCDC74D62D)
     */
    getNavmeshRouteDistanceRemaining(): [result: number, distanceRemaining: number, isPathReady: boolean];
    /**
     * Console/PC structure definitions and example: pastebin.com/SsFej963
     *
     * For FiveM/Cfx.Re use-cases refer to: [`GET_GAME_POOL`](#\_0x2B9D4F50).
     * @param ignore Ped type to ignore
     *
     * `GET_PED_NEARBY_PEDS` (0x23F8F5FC7E8C4A6B)
     */
    getNearbyPeds(ignore: number): [result: number, sizeAndPeds: number];
    /**
     * ```
     * Returns size of array, passed into the second variable.
     * See below for usage information.
     * This function actually requires a struct, where the first value is the maximum number of elements to return.  Here is a sample of how I was able to get it to work correctly, without yet knowing the struct format.
     * //Setup the array
     * 	const int numElements = 10;
     * 	const int arrSize = numElements * 2 + 2;
     * 	Any veh[arrSize];
     * 	//0 index is the size of the array
     * 	veh[0] = numElements;
     * 	int count = PED::GET_PED_NEARBY_VEHICLES(PLAYER::PLAYER_PED_ID(), veh);
     * 	if (veh != NULL)
     * 	{
     * //Simple loop to go through results
     * for (int i = 0; i < count; i++)
     * {
     * 	int offsettedID = i * 2 + 2;
     * 	//Make sure it exists
     * 	if (veh[offsettedID] != NULL && ENTITY::DOES_ENTITY_EXIST(veh[offsettedID]))
     * 	{
     * //Do something
     * 	}
     * }
     * 	}
     * Here's the right way to do it (console and pc):
     * pastebin.com/SsFej963
     * ```
     *
     * `GET_PED_NEARBY_VEHICLES` (0xCFF869CBFA210D82)
     */
    getNearbyVehicles(sizeAndVehs: number): [result: number, sizeAndVehs: number];
    /**
     * An analogue of [GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS](#\_0x27561561732A7842) that returns number of drawable variations inside a single collection instead of the total number across all collections.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     *
     * `GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS` (0x310D0271)
     */
    getNumberOfCollectionDrawableVariations(componentId: number, collection: string): number;
    /**
     * An analogue of [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#\_0x5FAF9754E789FB47) that returns number of prop variations inside a single collection instead of the total number across all collections.
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     *
     * `GET_NUMBER_OF_PED_COLLECTION_PROP_DRAWABLE_VARIATIONS` (0x3B6A13E1)
     */
    getNumberOfCollectionPropDrawableVariations(anchorPoint: number, collection: string): number;
    /**
     * An alternative to [GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS](#\_0xA6E7F1CEB523E171) that uses local collection indexing instead of the global one.
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param propIndex Local prop index inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_PROP_DRAWABLE_VARIATIONS](#\_0x3B6A13E1).
     *
     * `GET_NUMBER_OF_PED_COLLECTION_PROP_TEXTURE_VARIATIONS` (0x75CAF9CC)
     */
    getNumberOfCollectionPropTextureVariations(anchorPoint: number, collection: string, propIndex: number): number;
    /**
     * An alternative to [GET_NUMBER_OF_PED_TEXTURE_VARIATIONS](#\_0x8F7156A3142A6BAD) that uses local collection indexing instead of the global one.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param drawableId Local drawable Id inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271).
     *
     * `GET_NUMBER_OF_PED_COLLECTION_TEXTURE_VARIATIONS` (0xD2C15D7)
     */
    getNumberOfCollectionTextureVariations(componentId: number, collection: string, drawableId: number): number;
    /**
     * @param componentId The component id you want to get the drawable variatons of. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     *
     * `GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS` (0x27561561732A7842)
     */
    getNumberOfDrawableVariations(componentId: number): number;
    /**
     * @param propId The prop id you want to get the drawable variations of. Refer to [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     *
     * `GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS` (0x5FAF9754E789FB47)
     */
    getNumberOfPropDrawableVariations(propId: number): number;
    /**
     * ```
     * Need to check behavior when drawableId = -1
     * ```
     * @param propId The prop id you want to get the texture variations of. Refer to [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param drawableId The drawable id of the prop you want to get the texture variations of. Refer to [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#\_0x5FAF9754E789FB47).
     *
     * `GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS` (0xA6E7F1CEB523E171)
     */
    getNumberOfPropTextureVariations(propId: number, drawableId: number): number;
    /**
     * @param componentId The component id you want to get the texture variations of. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     * @param drawableId The drawable id of the component you want to get the texture variations of. Refer to [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#\_0x5FAF9754E789FB47).
     *
     * `GET_NUMBER_OF_PED_TEXTURE_VARIATIONS` (0x8F7156A3142A6BAD)
     */
    getNumberOfTextureVariations(componentId: number, drawableId: number): number;
    /**
     * @param componentId The component id to get the palette variation from. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     *
     * `GET_PED_PALETTE_VARIATION` (0xE3DD5F2A84B42281)
     */
    getPaletteVariation(componentId: number): number;
    /**
     * `GET_PED_PARACHUTE_TINT_INDEX` (0xEAF5F7E5AE7C6C9D)
     */
    getParachuteTintIndex(outTintIndex: number): number;
    /**
     * ```
     * gtaforums.com/topic/885580-ped-headshotmugshot-txd/
     * ```
     *
     * `GET_PEDHEADSHOT_TXD_STRING` (0xDB4EACD4AD0A5D6B)
     */
    static getPedheadshotTxdString(id: number): string;
    /**
     * `GET_PROJECTILE_NEAR_PED` (0x82FDE6A57EE4EE44)
     */
    getProjectileNear(weaponHash: number | string, distance: number, ownedByPlayer: boolean): [result: boolean, outCoords: Vector3, outProjectile: Prop | undefined];
    /**
     * An analogue to [GET_PED_PROP_INDEX](#\_0x898CC20EA75BACD8) that returns collection local prop index (inside [GET_PED_PROP_COLLECTION_NAME](#\_0x6B5653E4) collection) instead of the global prop index.
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     *
     * `GET_PED_PROP_COLLECTION_LOCAL_INDEX` (0xCD420AD1)
     */
    getPropCollectionLocalIndex(anchorPoint: number): number;
    /**
     * An analogue to [GET_PED_PROP_INDEX](#\_0x898CC20EA75BACD8) that returns collection name instead of the global drawable index.
     *
     * Should be used together with [GET_PED_PROP_COLLECTION_LOCAL_INDEX](#\_0xCD420AD1).
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     *
     * `GET_PED_PROP_COLLECTION_NAME` (0x6B5653E4)
     */
    getPropCollectionName(anchorPoint: number): string;
    /**
     * Returns global prop index based on the local one. Is it a reverse to [GET_PED_COLLECTION_NAME_FROM_PROP](#\_0x8ED0C17) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_PROP](#\_0xFBDB885F) natives.
     *
     * Props are stored inside collections. Each collection usually corresponds to a certain DCL or the base game.
     *
     * If all props from all collections are placed into one continuous array - the global index will correspond to the index of the prop in such array. Local index is index of the prop in this array relative to the start of the given collection.
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param propIndex Local prop index inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_PROP_DRAWABLE_VARIATIONS](#\_0x3B6A13E1).
     *
     * `GET_PED_PROP_GLOBAL_INDEX_FROM_COLLECTION` (0x2CB45CDC)
     */
    getPropGlobalIndexFromCollection(anchorPoint: number, collection: string, propIndex: number): number;
    /**
     * @param componentId The component id to get the prop index from. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     *
     * `GET_PED_PROP_INDEX` (0x898CC20EA75BACD8)
     */
    getPropIndex(componentId: AnchorPoints | (number & {})): number;
    /**
     * @param componentId The component id to get the prop texture index from. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     *
     * `GET_PED_PROP_TEXTURE_INDEX` (0xE131A28626F81AB2)
     */
    getPropTextureIndex(componentId: AnchorPoints | (number & {})): number;
    /**
     * `GET_PED_RAGDOLL_BONE_INDEX` (0x2057EF813397A772)
     */
    getRagdollBoneIndex(bone: number): number;
    /**
     * ```
     * Gets a random ped in the x/y/zRadius near the x/y/z coordinates passed.
     * Ped Types:
     * Any = -1
     * Player = 1
     * Male = 4
     * Female = 5
     * Cop = 6
     * Human = 26
     * SWAT = 27
     * Animal = 28
     * Army = 29
     * ```
     *
     * `GET_RANDOM_PED_AT_COORD` (0x876046A8E3A4B71C)
     */
    static getRandomAtCoord(coords: Vec3Like, radius: Vec3Like, pedType: number): Ped | undefined;
    /**
     * ```
     * Gets the relationship between two groups. This should be called twice (once for each group).
     * Relationship types:
     * 0 = Companion
     * 1 = Respect
     * 2 = Like
     * 3 = Neutral
     * 4 = Dislike
     * 5 = Hate
     * 255 = Pedestrians
     * Example:
     * PED::GET_RELATIONSHIP_BETWEEN_GROUPS(l_1017, 0xA49E591C);
     * PED::GET_RELATIONSHIP_BETWEEN_GROUPS(0xA49E591C, l_1017);
     * ```
     *
     * `GET_RELATIONSHIP_BETWEEN_GROUPS` (0x9E6B70061662AE5C)
     */
    static getRelationshipBetweenGroups(group1: number | string, group2: number | string): number;
    /**
     * ```
     * Gets the relationship between two peds. This should be called twice (once for each ped).
     * Relationship types:
     * 0 = Companion
     * 1 = Respect
     * 2 = Like
     * 3 = Neutral
     * 4 = Dislike
     * 5 = Hate
     * 255 = Pedestrians
     * (Credits: Inco)
     * Example:
     * PED::GET_RELATIONSHIP_BETWEEN_PEDS(2, l_1017, 0xA49E591C);
     * PED::GET_RELATIONSHIP_BETWEEN_PEDS(2, 0xA49E591C, l_1017);
     * ```
     *
     * `GET_RELATIONSHIP_BETWEEN_PEDS` (0xEBA5AD3A0EAF7121)
     */
    getRelationshipBetweenPeds(ped2: Ped | number): number;
    /**
     * `GET_PED_RESET_FLAG` (0xAF9E59B1B1FBF2A0)
     */
    getResetFlag(flagId: number): boolean;
    /**
     * Gets the status of a spesifed script-assigned task on the given ped. The return value is always an int between 0-7.
     *
     * You can set taskHash to `SCRIPT_TASK_ANY` to check if any task is active, it will return 1 for active, 3 for no active.
     * `SCRIPT_TASK_INVALID` can be similarly used, it returns 7 if there are any active task, and 3 if there are no active tasks.
     *
     * taskHash list: https://alloc8or.re/gta5/doc/enums/eScriptTaskHash.txt
     *
     * Returns:
     *
     * ```
     * 0 = WAITING_TO_START_TASK
     * 1 = PERFORMING_TASK
     * 2 = DORMANT_TASK
     * 3 = VACANT_STAGE
     * 7 = TASK_FINISHED_OR_NOT_FOUND
     * ```
     * @param taskHash The hash of the task
     *
     * `GET_SCRIPT_TASK_STATUS` (0x77F1BEB8863288D5)
     */
    getScriptTaskStatus(taskHash: number | string): number;
    /**
     * `GET_SYNCHRONIZED_SCENE_PHASE` (0xE4A310B1D7FA73CC)
     */
    static getSynchronizedScenePhase(sceneID: number): number;
    /**
     * `GET_SYNCHRONIZED_SCENE_RATE` (0xD80932D577274D40)
     */
    static getSynchronizedSceneRate(sceneID: number): number;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `GET_PED_TASK_COMBAT_TARGET` (0x32C27A11307B01CC)
     */
    getTaskCombatTarget(p1: number): Entity | undefined;
    /**
     * `GET_TASK_MOVE_NETWORK_EVENT` (0xB4F47213DF45A64C)
     */
    getTaskMoveNetworkEvent(eventName: string): boolean;
    /**
     * `GET_TASK_MOVE_NETWORK_SIGNAL_BOOL` (0xA7FFBA498E4AAF67)
     */
    getTaskMoveNetworkSignalBool(signalName: string): boolean;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `GET_TASK_MOVE_NETWORK_SIGNAL_FLOAT` (0x44AB0B3AFECCE242)
     */
    getTaskMoveNetworkSignalFloat(signalName: string): number;
    /**
     * @param componentId The component id to get the texture variation from. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     *
     * `GET_PED_TEXTURE_VARIATION` (0x04A355E041E004E6)
     */
    getTextureVariation(componentId: PedVarComp | (number & {})): number;
    /**
     * ```
     * GET_TIME_*
     * ```
     *
     * `GET_TIME_OF_LAST_PED_WEAPON_DAMAGE` (0x36B77BB84687C318)
     */
    getTimeOfLastWeaponDamage(weaponHash: number | string): number;
    /**
     * `GET_PED_WEAPON_LIVERY_COLOR` (0xF0A60040BE558F2D)
     */
    getWeaponLiveryColor(weaponHash: number | string, camoComponentHash: number | string): number;
    /**
     * ```
     * Drops the current weapon and returns the object
     * Unknown behavior when unarmed.
     * ```
     *
     * `GET_WEAPON_OBJECT_FROM_PED` (0xCAE1DC9A0E22A16D)
     */
    getWeaponObject(p1: boolean): Prop | undefined;
    /**
     * `GET_PED_WEAPON_TINT_INDEX` (0x2B9EEDC07BD06B9F)
     */
    getWeaponTintIndex(weaponHash: number | string): number;
    /**
     * `GET_PED_WEAPONTYPE_IN_SLOT` (0xEFFED78E9011134D)
     */
    getWeapontypeInSlot(weaponSlot: number | string): number;
    /**
     * ```
     * Gives a weapon to PED with a delay, example:
     * WEAPON::GIVE_DELAYED_WEAPON_TO_PED(PED::PLAYER_PED_ID(), MISC::GET_HASH_KEY("WEAPON_PISTOL"), 1000, false)
     * ```
     *
     * `GIVE_DELAYED_WEAPON_TO_PED` (0xB282DC6EBD803C75)
     */
    giveDelayedWeapon(weaponHash: number | string, ammoCount: number, bForceInHand: boolean): this;
    /**
     * Gives the ped a helmet. Can be removed by invoking [`REMOVE_PED_HELMET`](#\_0xA7B2458D0AD6DED8).
     *
     * ```cpp
     * enum ePedCompFlags {
     *   PV_FLAG_NONE                  = 0, // 0
     *   PV_FLAG_BULKY                 = 1, // 1<<0
     *   PV_FLAG_JOB                   = 2, // 1<<1
     *   PV_FLAG_SUNNY                 = 4, // 1<<2
     *   PV_FLAG_WET                   = 8, // 1<<3
     *   PV_FLAG_COLD                  = 16, // 1<<4
     *   PV_FLAG_NOT_IN_CAR            = 32, // 1<<5
     *   PV_FLAG_BIKE_ONLY             = 64, // 1<<6
     *   PV_FLAG_NOT_INDOORS           = 128, // 1<<7
     *   PV_FLAG_FIRE_RETARDENT        = 256, // 1<<8
     *   PV_FLAG_ARMOURED              = 512, // 1<<9
     *   PV_FLAG_LIGHTLY_ARMOURED      = 1024, // 1<<10
     *   PV_FLAG_HIGH_DETAIL           = 2048, // 1<<11
     *   PV_FLAG_DEFAULT_HELMET        = 4096, // 1<<12
     *   PV_FLAG_RANDOM_HELMET         = 8192, // 1<<13
     *   PV_FLAG_SCRIPT_HELMET         = 16384, // 1<<14
     *   PV_FLAG_FLIGHT_HELMET         = 32768, // 1<<15
     *   PV_FLAG_HIDE_IN_FIRST_PERSON  = 65536, // 1<<16
     *   PV_FLAG_USE_PHYSICS_HAT_2     = 131072, // 1<<17
     *   PV_FLAG_PILOT_HELMET          = 262144 // 1<<18
     * };
     * ```
     * @param cannotRemove Can remove helmet or not.
     * @param helmetFlag Flag for the helmet, the helmet appearance depends on the ped it's being applied on.
     * @param textureIndex Texture index; any value other than `-1` will overwrite the default texture index. The helmet texture index needs to be valid for it to be applied.
     *
     * `GIVE_PED_HELMET` (0x54C7C4A94367717E)
     */
    giveHelmet(cannotRemove: boolean, helmetFlag: PedCompFlags | (number & {}), textureIndex: number): this;
    /**
     * List of all available loadouts:
     *
     * ```
     * LOADOUT_DEFAULT
     * LOADOUT_ANIMAL
     * LOADOUT_COUGAR
     * LOADOUT_HILLBILLY
     * LOADOUT_CULT
     * LOADOUT_CHEAT_0
     * LOADOUT_CHEAT_1
     * LOADOUT_GUARD
     * LOADOUT_NETWORK_BOT
     * LOADOUT_LOST
     * LOADOUT_LOST_L1
     * LOADOUT_LOST_L2
     * LOADOUT_LOST_L3
     * LOADOUT_MEXICAN
     * LOADOUT_MEXICAN_L1
     * LOADOUT_MEXICAN_L2
     * LOADOUT_MEXICAN_L3
     * LOADOUT_FAMILY
     * LOADOUT_ASIAN
     * LOADOUT_SECUR
     * LOADOUT_POLICE_GUARD
     * LOADOUT_COP
     * LOADOUT_COP_L1
     * LOADOUT_COP_L2
     * LOADOUT_COP_L3
     * LOADOUT_SWAT
     * LOADOUT_SWAT_NO_LASER
     * LOADOUT_COP_SHOTGUN
     * LOADOUT_FIREMAN
     * LOADOUT_COP_HELI
     * LOADOUT_COP_BOAT
     * LOADOUT_ARMY
     * LOADOUT_ANIMAL_RETRIEVER
     * LOADOUT_SMALL_DOG
     * LOADOUT_TIGER_SHARK
     * LOADOUT_HAMMERHEAD_SHARK
     * LOADOUT_KILLER_WHALE
     * [...]
     * @param loadoutHash The loadout to use (needs to be a hash).
     *
     * `GIVE_LOADOUT_TO_PED` (0x68F8BE6AF5CDF8A6)
     */
    giveLoadout(loadoutHash: number | string): this;
    /**
     * ```
     * Sends the message that was created by a call to CREATE_NM_MESSAGE to the specified Ped.
     * If a message hasn't been created already, this function does nothing.
     * If the Ped is not ragdolled with Euphoria enabled, this function does nothing.
     * The following call can be used to ragdoll the Ped with Euphoria enabled: SET_PED_TO_RAGDOLL(ped, 4000, 5000, 1, 1, 1, 0);
     * Call order:
     * SET_PED_TO_RAGDOLL
     * CREATE_NM_MESSAGE
     * GIVE_PED_NM_MESSAGE
     * Multiple messages can be chained. Eg. to make the ped stagger and swing his arms around, the following calls can be made:
     * SET_PED_TO_RAGDOLL(ped, 4000, 5000, 1, 1, 1, 0);
     * CREATE_NM_MESSAGE(true, 0); // stopAllBehaviours - Stop all other behaviours, in case the Ped is already doing some Euphoria stuff.
     * GIVE_PED_NM_MESSAGE(ped); // Dispatch message to Ped.
     * CREATE_NM_MESSAGE(true, 1151); // staggerFall - Attempt to walk while falling.
     * GIVE_PED_NM_MESSAGE(ped); // Dispatch message to Ped.
     * CREATE_NM_MESSAGE(true, 372); // armsWindmill - Swing arms around.
     * GIVE_PED_NM_MESSAGE(ped); // Dispatch message to Ped.
     * ```
     *
     * `GIVE_PED_NM_MESSAGE` (0xB158DFCCC56E5C5B)
     */
    giveNmMessage(): this;
    /**
     * ```
     * p1 is either 1 or 2 in the PC scripts.
     * ```
     *
     * This native is used to "give"/duplicate a player ped to a frontend menu as configured via the `ACTIVATE_FRONTEND_MENU` native, you first must utilize the [CLONE_PED](#\_0xEF29A16337FACADB) to clone said ped.
     *
     * `GIVE_PED_TO_PAUSE_MENU` (0xAC0BFBDC3BE00E14)
     */
    giveToPauseMenu(p1: number): this;
    /**
     * `GIVE_WEAPON_TO_PED` (0xBF0FD6E56C964FCB)
     */
    giveWeapon(weaponHash: number | string, ammoCount: number, isHidden: boolean, bForceInHand: boolean): this;
    /**
     * `GIVE_WEAPON_COMPONENT_TO_PED` (0xD966D51AA5B28BB9)
     */
    giveWeaponComponent(weaponHash: number | string, componentHash: number | string): this;
    /**
     * `GIVE_WEAPON_OBJECT_TO_PED` (0xB1FA61371AF7C4B7)
     */
    giveWeaponObject(weaponObject: Prop | number): this;
    /**
     * ```
     * Returns the group id of which the specified ped is a member of.
     * ```
     *
     * `GET_PED_GROUP_INDEX` (0xF162E133B4E7A675)
     */
    get groupIndex(): PedGroup | undefined;
    /**
     * A getter for [\_SET_PED_HAIR_COLOR](#\_0x4CFFC65454C93A49). Returns -1 if fails to get.
     *
     * `GET_PED_HAIR_COLOR` (0xA3EA2893)
     */
    get hairColor(): number;
    /**
     * A getter for [\_SET_PED_HAIR_COLOR](#\_0x4CFFC65454C93A49). Returns -1 if fails to get.
     *
     * `GET_PED_HAIR_HIGHLIGHT_COLOR` (0x4B087305)
     */
    get hairHighlightColor(): number;
    /**
     * `HAS_ACTION_MODE_ASSET_LOADED` (0xE4B5F4BF2CB24E65)
     */
    static hasActionModeAssetLoaded(asset: string): boolean;
    /**
     * ```
     * It determines what weapons caused damage:
     * If you want to define only a specific weapon, second parameter=weapon hash code, third parameter=0
     * If you want to define any melee weapon, second parameter=0, third parameter=1.
     * If you want to identify any weapon (firearms, melee, rockets, etc.), second parameter=0, third parameter=2.
     * ```
     *
     * `HAS_PED_BEEN_DAMAGED_BY_WEAPON` (0x2D343D2219CD027A)
     */
    hasBeenDamagedByWeapon(weaponHash: number | string, weaponType: number): boolean;
    /**
     * ```
     * p2 should be FALSE, otherwise it seems to always return FALSE
     * Bool does not check if the weapon is current equipped, unfortunately.
     * ```
     *
     * `HAS_PED_GOT_WEAPON` (0x8DECB02F88F428BC)
     */
    hasGotWeapon(weaponHash: number | string, p2: boolean): boolean;
    /**
     * `HAS_PED_GOT_WEAPON_COMPONENT` (0xC593212475FAE340)
     */
    hasGotWeaponComponent(weaponHash: number | string, componentHash: number | string): boolean;
    /**
     * `HAS_PED_HEAD_BLEND_FINISHED` (0x654CD0A825161131)
     */
    get hasHeadBlendFinished(): boolean;
    /**
     * `HAS_PEDHEADSHOT_IMG_UPLOAD_FAILED` (0x876928DDDFCCC9CD)
     */
    static get hasPedheadshotImgUploadFailed(): boolean;
    /**
     * `HAS_PEDHEADSHOT_IMG_UPLOAD_SUCCEEDED` (0xE8A169E666CBC541)
     */
    static get hasPedheadshotImgUploadSucceeded(): boolean;
    /**
     * `HAS_PED_PRELOAD_PROP_DATA_FINISHED` (0x784002A632822099)
     */
    get hasPreloadPropDataFinished(): boolean;
    /**
     * `HAS_PED_PRELOAD_VARIATION_DATA_FINISHED` (0x66680A92700F43DF)
     */
    get hasPreloadVariationDataFinished(): boolean;
    /**
     * `HAS_PED_RECEIVED_EVENT` (0x8507BCB710FA6DC0)
     */
    hasReceivedEvent(eventId: number): boolean;
    /**
     * `HAS_STEALTH_MODE_ASSET_LOADED` (0xE977FC5B08AF3441)
     */
    static hasStealthModeAssetLoaded(asset: string): boolean;
    /**
     * `PED_HAS_USE_SCENARIO_TASK` (0x295E3CCEC879CCD7)
     */
    get hasUseScenarioTask(): boolean;
    /**
     * ```
     * Third Parameter = unsure, but pretty sure it is weapon hash
     * --> get_hash_key("weapon_stickybomb")
     * Fourth Parameter = unsure, almost always -1
     * ```
     *
     * `HAS_VEHICLE_GOT_PROJECTILE_ATTACHED` (0x717C8481234E3B88)
     */
    hasVehicleGotProjectileAttached(vehicle: Vehicle | number, weaponHash: number | string, p3: number): boolean;
    /**
     * `HAVE_ALL_STREAMING_REQUESTS_COMPLETED` (0x7350823473013C02)
     */
    haveAllStreamingRequestsCompleted(): boolean;
    /**
     * `GET_PED_HELMET_STORED_HAT_PROP_INDEX` (0x451294E859ECC018)
     */
    get helmetStoredHatPropIndex(): number;
    /**
     * `GET_PED_HELMET_STORED_HAT_TEX_INDEX` (0x9D728C1E12BF5518)
     */
    get helmetStoredHatTexIndex(): number;
    /**
     * `HIDE_PED_BLOOD_DAMAGE_BY_ZONE` (0x62AB793144DE75DC)
     */
    hideBloodDamageByZone(p1: number, p2: boolean): this;
    /**
     * ```
     * Hides the players weapon during a cutscene.
     * ```
     *
     * `HIDE_PED_WEAPON_FOR_SCRIPTED_CUTSCENE` (0x6F6981D2253C208F)
     */
    hideWeaponForScriptedCutscene(toggle: boolean): this;
    /**
     * `INSTANTLY_FILL_PED_POPULATION` (0x4759CC730F947C81)
     */
    static instantlyFillPopulation(): void;
    /**
     * Handles conversation interrupts, using the code-side system for improved timing and to minimize unfriendly logic interactions.
     * @param context the line to use
     * @param voiceName the voicename for the audio asset
     *
     * `INTERRUPT_CONVERSATION` (0xA018A12E5C5C2FA6)
     */
    interruptConversation(context: string, voiceName: string): this;
    /**
     * Handles conversation interrupts and pauses, using the code-side system for improved timing and to minimize unfriendly logic interactions.
     * @param context the line to use
     * @param voiceName the voicename for the audio asset
     *
     * `INTERRUPT_CONVERSATION_AND_PAUSE` (0x8A694D7A68F8DC38)
     */
    interruptConversationAndPause(context: string, voiceName: string): this;
    /**
     * This is a stricter version of [`IS_PED_USING_ANY_SCENARIO`](#\_0x57AB4A3080F85143). It only returns true if the ped is playing the ambient animations associated with the scenario.
     *
     * `IS_PED_ACTIVE_IN_SCENARIO` (0xAA135F9482C82CC3)
     */
    get isActiveInScenario(): boolean;
    /**
     * `IS_PED_AIMING_FROM_COVER` (0x3998B1276A3300E5)
     */
    get isAimingFromCover(): boolean;
    /**
     * `IS_AMBIENT_SPEECH_DISABLED` (0x932C2D096A2C3FFF)
     */
    get isAmbientSpeechDisabled(): boolean;
    /**
     * `IS_AMBIENT_SPEECH_PLAYING` (0x9072C8B49907BFAD)
     */
    get isAmbientSpeechPlaying(): boolean;
    /**
     * `IS_ANIMAL_VOCALIZATION_PLAYING` (0xC265DF9FB44A9FBD)
     */
    get isAnimalVocalizationPlaying(): boolean;
    /**
     * `IS_ANY_HOSTILE_PED_NEAR_POINT` (0x68772DB2B2526F9F)
     */
    isAnyHostileNearPoint(coords: Vec3Like, radius: number): boolean;
    /**
     * `IS_ANY_PED_NEAR_POINT` (0x083961498679DC9F)
     */
    static isAnyNearPoint(coords: Vec3Like, radius: number): boolean;
    /**
     * Verifies whether a ped is firing within a specific area.
     * @param min Minimum vector
     * @param max Maximum vector
     * @param bHighlightArea Highlights the area to check when set to `true`.
     * @param bDo3DCheck Conducts a 3D height check when set to `true`.
     *
     * `IS_ANY_PED_SHOOTING_IN_AREA` (0xA0D3D71EA1086C55)
     */
    static isAnyShootingInArea(min: Vec3Like, max: Vec3Like, bHighlightArea: boolean, bDo3DCheck: boolean): boolean;
    /**
     * `IS_ANY_SPEECH_PLAYING` (0x729072355FA39EC9)
     */
    get isAnySpeechPlaying(): boolean;
    /**
     * ```
     * Returns true if the given ped has a valid pointer to CPlayerInfo in its CPed class. That's all.
     * ```
     *
     * `IS_PED_A_PLAYER` (0x12534C348C6CB68B)
     */
    get isAPlayer(): boolean;
    /**
     * Checks if the ped is currently equipped with a weapon matching a bit specified using a bitwise-or in typeFlags.
     *
     * | Bit value | Effect            |
     * |-----------|-------------------|
     * | 1         | Melee weapons     |
     * | 2         | Explosive weapons |
     * | 4         | Any other weapons |
     *
     * Not specifying any bit will lead to the native *always* returning 'false', and for example specifying '4 | 2' will check for any weapon except fists and melee weapons.
     * @param typeFlags Type flags to check.
     *
     * `IS_PED_ARMED` (0x475768A975D5AD17)
     */
    isArmed(typeFlags: number): boolean;
    /**
     * ```
     * This function is hard-coded to always return 0.
     * ```
     *
     * `IS_PED_BEING_ARRESTED` (0x90A09F3A45FED688)
     */
    get isBeingArrested(): boolean;
    /**
     * `IS_PED_BEING_JACKED` (0x9A497FE2DF198913)
     */
    get isBeingJacked(): boolean;
    /**
     * `IS_PED_BEING_STEALTH_KILLED` (0x863B23EFDE9C5DF2)
     */
    get isBeingStealthKilled(): boolean;
    /**
     * ```
     * p1 is always 0
     * ```
     *
     * `IS_PED_BEING_STUNNED` (0x4FBACCE3B4138EE8)
     */
    isBeingStunned(p1: number): boolean;
    /**
     * `IS_PED_BLUSH_COLOR_VALID` (0x604E810189EE3A59)
     */
    static isBlushColorValid(colorID: number): boolean;
    /**
     * `IS_PED_BLUSH_COLOR_VALID_2` (0xF41B5D290C99A3D6)
     */
    static isBlushColorValid2(colorId: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `IS_PED_BODY_BLEMISH_VALID` (0x09E7ECA981D9B210)
     */
    static isBodyBlemishValid(colorID: number): boolean;
    /**
     * `IS_PED_CLIMBING` (0x53E8CB4F48BFE623)
     */
    get isClimbing(): boolean;
    /**
     * An alternative to [IS_PED_COMPONENT_VARIATION_GEN9\_EXCLUSIVE](#\_0xC767B581) that uses local collection indexing instead of the global one.
     *
     * The local / collection relative indexing is useful because the global index may get shifted after Title Update. While local index will remain the same which simplifies migration to the newer game version.
     *
     * Collection name and local index inside the collection can be obtained from the global index using [GET_PED_COLLECTION_NAME_FROM_DRAWABLE](#\_0xD6BBA48B) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_DRAWABLE](#\_0x94EB1FE4) natives.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param drawableId Local drawable Id inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271).
     *
     * `IS_PED_COLLECTION_COMPONENT_VARIATION_GEN9_EXCLUSIVE` (0x33B2AFA2)
     */
    isCollectionComponentVariationGen9Exclusive(componentId: number, collection: string, drawableId: number): boolean;
    /**
     * An alternative to [IS_PED_COMPONENT_VARIATION_VALID](#\_0xE825F6B6CEA7671D) that uses local collection indexing instead of the global one.
     *
     * The local / collection relative indexing is useful because the global index may get shifted after Title Update. While local index will remain the same which simplifies migration to the newer game version.
     *
     * Collection name and local index inside the collection can be obtained from the global index using [GET_PED_COLLECTION_NAME_FROM_DRAWABLE](#\_0xD6BBA48B) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_DRAWABLE](#\_0x94EB1FE4) natives.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param drawableId Local drawable Id inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_COLLECTION_TEXTURE_VARIATIONS](#\_0xD2C15D7).
     *
     * `IS_PED_COLLECTION_COMPONENT_VARIATION_VALID` (0xCA63A52A)
     */
    isCollectionComponentVariationValid(componentId: number, collection: string, drawableId: number, textureId: number): boolean;
    /**
     * @param componentId The component id.
     * @param drawableId The drawable id.
     *
     * `IS_PED_COMPONENT_VARIATION_GEN9_EXCLUSIVE` (0xC767B581)
     */
    isComponentVariationGen9Exclusive(componentId: number, drawableId: number): boolean;
    /**
     * Checks if the component variation is valid, this works great for randomizing components using loops.
     * @param componentId The component id to check the variation of. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     * @param drawableId The drawable id to get the component variation of. Refer to [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#\_0x5FAF9754E789FB47).
     * @param textureId The texture id to get the component variation of. Refer to [GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS](#\_0xA6E7F1CEB523E171).
     *
     * `IS_PED_COMPONENT_VARIATION_VALID` (0xE825F6B6CEA7671D)
     */
    isComponentVariationValid(componentId: number, drawableId: number, textureId: number): boolean;
    /**
     * `IS_CONVERSATION_PED_DEAD` (0xE0A0AEC214B1FABA)
     */
    get isConversationDead(): boolean;
    /**
     * ```
     * xyz - relative to the world origin.
     * ```
     *
     * `IS_COP_PED_IN_AREA_3D` (0x16EC4839969F9F5E)
     */
    static isCopInArea3d(coords1: Vec3Like, coords2: Vec3Like): boolean;
    /**
     * `IS_PED_CUFFED` (0x74E559B3BC910685)
     */
    get isCuffed(): boolean;
    /**
     * ```
     * This native returns a true or false value.
     * Ped ped = The ped whose weapon you want to check.
     * ```
     *
     * `IS_PED_CURRENT_WEAPON_SILENCED` (0x65F0C5AE05943EC7)
     */
    get isCurrentWeaponSilenced(): boolean;
    /**
     * Determines if a ped is dead. Contrary to what the name might suggest, it does not always detect when a ped is in the 'dying' phase (transitioning to death). The exception is when `checkMeleeDeathFlags` is set to `true`, which then includes peds in the midst of melee takedown moves as being in a dying state, even if the death task has not yet started.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param checkMeleeDeathFlags If set to `true`, extends the check to include melee takedown moves as part of the dying phase.
     *
     * `IS_PED_DEAD_OR_DYING` (0x3317DEDB88C95038)
     */
    isDeadOrDying(checkMeleeDeathFlags: boolean): boolean;
    /**
     * `IS_PED_DEFENSIVE_AREA_ACTIVE` (0xBA63D9FE45412247)
     */
    isDefensiveAreaActive(p1: boolean): boolean;
    /**
     * `IS_PED_DIVING` (0x5527B8246FEF9B11)
     */
    get isDiving(): boolean;
    /**
     * `IS_PED_DOING_BEAST_JUMP` (0x451D05012CCEC234)
     */
    get isDoingBeastJump(): boolean;
    /**
     * `IS_PED_DOING_DRIVEBY` (0xB2C086CC1BF8F2BF)
     */
    get isDoingDriveby(): boolean;
    /**
     * `IS_DRIVEBY_TASK_UNDERNEATH_DRIVING_TASK` (0x8785E6E40C7A8818)
     */
    get isDrivebyTaskUnderneathDrivingTask(): boolean;
    /**
     * `IS_PED_DUCKING` (0xD125AE748725C6BC)
     */
    get isDucking(): boolean;
    /**
     * ```
     * Presumably returns the Entity that the Ped is currently diving out of the way of.
     * var num3;
     *     if (PED::IS_PED_EVASIVE_DIVING(A_0, &num3) != 0)
     *         if (ENTITY::IS_ENTITY_A_VEHICLE(num3) != 0)
     * ```
     *
     * `IS_PED_EVASIVE_DIVING` (0x414641C26E105898)
     */
    isEvasiveDiving(evadingEntity: Entity | number): [result: boolean, evadingEntity: Entity | undefined];
    /**
     * `IS_PED_EXCLUSIVE_DRIVER_OF_VEHICLE` (0xB09D25E77C33EB3F)
     */
    isExclusiveDriverOfVehicle(vehicle: Vehicle | number, outIndex: number): [result: boolean, outIndex: number];
    /**
     * ```
     * angle is ped's view cone
     * ```
     *
     * `IS_PED_FACING_PED` (0xD71649DB0A545AA3)
     */
    isFacingPed(otherPed: Ped | number, angle: number): boolean;
    /**
     * `IS_PED_FALLING` (0xFB92A102F1C4DFA3)
     */
    get isFalling(): boolean;
    /**
     * ```
     * Gets a value indicating whether this ped's health is below its fatally injured threshold. The default threshold is 100.
     * If the handle is invalid, the function returns true.
     * ```
     *
     * `IS_PED_FATALLY_INJURED` (0xD839450756ED5A80)
     */
    get isFatallyInjured(): boolean;
    /**
     * `IS_FLASH_LIGHT_ON` (0x4B7620C47217126C)
     */
    get isFlashLightOn(): boolean;
    /**
     * `IS_PED_FLEEING` (0xBBCCE00B381F8482)
     */
    get isFleeing(): boolean;
    /**
     * ```
     * gadgetHash - was always 0xFBAB5776 ("GADGET_PARACHUTE").
     * ```
     *
     * `GET_IS_PED_GADGET_EQUIPPED` (0xF731332072F5156C)
     */
    isGadgetEquipped(gadgetHash: number | string): boolean;
    /**
     * `IS_PED_GETTING_INTO_A_VEHICLE` (0xBB062B2B5722478E)
     */
    get isGettingIntoAVehicle(): boolean;
    /**
     * `IS_PED_GETTING_UP` (0x2A74E1D5F2F00EEC)
     */
    get isGettingUp(): boolean;
    /**
     * `IS_PED_GOING_INTO_COVER` (0x9F65DBC537E59AD5)
     */
    get isGoingIntoCover(): boolean;
    /**
     * `IS_PED_GROUP_MEMBER` (0x9BB01E3834671191)
     */
    isGroupMember(groupId: PedGroup | number): boolean;
    /**
     * `IS_PED_HAIR_COLOR_VALID` (0xE0D36E5D9E99CC21)
     */
    static isHairColorValid(colorID: number): boolean;
    /**
     * `IS_PED_HAIR_COLOR_VALID_2` (0xED6D8E27A43B8CDE)
     */
    static isHairColorValid2(colorId: number): boolean;
    /**
     * `IS_PED_HANGING_ON_TO_VEHICLE` (0x1C86D8AEF8254B78)
     */
    get isHangingOnToVehicle(): boolean;
    /**
     * `IS_PED_HEADING_TOWARDS_POSITION` (0xFCF37A457CB96DC0)
     */
    isHeadingTowardsPosition(coords: Vec3Like, p4: number): boolean;
    /**
     * `IS_PED_HEADTRACKING_ENTITY` (0x813A0A7C9D2E831F)
     */
    isHeadtrackingEntity(entity: Entity | number): boolean;
    /**
     * `IS_PED_HEADTRACKING_PED` (0x5CD3CB88A7F8850D)
     */
    isHeadtrackingPed(ped2: Ped | number): boolean;
    /**
     * `IS_PED_HELMET_UNK` (0xB9496CE47546DB2C)
     */
    get isHelmetUnk(): boolean;
    /**
     * ```
     * Returns true/false if the ped is/isn't humanoid.
     * ```
     *
     * `IS_PED_HUMAN` (0xB980061DA992779D)
     */
    get isHuman(): boolean;
    /**
     * ```
     * Returns whether the specified ped is hurt.
     * ```
     *
     * `IS_PED_HURT` (0x5983BB449D7FDB12)
     */
    get isHurt(): boolean;
    /**
     * `IS_PED_IN_ANY_BOAT` (0x2E0E1C2B4F6CB339)
     */
    get isInAnyBoat(): boolean;
    /**
     * `IS_PED_IN_ANY_HELI` (0x298B91AE825E5705)
     */
    get isInAnyHeli(): boolean;
    /**
     * `IS_PED_IN_ANY_PLANE` (0x5FFF4CFC74D8FB80)
     */
    get isInAnyPlane(): boolean;
    /**
     * `IS_PED_IN_ANY_POLICE_VEHICLE` (0x0BD04E29640C9C12)
     */
    get isInAnyPoliceVehicle(): boolean;
    /**
     * `IS_PED_IN_ANY_SUB` (0xFBFC01CCFB35D99E)
     */
    get isInAnySub(): boolean;
    /**
     * `IS_PED_IN_ANY_TAXI` (0x6E575D6A898AB852)
     */
    get isInAnyTaxi(): boolean;
    /**
     * `IS_PED_IN_ANY_TRAIN` (0x6F972C1AB75A1ED0)
     */
    get isInAnyTrain(): boolean;
    /**
     * Returns whether the specified ped is in any vehicle. If `atGetIn` is set to true, also returns true if the ped is
     * currently in the process of entering a vehicle (a specific stage check for `CTaskEnterVehicle`).
     * @param atGetIn `true` to also consider attempting to enter a vehicle.
     *
     * `IS_PED_IN_ANY_VEHICLE` (0x997ABD671D25CA0B)
     */
    isInAnyVehicle(atGetIn: boolean): boolean;
    /**
     * Examines whether the ped is engaged in combat; when given a target ped index, it confirms if the ped is actively fighting the specified target, returning true if engaged and false if not.
     *
     * `IS_PED_IN_COMBAT` (0x4859F1FC66A6278E)
     */
    isInCombat(target: Ped | number): boolean;
    /**
     * ```
     * p1 is nearly always 0 in the scripts.
     * ```
     *
     * `IS_PED_IN_COVER` (0x60DFD0691A170B88)
     */
    isInCover(exceptUseWeapon: boolean): boolean;
    /**
     * `IS_PED_IN_COVER_FACING_LEFT` (0x845333B3150583AB)
     */
    get isInCoverFacingLeft(): boolean;
    /**
     * `IS_PED_IN_CURRENT_CONVERSATION` (0x049E937F18F4020C)
     */
    get isInCurrentConversation(): boolean;
    /**
     * `IS_PED_IN_FLYING_VEHICLE` (0x9134873537FA419C)
     */
    get isInFlyingVehicle(): boolean;
    /**
     * `IS_PED_IN_GROUP` (0x5891CAC5D4ACFF74)
     */
    get isInGroup(): boolean;
    /**
     * `IS_PED_IN_HIGH_COVER` (0x6A03BF943D767C93)
     */
    get isInHighCover(): boolean;
    /**
     * Indicates whether this ped's health is below its injured threshold.
     * The default threshold is 100, these are stored in the `pedhealth.meta` file located in `common:\data\`
     *
     * ### Below are some of the values
     *
     * | InjuredHealthThreshold | Name      |
     * |------------------------|-----------|
     * | 100.000000             | Strong    |
     * | 100.000000             | Average   |
     * | 100.000000             | Weak      |
     *
     * `IS_PED_INJURED` (0x84A2DD9AC37C35C1)
     */
    get isInjured(): boolean;
    /**
     * ```
     * Notes: The function only returns true while the ped is:
     * A.) Swinging a random melee attack (including pistol-whipping)
     * B.) Reacting to being hit by a melee attack (including pistol-whipping)
     * C.) Is locked-on to an enemy (arms up, strafing/skipping in the default fighting-stance, ready to dodge+counter).
     * You don't have to be holding the melee-targetting button to be in this stance; you stay in it by default for a few seconds after swinging at someone. If you do a sprinting punch, it returns true for the duration of the punch animation and then returns false again, even if you've punched and made-angry many peds
     * ```
     *
     * `IS_PED_IN_MELEE_COMBAT` (0x4E209B2C1EAD5159)
     */
    get isInMeleeCombat(): boolean;
    /**
     * `IS_PED_IN_MODEL` (0x796D90EFB19AA332)
     */
    isInModel(modelHash: ModelLike): boolean;
    /**
     * `IS_PED_IN_PARACHUTE_FREE_FALL` (0x7DCE8BDA0F1C1200)
     */
    get isInParachuteFreeFall(): boolean;
    /**
     * ```
     * Gets a value indicating whether the specified ped is in the specified vehicle.
     * If 'atGetIn' is false, the function will not return true until the ped is sitting in the vehicle and is about to close the door. If it's true, the function returns true the moment the ped starts to get onto the seat (after opening the door). Eg. if false, and the ped is getting into a submersible, the function will not return true until the ped has descended down into the submersible and gotten into the seat, while if it's true, it'll return true the moment the hatch has been opened and the ped is about to descend into the submersible.
     * ```
     *
     * `IS_PED_IN_VEHICLE` (0xA3EE4A07279BB9DB)
     */
    isInVehicle(vehicle: Vehicle | number, atGetIn: boolean): boolean;
    /**
     * This native checks if a ped is on the ground, in pain from a (gunshot) wound.
     *
     * `IS_PED_IN_WRITHE` (0xDEB6D52126E7D640)
     */
    get isInWrithe(): boolean;
    /**
     * `IS_PED_JACKING` (0x4AE4FF911DFB61DA)
     */
    get isJacking(): boolean;
    /**
     * `IS_PED_JUMPING` (0xCEDABC5900A0BF97)
     */
    get isJumping(): boolean;
    /**
     * `IS_PED_JUMPING_OUT_OF_VEHICLE` (0x433DDFFE2044B636)
     */
    get isJumpingOutOfVehicle(): boolean;
    /**
     * `IS_PED_LIPSTICK_COLOR_VALID` (0x0525A2C2562F3CD4)
     */
    static isLipstickColorValid(colorID: number): boolean;
    /**
     * `IS_PED_LIPSTICK_COLOR_VALID_2` (0x3E802F11FBE27674)
     */
    static isLipstickColorValid2(colorId: number): boolean;
    /**
     * ```
     * Returns true/false if the ped is/isn't male.
     * ```
     *
     * `IS_PED_MALE` (0x6D9F5FAA7488BA46)
     */
    get isMale(): boolean;
    /**
     * `IS_PED_MODEL` (0xC9D55B1A358A5BF7)
     */
    isModel(modelHash: ModelLike): boolean;
    /**
     * `IS_MOUNTED_WEAPON_TASK_UNDERNEATH_DRIVING_TASK` (0xA320EF046186FA3B)
     */
    get isMountedWeaponTaskUnderneathDrivingTask(): boolean;
    /**
     * `IS_MOVE_BLEND_RATIO_RUNNING` (0xD4D8636C0199A939)
     */
    get isMoveBlendRatioRunning(): boolean;
    /**
     * `IS_MOVE_BLEND_RATIO_SPRINTING` (0x24A2AD74FA9814E2)
     */
    get isMoveBlendRatioSprinting(): boolean;
    /**
     * `IS_MOVE_BLEND_RATIO_STILL` (0x349CE7B56DAFD95C)
     */
    get isMoveBlendRatioStill(): boolean;
    /**
     * `IS_MOVE_BLEND_RATIO_WALKING` (0xF133BBBE91E1691F)
     */
    get isMoveBlendRatioWalking(): boolean;
    /**
     * `IS_PED_ON_ANY_BIKE` (0x94495889E22C6479)
     */
    get isOnAnyBike(): boolean;
    /**
     * `IS_PED_ON_FOOT` (0x01FEE67DB37F59B2)
     */
    get isOnFoot(): boolean;
    /**
     * ```
     * Same function call as PED::GET_MOUNT, aka just returns 0
     * ```
     *
     * `IS_PED_ON_MOUNT` (0x460BC76A0E10655E)
     */
    get isOnMount(): boolean;
    /**
     * `IS_PED_ON_SPECIFIC_VEHICLE` (0xEC5F66E459AF3BB2)
     */
    isOnSpecificVehicle(vehicle: Vehicle | number): boolean;
    /**
     * ```
     * Gets a value indicating whether the specified ped is on top of any vehicle.
     * Return 1 when ped is on vehicle.
     * Return 0 when ped is not on a vehicle.
     * ```
     *
     * `IS_PED_ON_VEHICLE` (0x67722AEB798E5FAB)
     */
    get isOnVehicle(): boolean;
    /**
     * ```
     * IS_PED_*
     *
     * Returns true if the ped is currently opening a door (CTaskOpenDoor).
     * ```
     *
     * `IS_PED_OPENING_A_DOOR` (0x26AF0E8E30BD2A2C)
     */
    get isOpeningADoor(): boolean;
    /**
     * `IS_PEDHEADSHOT_IMG_UPLOAD_AVAILABLE` (0xEBB376779A760AA8)
     */
    static get isPedheadshotImgUploadAvailable(): boolean;
    /**
     * ```
     * gtaforums.com/topic/885580-ped-headshotmugshot-txd/
     * ```
     *
     * `IS_PEDHEADSHOT_READY` (0x7085228842B13A67)
     */
    static isPedheadshotReady(id: number): boolean;
    /**
     * ```
     * gtaforums.com/topic/885580-ped-headshotmugshot-txd/
     * ```
     *
     * `IS_PEDHEADSHOT_VALID` (0xA0A9668F158129A2)
     */
    static isPedheadshotValid(id: number): boolean;
    /**
     * `IS_PED_PERFORMING_DEPENDENT_COMBO_LIMIT` (0xEBD0EDBA5BE957CF)
     */
    get isPerformingDependentComboLimit(): boolean;
    /**
     * `IS_PED_PERFORMING_MELEE_ACTION` (0xDCCA191DF9980FD7)
     */
    get isPerformingMeleeAction(): boolean;
    /**
     * `IS_PED_PERFORMING_STEALTH_KILL` (0xFD4CCDBCC59941B7)
     */
    get isPerformingStealthKill(): boolean;
    /**
     * `IS_PED_PLANTING_BOMB` (0xC70B5FAE151982D8)
     */
    get isPlantingBomb(): boolean;
    /**
     * `IS_PED_PLAYING_BASE_CLIP_IN_SCENARIO` (0x621C6E4729388E41)
     */
    get isPlayingBaseClipInScenario(): boolean;
    /**
     * `IS_PLAYING_PHONE_GESTURE_ANIM` (0xB8EBB1E9D3588C10)
     */
    get isPlayingPhoneGestureAnim(): boolean;
    /**
     * `IS_PED_PRONE` (0xD6A86331A537A7B9)
     */
    get isProne(): boolean;
    /**
     * ```
     * If the ped handle passed through the parenthesis is in a ragdoll state this will return true.
     * ```
     *
     * `IS_PED_RAGDOLL` (0x47E4E977581C5B55)
     */
    get isRagdoll(): boolean;
    /**
     * ```
     * Returns whether the specified ped is reloading.
     * ```
     *
     * `IS_PED_RELOADING` (0x24B100C68C645951)
     */
    get isReloading(): boolean;
    /**
     * `IS_PED_RESPONDING_TO_EVENT` (0x625B774D75C87068)
     */
    isRespondingToEvent(event: number): boolean;
    /**
     * `IS_PED_RINGTONE_PLAYING` (0x1E8E5E20937E3137)
     */
    get isRingtonePlaying(): boolean;
    /**
     * `IS_PED_RUNNING` (0xC5286FFC176F28A2)
     */
    get isRunning(): boolean;
    /**
     * `IS_PED_RUNNING_ARREST_TASK` (0x3DC52677769B4AE0)
     */
    get isRunningArrestTask(): boolean;
    /**
     * `IS_PED_RUNNING_MELEE_TASK` (0xD1871251F3B5ACD7)
     */
    get isRunningMeleeTask(): boolean;
    /**
     * `IS_PED_RUNNING_MOBILE_PHONE_TASK` (0x2AFE52F782F25775)
     */
    get isRunningMobilePhoneTask(): boolean;
    /**
     * `IS_PED_RUNNING_RAGDOLL_TASK` (0xE3B6097CC25AA69E)
     */
    get isRunningRagdollTask(): boolean;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `IS_SCRIPTED_SCENARIO_PED_USING_CONDITIONAL_ANIM` (0x6EC47A344923E1ED)
     */
    isScriptedScenarioUsingConditionalAnim(animDict: string, anim: string): boolean;
    /**
     * `IS_SCRIPTED_SPEECH_PLAYING` (0xCC9AA18DCC7084F4)
     */
    get isScriptedSpeechPlaying(): boolean;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `IS_SCUBA_GEAR_LIGHT_ENABLED` (0x88274C11CF0D866D)
     */
    get isScubaGearLightEnabled(): boolean;
    /**
     * `IS_PED_SHADER_EFFECT_VALID` (0x81AA517FBBA05D39)
     */
    get isShaderEffectValid(): boolean;
    /**
     * ```
     * Returns whether the specified ped is shooting.
     * ```
     *
     * `IS_PED_SHOOTING` (0x34616828CD07F1A1)
     */
    get isShooting(): boolean;
    /**
     * `IS_PED_SHOOTING_IN_AREA` (0x7E9DFE24AC1E58EF)
     */
    isShootingInArea(coords1: Vec3Like, coords2: Vec3Like, p7: boolean, p8: boolean): boolean;
    /**
     * ```
     * Detect if ped is in any vehicle
     * [True/False]
     * ```
     *
     * `IS_PED_SITTING_IN_ANY_VEHICLE` (0x826AA586EDB9FEF8)
     */
    get isSittingInAnyVehicle(): boolean;
    /**
     * ```
     * Detect if ped is sitting in the specified vehicle
     * [True/False]
     * ```
     *
     * `IS_PED_SITTING_IN_VEHICLE` (0xA808AA1D79230FC2)
     */
    isSittingInVehicle(vehicle: Vehicle | number): boolean;
    /**
     * `IS_PED_SPRINTING` (0x57E457CD2C0FC168)
     */
    get isSprinting(): boolean;
    /**
     * `IS_PED_STILL` (0xAC29253EEF8F0180)
     */
    get isStill(): boolean;
    /**
     * ```
     * Returns true if the ped doesn't do any movement. If the ped is being pushed forwards by using APPLY_FORCE_TO_ENTITY for example, the function returns false.
     * ```
     *
     * `IS_PED_STOPPED` (0x530944F6F4B8A214)
     */
    get isStopped(): boolean;
    /**
     * ```
     * What's strafing?
     * ```
     *
     * `IS_PED_STRAFING` (0xE45B7F222DE47E09)
     */
    get isStrafing(): boolean;
    /**
     * `IS_PED_SWAPPING_WEAPON` (0x3795688A307E1EB6)
     */
    get isSwappingWeapon(): boolean;
    /**
     * `IS_PED_SWIMMING` (0x9DE327631295B4C2)
     */
    get isSwimming(): boolean;
    /**
     * `IS_PED_SWIMMING_UNDER_WATER` (0xC024869A53992F34)
     */
    get isSwimmingUnderWater(): boolean;
    /**
     * `IS_SYNCHRONIZED_SCENE_HOLD_LAST_FRAME` (0x7F2F4F13AC5257EF)
     */
    static isSynchronizedSceneHoldLastFrame(sceneID: number): boolean;
    /**
     * `IS_SYNCHRONIZED_SCENE_LOOPED` (0x62522002E0C391BA)
     */
    static isSynchronizedSceneLooped(sceneID: number): boolean;
    /**
     * ```
     * Returns true if a synchronized scene is running
     * ```
     *
     * `IS_SYNCHRONIZED_SCENE_RUNNING` (0x25D39B935A038A26)
     */
    static isSynchronizedSceneRunning(sceneId: number): boolean;
    /**
     * `IS_PED_TAKING_OFF_HELMET` (0x14590DDBEDB1EC85)
     */
    get isTakingOffHelmet(): boolean;
    /**
     * ```
     * Task index enum: https://alloc8or.re/gta5/doc/enums/eTaskTypeIndex.txt
     * ```
     *
     * `GET_IS_TASK_ACTIVE` (0xB0760331C7AA4155)
     */
    isTaskActive(taskIndex: number): boolean;
    /**
     * `IS_TASK_MOVE_NETWORK_ACTIVE` (0x921CE12C489C4C41)
     */
    get isTaskMoveNetworkActive(): boolean;
    /**
     * `IS_TASK_MOVE_NETWORK_READY_FOR_TRANSITION` (0x30ED88D5E0C56A37)
     */
    get isTaskMoveNetworkReadyForTransition(): boolean;
    /**
     * `IS_TENNIS_MODE` (0x5D5479D115290C3F)
     */
    get isTennisMode(): boolean;
    /**
     * `IS_PED_TRACKED` (0x4C5E1F087CD10BB7)
     */
    get isTracked(): boolean;
    /**
     * ```
     * returns whether or not a ped is visible within your FOV, not this check auto's to false after a certain distance.
     * Target needs to be tracked.. won't work otherwise.
     * ```
     *
     * `IS_TRACKED_PED_VISIBLE` (0x91C8E617F64188AC)
     */
    get isTrackedVisible(): boolean;
    /**
     * If the ped is attempting to enter a locked vehicle.
     *
     * `IS_PED_TRYING_TO_ENTER_A_LOCKED_VEHICLE` (0x44D28D5DDFE5F68C)
     */
    get isTryingToEnterALockedVehicle(): boolean;
    /**
     * `IS_PED_USING_ACTION_MODE` (0x00E73468D085F745)
     */
    get isUsingActionMode(): boolean;
    /**
     * `IS_PED_USING_ANY_SCENARIO` (0x57AB4A3080F85143)
     */
    get isUsingAnyScenario(): boolean;
    /**
     * See [`TASK_START_SCENARIO_IN_PLACE`](#\_0x142A02425FF02BD9) for a list of scenarios.
     * @param scenario The scenario name.
     *
     * `IS_PED_USING_SCENARIO` (0x1BF094736DD62C2E)
     */
    isUsingScenario(scenario: string): boolean;
    /**
     * `IS_PED_VAULTING` (0x117C70D1F5730B5E)
     */
    get isVaulting(): boolean;
    /**
     * ```
     * Check if a vehicle seat is accessible. If you park your vehicle near a wall and the ped cannot enter/exit this side, the return value toggles from true (not blocked) to false (blocked).
     * side = only relevant for bikes/motorcycles to check if the left (false)/right (true) side is blocked.
     * onEnter = check if you can enter (true) or exit (false) a vehicle.
     * ```
     * @param vehicle The vehicle to check.
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `IS_VEHICLE_SEAT_ACCESSIBLE` (0x639431E895B9AA57)
     */
    isVehicleSeatAccessible(vehicle: Vehicle | number, seatIndex: SeatPosition | (number & {}), side: boolean, onEnter: boolean): boolean;
    /**
     * `IS_PED_WALKING` (0xDE4C184B2B9B071A)
     */
    get isWalking(): boolean;
    /**
     * `IS_PED_WEAPON_COMPONENT_ACTIVE` (0x0D78DE0572D3969E)
     */
    isWeaponComponentActive(weaponHash: number | string, componentHash: number | string): boolean;
    /**
     * `IS_PED_WEAPON_READY_TO_SHOOT` (0xB80CA294F2F26749)
     */
    get isWeaponReadyToShoot(): boolean;
    /**
     * ```
     * Returns true if the ped passed through the parenthesis is wearing a helmet.
     * ```
     *
     * `IS_PED_WEARING_HELMET` (0xF33BDFE19B309B19)
     */
    get isWearingHelmet(): boolean;
    /**
     * `GET_JACK_TARGET` (0x5486A79D9FBD342D)
     */
    get jackTarget(): Ped | undefined;
    /**
     * `KNOCK_OFF_PED_PROP` (0x6FD7816A36615F48)
     */
    knockOffProp(p1: boolean, p2: boolean, p3: boolean, p4: boolean): this;
    /**
     * `KNOCK_PED_OFF_VEHICLE` (0x45BBCBA77C29A841)
     */
    knockOffVehicle(): this;
    /**
     * Last vehicle used by the ped.
     *
     * Retrieves the vehicle the specified ped is currently in, or the last vehicle they were in.
     *
     * `GET_VEHICLE_PED_IS_IN` (0x9A9112A0FE9A4713)
     */
    get lastVehicle(): Vehicle | undefined;
    /**
     * `GET_LOCKON_DISTANCE_OF_CURRENT_PED_WEAPON` (0x840F03E9041E2C9C)
     */
    get lockonDistanceOfCurrentWeapon(): number;
    /**
     * Forces a ped to reload only if they are able to; if they have a full magazine, they will not reload.
     *
     * `MAKE_PED_RELOAD` (0x20AE33F3AC9C0033)
     */
    makeReload(): boolean;
    /**
     * `GET_PED_MAX_HEALTH` (0x4700A416E8324EF3)
     */
    get maxHealth(): number;
    /**
     * @param value The new max health.
     *
     * `SET_PED_MAX_HEALTH` (0xF5F6378C4F3419D3)
     */
    set maxHealth(value: number);
    /**
     * `GET_MAX_RANGE_OF_CURRENT_PED_WEAPON` (0x814C9D19DFD69679)
     */
    get maxRangeOfCurrentWeapon(): number;
    /**
     * `GET_MELEE_TARGET_FOR_PED` (0x18A3E9EE1297FD39)
     */
    get meleeTarget(): Ped | undefined;
    /**
     * `GET_PED_MONEY` (0x3F69145BBA87BAE7)
     */
    get money(): number;
    /**
     * ```
     * Maximum possible amount of money on MP is 2000. ~JX
     * -----------------------------------------------------------------------------
     * Maximum amount that a ped can theoretically have is 65535 (0xFFFF) since the amount is stored as an unsigned short (uint16_t) value.
     * ```
     *
     * `SET_PED_MONEY` (0xA9C8960E8684C1B5)
     */
    set money(amount: number);
    /**
     * ```
     * Function just returns 0
     * void __fastcall ped__get_mount(NativeContext *a1)
     * {
     *   NativeContext *v1; // rbx@1
     *   v1 = a1;
     *   GetAddressOfPedFromScriptHandle(a1->Args->Arg1);
     *   v1->Returns->Item1= 0;
     * }
     * ```
     *
     * `GET_MOUNT` (0xE7E11B8DCBED1058)
     */
    get mount(): Ped | undefined;
    /**
     * `GET_PED_MOVEMENT_CLIPSET` (0x69E81E3D)
     */
    get movementClipset(): number;
    /**
     * See [`GET_NAVMESH_ROUTE_DISTANCE_REMAINING`](#\_0xC6F5C0BCDC74D62D) for more details.
     *
     * `GET_NAVMESH_ROUTE_RESULT` (0x632E831F382A0FA8)
     */
    get navmeshRouteResult(): number;
    /**
     * ```
     * gets the ped id of a network id
     * ```
     *
     * `NET_TO_PED` (0xBDCD95FC216A8B3E)
     */
    static net(netHandle: number): Ped | undefined;
    /**
     * ```
     * Used for freemode (online) characters.
     * ```
     *
     * `GET_NUM_HAIR_COLORS` (0xE5C0CF872C2AD150)
     */
    static get numHairColors(): number;
    /**
     * `GET_NUM_MAKEUP_COLORS` (0xD1F7CA1535D22818)
     */
    static get numMakeupColors(): number;
    /**
     * ```
     * Overriding ped badge texture to a passed texture. It's synced between players (even custom textures!), don't forget to request used dict on *all* clients to make it sync properly. Can be removed by passing empty strings.
     * ```
     *
     * `OVERRIDE_PED_BADGE_TEXTURE` (0x95EB5E34F821BABE)
     */
    overrideBadgeTexture(txd: string, txn: string): boolean;
    /**
     * ```
     * -1: no landing
     * 0: landing on both feet
     * 1: stumbling
     * 2: rolling
     * 3: ragdoll
     * ```
     *
     * `GET_PED_PARACHUTE_LANDING_TYPE` (0x8B9F1FC6AE8166C0)
     */
    get parachuteLandingType(): number;
    /**
     * ```
     * Returns:
     * -1: Normal
     * 0: Wearing parachute on back
     * 1: Parachute opening
     * 2: Parachute open
     * 3: Falling to doom (e.g. after exiting parachute)
     * Normal means no parachute?
     * ```
     *
     * `GET_PED_PARACHUTE_STATE` (0x79CFD9827CC979B6)
     */
    get parachuteState(): number;
    /**
     * `GET_PEDS_JACKER` (0x9B128DC36C1E04CF)
     */
    get pedsJacker(): Ped | undefined;
    /**
     * Ped types:
     *
     * ```cpp
     * enum ePedType
     * {
     * 	PED_TYPE_PLAYER_0 = 0,
     * 	PED_TYPE_PLAYER_1 = 1,
     * 	PED_TYPE_NETWORK_PLAYER = 2,
     * 	PED_TYPE_PLAYER_2 = 3,
     * 	PED_TYPE_CIVMALE = 4,
     * 	PED_TYPE_CIVFEMALE = 5,
     * 	PED_TYPE_COP = 6,
     * 	PED_TYPE_GANG_ALBANIAN = 7,
     * 	PED_TYPE_GANG_BIKER_1 = 8,
     * 	PED_TYPE_GANG_BIKER_2 = 9,
     * 	PED_TYPE_GANG_ITALIAN = 10,
     * 	PED_TYPE_GANG_RUSSIAN = 11,
     * 	PED_TYPE_GANG_RUSSIAN_2 = 12,
     * 	PED_TYPE_GANG_IRISH = 13,
     * 	PED_TYPE_GANG_JAMAICAN = 14,
     * 	PED_TYPE_GANG_AFRICAN_AMERICAN = 15,
     * 	PED_TYPE_GANG_KOREAN = 16,
     * 	PED_TYPE_GANG_CHINESE_JAPANESE = 17,
     * 	PED_TYPE_GANG_PUERTO_RICAN = 18,
     * 	PED_TYPE_DEALER = 19,
     * 	PED_TYPE_MEDIC = 20,
     * 	PED_TYPE_FIREMAN = 21,
     * 	PED_TYPE_CRIMINAL = 22,
     * 	PED_TYPE_BUM = 23,
     * 	PED_TYPE_PROSTITUTE = 24,
     * 	PED_TYPE_SPECIAL = 25,
     * 	PED_TYPE_MISSION = 26,
     * 	PED_TYPE_SWAT = 27,
     * 	PED_TYPE_ANIMAL = 28,
     * 	PED_TYPE_ARMY = 29
     * };
     * ```
     *
     * `GET_PED_TYPE` (0xFF059E1E4C01E63C)
     */
    get pedType(): PedType | (number & {});
    /**
     * `GET_PHONE_GESTURE_ANIM_CURRENT_TIME` (0x47619ABE8B268C60)
     */
    get phoneGestureAnimCurrentTime(): number;
    /**
     * `GET_PHONE_GESTURE_ANIM_TOTAL_TIME` (0x1EE0F68A7C25DEC6)
     */
    get phoneGestureAnimTotalTime(): number;
    /**
     * See [`PLAY_PED_AMBIENT_SPEECH_NATIVE`](#\_0x8E04FEDD28D42462) for parameter specifications.
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `PLAY_PED_AMBIENT_SPEECH_AND_CLONE_NATIVE` (0xC6941B4A3A8FBBB9)
     */
    playAmbientSpeechAndCloneNative(speechName: string, speechParam: string): this;
    /**
     * Plays ambient speech; see also [`PLAY_PED_AMBIENT_SPEECH_AND_CLONE_NATIVE`](#\_0xC6941B4A3A8FBBB9).
     *
     * ```
     * speechParam: Can be one of the following:
     * SPEECH_PARAMS_STANDARD
     * SPEECH_PARAMS_ALLOW_REPEAT
     * SPEECH_PARAMS_BEAT
     * SPEECH_PARAMS_FORCE
     * SPEECH_PARAMS_FORCE_FRONTEND
     * SPEECH_PARAMS_FORCE_NO_REPEAT_FRONTEND
     * SPEECH_PARAMS_FORCE_NORMAL
     * SPEECH_PARAMS_FORCE_NORMAL_CLEAR
     * SPEECH_PARAMS_FORCE_NORMAL_CRITICAL
     * SPEECH_PARAMS_FORCE_SHOUTED
     * SPEECH_PARAMS_FORCE_SHOUTED_CLEAR
     * SPEECH_PARAMS_FORCE_SHOUTED_CRITICAL
     * SPEECH_PARAMS_FORCE_PRELOAD_ONLY
     * SPEECH_PARAMS_MEGAPHONE
     * SPEECH_PARAMS_HELI
     * SPEECH_PARAMS_FORCE_MEGAPHONE
     * SPEECH_PARAMS_FORCE_HELI
     * SPEECH_PARAMS_INTERRUPT
     * SPEECH_PARAMS_INTERRUPT_SHOUTED
     * SPEECH_PARAMS_INTERRUPT_SHOUTED_CLEAR
     * SPEECH_PARAMS_INTERRUPT_SHOUTED_CRITICAL
     * SPEECH_PARAMS_INTERRUPT_NO_FORCE
     * SPEECH_PARAMS_INTERRUPT_FRONTEND
     * SPEECH_PARAMS_INTERRUPT_NO_FORCE_FRONTEND
     * SPEECH_PARAMS_ADD_BLIP
     * SPEECH_PARAMS_ADD_BLIP_ALLOW_REPEAT
     * SPEECH_PARAMS_ADD_BLIP_FORCE
     * SPEECH_PARAMS_ADD_BLIP_SHOUTED
     * SPEECH_PARAMS_ADD_BLIP_SHOUTED_FORCE
     * SPEECH_PARAMS_ADD_BLIP_INTERRUPT
     * SPEECH_PARAMS_ADD_BLIP_INTERRUPT_FORCE
     * SPEECH_PARAMS_FORCE_PRELOAD_ONLY_SHOUTED
     * SPEECH_PARAMS_FORCE_PRELOAD_ONLY_SHOUTED_CLEAR
     * SPEECH_PARAMS_FORCE_PRELOAD_ONLY_SHOUTED_CRITICAL
     * SPEECH_PARAMS_SHOUTED
     * SPEECH_PARAMS_SHOUTED_CLEAR
     * [...]
     * @param speechName Name of the speech to play, eg. "GENERIC_HI".
     *
     * `PLAY_PED_AMBIENT_SPEECH_NATIVE` (0x8E04FEDD28D42462)
     */
    playAmbientSpeechNative(speechName: string, speechParam: string): this;
    /**
     * ```
     * This is the same as PLAY_PED_AMBIENT_SPEECH_NATIVE and PLAY_PED_AMBIENT_SPEECH_AND_CLONE_NATIVE but it will allow you to play a speech file from a specific voice file. It works on players and all peds, even animals.
     * EX (C#):
     * GTA.Native.Function.Call(Hash._0x3523634255FC3318, Game.Player.Character, "GENERIC_INSULT_HIGH", "s_m_y_sheriff_01_white_full_01", "SPEECH_PARAMS_FORCE_SHOUTED", 0);
     * The first param is the ped you want to play it on, the second is the speech name, the third is the voice name, the fourth is the speech param, and the last param is usually always 0.
     * ```
     *
     * `PLAY_PED_AMBIENT_SPEECH_WITH_VOICE_NATIVE` (0x3523634255FC3318)
     */
    playAmbientSpeechWithVoiceNative(speechName: string, voiceName: string, speechParam: string, p4: boolean): this;
    /**
     * ```cpp
     * enum eAudAnimalType {
     * 	AUD_ANIMAL_NONE = -1,
     * 	AUD_ANIMAL_BOAR = 0,
     * 	AUD_ANIMAL_CHICKEN = 1,
     * 	AUD_ANIMAL_DOG = 2,
     * 	AUD_ANIMAL_DOG_ROTTWEILER = 3,
     * 	AUD_ANIMAL_HORSE = 4,
     * 	AUD_NUM_ANIMALS = 5
     * }
     * ```
     *
     * `PLAY_ANIMAL_VOCALIZATION` (0xEE066C7006C49C0A)
     */
    playAnimalVocalization(animalType: AudAnimalType | (number & {}), speechName: string): this;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `PLAY_ANIM_ON_RUNNING_SCENARIO` (0x748040460F8DF5DC)
     */
    playAnimOnRunningScenario(animDict: string, animName: string): this;
    /**
     * `GET_PLAYER_PED_IS_FOLLOWING` (0x6A3975DEA89F9A17)
     */
    get playerIsFollowing(): Player | undefined;
    /**
     * `PLAY_FACIAL_ANIM` (0xE1E65CA8AC9C00ED)
     */
    playFacialAnim(animName: string, animDict: string): this;
    /**
     * This native had a 4th parameter added in newer game builds
     * `syncOverNetwork` creates a `CPedPlayPainEvent` when set to true, by default this variable is false.
     *
     * You won't be able to use this for clones (remote pedestrians that are not owned by you) or migrating peds if `syncOverNetwork` is set to true; it simply won't execute.
     *
     * The `ped` should also have speech for this to work.
     *
     * ```cpp
     * enum eAudDamageReason {
     * 	AUD_DAMAGE_REASON_DEFAULT = 0,
     * 	AUD_DAMAGE_REASON_FALLING = 1,
     * 	AUD_DAMAGE_REASON_SUPER_FALLING = 2,
     * 	AUD_DAMAGE_REASON_SCREAM_PANIC = 3,
     * 	AUD_DAMAGE_REASON_SCREAM_PANIC_SHORT = 4,
     * 	AUD_DAMAGE_REASON_SCREAM_SCARED = 5,
     * 	AUD_DAMAGE_REASON_SCREAM_SHOCKED = 6,
     * 	AUD_DAMAGE_REASON_SCREAM_TERROR = 7,
     * 	AUD_DAMAGE_REASON_ON_FIRE = 8,
     * 	AUD_DAMAGE_REASON_DROWNING = 9,
     * 	// drowning on the surface of water, after we time out
     * 	AUD_DAMAGE_REASON_SURFACE_DROWNING = 10,
     * 	AUD_DAMAGE_REASON_INHALE = 11,
     * 	AUD_DAMAGE_REASON_EXHALE = 12,
     * 	AUD_DAMAGE_REASON_POST_FALL_GRUNT = 13,
     * 	AUD_DAMAGE_REASON_ENTERING_RAGDOLL_DEATH = 14,
     * 	AUD_DAMAGE_REASON_EXPLOSION = 15,
     * 	AUD_DAMAGE_REASON_MELEE = 16,
     * 	AUD_DAMAGE_REASON_SHOVE = 17,
     * 	AUD_DAMAGE_REASON_WHEEZE = 18,
     * 	AUD_DAMAGE_REASON_COUGH = 19,
     * 	AUD_DAMAGE_REASON_TAZER = 20,
     * 	AUD_DAMAGE_REASON_EXHAUSTION = 21,
     * 	AUD_DAMAGE_REASON_CLIMB_LARGE = 22,
     * 	AUD_DAMAGE_REASON_CLIMB_SMALL = 23,
     * 	AUD_DAMAGE_REASON_JUMP = 24,
     * 	AUD_DAMAGE_REASON_COWER = 25,
     * 	AUD_DAMAGE_REASON_WHIMPER = 26,
     * 	AUD_DAMAGE_REASON_DYING_MOAN = 27,
     * 	AUD_DAMAGE_REASON_CYCLING_EXHALE = 28,
     * 	AUD_DAMAGE_REASON_PAIN_RAPIDS = 29,
     * [...]
     * @param damageReason The damage reason/type, refer to eAudDamageReason
     * @param rawDamage Damage value, defaults to 0.0
     *
     * `PLAY_PAIN` (0xBC9AE166038A5CEC)
     */
    playPain(damageReason: AudDamageReason | (number & {}), rawDamage: number): this;
    /**
     * Plays a preloaded stream back from the specified ped.
     *
     * `PLAY_STREAM_FROM_PED` (0x89049DD63C08B5D1)
     */
    playStream(): this;
    /**
     * `PLAY_TENNIS_DIVE_ANIM` (0x8FA9C42FC5D7C64B)
     */
    playTennisDiveAnim(p1: number, p2: number, p3: number, p4: number, p5: boolean): this;
    /**
     * `PLAY_TENNIS_SWING_ANIM` (0xE266ED23311F24D4)
     */
    playTennisSwingAnim(animDict: string, animName: string, p3: number, p4: number, p5: boolean): this;
    /**
     * `REFILL_AMMO_INSTANTLY` (0x8C0D57EA686FAD87)
     */
    refillAmmoInstantly(): boolean;
    /**
     * ```
     * Based on TASK_COMBAT_HATED_TARGETS_AROUND_PED, the parameters are likely similar (PedHandle, and area to attack in).
     * ```
     *
     * `REGISTER_HATED_TARGETS_AROUND_PED` (0x9222F300BF8354FE)
     */
    registerHatedTargetsAround(radius: number): this;
    /**
     * ```
     * gtaforums.com/topic/885580-ped-headshotmugshot-txd/
     * ```
     *
     * `REGISTER_PEDHEADSHOT` (0x4462658788425076)
     */
    registerPedheadshot(): number;
    /**
     * `REGISTER_PEDHEADSHOT_3` (0xBA8805A1108A2515)
     */
    registerPedheadshot3(): number;
    /**
     * Similar to REGISTER_PEDHEADSHOT but creates a transparent background instead of black.
     *
     * **Result of the example code:**
     * <https://i.imgur.com/iHz8ztn.png>
     *
     * `REGISTER_PEDHEADSHOT_TRANSPARENT` (0x953563CE563143AF)
     */
    registerPedheadshotTransparent(): number;
    /**
     * ```
     * PED::REGISTER_TARGET(l_216, PLAYER::PLAYER_PED_ID()); from re_prisonbreak.txt.
     * l_216 = RECSBRobber1
     * ```
     *
     * `REGISTER_TARGET` (0x2F25D9AEFA34FBA2)
     */
    registerTarget(target: Ped | number): this;
    /**
     * `GET_PED_RELATIONSHIP_GROUP_DEFAULT_HASH` (0x42FDD0F017B1E38E)
     */
    get relationshipGroupDefaultHash(): number;
    /**
     * `SET_PED_RELATIONSHIP_GROUP_DEFAULT_HASH` (0xADB3F206518799E8)
     */
    set relationshipGroupDefaultHash(hash: number | string);
    /**
     * `GET_PED_RELATIONSHIP_GROUP_HASH` (0x7DBDD04862D95F04)
     */
    get relationshipGroupHash(): number;
    /**
     * `SET_PED_RELATIONSHIP_GROUP_HASH` (0xC80A74AC829DDD92)
     */
    set relationshipGroupHash(hash: number | string);
    /**
     * `RELEASE_PEDHEADSHOT_IMG_UPLOAD` (0x5D517B27CF6ECD04)
     */
    static releasePedheadshotImgUpload(id: number): void;
    /**
     * `RELEASE_PED_PRELOAD_PROP_DATA` (0xF79F9DEF0AADE61A)
     */
    releasePreloadPropData(): this;
    /**
     * `RELEASE_PED_PRELOAD_VARIATION_DATA` (0x5AAB586FFEC0FD96)
     */
    releasePreloadVariationData(): this;
    /**
     * `REMOVE_ACTION_MODE_ASSET` (0x13E940F88470FA51)
     */
    static removeActionModeAsset(asset: string): void;
    /**
     * Parameter `p1` does not seem to be used or referenced in game binaries.\
     * **Note:** When called for networked entities, a `CRemoveAllWeaponsEvent` will be created per request.
     *
     * `REMOVE_ALL_PED_WEAPONS` (0xF25DF915FA38C5F3)
     */
    removeAllWeapons(p1: boolean): this;
    /**
     * ```
     * Ped will no longer get angry when you stay near him.
     * ```
     *
     * `REMOVE_PED_DEFENSIVE_AREA` (0x74D4E028107450A9)
     */
    removeDefensiveArea(toggle: boolean): this;
    /**
     * ```
     * Judging purely from a quick disassembly, if the ped is in a vehicle, the ped will be deleted immediately. If not, it'll be marked as no longer needed.
     * ```
     *
     * `REMOVE_PED_ELEGANTLY` (0xAC6D445B994DF95E)
     */
    removeElegantly(): this;
    /**
     * `REMOVE_PED_FROM_GROUP` (0xED74007FFB146BC2)
     */
    removeFromGroup(): this;
    /**
     * Remove a helmet from a ped
     * @param instantly Force to remove.
     *
     * `REMOVE_PED_HELMET` (0xA7B2458D0AD6DED8)
     */
    removeHelmet(instantly: boolean): this;
    /**
     * `REMOVE_PED_PREFERRED_COVER_SET` (0xFDDB234CF74073D9)
     */
    removePreferredCoverSet(): this;
    /**
     * `REMOVE_RELATIONSHIP_GROUP` (0xB6BA2444AB393DA2)
     */
    static removeRelationshipGroup(groupHash: number | string): void;
    /**
     * @param scenarioBlockingIndex the index of the Scenario blocking area
     * @param bNetwork Optionally networked to all other players
     *
     * `REMOVE_SCENARIO_BLOCKING_AREA` (0x31D16B74C6E29D66)
     */
    static removeScenarioBlockingArea(scenarioBlockingIndex: number, bNetwork: boolean): void;
    /**
     * `REMOVE_SCENARIO_BLOCKING_AREAS` (0xD37401D78A929A49)
     */
    static removeScenarioBlockingAreas(): void;
    /**
     * `REMOVE_STEALTH_MODE_ASSET` (0x9219857D21F0E842)
     */
    static removeStealthModeAsset(asset: string): void;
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
     * `REMOVE_WEAPON_FROM_PED` (0x4899CB088EDF59B8)
     */
    removeWeapon(weaponHash: number | string): this;
    /**
     * `REMOVE_WEAPON_COMPONENT_FROM_PED` (0x1E8BE90C74FB4C09)
     */
    removeWeaponComponent(weaponHash: number | string, componentHash: number | string): this;
    /**
     * `REQUEST_ACTION_MODE_ASSET` (0x290E2780BB7AA598)
     */
    static requestActionModeAsset(asset: string): void;
    /**
     * `REQUEST_PEDHEADSHOT_IMG_UPLOAD` (0xF0DAEF2F545BEE25)
     */
    static requestPedheadshotImgUpload(id: number): boolean;
    /**
     * `REQUEST_STEALTH_MODE_ASSET` (0x2A0A62FCDEE16D4F)
     */
    static requestStealthModeAsset(asset: string): void;
    /**
     * @param name The name of the target request state in the move network file.
     *
     * `REQUEST_TASK_MOVE_NETWORK_STATE_TRANSITION` (0xD01015C7316AE176)
     */
    requestTaskMoveNetworkStateTransition(name: string): boolean;
    /**
     * Loads the tennis vocalization banks into a couple animal slots.
     *
     * `REQUEST_TENNIS_BANKS` (0x4ADA3F19BE4A6047)
     */
    requestTennisBanks(): this;
    /**
     * `REQUEST_PED_VEHICLE_VISIBILITY_TRACKING` (0x2BC338A7B21F4608)
     */
    requestVehicleVisibilityTracking(p1: boolean): this;
    /**
     * `REQUEST_PED_VISIBILITY_TRACKING` (0x7D7A2E43E74E2EB8)
     */
    requestVisibilityTracking(): this;
    /**
     * `RESET_AI_MELEE_WEAPON_DAMAGE_MODIFIER` (0x46E56A7CD1D63C3F)
     */
    static resetAiMeleeWeaponDamageModifier(): void;
    /**
     * `RESET_AI_WEAPON_DAMAGE_MODIFIER` (0xEA16670E7BA4743C)
     */
    static resetAiWeaponDamageModifier(): void;
    /**
     * `RESET_PED_AUDIO_FLAGS` (0xF54BB7B61036F335)
     */
    resetAudioFlags(): this;
    /**
     * `RESET_GROUP_FORMATION_DEFAULT_SPACING` (0x63DAB4CCB3273205)
     */
    static resetGroupFormationDefaultSpacing(groupHandle: number): void;
    /**
     * `RESET_PED_IN_VEHICLE_CONTEXT` (0x22EF8FF8778030EB)
     */
    resetInVehicleContext(): this;
    /**
     * ```
     * Resets the value for the last vehicle driven by the Ped.
     * ```
     *
     * `RESET_PED_LAST_VEHICLE` (0xBB8DE8CF6A8DD8BB)
     */
    resetLastVehicle(): this;
    /**
     * `RESET_PED_MOVEMENT_CLIPSET` (0xAA74EC0CB0AAEA2C)
     */
    resetMovementClipset(transitionSpeed: number): this;
    /**
     * `RESET_PED_RAGDOLL_TIMER` (0x9FA4664CF62E47E8)
     */
    resetRagdollTimer(): this;
    /**
     * `RESET_PED_STRAFE_CLIPSET` (0x20510814175EA477)
     */
    resetStrafeClipset(): this;
    /**
     * `RESET_PED_VISIBLE_DAMAGE` (0x3AC1F7B898F30C05)
     */
    resetVisibleDamage(): this;
    /**
     * `RESET_PED_WEAPON_MOVEMENT_CLIPSET` (0x97B0DB5B4AA74E77)
     */
    resetWeaponMovementClipset(): this;
    /**
     * ```
     * This function will simply bring the dead person back to life.
     * Try not to use it alone, since using this function alone, will make peds fall through ground in hell(well for the most of the times).
     * Instead, before calling this function, you may want to declare the position, where your Resurrected ped to be spawn at.(For instance, Around 2 floats of Player's current position.)
     * Also, disabling any assigned task immediately helped in the number of scenarios, where If you want peds to perform certain decided tasks.
     * ```
     *
     * `RESURRECT_PED` (0x71BC8E838B9C6035)
     */
    resurrect(): this;
    /**
     * ```
     * It will revive/cure the injured ped. The condition is ped must not be dead.
     * Upon setting and converting the health int, found, if health falls below 5, the ped will lay on the ground in pain(Maximum default health is 100).
     * This function is well suited there.
     * ```
     *
     * `REVIVE_INJURED_PED` (0x8D8ACD8388CD99CE)
     */
    reviveInjured(): this;
    /**
     * Records that a player has successfully passed a checkpoint during a scripted race in GTA:Online. This native should be used after initializing the race with [`SCRIPT_RACE_INIT`](#\_0x0A60017F841A54F2).
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param checkpoint The checkpoint number that the player has passed.
     * @param lap The current lap that the player is on.
     * @param time The time it took for the player to reach this checkpoint from the start of the race or the last checkpoint.
     *
     * `SCRIPT_RACE_PLAYER_HIT_CHECKPOINT` (0x1BB299305C3E8C13)
     */
    scriptRacePlayerHitCheckpoint(checkpoint: Checkpoint | number, lap: number, time: number): this;
    /**
     * `GET_SEAT_PED_IS_TRYING_TO_ENTER` (0x6F4C85ACD641BCD2)
     */
    get seatIsTryingToEnter(): number;
    /**
     * `GET_SELECTED_PED_WEAPON` (0x0A6DB4965674D243)
     */
    get selectedWeapon(): number;
    /**
     * ```
     * returned values:
     * 0 to 7 = task that's currently in progress, 0 meaning the first one.
     * -1 no task sequence in progress.
     * ```
     *
     * `GET_SEQUENCE_PROGRESS` (0x00A9010CFE1E3533)
     */
    get sequenceProgress(): number;
    /**
     * ```
     * if "flag" is true, the AI blip will always be displayed for the specified ped, if it has an AI blip
     * If "flag" is false, the AI blip will only be displayed when the player is in combat with the specified ped, if it has an AI blip
     * ```
     *
     * `SET_PED_AI_BLIP_FORCED_ON` (0x0C4BBF625CA98C4E)
     */
    setAiBlipForcedOn(toggle: boolean): this;
    /**
     * `SET_PED_AI_BLIP_GANG_ID` (0xE52B8E7F85D39A08)
     */
    setAiBlipGangId(gangId: number): this;
    /**
     * `SET_PED_AI_BLIP_HAS_CONE` (0x3EED80DFF7325CAA)
     */
    setAiBlipHasCone(toggle: boolean): this;
    /**
     * `SET_PED_AI_BLIP_NOTICE_RANGE` (0x97C65887D4B37FA9)
     */
    setAiBlipNoticeRange(range: number): this;
    /**
     * `SET_PED_AI_BLIP_SPRITE` (0xFCFACD0DB9D7A57D)
     */
    setAiBlipSprite(spriteId: number): this;
    /**
     * `SET_AI_MELEE_WEAPON_DAMAGE_MODIFIER` (0x66460DEDDD417254)
     */
    static setAiMeleeWeaponDamageModifier(modifier: number): void;
    /**
     * `SET_AI_WEAPON_DAMAGE_MODIFIER` (0x1B1E2A40A65B8521)
     */
    static setAiWeaponDamageModifier(value: number): void;
    /**
     * `SET_PED_ALLOWED_TO_DUCK` (0xDA1F1B7BE1A8766F)
     */
    setAllowedToDuck(toggle: boolean): this;
    /**
     * `SET_PED_ALLOW_VEHICLES_OVERRIDE` (0x3C028C636A414ED9)
     */
    setAllowVehiclesOverride(toggle: boolean): this;
    /**
     * ```
     * stance:
     * 0 = idle
     * 1 = walk
     * 2 = running
     * p5 = usually set to true
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `SET_PED_ALTERNATE_MOVEMENT_ANIM` (0x90A43CC281FFAB46)
     */
    setAlternateMovementAnim(stance: number, animDictionary: string, animationName: string, p4: number, p5: boolean): this;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `SET_PED_ALTERNATE_WALK_ANIM` (0x6C60394CB4F75E9A)
     */
    setAlternateWalkAnim(animDict: string, animName: string, p3: number, p4: boolean): this;
    /**
     * `SET_AMBIENT_PEDS_DROP_MONEY` (0x6B0E6172C9A4D902)
     */
    static setAmbientPedsDropMoney(p0: boolean): void;
    /**
     * Sets the specified ped to use a specific voice different to the one associated with their model.
     *
     * `SET_AMBIENT_VOICE_NAME` (0x6C8065A3B780185B)
     */
    setAmbientVoiceName(voiceName: string): this;
    /**
     * ```
     * NativeDB Added Parameter 4: BOOL p3
     * ```
     *
     * `SET_PED_AMMO` (0x14E56BC5B5DB6A19)
     */
    setAmmo(weaponHash: number | string, ammo: number): this;
    /**
     * `SET_PED_AMMO_BY_TYPE` (0x5FD1E1F011E76D7E)
     */
    setAmmoByType(ammoType: number | string, ammo: number): this;
    /**
     * `SET_AMMO_IN_CLIP` (0xDCD2A934D65CB497)
     */
    setAmmoInClip(weaponHash: number | string, ammo: number): boolean;
    /**
     * `SET_PED_AMMO_TO_DROP` (0xA4EFEF9440A5B0EF)
     */
    setAmmoToDrop(ammo: number): this;
    /**
     * `SET_PED_ANGLED_DEFENSIVE_AREA` (0xC7F76DF27A5045A1)
     */
    setAngledDefensiveArea(p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: boolean, p9: boolean): this;
    /**
     * ```cpp
     * enum eAudAnimalMood {
     * 	AUD_ANIMAL_MOOD_ANGRY = 0,
     * 	AUD_ANIMAL_MOOD_PLAYFUL = 1,
     *
     * 	AUD_ANIMAL_MOOD_NUM_MOODS = 2
     * }
     * ```
     * @param mood Refer to `eAudAnimalMood`
     *
     * `SET_ANIMAL_MOOD` (0xCC97B29285B1DC3B)
     */
    setAnimalMood(mood: AudAnimalMood | (number & {})): this;
    /**
     * ```
     * Enable/disable ped shadow (ambient occlusion). https://gfycat.com/thankfulesteemedgecko
     * ```
     *
     * `SET_PED_AO_BLOB_RENDERING` (0x2B5AA717A181FB4C)
     */
    setAoBlobRendering(toggle: boolean): this;
    /**
     * ```
     * Turns the desired ped into a cop. If you use this on the player ped, you will become almost invisible to cops dispatched for you. You will also report your own crimes, get a generic cop voice, get a cop-vision-cone on the radar, and you will be unable to shoot at other cops. SWAT and Army will still shoot at you. Toggling ped as "false" has no effect; you must change p0's ped model to disable the effect.
     * ```
     *
     * `SET_PED_AS_COP` (0xBB03C38DD3FB7FFD)
     */
    setAsCop(toggle: boolean): this;
    /**
     * `SET_PED_AS_ENEMY` (0x02A0C9720B854BFA)
     */
    setAsEnemy(toggle: boolean): this;
    /**
     * `SET_PED_AS_GROUP_LEADER` (0x2A7819605465FBCE)
     */
    setAsGroupLeader(groupId: PedGroup | number): this;
    /**
     * `SET_PED_AS_GROUP_MEMBER` (0x9F3480FE65DB31B5)
     */
    setAsGroupMember(groupId: PedGroup | number): this;
    /**
     * ```
     * This is an alias of SET_ENTITY_AS_NO_LONGER_NEEDED.
     * ```
     *
     * `SET_PED_AS_NO_LONGER_NEEDED` (0x2595DD4236549CE3)
     */
    setAsNoLongerNeeded(): this;
    /**
     * ```
     * Enables/disables ped's "loud" footstep sound.
     * ```
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_PED_AUDIO_FOOTSTEP_LOUD` (0x0653B735BFBDFE87)
     */
    setAudioFootstepLoud(toggle: boolean): this;
    /**
     * `SET_PED_AUDIO_GENDER` (0xA5342D390CDA41D6)
     */
    setAudioGender(p1: boolean): this;
    /**
     * `SET_PED_BLEND_FROM_PARENTS` (0x137BBD05230DB22D)
     */
    setBlendFromParents(father: Ped | number, mother: Ped | number, fathersSide: number, mothersSide: number): this;
    /**
     * Prevents ambient peds from dropping their weapons for the current frame.
     *
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * `SET_BLOCK_AMBIENT_PEDS_FROM_DROPPING_WEAPONS_THIS_FRAME` (0xC73EFFC5E043A8BA)
     */
    static setBlockAmbientPedsFromDroppingWeaponsThisFrame(): void;
    /**
     * ```
     * works with TASK::TASK_SET_BLOCKING_OF_NON_TEMPORARY_EVENTS to make a ped completely oblivious to all events going on around him
     * ```
     *
     * `SET_BLOCKING_OF_NON_TEMPORARY_EVENTS` (0x9F8AA94D6D97DBF4)
     */
    setBlockingOfNonTemporaryEvents(toggle: boolean): this;
    /**
     * `SET_PED_BLOCKS_PATHING_WHEN_DEAD` (0x576594E8D64375E2)
     */
    setBlocksPathingWhenDead(toggle: boolean): this;
    /**
     * `SET_PED_BOUNDS_ORIENTATION` (0x4F5F651ACCC9C4CF)
     */
    setBoundsOrientation(p1: number, p2: number, p3: number, p4: number, p5: number): this;
    /**
     * `SET_PED_CAN_ARM_IK` (0x6C3B4D6D13B4C841)
     */
    setCanArmIk(toggle: boolean): this;
    /**
     * ```
     * Setting ped to true allows the ped to shoot "friendlies".
     * p2 set to true when toggle is also true seams to make peds permanently unable to aim at, even if you set p2 back to false.
     * p1 = false & p2 = false for unable to aim at.
     * p1 = true & p2 = false for able to aim at.
     * ```
     *
     * `SET_CAN_ATTACK_FRIENDLY` (0xB3B1CB349FF9C75D)
     */
    setCanAttackFriendly(toggle: boolean, p2: boolean): this;
    /**
     * `SET_PED_CAN_BE_DRAGGED_OUT` (0xC1670E958EEE24E5)
     */
    setCanBeDraggedOut(toggle: boolean): this;
    /**
     * ```
     * state: https://alloc8or.re/gta5/doc/enums/eKnockOffVehicle.txt
     * ```
     *
     * `SET_PED_CAN_BE_KNOCKED_OFF_VEHICLE` (0x7A6535691B477C48)
     */
    setCanBeKnockedOffVehicle(state: number): this;
    /**
     * `SET_PED_CAN_BE_SHOT_IN_VEHICLE` (0xC7EF1BA83230BA07)
     */
    setCanBeShotInVehicle(toggle: boolean): this;
    /**
     * `SET_PED_CAN_BE_TARGETED_WHEN_INJURED` (0x638C03B0F9878F57)
     */
    setCanBeTargetedWhenInjured(toggle: boolean): this;
    /**
     * `SET_PED_CAN_BE_TARGETED_WITHOUT_LOS` (0x4328652AE5769C71)
     */
    setCanBeTargetedWithoutLos(toggle: boolean): this;
    /**
     * `SET_PED_CAN_BE_TARGETTED` (0x63F58F7C80513AAD)
     */
    setCanBeTargetted(toggle: boolean): this;
    /**
     * `SET_PED_CAN_BE_TARGETTED_BY_PLAYER` (0x66B57B72E0836A76)
     */
    setCanBeTargettedByPlayer(player: Player | number, toggle: boolean): this;
    /**
     * `SET_PED_CAN_BE_TARGETTED_BY_TEAM` (0xBF1CA77833E58F2C)
     */
    setCanBeTargettedByTeam(team: number, toggle: boolean): this;
    /**
     * ```
     * It simply makes the said ped to cower behind cover object(wall, desk, car)
     * Peds flee attributes must be set to not to flee, first. Else, most of the peds, will just flee from gunshot sounds or any other panic situations.
     * ```
     *
     * `SET_PED_CAN_COWER_IN_COVER` (0xCB7553CDCEF4A735)
     */
    setCanCowerInCover(toggle: boolean): this;
    /**
     * Does the same as [`_SET_CAN_PED_SELECT_WEAPON`](#\_0xB4771B9AAF4E68E4) except for all weapons.
     *
     * `SET_CAN_PED_EQUIP_ALL_WEAPONS` (0xEFF296097FF1E509)
     */
    setCanEquipAllWeapons(toggle: boolean): this;
    /**
     * Disables selecting the given weapon. Ped isn't forced to put the gun away. However you can't reselect the weapon if you holster then unholster. Weapon is also grayed out on the weapon wheel.
     *
     * `SET_CAN_PED_EQUIP_WEAPON` (0xB4771B9AAF4E68E4)
     */
    setCanEquipWeapon(weaponHash: number | string, toggle: boolean): this;
    /**
     * `SET_PED_CAN_EVASIVE_DIVE` (0x6B7A646C242A7059)
     */
    setCanEvasiveDive(toggle: boolean): this;
    /**
     * `SET_PED_CAN_HEAD_IK` (0xC11C18092C5530DC)
     */
    setCanHeadIk(toggle: boolean): this;
    /**
     * `SET_PED_CAN_LEG_IK` (0x73518ECE2485412B)
     */
    setCanLegIk(toggle: boolean): this;
    /**
     * It makes the ped lose (or not lose) their props (like glasses or helmets/hat) when someone punches or pushes the ped.
     * This is probably what's being used in GTA:O to keep players from knocking other player's hats/glasses off when in combat.
     * @param loseProps true = allow props to fall off, false = don't let props fall off
     * @param p2 purpose unknown, usually 0
     *
     * `SET_PED_CAN_LOSE_PROPS_ON_DAMAGE` (0xE861D0B05C7662B8)
     */
    setCanLosePropsOnDamage(loseProps: boolean, p2: number): this;
    /**
     * `SET_PED_CAN_PEEK_IN_COVER` (0xC514825C507E3736)
     */
    setCanPeekInCover(toggle: boolean): this;
    /**
     * `SET_PED_CAN_PLAY_AMBIENT_ANIMS` (0x6373D1349925A70E)
     */
    setCanPlayAmbientAnims(toggle: boolean): this;
    /**
     * `SET_PED_CAN_PLAY_AMBIENT_BASE_ANIMS` (0x0EB0585D15254740)
     */
    setCanPlayAmbientBaseAnims(toggle: boolean): this;
    /**
     * Prevents a ped from playing ambient idle animations.
     *
     * **Note:** This native must be called every frame.
     * @param bBlockIdleClips If true, prevents a ped from playing an idle animation this frame.
     * @param bRemoveIdleClipIfPlaying If true and the ped is playing an idle animation, the clip is stopped.
     *
     * `SET_PED_CAN_PLAY_AMBIENT_IDLES` (0x8FD89A6240813FD0)
     */
    setCanPlayAmbientIdles(bBlockIdleClips: boolean, bRemoveIdleClipIfPlaying: boolean): this;
    /**
     * `SET_PED_CAN_PLAY_GESTURE_ANIMS` (0xBAF20C5432058024)
     */
    setCanPlayGestureAnims(toggle: boolean): this;
    /**
     * `SET_PED_CAN_PLAY_INJURED_ANIMS` (0x33A60D8BDD6E508C)
     */
    setCanPlayInjuredAnims(p1: boolean): this;
    /**
     * ```
     * p2 usually 0
     * ```
     *
     * `SET_PED_CAN_PLAY_VISEME_ANIMS` (0xF833DDBA3B104D43)
     */
    setCanPlayVisemeAnims(toggle: boolean, p2: boolean): this;
    /**
     * `SET_PED_CAN_RAGDOLL` (0xB128377056A54E2A)
     */
    setCanRagdoll(toggle: boolean): this;
    /**
     * `SET_PED_CAN_RAGDOLL_FROM_PLAYER_IMPACT` (0xDF993EE5E90ABA25)
     */
    setCanRagdollFromPlayerImpact(toggle: boolean): this;
    /**
     * `SET_PED_CAN_SMASH_GLASS` (0x1CCE141467FF42A2)
     */
    setCanSmashGlass(p1: boolean, p2: boolean): this;
    /**
     * `SET_PED_CAN_SWITCH_WEAPON` (0xED7F7EFE9FABF340)
     */
    setCanSwitchWeapon(toggle: boolean): this;
    /**
     * ```
     * This only will teleport the ped to the group leader if the group leader teleports (sets coords).
     * Only works in singleplayer
     * ```
     *
     * `SET_PED_CAN_TELEPORT_TO_GROUP_LEADER` (0x2E2F4240B3F24647)
     */
    setCanTeleportToGroupLeader(groupHandle: number, toggle: boolean): this;
    /**
     * `SET_PED_CAN_TORSO_IK` (0xF2B7106D37947CE0)
     */
    setCanTorsoIk(toggle: boolean): this;
    /**
     * `SET_PED_CAN_TORSO_REACT_IK` (0xF5846EDB26A98A24)
     */
    setCanTorsoReactIk(p1: boolean): this;
    /**
     * `SET_PED_CAN_TORSO_VEHICLE_IK` (0x6647C5F6F5792496)
     */
    setCanTorsoVehicleIk(p1: boolean): this;
    /**
     * `SET_PED_CAN_USE_AUTO_CONVERSATION_LOOKAT` (0xEC4686EC06434678)
     */
    setCanUseAutoConversationLookat(toggle: boolean): this;
    /**
     * ```
     * Overrides the ped's collision capsule radius for the current tick.
     * Must be called every tick to be effective.
     * Setting this to 0.001 will allow warping through some objects.
     * ```
     *
     * `SET_PED_CAPSULE` (0x364DF566EC833DE2)
     */
    setCapsule(value: number): this;
    /**
     * `SET_PED_CHANCE_OF_FIRING_BLANKS` (0x8378627201D5497D)
     */
    setChanceOfFiringBlanks(xBias: number, yBias: number): this;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_PED_CLOTH_EVENTS_ENABLED` (0x29DA3CA8D8B2692D)
     */
    setClothEventsEnabled(enabled: boolean): this;
    /**
     * `SET_PED_CLOTH_PACKAGE_INDEX` (0x78C4E9961DB3EB5B)
     */
    setClothPackageIndex(p1: number): this;
    /**
     * `SET_PED_CLOTH_PRONE` (0x82A3D6D9CC2CB8E3)
     */
    static setClothProne(p0: number, p1: number): void;
    /**
     * An alternative to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80) that uses local collection indexing instead of the global one.
     *
     * The local / collection relative indexing is useful because the global index may get shifted after Title Update. While local index will remain the same which simplifies migration to the newer game version.
     *
     * Collection name and local index inside the collection can be obtained from the global index using [GET_PED_COLLECTION_NAME_FROM_DRAWABLE](#\_0xD6BBA48B) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_DRAWABLE](#\_0x94EB1FE4) natives.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param drawableId Local drawable Id inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_COLLECTION_TEXTURE_VARIATIONS](#\_0xD2C15D7).
     * @param paletteId 0 to 3.
     *
     * `SET_PED_COLLECTION_COMPONENT_VARIATION` (0x88711BBA)
     */
    setCollectionComponentVariation(componentId: number, collection: string, drawableId: number, textureId: number, paletteId: number): this;
    /**
     * An alternative to [SET_PED_PRELOAD_PROP_DATA](#\_0x2B16A3BFF1FBCE49) that uses local collection indexing instead of the global one.
     *
     * The local / collection relative indexing is useful because the global index may get shifted after Title Update. While local index will remain the same which simplifies migration to the newer game version.
     *
     * Collection name and local index inside the collection can be obtained from the global index using [GET_PED_COLLECTION_NAME_FROM_PROP](#\_0x8ED0C17) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_PROP](#\_0xFBDB885F) natives.
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param propIndex Local prop index inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_PROP_DRAWABLE_VARIATIONS](#\_0x3B6A13E1).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_COLLECTION_PROP_TEXTURE_VARIATIONS](#\_0x75CAF9CC).
     *
     * `SET_PED_COLLECTION_PRELOAD_PROP_DATA` (0x14B5BBE0)
     */
    setCollectionPreloadPropData(anchorPoint: number, collection: string, propIndex: number, textureId: number): this;
    /**
     * An alternative to [SET_PED_PRELOAD_VARIATION_DATA](#\_0x39D55A620FCB6A3A) that uses local collection indexing instead of the global one.
     *
     * The local / collection relative indexing is useful because the global index may get shifted after Title Update. While local index will remain the same which simplifies migration to the newer game version.
     *
     * Collection name and local index inside the collection can be obtained from the global index using [GET_PED_COLLECTION_NAME_FROM_DRAWABLE](#\_0xD6BBA48B) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_DRAWABLE](#\_0x94EB1FE4) natives.
     * @param componentId One of the components from [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param drawableId Local drawable Id inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_DRAWABLE_VARIATIONS](#\_0x310D0271).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_COLLECTION_TEXTURE_VARIATIONS](#\_0xD2C15D7).
     *
     * `SET_PED_COLLECTION_PRELOAD_VARIATION_DATA` (0x3EC75558)
     */
    setCollectionPreloadVariationData(componentId: number, collection: string, drawableId: number, textureId: number): this;
    /**
     * An alternative to [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F) that uses local collection indexing instead of the global one.
     *
     * The local / collection relative indexing is useful because the global index may get shifted after Title Update. While local index will remain the same which simplifies migration to the newer game version.
     *
     * Collection name and local index inside the collection can be obtained from the global index using [GET_PED_COLLECTION_NAME_FROM_PROP](#\_0x8ED0C17) and [GET_PED_COLLECTION_LOCAL_INDEX_FROM_PROP](#\_0xFBDB885F) natives.
     * @param anchorPoint One of the anchor points from [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F)
     * @param collection Name of the collection. Empty string for the base game collection. See [GET_PED_COLLECTION_NAME](#\_0xFED5D83A) in order to list all available collections.
     * @param propIndex Local prop index inside the given collection. Refer to [GET_NUMBER_OF_PED_COLLECTION_PROP_DRAWABLE_VARIATIONS](#\_0x3B6A13E1).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_COLLECTION_PROP_TEXTURE_VARIATIONS](#\_0x75CAF9CC).
     * @param attach Attached or not.
     *
     * `SET_PED_COLLECTION_PROP_INDEX` (0x75240BCB)
     */
    setCollectionPropIndex(anchorPoint: number, collection: string, propIndex: number, textureId: number, attach: boolean): this;
    /**
     * ```
     * 100 would equal attack
     * less then 50ish would mean run away
     * Only the values 0, 1 and 2 occur in the decompiled scripts. Most likely refers directly to the values also described in combatbehaviour.meta:
     * 0: CA_Poor
     * 1: CA_Average
     * 2: CA_Professional
     * Tested this and got the same results as the first explanation here. Could not find any difference between 0, 1 and 2.
     * ```
     *
     * `SET_PED_COMBAT_ABILITY` (0xC7622C0D36B2FDA8)
     */
    setCombatAbility(p1: number): this;
    /**
     * These combat attributes seem to be the same as the BehaviourFlags from combatbehaviour.meta.
     *
     * So far, these are the equivalents found:
     *
     * ```cpp
     * enum eCombatAttribute
     * {
     *   CA_INVALID = -1,
     *   // AI will only use cover if this is set
     *   CA_USE_COVER = 0,
     *   // AI will only use vehicles if this is set
     *   CA_USE_VEHICLE = 1,
     *   // AI will only driveby from a vehicle if this is set
     *   CA_DO_DRIVEBYS = 2,
     *   // Will be forced to stay in a ny vehicel if this isn't set
     *   CA_LEAVE_VEHICLES = 3,
     *   // This ped can make decisions on whether to strafe or not based on distance to destination, recent bullet events, etc.
     *   CA_CAN_USE_DYNAMIC_STRAFE_DECISIONS	= 4,
     *   // Ped will always fight upon getting threat response task
     *   CA_ALWAYS_FIGHT = 5,
     *   // If in combat and in a vehicle, the ped will flee rather than attacking
     *   CA_FLEE_WHILST_IN_VEHICLE = 6,
     *   // If in combat and chasing in a vehicle, the ped will keep a distance behind rather than ramming
     *   CA_JUST_FOLLOW_VEHICLE = 7,
     *   // Deprecated
     *   CA_PLAY_REACTION_ANIMS = 8,
     *   // Peds will scan for and react to dead peds found
     *   CA_WILL_SCAN_FOR_DEAD_PEDS = 9,
     *   // Deprecated
     *   CA_IS_A_GUARD = 10,
     *   // The ped will seek cover only
     *   CA_JUST_SEEK_COVER = 11,
     *   // Ped will only blind fire when in cover
     *   CA_BLIND_FIRE_IN_COVER = 12,
     *   // Ped may advance
     *   CA_AGGRESSIVE = 13,
     *   // Ped can investigate events such as distant gunfire, footsteps, explosions etc
     *   CA_CAN_INVESTIGATE = 14,
     *   // Ped can use a radio to call for backup (happens after a reaction)
     *   CA_CAN_USE_RADIO = 15,
     * [...]
     * @param attributeIndex The attribute index to set. See `eCombatAttribute` enum.
     * @param enabled A boolean to enable/disable the attribute (true/false).
     *
     * `SET_PED_COMBAT_ATTRIBUTES` (0x9F7794730795E019)
     */
    setCombatAttributes(attributeIndex: CombatAttribute | (number & {}), enabled: boolean): this;
    /**
     * @param combatType A value between 0-14, See [`GET_COMBAT_FLOAT`](#\_0x52DFF8A10508090A) for a list of possible parameters.
     *
     * `SET_COMBAT_FLOAT` (0xFF41B4B141ED981C)
     */
    setCombatFloat(combatType: number, p2: number): this;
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
     *
     * List of Component IDs
     *
     * ```cpp
     * // Components
     * enum ePedVarComp
     * {
     *     PV_COMP_INVALID = 0xFFFFFFFF,
     *     PV_COMP_HEAD = 0, // "HEAD"
     *     PV_COMP_BERD = 1, // "BEARD"
     *     PV_COMP_HAIR = 2, // "HAIR"
     *     PV_COMP_UPPR = 3, // "UPPER"
     *     PV_COMP_LOWR = 4, // "LOWER"
     *     PV_COMP_HAND = 5, // "HAND"
     *     PV_COMP_FEET = 6, // "FEET"
     *     PV_COMP_TEEF = 7, // "TEETH"
     *     PV_COMP_ACCS = 8, // "ACCESSORIES"
     *     PV_COMP_TASK = 9, // "TASK"
     *     PV_COMP_DECL = 10, // "DECL"
     *     PV_COMP_JBIB = 11, // "JBIB"
     *     PV_COMP_MAX = 12,
     * };
     * ```
     * @param componentId The component that you want to set.
     * @param drawableId The drawable id that is going to be set. Refer to [GET_NUMBER_OF_PED_DRAWABLE_VARIATIONS](#\_0x27561561732A7842).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_TEXTURE_VARIATIONS](#\_0x8F7156A3142A6BAD).
     * @param paletteId 0 to 3.
     *
     * `SET_PED_COMPONENT_VARIATION` (0x262B14F48D29DE80)
     */
    setComponentVariation(componentId: PedVarComp | (number & {}), drawableId: number, textureId: number, paletteId: number): this;
    /**
     * ```cpp
     * // Potential names and hash collisions included as comments
     * enum ePedConfigFlags {
     * 	CPED_CONFIG_FLAG_CreatedByFactory = 0,
     * 	CPED_CONFIG_FLAG_CanBeShotInVehicle = 1,
     * 	CPED_CONFIG_FLAG_NoCriticalHits = 2,
     * 	CPED_CONFIG_FLAG_DrownsInWater = 3,
     * 	CPED_CONFIG_FLAG_DrownsInSinkingVehicle = 4,
     * 	CPED_CONFIG_FLAG_DiesInstantlyWhenSwimming = 5,
     * 	CPED_CONFIG_FLAG_HasBulletProofVest = 6,
     * 	CPED_CONFIG_FLAG_UpperBodyDamageAnimsOnly = 7,
     * 	CPED_CONFIG_FLAG_NeverFallOffSkis = 8,
     * 	CPED_CONFIG_FLAG_NeverEverTargetThisPed = 9,
     * 	CPED_CONFIG_FLAG_ThisPedIsATargetPriority = 10,
     * 	CPED_CONFIG_FLAG_TargettableWithNoLos = 11,
     * 	CPED_CONFIG_FLAG_DoesntListenToPlayerGroupCommands = 12,
     * 	CPED_CONFIG_FLAG_NeverLeavesGroup = 13,
     * 	CPED_CONFIG_FLAG_DoesntDropWeaponsWhenDead = 14,
     * 	CPED_CONFIG_FLAG_SetDelayedWeaponAsCurrent = 15,
     * 	CPED_CONFIG_FLAG_KeepTasksAfterCleanUp = 16,
     * 	CPED_CONFIG_FLAG_BlockNonTemporaryEvents = 17,
     * 	CPED_CONFIG_FLAG_HasAScriptBrain = 18,
     * 	CPED_CONFIG_FLAG_WaitingForScriptBrainToLoad = 19,
     * 	CPED_CONFIG_FLAG_AllowMedicsToReviveMe = 20,
     * 	CPED_CONFIG_FLAG_MoneyHasBeenGivenByScript = 21,
     * 	CPED_CONFIG_FLAG_NotAllowedToCrouch = 22,
     * 	CPED_CONFIG_FLAG_DeathPickupsPersist = 23,
     * 	CPED_CONFIG_FLAG_IgnoreSeenMelee = 24,
     * 	CPED_CONFIG_FLAG_ForceDieIfInjured = 25,
     * 	CPED_CONFIG_FLAG_DontDragMeOutCar = 26,
     * 	CPED_CONFIG_FLAG_StayInCarOnJack = 27,
     * 	CPED_CONFIG_FLAG_ForceDieInCar = 28,
     * 	CPED_CONFIG_FLAG_GetOutUndriveableVehicle = 29,
     * 	CPED_CONFIG_FLAG_WillRemainOnBoatAfterMissionEnds = 30,
     * 	CPED_CONFIG_FLAG_DontStoreAsPersistent = 31,
     * 	CPED_CONFIG_FLAG_WillFlyThroughWindscreen = 32,
     * 	CPED_CONFIG_FLAG_DieWhenRagdoll = 33,
     * 	CPED_CONFIG_FLAG_HasHelmet = 34,
     * 	CPED_CONFIG_FLAG_UseHelmet = 35,
     * 	CPED_CONFIG_FLAG_DontTakeOffHelmet = 36,
     * [...]
     *
     * `SET_PED_CONFIG_FLAG` (0x1913FE4CBF41C463)
     */
    setConfigFlag(flagId: PedConfigFlags | (number & {}), value: boolean): this;
    /**
     * ```
     * teleports ped to coords along with the vehicle ped is in
     * ```
     *
     * `SET_PED_COORDS_KEEP_VEHICLE` (0x9AFEFF481A85AB2E)
     */
    setCoordsKeepVehicle(pos: Vec3Like): this;
    /**
     * `SET_PED_COORDS_NO_GANG` (0x87052FE446E07247)
     */
    setCoordsNoGang(pos: Vec3Like): this;
    /**
     * ```
     * Found in the b617d scripts:
     * PED::_9DBA107B4937F809(v_7, "trevor_heist_cover_2h");
     * SET_PED_MO*
     * ```
     *
     * `SET_PED_COVER_CLIPSET_OVERRIDE` (0x9DBA107B4937F809)
     */
    setCoverClipsetOverride(p1: string): this;
    /**
     * ```
     * p1: Only "CODE_HUMAN_STAND_COWER" found in the b617d scripts.
     * ```
     *
     * `SET_PED_COWER_HASH` (0xA549131166868ED3)
     */
    setCowerHash(p1: string): this;
    /**
     * `SET_CREATE_RANDOM_COPS` (0x102E68B2024D536D)
     */
    static setCreateRandomCops(toggle: boolean): void;
    /**
     * `SET_CREATE_RANDOM_COPS_NOT_ON_SCENARIOS` (0x8A4986851C4EF6E7)
     */
    static setCreateRandomCopsNotOnScenarios(toggle: boolean): void;
    /**
     * `SET_CREATE_RANDOM_COPS_ON_SCENARIOS` (0x444CB7D7DBE6973D)
     */
    static setCreateRandomCopsOnScenarios(toggle: boolean): void;
    /**
     * `SET_CURRENT_PED_VEHICLE_WEAPON` (0x75C55983C2C39DAA)
     */
    setCurrentVehicleWeapon(weaponHash: number | string): boolean;
    /**
     * `SET_CURRENT_PED_WEAPON` (0xADF692B254977C0C)
     */
    setCurrentWeapon(weaponHash: number | string, bForceInHand: boolean): this;
    /**
     * ```
     * Has 5 parameters since latest patches.
     * ```
     *
     * `SET_PED_CURRENT_WEAPON_VISIBLE` (0x0725A4CCFDED9A70)
     */
    setCurrentWeaponVisible(visible: boolean, deselectWeapon: boolean, p3: boolean, p4: boolean): this;
    /**
     * `SET_DECISION_MAKER` (0xB604A2942ADED0EE)
     */
    setDecisionMaker(name: number | string): this;
    /**
     * ```
     * Sets Ped Default Clothes
     * ```
     *
     * `SET_PED_DEFAULT_COMPONENT_VARIATION` (0x45EEE61580806D63)
     */
    setDefaultComponentVariation(): this;
    /**
     * `SET_PED_DEFENSIVE_AREA_ATTACHED_TO_PED` (0x4EF47FE21698A8B6)
     */
    setDefensiveAreaAttachedToPed(attachPed: Ped | number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: boolean, p10: boolean): this;
    /**
     * `SET_PED_DEFENSIVE_AREA_DIRECTION` (0x413C6C763A4AFFAD)
     */
    setDefensiveAreaDirection(p1: number, p2: number, p3: number, p4: boolean): this;
    /**
     * `SET_PED_DEFENSIVE_SPHERE_ATTACHED_TO_PED` (0xF9B8F91AAD3B953E)
     */
    setDefensiveSphereAttachedToPed(target: Ped | number, offset: Vec3Like, radius: number, p6: boolean): this;
    /**
     * `SET_PED_DEFENSIVE_SPHERE_ATTACHED_TO_VEHICLE` (0xE4723DB6E736CCFF)
     */
    setDefensiveSphereAttachedToVehicle(target: Vehicle | number, offset: Vec3Like, radius: number, p6: boolean): this;
    /**
     * **Usage:** Call this native every frame
     * @param multiplier Adjust from 0.0 (minimum, indicating no pedestrians in the street) to 1.0 (maximum, representing a normal amount of pedestrians on the street).
     *
     * `SET_PED_DENSITY_MULTIPLIER_THIS_FRAME` (0x95E3D6257B166CF2)
     */
    static setDensityMultiplierThisFrame(multiplier: number): void;
    /**
     * `SET_PED_DESIRED_HEADING` (0xAA5A7ECE2AA8FE70)
     */
    setDesiredHeading(heading: number): this;
    /**
     * `SET_PED_DIES_IN_SINKING_VEHICLE` (0xD718A22995E2B4BC)
     */
    setDiesInSinkingVehicle(toggle: boolean): this;
    /**
     * `SET_PED_DIES_INSTANTLY_IN_WATER` (0xEEB64139BA29A7CF)
     */
    setDiesInstantlyInWater(toggle: boolean): this;
    /**
     * `SET_PED_DIES_IN_VEHICLE` (0x2A30922C90C9B42C)
     */
    setDiesInVehicle(toggle: boolean): this;
    /**
     * `SET_PED_DIES_WHEN_INJURED` (0x5BA7919BED300023)
     */
    setDiesWhenInjured(toggle: boolean): this;
    /**
     * `SET_PED_DRIVE_BY_CLIPSET_OVERRIDE` (0xED34AB6C5CB36520)
     */
    setDriveByClipsetOverride(clipset: string): this;
    /**
     * ```
     * For p1 & p2 (Ped, Vehicle). I could be wrong, as the only time this native is called in scripts is once and both are 0, but I assume this native will work like SET_MOUNTED_WEAPON_TARGET in which has the same exact amount of parameters and the 1st and last 3 parameters are right and the same for both natives.
     * ```
     *
     * `SET_DRIVEBY_TASK_TARGET` (0xE5B302114D8162EE)
     */
    setDrivebyTaskTarget(targetPed: Ped | number, targetVehicle: Vehicle | number, coords: Vec3Like): this;
    /**
     * ```
     * The function specifically verifies the value is equal to, or less than 1.0f. If it is greater than 1.0f, the function does nothing at all.
     * ```
     *
     * `SET_DRIVER_ABILITY` (0xB195FFA8042FC5C3)
     */
    setDriverAbility(ability: number): this;
    /**
     * ```
     * range 0.0f - 1.0f
     * ```
     *
     * `SET_DRIVER_AGGRESSIVENESS` (0xA731F608CA104E3C)
     */
    setDriverAggressiveness(aggressiveness: number): this;
    /**
     * ```
     * Scripts use 0.2, 0.5 and 1.0. Value must be >= 0.0 && <= 1.0
     * ```
     *
     * `SET_DRIVER_RACING_MODIFIER` (0xDED5AF5A0EA4B297)
     */
    setDriverRacingModifier(modifier: number): this;
    /**
     * `SET_DRIVE_TASK_CRUISE_SPEED` (0x5C9B84BD7D31D908)
     */
    setDriveTaskCruiseSpeed(cruiseSpeed: number): this;
    /**
     * Sets the driving style for a ped currently performing a driving task.
     *
     * Each flag in the `eVehicleDrivingFlags` enum can be combined to create a driving style, with each enabling or disabling a specific driving behavior. The driving style can be set to one of the predefined driving styles, or a custom driving style can be created by combining the flags. This can be done by using the bitwise OR operator (`|`) to combine the flags or by adding the decimal values of the flags together.
     *
     * ```cpp
     * enum eVehicleDrivingFlags
     * {
     *   None = 0,
     *   StopForVehicles = 1,
     *   StopForPeds = 2,
     *   SwerveAroundAllVehicles = 4,
     *   SteerAroundStationaryVehicles = 8,
     *   SteerAroundPeds = 16,
     *   SteerAroundObjects = 32,
     *   DontSteerAroundPlayerPed = 64,
     *   StopAtTrafficLights = 128,
     *   GoOffRoadWhenAvoiding = 256,
     *   AllowGoingWrongWay = 512,
     *   Reverse = 1024,
     *   UseWanderFallbackInsteadOfStraightLine = 2048,
     *   AvoidRestrictedAreas = 4096,
     *   PreventBackgroundPathfinding = 8192,
     *   AdjustCruiseSpeedBasedOnRoadSpeed = 16384,
     *   UseShortCutLinks = 262144,
     *   ChangeLanesAroundObstructions = 524288,
     *   UseSwitchedOffNodes = 2097152,
     *   PreferNavmeshRoute = 4194304,
     *   PlaneTaxiMode = 8388608,
     *   ForceStraightLine = 16777216,
     *   UseStringPullingAtJunctions = 33554432,
     *   TryToAvoidHighways = 536870912,
     *   ForceJoinInRoadDirection = 1073741824,
     *   StopAtDestination = 2147483648,
     *   // StopForVehicles | StopForPeds | SteerAroundObjects | SteerAroundStationaryVehicles | StopAtTrafficLights | UseShortCutLinks | ChangeLanesAroundObstructions
     *   DrivingModeStopForVehicles = 786603,
     *   // StopForVehicles | StopForPeds | StopAtTrafficLights | UseShortCutLinks
     *   DrivingModeStopForVehiclesStrict = 262275,
     *   // SwerveAroundAllVehicles | SteerAroundObjects | UseShortCutLinks | ChangeLanesAroundObstructions | StopForVehicles
     *   DrivingModeAvoidVehicles = 786469,
     *   // SwerveAroundAllVehicles | SteerAroundObjects | UseShortCutLinks | ChangeLanesAroundObstructions
     * [...]
     * @param drivingStyle The driving style (see `eVehicleDrivingFlags`).
     *
     * `SET_DRIVE_TASK_DRIVING_STYLE` (0xDACE1BE37D88AF67)
     */
    setDriveTaskDrivingStyle(drivingStyle: VehicleDrivingFlags | (number & {})): this;
    /**
     * `SET_PED_DROPS_INVENTORY_WEAPON` (0x208A1888007FC0E6)
     */
    setDropsInventoryWeapon(weaponHash: number | string, offset: Vec3Like, ammoCount: number): this;
    /**
     * `SET_PED_DROPS_WEAPON` (0x6B7513D9966FBEC0)
     */
    setDropsWeapon(): this;
    /**
     * `SET_PED_DROPS_WEAPONS_WHEN_DEAD` (0x476AE72C1D19D1A8)
     */
    setDropsWeaponsWhenDead(toggle: boolean): this;
    /**
     * ```
     * This is the SET_CHAR_DUCKING from GTA IV, that makes Peds duck. This function does nothing in GTA V. It cannot set the ped as ducking in vehicles, and IS_PED_DUCKING will always return false.
     * ```
     *
     * `SET_PED_DUCKING` (0x030983CA930B692D)
     */
    setDucking(toggle: boolean): this;
    /**
     * Used with [SET_ENABLE_HANDCUFFS](#\_0xDF1AF8B5D56542FA) in decompiled scripts. From my observations, I have noticed that while being ragdolled you are not able to get up but you can still run. Your legs can also bend.
     *
     * `SET_ENABLE_BOUND_ANKLES` (0xC52E0F855C58FC2E)
     */
    setEnableBoundAnkles(toggle: boolean): this;
    /**
     * `SET_ENABLE_PED_ENVEFF_SCALE` (0xD2C5AA0C0E8D0F1E)
     */
    setEnableEnveffScale(toggle: boolean): this;
    /**
     * ```
     * ped can not pull out a weapon when true
     * ```
     *
     * `SET_ENABLE_HANDCUFFS` (0xDF1AF8B5D56542FA)
     */
    setEnableHandcuffs(toggle: boolean): this;
    /**
     * ```
     * Enables diving motion when underwater.
     * ```
     *
     * `SET_ENABLE_SCUBA` (0xF99F62004024D506)
     */
    setEnableScuba(toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_ENABLE_SCUBA_GEAR_LIGHT` (0xEE2476B9EE4A094F)
     */
    setEnableScubaGearLight(toggle: boolean): this;
    /**
     * `SET_PED_ENABLE_WEAPON_BLOCKING` (0x97A790315D3831FD)
     */
    setEnableWeaponBlocking(toggle: boolean): this;
    /**
     * ```
     * Something related to the environmental effects natives.
     * In the "agency_heist3b" script, p1 - p3 are always under 100 - usually they are {87, 81, 68}. If SET_PED_ENVEFF_SCALE is set to 0.65 (instead of the usual 1.0), they use {74, 69, 60}
     * ```
     *
     * `SET_PED_ENVEFF_COLOR_MODULATOR` (0xD69411AA0CEBF9E9)
     */
    setEnveffColorModulator(r_: number, g: number, b: number): this;
    /**
     * Sets the various freemode face features, e.g. nose length, chin shape.
     *
     * **Indexes (From 0 to 19):**
     *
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
     *
     * **Note:**
     *
     * You may need to call [`SetPedHeadBlendData`](#\_0x9414E18B9434C2FE) prior to calling this native in order for it to work.
     * @param index An integer ranging from 0 to 19
     * @param scale A float ranging from -1.0 to 1.0
     *
     * `SET_PED_FACE_FEATURE` (0x71A5C1DBA060049E)
     */
    setFaceFeature(index: number, scale: number): this;
    /**
     * Clipsets:
     * "facials@gen_female@base"
     * "facials@gen_male@base"
     * "facials@p_m_zero@base"
     *
     * Typically followed with [SET_FACIAL_IDLE_ANIM_OVERRIDE](#\_0xFFC24B988B938B38):
     * "mood_drunk\_1"
     * "mood_stressed\_1"
     * "mood_happy\_1"
     * "mood_talking\_1"
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_FACIAL_CLIPSET_OVERRIDE` (0x5687C7F05B39E401)
     */
    setFacialClipsetOverride(animDict: string): this;
    /**
     * `SET_FACIAL_IDLE_ANIM_OVERRIDE` (0xFFC24B988B938B38)
     */
    setFacialIdleAnimOverride(animName: string, animDict: string): this;
    /**
     * ```
     * FIRING_PATTERN_BURST_FIRE = 0xD6FF6D61 ( 1073727030 )
     * FIRING_PATTERN_BURST_FIRE_IN_COVER = 0x026321F1 ( 40051185 )
     * FIRING_PATTERN_BURST_FIRE_DRIVEBY = 0xD31265F2 ( -753768974 )
     * FIRING_PATTERN_FROM_GROUND = 0x2264E5D6 ( 577037782 )
     * FIRING_PATTERN_DELAY_FIRE_BY_ONE_SEC = 0x7A845691 ( 2055493265 )
     * FIRING_PATTERN_FULL_AUTO = 0xC6EE6B4C ( -957453492 )
     * FIRING_PATTERN_SINGLE_SHOT = 0x5D60E4E0 ( 1566631136 )
     * FIRING_PATTERN_BURST_FIRE_PISTOL = 0xA018DB8A ( -1608983670 )
     * FIRING_PATTERN_BURST_FIRE_SMG = 0xD10DADEE ( 1863348768 )
     * FIRING_PATTERN_BURST_FIRE_RIFLE = 0x9C74B406 ( -1670073338 )
     * FIRING_PATTERN_BURST_FIRE_MG = 0xB573C5B4 ( -1250703948 )
     * FIRING_PATTERN_BURST_FIRE_PUMPSHOTGUN = 0x00BAC39B ( 12239771 )
     * FIRING_PATTERN_BURST_FIRE_HELI = 0x914E786F ( -1857128337 )
     * FIRING_PATTERN_BURST_FIRE_MICRO = 0x42EF03FD ( 1122960381 )
     * FIRING_PATTERN_SHORT_BURSTS = 0x1A92D7DF ( 445831135 )
     * FIRING_PATTERN_SLOW_FIRE_TANK = 0xE2CA3A71 ( -490063247 )
     * if anyone is interested firing pattern info: pastebin.com/Px036isB
     * ```
     *
     * `SET_PED_FIRING_PATTERN` (0x9AC577F5A12AD8A9)
     */
    setFiringPattern(patternHash: number | string): this;
    /**
     * Enables/disables flashlight on ped's weapon.
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `SET_FLASH_LIGHT_ENABLED` (0x988DB6FE9B3AC000)
     */
    setFlashLightEnabled(toggle: boolean): this;
    /**
     * ```
     * bit 15 (0x8000) = force cower
     * ```
     *
     * `SET_PED_FLEE_ATTRIBUTES` (0x70A2D1137C8ED7C9)
     */
    setFleeAttributes(attributeFlags: number, enable: boolean): this;
    /**
     * `SET_FORCE_FOOTSTEP_UPDATE` (0x129466ED55140F8D)
     */
    setForceFootstepUpdate(toggle: boolean): this;
    /**
     * `SET_FORCE_STEP_TYPE` (0xCB968B53FC7F916D)
     */
    setForceStepType(p1: boolean, type_: number, p3: number): this;
    /**
     * ```
     * p1/gadgetHash was always 0xFBAB5776 ("GADGET_PARACHUTE").
     * p2 is always true.
     * ```
     *
     * `SET_PED_GADGET` (0xD0D7B1E680ED4A1A)
     */
    setGadget(gadgetHash: number | string, p2: boolean): this;
    /**
     * `SET_GAMEPLAY_CAM_FOLLOW_PED_THIS_UPDATE` (0x8BBACBF51DA047A8)
     */
    setGameplayCamFollowThisUpdate(): this;
    /**
     * `SET_GAMEPLAY_PED_HINT` (0x2B486269ACD548D3)
     */
    setGameplayHint(coords1: Vec3Like, p4: boolean, duration: number, blendOutDuration: number, blendInDuration: number): this;
    /**
     * `SET_PED_GENERATES_DEAD_BODY_EVENTS` (0x7FB17BA2E7DECA5B)
     */
    setGeneratesDeadBodyEvents(toggle: boolean): this;
    /**
     * ```
     * From the scripts:
     * PED::SET_PED_GESTURE_GROUP(PLAYER::PLAYER_PED_ID(),
     * "ANIM_GROUP_GESTURE_MISS_FRA0");
     * PED::SET_PED_GESTURE_GROUP(PLAYER::PLAYER_PED_ID(),
     * "ANIM_GROUP_GESTURE_MISS_DocksSetup1");
     * ```
     *
     * `SET_PED_GESTURE_GROUP` (0xDDF803377F94AAA8)
     */
    setGestureGroup(animGroupGesture: string): this;
    /**
     * `SET_PED_GET_OUT_UPSIDE_DOWN_VEHICLE` (0xBC0ED94165A48BC2)
     */
    setGetOutUpsideDownVehicle(toggle: boolean): this;
    /**
     * ```
     * enable or disable the gravity of a ped
     * Examples:
     * PED::SET_PED_GRAVITY(PLAYER::PLAYER_PED_ID(), 0x00000001);
     * PED::SET_PED_GRAVITY(Local_289[iVar0 /*20*\/], 0x00000001);
     * ```
     *
     * `SET_PED_GRAVITY` (0x9FF447B6B6AD960A)
     */
    setGravity(toggle: boolean): this;
    /**
     * `SET_PED_GROUP_MEMBER_PASSENGER_INDEX` (0x0BDDB8D9EC6BCF3C)
     */
    setGroupMemberPassengerIndex(index: number): this;
    /**
     * ```
     * Sets the range at which members will automatically leave the group.
     * ```
     *
     * `SET_GROUP_SEPARATION_RANGE` (0x4102C7858CFEE4E4)
     */
    static setGroupSeparationRange(groupHandle: number, separationRange: number): void;
    /**
     * Sets the tint index for the hair on the specified ped.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param colorID The tint index for the primary hair color.
     * @param highlightColorID The tint index for the hair highlight color.
     *
     * `SET_PED_HAIR_TINT` (0x4CFFC65454C93A49)
     */
    setHairTint(colorID: number, highlightColorID: number): this;
    /**
     * ```
     * This native turns on the AI blip on the specified ped. It also disappears automatically when the ped is too far or if the ped is dead. You don't need to control it with other natives.
     * See gtaforums.com/topic/884370-native-research-ai-blips for further information.
     * ```
     *
     * `SET_PED_HAS_AI_BLIP` (0xD30C50DF888D58B5)
     */
    setHasAiBlip(hasCone: boolean): this;
    /**
     * @param color See [`SET_BLIP_COLOUR`](#\_0x03D7FB09E75D6B7E).
     *
     * `SET_PED_HAS_AI_BLIP_WITH_COLOR` (0xB13DCB4C6FAAD238)
     */
    setHasAiBlipWithColor(hasCone: boolean, color: number): this;
    /**
     * For more info please refer to [this](https://gtaforums.com/topic/858970-all-gtao-face-ids-pedset-ped-head-blend-data-explained) topic.
     *
     * **Other information:**
     *
     * IDs start at zero and go Male Non-DLC, Female Non-DLC, Male DLC, and Female DLC.</br>
     *
     * This native function is often called prior to calling natives such as:
     *
     * *   [`SetPedHairColor`](#\_0xBB43F090)
     * *   [`SetPedHeadOverlayColor`](#\_0x78935A27)
     * *   [`SetPedHeadOverlay`](#\_0xD28DBA90)
     * *   [`SetPedFaceFeature`](#\_0x6C8D4458)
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
     * `SET_PED_HEAD_BLEND_DATA` (0x9414E18B9434C2FE)
     */
    setHeadBlendData(shapeFirstID: number, shapeSecondID: number, shapeThirdID: number, skinFirstID: number, skinSecondID: number, skinThirdID: number, shapeMix: number, skinMix: number, thirdMix: number, isParent: boolean): this;
    /**
     * Preview: https://gfycat.com/MaleRareAmazonparrot
     * @param id From 0 to 3.
     *
     * `SET_HEAD_BLEND_PALETTE_COLOR` (0xCC9682B8951C5229)
     */
    setHeadBlendPaletteColor(r_: number, g: number, b: number, id: number): this;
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
     *
     * You may need to call [`SetPedHeadBlendData`](#\_0x9414E18B9434C2FE) prior to calling this native in order for it to work.
     * @param overlayID The overlay id displayed up above.
     * @param index An integer representing the index (from 0 to `_GET_NUM_OVERLAY_VALUES(overlayID)-1`)
     * @param opacity A float ranging from 0.0 to 1.0
     *
     * `SET_PED_HEAD_OVERLAY` (0x48F44967FA05CC1E)
     */
    setHeadOverlay(overlayID: number, index: number, opacity: number): this;
    /**
     * ```
     * Used for freemode (online) characters.
     * Called after SET_PED_HEAD_OVERLAY().
     * ```
     *
     * **Note:**
     *
     * You may need to call [`SetPedHeadBlendData`](#\_0x9414E18B9434C2FE) prior to calling this native in order for it to work.
     * @param overlayID An integer representing the overlay id
     * @param colorType 1 for eyebrows, beards, makeup, and chest hair; 2 for blush and lipstick; and 0 otherwise, though not called in those cases.
     * @param colorID An integer representing the primary color id
     * @param secondColorID An integer representing the secondary color id
     *
     * `SET_PED_HEAD_OVERLAY_COLOR` (0x497BF74A7B9CB952)
     */
    setHeadOverlayColor(overlayID: number, colorType: number, colorID: number, secondColorID: number): this;
    /**
     * `SET_PED_HEARING_RANGE` (0x33A8F7F7D5F7F33C)
     */
    setHearingRange(value: number): this;
    /**
     * `SET_PED_HEATSCALE_OVERRIDE` (0xC1F6EBF9A3D55538)
     */
    setHeatscaleOverride(heatScale: number): this;
    /**
     * Sets whether a pedestrian should wear a helmet.
     * @param bEnable Boolean value that indicates whether the helmet should be worn or not.
     *
     * `SET_PED_HELMET` (0x560A43136EB58105)
     */
    setHelmet(bEnable: boolean): this;
    /**
     * `SET_PED_HELMET_FLAG` (0xC0E78D5C2CE3EB25)
     */
    setHelmetFlag(helmetFlag: number): this;
    /**
     * ```
     * NativeDB Added Parameter 3: BOOL p2
     * ```
     * @param propIndex The prop index to set the helmet to. Refer to [SET_PED_PROP_INDEX](#\_0x93376B65A266EB5F).
     *
     * `SET_PED_HELMET_PROP_INDEX` (0x26D83693ED99291C)
     */
    setHelmetPropIndex(propIndex: number): this;
    /**
     * `SET_PED_HELMET_TEXTURE_INDEX` (0xF1550C4BD22582E2)
     */
    setHelmetTextureIndex(textureIndex: number): this;
    /**
     * `SET_PED_HELMET_UNK` (0x3F7325574E41B44D)
     */
    setHelmetUnk(p1: boolean, p2: number, p3: number): this;
    /**
     * `SET_HIGH_FALL_TASK` (0x8C825BDC7741D37C)
     */
    setHighFallTask(duration: number, p2: number, p3: number): this;
    /**
     * `SET_PED_HIGHLY_PERCEPTIVE` (0x52D59AB61DDC05DD)
     */
    setHighlyPerceptive(toggle: boolean): this;
    /**
     * `SET_PED_ID_RANGE` (0xF107E836A70DCE05)
     */
    setIdRange(value: number): this;
    /**
     * Sets the IK target for a given IK part belonging to the ped.
     *
     * **Please note:** The IK target will only be valid for one update, so it needs to be set for as long as it is needed (to avoid IK targets not being cleared and getting stuck enabled).
     *
     * ```cpp
     * enum eIkPart {
     *   IK_PART_INVALID = 0,
     *   // head
     *   IK_PART_HEAD = 1,
     *   // spine
     *   IK_PART_SPINE = 2,
     *   // Left Arm
     *   IK_PART_ARM_LEFT = 3,
     *   // Right Arm
     *   IK_PART_ARM_RIGHT = 4,
     *   // Left Leg
     *   IK_PART_LEG_LEFT = 5,
     *   // Right Leg
     *   IK_PART_LEG_RIGHT = 6
     * };
     *
     * ```
     *
     * ```cpp
     * enum eIkTargetFlags {
     *   ITF_DEFAULT = 0,
     *   // arm target relative to the handbone
     *   ITF_ARM_TARGET_WRT_HANDBON = 1,
     *   // arm target relative to the pointhelper
     *   ITF_ARM_TARGET_WRT_POINTHELPER = 2,
     *   // arm target relative to the ikhelper
     *   ITF_ARM_TARGET_WRT_IKHELPE = 4,
     *   // use animation tags directly
     *   ITF_IK_TAG_MODE_NORMAL = 8,
     *   // use animation tags in ALLOW mode
     *   ITF_IK_TAG_MODE_ALLOW = 16,
     *   // use animation tags in BLOCK mode
     *   ITF_IK_TAG_MODE_BLOCK = 32,
     *   // solve for orientation in addition to position
     *   ITF_ARM_USE_ORIENTATION = 64
     * [...]
     * @param ikIndex See `eIkPart` for indexes.
     * @param entityLookAt Set to 0 for no entity, offsets will be world coordinates instead.
     * @param boneLookAt Set to -1 for no target bone.
     * @param offset -axis offset calculated from the position of `entityLookAt`.
     * @param ikTargetFlags See `eIkTargetFlags` for flags.
     * @param blendInDuration Animation blending in (in ms). `-1` by default.
     * @param blendOutDuration Animation blending out (in ms). `-1` by default.
     *
     * `SET_IK_TARGET` (0xC32779C16FCEECD9)
     */
    setIkTarget(ikIndex: IkPart | (number & {}), entityLookAt: Entity | number, boneLookAt: number, offset: Vec3Like, ikTargetFlags: IkTargetFlags | (number & {}), blendInDuration: number, blendOutDuration: number): this;
    /**
     * `SET_PED_INCREASED_AVOIDANCE_RADIUS` (0x570389D1C3DE3C6B)
     */
    setIncreasedAvoidanceRadius(): this;
    /**
     * `SET_PED_INFINITE_AMMO` (0x3EDCB0505123623B)
     */
    setInfiniteAmmo(toggle: boolean, weaponHash: number | string): this;
    /**
     * `SET_PED_INFINITE_AMMO_CLIP` (0x183DADC6AA953186)
     */
    setInfiniteAmmoClip(toggle: boolean): this;
    /**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669). -2 for the first available seat.
     *
     * `SET_PED_INTO_VEHICLE` (0xF75B0D629E1C063D)
     */
    setIntoVehicle(vehicle: Vehicle | number, seatIndex: SeatPosition | (number & {})): this;
    /**
     * ```
     * PED::SET_PED_IN_VEHICLE_CONTEXT(l_128, MISC::GET_HASH_KEY("MINI_PROSTITUTE_LOW_PASSENGER"));
     * PED::SET_PED_IN_VEHICLE_CONTEXT(l_128, MISC::GET_HASH_KEY("MINI_PROSTITUTE_LOW_RESTRICTED_PASSENGER"));
     * PED::SET_PED_IN_VEHICLE_CONTEXT(l_3212, MISC::GET_HASH_KEY("MISS_FAMILY1_JIMMY_SIT"));
     * PED::SET_PED_IN_VEHICLE_CONTEXT(l_3212, MISC::GET_HASH_KEY("MISS_FAMILY1_JIMMY_SIT_REAR"));
     * PED::SET_PED_IN_VEHICLE_CONTEXT(l_95, MISC::GET_HASH_KEY("MISS_FAMILY2_JIMMY_BICYCLE"));
     * PED::SET_PED_IN_VEHICLE_CONTEXT(num3, MISC::GET_HASH_KEY("MISSFBI2_MICHAEL_DRIVEBY"));
     * PED::SET_PED_IN_VEHICLE_CONTEXT(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("MISS_ARMENIAN3_FRANKLIN_TENSE"));
     * PED::SET_PED_IN_VEHICLE_CONTEXT(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("MISSFBI5_TREVOR_DRIVING"));
     * ```
     *
     * `SET_PED_IN_VEHICLE_CONTEXT` (0x530071295899A8C6)
     */
    setInVehicleContext(context: number | string): this;
    /**
     * Sets the ped so they sound drunk
     *
     * `SET_PED_IS_DRUNK` (0x95D2D383D5396B8A)
     */
    setIsDrunk(toggle: boolean): this;
    /**
     * `SET_PED_KEEP_TASK` (0x971D38760FBC02EF)
     */
    setKeepTask(toggle: boolean): this;
    /**
     * ```
     * "IK" stands for "Inverse kinematics." I assume this has something to do with how the ped uses his legs to balance. In the scripts, the second parameter is always an int with a value of 2, 0, or sometimes 1
     * ```
     *
     * `SET_PED_LEG_IK_MODE` (0xC396F5B86FF9FEBD)
     */
    setLegIkMode(mode: number): this;
    /**
     * `SET_PED_LOD_MULTIPLIER` (0xDC2C5C242AAC342B)
     */
    setLodMultiplier(multiplier: number): this;
    /**
     * `SET_PED_MAX_MOVE_BLEND_RATIO` (0x433083750C5E064A)
     */
    setMaxMoveBlendRatio(value: number): this;
    /**
     * `SET_PED_MAX_TIME_IN_WATER` (0x43C851690662113D)
     */
    setMaxTimeInWater(value: number): this;
    /**
     * Set the maximum time a ped can stay underwater. Maximum seems to be 50 seconds.
     * @param value Time in seconds. Maximum is 50.0, any value above will be changed to 50.0.
     *
     * `SET_PED_MAX_TIME_UNDERWATER` (0x6BA428C528D9E522)
     */
    setMaxTimeUnderwater(value: number): this;
    /**
     * Overwrites the minimum time the ped will stay on the ground for after being stunned. Setting this while the ped is stunned will not alter the duration of the current stun but will still effect future stuns.
     *
     * Passing -1 into the second parameter `minTimeInMs` will reset the modifier, making it use the weapons original `DamageTime` as the stun duration (see `update/update.rpf/common/data/ai/weapons.meta`)
     *
     * **NOTE**: Unlike what the native name implies, this works on any weapon that has its `DamageType` in the `weapons.meta` set to `ELECTRIC`.
     * @param minTimeInMs The minimum time the stun should last in milliseconds.
     *
     * `SET_PED_MIN_GROUND_TIME_FOR_STUNGUN` (0xFA0675AB151073FA)
     */
    setMinGroundTimeForStungun(minTimeInMs: number): this;
    /**
     * `SET_PED_MIN_MOVE_BLEND_RATIO` (0x01A898D26E2333DD)
     */
    setMinMoveBlendRatio(value: number): this;
    /**
     * `SET_PED_MOTION_BLUR` (0x0A986918B102B448)
     */
    setMotionBlur(toggle: boolean): this;
    /**
     * ```
     * Note: Look in decompiled scripts and the times that p1 and p2 aren't 0. They are filled with vars. If you look through out that script what other natives those vars are used in, you can tell p1 is a ped and p2 is a vehicle. Which most likely means if you want the mounted weapon to target a ped set targetVehicle to 0 or vice-versa.
     * ```
     *
     * ```
     * NativeDB Added Parameter 7: Any p6
     * NativeDB Added Parameter 8: Any p7
     * ```
     *
     * `SET_MOUNTED_WEAPON_TARGET` (0xCCD892192C6D2BB9)
     */
    setMountedWeaponTarget(targetPed: Ped | number, targetVehicle: Vehicle | number, coords: Vec3Like): this;
    /**
     * `SET_PED_MOVE_ANIMS_BLEND_OUT` (0x9E8C908F41584ECD)
     */
    setMoveAnimsBlendOut(): this;
    /**
     * ```
     * List of movement clipsets:
     * Thanks to elsewhat for list.
     *  "ANIM_GROUP_MOVE_BALLISTIC"
     *  "ANIM_GROUP_MOVE_LEMAR_ALLEY"
     *  "clipset@move@trash_fast_turn"
     *  "FEMALE_FAST_RUNNER"
     *  "missfbi4prepp1_garbageman"
     *  "move_characters@franklin@fire"
     *  "move_characters@Jimmy@slow@"
     *  "move_characters@michael@fire"
     *  "move_f@flee@a"
     *  "move_f@scared"
     *  "move_f@sexy@a"
     *  "move_heist_lester"
     *  "move_injured_generic"
     *  "move_lester_CaneUp"
     *  "move_m@bag"
     *  "MOVE_M@BAIL_BOND_NOT_TAZERED"
     *  "MOVE_M@BAIL_BOND_TAZERED"
     *  "move_m@brave"
     *  "move_m@casual@d"
     *  "move_m@drunk@moderatedrunk"
     *  "MOVE_M@DRUNK@MODERATEDRUNK"
     *  "MOVE_M@DRUNK@MODERATEDRUNK_HEAD_UP"
     *  "MOVE_M@DRUNK@SLIGHTLYDRUNK"
     *  "MOVE_M@DRUNK@VERYDRUNK"
     *  "move_m@fire"
     *  "move_m@gangster@var_e"
     *  "move_m@gangster@var_f"
     *  "move_m@gangster@var_i"
     *  "move_m@JOG@"
     *  "MOVE_M@PRISON_GAURD"
     *  "MOVE_P_M_ONE"
     *  "MOVE_P_M_ONE_BRIEFCASE"
     *  "move_p_m_zero_janitor"
     *  "move_p_m_zero_slow"
     *  "move_ped_bucket"
     *  "move_ped_crouched"
     *  "move_ped_mop"
     * [...]
     * @param transitionSpeed time in seconds it takes to transition from one movement clipset to another.
     *
     * `SET_PED_MOVEMENT_CLIPSET` (0xAF8A94EDE7712BEF)
     */
    setMovementClipset(clipSet: string, transitionSpeed: number): this;
    /**
     * ```
     * name: "MP_FEMALE_ACTION" found multiple times in the b617d scripts.
     * ```
     *
     * `SET_MOVEMENT_MODE_OVERRIDE` (0x781DE8FA214E87D2)
     */
    setMovementModeOverride(name: string): this;
    /**
     * ```
     * Min: 0.00
     * Max: 10.00
     * Can be used in combo with fast run cheat.
     * When value is set to 10.00:
     * Sprinting without fast run cheat: 66 m/s
     * Sprinting with fast run cheat: 77 m/s
     * Needs to be looped!
     * Note: According to IDA for the Xbox360 xex, when they check bgt they seem to have the min to 0.0f, but the max set to 1.15f not 10.0f.
     * ```
     *
     * `SET_PED_MOVE_RATE_OVERRIDE` (0x085BF80FA50A39D1)
     */
    setMoveRateOverride(value: number): this;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * *untested but char *name could also be a hash for a localized string
     * ```
     *
     * `SET_PED_NAME_DEBUG` (0x98EFA132A4117BE1)
     */
    setNameDebug(name: string): this;
    /**
     * `SET_PED_NEVER_LEAVES_GROUP` (0x3DBFC55D5C9BB447)
     */
    setNeverLeavesGroup(toggle: boolean): this;
    /**
     * ```
     * The distance between these points, is the diagonal of a box (remember it's 3D).
     * ```
     *
     * `SET_PED_NON_CREATION_AREA` (0xEE01041D559983EA)
     */
    static setNonCreationArea(coords1: Vec3Like, coords2: Vec3Like): void;
    /**
     * `SET_PED_PANIC_EXIT_SCENARIO` (0xFE07FF6495D52E2A)
     */
    setPanicExitScenario(coords: Vec3Like): number;
    /**
     * `SET_PARACHUTE_TASK_TARGET` (0xC313379AF0FCEDA7)
     */
    setParachuteTaskTarget(coords: Vec3Like): this;
    /**
     * `SET_PARACHUTE_TASK_THRUST` (0x0729BAC1B8C64317)
     */
    setParachuteTaskThrust(thrust: number): this;
    /**
     * `SET_PED_PARACHUTE_TINT_INDEX` (0x333FC8DB079B7186)
     */
    setParachuteTintIndex(tintIndex: number): this;
    /**
     * `SET_PED_PATH_AVOID_FIRE` (0x4455517B28441E60)
     */
    setPathAvoidFire(avoidFire: boolean): this;
    /**
     * `SET_PED_PATH_CAN_DROP_FROM_HEIGHT` (0xE361C5C71C431A4F)
     */
    setPathCanDropFromHeight(Toggle: boolean): this;
    /**
     * `SET_PED_PATH_CAN_USE_CLIMBOVERS` (0x8E06A6FE76C9EFF4)
     */
    setPathCanUseClimbovers(Toggle: boolean): this;
    /**
     * `SET_PED_PATH_CAN_USE_LADDERS` (0x77A5B103C87F476E)
     */
    setPathCanUseLadders(Toggle: boolean): this;
    /**
     * ```
     * Default modifier is 1.0, minimum is 0.0 and maximum is 10.0.
     * ```
     *
     * `SET_PED_PATH_CLIMB_COST_MODIFIER` (0x88E32DB8C1A4AA4B)
     */
    setPathClimbCostModifier(modifier: number): this;
    /**
     * `SET_PED_PATH_MAY_ENTER_WATER` (0xF35425A4204367EC)
     */
    setPathMayEnterWater(mayEnterWater: boolean): this;
    /**
     * `SET_PED_PATH_PREFER_TO_AVOID_WATER` (0x38FE1EC73743793C)
     */
    setPathPreferToAvoidWater(avoidWater: boolean): this;
    /**
     * Sets the palette index of a ped's phone.
     *
     * | Value | Color      |
     * | :---: | :-----:    |
     * |  `0`  | Light Blue |
     * |  `1`  | Green      |
     * |  `2`  | Red        |
     * |  `3`  | Orange     |
     * |  `4`  | Grey       |
     * |  `5`  | Purple     |
     * |  `6`  | Pink       |
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param index The index of the color palette to apply to the ped's phone.
     *
     * `SET_PED_PHONE_PALETTE_IDX` (0x83A169EABCDB10A2)
     */
    setPhonePaletteIdx(index: number): this;
    /**
     * ```
     * i could be time. Only example in the decompiled scripts uses it as -1.
     * ```
     *
     * `SET_PED_PINNED_DOWN` (0xAAD6D1ACF08F4612)
     */
    setPinnedDown(pinned: boolean, i: number): number;
    /**
     * Sets a player ped to use his ANGRY speech contexts
     *
     * `SET_PLAYER_ANGRY` (0xEA241BB04110F091)
     */
    setPlayerAngry(isAngry: boolean): this;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * ```
     * Points to the same function as for example GET_RANDOM_VEHICLE_MODEL_IN_MEMORY and it does absolutely nothing.
     * ```
     *
     * `SET_PED_PLAYS_HEAD_ON_HORN_ANIM_WHEN_DIES_IN_VEHICLE` (0x94D94BF1A75AED3D)
     */
    setPlaysHeadOnHornAnimWhenDiesInVehicle(toggle: boolean): this;
    /**
     * ```
     * Min and max are usually 100.0 and 200.0
     * ```
     *
     * `SET_POP_CONTROL_SPHERE_THIS_FRAME` (0xD8C3BE3EE94CAF2D)
     */
    static setPopControlSphereThisFrame(coords: Vec3Like, min: number, max: number): void;
    /**
     * `SET_PED_PREFERRED_COVER_SET` (0x8421EB4DA7E391B9)
     */
    setPreferredCoverSet(itemSet: number): this;
    /**
     * @param componentId The component that you want to set. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     * @param drawableId The drawable id that is going to be set. Refer to [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#\_0x5FAF9754E789FB47).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS](#\_0xA6E7F1CEB523E171).
     *
     * `SET_PED_PRELOAD_PROP_DATA` (0x2B16A3BFF1FBCE49)
     */
    setPreloadPropData(componentId: number, drawableId: number, textureId: number): boolean;
    /**
     * ```
     * from extreme3.c4
     * PED::_39D55A620FCB6A3A(PLAYER::PLAYER_PED_ID(), 8, PED::GET_PED_DRAWABLE_VARIATION(PLAYER::PLAYER_PED_ID(), 8), PED::GET_PED_TEXTURE_VARIATION(PLAYER::PLAYER_PED_ID(), 8));
     * p1 is probably componentId
     * ```
     *
     * `SET_PED_PRELOAD_VARIATION_DATA` (0x39D55A620FCB6A3A)
     */
    setPreloadVariationData(slot: number, drawableId: number, textureId: number): number;
    /**
     * ```
     * This is only called once in the scripts.
     * sub_1CD9(&l_49, 0, getElem(3, &l_34, 4), "MICHAEL", 0, 1);
     *                     sub_1CA8("WORLD_HUMAN_SMOKING", 2);
     *                     PED::SET_PED_PRIMARY_LOOKAT(getElem(3, &l_34, 4), PLAYER::PLAYER_PED_ID());
     * ```
     *
     * `SET_PED_PRIMARY_LOOKAT` (0xCD17B554996A8D9E)
     */
    setPrimaryLookat(lookAt: Ped | number): this;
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
     *
     * List of Prop IDs
     *
     * ```cpp
     * enum eAnchorPoints
     * {
     *     ANCHOR_HEAD = 0, // "p_head"
     *     ANCHOR_EYES = 1, // "p_eyes"
     *     ANCHOR_EARS = 2, // "p_ears"
     *     ANCHOR_MOUTH = 3, // "p_mouth"
     *     ANCHOR_LEFT_HAND = 4, // "p_lhand"
     *     ANCHOR_RIGHT_HAND = 5, // "p_rhand"
     *     ANCHOR_LEFT_WRIST = 6, // "p_lwrist"
     *     ANCHOR_RIGHT_WRIST = 7, // "p_rwrist"
     *     ANCHOR_HIP = 8, // "p_lhip"
     *     ANCHOR_LEFT_FOOT = 9, // "p_lfoot"
     *     ANCHOR_RIGHT_FOOT = 10, // "p_rfoot"
     *     ANCHOR_PH_L_HAND = 11, // "ph_lhand"
     *     ANCHOR_PH_R_HAND = 12, // "ph_rhand"
     *     NUM_ANCHORS = 13,
     * };
     * ```
     * @param componentId The component that you want to set. Refer to [SET_PED_COMPONENT_VARIATION](#\_0x262B14F48D29DE80).
     * @param drawableId The drawable id that is going to be set. Refer to [GET_NUMBER_OF_PED_PROP_DRAWABLE_VARIATIONS](#\_0x5FAF9754E789FB47).
     * @param textureId The texture id of the drawable. Refer to [GET_NUMBER_OF_PED_PROP_TEXTURE_VARIATIONS](#\_0xA6E7F1CEB523E171).
     * @param attach Attached or not.
     *
     * `SET_PED_PROP_INDEX` (0x93376B65A266EB5F)
     */
    setPropIndex(componentId: AnchorPoints | (number & {}), drawableId: number, textureId: number, attach: boolean): this;
    /**
     * @param pvgHash PedVoiceGroup hash, defaults to 0
     *
     * `SET_PED_RACE_AND_VOICE_GROUP` (0x1B7ABE26CBCBF8C7)
     */
    setRaceAndVoiceGroup(pedRace: number, pvgHash: number): this;
    /**
     * ```
     * Works for both player and peds, but some flags don't seem to work for the player (1, for example)
     * 1 - Blocks ragdolling when shot.
     * 2 - Blocks ragdolling when hit by a vehicle. The ped still might play a falling animation.
     * 4 - Blocks ragdolling when set on fire.
     * -----------------------------------------------------------------------
     * There seem to be 26 flags
     * ```
     *
     * `SET_RAGDOLL_BLOCKING_FLAGS` (0x26695EC767728D84)
     */
    setRagdollBlockingFlags(flags: number): this;
    /**
     * `SET_PED_RAGDOLL_FORCE_FALL` (0x01F6594B923B9251)
     */
    setRagdollForceFall(): this;
    /**
     * Causes Ped to ragdoll on collision with any object (e.g Running into trashcan). If applied to player you will sometimes trip on the sidewalk.
     * Needs to be recalled after each ragdoll from a Collision.
     *
     * `SET_PED_RAGDOLL_ON_COLLISION` (0xF0A4F1BBF4FA7497)
     */
    setRagdollOnCollision(toggle: boolean): this;
    /**
     * ```
     * p1 is always 0 in R* scripts; and a quick disassembly seems to indicate that p1 is unused.
     * ```
     *
     * `SET_PED_RANDOM_COMPONENT_VARIATION` (0xC8A9481A01E63C28)
     */
    setRandomComponentVariation(p1: number): this;
    /**
     * `SET_PED_RANDOM_PROPS` (0xC44AA05345C992C6)
     */
    setRandomProps(): this;
    /**
     * ```
     * Sets the relationship between two groups. This should be called twice (once for each group).
     * Relationship types:
     * 0 = Companion
     * 1 = Respect
     * 2 = Like
     * 3 = Neutral
     * 4 = Dislike
     * 5 = Hate
     * 255 = Pedestrians
     * Example:
     * PED::SET_RELATIONSHIP_BETWEEN_GROUPS(2, l_1017, 0xA49E591C);
     * PED::SET_RELATIONSHIP_BETWEEN_GROUPS(2, 0xA49E591C, l_1017);
     * ```
     *
     * `SET_RELATIONSHIP_BETWEEN_GROUPS` (0xBF25EB89375A37AD)
     */
    static setRelationshipBetweenGroups(relationship: number, group1: number | string, group2: number | string): void;
    /**
     * `SET_RELATIONSHIP_GROUP_DONT_AFFECT_WANTED_LEVEL` (0x5615E0C5EB2BC6E2)
     */
    static setRelationshipGroupDontAffectWantedLevel(group: number | string, p1: boolean): void;
    /**
     * `SET_PED_RESERVE_PARACHUTE_TINT_INDEX` (0xE88DA0751C22A2AD)
     */
    setReserveParachuteTintIndex(p1: number): this;
    /**
     * PED::SET_PED_RESET_FLAG(PLAYER::PLAYER_PED_ID(), 240, 1);
     * Known values:
     *
     * `SET_PED_RESET_FLAG` (0xC1E8A365BF3B29F2)
     */
    setResetFlag(flagId: number, doReset: boolean): this;
    /**
     * Set the number of scenario peds on the entire map
     * @param interiorMult Multiplier for ped scenarios inside interiors.
     * @param exteriorMult Multiplier for ped scenarios outside interiors.
     *
     * `SET_SCENARIO_PED_DENSITY_MULTIPLIER_THIS_FRAME` (0x7A556143A1C03898)
     */
    static setScenarioDensityMultiplierThisFrame(interiorMult: number, exteriorMult: number): void;
    /**
     * `SET_SCENARIO_PEDS_SPAWN_IN_SPHERE_AREA` (0x28157D43CF600981)
     */
    static setScenarioPedsSpawnInSphereArea(coords: Vec3Like, range: number, p4: number): void;
    /**
     * ```
     * Sets a value indicating whether scenario peds should be returned by the next call to a command that returns peds. Eg. GET_CLOSEST_PED.
     * ```
     *
     * `SET_SCENARIO_PEDS_TO_BE_RETURNED_BY_NEXT_COMMAND` (0x14F19A8782C8071E)
     */
    static setScenarioPedsToBeReturnedByNextCommand(value: boolean): void;
    /**
     * `SET_SCRIPTED_ANIM_SEAT_OFFSET` (0x5917BBA32D06C230)
     */
    setScriptedAnimSeatOffset(p1: number): this;
    /**
     * `SET_SCRIPTED_CONVERSION_COORD_THIS_FRAME` (0x5086C7843552CF85)
     */
    static setScriptedConversionCoordThisFrame(coords: Vec3Like): void;
    /**
     * This native sets a scuba mask for freemode models and an oxygen bottle for player_\* models. It works on freemode and player_\* models.
     *
     * `SET_PED_SCUBA_GEAR_VARIATION` (0x36C6984C3ED0C911)
     */
    setScubaGearVariation(): this;
    /**
     * `SET_PED_SEEING_RANGE` (0xF29CF591C4BF6CEE)
     */
    setSeeingRange(value: number): this;
    /**
     * ```
     * Returns handle of the projectile.
     * ```
     *
     * `SET_PED_SHOOT_ORDNANCE_WEAPON` (0xB4C8D77C80C0421E)
     */
    setShootOrdnanceWeapon(p1: number): Prop | undefined;
    /**
     * ```
     * shootRate 0-1000
     * ```
     *
     * `SET_PED_SHOOT_RATE` (0x614DA022990752DC)
     */
    setShootRate(shootRate: number): this;
    /**
     * Fires a weapon at a coordinate using a ped.
     *
     * `SET_PED_SHOOTS_AT_COORD` (0x96A05E4FB321B1BA)
     */
    setShootsAtCoord(coords: Vec3Like, toggle: boolean): this;
    /**
     * When this ped receives its next script task, they will exit from their scenario using the normal scenario exit.
     * Exiting the scenario may take several frames while the ped is playing the exit animation.
     * If the ped is not currently using a scenario at the time of the command or 0,0,0 is specified as the reaction position,
     * then the ped will by default attempt to direct their exit forwards.
     * @param coords Coordinate.
     *
     * `SET_PED_SHOULD_PLAY_DIRECTED_SCENARIO_EXIT` (0xEC6935EBE0847B90)
     */
    setShouldPlayDirectedScenarioExit(coords: Vec3Like): boolean;
    /**
     * `SET_PED_SHOULD_PLAY_FLEE_SCENARIO_EXIT` (0xEEED8FAFEC331A70)
     */
    setShouldPlayFleeScenarioExit(p1: number, p2: number, p3: number): number;
    /**
     * `SET_PED_SHOULD_PLAY_IMMEDIATE_SCENARIO_EXIT` (0xF1C03A5352243A30)
     */
    setShouldPlayImmediateScenarioExit(): this;
    /**
     * `SET_PED_SHOULD_PLAY_NORMAL_SCENARIO_EXIT` (0xA3A9299C4F2ADB98)
     */
    setShouldPlayNormalScenarioExit(): this;
    /**
     * `SET_PED_SPHERE_DEFENSIVE_AREA` (0x9D3151A373974804)
     */
    setSphereDefensiveArea(coords: Vec3Like, radius: number, p5: boolean, p6: boolean): this;
    /**
     * `SET_PED_STAY_IN_VEHICLE_WHEN_JACKED` (0xEDF4079F9D54C9A1)
     */
    setStayInVehicleWhenJacked(toggle: boolean): this;
    /**
     * ```
     * p1 is usually 0 in the scripts. action is either 0 or a pointer to "DEFAULT_ACTION".
     * ```
     *
     * `SET_PED_STEALTH_MOVEMENT` (0x88CBB5CEB96B7BD2)
     */
    setStealthMovement(p1: boolean, action: string): this;
    /**
     * `SET_PED_STEERS_AROUND_OBJECTS` (0x1509C089ADC208BF)
     */
    setSteersAroundObjects(toggle: boolean): this;
    /**
     * `SET_PED_STEERS_AROUND_PEDS` (0x46F2193B3AD1D891)
     */
    setSteersAroundPeds(toggle: boolean): this;
    /**
     * `SET_PED_STEERS_AROUND_VEHICLES` (0xEB6FB9D48DDE23EC)
     */
    setSteersAroundVehicles(toggle: boolean): this;
    /**
     * `SET_PED_STRAFE_CLIPSET` (0x29A28F3F8CF6D854)
     */
    setStrafeClipset(clipSet: string): this;
    /**
     * Ped no longer takes critical damage modifiers if set to FALSE.
     *
     * Example: Headshotting a player no longer one shots them. Instead they will take the same damage as a torso shot.
     *
     * `SET_PED_SUFFERS_CRITICAL_HITS` (0xEBD76F2359F190AC)
     */
    setSuffersCriticalHits(toggle: boolean): this;
    /**
     * `SET_SYNCHRONIZED_SCENE_HOLD_LAST_FRAME` (0x394B9CD12435C981)
     */
    static setSynchronizedSceneHoldLastFrame(sceneID: number, toggle: boolean): void;
    /**
     * `SET_SYNCHRONIZED_SCENE_LOOPED` (0xD9A897A4C6C2974F)
     */
    static setSynchronizedSceneLooped(sceneID: number, toggle: boolean): void;
    /**
     * `SET_SYNCHRONIZED_SCENE_ORIGIN` (0x6ACF6B7225801CD7)
     */
    static setSynchronizedSceneOrigin(sceneID: number, coords: Vec3Like, roll: number, pitch: number, yaw: number, p7: boolean): void;
    /**
     * `SET_SYNCHRONIZED_SCENE_PHASE` (0x734292F4F0ABF6D0)
     */
    static setSynchronizedScenePhase(sceneID: number, phase: number): void;
    /**
     * `SET_SYNCHRONIZED_SCENE_RATE` (0xB6C49F8A5E295A5D)
     */
    static setSynchronizedSceneRate(sceneID: number, rate: number): void;
    /**
     * ```
     * Only 1 and 2 appear in the scripts. combatbehaviour.meta seems to only have TLR_SearchForTarget for all peds, but we don't know if that's 1 or 2.
     * ```
     *
     * `SET_PED_TARGET_LOSS_RESPONSE` (0x0703B9079823DA4A)
     */
    setTargetLossResponse(responseType: number): this;
    /**
     * @param signalName The property name.
     * @param value The property value to set.
     *
     * `SET_TASK_MOVE_NETWORK_SIGNAL_BOOL` (0xB0A6CFD2C69C1088)
     */
    setTaskMoveNetworkSignalBool(signalName: string, value: boolean): this;
    /**
     * ```
     * p0 - PLAYER::PLAYER_PED_ID();
     * p1 - "Phase", "Wobble", "x_axis","y_axis","introphase","speed".
     * p2 - From what i can see it goes up to 1f (maybe).
     * -LcGamingHD
     * Example: TASK::_D5BB4025AE449A4E(PLAYER::PLAYER_PED_ID(), "Phase", 0.5);
     * ```
     * @param signalName The property name.
     * @param value The property value to set.
     *
     * `SET_TASK_MOVE_NETWORK_SIGNAL_FLOAT` (0xD5BB4025AE449A4E)
     */
    setTaskMoveNetworkSignalFloat(signalName: string, value: number): this;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_TASK_MOVE_NETWORK_SIGNAL_FLOAT_2` (0x373EF409B82697A3)
     */
    setTaskMoveNetworkSignalFloat2(signalName: string, value: number): this;
    /**
     * ```
     * * Flag 1: Aggressive ramming of suspect
     * * Flag 2: Ram attempts
     * * Flag 8: Medium-aggressive boxing tactic with a bit of PIT
     * * Flag 16: Ramming, seems to be slightly less aggressive than 1-2.
     * * Flag 32: Stay back from suspect, no tactical contact. Convoy-like.
     * ```
     *
     * `SET_TASK_VEHICLE_CHASE_BEHAVIOR_FLAG` (0xCC665AAC360D31E7)
     */
    setTaskVehicleChaseBehaviorFlag(flag: number, set: boolean): this;
    /**
     * `SET_TASK_VEHICLE_CHASE_IDEAL_PURSUIT_DISTANCE` (0x639B642FACBE4EDD)
     */
    setTaskVehicleChaseIdealPursuitDistance(distance: number): this;
    /**
     * `SET_PED_TO_INFORM_RESPECTED_FRIENDS` (0x112942C6E708F70B)
     */
    setToInformRespectedFriends(radius: number, maxFriends: number): this;
    /**
     * `SET_PED_TO_LOAD_COVER` (0x332B562EEDA62399)
     */
    setToLoadCover(toggle: boolean): this;
    /**
     * p4/p5: Unusued in TU27
     *
     * ### Ragdoll Types
     *
     * **0**: CTaskNMRelax
     * **1**: CTaskNMScriptControl: Hardcoded not to work in networked environments.
     * **Else**: CTaskNMBalance
     * @param time1 Time(ms) Ped is in ragdoll mode; only applies to ragdoll types 0 and not 1.
     *
     * `SET_PED_TO_RAGDOLL` (0xAE99FB955581844A)
     */
    setToRagdoll(time1: number, time2: number, ragdollType: number, p4: boolean, p5: boolean, p6: boolean): boolean;
    /**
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
     * `SET_PED_TO_RAGDOLL_WITH_FALL` (0xD76632D99E4966C8)
     */
    setToRagdollWithFall(time: number, p2: number, ragdollType: number, coords: Vec3Like, p7: number, p8: number, p9: number, p10: number, p11: number, p12: number, p13: number): boolean;
    /**
     * ```
     * p2 is usually -1 in the scripts. action is either 0 or "DEFAULT_ACTION".
     * ```
     *
     * `SET_PED_USING_ACTION_MODE` (0xD75ACCF5E0FB5367)
     */
    setUsingActionMode(p1: boolean, p2: number, action: string): this;
    /**
     * ```
     * NativeDB Added Parameter 5: Any p4
     * ```
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `SET_PED_VEHICLE_FORCED_SEAT_USAGE` (0x952F06BEECD775CC)
     */
    setVehicleForcedSeatUsage(vehicle: Vehicle | number, seatIndex: SeatPosition | (number & {}), flags: number): this;
    /**
     * ```
     * Commands the driver of an armed vehicle (p0) to shoot its weapon at a target (p1). p3, p4 and p5 are the coordinates of the target. Example:
     * WEAPON::SET_CURRENT_PED_VEHICLE_WEAPON(pilot,GAMEPLAY::GET_HASH_KEY("VEHICLE_WEAPON_PLANE_ROCKET"));VEHICLE::SET_VEHICLE_SHOOT_AT_TARGET(pilot, target, targPos.x, targPos.y, targPos.z);
     * ```
     *
     * `SET_VEHICLE_SHOOT_AT_TARGET` (0x74CD9A9327A282EA)
     */
    setVehicleShootAtTarget(entity: Entity | number, target: Vec3Like): this;
    /**
     * `SET_PED_VISUAL_FIELD_MAX_ANGLE` (0x70793BDCA1E854D4)
     */
    setVisualFieldMaxAngle(value: number): this;
    /**
     * ```
     * This native refers to the field of vision the ped has above them, starting at 0 degrees. 90f would let the ped see enemies directly above of them.
     * ```
     *
     * `SET_PED_VISUAL_FIELD_MAX_ELEVATION_ANGLE` (0x78D0B67629D75856)
     */
    setVisualFieldMaxElevationAngle(angle: number): this;
    /**
     * `SET_PED_VISUAL_FIELD_MIN_ANGLE` (0x2DB492222FB21E26)
     */
    setVisualFieldMinAngle(value: number): this;
    /**
     * ```
     * This native refers to the field of vision the ped has below them, starting at 0 degrees. The angle value should be negative.
     * ```
     *
     * `SET_PED_VISUAL_FIELD_MIN_ELEVATION_ANGLE` (0x7A276EB2C224D70F)
     */
    setVisualFieldMinElevationAngle(angle: number): this;
    /**
     * `SET_PED_VISUAL_FIELD_PERIPHERAL_RANGE` (0x9C74B0BC831B753A)
     */
    setVisualFieldPeripheralRange(range: number): this;
    /**
     * Calls the same internal function [`_SET_PED_VOICE_GROUP`](#\_0x7CDC8C3B89F661B3) calls, but passes `voiceGroupHash` (defined as a parameter in the referenced native) as `0`.
     *
     * `SET_PED_VOICE_FULL` (0x40CF0D12D142A9E8)
     */
    setVoiceFull(): this;
    /**
     * ```
     * From the scripts:
     * AUDIO::_SET_PED_VOICE_GROUP(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("PAIGE_PVG"));
     * AUDIO::_SET_PED_VOICE_GROUP(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("TALINA_PVG"));
     * AUDIO::_SET_PED_VOICE_GROUP(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("FEMALE_LOST_BLACK_PVG"));
     * AUDIO::_SET_PED_VOICE_GROUP(PLAYER::PLAYER_PED_ID(), MISC::GET_HASH_KEY("FEMALE_LOST_WHITE_PVG"));
     * ```
     *
     * `SET_PED_VOICE_GROUP` (0x7CDC8C3B89F661B3)
     */
    setVoiceGroup(voiceGroupHash: number | string): this;
    /**
     * ```
     * Dat151RelType == 29
     * ```
     *
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `SET_PED_VOICE_GROUP_RACE` (0x0BABC1345ABBFB16)
     */
    setVoiceGroupRace(voiceGroupHash: number | string): this;
    /**
     * `SET_PED_WEAPON_LIVERY_COLOR` (0x9FE5633880ECD8ED)
     */
    setWeaponLiveryColor(weaponHash: number | string, camoComponentHash: number | string, colorIndex: number): this;
    /**
     * `SET_PED_WEAPON_MOVEMENT_CLIPSET` (0x2622E35B77D3ACA2)
     */
    setWeaponMovementClipset(clipSet: string): this;
    /**
     * ```
     * tintIndex can be the following:
     * 0 : Default/Black
     * 1 : Green
     * 2 : Gold
     * 3 : Pink
     * 4 : Army
     * 5 : LSPD
     * 6 : Orange
     * 7 : Platinum
     *
     * tintIndex for MK2 weapons :
     * 0 : Classic Black
     * 1 : Classic Gray
     * 2 : Classic Two-Tone
     * 3 : Classic White
     * 4 : Classic Beige
     * 5 : Classic Green
     * 6 : Classic Blue
     * 7 : Classic Earth
     * 8 : Classic Brown & Black
     * 9 : Red Contrast
     * 10 : Blue Contrast
     * 11 : Yellow Contrast
     * 12 : Orange Contrast
     * 13 : Bold Pink
     * 14 : Bold Purple & Yellow
     * 15 : Bold Orange
     * 16 : Bold Green & Purple
     * 17 : Bold Red Features
     * 18 : Bold Green Features
     * 19 : Bold Cyan Features
     * 20 : Bold Yellow Features
     * 21 : Bold Red & White
     * 22 : Bold Blue & White
     * 23 : Metallic Gold
     * 24 : Metallic Platinum
     * 25 : Metallic Gray & Lilac
     * 26 : Metallic Purple & Lime
     * 27 : Metallic Red
     * [...]
     * @param weaponHash The target weapon hash
     * @param tintIndex Tint for weapon hash
     *
     * `SET_PED_WEAPON_TINT_INDEX` (0x50969B9B89ED5738)
     */
    setWeaponTintIndex(weaponHash: number | string, tintIndex: number): this;
    /**
     * ```
     * combined with PED::SET_PED_WETNESS_HEIGHT(), this native makes the ped drenched in water up to the height specified in the other function
     * ```
     *
     * `SET_PED_WETNESS_ENABLED_THIS_FRAME` (0xB5485E4907B53019)
     */
    setWetnessEnabledThisFrame(): this;
    /**
     * ```
     * It adds the wetness level to the player clothing/outfit. As if player just got out from water surface.
     * ```
     *
     * `SET_PED_WETNESS_HEIGHT` (0x44CB6447D2571AA0)
     */
    setWetnessHeight(height: number): this;
    /**
     * ```
     * Returns the Entity (Ped, Vehicle, or ?Object?) that killed the 'ped'
     * Is best to check if the Ped is dead before asking for its killer.
     * ```
     *
     * `GET_PED_SOURCE_OF_DEATH` (0x93C8B64DEB84728C)
     */
    get sourceOfDeath(): Entity | undefined;
    /**
     * `SPAWNPOINTS_CANCEL_SEARCH` (0xFEE4A5459472A9F8)
     */
    static spawnpointsCancelSearch(): void;
    /**
     * `SPAWNPOINTS_GET_NUM_SEARCH_RESULTS` (0xA635C11B8C44AFC2)
     */
    static spawnpointsGetNumSearchResults(): number;
    /**
     * `SPAWNPOINTS_GET_SEARCH_RESULT` (0x280C7E3AC7F56E90)
     */
    static spawnpointsGetSearchResult(randomInt: number): [x: number, y: number, z: number];
    /**
     * `SPAWNPOINTS_GET_SEARCH_RESULT_FLAGS` (0xB782F8238512BAD5)
     */
    static spawnpointsGetSearchResultFlags(p0: number, p1: number): number;
    /**
     * `SPAWNPOINTS_IS_SEARCH_ACTIVE` (0x3C67506996001F5E)
     */
    static spawnpointsIsSearchActive(): boolean;
    /**
     * `SPAWNPOINTS_IS_SEARCH_COMPLETE` (0xA586FBEB32A53DBB)
     */
    static spawnpointsIsSearchComplete(): boolean;
    /**
     * `SPAWNPOINTS_IS_SEARCH_FAILED` (0xF445DE8DA80A1792)
     */
    static spawnpointsIsSearchFailed(): boolean;
    /**
     * `SPAWNPOINTS_START_SEARCH` (0x2DF9038C90AD5264)
     */
    static spawnpointsStartSearch(p0: number, p1: number, p2: number, p3: number, p4: number, interiorFlags: number, scale: number, duration: number): void;
    /**
     * `SPAWNPOINTS_START_SEARCH_IN_ANGLED_AREA` (0xB2AFF10216DEFA2F)
     */
    static spawnpointsStartSearchInAngledArea(coords: Vec3Like, p3: number, p4: number, p5: number, p6: number, interiorFlags: number, scale: number, duration: number): void;
    /**
     * Kicks the ped from the current vehicle and keeps the rendering-focus on this ped (also disables its collision). If doing this for your player ped, you'll still be able to drive the vehicle.\
     * Only to be used in very specific situations where the ped needs to be inside the car still but not attached.
     *
     * `SPECIAL_FUNCTION_DO_NOT_USE` (0xF9ACF4A08098EA25)
     */
    specialFunctionDoNotUse(noCollisionUntilClear: boolean): this;
    /**
     * ```cpp
     * enum ePlayerSwitchType
     * {
     * 	SWITCH_TYPE_AUTO = 0,
     * 	SWITCH_TYPE_LONG = 1,
     * 	SWITCH_TYPE_MEDIUM = 2,
     * 	SWITCH_TYPE_SHORT = 3
     * };
     * ```
     *
     * ```cpp
     * enum eSwitchFlags {
     * 	SKIP_INTRO = 1,
     * 	SKIP_OUTRO = 2,
     * 	PAUSE_BEFORE_PAN = 4,
     * 	PAUSE_BEFORE_OUTRO = 8,
     * 	SKIP_PAN = 16,
     * 	UNKNOWN_DEST = 32,
     * 	DESCENT_ONLY = 64,
     * 	START_FROM_CAMPOS = 128,
     * 	PAUSE_BEFORE_ASCENT = 256,
     * 	PAUSE_BEFORE_DESCENT = 512,
     * 	ALLOW_SNIPER_AIM_INTRO = 1024,
     * 	ALLOW_SNIPER_AIM_OUTRO = 2048,
     * 	SKIP_TOP_DESCENT = 4096,
     * 	SUPPRESS_OUTRO_FX = 8192,
     * 	SUPPRESS_INTRO_FX = 16384,
     * 	DELAY_ASCENT_FX = 32768
     * }
     * ```
     * @param flags Refer to `eSwitchFlags`
     * @param switchType Refer to `ePlayerSwitchType`
     *
     * `START_PLAYER_SWITCH` (0xFAA23F2CBA159D67)
     */
    startPlayerSwitch(to: Ped | number, flags: SwitchFlags | (number & {}), switchType: PlayerSwitchType | (number & {})): this;
    /**
     * ```
     * Returns whether the entity is in stealth mode
     * ```
     *
     * `GET_PED_STEALTH_MOVEMENT` (0x7C2AC9CA66575FBF)
     */
    get stealthMovement(): boolean;
    /**
     * ```
     * Looks like p1 may be a flag, still need to do some research, though.
     * ```
     *
     * `STOP_ANIM_PLAYBACK` (0xEE08C992D238C5D1)
     */
    stopAnimPlayback(p1: number, p2: boolean): this;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     * @param animExitSpeed Greater than `0.0`, higher is faster. Setting to `0.0` or using an integer, will cause animation lockout - requiring the animation to be played again or the player be killed.
     *
     * `STOP_ANIM_TASK` (0x97FF36A1D40EA00A)
     */
    stopAnimTask(animDictionary: string, animationName: string, animExitSpeed: number): this;
    /**
     * `STOP_ANY_PED_MODEL_BEING_SUPPRESSED` (0xB47BD05FA66B40CF)
     */
    static stopAnyModelBeingSuppressed(): void;
    /**
     * Stops currently playing ambient speech.
     *
     * `STOP_CURRENT_PLAYING_AMBIENT_SPEECH` (0xB8BEC0CA6F0EDB0F)
     */
    stopCurrentPlayingAmbientSpeech(): this;
    /**
     * Stops currently playing speech (Pain, ambient, scripted, breathing).
     *
     * `STOP_CURRENT_PLAYING_SPEECH` (0x7A73D05A607734C7)
     */
    stopCurrentPlayingSpeech(): this;
    /**
     * Stops a ped's ringtone from playing
     *
     * `STOP_PED_RINGTONE` (0x6C5AE23EFA885092)
     */
    stopRingtone(): this;
    /**
     * This doesn't stop a piece of dialogue that has been triggered.
     *
     * This stops the ability to force ambient dialogue if set to true - however setting it to false, then triggering a context, then setting it to true again will allow this.
     *
     * Nb. This does not sync over the network, it will only affect peds locally. Use [STOP_PED_SPEAKING_SYNCED](#\_0xAB6781A5F3101470) if you need to affect peds on other machines too.
     *
     * `STOP_PED_SPEAKING` (0x9D64D7405520E3D3)
     */
    stopSpeaking(shouldDisable: boolean): this;
    /**
     * This doesn't stop a piece of dialogue that has been triggered.
     *
     * This stops the ability to force ambient dialogue if set to true - however setting it to false, then triggering a context, then setting it to true again will allow this.
     *
     * The ped will also be prevented from speaking on remote machines. Use [STOP_PED_SPEAKING](#\_0x9D64D7405520E3D3) if you just want to affect the local machine.
     *
     * `STOP_PED_SPEAKING_SYNCED` (0xAB6781A5F3101470)
     */
    stopSpeakingSynced(shouldDisable: boolean): this;
    /**
     * `STOP_PED_WEAPON_FIRING_WHEN_DROPPED` (0xC158D28142A34608)
     */
    stopWeaponFiringWhenDropped(): this;
    /**
     * A getter for [SET_PED_SWEAT](#\_0x27B0405F59637D1F).
     *
     * `GET_PED_SWEAT` (0x44B91E94)
     */
    get sweat(): number;
    /**
     * ```
     * Sweat is set to 100.0 or 0.0 in the decompiled scripts.
     * ```
     *
     * `SET_PED_SWEAT` (0x27B0405F59637D1F)
     */
    set sweat(sweat: number);
    /**
     * You can check if the player is in a Switch state with [`IS_PLAYER_SWITCH_IN_PROGRESS`](#\_0xD9D2CFFF49FAB35F).
     *
     * ***Note:** Doesn't act normally when used on Mount Chiliad.*
     * @param flags Flags control various functionalities: 0 for normal behavior, 1 for no transition, and 255 for Switch IN.
     * @param switchType Specifies the type of switch (0 - 3): 0 for 1 step towards ped, 1 for 3 steps out from ped, 2 for 1 step out from ped, and 3 for 1 step towards ped.
     *
     * `SWITCH_TO_MULTI_FIRSTPART` (0xAAB3200ED59016BC)
     */
    switchToMultiFirstpart(flags: number, switchType: number): this;
    /**
     * After using [`SWITCH_TO_MULTI_FIRSTPART`](#\_0xAAB3200ED59016BC) , use this native to smoothly return the camera to the player's character.
     *
     * `SWITCH_TO_MULTI_SECONDPART` (0xD8295AF639FD9CB8)
     */
    switchToMultiSecondpart(): this;
    /**
     * @param scene Scene ID returned by [`CREATE_SYNCHRONIZED_SCENE`](#\_0x8C18E0F9080ADD73)
     *
     * `TAKE_OWNERSHIP_OF_SYNCHRONIZED_SCENE` (0xCD9CC7E200A52A6F)
     */
    static takeOwnershipOfSynchronizedScene(scene: number): void;
    /**
     * ```
     * Makes the specified ped achieve the specified heading.
     * pedHandle: The handle of the ped to assign the task to.
     * heading: The desired heading.
     * timeout: The time, in milliseconds, to allow the task to complete. If the task times out, it is cancelled, and the ped will stay at the heading it managed to reach in the time.
     * ```
     *
     * `TASK_ACHIEVE_HEADING` (0x93B93A37987F1F3D)
     */
    taskAchieveHeading(heading: number, timeout: number): this;
    /**
     * `TASK_AGITATED_ACTION` (0x19D1B791CB3670FE)
     */
    taskAgitatedAction(ped2: Ped | number): this;
    /**
     * `TASK_AIM_GUN_AT_COORD` (0x6671F3EEC681BDA1)
     */
    taskAimGunAtCoord(coords: Vec3Like, time: number, bInstantBlendToAim: boolean, bPlayAimIntro: boolean): this;
    /**
     * ```
     * duration: the amount of time in milliseconds to do the task.  -1 will keep the task going until either another task is applied, or CLEAR_ALL_TASKS() is called with the ped
     * ```
     *
     * `TASK_AIM_GUN_AT_ENTITY` (0x9B53BB6E8943AF53)
     */
    taskAimGunAtEntity(entity: Entity | number, duration: number, bInstantBlendToAim: boolean): this;
    /**
     * `TASK_AIM_GUN_SCRIPTED` (0x7A192BE16D373D00)
     */
    taskAimGunScripted(scriptTask: number | string, bDisableBlockingClip: boolean, bInstantBlendToAim: boolean): this;
    /**
     * `TASK_AIM_GUN_SCRIPTED_WITH_TARGET` (0x8605AF0DE8B3A5AC)
     */
    taskAimGunScriptedWithTarget(targetPed: Ped | number, coords: Vec3Like, iGunTaskType: number | string, bDisableBlockingClip: boolean, bForceAim: boolean): this;
    /**
     * ```
     * Example from "me_amanda1.ysc.c4":
     * TASK::TASK_ARREST_PED(l_19F /* This is a Ped *\/ , PLAYER::PLAYER_PED_ID());
     * Example from "armenian1.ysc.c4":
     * if (!PED::IS_PED_INJURED(l_B18[0/*1*\/])) {
     *     TASK::TASK_ARREST_PED(l_B18[0/*1*\/], PLAYER::PLAYER_PED_ID());
     * }
     * I would love to have time to experiment to see if a player Ped can arrest another Ped. Might make for a good cop mod.
     * Looks like only the player can be arrested this way. Peds react and try to arrest you if you task them, but the player charater doesn't do anything if tasked to arrest another ped.
     * ```
     *
     * `TASK_ARREST_PED` (0xF3B9A78A178572B1)
     */
    taskArrest(target: Ped | number): this;
    /**
     * All parameters except ped and boat are optional, with `pedTarget`, `vehicleTarget`, `x`, `y`, `z` being dependent on `missionType` (ie. Attack/Flee mission types require a target ped/vehicle, whereas GoTo mission types require either `x`, `y`, `z` or a target ped/vehicle).
     *
     * If you don't want to use a parameter; pass `0.0f` for `x`, `y` and `z`, `0` for `pedTarget`, `vehicleTarget` and other int parameters, and `-1.0f` for the remaining float parameters.
     *
     * ```cpp
     * enum eBoatMissionFlags
     * {
     *   None = 0,
     *   StopAtEnd = 1,
     *   StopAtShore = 2,
     *   AvoidShore = 4,
     *   PreferForward = 8,
     *   NeverStop = 16,
     *   NeverNavMesh = 32,
     *   NeverRoute = 64,
     *   ForceBeached = 128,
     *   UseWanderRoute = 256,
     *   UseFleeRoute = 512,
     *   NeverPause = 1024,
     *   // StopAtEnd | StopAtShore | AvoidShore
     *   DefaultSettings = 7,
     *   // StopAtEnd | StopAtShore | AvoidShore | PreferForward | NeverNavMesh | NeverRoute
     *   OpenOceanSettings = 111,
     *   // StopAtEnd | StopAtShore | AvoidShore | PreferForward | NeverNavMesh | NeverPause
     *   BoatTaxiSettings = 1071,
     * }
     * ```
     * @param boat The boats' entity handle.
     * @param vehicleTarget The target vehicle (default is 0).
     * @param pedTarget The target ped (default is 0).
     * @param coords The coordinate of the target (default is 0.0f).
     * @param missionType The mission type (default is 0) (see [TaskVehicleMission](#\_0x659427E0EF36BCDE)).
     * @param speed The speed in m/s (default is -1.0f).
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     * @param radius The radius of when the task will be completed (default is -1.0f).
     * @param missionFlags The mission flags (default is 0) (see `eBoatMissionFlags`).
     *
     * `TASK_BOAT_MISSION` (0x15C86013127CE63F)
     */
    taskBoatMission(boat: Vehicle | number, vehicleTarget: Vehicle | number, pedTarget: Ped | number, coords: Vec3Like, missionType: number, speed: number, drivingStyle: number, radius: number, missionFlags: BoatMissionFlags | (number & {})): this;
    /**
     * ```
     * p2 tend to be 16, 17 or 1
     * p3 to p7 tend to be 0.0
     * ```
     *
     * `TASK_CHAT_TO_PED` (0x8C338E0263E4FD19)
     */
    taskChatToPed(target: Ped | number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number): this;
    /**
     * ```
     * Not clear what it actually does, but here's how script uses it -
     * if (OBJECT::HAS_PICKUP_BEEN_COLLECTED(...)
     * {
     *  if(ENTITY::DOES_ENTITY_EXIST(PLAYER::PLAYER_PED_ID()))
     *     {
     *      TASK::TASK_CLEAR_LOOK_AT(PLAYER::PLAYER_PED_ID());
     *   }
     *  ...
     * }
     * Another one where it doesn't "look" at current player -
     * TASK::TASK_PLAY_ANIM(l_3ED, "missheist_agency2aig_2", "look_at_phone_a", 1000.0, -2.0, -1, 48, v_2, 0, 0, 0);
     * PED::_2208438012482A1A(l_3ED, 0, 0);
     * TASK::TASK_CLEAR_LOOK_AT(l_3ED);
     * ```
     *
     * `TASK_CLEAR_LOOK_AT` (0x0F804F1DB19B9689)
     */
    taskClearLookAt(): this;
    /**
     * ```
     * Climbs or vaults the nearest thing.
     * ```
     *
     * `TASK_CLIMB` (0x89D9FCC2435112F1)
     */
    taskClimb(unused: boolean): this;
    /**
     * `TASK_CLIMB_LADDER` (0xB6C987F9285A3814)
     */
    taskClimbLadder(p1: number): this;
    /**
     * ```
     * Makes the specified ped attack the target ped.
     * p2 should be 0
     * p3 should be 16
     * ```
     *
     * `TASK_COMBAT_PED` (0xF166E48407BAC484)
     */
    taskCombat(targetPed: Ped | number, p2: number, p3: number): this;
    /**
     * ```
     * Despite its name, it only attacks ONE hated target. The one closest hated target.
     * p2 seems to be always 0
     * ```
     *
     * `TASK_COMBAT_HATED_TARGETS_AROUND_PED` (0x7BF835BB9E2698C8)
     */
    taskCombatHatedTargetsAround(radius: number, p2: number): this;
    /**
     * ```
     * Despite its name, it only attacks ONE hated target. The one closest to the specified position.
     * ```
     *
     * `TASK_COMBAT_HATED_TARGETS_IN_AREA` (0x4CF5F55DAC3280A0)
     */
    taskCombatHatedTargetsInArea(coords: Vec3Like, radius: number, p5: number): this;
    /**
     * The ped will act like NPC's involved in a gunfight. The ped will squat down with their heads held in place and look around.
     * @param duration Duration of the animation in ms. Set to -1 if you do not want a duration.
     *
     * `TASK_COWER` (0x3EB1FE9E8E908E15)
     */
    taskCower(duration: number): this;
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
     * `TASK_DRIVE_BY` (0x2F8AF0E82773A171)
     */
    taskDriveBy(targetPed: Ped | number, targetVehicle: Vehicle | number, target: Vec3Like, distanceToShoot: number, pedAccuracy: number, p8: boolean, firingPattern: number | string): this;
    /**
     * ```
     * speed 1.0 = walk, 2.0 = run
     * p5 1 = normal, 3 = teleport to vehicle, 8 = normal/carjack ped from seat, 16 = teleport directly into vehicle
     * p6 is always 0
     * ```
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `TASK_ENTER_VEHICLE` (0xC20E50AA46D09CA8)
     */
    taskEnterVehicle(vehicle: Vehicle | number, timeout: number, seatIndex: SeatPosition | (number & {}), speed: number, flag: number, p6: number): this;
    /**
     * Sometimes a path may not be able to be found. This could happen because there simply isn't any way to get there, or maybe a bunch of dynamic objects have blocked the way,
     * or maybe the destination is too far away. In this case the ped will simply stand still.
     * To identify when this has happened, you can use GET_NAVMESH_ROUTE_RESULT. This will help you find situations where peds cannot get to their target.
     *
     * ```cpp
     * enum eNavScriptFlags {
     *     // Default flag
     *     ENAV_DEFAULT = 0,
     *     // Will ensure the ped continues to move whilst waiting for the path
     *     // to be found, and will not slow down at the end of their route.
     *     ENAV_NO_STOPPING = 1,
     *     // Performs a slide-to-coord at the end of the task. This requires that the
     *     // accompanying NAVDATA structure has the 'SlideToCoordHeading' member set correctly.
     *     ENAV_ADV_SLIDE_TO_COORD_AND_ACHIEVE_HEADING_AT_END = 2,
     *     // If the navmesh is not loaded in under the target position, then this will
     *     // cause the ped to get as close as is possible on whatever navmesh is loaded.
     *     // The navmesh must still be loaded at the path start.
     *     ENAV_GO_FAR_AS_POSSIBLE_IF_TARGET_NAVMESH_NOT_LOADED = 4,
     *     // Will allow navigation underwater - by default this is not allowed.
     *     ENAV_ALLOW_SWIMMING_UNDERWATER = 8,
     *     // Will only allow navigation on pavements. If the path starts or ends off
     *     // the pavement, the command will fail. Likewise if no pavement-only route
     *     // can be found even although the start and end are on pavement.
     *     ENAV_KEEP_TO_PAVEMENTS = 16,
     *     // Prevents the path from entering water at all.
     *     ENAV_NEVER_ENTER_WATER = 32,
     *     // Disables object-avoidance for this path. The ped may still make minor
     *     // steering adjustments to avoid objects, but will not pathfind around them.
     *     ENAV_DONT_AVOID_OBJECTS = 64,
     *     // Specifies that the navmesh route will only be able to traverse up slopes
     *     // which are under the angle specified, in the MaxSlopeNavigable member of the accompanying NAVDATA structure.
     *     ENAV_ADVANCED_USE_MAX_SLOPE_NAVIGABLE = 128,
     *     // Unused.
     *     ENAV_STOP_EXACTLY = 512,
     *     // The entity will look ahead in its path for a longer distance to make the
     *     // walk/run start go more in the right direction.
     *     ENAV_ACCURATE_WALKRUN_START = 1024,
     *     // Disables ped-avoidance for this path while we move.
     *     ENAV_DONT_AVOID_PEDS = 2048,
     *     // If target pos is inside the boundingbox of an object it will otherwise be pushed out.
     * [...]
     * @param coords X Position Coordinate. / Y Position Coordinate. / Z Position Coordinate
     * @param moveBlendRatio Ratio for ped movement (0 to 3.0 in the following order: still, walk, run and sprint)
     * @param time INT value in milliseconds.
     * @param radius distance from the final coordinates that the pedestrian should be to consider itself at the target.
     * @param flags Navigation Flags for the ped (see `eNavScriptFlags`).
     * @param finalHeading Peds heading when finished.
     *
     * `TASK_FOLLOW_NAV_MESH_TO_COORD` (0x15D3A79D4E44B913)
     */
    taskFollowNavMeshToCoord(coords: Vec3Like, moveBlendRatio: number, time: number, radius: number, flags: NavScriptFlags | (number & {}), finalHeading: number): this;
    /**
     * `TASK_FOLLOW_NAV_MESH_TO_COORD_ADVANCED` (0x17F58B88D085DBAC)
     */
    taskFollowNavMeshToCoordAdvanced(coords: Vec3Like, speed: number, timeout: number, unkFloat: number, unkInt: number, unk: Vec3Like, unk_40000f: number): this;
    /**
     * Makes the ped go on a point route.
     *
     * ```cpp
     * enum eFollowPointRouteMode {
     * 	TICKET_SINGLE = 0,
     * 	TICKET_RETURN = 1,
     * 	TICKET_SEASON = 2,
     * 	TICKET_LOOP = 3
     * }
     * ```
     *
     * This native is often times used with [`TASK_FLUSH_ROUTE`](#\_0x841142A1376E9006) and [`TASK_EXTEND_ROUTE`](#\_0x1E7889778264843A)
     * @param speed The speed to move at in m/s.
     * @param routeMode The route mode to use, refer to `eFollowPointRouteMode`
     *
     * `TASK_FOLLOW_POINT_ROUTE` (0x595583281858626E)
     */
    taskFollowPointRoute(speed: number, routeMode: FollowPointRouteMode | (number & {})): this;
    /**
     * ```
     * p6 always -1
     * p7 always 10.0
     * p8 always 1
     * ```
     *
     * `TASK_FOLLOW_TO_OFFSET_OF_ENTITY` (0x304AE42E357B8C7E)
     */
    taskFollowToOffsetOfEntity(entity: Entity | number, offset: Vec3Like, movementSpeed: number, timeout: number, stoppingRange: number, persistFollowing: boolean): this;
    /**
     * See [`FORCE_PED_MOTION_STATE`](#\_0xF28965D04F570DCA)
     *
     * `TASK_FORCE_MOTION_STATE` (0x4F056E1AFFEF17AB)
     */
    taskForceMotionState(state: number | string, p2: boolean): this;
    /**
     * `TASK_GET_OFF_BOAT` (0x9C00E77AF14B2DFF)
     */
    taskGetOffBoat(boat: Vehicle | number): this;
    /**
     * @param coords The coordinate.
     * @param speed The ped movement speed.
     * @param timeout \-1 , other values appear to break the ped movement.
     * @param targetHeading The heading you want the ped to be on x,y,z coord.
     * @param distanceToSlide The distance from x,y,z where the ped will start sliding.
     *
     * `TASK_GO_STRAIGHT_TO_COORD` (0xD76B57B44F1E6F8B)
     */
    taskGoStraightToCoord(coords: Vec3Like, speed: number, timeout: number, targetHeading: number, distanceToSlide: number): this;
    /**
     * ```
     * The ped will walk or run towards goToLocation, aiming towards goToLocation or focusLocation (depending on the aimingFlag) and shooting if shootAtEnemies = true to any enemy in his path.
     * If the ped is closer than noRoadsDistance, the ped will ignore pathing/navmesh and go towards goToLocation directly. This could cause the ped to get stuck behind tall walls if the goToLocation is on the other side. To avoid this, use 0.0f and the ped will always use pathing/navmesh to reach his destination.
     * If the speed is set to 0.0f, the ped will just stand there while aiming, if set to 1.0f he will walk while aiming, 2.0f will run while aiming.
     * The ped will stop aiming when he is closer than distanceToStopAt to goToLocation.
     * I still can't figure out what unkTrue is used for. I don't notice any difference if I set it to false but in the decompiled scripts is always true.
     * I think that unkFlag, like the driving styles, could be a flag that "work as a list of 32 bits converted to a decimal integer. Each bit acts as a flag, and enables or disables a function". What leads me to this conclusion is the fact that in the decompiled scripts, unkFlag takes values like: 0, 1, 5 (101 in binary) and 4097 (4096 + 1 or 1000000000001 in binary). For now, I don't know what behavior enable or disable this possible flag so I leave it at 0.
     * Note: After some testing, using unkFlag = 16 (0x10) enables the use of sidewalks while moving towards goToLocation.
     * The aimingFlag takes 2 values: 0 to aim at the focusLocation, 1 to aim at where the ped is heading (goToLocation).
     * Example:
     * enum AimFlag
     * {
     *    AimAtFocusLocation,
     *    AimAtGoToLocation
     * };
     * Vector3 goToLocation1 = { 996.2867f, 0, -2143.044f, 0, 28.4763f, 0 }; // remember the padding.
     * Vector3 goToLocation2 = { 990.2867f, 0, -2140.044f, 0, 28.4763f, 0 }; // remember the padding.
     * Vector3 focusLocation = { 994.3478f, 0, -2136.118f, 0, 29.2463f, 0 }; // the coord z should be a little higher, around +1.0f to avoid aiming at the ground
     * // 1st example
     * TASK::TASK_GO_TO_COORD_AND_AIM_AT_HATED_ENTITIES_NEAR_COORD(pedHandle, goToLocation1.x, goToLocation1.y, goToLocation1.z, focusLocation.x, focusLocation.y, focusLocation.z, 2.0f /*run*\/, true /*shoot*\/, 3.0f /*stop at*\/, 0.0f /*noRoadsDistance*\/, true /*always true*\/, 0 /*possible flag*\/, AimFlag::AimAtGoToLocation, -957453492 /*FullAuto pattern*\/);
     * // 2nd example
     * TASK::TASK_GO_TO_COORD_AND_AIM_AT_HATED_ENTITIES_NEAR_COORD(pedHandle, goToLocation2.x, goToLocation2.y, goToLocation2.z, focusLocation.x, focusLocation.y, focusLocation.z, 1.0f /*walk*\/, false /*don't shoot*\/, 3.0f /*stop at*\/, 0.0f /*noRoadsDistance*\/, true /*always true*\/, 0 /*possible flag*\/, AimFlag::AimAtFocusLocation, -957453492 /*FullAuto pattern*\/);
     * 1st example: The ped (pedhandle) will run towards goToLocation1. While running and aiming towards goToLocation1, the ped will shoot on sight to any enemy in his path, using "FullAuto" firing pattern. The ped will stop once he is closer than distanceToStopAt to goToLocation1.
     * 2nd example: The ped will walk towards goToLocation2. This time, while walking towards goToLocation2 and aiming at focusLocation, the ped will point his weapon on sight to any enemy in his path without shooting. The ped will stop once he is closer than distanceToStopAt to goToLocation2.
     * ```
     *
     * `TASK_GO_TO_COORD_AND_AIM_AT_HATED_ENTITIES_NEAR_COORD` (0xA55547801EB331FC)
     */
    taskGoToCoordAndAimAtHatedEntitiesNearCoord(goToLocation: Vec3Like, focusLocation: Vec3Like, speed: number, shootAtEnemies: boolean, distanceToStopAt: number, noRoadsDistance: number, unkTrue: boolean, unkFlag: number, aimingFlag: AimFlag | (number & {}), firingPattern: number | string): this;
    /**
     * Tells a ped to go to a coord by any means.
     *
     * ```cpp
     * enum eDrivingMode {
     *   DF_StopForCars = 1,
     *   DF_StopForPeds = 2,
     *   DF_SwerveAroundAllCars = 4,
     *   DF_SteerAroundStationaryCars = 8,
     *   DF_SteerAroundPeds = 16,
     *   DF_SteerAroundObjects = 32,
     *   DF_DontSteerAroundPlayerPed = 64,
     *   DF_StopAtLights = 128,
     *   DF_GoOffRoadWhenAvoiding = 256,
     *   DF_DriveIntoOncomingTraffic = 512,
     *   DF_DriveInReverse = 1024,
     *
     *   // If pathfinding fails, cruise randomly instead of going on a straight line
     *   DF_UseWanderFallbackInsteadOfStraightLine = 2048,
     *
     *   DF_AvoidRestrictedAreas = 4096,
     *
     *   // These only work on MISSION_CRUISE
     *   DF_PreventBackgroundPathfinding = 8192,
     *   DF_AdjustCruiseSpeedBasedOnRoadSpeed = 16384,
     *
     *   DF_UseShortCutLinks =  262144,
     *   DF_ChangeLanesAroundObstructions = 524288,
     *   // cruise tasks ignore this anyway--only used for goto's
     *   DF_UseSwitchedOffNodes =  2097152,
     *   // if you're going to be primarily driving off road
     *   DF_PreferNavmeshRoute =  4194304,
     *
     *   // Only works for planes using MISSION_GOTO, will cause them to drive along the ground instead of fly
     *   DF_PlaneTaxiMode =  8388608,
     *
     *   DF_ForceStraightLine = 16777216,
     *   DF_UseStringPullingAtJunctions = 33554432,
     *
     *   DF_AvoidHighways = 536870912,
     *   DF_ForceJoinInRoadDirection = 1073741824,
     * [...]
     * @param coords The goto target coordinate.
     * @param fMoveBlendRatio 0.0 = still, 1.0 = walk, 2.0 = run, 3.0 = sprint.
     * @param vehicle If defined, the pedestrian will only move if said vehicle exists. If you don't want any sort of association, just set it to `0`.
     * @param bUseLongRangeVehiclePathing Setting to `true` tells the vehicle to use longrange vehicle pathing.
     * @param drivingFlags See `eDrivingMode` enum.
     * @param fMaxRangeToShootTargets Determines the maximum distance at which the `Ped` will engage in combat with threatening targets.
     *
     * `TASK_GO_TO_COORD_ANY_MEANS` (0x5BC448CB78FA3E88)
     */
    taskGoToCoordAnyMeans(coords: Vec3Like, fMoveBlendRatio: number, vehicle: Vehicle | number, bUseLongRangeVehiclePathing: boolean, drivingFlags: DrivingMode | (number & {}), fMaxRangeToShootTargets: number): this;
    /**
     * ```
     * NativeDB Added Parameter 13: Any p12
     * ```
     *
     * `TASK_GO_TO_COORD_ANY_MEANS_EXTRA_PARAMS` (0x1DD45F9ECFDB1BC9)
     */
    taskGoToCoordAnyMeansExtraParams(coords: Vec3Like, speed: number, p5: number, p6: boolean, walkingStyle: number, p8: number, p9: number, p10: number, p11: number): this;
    /**
     * ```
     * NativeDB Added Parameter 14: Any p13
     * ```
     *
     * `TASK_GO_TO_COORD_ANY_MEANS_EXTRA_PARAMS_WITH_CRUISE_SPEED` (0xB8ECD61F531A7B02)
     */
    taskGoToCoordAnyMeansExtraParamsWithCruiseSpeed(coords: Vec3Like, speed: number, p5: number, p6: boolean, walkingStyle: number, p8: number, p9: number, p10: number, p11: number, p12: number): this;
    /**
     * Will make the ped move to a coordinate while aiming (and optionally shooting) at given coordinates.
     * @param coords Destination position
     * @param aimAt Aim at target position
     * @param moveSpeed mostly 2f, but also 1/1.2f, etc.
     * @param shoot If true ped will shoot; false - will not
     * @param p9 Usually 2.0f
     * @param p10 Usually 0.5f
     * @param p11 If true ped will stay still; false - will not
     * @param flags 0 / 512 / 513, etc
     * @param firingPattern ${firing_pattern_full_auto}, 0xC6EE6B4C
     *
     * `TASK_GO_TO_COORD_WHILE_AIMING_AT_COORD` (0x11315AB3385B8AC0)
     */
    taskGoToCoordWhileAimingAtCoord(coords: Vec3Like, aimAt: Vec3Like, moveSpeed: number, shoot: boolean, p9: number, p10: number, p11: boolean, flags: number, p13: boolean, firingPattern: number | string): this;
    /**
     * Will make the ped move to a coordinate while aiming (and optionally shooting) at the given entity.
     *
     * ```cpp
     * enum eFiringPatternHashes {
     *     FIRING_PATTERN_DEFAULT = 0,
     *     FIRING_PATTERN_BURST_FIRE = -687903391,
     *     FIRING_PATTERN_BURST_FIRE_DRIVEBY = -753768974,
     *     FIRING_PATTERN_FULL_AUTO = -957453492,
     *     FIRING_PATTERN_SINGLE_SHOT = 1566631136,
     *     FIRING_PATTERN_DELAY_FIRE_BY_ONE_SEC = 2055493265,
     *     FIRING_PATTERN_BURST_FIRE_HELI = -1857128337,
     *     FIRING_PATTERN_SHORT_BURSTS = 445831135,
     *     FIRING_PATTERN_BURST_FIRE_MICRO = 1122960381,
     *     FIRING_PATTERN_SLOW_FIRE_TANK = -490063247,
     *     FIRING_PATTERN_TAMPA_MORTAR = -1842093953
     * }
     * ```
     * @param coords Destination position
     * @param entityToAimAt Entity that the ped will aim at.
     * @param moveSpeed Mostly 2f, but also 1/1.2f, etc.
     * @param shoot If true ped will shoot; false - will not
     * @param targetRadius Usually 0.5f
     * @param slowDistance Usually 4f
     * @param navFlags Usually 0 or 64
     * @param firingPattern The firing pattern to use, refer to `eFiringPatternHashes`
     * @param time Usually 20000 (ms)
     *
     * `TASK_GO_TO_COORD_WHILE_AIMING_AT_ENTITY` (0xB2A16444EAD9AE47)
     */
    taskGoToCoordWhileAimingAtEntity(coords: Vec3Like, entityToAimAt: Entity | number, moveSpeed: number, shoot: boolean, targetRadius: number, slowDistance: number, useNavMesh: boolean, navFlags: number, instantBlendAtAim: boolean, firingPattern: number | string, time: number): this;
    /**
     * ```
     * eg
     *  TASK::TASK_GOTO_ENTITY_AIMING(v_2, PLAYER::PLAYER_PED_ID(), 5.0, 25.0);
     * ped = Ped you want to perform this task.
     * target = the Entity they should aim at.
     * distanceToStopAt = distance from the target, where the ped should stop to aim.
     * StartAimingDist = distance where the ped should start to aim.
     * ```
     *
     * `TASK_GOTO_ENTITY_AIMING` (0xA9DA48FAB8A76C12)
     */
    taskGotoEntityAiming(target: Entity | number, distanceToStopAt: number, StartAimingDist: number): this;
    /**
     * `TASK_GOTO_ENTITY_OFFSET` (0xE39B4FF4FDEBDE27)
     */
    taskGotoEntityOffset(p1: number, p2: number, coords: Vec3Like, duration: number): this;
    /**
     * `TASK_GOTO_ENTITY_OFFSET_XY` (0x338E7EF52B6095A9)
     */
    taskGotoEntityOffsetXy(entity: Entity | number, duration: number, offset: Vec3Like, moveBlendRatio: number, useNavmesh: boolean): this;
    /**
     * ```
     * shootatEntity:
     * If true, peds will shoot at Entity till it is dead.
     * If false, peds will just walk till they reach the entity and will cease shooting.
     * ```
     *
     * `TASK_GO_TO_ENTITY_WHILE_AIMING_AT_ENTITY` (0x97465886D35210E9)
     */
    taskGoToEntityWhileAimingAtEntity(entityToWalkTo: Entity | number, entityToAimAt: Entity | number, speed: number, shootatEntity: boolean, p5: number, p6: number, p7: boolean, p8: boolean, firingPattern: number | string): this;
    /**
     * ```
     * From re_prisonvanbreak:
     * TASK::TASK_GUARD_CURRENT_POSITION(l_DD, 35.0, 35.0, 1);
     * ```
     *
     * `TASK_GUARD_CURRENT_POSITION` (0x4A58A47A72E3FCB4)
     */
    taskGuardCurrentPosition(p1: number, p2: number, p3: boolean): this;
    /**
     * ```
     * p0 - Guessing PedID
     * p1, p2, p3 - XYZ?
     * p4 - ???
     * p5 - Maybe the size of sphere from XYZ?
     * p6 - ???
     * p7, p8, p9 - XYZ again?
     * p10 - Maybe the size of sphere from second XYZ?
     * ```
     *
     * `TASK_GUARD_SPHERE_DEFENSIVE_AREA` (0xC946FE14BE0EB5E2)
     */
    taskGuardSphereDefensiveArea(p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number, p10: number): this;
    /**
     * ```
     * In the scripts, p3 was always -1.
     * p3 seems to be duration or timeout of turn animation.
     * Also facingPed can be 0 or -1 so ped will just raise hands up.
     * ```
     *
     * `TASK_HANDS_UP` (0xF2EAB31979A7F910)
     */
    taskHandsUp(duration: number, facingPed: Ped | number, p3: number, p4: boolean): this;
    /**
     * ```
     * Ped pilot should be in a heli.
     * EntityToFollow can be a vehicle or Ped.
     * x,y,z appear to be how close to the EntityToFollow the heli should be. Scripts use 0.0, 0.0, 80.0. Then the heli tries to position itself 80 units above the EntityToFollow. If you reduce it to -5.0, it tries to go below (if the EntityToFollow is a heli or plane)
     * NOTE: If the pilot finds enemies, it will engage them, then remain there idle, not continuing to chase the Entity given.
     * ```
     *
     * `TASK_HELI_CHASE` (0xAC83B1DB38D0ADA0)
     */
    taskHeliChase(entityToFollow: Entity | number, coords: Vec3Like): this;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `TASK_HELI_ESCORT_HELI` (0xB385523325077210)
     */
    taskHeliEscortHeli(heli1: Vehicle | number, heli2: Vehicle | number, p3: number, p4: number, p5: number): this;
    /**
     * All parameters except ped, heli and speed are optional, with `pedTarget`, `vehicleTarget`, `x`, `y`, `z` being dependent on `missionType` (ie. Attack/Flee mission types require a target ped/vehicle, whereas GoTo mission types require either `x`, `y`, `z` or a target ped/vehicle).
     *
     * If you don't want to use a parameter; pass `0.0f` for `x`, `y` and `z`, `0` for `pedTarget`, `vehicleTarget`, `0` for other int parameters, and `-1.0f` for the remaining float parameters.
     *
     * ```cpp
     * enum eHeliMissionFlags
     * {
     *   None = 0,
     *   AttainRequestedOrientation = 1,
     *   DontModifyOrientation = 2,
     *   DontModifyPitch = 4,
     *   DontModifyThrottle = 8,
     *   DontModifyRoll = 16,
     *   LandOnArrival = 32,
     *   DontDoAvoidance = 64,
     *   StartEngineImmediately = 128,
     *   ForceHeightMapAvoidance = 256,
     *   DontClampProbesToDestination = 512,
     *   EnableTimeslicingWhenPossible = 1024,
     *   CircleOppositeDirection = 2048,
     *   MaintainHeightAboveTerrain = 4096,
     *   IgnoreHiddenEntitiesDuringLand = 8192,
     *   DisableAllHeightMapAvoidance = 16384,
     *   // ForceHeightMapAvoidance | DontDoAvoidance
     *   HeightMapOnlyAvoidance = 320,
     * }
     * ```
     * @param heli The helicopters' entity handle.
     * @param vehicleTarget The target vehicle (default is 0).
     * @param pedTarget The target ped (default is 0).
     * @param coords The coordinate of the target (default is 0.0f).
     * @param missionType The mission type (default is 0) (see [TaskVehicleMission](#\_0x659427E0EF36BCDE)).
     * @param speed The speed in m/s.
     * @param radius The radius of when the task will be completed (default is -1.0f).
     * @param heading The heading the helicopter will face at task completion (default is -1.0f).
     * @param height The height the helicopter will fly at (default is -1.0f).
     * @param minHeight The height the helicopter will not fly below (default is -1.0f).
     * @param slowDist The distance to the target at which the helicopter will slow down (default is -1.0f).
     * @param missionFlags The mission flags (default is 0) (see `eHeliMissionFlags`).
     *
     * `TASK_HELI_MISSION` (0xDAD029E187A2BEB4)
     */
    taskHeliMission(heli: Vehicle | number, vehicleTarget: Vehicle | number, pedTarget: Ped | number, coords: Vec3Like, missionType: number, speed: number, radius: number, heading: number, height: number, minHeight: number, slowDist: number, missionFlags: HeliMissionFlags | (number & {})): this;
    /**
     * ```
     * Definition is wrong. This has 4 parameters (Not sure when they were added. v350 has 2, v678 has 4).
     * v350: Ped ped, bool unused
     * v678: Ped ped, bool unused, bool flag1, bool flag2
     * flag1 = super jump, flag2 = do nothing if flag1 is false and doubles super jump height if flag1 is true.
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `TASK_JUMP` (0x0AE4086104E067B1)
     */
    taskJump(unused: boolean): this;
    /**
     * Flags are the same flags used in [`TASK_LEAVE_VEHICLE`](#\_0xD3DBCE61A490BE02)
     *
     * `TASK_LEAVE_ANY_VEHICLE` (0x504D54DF3F6F2247)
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
     * `TASK_LEAVE_VEHICLE` (0xD3DBCE61A490BE02)
     */
    taskLeaveVehicle(vehicle: Vehicle | number, flags: number): this;
    /**
     * ```
     * param3: duration in ms, use -1 to look forever
     * param4: using 2048 is fine
     * param5: using 3 is fine
     * ```
     *
     * `TASK_LOOK_AT_ENTITY` (0x69F4BE8C8CC4796C)
     */
    taskLookAtEntity(lookAt: Entity | number, duration: number, unknown1: number, unknown2: number): this;
    /**
     * ```
     * Example:
     * TASK::TASK_MOVE_NETWORK_ADVANCED_BY_NAME(PLAYER::PLAYER_PED_ID(), "minigame_tattoo_michael_parts", 324.13f, 181.29f, 102.6f, 0.0f, 0.0f, 22.32f, 2, 0, false, 0, 0);
     * ```
     *
     * `TASK_MOVE_NETWORK_ADVANCED_BY_NAME` (0xD5B35BEA41919ACB)
     */
    taskMoveNetworkAdvancedByName(p1: string, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number, p10: boolean, animDict: string, flags: number): this;
    /**
     * ```
     * Example:
     * TASK::TASK_MOVE_NETWORK_BY_NAME(PLAYER::PLAYER_PED_ID(), "arm_wrestling_sweep_paired_a_rev3", 0.0f, true, "mini@arm_wrestling", 0);
     * ```
     *
     * `TASK_MOVE_NETWORK_BY_NAME` (0x2D537BA194896636)
     */
    taskMoveNetworkByName(task: string, multiplier: number, p3: boolean, animDict: string, flags: number): this;
    /**
     * ```
     * Used only once in the scripts (am_mp_nightclub)
     * ```
     *
     * ```
     * Used only once in the scripts (am_mp_nightclub)
     *
     * NativeDB Introduced: v1493
     * ```
     *
     * `TASK_MOVE_NETWORK_BY_NAME_WITH_INIT_PARAMS` (0x3D45B0B355C5E0C9)
     */
    taskMoveNetworkByNameWithInitParams(p1: string, p3: number, p4: boolean, animDict: string, flags: number): number;
    /**
     * `GET_TASK_MOVE_NETWORK_STATE` (0x717E4D1F2048376D)
     */
    get taskMoveNetworkState(): string;
    /**
     * The given ped will try to open the nearest door to 'seat'.
     *
     * Example: telling the ped to open the door for the driver seat does not necessarily mean it will open the driver door, it may choose to open the passenger door instead if that one is closer.
     * @param vehicle The vehicle whose doors the ped shoud open
     * @param timeOut Sets a timeout to the task; doesn't work for 0
     * @param seat The seat index - the ped will attempt to open doors to get to the specified seat
     *
     * `TASK_OPEN_VEHICLE_DOOR` (0x965791A9A488A062)
     */
    taskOpenVehicleDoor(vehicle: Vehicle | number, timeOut: number, seat: SeatPosition | (number & {}), speed: number): this;
    /**
     * ```
     * This function has a third parameter as well (bool).
     * Second parameter is unused.
     * seconds parameter was for jetpack in the early stages of gta and the hard coded code is now removed
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: BOOL p2
     * ```
     *
     * `TASK_PARACHUTE` (0xD2F1C53C97EE81AB)
     */
    taskParachute(p1: boolean): this;
    /**
     * ```
     * makes ped parachute to coords x y z. Works well with PATHFIND::GET_SAFE_COORD_FOR_PED
     * ```
     *
     * `TASK_PARACHUTE_TO_TARGET` (0xB33E291AFA6BD03A)
     */
    taskParachuteToTarget(coords: Vec3Like): this;
    /**
     * ```
     * After looking at some scripts the second parameter seems to be an id of some kind. Here are some I found from some R* scripts:
     * "miss_Tower_01" (this went from 01 - 10)
     * "miss_Ass0" (0, 4, 6, 3)
     * "MISS_PATROL_8"
     * I think they're patrol routes, but I'm not sure. And I believe the 3rd parameter is a BOOL, but I can't confirm other than only seeing 0 and 1 being passed.
     * As far as I can see the patrol routes names such as "miss_Ass0" have been defined earlier in the scripts. This leads me to believe we can defined our own new patrol routes by following the same approach.
     * From the scripts
     *     TASK::OPEN_PATROL_ROUTE("miss_Ass0");
     *     TASK::ADD_PATROL_ROUTE_NODE(0, "WORLD_HUMAN_GUARD_STAND", l_738[0/*3*\/], -139.4076690673828, -993.4732055664062, 26.2754, MISC::GET_RANDOM_INT_IN_RANGE(5000, 10000));
     *     TASK::ADD_PATROL_ROUTE_NODE(1, "WORLD_HUMAN_GUARD_STAND", l_738[1/*3*\/], -116.1391830444336, -987.4984130859375, 26.38541030883789, MISC::GET_RANDOM_INT_IN_RANGE(5000, 10000));
     *     TASK::ADD_PATROL_ROUTE_NODE(2, "WORLD_HUMAN_GUARD_STAND", l_738[2/*3*\/], -128.46847534179688, -979.0340576171875, 26.2754, MISC::GET_RANDOM_INT_IN_RANGE(5000, 10000));
     *     TASK::ADD_PATROL_ROUTE_LINK(0, 1);
     *     TASK::ADD_PATROL_ROUTE_LINK(1, 2);
     *     TASK::ADD_PATROL_ROUTE_LINK(2, 0);
     *     TASK::CLOSE_PATROL_ROUTE();
     *     TASK::CREATE_PATROL_ROUTE();
     * ```
     *
     * `TASK_PATROL` (0xBDA5DF49D080FE4E)
     */
    taskPatrol(p1: string, p2: number, p3: boolean, p4: boolean): this;
    /**
     * This tasks the ped to do nothing for the specified amount of miliseconds.
     * This is useful if you want to add a delay between tasks when using a sequence task.
     * @param ms The amount of miliseconds to wait.
     *
     * `TASK_PAUSE` (0xE73A266DB0CA9042)
     */
    taskPause(ms: number): this;
    /**
     * For an example on how to use this please refer to [OPEN_SEQUENCE_TASK](#\_0xE8854A4326B9E12B)
     * @param taskSequenceId The sequenceId to perform
     *
     * `TASK_PERFORM_SEQUENCE` (0x5ABA3986D90D8A3B)
     */
    taskPerformSequence(taskSequenceId: number): this;
    /**
     * @param progress1 The progress to start from
     * @param progress2 Unknown what it does, it has to be set higher than 0 to not break the sequence
     *
     * `TASK_PERFORM_SEQUENCE_FROM_PROGRESS` (0x89221B16730234F0)
     */
    taskPerformSequenceFromProgress(taskIndex: number, progress1: number, progress2: number): this;
    /**
     * For an example on how to use this please refer to \[OPEN_SEQUENCE_TASK]\(#\_0xE8854A4326B9E12B
     * @param taskSequenceId The sequence to perform
     *
     * `TASK_PERFORM_SEQUENCE_LOCALLY` (0x8C33220C8D78CA0D)
     */
    taskPerformSequenceLocally(taskSequenceId: number): this;
    /**
     * `TASK_PLANE_CHASE` (0x2D2386F273FF7A25)
     */
    taskPlaneChase(entityToFollow: Entity | number, coords: Vec3Like): this;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `TASK_PLANE_GOTO_PRECISE_VTOL` (0xF7F9DCCA89E7505B)
     */
    taskPlaneGotoPreciseVtol(vehicle: Vehicle | number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number): this;
    /**
     * `TASK_PLANE_LAND` (0xBF19721FA34D32C0)
     */
    taskPlaneLand(plane: Vehicle | number, runwayStart: Vec3Like, runwayEnd: Vec3Like): this;
    /**
     * ```
     * EDITED (7/13/2017)
     * NOTE: If you want air combat, AI::TASK_COMBAT_PED (while your pilot is in an aircraft) also does the same thing as this native.
     * DESCRIPTION:
     * Ever wish your buddy could shoot down one of your enemies for you? Ever wanted an auto-pilot? Well look no further! This is the native for you! (Ped intelligence may vary)
     * USAGE:
     * -- REQUIRED --
     * • pilot = The ped flying the aircraft.
     * • aircraft = The aircraft the pilot is flying
     * -- OPTIONAL -- [atleast 1 must be assigned]
     * • targetVehicle = The vehicle the pilot will target.
     * • targetPed = The ped the pilot will target.
     * • destinationX, destinationY, destinationZ = The location the pilot will target.
     * -- LOGIC --
     * • missionFlag = The type of mission. pastebin.com/R8x73dbv
     * • angularDrag = The higher the value, the slower the plane will rotate. Value ranges from 0 - Infinity.
     * • unk = Set to 0, and you'll be fine.
     * • targetHeading = The target angle (from world space north) that the pilot will try to acheive before executing an attack/landing.
     * • maxZ = Maximum Z coordinate height for flying.
     * • minZ = Minimum Z coordinate height for flying.
     * Z: 2,700 is the default max height a pilot will be able to fly. Anything greater and he will fly downward until reaching 2,700 again.
     * Mission Types (incase you don't like links..):
     * 0 = None
     * 1 = Unk
     * 2 = CTaskVehicleRam
     * 3 = CTaskVehicleBlock
     * 4 = CTaskVehicleGoToPlane
     * 5 = CTaskVehicleStop
     * 6 = CTaskVehicleAttack
     * 7 = CTaskVehicleFollow
     * 8 = CTaskVehicleFleeAirborne
     * 9 = CTaskVehicleCircle
     * 10 = CTaskVehicleEscort
     * 15 = CTaskVehicleFollowRecording
     * 16 = CTaskVehiclePoliceBehaviour
     * 17 = CTaskVehicleCrash
     * Example C#:
     * Function.Call(Hash.TASK_PLANE_MISSION, pilot, vehicle, 0, Game.Player.Character, 0, 0, 0, 6, 0f, 0f, 0f, 2500.0f, -1500f);
     * Example C++
     * AI::TASK_PLANE_MISSION(pilot, vehicle, 0, PLAYER::GET_PLAYER_PED(PLAYER::GET_PLAYER_INDEX()), 0, 0, 0, 6, 0.0, 0.0, 0.0, 2500.0, -1500.0);
     * [...]
     *
     * `TASK_PLANE_MISSION` (0x23703CD154E83B88)
     */
    taskPlaneMission(aircraft: Vehicle | number, targetVehicle: Vehicle | number, targetPed: Ped | number, destination: Vec3Like, missionFlag: number, angularDrag: number, unk: number, targetHeading: number, maxZ: number, minZ: number): this;
    /**
     * The given ped will try to drive the plane to the given coordinates and will then drive around the given coords (the plane will form 8s on the ground)
     * @param aircraft The plane used.
     * @param pos The coordinate.
     * @param fCruiseSpeed The speed of the plane (in m/s).
     * @param fTargetReachedDist Distance (in meters) at which the plane thinks it has arrived to the given coordinates.
     *
     * `TASK_PLANE_TAXI` (0x92C360B5F15D2302)
     */
    taskPlaneTaxi(aircraft: Vehicle | number, pos: Vec3Like, fCruiseSpeed: number, fTargetReachedDist: number): this;
    /**
     * `TASK_PLANT_BOMB` (0x965FEC691D55E9BF)
     */
    taskPlantBomb(coords: Vec3Like, heading: number): this;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * ```cpp
     * enum eScriptedAnimFlags
     * {
     *     AF_LOOPING = 1,
     *     AF_HOLD_LAST_FRAME = 2,
     *     AF_REPOSITION_WHEN_FINISHED = 4,
     *     AF_NOT_INTERRUPTABLE = 8,
     *     AF_UPPERBODY = 16,
     *     AF_SECONDARY = 32,
     *     AF_REORIENT_WHEN_FINISHED = 64,
     *     AF_ABORT_ON_PED_MOVEMENT = 128,
     *     AF_ADDITIVE = 256,
     *     AF_TURN_OFF_COLLISION = 512,
     *     AF_OVERRIDE_PHYSICS = 1024,
     *     AF_IGNORE_GRAVITY = 2048,
     *     AF_EXTRACT_INITIAL_OFFSET = 4096,
     *     AF_EXIT_AFTER_INTERRUPTED = 8192,
     *     AF_TAG_SYNC_IN = 16384,
     *     AF_TAG_SYNC_OUT = 32768,
     *     AF_TAG_SYNC_CONTINUOUS = 65536,
     *     AF_FORCE_START = 131072,
     *     AF_USE_KINEMATIC_PHYSICS = 262144,
     *     AF_USE_MOVER_EXTRACTION = 524288,
     *     AF_HIDE_WEAPON = 1048576,
     *     AF_ENDS_IN_DEAD_POSE = 2097152,
     *     AF_ACTIVATE_RAGDOLL_ON_COLLISION = 4194304,
     *     AF_DONT_EXIT_ON_DEATH = 8388608,
     *     AF_ABORT_ON_WEAPON_DAMAGE = 16777216,
     *     AF_DISABLE_FORCED_PHYSICS_UPDATE = 33554432,
     *     AF_PROCESS_ATTACHMENTS_ON_START = 67108864,
     *     AF_EXPAND_PED_CAPSULE_FROM_SKELETON = 134217728,
     *     AF_USE_ALTERNATIVE_FP_ANIM = 268435456,
     *     AF_BLENDOUT_WRT_LAST_FRAME = 536870912,
     *     AF_USE_FULL_BLENDING = 1073741824
     * }
     * ```
     * @param animDictionary The animation dictionary
     * @param animationName The animation name
     * @param blendInSpeed The speed at which the animation blends in. Lower is slower and higher is faster, 1.0 is normal, 8.0 is basically instant
     * @param blendOutSpeed The speed at which the animation blends out. Lower is slower and higher is faster, 1.0 is normal, 8.0 is basically instant
     * @param duration The duration of the animation in milliseconds. -1 will play the animation until canceled
     * @param flag The animation flags (see enum)
     * @param playbackRate The playback rate (between 0.0 and 1.0)
     *
     * `TASK_PLAY_ANIM` (0xEA47FE3719165B94)
     */
    taskPlayAnim(animDictionary: string, animationName: string, blendInSpeed: number, blendOutSpeed: number, duration: number, flag: ScriptedAnimFlags | (number & {}), playbackRate: number, lockX: boolean, lockY: boolean, lockZ: boolean): this;
    /**
     * Similar in functionality to [`TASK_PLAY_ANIM`](#\_0xEA47FE3719165B94), except the position and rotation parameters let you specify the initial position and rotation of the task. The ped is teleported to the position specified.
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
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
     * `TASK_PLAY_ANIM_ADVANCED` (0x83CDB10EA29B370B)
     */
    taskPlayAnimAdvanced(animDictionary: string, animationName: string, pos: Vec3Like, rot: Vec3Like, blendInSpeed: number, blendOutSpeed: number, duration: number, flag: number, animTime: number, p14: number, p15: number): this;
    /**
     * ```
     * Example from the scripts:
     * TASK::TASK_PLAY_PHONE_GESTURE_ANIMATION(PLAYER::PLAYER_PED_ID(), v_3, v_2, v_4, 0.25, 0.25, 0, 0);
     * =========================================================
     * ^^ No offense, but Idk how that would really help anyone.
     * As for the animDict & animation, they're both store in a global in all 5 scripts. So if anyone would be so kind as to read that global and comment what strings they use. Thanks.
     * Known boneMaskTypes'
     * "BONEMASK_HEADONLY"
     * "BONEMASK_HEAD_NECK_AND_ARMS"
     * "BONEMASK_HEAD_NECK_AND_L_ARM"
     * "BONEMASK_HEAD_NECK_AND_R_ARM"
     * p4 known args - 0.0f, 0.5f, 0.25f
     * p5 known args - 0.0f, 0.25f
     * p6 known args - 1 if a global if check is passed.
     * p7 known args - 1 if a global if check is passed.
     * The values found above, I found within the 5 scripts this is ever called in. (fmmc_launcher, fm_deathmatch_controller, fm_impromptu_dm_controller, fm_mission_controller, and freemode).
     * =========================================================
     * ```
     *
     * `TASK_PLAY_PHONE_GESTURE_ANIMATION` (0x8FBB6758B3B3E9EC)
     */
    taskPlayPhoneGestureAnimation(animDict: string, animation: string, boneMaskType: string, p4: number, p5: number, p6: boolean, p7: boolean): this;
    /**
     * `TASK_PUT_PED_DIRECTLY_INTO_COVER` (0x4172393E6BE1FECE)
     */
    taskPutDirectlyIntoCover(coords: Vec3Like, timeout: number, p5: boolean, p6: number, p7: boolean, p8: boolean, p9: number, p10: boolean): this;
    /**
     * ```
     * from armenian3.c4
     * TASK::TASK_PUT_PED_DIRECTLY_INTO_MELEE(PlayerPed, armenianPed, 0.0, -1.0, 0.0, 0);
     * ```
     *
     * `TASK_PUT_PED_DIRECTLY_INTO_MELEE` (0x1C6CD14A876FFE39)
     */
    taskPutDirectlyIntoMelee(meleeTarget: Ped | number, p2: number, p3: number, p4: number, p5: boolean): this;
    /**
     * Attaches a ped to a rope and allows player control to rappel down a wall.
     * Disables all collisions while on the rope.
     *
     * NativeDB Introduced: v1868
     * @param coords1 coord to start the task
     * @param coords2 Second X coord, uses the same position as above in the scripts / Second Y coord / Second Z coord
     * @param minZ Minimum Z that the player can descend to
     * @param ropeId Rope to attach this task to, must be created with [ADD_ROPE](#\_0xE832D760399EB220)
     * @param clipset Clipset to use for the task
     * @param p10 Usually 1 in the scripts
     *
     * `TASK_RAPPEL_DOWN_WALL` (0xEAF66ACDDC794793)
     */
    taskRappelDownWall(coords1: Vec3Like, coords2: Vec3Like, minZ: number, ropeId: Rope | number, clipset: string, p10: number): this;
    /**
     * ```
     * Only appears twice in the scripts.
     * TASK::TASK_RAPPEL_FROM_HELI(PLAYER::PLAYER_PED_ID(), 0x41200000);
     * TASK::TASK_RAPPEL_FROM_HELI(a_0, 0x41200000);
     * ```
     *
     * `TASK_RAPPEL_FROM_HELI` (0x09693B0312F91649)
     */
    taskRappelFromHeli(unused: number): this;
    /**
     * `TASK_REACT_AND_FLEE_PED` (0x72C896464915D1B1)
     */
    taskReactAndFlee(fleeTarget: Ped | number): this;
    /**
     * ```
     * The 2nd param (unused) is not implemented.
     * -----------------------------------------------------------------------
     * The only occurrence I found in a R* script ("assassin_construction.ysc.c4"):
     *             if (((v_3 < v_4) && (TASK::GET_SCRIPT_TASK_STATUS(PLAYER::PLAYER_PED_ID(), 0x6a67a5cc) != 1)) && (v_5 > v_3)) {
     *                 TASK::TASK_RELOAD_WEAPON(PLAYER::PLAYER_PED_ID(), 1);
     *             }
     * ```
     *
     * `TASK_RELOAD_WEAPON` (0x62D2916F56B9CD2D)
     */
    taskReloadWeapon(unused: boolean): this;
    /**
     * ```
     * From fm_mission_controller.c:
     * reserve_network_mission_objects(get_num_reserved_mission_objects(0) + 1);
     * 	vVar28 = {0.094f, 0.02f, -0.005f};
     * 	vVar29 = {-92.24f, 63.64f, 150.24f};
     * 	func_253(&uVar30, joaat("prop_ld_case_01"), Global_1592429.imm_34757[iParam1 <268>], 1, 1, 0, 1);
     * 	set_entity_lod_dist(net_to_ent(uVar30), 500);
     * 	attach_entity_to_entity(net_to_ent(uVar30), iParam0, get_ped_bone_index(iParam0, 28422), vVar28, vVar29, 1, 0, 0, 0, 2, 1);
     * 	Var31.imm_4 = 1065353216;
     * 	Var31.imm_5 = 1065353216;
     * 	Var31.imm_9 = 1065353216;
     * 	Var31.imm_10 = 1065353216;
     * 	Var31.imm_14 = 1065353216;
     * 	Var31.imm_15 = 1065353216;
     * 	Var31.imm_17 = 1040187392;
     * 	Var31.imm_18 = 1040187392;
     * 	Var31.imm_19 = -1;
     * 	Var32.imm_4 = 1065353216;
     * 	Var32.imm_5 = 1065353216;
     * 	Var32.imm_9 = 1065353216;
     * 	Var32.imm_10 = 1065353216;
     * 	Var32.imm_14 = 1065353216;
     * 	Var32.imm_15 = 1065353216;
     * 	Var32.imm_17 = 1040187392;
     * 	Var32.imm_18 = 1040187392;
     * 	Var32.imm_19 = -1;
     * 	Var31 = 1;
     * 	Var31.imm_1 = "weapons@misc@jerrycan@mp_male";
     * 	Var31.imm_2 = "idle";
     * 	Var31.imm_20 = 1048633;
     * 	Var31.imm_4 = 0.5f;
     * 	Var31.imm_16 = get_hash_key("BONEMASK_ARMONLY_R");
     * 	task_scripted_animation(iParam0, &Var31, &Var32, &Var32, 0f, 0.25f);
     * 	set_model_as_no_longer_needed(joaat("prop_ld_case_01"));
     * 	remove_anim_dict("anim@heists@biolab@");
     * ```
     *
     * `TASK_SCRIPTED_ANIMATION` (0x126EF75F1E17ABE5)
     */
    taskScriptedAnimation(p4: number, p5: number): [p1: number, p2: number, p3: number];
    /**
     * `TASK_SEEK_COVER_FROM_PED` (0x84D32B3BEC531324)
     */
    taskSeekCoverFromPed(target: Ped | number, duration: number, p3: boolean): this;
    /**
     * `TASK_SEEK_COVER_FROM_POS` (0x75AC2B60386D89F2)
     */
    taskSeekCoverFromPos(coords: Vec3Like, duration: number, p5: boolean): this;
    /**
     * ```
     * from michael2:
     * TASK::TASK_SEEK_COVER_TO_COORDS(ped, 967.5164794921875, -2121.603515625, 30.479299545288086, 978.94677734375, -2125.84130859375, 29.4752, -1, 1);
     * appears to be shorter variation
     * from michael3:
     * TASK::TASK_SEEK_COVER_TO_COORDS(ped, -2231.011474609375, 263.6326599121094, 173.60195922851562, -1, 0);
     * ```
     *
     * `TASK_SEEK_COVER_TO_COORDS` (0x39246A6958EF072C)
     */
    taskSeekCoverToCoords(coords1: Vec3Like, coords2: Vec3Like, p7: number, p8: boolean): this;
    /**
     * ```
     * I cant believe I have to define this, this is one of the best natives.
     * It makes the ped ignore basically all shocking events around it. Occasionally the ped may comment or gesture, but other than that they just continue their daily activities. This includes shooting and wounding the ped. And - most importantly - they do not flee.
     * Since it is a task, every time the native is called the ped will stop for a moment.
     * ```
     *
     * `TASK_SET_BLOCKING_OF_NON_TEMPORARY_EVENTS` (0x90D2156198831D69)
     */
    taskSetBlockingOfNonTemporaryEvents(toggle: boolean): this;
    /**
     * ```
     * p1 is always GET_HASH_KEY("empty") in scripts, for the rare times this is used
     * ```
     *
     * `TASK_SET_DECISION_MAKER` (0xEB8517DDA73720DA)
     */
    taskSetDecisionMaker(p1: number | string): this;
    /**
     * `TASK_SHOCKING_EVENT_REACT` (0x452419CBD838065B)
     */
    taskShockingEventReact(eventHandle: number): this;
    /**
     * ```
     * Firing Pattern Hash Information: https://pastebin.com/Px036isB
     * ```
     *
     * `TASK_SHOOT_AT_COORD` (0x46A6CC01E0826106)
     */
    taskShootAtCoord(coords: Vec3Like, duration: number, firingPattern: number | string): this;
    /**
     * ```
     * Makes the specified ped shuffle to the next vehicle seat.
     * The ped MUST be in a vehicle and the vehicle parameter MUST be the ped's current vehicle.
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `TASK_SHUFFLE_TO_NEXT_VEHICLE_SEAT` (0x7AA80209BDA643EB)
     */
    taskShuffleToNextVehicleSeat(vehicle: Vehicle | number): this;
    /**
     * ```
     * NativeDB Added Parameter 2: BOOL p1
     * ```
     *
     * `TASK_SKY_DIVE` (0x601736CFE536B0A0)
     */
    taskSkyDive(): this;
    /**
     * `TASK_PED_SLIDE_TO_COORD` (0xD04FE6765D990A06)
     */
    taskSlideToCoord(coords: Vec3Like, heading: number, duration: number): this;
    /**
     * `TASK_PED_SLIDE_TO_COORD_HDG_RATE` (0x5A4A6A6D3DC64F52)
     */
    taskSlideToCoordHdgRate(coords: Vec3Like, heading: number, p5: number, p6: number): this;
    /**
     * ```
     * Makes a ped run away from another ped (fleeTarget).
     * distance = ped will flee this distance.
     * fleeTime = ped will flee for this amount of time, set to "-1" to flee forever
     * ```
     *
     * `TASK_SMART_FLEE_PED` (0x22B0D0E37CCB840D)
     */
    taskSmartFlee(fleeTarget: Ped | number, distance: number, fleeTime: number, p4: boolean, p5: boolean): this;
    /**
     * ```
     * Makes the specified ped flee the specified distance from the specified position.
     * ```
     *
     * `TASK_SMART_FLEE_COORD` (0x94587F17E9C365D5)
     */
    taskSmartFleeCoord(coords: Vec3Like, distance: number, time: number, p6: boolean, p7: boolean): this;
    /**
     * ```
     * scenarioName example: "WORLD_HUMAN_GUARD_STAND"
     * ```
     *
     * `TASK_STAND_GUARD` (0xAE032F8BBA959E90)
     */
    taskStandGuard(coords: Vec3Like, heading: number, scenarioName: string): this;
    /**
     * ```
     * Makes the specified ped stand still for (time) milliseconds.
     * ```
     *
     * `TASK_STAND_STILL` (0x919BE13EED931959)
     */
    taskStandStill(time: number): this;
    /**
     * The ped will move or warp to the position and heading given, then start the scenario passed. See [`TASK_START_SCENARIO_IN_PLACE`](#\_0x142A02425FF02BD9) for a list of scenarios.
     * @param scenarioName The name of the scenario to start.
     * @param coords The x coordinate to start at. / The y coordinate to start at. / The z coordinate to start at. Should be the ground position plus the ped's ground to root offset.
     * @param heading The heading to start at.
     * @param timeToLeave Sets the timeout on the scenario point to the specified time in milliseconds. If less than 0, sets the `IdleForever` flag.
     * @param playIntro If the ped should play the scenarios enter animation. Sets the `SkipEnterClip` flag.
     * @param warp If the ped should be warped to the position. Sets the `Warp` flag.
     *
     * `TASK_START_SCENARIO_AT_POSITION` (0xFA4EFC79F69D4F07)
     */
    taskStartScenarioAtPosition(scenarioName: string, coords: Vec3Like, heading: number, timeToLeave: number, playIntro: boolean, warp: boolean): this;
    /**
     * Puts the ped into the given scenario immediately at their current location. [List of scenario names](https://pastebin.com/6mrYTdQv) or in `update/update.rpf/common/data/ai/scenarios.meta`.
     * @param scenarioName The name of the scenario to start.
     * @param timeToLeave Sets the timeout on the scenario point to the specified time in milliseconds. If less than 0, sets the `IdleForever` flag.
     * @param playIntroClip If the ped should play the scenarios enter animation. Sets the `SkipEnterClip` flag.
     *
     * `TASK_START_SCENARIO_IN_PLACE` (0x142A02425FF02BD9)
     */
    taskStartScenarioInPlace(scenarioName: string, timeToLeave: number, playIntroClip: boolean): this;
    /**
     * ```
     * Makes the ped run to take cover
     * ```
     *
     * `TASK_STAY_IN_COVER` (0xE5DA8615A6180789)
     */
    taskStayInCover(): this;
    /**
     * ```
     * Stealth kill action name hashes:
     * stealth kills can be found here: Grand Theft Auto V\common.rpf\data\action\stealth_kills.meta
     * ...
     * {
     *     "ACT_stealth_kill_a",
     *     "ACT_stealth_kill_weapon",
     *     "ACT_stealth_kill_b",
     *     "ACT_stealth_kill_c",
     *     "ACT_stealth_kill_d",
     *     "ACT_stealth_kill_a_gardener"
     * }
     * Only known script using this native: fbi4_prep2
     * EXAMPLE:
     * ai::task_stealth_kill(iParam1, Local_252, gameplay::get_hash_key("AR_stealth_kill_a"), 1f, 0);ai::task_stealth_kill(iParam1, Local_252, gameplay::get_hash_key("AR_stealth_kill_knife"), 1f, 0);
     * Also it may be important to note, that each time this task is called, it's followed by AI::CLEAR_PED_TASKS on the target
     * ```
     *
     * `TASK_STEALTH_KILL` (0xAA5DC05579D60BD9)
     */
    taskStealthKill(target: Ped | number, actionType: number | string, p3: number, p4: number): this;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `TASK_STOP_PHONE_GESTURE_ANIMATION` (0x3FA00D4F4641BFAE)
     */
    taskStopPhoneGestureAnimation(): this;
    /**
     * `TASK_SWAP_WEAPON` (0xA21C51255B205245)
     */
    taskSwapWeapon(p1: boolean): this;
    /**
     * ```
     * This function is called on peds in vehicles.
     * anim: animation name
     * p2, p3, p4: "sweep_low", "sweep_med" or "sweep_high"
     * p5: no idea what it does but is usually -1
     * ```
     *
     * `TASK_SWEEP_AIM_ENTITY` (0x2047C02158D6405A)
     */
    taskSweepAimEntity(anim: string, p2: string, p3: string, p4: string, p5: number, vehicle: Vehicle | number, p7: number, p8: number): this;
    /**
     * ```
     *  TASK::TASK_SYNCHRONIZED_SCENE(ped, scene, "creatures@rottweiler@in_vehicle@std_car", "get_in", 1000.0, -8.0, 4, 0, 0x447a0000, 0);
     * ```
     *
     * `TASK_SYNCHRONIZED_SCENE` (0xEEA929141F699854)
     */
    taskSynchronizedScene(scene: number, animDictionary: string, animationName: string, speed: number, speedMultiplier: number, duration: number, flag: number, playbackRate: number, p9: number): this;
    /**
     * ```
     * In every case of this native, I've only seen the first parameter passed as 0, although I believe it's a Ped after seeing tasks around it using 0. That's because it's used in a Sequence Task.
     * The last 3 parameters are definitely coordinates after seeing them passed in other scripts, and even being used straight from the player's coordinates.
     * ---
     * It seems that - in the decompiled scripts - this native was used on a ped who was in a vehicle to throw a projectile out the window at the player. This is something any ped will naturally do if they have a throwable and they are doing driveby-combat (although not very accurately).
     * It is possible, however, that this is how SWAT throws smoke grenades at the player when in cover.
     * ----------------------------------------------------
     * The first comment is right it definately is the ped as if you look in script finale_heist2b.c line 59628 in Xbox Scripts atleast you will see task_throw_projectile and the first param is Local_559[2 <14>] if you look above it a little bit line 59622 give_weapon_to_ped uses the same exact param Local_559[2 <14>] and we all know the first param of that native is ped. So it guaranteed has to be ped. 0 just may mean to use your ped by default for some reason.
     * ```
     *
     * ```
     * NativeDB Added Parameter 5: Any p4
     * NativeDB Added Parameter 6: Any p5
     * ```
     *
     * `TASK_THROW_PROJECTILE` (0x7285951DBF6B5A51)
     */
    taskThrowProjectile(coords: Vec3Like): this;
    /**
     * ```
     * duration in milliseconds
     * ```
     *
     * `TASK_TURN_PED_TO_FACE_COORD` (0x1DDA930A0AC38571)
     */
    taskTurnToFaceCoord(coords: Vec3Like, duration: number): this;
    /**
     * ```
     * duration: the amount of time in milliseconds to do the task. -1 will keep the task going until either another task is applied, or CLEAR_ALL_TASKS() is called with the ped
     * ```
     *
     * `TASK_TURN_PED_TO_FACE_ENTITY` (0x5AD23D40115353AC)
     */
    taskTurnToFaceEntity(entity: Entity | number, duration: number): this;
    /**
     * ```
     * Actually has 3 params, not 2.
     * p0: Ped
     * p1: int (or bool?)
     * p2: int
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `TASK_USE_MOBILE_PHONE` (0xBD2A8EC3AF4DE7DB)
     */
    taskUseMobilePhone(p1: number): this;
    /**
     * `TASK_USE_MOBILE_PHONE_TIMED` (0x5EE02954A14C69DB)
     */
    taskUseMobilePhoneTimed(duration: number): this;
    /**
     * ```
     * Updated variables
     * An alternative to TASK::TASK_USE_NEAREST_SCENARIO_TO_COORD_WARP. Makes the ped walk to the scenario instead.
     * ```
     *
     * `TASK_USE_NEAREST_SCENARIO_TO_COORD` (0x277F471BA9DB000B)
     */
    taskUseNearestScenarioToCoord(coords: Vec3Like, distance: number, duration: number): this;
    /**
     * `TASK_USE_NEAREST_SCENARIO_TO_COORD_WARP` (0x58E2E0F23F6B76C3)
     */
    taskUseNearestScenarioToCoordWarp(coords: Vec3Like, radius: number, p5: number): this;
    /**
     * `TASK_VEHICLE_AIM_AT_COORD` (0x447C1E9EF844BC0F)
     */
    taskVehicleAimAtCoord(coords: Vec3Like): this;
    /**
     * `TASK_VEHICLE_AIM_AT_PED` (0xE41885592B08B097)
     */
    taskVehicleAimAtPed(target: Ped | number): this;
    /**
     * ```
     * chases targetEnt fast and aggressively
     * --
     * Makes ped (needs to be in vehicle) chase targetEnt.
     * ```
     *
     * `TASK_VEHICLE_CHASE` (0x3C08A8E30363B353)
     */
    taskVehicleChase(targetEnt: Entity | number): this;
    /**
     * ```
     * info about driving modes: HTTP://gtaforums.com/topic/822314-guide-driving-styles/
     * ---------------------------------------------------------------
     * Passing P6 value as floating value didn't throw any errors, though unsure what is it exactly, looks like radius or something.
     * P10 though, it is mentioned as float, however, I used bool and set it to true, that too worked.
     * Here the e.g. code I used
     * Function.Call(Hash.TASK_VEHICLE_DRIVE_TO_COORD, Ped, Vehicle, Cor X, Cor Y, Cor Z, 30f, 1f, Vehicle.GetHashCode(), 16777216, 1f, true);
     * ```
     *
     * `TASK_VEHICLE_DRIVE_TO_COORD` (0xE2A2AA2F659D77A7)
     */
    taskVehicleDriveToCoord(vehicle: Vehicle | number, coords: Vec3Like, speed: number, p6: number, vehicleModel: ModelLike, drivingMode: number, stopRange: number, p10: number): this;
    /**
     * You can let your character drive to the destination at the speed and driving style you set. You can use map marks to set the destination.
     *
     * ```cpp
     * enum eDriveBehaviorFlags {
     *   DF_StopForCars = 1,
     *   DF_StopForPeds = 2,
     *   DF_SwerveAroundAllCars = 4,
     *   DF_SteerAroundStationaryCars = 8,
     *   DF_SteerAroundPeds = 16,
     *   DF_SteerAroundObjects = 32,
     *   DF_DontSteerAroundPlayerPed = 64,
     *   DF_StopAtLights = 128,
     *   DF_GoOffRoadWhenAvoiding = 256,
     *   DF_DriveIntoOncomingTraffic = 512,
     *   DF_DriveInReverse = 1024,
     *   DF_UseWanderFallbackInsteadOfStraightLine = 2048,
     *   DF_AvoidRestrictedAreas = 4096,
     *   DF_PreventBackgroundPathfinding = 8192, // **These only work on MISSION_CRUISE**
     *   DF_AdjustCruiseSpeedBasedOnRoadSpeed = 16384,
     *   DF_UseShortCutLinks = 262144,
     *   DF_ChangeLanesAroundObstructions = 524288,
     *   DF_UseSwitchedOffNodes = 2097152,	//cruise tasks ignore this anyway--only used for goto's
     *   DF_PreferNavmeshRoute = 4194304,	//if you're going to be primarily driving off road
     *   DF_PlaneTaxiMode = 8388608, // Only works for planes using MISSION_GOTO, will cause them to drive along the ground instead of fly
     *   DF_ForceStraightLine = 16777216,
     *   DF_UseStringPullingAtJunctions = 33554432,
     *   DF_AvoidHighways = 536870912,
     *   DF_ForceJoinInRoadDirection = 1073741824
     * }
     * ```
     * @param vehicle Vehicle entity id for the task.
     * @param coords Destination coordinate.
     * @param speed Speed of driving.
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     * @param stopRange Stops in the specific range near the destination. 20.0 works fine.
     *
     * `TASK_VEHICLE_DRIVE_TO_COORD_LONGRANGE` (0x158BB33F920D360C)
     */
    taskVehicleDriveToCoordLongrange(vehicle: Vehicle | number, coords: Vec3Like, speed: number, drivingStyle: DriveBehaviorFlags | (number & {}), stopRange: number): this;
    /**
     * Drive randomly with no destination set.
     * @param vehicle Vehicle entity id for the task.
     * @param speed Speed of driving.
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     *
     * `TASK_VEHICLE_DRIVE_WANDER` (0x480142959D337D00)
     */
    taskVehicleDriveWander(vehicle: Vehicle | number, speed: number, drivingStyle: number): this;
    /**
     * ```
     * Makes a ped follow the targetVehicle with <minDistance> in between.
     * note: minDistance is ignored if drivingstyle is avoiding traffic, but Rushed is fine.
     * Mode: The mode defines the relative position to the targetVehicle. The ped will try to position its vehicle there.
     * -1 = behind
     * 0 = ahead
     * 1 = left
     * 2 = right
     * 3 = back left
     * 4 = back right
     * if the target is closer than noRoadsDistance, the driver will ignore pathing/roads and follow you directly.
     * Driving Styles guide: gtaforums.com/topic/822314-guide-driving-styles/
     * ```
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     *
     * `TASK_VEHICLE_ESCORT` (0x0FA6E4B75F302400)
     */
    taskVehicleEscort(vehicle: Vehicle | number, targetVehicle: Vehicle | number, mode: number, speed: number, drivingStyle: number, minDistance: number, p7: number, noRoadsDistance: number): this;
    /**
     * ```
     * Makes a ped in a vehicle follow an entity (ped, vehicle, etc.)
     * drivingStyle: http://gtaforums.com/topic/822314-guide-driving-styles/
     * ```
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     *
     * `TASK_VEHICLE_FOLLOW` (0xFC545A9F0626E3B6)
     */
    taskVehicleFollow(vehicle: Vehicle | number, targetEntity: Entity | number, speed: number, drivingStyle: number, minDistance: number): this;
    /**
     * ```
     * task_vehicle_follow_waypoint_recording(Ped p0, Vehicle p1, string p2, int p3, int p4, int p5, int p6, float.x p7, float.Y p8, float.Z p9, bool p10, int p11)
     * p2 = Waypoint recording string (found in update\update.rpf\x64\levels\gta5\waypointrec.rpf
     * p3 = 786468
     * p4 = 0
     * p5 = 16
     * p6 = -1 (angle?)
     * p7/8/9 = usually v3.zero
     * p10 = bool (repeat?)
     * p11 = 1073741824
     * -khorio
     * ```
     *
     * `TASK_VEHICLE_FOLLOW_WAYPOINT_RECORDING` (0x3123FAA6DB1CF7ED)
     */
    taskVehicleFollowWaypointRecording(vehicle: Vehicle | number, WPRecording: string, p3: number, p4: number, p5: number, p6: number, p7: number, p8: boolean, p9: number): this;
    /**
     * ```
     * Differs from TASK_VEHICLE_DRIVE_TO_COORDS in that it will pick the shortest possible road route without taking one-way streets and other "road laws" into consideration.
     * WARNING:
     * A behaviorFlag value of 0 will result in a clunky, stupid driver!
     * Recommended settings:
     * speed = 30.0f,
     * behaviorFlag = 156,
     * stoppingRange = 5.0f;
     * If you simply want to have your driver move to a fixed location, call it only once, or, when necessary in the event of interruption.
     * If using this to continually follow a Ped who is on foot:  You will need to run this in a tick loop.  Call it in with the Ped's updated coordinates every 20 ticks or so and you will have one hell of a smart, fast-reacting NPC driver -- provided he doesn't get stuck.  If your update frequency is too fast, the Ped may not have enough time to figure his way out of being stuck, and thus, remain stuck.  One way around this would be to implement an "anti-stuck" mechanism, which allows the driver to realize he's stuck, temporarily pause the tick, unstuck, then resume the tick.
     * EDIT:  This is being discussed in more detail at http://gtaforums.com/topic/818504-any-idea-on-how-to-make-peds-clever-and-insanely-fast-c/
     * ```
     *
     * `TASK_VEHICLE_GOTO_NAVMESH` (0x195AEEB13CEFE2EE)
     */
    taskVehicleGotoNavmesh(vehicle: Vehicle | number, coords: Vec3Like, speed: number, behaviorFlag: number, stoppingRange: number): this;
    /**
     * ```
     * pilot, vehicle and altitude are rather self-explanatory.
     * p4: is unused variable in the function.
     * entityToFollow: you can provide a Vehicle entity or a Ped entity, the heli will protect them.
     * 'targetSpeed':  The pilot will dip the nose AS MUCH AS POSSIBLE so as to reach this value AS FAST AS POSSIBLE.  As such, you'll want to modulate it as opposed to calling it via a hard-wired, constant #.
     * 'radius' isn't just "stop within radius of X of target" like with ground vehicles.  In this case, the pilot will fly an entire circle around 'radius' and continue to do so.
     * NOT CONFIRMED:  p7 appears to be a FlyingStyle enum.  Still investigating it as of this writing, but playing around with values here appears to result in different -behavior- as opposed to offsetting coordinates, altitude, target speed, etc.
     * NOTE: If the pilot finds enemies, it will engage them until it kills them, but will return to protect the ped/vehicle given shortly thereafter.
     * ```
     *
     * `TASK_VEHICLE_HELI_PROTECT` (0x1E09C32048FEFD1C)
     */
    taskVehicleHeliProtect(vehicle: Vehicle | number, entityToFollow: Entity | number, targetSpeed: number, p4: number, radius: number, altitude: number, p7: number): this;
    /**
     * All parameters except ped, vehicle, vehicleTarget and speed are optional; with `missionType` being only those that require a target entity.
     *
     * If you don't want to use a parameter; pass `0` for int parameters, and `-1.0f` for the remaining float parameters.
     *
     * ```cpp
     * enum eVehicleMissionType
     * {
     *   None = 0,
     *   Cruise = 1,
     *   Ram = 2,
     *   Block = 3,
     *   GoTo = 4,
     *   Stop = 5,
     *   Attack = 6,
     *   Follow = 7,
     *   Flee = 8,
     *   Circle = 9,
     *   Escort = 12,
     *   GoToRacing = 14,
     *   FollowRecording = 15,
     *   PoliceBehaviour = 16,
     *   Land = 19,
     *   LandAndWait = 20,
     *   Crash = 21,
     *   PullOver = 22,
     *   HeliProtect = 23
     * }
     * ```
     * @param vehicle The vehicles' entity handle.
     * @param vehicleTarget The target vehicle.
     * @param missionType The mission type (default is 0) (see `eVehicleMissionType`).
     * @param speed The speed in m/s.
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     * @param radius The radius of when the task will be completed (default is -1.0f).
     * @param straightLineDist The distance before the vehicle will drive straight to the target (default is -1.0f).
     * @param DriveAgainstTraffic Whether the vehicle should drive against traffic (default is false).
     *
     * `TASK_VEHICLE_MISSION` (0x659427E0EF36BCDE)
     */
    taskVehicleMission(vehicle: Vehicle | number, vehicleTarget: Vehicle | number, missionType: VehicleMissionType | (number & {}), speed: number, drivingStyle: number, radius: number, straightLineDist: number, DriveAgainstTraffic: boolean): this;
    /**
     * All parameters except ped, vehicle, x, y, z and speed are optional; with `missionType` being only those that don't require a target entity.
     *
     * If you don't want to use a parameter; pass `0` for int parameters, and `-1.0f` for the remaining float parameters.
     * @param vehicle The vehicles' entity handle.
     * @param coords The coordinate.
     * @param missionType The mission type (default is 0) (see [TaskVehicleMission](#\_0x659427E0EF36BCDE)).
     * @param speed The speed in m/s.
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     * @param radius The radius of when the task will be completed (default is -1.0f).
     * @param straightLineDist The distance before the vehicle will drive straight to the target (default is -1.0f).
     * @param DriveAgainstTraffic Whether the vehicle should drive against traffic (default is false).
     *
     * `TASK_VEHICLE_MISSION_COORS_TARGET` (0xF0AF20AA7731F8C3)
     */
    taskVehicleMissionCoorsTarget(vehicle: Vehicle | number, coords: Vec3Like, missionType: number, speed: number, drivingStyle: number, radius: number, straightLineDist: number, DriveAgainstTraffic: boolean): this;
    /**
     * All parameters except ped, vehicle, pedTarget and speed are optional; with `missionType` being only those that require a target entity.
     *
     * If you don't want to use a parameter; pass `0` for int parameters, and `-1.0f` for the remaining float parameters.
     * @param vehicle The vehicles' entity handle.
     * @param pedTarget The target ped.
     * @param missionType The mission type (default is 0) (see [TaskVehicleMission](#\_0x659427E0EF36BCDE)).
     * @param speed The speed in m/s.
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     * @param radius The radius of when the task will be completed (default is -1.0f).
     * @param straightLineDist The distance before the vehicle will drive straight to the target (default is -1.0f).
     * @param DriveAgainstTraffic Whether the vehicle should drive against traffic (default is false).
     *
     * `TASK_VEHICLE_MISSION_PED_TARGET` (0x9454528DF15D657A)
     */
    taskVehicleMissionTarget(vehicle: Vehicle | number, pedTarget: Ped | number, missionType: number, speed: number, drivingStyle: number, radius: number, straightLineDist: number, DriveAgainstTraffic: boolean): this;
    /**
     * ```
     * Modes:
     * 0 - ignore heading
     * 1 - park forward
     * 2 - park backwards
     * Depending on the angle of approach, the vehicle can park at the specified heading or at its exact opposite (-180) angle.
     * Radius seems to define how close the vehicle has to be -after parking- to the position for this task considered completed. If the value is too small, the vehicle will try to park again until it's exactly where it should be. 20.0 Works well but lower values don't, like the radius is measured in centimeters or something.
     * ```
     *
     * `TASK_VEHICLE_PARK` (0x0F3E34E968EA374E)
     */
    taskVehiclePark(vehicle: Vehicle | number, coords: Vec3Like, heading: number, mode: number, radius: number, keepEngineOn: boolean): this;
    /**
     * `TASK_VEHICLE_SHOOT_AT_COORD` (0x5190796ED39C9B6D)
     */
    taskVehicleShootAtCoord(coords: Vec3Like, p4: number): this;
    /**
     * `TASK_VEHICLE_SHOOT_AT_PED` (0x10AB107B887214D8)
     */
    taskVehicleShootAtPed(target: Ped | number, p2: number): this;
    /**
     * Gives the vehicle a temporary action.
     *
     * **Note**: For migrating objects, a `CScriptEntityStateChangeEvent` will be sent over the network to let other clients know that this object is being given a temporary action. At the same time, temporary actions cannot be applied to clones/remote objects.
     *
     * ```cpp
     * enum eTempAction {
     *     TA_NONE = 0,
     *     TA_WAIT = 1,
     *     TA_UNUSED = 2,
     *     TA_BRAKE_REVERSE = 3,
     *     TA_HANDBRAKE_TURN_LEFT = 4,
     *     TA_HANDBRAKE_TURN_RIGHT = 5,
     *     TA_HANDBRAKE_UNTIL_TIME_ENDS = 6,
     *     TA_TURN_LEFT = 7,
     *     TA_TURN_RIGHT = 8,
     *     TA_ACCELERATE = 9,
     *     TA_TURN_LEFT = 10,
     *     TA_TURN_RIGHT = 11,
     *     TA_UNUSED_12 = 12,
     *     TA_TURN_LEFT_GO_REVERSE = 13,
     *     TA_TURN_RIGHT_GO_REVERSE = 14,
     *     TA_PLANE_FLY_UP = 15, // (crashes game if not in plane)
     *     TA_PLANE_FLY_STRAIGHT = 16, // (crashes game if not in plane)
     *     TA_PLANE_SHARP_LEFT = 17, // (crashes game if not in plane)
     *     TA_PLANE_SHARP_RIGHT = 18, // (crashes game if not in plane)
     *     TA_STRONG_BRAKE = 19,
     *     TA_TURN_LEFT_AND_STOP = 20,
     *     TA_TURN_RIGHT_AND_STOP = 21,
     *     TA_GO_IN_REVERSE = 22,
     *     TA_ACCELERATE_FAST = 23,
     *     TA_BRAKE_ACTION = 24,
     *     TA_HANDBRAKE_TURN_LEFT_MORE = 25,
     *     TA_HANDBRAKE_TURN_RIGHT_MORE = 26,
     *     TA_HANDBRAKE_BRAKE_STRAIGHT = 27,
     *     TA_BRAKE_STRONG_REVERSE_ACCELERATION = 28,
     *     TA_UNUSED_29 = 29,
     *     TA_PERFORMS_BURNOUT = 30,
     *     TA_REV_ENGINE = 31,
     *     TA_ACCELERATE_VERY_STRONG = 32,
     *     TA_SURFACE_IN_SUBMARINE = 33
     * [...]
     * @param vehicle The vehicle handle.
     * @param action The temporary action, see `eTempAction`.
     * @param time The time to run this temp action for, use `-1` for infinite. Time is in milliseconds.
     *
     * `TASK_VEHICLE_TEMP_ACTION` (0xC429DCEEB339E129)
     */
    taskVehicleTempAction(vehicle: Vehicle | number, action: TempAction | (number & {}), time: number): this;
    /**
     * Makes a ped wander/patrol around the specified area.
     *
     * The ped will continue to wander after getting distracted, but only if this additional task is temporary, ie. killing a target, after killing the target it will continue to wander around.
     *
     * Use `GetIsTaskActive(ped, 222)` to check if the ped is still wandering the area.
     * @param coords The X coordinate. / The Y coordinate / The Z coordinate
     * @param radius The radius of the area to wander around in
     * @param minimalLength The minimal length it will wander before waiting timeBetweenWalks seconds before continuing
     * @param timeBetweenWalks The length of time the ped will stand still/rest between walks
     *
     * `TASK_WANDER_IN_AREA` (0xE054346CA3A0F315)
     */
    taskWanderInArea(coords: Vec3Like, radius: number, minimalLength: number, timeBetweenWalks: number): this;
    /**
     * ```
     * Makes ped walk around the area.
     * set p1 to 10.0f and p2 to 10 if you want the ped to walk anywhere without a duration.
     * ```
     *
     * `TASK_WANDER_STANDARD` (0xBB9CE077274F6A1B)
     */
    taskWanderStandard(p1: number, p2: number): this;
    /**
     * This task warps a ped directly into a cover position closest to the specified point. This can be used to quickly place peds in strategic positions during gameplay.
     *
     * ```
     * NativeDB Introduced: 2545
     * ```
     * @param time Duration in milliseconds the ped should take to enter the cover.
     * @param canPeekAndAim If `true`, allows the ped to peek and aim while in cover.
     * @param forceInitialFacingDirection If `true`, forces the ped to face the initial direction when entering cover.
     * @param forceFaceLeft If `true`, forces the ped to face left relative to the cover position.
     * @param coverIndex The index of the cover point to warp the ped to. If `null`, the game will choose the nearest cover point.
     *
     * `TASK_WARP_PED_DIRECTLY_INTO_COVER` (0x6E01E9E8D89F8276)
     */
    taskWarpDirectlyIntoCover(time: number, canPeekAndAim: boolean, forceInitialFacingDirection: boolean, forceFaceLeft: boolean, coverIndex: number): this;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * Warp a ped into a vehicle.
     *
     * **Note**: It's better to use [`TASK_ENTER_VEHICLE`](#\_0xC20E50AA46D09CA8) with the flag "warp" flag instead of this native.
     * @param vehicle The target vehicle into which the ped will be warped.
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `TASK_WARP_PED_INTO_VEHICLE` (0x9A7D091411C5F684)
     */
    taskWarpIntoVehicle(vehicle: Vehicle | number, seatIndex: SeatPosition | (number & {})): this;
    /**
     * ```
     * NativeDB Added Parameter 5: Any p4
     * NativeDB Added Parameter 6: Any p5
     * ```
     *
     * `TASK_WRITHE` (0xCDDC2B77CE54AC6E)
     */
    taskWrithe(target: Ped | number, time: number, p3: number): this;
    /**
     * `GET_TENNIS_SWING_ANIM_COMPLETE` (0x17DF68D720AA77F8)
     */
    get tennisSwingAnimComplete(): boolean;
    /**
     * `GET_PED_TIME_OF_DEATH` (0x1E98817B311AE98A)
     */
    get timeOfDeath(): number;
    /**
     * ```
     * gets the network id of a ped
     * ```
     *
     * `PED_TO_NET` (0x0EDEC3C276198689)
     */
    toNet(): number;
    /**
     * `UNCUFF_PED` (0x67406F2C8F87FC4F)
     */
    uncuff(): this;
    /**
     * ```
     * gtaforums.com/topic/885580-ped-headshotmugshot-txd/
     * ```
     *
     * `UNREGISTER_PEDHEADSHOT` (0x96B1361D9B24C2FF)
     */
    static unregisterPedheadshot(id: number): void;
    /**
     * See [`SET_PED_HEAD_BLEND_DATA`](#\_0x9414E18B9434C2FE)
     *
     * `UPDATE_PED_HEAD_BLEND_DATA` (0x723538F61C647C5A)
     */
    updateHeadBlendData(shapeMix: number, skinMix: number, thirdMix: number): this;
    /**
     * `UPDATE_TASK_AIM_GUN_SCRIPTED_TARGET` (0x9724FB59A3E72AD0)
     */
    updateTaskAimGunScriptedTarget(p1: Ped | number, p2: number, p3: number, p4: number, p5: boolean): this;
    /**
     * `UPDATE_TASK_HANDS_UP_DURATION` (0xA98FCAFD7893C834)
     */
    updateTaskHandsUpDuration(duration: number): this;
    /**
     * `UPDATE_TASK_SWEEP_AIM_ENTITY` (0xE4973DBDBE6E44B3)
     */
    updateTaskSweepAimEntity(entity: Entity | number): this;
    /**
     * Allows script to trigger a sweetener footstep sound
     *
     * `USE_FOOTSTEP_SCRIPT_SWEETENERS` (0xBF4DC1784BE94DFA)
     */
    useFootstepScriptSweeteners(useSweetner: boolean, soundSetHash: number | string): this;
    /**
     * Current vehicle of the ped (nil when not in a vehicle).
     *
     * Retrieves the vehicle the specified ped is currently in, or the last vehicle they were in.
     *
     * `GET_VEHICLE_PED_IS_IN` (0x9A9112A0FE9A4713)
     */
    get vehicle(): Vehicle | undefined;
    /**
     * `GET_VEHICLE_PED_IS_ENTERING` (0xF92691AED837A5FC)
     */
    get vehicleIsEntering(): Vehicle | undefined;
    /**
     * `GET_VEHICLE_PED_IS_TRYING_TO_ENTER` (0x814FA8BE5449445D)
     */
    get vehicleIsTryingToEnter(): Vehicle | undefined;
    /**
     * ```
     * Gets ID of vehicle player using. It means it can get ID at any interaction with vehicle. Enter\exit for example. And that means it is faster than GET_VEHICLE_PED_IS_IN but less safe.
     * ```
     *
     * `GET_VEHICLE_PED_IS_USING` (0x6094AD011A2EA87D)
     */
    get vehicleIsUsing(): Vehicle | undefined;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `GET_PED_VISUAL_FIELD_CENTER_ANGLE` (0xEF2C71A32CAD5FBD)
     */
    get visualFieldCenterAngle(): number;
    /**
     * `SET_PED_VISUAL_FIELD_CENTER_ANGLE` (0x3B6405E8AB34A907)
     */
    set visualFieldCenterAngle(angle: number);
    /**
     * Verifies whether ped was eliminated through stealth.
     *
     * `WAS_PED_KILLED_BY_STEALTH` (0xF9800AA1A771B000)
     */
    get wasKilledByStealth(): boolean;
    /**
     * `WAS_PED_KILLED_BY_TAKEDOWN` (0x7F08E26039C7347C)
     */
    get wasKilledByTakedown(): boolean;
    /**
     * `WAS_PED_KNOCKED_OUT` (0x61767F73EACEED21)
     */
    get wasKnockedOut(): boolean;
    /**
     * ```
     * Despite this function's name, it simply returns whether the specified handle is a Ped.
     * ```
     *
     * `WAS_PED_SKELETON_UPDATED` (0x11B499C1E0FF8559)
     */
    get wasSkeletonUpdated(): boolean;
    /**
     * `GET_PED_WAYPOINT_PROGRESS` (0x2720AAA75001E094)
     */
    get waypointProgress(): number;
    /**
     * A getter for [SET_WEAPON_ANIMATION_OVERRIDE](#\_0x1055AC3A667F09D9).
     *
     * `GET_WEAPON_ANIMATION_OVERRIDE` (0x63ED2E7)
     */
    get weaponAnimationOverride(): number;
    /**
     * Changes the selected ped aiming animation style, you can find the list of animations below.
     *
     * These are stored in the `weaponanimations.meta` file located in `Grand Theft Auto V\update\update.rpf\common\data\ai\weaponanimations.meta`.
     *
     * For Lua, it's best if you send the animation using [compile-time jenkins](https://cookbook.fivem.net/2019/06/23/lua-support-for-compile-time-jenkins-hashes/) hashes to avoid overhead. An example is shown down below.
     *
     * ### Animations
     *
     * ```cpp
     * enum eWeaponAnimationOverrides {
     * 	Ballistic = 0x5534A626,
     * 	Default = 0xE4DF46D5,
     * 	Franklin = 0x44C24694,
     * 	Gang = 0xBC066B98,
     * 	Michael = 0x55932F38,
     * 	MP_F_Freemode = 0xACB10C83,
     * 	Trevor = 0x2737D5AC,
     * 	Hillbilly = 0x8503D409,
     * 	Gang1H = 0x724A7AB7,
     * 	FirstPerson = 0xEE38E8E0,
     * 	FirstPersonAiming = 0xC76297A3,
     * 	FirstPersonRNG = 0xA4FDD608,
     * 	FirstPersonScope = 0x28117C22,
     * 	FirstPersonMichael = 0xEAA2550B,
     * 	FirstPersonMichaelAiming = 0x3E6FF30F,
     * 	FirstPersonMichaelRNG = 0xB7A826C1,
     * 	FirstPersonMichaelScope = 0xC554CF97,
     * 	FirstPersonFranklin = 0xC407163A,
     * 	FirstPersonFranklinAiming = 0x3D4B7B03,
     * 	FirstPersonFranklinRNG = 0xBE79B0B4,
     * 	FirstPersonFranklinScope = 0xAFEA6593,
     * 	FirstPersonTrevor = 0xA65D5351,
     * 	FirstPersonTrevorAiming = 0xF9BE8ED9,
     * 	FirstPersonTrevorRNG = 0xD181ED09,
     * 	FirstPersonTrevorScope = 0x34A67D6D,
     * 	FirstPersonMPFemale = 0x8431583F,
     * 	Fat = 0xC531A409,
     * 	SuperFat = 0x529E5780,
     * 	Female = 0x6D155A1B,
     * 	GangFemale = 0x678ADF82,
     * [...]
     * @param animStyle The animation style to apply, passed as a hash.
     *
     * `SET_WEAPON_ANIMATION_OVERRIDE` (0x1055AC3A667F09D9)
     */
    set weaponAnimationOverride(animStyle: number | string);
    /**
     * REQUEST_ACTION_MODE_ASSET + HAS_ACTION_MODE_ASSET_LOADED
     *
     * `REQUEST_ACTION_MODE_ASSET` (0x290E2780BB7AA598)
     */
    static loadActionModeAssetAsync(asset: string, timeoutMs?: number): Promise<string>;
    /**
     * REQUEST_STEALTH_MODE_ASSET + HAS_STEALTH_MODE_ASSET_LOADED
     *
     * `REQUEST_STEALTH_MODE_ASSET` (0x2A0A62FCDEE16D4F)
     */
    static loadStealthModeAssetAsync(asset: string, timeoutMs?: number): Promise<string>;
    /** Raw version: immediate CREATE_PED. Does not load the model: undefined when it is not loaded, an error in debug mode. */
    static createRaw(model: ModelLike, position: Position, heading?: number, options?: PedCreateOptions): Ped | undefined;
    /** Loads the model, creates the ped, releases the model, then waits for `readyAsync()`. */
    static createAsync(model: ModelLike, position: Position, heading?: number, options?: PedCreateOptions): Promise<Ped>;
    /**
     * Creates a ped with a model taken at random from the ambient peds around (players left out), like `createAsync`.
     * Rejects when no ambient ped is around: CREATE_RANDOM_PED returns 0 in FiveM.
     */
    static createRandomAsync(position: Position, heading?: number, options?: PedCreateOptions): Promise<Ped>;
    /** Releases a headshot slot (UNREGISTER_PEDHEADSHOT). */
    static releaseHeadshot(id: number): void;
    /** The player controlling this ped, undefined for an NPC. */
    get player(): Player | undefined;
    /** Clothes one by one: `ped.clothes.top = 15`, `ped.clothes.list("top")`. */
    get clothes(): PedClothesProxy;
    /** Props one by one: `ped.props.hat = 12`, `ped.props.hat = false`. */
    get props(): PedPropsProxy;
    /** Face features and eye colour: `ped.face.noseWidth = 0.4`. */
    get face(): PedFaceProxy;
    /** Hair style and colours: `ped.hair.style = 12`, `ped.hair.color = 3`. */
    get hair(): PedHairProxy;
    /** Beard, eyebrows, makeup...: `ped.overlays.beard = { style: 3, color: 2 }`. */
    get overlays(): PedOverlaysProxy;
    /** Parents of a freemode ped: `ped.headBlend.shapeMix = 0.5`. */
    get headBlend(): PedHeadBlendProxy;
    /** Weapons: `ped.weapons.give("WEAPON_PISTOL", { ammo: 60 })`, `ped.weapons.current`. */
    get weapons(): PedWeaponsProxy;
    /** Tattoos: `ped.tattoos.add("mpbeach_overlays", "MP_Bea_M_Head_000")`. */
    get tattoos(): PedTattoosProxy;
    /**
     * Registers a headshot and waits until its texture is ready: resolves with the txd and the id; release the id with
     * `Ped.releaseHeadshot`. NUI: `https://nui-img/<txd>/<txd>`. There are 26 regular slots and 1 transparent one.
     */
    headshotAsync(transparent?: boolean, timeoutMs?: number): Promise<[txd: string, id: number]>;
    /**
     * Reads the outfit (clothes and props), by group (both when `groups` is undefined). Addon and DLC drawables are saved as
     * collection and local index: the outfit stays valid when the server clothing packs change.
     */
    getOutfit(groups?: PedOutfitGroup[]): PedOutfit;
    /**
     * Puts an outfit on: only the keys present are applied. Immediate, so the drawables may pop in for a few frames:
     * `setOutfitAsync` streams them first. This client must control the ped (error in debug mode otherwise).
     */
    setOutfit(outfit: PedOutfit): this;
    /** Takes control of the ped, streams the drawables of the outfit, then puts them on at once. */
    setOutfitAsync(outfit: PedOutfit, timeoutMs?: number): Promise<this>;
    /** Reads the appearance (head blend, face, head, hair, overlays, tattoos), by group (all when `groups` is undefined). */
    getAppearance(groups?: PedAppearanceGroup[]): PedAppearance;
    /**
     * Applies an appearance: only the groups and keys present, the head blend first. This client must control the ped
     * (error in debug mode otherwise).
     */
    setAppearance(appearance: PedAppearance): this;
    /** Takes control of the ped, then calls `setAppearance`. */
    setAppearanceAsync(appearance: PedAppearance, timeoutMs?: number): Promise<this>;
    /**
     * Loads the dictionary, plays the animation (TASK_PLAY_ANIM) and resolves once it has ended, or at once for a looped
     * one (flag 1). The dictionary is released afterwards.
     * ```ts
     * await ped.playAnimAsync("mp_common", "givetake1_a", { flag: 48 });
     * ```
     */
    playAnimAsync(dict: string, name: string, options?: PlayAnimOptions): Promise<this>;
    /** Resolves once the ped no longer runs a script task (GET_SCRIPT_TASK_STATUS returns 7). */
    waitForTaskAsync(task: string | number, timeoutMs?: number): Promise<this>;
    /** Clones the ped (CLONE_PED: model, clothes, appearance), then waits for `readyAsync()`. */
    cloneAsync(options?: PedCloneOptions): Promise<Ped>;
}
export interface VehicleCreateOptions extends CreateOptions {
    /** Default true. */
    networked?: boolean;
    /** Default true. */
    missionEntity?: boolean;
    /** SET_VEHICLE_ON_GROUND_PROPERLY after creation. */
    placeOnGround?: boolean;
}
export declare class Vehicle extends Entity {
    static of(h: number): Vehicle | undefined;
    static is(v: unknown): v is Vehicle;
    toString(): string;
    /**
     * Retrieves a static value representing the maximum drive force of specific a vehicle, including any vehicle mods. This value does not change dynamically during gameplay. This value provides an approximation and should be considered alongside other performance metrics like top speed for a more comprehensive understanding of the vehicle's capabilities.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `GET_VEHICLE_ACCELERATION` (0x5DD35C8D074E57AE)
     */
    get acceleration(): number;
    /**
     * ```
     * https://alloc8or.re/gta5/doc/enums/eVehicleMissionType.txt
     * ```
     *
     * `GET_ACTIVE_VEHICLE_MISSION_TYPE` (0x534AEBA6E5ED4CAB)
     */
    get activeMissionType(): number;
    /**
     * `ADD_VEHICLE_COMBAT_ANGLED_AVOIDANCE_AREA` (0x54B0F614960F4A5F)
     */
    static addCombatAngledAvoidanceArea(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): number;
    /**
     * ```
     * boneIndex is always chassis_dummy in the scripts. The x/y/z params are location relative to the chassis bone.
     * ```
     *
     * `ADD_VEHICLE_CREW_EMBLEM` (0x428BDCB9DA58DA53)
     */
    addCrewEmblem(ped: Ped | number, boneIndex: number, x1: number, x2: number, x3: number, y1: number, y2: number, y3: number, z1: number, z2: number, z3: number, scale: number, p13: number, alpha: number): boolean;
    /**
     * `ADD_VEHICLE_PHONE_EXPLOSIVE_DEVICE` (0x99AD4CCCB128CBC9)
     */
    addPhoneExplosiveDevice(): this;
    /**
     * `ADD_ROAD_NODE_SPEED_ZONE` (0x2CE544C68FB812A0)
     */
    static addRoadNodeSpeedZone(coords: Vec3Like, radius: number, speed: number, p5: boolean): number;
    /**
     * `ADD_VEHICLE_STUCK_CHECK_WITH_WARP` (0x2FA9923062DD396C)
     */
    static addStuckCheckWithWarp(p0: number, p1: number, p2: number, p3: boolean, p4: boolean, p5: boolean, p6: number): void;
    /**
     * `ADD_VEHICLE_UPSIDEDOWN_CHECK` (0xB72E26D81006005B)
     */
    addUpsidedownCheck(): this;
    /**
     * `GET_VEHICLE_ALARM_TIME_LEFT` (0xC62AAC98)
     */
    get alarmTimeLeft(): number;
    /**
     * `SET_VEHICLE_ALARM_TIME_LEFT` (0xC108EE6F)
     */
    set alarmTimeLeft(time: number);
    /**
     * This native it's a debug native. Won't do anything.
     *
     * `ALLOW_AMBIENT_VEHICLES_TO_AVOID_ADVERSE_CONDITIONS` (0xB264C4D2F2B0A78B)
     */
    allowAmbientVehiclesToAvoidAdverseConditions(): this;
    /**
     * ```
     * Appears to return false if any window is broken.
     * ```
     *
     * `ARE_ALL_VEHICLE_WINDOWS_INTACT` (0x11D862A3E977A9EF)
     */
    get areAllWindowsIntact(): boolean;
    /**
     * ```
     * Returns false if every seat is occupied.
     * ```
     *
     * `ARE_ANY_VEHICLE_SEATS_FREE` (0x2D34FC3BC4ADB780)
     */
    get areAnySeatsFree(): boolean;
    /**
     * Returns true when the bomb bay doors of this plane are open. False if they're closed.
     *
     * `ARE_BOMB_BAY_DOORS_OPEN` (0xD0917A423314BBA8)
     */
    get areBombBayDoorsOpen(): boolean;
    /**
     * Only used with the "akula" in the decompiled native scripts.
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `ARE_HELI_STUB_WINGS_DEPLOYED` (0xAEF12960FA943792)
     */
    get areHeliStubWingsDeployed(): boolean;
    /**
     * Returns whether the outrigger legs are deployed for the vehicle.
     * The Chernobog is one of the few vehicles with outrigger legs.
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `ARE_OUTRIGGER_LEGS_DEPLOYED` (0x3A9128352EAC9E85)
     */
    get areOutriggerLegsDeployed(): boolean;
    /**
     * Queries whether the control panels of a plane are intact. This native is used to determine the operational status of a plane's cockpit controls, which can affect the plane's flyability.
     * @param checkForZeroHealth If set to `true`, the native also checks if the plane's health is zero, indicating it is completely destroyed. If `false`, only the state of the control panels is considered.
     *
     * `ARE_PLANE_CONTROL_PANELS_INTACT` (0xF78F94D60248C737)
     */
    arePlaneControlPanelsIntact(checkForZeroHealth: boolean): boolean;
    /**
     * `ARE_PLANE_PROPELLERS_INTACT` (0x755D6D5267CBBD7E)
     */
    get arePlanePropellersIntact(): boolean;
    /**
     * `ARE_PLANE_WINGS_INTACT` (0x5991A01434CE9677)
     */
    get arePlaneWingsIntact(): boolean;
    /**
     * `ATTACH_CONTAINER_TO_HANDLER_FRAME` (0x6A98C2ECF57FA5D4)
     */
    attachContainerToHandlerFrame(container: Entity | number): this;
    /**
     * ```
     * Returns attached vehicle (Vehicle in parameter must be cargobob)
     * ```
     *
     * `GET_VEHICLE_ATTACHED_TO_CARGOBOB` (0x873B82D42AC2B9E5)
     */
    get attachedToCargobob(): Vehicle | undefined;
    /**
     * `ATTACH_ENTITY_TO_CARGOBOB` (0xA1DD82F3CCF9A01E)
     */
    attachEntityToCargobob(entity: Entity | number, p2: number, coords: Vec3Like): this;
    /**
     * @param trailer The trailer to attach the vehicle to
     * @param offset The offset of the vehicle
     * @param coords The coords of where you want the vehicle placed (must be an offset from the trailer itself)
     * @param rotation The rotation of where you want the vehicle placed
     * @param disableColls Should actually be a boolean, this will disable the collision between the vehicle you're attaching and the trailer
     *
     * `ATTACH_VEHICLE_ON_TO_TRAILER` (0x16B5E274BDE402F8)
     */
    attachOnToTrailer(trailer: Vehicle | number, offset: Vec3Like, coords: Vec3Like, rotation: Vec3Like, disableColls: number): this;
    /**
     * @param vehicle The vehicle that will be attached
     * @param vehicleBoneIndex A Vehicle bone the hook/magnet should attach to or -1 for none/default [GET_ENTITY_BONE_INDEX_BY_NAME](#\_0xFB71170B7E76ACBA)
     * @param coords hook/magnet Offset
     *
     * `ATTACH_VEHICLE_TO_CARGOBOB` (0x4127F1D84E347769)
     */
    attachToCargobob(vehicle: Vehicle | number, vehicleBoneIndex: number, coords: Vec3Like): this;
    /**
     * ```
     * HookOffset defines where the hook is attached. leave at 0 for default attachment.
     * ```
     *
     * `ATTACH_VEHICLE_TO_TOW_TRUCK` (0x29A16F8D621C4508)
     */
    attachToTowTruck(vehicle: Vehicle | number, rear: boolean, hookOffset: Vec3Like): this;
    /**
     * `ATTACH_VEHICLE_TO_TRAILER` (0x3C7D42D58F770B54)
     */
    attachToTrailer(trailer: Vehicle | number, radius: number): this;
    /**
     * Plays a siren blip from the vehicle when you double press the horn key.
     *
     * This only works on vehicles with sirens.
     *
     * `BLIP_SIREN` (0x1B9025BDA76822B6)
     */
    blipSiren(): this;
    /**
     * `GET_BOAT_BOOM_POSITION_RATIO` (0x6636C535F6CC2725)
     */
    get boatBoomPositionRatio(): number;
    /**
     * Sets the boat boom position for the `TR3` trailer.
     *
     * Ratio value is between `0.0` and `1.0`, where `0.0` is 90 degrees to the left of the boat, and `1.0` is just slightly to the right/back of the boat.
     *
     * To get the current boom position ratio, use [GET_BOAT_BOOM_POSITION_RATIO](#\_0x6636C535F6CC2725).
     * @param ratio A value between 0.0 (left) and 1.0 (back)
     *
     * `SET_BOAT_BOOM_POSITION_RATIO` (0xF488C566413B4232)
     */
    set boatBoomPositionRatio(ratio: number);
    /**
     * ```
     * Seems related to vehicle health, like the one in IV.
     * Max 1000, min 0.
     * Vehicle does not necessarily explode or become undrivable at 0.
     * ```
     *
     * `GET_VEHICLE_BODY_HEALTH` (0xF271147EB7B40F12)
     */
    get bodyHealth(): number;
    /**
     * ```
     * p2 often set to 1000.0 in the decompiled scripts.
     * ```
     *
     * `SET_VEHICLE_BODY_HEALTH` (0xB77D05AC8C78AADB)
     */
    set bodyHealth(value: number);
    /**
     * Gets the amount of bombs that this vehicle has. As far as I know, this does *not* impact vehicle weapons or the ammo of those weapons in any way, it is just a way to keep track of the amount of bombs in a specific plane.
     *
     * In decompiled scripts this is used to check if the vehicle has enough bombs before a bomb can be dropped (bombs are dropped by using [`_SHOOT_SINGLE_BULLET_BETWEEN_COORDS_WITH_EXTRA_PARAMS`](#\_0xBFE5756E7407064A)).
     *
     * Use [`_SET_AIRCRAFT_BOMB_COUNT`](#\_0xF4B2ED59DEB5D774) to set the amount of bombs on that vehicle.
     *
     * `GET_VEHICLE_BOMB_COUNT` (0xEA12BD130D7569A1)
     */
    get bombCount(): number;
    /**
     * Sets the amount of bombs that this vehicle has. As far as I know, this does *not* impact vehicle weapons or the ammo of those weapons in any way, it is just a way to keep track of the amount of bombs in a specific plane.
     *
     * In decompiled scripts this is used to deduct from or add to the count whenever bombs are dropped or purchased/restocked.
     *
     * Use [`_GET_AIRCRAFT_BOMB_COUNT`](#\_0xEA12BD130D7569A1) to get the amount of bombs on that vehicle.
     * @param bombCount The amount of bombs to set for this vehicle.
     *
     * `SET_VEHICLE_BOMB_COUNT` (0xF4B2ED59DEB5D774)
     */
    set bombCount(bombCount: number);
    /**
     * Break off vehicle wheel by index. The `leaveDebrisTrail` flag requires `putOnFire` to be true.
     * @param wheelIndex The wheel index.
     * @param leaveDebrisTrail Start "veh_debris_trail" ptfx.
     * @param deleteWheel True to delete wheel, otherwise detach.
     * @param unknownFlag Unknown flag.
     * @param putOnFire Set wheel on fire once detached.
     *
     * `BREAK_OFF_VEHICLE_WHEEL` (0xA274CADB)
     */
    breakOffWheel(wheelIndex: number, leaveDebrisTrail: boolean, deleteWheel: boolean, unknownFlag: boolean, putOnFire: boolean): this;
    /**
     * This native makes the vehicle stop immediately, as it happens when we enter a multiplayer garage.
     * @param distance The distance from the initial coords at which the vehicle should come to rest.
     * @param duration The length of time in seconds to hold the car at rest after stopping.
     * @param bControlVerticalVelocity `false` by default which allows gravity to act normally in the z direction. Enable this option to halt the vehicle's vertical velocity as well.
     *
     * `BRING_VEHICLE_TO_HALT` (0x260BE8F09E326A20)
     */
    bringToHalt(distance: number, duration: number, bControlVerticalVelocity: boolean): this;
    /**
     * `GET_VEHICLE_CAN_ACTIVATE_PARACHUTE` (0xA916396DF4154EE3)
     */
    get canActivateParachute(): boolean;
    /**
     * Checks if a boat can be anchored at its present position without possibly intersecting collision later.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `CAN_ANCHOR_BOAT_HERE` (0x26C10ECBDA5D043B)
     */
    get canAnchorBoatHere(): boolean;
    /**
     * Checks if a boat can be anchored at its present position, ignoring any players standing on the boat.
     *
     * ```
     * NativeDB Introduced: v678
     * ```
     *
     * `CAN_ANCHOR_BOAT_HERE_IGNORE_PLAYERS` (0x24F4121D07579880)
     */
    get canAnchorBoatHereIgnorePlayers(): boolean;
    /**
     * Determines whether the specified Cargobob can pick up a given entity.
     * @param entity The entity to be checked for pick-up.
     *
     * `CAN_CARGOBOB_PICK_UP_ENTITY` (0x2C1D8B3B19E517CC)
     */
    canCargobobPickUpEntity(entity: Entity | number): boolean;
    /**
     * ```
     * Returns true if the vehicle has the FLAG_JUMPING_CAR flag set.
     * ```
     *
     * `GET_CAN_VEHICLE_JUMP` (0x9078C0C5EF8C19E9)
     */
    get canJump(): boolean;
    /**
     * `CAN_VEHICLE_RECEIVE_CB_RADIO` (0x032A116663A4D5AC)
     */
    get canReceiveCbRadio(): boolean;
    /**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `CAN_SHUFFLE_SEAT` (0x30785D90C956BF35)
     */
    canShuffleSeat(seatIndex: SeatPosition | (number & {})): boolean;
    /**
     * Gets the position of the cargobob hook, in world coords.
     *
     * `GET_CARGOBOB_HOOK_POSITION` (0xCBDB9B923CACC92D)
     */
    get cargobobHookPosition(): Vector3;
    /**
     * `GET_VEHICLE_CAUSE_OF_DESTRUCTION` (0xE495D1EF4C91FD20)
     */
    get causeOfDestruction(): number;
    /**
     * A getter for [SET_VEHICLE_CHEAT_POWER_INCREASE](#\_0xB59E4BD37AE292DB).
     *
     * `GET_VEHICLE_CHEAT_POWER_INCREASE` (0xC3C93F28)
     */
    get cheatPowerIncrease(): number;
    /**
     * ```
     * <1.0 - Decreased torque
     * =1.0 - Default torque
     * >1.0 - Increased torque
     * Negative values will cause the vehicle to go backwards instead of forwards while accelerating.
     * value - is between 0.2 and 1.8 in the decompiled scripts.
     * This needs to be called every frame to take effect.
     * ```
     *
     * `SET_VEHICLE_CHEAT_POWER_INCREASE` (0xB59E4BD37AE292DB)
     */
    set cheatPowerIncrease(value: number);
    /**
     * ```
     * Returns an int
     * Vehicle Classes:
     * 0: Compacts
     * 1: Sedans
     * 2: SUVs
     * 3: Coupes
     * 4: Muscle
     * 5: Sports Classics
     * 6: Sports
     * 7: Super
     * 8: Motorcycles
     * 9: Off-road
     * 10: Industrial
     * 11: Utility
     * 12: Vans
     * 13: Cycles
     * 14: Boats
     * 15: Helicopters
     * 16: Planes
     * 17: Service
     * 18: Emergency
     * 19: Military
     * 20: Commercial
     * 21: Trains
     * 22: Open Wheel
     * char buffer[128];
     * std::sprintf(buffer, "VEH_CLASS_%i", VEHICLE::GET_VEHICLE_CLASS(vehicle));
     * char* className = UI::_GET_LABEL_TEXT(buffer);
     * ```
     *
     * `GET_VEHICLE_CLASS` (0x29439776AAA00A62)
     */
    get class(): number;
    /**
     * `CLEAR_VEHICLE_CUSTOM_PRIMARY_COLOUR` (0x55E1D2758F34E437)
     */
    clearCustomPrimaryColour(): this;
    /**
     * `CLEAR_VEHICLE_CUSTOM_SECONDARY_COLOUR` (0x5FFBDEEC3E8E2009)
     */
    clearCustomSecondaryColour(): this;
    /**
     * Removes the cargen area of interest and resumes normal cargen spawning.
     *
     * You can set the area of interest with [`SET_VEHICLE_GENERATOR_AREA_OF_INTEREST`](#\_0x9A75585FB2E54FAD)
     *
     * `CLEAR_VEHICLE_GENERATOR_AREA_OF_INTEREST` (0x0A436B8643716D14)
     */
    static clearGeneratorAreaOfInterest(): void;
    /**
     * `CLEAR_LAST_DRIVEN_VEHICLE` (0xE01903C47C7AC89E)
     */
    static clearLastDriven(): void;
    /**
     * ```
     * NativeDB Introduced: 3095
     * ```
     *
     * Resets or clears the nitrous system for a specified vehicle. You can check if a vehicle has nitrous with [`IS_NITROUS_ACTIVE`](#\_0x491E822B2C464FE4)
     *
     * `CLEAR_NITROUS` (0xC889AE921400E1ED)
     */
    clearNitrous(): this;
    /**
     * `CLEAR_VEHICLE_PHONE_EXPLOSIVE_DEVICE` (0xAA3F739ABDDCF21F)
     */
    static clearPhoneExplosiveDevice(): void;
    /**
     * `CLEAR_VEHICLE_ROUTE_HISTORY` (0x6D6AF961B72728AE)
     */
    clearRouteHistory(): this;
    /**
     * ```
     * CLEAR_*
     *
     * NativeDB Introduced: v1290
     * ```
     *
     * `CLEAR_VEHICLE_TASKS` (0xDBBC7A2432524127)
     */
    clearTasks(): this;
    /**
     * Removes vehicle xenon lights custom RGB color.
     *
     * `CLEAR_VEHICLE_XENON_LIGHTS_CUSTOM_COLOR` (0x2867ED8C)
     */
    clearXenonLightsCustomColor(): this;
    /**
     * `CLOSE_BOMB_BAY_DOORS` (0x3556041742A0DC74)
     */
    closeBombBayDoors(): this;
    /**
     * `GET_VEHICLE_CLUTCH` (0x1DAD4583)
     */
    get clutch(): number;
    /**
     * `SET_VEHICLE_CLUTCH` (0x2F70ACED)
     */
    set clutch(clutch: number);
    /**
     * `GET_VEHICLE_COLOUR_COMBINATION` (0x6A842D197F845D56)
     */
    get colourCombination(): number;
    /**
     * Sets the selected vehicle's colors to their default value (specific variant specified using the colorCombination parameter).
     *
     * Range of possible values for colorCombination is currently unknown, I couldn't find where these values are stored either (Disquse's guess was vehicles.meta but I haven't seen it in there.)
     * @param colorCombination One of the default color values of the vehicle.
     *
     * `SET_VEHICLE_COLOUR_COMBINATION` (0x33E8CD3322E2FE31)
     */
    set colourCombination(colorCombination: number);
    /**
     * ```
     * Works for vehicles with a retractable landing gear
     * landing gear states:
     * 0: Deployed
     * 1: Closing
     * 2: Opening
     * 3: Retracted
     * ```
     *
     * `CONTROL_LANDING_GEAR` (0xCFC8BE9A5E1FE575)
     */
    controlLandingGear(state: number): this;
    /**
     * Returns the convertible state of the specified vehicle.
     *
     * ```cpp
     * enum eRoofState {
     *     RAISED = 0,
     *     LOWERING = 1,
     *     LOWERED = 2,
     *     RAISING = 3,
     *     CLOSING_BOOT = 4,
     *     ROOF_STUCK_RAISED = 5,
     *     ROOF_STUCK_LOWERED = 6
     * }
     * ```
     *
     * `GET_CONVERTIBLE_ROOF_STATE` (0xF8C397922FC03F41)
     */
    get convertibleRoofState(): RoofState | (number & {});
    /**
     * Copies sourceVehicle's damage (broken bumpers, broken lights, etc.) to targetVehicle.
     * @param targetVehicle The target to paste the vehicle damage.
     *
     * `COPY_VEHICLE_DAMAGES` (0xE44A982368A4AF23)
     */
    copyDamages(targetVehicle: Vehicle | number): this;
    /**
     * Similar to [`_GET_AIRCRAFT_BOMB_COUNT`](#\_0xEA12BD130D7569A1), this gets the amount of countermeasures that are present on this vehicle.
     *
     * Use [`_SET_AIRCRAFT_COUNTERMEASURE_COUNT`](#\_0x9BDA23BF666F0855) to set the current amount.
     *
     * `GET_VEHICLE_COUNTERMEASURE_COUNT` (0xF846AA63DF56B804)
     */
    get countermeasureCount(): number;
    /**
     * Similar to [`_SET_AIRCRAFT_BOMB_COUNT`](#\_0xF4B2ED59DEB5D774), this sets the amount of countermeasures that are present on this vehicle.
     *
     * Use [`_GET_AIRCRAFT_COUNTERMEASURE_COUNT`](#\_0xF846AA63DF56B804) to get the current amount.
     * @param count The amount of countermeasures to set on this vehicle.
     *
     * `SET_VEHICLE_COUNTERMEASURE_COUNT` (0x9BDA23BF666F0855)
     */
    set countermeasureCount(count: number);
    /**
     * `CREATE_ITEMSET` (0x35AD299F50D91B24)
     */
    static createItemset(distri: boolean): Vehicle | undefined;
    /**
     * Train models must be [requested](#\_0x963D27A58DF860AC) before use. See trains.xml (located in `Grand Theft Auto V\update\update.rpf\common\data\levels\gta5\trains.xml`) for freight and metro variations.
     *
     * Model names to request can be found by searching `model_name` in the file.
     *
     * The `Lua` usage example provided down below has been provided in such way so users can test each and every train variation.
     *
     * ### Newly added parameters (seen in 2372 build)
     *
     * ```
     * NativeDB Added Parameter 6: BOOL isNetwork
     * NativeDB Added Parameter 7: BOOL netMissionEntity
     * ```
     *
     * *   **isNetwork**: Whether to create a network object for the train. If false, the train exists only locally.
     * *   **netMissionEntity**: Whether to register the train as pinned to the script host in the R\* network model.
     *
     * ### Train Models:
     *
     * *   freight
     *
     * ### Carriage Models:
     *
     * *   freightcar
     * *   freightcar2 (Added v2372)
     * *   freightcont1
     * *   freightcont2
     * *   freightgrain
     * *   metrotrain
     * *   tankercar
     *
     * ### Some train variations (default from trains.xml as of build 2372)
     *
     * *   17. Very long train and freight variation.
     * *   18. Freight train only.
     * *   26. Double metro train (with both models flipped opposite to each other). This used to be `25` before the 2802 build, it also used to be `24` before the 2372 build.
     * @param variation The variation id, these can range from 0 to 26 as of build 2802 (previously `0-25` in build 2372 and `0-24` before that).
     * @param coords Spawn coordinate component.
     * @param direction The direction in which the train will go (true or false)
     *
     * `CREATE_MISSION_TRAIN` (0x63C6CCA8E68AE8C8)
     */
    static createMissionTrain(variation: number, coords: Vec3Like, direction: boolean): Vehicle | undefined;
    /**
     * @param pedType See [`CREATE_PED`](#\_0xD49F9B0955C367DE)
     *
     * `CREATE_PED_INSIDE_VEHICLE` (0x7DD959874C1FD534)
     */
    createPedInside(pedType: number, modelHash: ModelLike, seat: SeatPosition | (number & {}), isNetwork: boolean, bScriptHostPed: boolean): Ped | undefined;
    /**
     * Drops the Hook/Magnet on a cargobob
     *
     * ```cpp
     * enum eCargobobHook
     * {
     * 	CARGOBOB_HOOK = 0,
     * 	CARGOBOB_MAGNET = 1,
     * };
     * ```
     *
     * `CREATE_PICK_UP_ROPE_FOR_CARGOBOB` (0x7BEB0C7A235F6F3B)
     */
    createPickUpRopeForCargobob(state: CargobobHook | (number & {})): this;
    /**
     * `CREATE_RANDOM_PED_AS_DRIVER` (0x9B62392B474F44A0)
     */
    createRandomPedAsDriver(returnHandle: boolean): Ped | undefined;
    /**
     * ```
     * Creates a script vehicle generator at the given coordinates. Most parameters after the model hash are unknown.
     * Parameters:
     * a/w/s - Generator position
     * heading - Generator heading
     * p4 - Unknown (always 5.0)
     * p5 - Unknown (always 3.0)
     * modelHash - Vehicle model hash
     * p7/8/9/10 - Unknown (always -1)
     * p11 - Unknown (usually TRUE, only one instance of FALSE)
     * p12/13 - Unknown (always FALSE)
     * p14 - Unknown (usally FALSE, only two instances of TRUE)
     * p15 - Unknown (always TRUE)
     * p16 - Unknown (always -1)
     * Vector3 coords = GET_ENTITY_COORDS(PLAYER_PED_ID(), 0);	CREATE_SCRIPT_VEHICLE_GENERATOR(coords.x, coords.y, coords.z, 1.0f, 5.0f, 3.0f, GET_HASH_KEY("adder"), -1. -1, -1, -1, -1, true, false, false, false, true, -1);
     * ```
     *
     * `CREATE_SCRIPT_VEHICLE_GENERATOR` (0x9DEF883114668116)
     */
    static createScriptGenerator(coords: Vec3Like, heading: number, p4: number, p5: number, modelHash: ModelLike, p7: number, p8: number, p9: number, p10: number, p11: boolean, p12: boolean, p13: boolean, p14: boolean, p15: boolean, p16: number): number;
    /**
     * `GET_VEHICLE_CURRENT_GEAR` (0xB4F4E566)
     */
    get currentGear(): number;
    /**
     * @param gear The gear you want the vehicle to use.
     *
     * `SET_VEHICLE_CURRENT_GEAR` (0x8923DD42)
     */
    set currentGear(gear: number);
    /**
     * `GET_CURRENT_PLAYBACK_FOR_VEHICLE` (0x42BC05C27A946054)
     */
    get currentPlayback(): number;
    /**
     * `GET_VEHICLE_CURRENT_RPM` (0xE7B12B54)
     */
    get currentRpm(): number;
    /**
     * `SET_VEHICLE_CURRENT_RPM` (0x2A01A8FC)
     */
    set currentRpm(rpm: number);
    /**
     * ```
     * Returns a float value between 0.0 and 3.0 related to its slipstream draft (boost/speedup).
     * GET_VEHICLE_*
     * ```
     *
     * `GET_VEHICLE_CURRENT_SLIPSTREAM_DRAFT` (0x36492C2F0D134C56)
     */
    get currentSlipstreamDraft(): number;
    /**
     * `GET_VEHICLE_DASHBOARD_SPEED` (0x9AAD420E)
     */
    get dashboardSpeed(): number;
    /**
     * `GET_VEHICLE_DEFAULT_HORN` (0x02165D55000219AC)
     */
    get defaultHorn(): number;
    /**
     * `GET_VEHICLE_DEFAULT_HORN_IGNORE_MODS` (0xACB5DCCA1EC76840)
     */
    get defaultHornIgnoreMods(): number;
    /**
     * ```
     * Deletes a vehicle.
     * The vehicle must be a mission entity to delete, so call this before deleting: SET_ENTITY_AS_MISSION_ENTITY(vehicle, true, true);
     * eg how to use:
     * SET_ENTITY_AS_MISSION_ENTITY(vehicle, true, true);
     * DELETE_VEHICLE(&vehicle);
     * Deletes the specified vehicle, then sets the handle pointed to by the pointer to NULL.
     * ```
     *
     * `DELETE_VEHICLE` (0xEA386986E786A54F)
     */
    delete(): void;
    /**
     * `DELETE_ALL_TRAINS` (0x736A718577F39C7D)
     */
    static deleteAllTrains(): void;
    /**
     * Used to delete mission trains created with [`CREATE_MISSION_TRAIN`](#\_0x63C6CCA8E68AE8C8).
     *
     * `DELETE_MISSION_TRAIN` (0x5B76B14AE875C795)
     */
    deleteMissionTrain(): this;
    /**
     * Removes a scripted vehicle generator.
     *
     * `DELETE_SCRIPT_VEHICLE_GENERATOR` (0x22102C9ABFCF125D)
     */
    static deleteScriptGenerator(vehicleGenerator: number): void;
    /**
     * `DETACH_CONTAINER_FROM_HANDLER_FRAME` (0x7C0043FDFF6436BC)
     */
    detachContainerFromHandlerFrame(): this;
    /**
     * Detaches the specified entity currently being carried by a Cargobob.
     * @param entity The entity to be detached.
     *
     * `DETACH_ENTITY_FROM_CARGOBOB` (0xAF03011701811146)
     */
    detachEntityFromCargobob(entity: Entity | number): number;
    /**
     * `DETACH_VEHICLE_FROM_ANY_CARGOBOB` (0xADF7BE450512C12F)
     */
    detachFromAnyCargobob(): boolean;
    /**
     * `DETACH_VEHICLE_FROM_ANY_TOW_TRUCK` (0xD0E9CE05A1E68CD8)
     */
    detachFromAnyTowTruck(): boolean;
    /**
     * `DETACH_VEHICLE_FROM_CARGOBOB` (0x0E21D3DF1051399D)
     */
    detachFromCargobob(vehicle: Vehicle | number): this;
    /**
     * ```
     * First two parameters swapped. Scripts verify that towTruck is the first parameter, not the second.
     * ```
     *
     * `DETACH_VEHICLE_FROM_TOW_TRUCK` (0xC2DB6B6708350ED8)
     */
    detachFromTowTruck(vehicle: Vehicle | number): this;
    /**
     * `DETACH_VEHICLE_FROM_TRAILER` (0x90532EDF0D2BDD86)
     */
    detachFromTrailer(): this;
    /**
     * `DETONATE_VEHICLE_PHONE_EXPLOSIVE_DEVICE` (0xEF49CF0270307CBE)
     */
    static detonatePhoneExplosiveDevice(): void;
    /**
     * A getter for [`SET_VEHICLE_DIRT_LEVEL`](#\_0x79D3B596FE44EE8B).
     *
     * `GET_VEHICLE_DIRT_LEVEL` (0x8F17BC8BA08DA62B)
     */
    get dirtLevel(): number;
    /**
     * Sets the dirt level of the passed vehicle.
     * @param dirtLevel A number between 0.0 and 15.0 representing the vehicles dirt level.
     *
     * `SET_VEHICLE_DIRT_LEVEL` (0x79D3B596FE44EE8B)
     */
    set dirtLevel(dirtLevel: number);
    /**
     * `DISABLE_INDIVIDUAL_PLANE_PROPELLER` (0x500873A45724C863)
     */
    disableIndividualPlanePropeller(propeller: number): this;
    /**
     * `DISABLE_VEHICLE_NEON_LIGHTS` (0x83F813570FF519DE)
     */
    disableNeonLights(toggle: boolean): this;
    /**
     * `DISABLE_PLANE_AILERON` (0x23428FC53C60919C)
     */
    disablePlaneAileron(p1: boolean, p2: boolean): this;
    /**
     * `DISABLE_VEHICLE_TURRET_MOVEMENT_THIS_FRAME` (0x32CAEDF24A583345)
     */
    disableTurretMovementThisFrame(): this;
    /**
     * ```
     * how does this work?
     * ```
     *
     * `DISABLE_VEHICLE_WEAPON` (0xF4FC6A6F67D8D856)
     */
    static disableWeapon(disabled: boolean, weaponHash: number | string, vehicle: Vehicle | number, owner: Ped | number): void;
    /**
     * Disables collision for this vehicle (maybe it also supports other entities, not sure).
     * Only world/building/fixed world objects will have their collisions disabled, props, peds, or any other entity still collides with the vehicle.
     *
     * [Example video](https://streamable.com/6n45d5)
     *
     * Not sure if there is a native (and if so, which one) that resets the collisions.
     *
     * `DISABLE_VEHICLE_WORLD_COLLISION` (0x75627043C6AA90AD)
     */
    disableWorldCollision(): this;
    /**
     * ```
     * Returns true if the vehicle has the FLAG_ALLOWS_RAPPEL flag set.
     * ```
     *
     * `DOES_VEHICLE_ALLOW_RAPPEL` (0x4E417C547182C84D)
     */
    get doesAllowRappel(): boolean;
    /**
     * ```
     * Returns true only when the magnet is active, will return false if the hook is active
     * ```
     *
     * `DOES_CARGOBOB_HAVE_PICKUP_MAGNET` (0x6E08BF5B3722BAC9)
     */
    get doesCargobobHavePickupMagnet(): boolean;
    /**
     * ```
     * Returns true only when the hook is active, will return false if the magnet is active
     * ```
     *
     * `DOES_CARGOBOB_HAVE_PICK_UP_ROPE` (0x1821D91AD4B56108)
     */
    get doesCargobobHavePickUpRope(): boolean;
    /**
     * `DOES_VEHICLE_EXIST_WITH_DECORATOR` (0x956B409B984D9BF7)
     */
    static doesExistWithDecorator(decorator: string): boolean;
    /**
     * ```
     * Checks via CVehicleModelInfo
     * ```
     *
     * `DOES_EXTRA_EXIST` (0x1262D55792428154)
     */
    doesExtraExist(extraId: number): boolean;
    /**
     * `DOES_VEHICLE_HAVE_CREW_EMBLEM` (0x060D935D3981A275)
     */
    doesHaveCrewEmblem(p1: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `DOES_VEHICLE_HAVE_LANDING_GEAR` (0xE43701C36CAFF1A4)
     */
    get doesHaveLandingGear(): boolean;
    /**
     * Determines whether a specific vehicle is equipped with a roof.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `DOES_VEHICLE_HAVE_ROOF` (0x8AC862B0B32C5B80)
     */
    get doesHaveRoof(): boolean;
    /**
     * Determines whether the specified vehicle is equipped with a searchlight.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `DOES_VEHICLE_HAVE_SEARCHLIGHT` (0x99015ED7DBEA5113)
     */
    get doesHaveSearchlight(): boolean;
    /**
     * ```
     * Maximum amount of vehicles with vehicle stuck check appears to be 16.
     * ```
     *
     * `DOES_VEHICLE_HAVE_STUCK_VEHICLE_CHECK` (0x57E4C39DE5EE8470)
     */
    get doesHaveStuckVehicleCheck(): boolean;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `GET_DOES_VEHICLE_HAVE_TOMBSTONE` (0x71AFB258CCED3A27)
     */
    get doesHaveTombstone(): boolean;
    /**
     * `DOES_VEHICLE_HAVE_WEAPONS` (0x25ECB9F8017D98E0)
     */
    get doesHaveWeapons(): boolean;
    /**
     * `DOES_SCRIPT_VEHICLE_GENERATOR_EXIST` (0xF6086BC836400876)
     */
    static doesScriptGeneratorExist(vehicleGenerator: number): boolean;
    /**
     * `DOES_TRAIN_STOP_AT_STATIONS` (0x77CC80DC)
     */
    get doesTrainStopAtStations(): boolean;
    /**
     * ```
     * Checks if vehicle tyre at index exists. Also returns false if tyre was removed.
     * ```
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `DOES_VEHICLE_TYRE_EXIST` (0x534E36D4DB9ECC5D)
     */
    doesTyreExist(tyreIndex: number): boolean;
    /**
     * Checks whether the vehicle consumes fuel. The check is done based on petrol tank volume and vehicle type. Bicycles and vehicles with petrol tank volume equal to zero (only bicycles by default) do not use fuel. All other vehicles do.
     *
     * You can customize petrol tank volume using [`SET_HANDLING_FLOAT`](#\_0x90DD01C)/[`SET_VEHICLE_HANDLING_FLOAT`](#\_0x488C86D2) natives with `fieldName` equal to `fPetrolTankVolume`.
     *
     * `DOES_VEHICLE_USE_FUEL` (0xEF30A696)
     */
    get doesUseFuel(): boolean;
    /**
     * `GET_VEHICLE_DOOR_LOCK_STATUS` (0x25BC98A59C2EA962)
     */
    get doorLockStatus(): number;
    /**
     * Gets a vehicle's multiplier used with a wheel's GET_VEHICLE_WHEEL_STEERING_ANGLE to determine the angle the wheel is rendered.
     *
     * `GET_VEHICLE_DRAWN_WHEEL_ANGLE_MULT` (0x21C1DA8E)
     */
    get drawnWheelAngleMult(): number;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `GET_DRIFT_TYRES_ENABLED` (0x2F5A72430E78C8D3)
     */
    get driftTyresEnabled(): boolean;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_DRIFT_TYRES_ENABLED` (0x5AC79C98C5C17F05)
     */
    set driftTyresEnabled(toggle: boolean);
    /**
     * `EJECT_JB700_ROOF` (0xE38CB9D7D39FDBCC)
     */
    ejectJb700Roof(coords: Vec3Like): this;
    /**
     * Will disable a plane or a helicopter's need to swerve around object in its heightmap when using TASK_PLANE_MISSION or other AI / Pilot behavior.  Will ensure plane flys directly to it's destination or die trying! This native does NOT need to be called every frame, but instead, just called once on the vehicle (NOT THE PED) you're trying to disable avoidance for!
     * @param avoidObstacles `true` / `false` to enable/disable heightmap obstacle avoidance respectively!
     *
     * `ENABLE_AIRCRAFT_OBSTACLE_AVOIDANCE` (0x8AA9180DE2FEDD45)
     */
    enableAircraftObstacleAvoidance(avoidObstacles: boolean): this;
    /**
     * Enable or disable exhaust pops on the given vehicle.
     * @param toggle Enables or disables exaust pops.
     *
     * `ENABLE_VEHICLE_EXHAUST_POPS` (0x2BE4BC731D039D5A)
     */
    enableExhaustPops(toggle: boolean): this;
    /**
     * @param enableFanbeltDamage Enables fanbelt damage
     *
     * `ENABLE_VEHICLE_FANBELT_DAMAGE` (0x1C073274E065C6D2)
     */
    enableFanbeltDamage(enableFanbeltDamage: boolean): this;
    /**
     * Enable or disable the plane stall warning sounds
     *
     * `ENABLE_STALL_WARNING_SOUNDS` (0xC15907D667F7CFB2)
     */
    enableStallWarningSounds(enable: boolean): this;
    /**
     * ```
     * Returns 1000.0 if the function is unable to get the address of the specified vehicle or if it's not a vehicle.
     * Minimum: -4000
     * Maximum: 1000
     * -4000: Engine is destroyed
     * 0 and below: Engine catches fire and health rapidly declines
     * 300: Engine is smoking and losing functionality
     * 1000: Engine is perfect
     * ```
     *
     * `GET_VEHICLE_ENGINE_HEALTH` (0xC45D23BAF168AAB8)
     */
    get engineHealth(): number;
    /**
     * ```
     * 1000 is max health
     * Begins leaking gas at around 650 health
     * -999.90002441406 appears to be minimum health, although nothing special occurs <- false statement
     * -------------------------
     * Minimum: -4000
     * Maximum: 1000
     * -4000: Engine is destroyed
     * 0 and below: Engine catches fire and health rapidly declines
     * 300: Engine is smoking and losing functionality
     * 1000: Engine is perfect
     * ```
     *
     * `SET_VEHICLE_ENGINE_HEALTH` (0x45F6D8EEF34ABEF1)
     */
    set engineHealth(health: number);
    /**
     * `GET_VEHICLE_ENGINE_TEMPERATURE` (0xF4F495CB)
     */
    get engineTemperature(): number;
    /**
     * `SET_VEHICLE_ENGINE_TEMPERATURE` (0x6C93C4A9)
     */
    set engineTemperature(temperature: number);
    /**
     * `GET_ENTITY_ATTACHED_TO_CARGOBOB` (0x99093F60746708CA)
     */
    get entityAttachedToCargobob(): Entity | undefined;
    /**
     * `GET_ENTITY_ATTACHED_TO_TOW_TRUCK` (0xEFEA18DCF10F8F75)
     */
    get entityAttachedToTowTruck(): Entity | undefined;
    /**
     * ```
     * formerly known as _GET_VEHICLE_PAINT_FADE
     * The result is a value from 0-1, where 0 is fresh paint.
     * ```
     *
     * `GET_VEHICLE_ENVEFF_SCALE` (0xA82819CAC9C4C403)
     */
    get enveffScale(): number;
    /**
     * Examples with a besra:
     *
     * *   [fade value `0.0`](https://i.imgur.com/DXNk63e.jpg)
     * *   [fade value `0.5`](https://i.imgur.com/2Vb35fq.jpg)
     * *   [fade value `1.0`](https://i.imgur.com/aa8cxaD.jpg)
     *
     * The parameter fade is a value from 0-1, where 0 is fresh paint.
     * @param fade The paint fade effect strength
     *
     * `SET_VEHICLE_ENVEFF_SCALE` (0x3AFDC536C3D01674)
     */
    set enveffScale(fade: number);
    /**
     * Retrieves a static value representing the estimated max speed of a specific vehicle, including any vehicle mods. This value does not change dynamically during gameplay.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `GET_VEHICLE_ESTIMATED_MAX_SPEED` (0x53AF99BAA671CA47)
     */
    get estimatedMaxSpeed(): number;
    /**
     * ```
     * Explodes a selected vehicle.
     * Vehicle vehicle = Vehicle you want to explode.
     * BOOL isAudible = If explosion makes a sound.
     * BOOL isInvisible = If the explosion is invisible or not.
     * First BOOL does not give any visual explosion, the vehicle just falls apart completely but slowly and starts to burn.
     * ```
     *
     * `EXPLODE_VEHICLE` (0xBA71116ADF5B514C)
     */
    explode(isAudible: boolean, isInvisible: boolean): this;
    /**
     * `NETWORK_EXPLODE_HELI` (0x2A5E0621DD815A9A)
     */
    explodeHeli(isAudible: boolean, isInvisible: boolean, netScriptEntityId: number): this;
    /**
     * `EXPLODE_VEHICLE_IN_CUTSCENE` (0x786A4EB67B01BF0B)
     */
    explodeInCutscene(p1: boolean): this;
    /**
     * See eWindowId declared in [`IS_VEHICLE_WINDOW_INTACT`](#\_0x46E571A0E20D01F1).
     *
     * This function is coded to not work on vehicles of type: `CBike`, `Bmx`, `CBoat`, `CTrain`, and `CSubmarine`.
     *
     * `FIX_VEHICLE_WINDOW` (0x772282EBEB95E682)
     */
    fixWindow(windowIndex: number): this;
    /**
     * `GET_VEHICLE_FLIGHT_NOZZLE_POSITION` (0xDA62027C8BDB326E)
     */
    get flightNozzlePosition(): number;
    /**
     * `SET_VEHICLE_FLIGHT_NOZZLE_POSITION` (0x30D779DE7C4F6DD3)
     */
    set flightNozzlePosition(angleRatio: number);
    /**
     * This native is used alongside with [`SET_VEHICLE_TYRE_BURST`](#\_0xEC6A202EE4960385).
     *
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * `FORCE_VEHICLE_ENGINE_SYNTH` (0xEB7D0E1FCC8FE17A)
     */
    forceEngineSynth(force: boolean): this;
    /**
     * ```
     * Often called after START_PLAYBACK_RECORDED_VEHICLE and SKIP_TIME_IN_PLAYBACK_RECORDED_VEHICLE; similar in use to FORCE_ENTITY_AI_AND_ANIMATION_UPDATE.
     * ```
     *
     * `FORCE_PLAYBACK_RECORDED_VEHICLE_UPDATE` (0x1F2E4E06DEA8992B)
     */
    forcePlaybackRecordedUpdate(p1: boolean): this;
    /**
     * Forces a submarine to maintain neutral buoyancy for a specified duration, preventing it from rising when unoccupied or without a driver.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     * @param time The duration in milliseconds for which to maintain neutral buoyancy.
     *
     * `FORCE_SUBMARINE_NEURTAL_BUOYANCY` (0xC67DB108A9ADE3BE)
     */
    forceSubmarineNeurtalBuoyancy(time: number): this;
    /**
     * `FORCE_SUBMARINE_SURFACE_MODE` (0x33506883545AC0DF)
     */
    forceSubmarineSurfaceMode(toggle: boolean): this;
    /**
     * This native sets the audio to the specific vehicle hash's audioNameHash.
     *
     * `FORCE_USE_AUDIO_GAME_OBJECT` (0x4F0C413926060B38)
     */
    forceUseAudioGameObject(gameObjectName: string): this;
    /**
     * `GET_VEHICLE_FUEL_LEVEL` (0x5F739BB8)
     */
    get fuelLevel(): number;
    /**
     * `SET_VEHICLE_FUEL_LEVEL` (0xBA970511)
     */
    set fuelLevel(level: number);
    /**
     * ```
     * NativeDB Introduced: v3095
     * ```
     *
     * Recharges the nitrous system of the specified vehicle to its maximum capacity. This action sets the nitrous charge duration to the maximum limit defined by previous settings applied through [`SET_OVERRIDE_NITROUS_LEVEL`](#\_0xC8E9B6B71B8E660D).
     *
     * `FULLY_CHARGE_NITROUS` (0x1A2BCC8C636F9226)
     */
    fullyChargeNitrous(): this;
    /**
     * `GET_ALL_VEHICLES` (0x9B8E1BF04B51F2E8)
     */
    static getAllVehicles(vehArray: number): [result: number, vehArray: number];
    /**
     * ```
     * Same call as VEHICLE::_0x0F3B4D4E43177236
     * ```
     *
     * `GET_BOAT_BOOM_POSITION_RATIO_2` (0xC1F981A6F74F0C23)
     */
    getBoatBoomPositionRatio2(p1: boolean): this;
    /**
     * `GET_BOAT_BOOM_POSITION_RATIO_3` (0x0F3B4D4E43177236)
     */
    getBoatBoomPositionRatio3(p1: boolean): this;
    /**
     * `GET_VEHICLE_CLASS_ESTIMATED_MAX_SPEED` (0x00C09F246ABEDD82)
     */
    static getClassEstimatedMaxSpeed(vehicleClass: number): number;
    /**
     * `GET_VEHICLE_CLASS_MAX_ACCELERATION` (0x2F83E7E45D9EA7AE)
     */
    static getClassMaxAcceleration(vehicleClass: number): number;
    /**
     * `GET_VEHICLE_CLASS_MAX_AGILITY` (0x4F930AD022D6DE3B)
     */
    static getClassMaxAgility(vehicleClass: number): number;
    /**
     * `GET_VEHICLE_CLASS_MAX_BRAKING` (0x4BF54C16EC8FEC03)
     */
    static getClassMaxBraking(vehicleClass: number): number;
    /**
     * `GET_VEHICLE_CLASS_MAX_TRACTION` (0xDBC86D85C5059461)
     */
    static getClassMaxTraction(vehicleClass: number): number;
    /**
     * ```
     * Example usage
     * VEHICLE::GET_CLOSEST_VEHICLE(x, y, z, radius, hash, unknown leave at 70)
     * x, y, z: Position to get closest vehicle to.
     * radius: Max radius to get a vehicle.
     * modelHash: Limit to vehicles with this model. 0 for any.
     * flags: The bitwise flags altering the function's behaviour.
     * Does not return police cars or helicopters.
     * It seems to return police cars for me, does not seem to return helicopters, planes or boats for some reason
     * Only returns non police cars and motorbikes with the flag set to 70 and modelHash to 0. ModelHash seems to always be 0 when not a modelHash in the scripts, as stated above.
     * These flags were found in the b617d scripts: 0,2,4,6,7,23,127,260,2146,2175,12294,16384,16386,20503,32768,67590,67711,98309,100359.
     * Converted to binary, each bit probably represents a flag as explained regarding another native here: gtaforums.com/topic/822314-guide-driving-styles
     * Conversion of found flags to binary: pastebin.com/kghNFkRi
     * At exactly 16384 which is 0100000000000000 in binary and 4000 in hexadecimal only planes are returned.
     * It's probably more convenient to use worldGetAllVehicles(int *arr, int arrSize) and check the shortest distance yourself and sort if you want by checking the vehicle type with for example VEHICLE::IS_THIS_MODEL_A_BOAT
     * -------------------------------------------------------------------------
     * Conclusion: This native is not worth trying to use. Use something like this instead: pastebin.com/xiFdXa7h
     * Use flag 127 to return police cars
     * ```
     *
     * `GET_CLOSEST_VEHICLE` (0xF73EB622C4F1689B)
     */
    static getClosest(coords: Vec3Like, radius: number, modelHash: ModelLike, flags: number): Vehicle | undefined;
    /**
     * See [`SET_VEHICLE_CUSTOM_PRIMARY_COLOUR`](#\_0x7141766F91D15BEA) and [`SET_VEHICLE_CUSTOM_SECONDARY_COLOUR`](#\_0x36CED73BFED89754).
     *
     * `GET_VEHICLE_COLOR` (0xF3CC740D36221548)
     */
    getColor(): [r_: number, g: number, b: number];
    /**
     * `GET_VEHICLE_COLOURS` (0xA19435F193E081AC)
     */
    getColours(): [colorPrimary: number, colorSecondary: number];
    /**
     * `GET_VEHICLE_CREW_EMBLEM_REQUEST_STATE` (0xFE26117A5841B2FF)
     */
    getCrewEmblemRequestState(p1: number): number;
    /**
     * `GET_VEHICLE_CUSTOM_PRIMARY_COLOUR` (0xB64CF2CCA9D95F52)
     */
    getCustomPrimaryColour(): [r_: number, g: number, b: number];
    /**
     * `GET_VEHICLE_CUSTOM_SECONDARY_COLOUR` (0x8389CD56CA8072DC)
     */
    getCustomSecondaryColour(): [r_: number, g: number, b: number];
    /**
     * `GET_VEHICLE_DASHBOARD_COLOR` (0xB7635E80A5C31BFF)
     */
    getDashboardColor(color: number): number;
    /**
     * ```
     * The only example I can find of this function in the scripts, is this:
     * struct _s = VEHICLE::GET_VEHICLE_DEFORMATION_AT_POS(rPtr((A_0) + 4), 1.21f, 6.15f, 0.3f);
     * -----------------------------------------------------------------------------------------------------------------------------------------
     * PC scripts:
     * v_5/*{3}*\/ = VEHICLE::GET_VEHICLE_DEFORMATION_AT_POS(a_0._f1, 1.21, 6.15, 0.3);
     * ```
     *
     * `GET_VEHICLE_DEFORMATION_AT_POS` (0x4EC6CFBC7B2E9536)
     */
    getDeformationAtPos(offset: Vec3Like): Vector3;
    /**
     * Checks the angle of the door mapped from 0.0 - 1.0 where 0.0 is fully closed and 1.0 is fully open.
     *
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     * @param doorIndex Index of door to check
     *
     * `GET_VEHICLE_DOOR_ANGLE_RATIO` (0xFE3F9C29F7B32BD5)
     */
    getDoorAngleRatio(doorIndex: number): number;
    /**
     * `GET_VEHICLE_DOORS_LOCKED_FOR_PLAYER` (0xF6AF6CB341349015)
     */
    getDoorsLockedForPlayer(player: Player | number): boolean;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `GET_ENTRY_POSITION_OF_DOOR` (0xC0572928C0ABFDA3)
     */
    getEntryPositionOfDoor(doorIndex: number): Vector3;
    /**
     * `GET_VEHICLE_EXTRA_COLOURS` (0x3BC4245933A166F7)
     */
    getExtraColours(): [pearlescentColor: number, wheelColor: number];
    /**
     * Gets vehicles gear ratio on choosen gear.
     * @param gear The vehicles gear you want to get.
     *
     * `GET_VEHICLE_GEAR_RATIO` (0x82E794B7)
     */
    getGearRatio(gear: number): number;
    /**
     * Returns the effective handling data of a vehicle as a floating-point value.
     * Example: `local fSteeringLock = GetVehicleHandlingFloat(vehicle, 'CHandlingData', 'fSteeringLock')`
     * @param class_ The handling class to get. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to get. These match the keys in `handling.meta`.
     *
     * `GET_VEHICLE_HANDLING_FLOAT` (0x642FC12F)
     */
    getHandlingFloat(class_: string, fieldName: string): number;
    /**
     * Returns the effective handling data of a vehicle as an integer value.
     * Example: `local modelFlags = GetVehicleHandlingInt(vehicle, 'CHandlingData', 'strModelFlags')`
     * @param class_ The handling class to get. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to get. These match the keys in `handling.meta`.
     *
     * `GET_VEHICLE_HANDLING_INT` (0x27396C75)
     */
    getHandlingInt(class_: string, fieldName: string): number;
    /**
     * Returns the effective handling data of a vehicle as a vector value.
     * Example: `local inertiaMultiplier = GetVehicleHandlingVector(vehicle, 'CHandlingData', 'vecInertiaMultiplier')`
     * @param class_ The handling class to get. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to get. These match the keys in `handling.meta`.
     *
     * `GET_VEHICLE_HANDLING_VECTOR` (0xFB341304)
     */
    getHandlingVector(class_: string, fieldName: string): Vector3;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `GET_HYDRAULIC_WHEEL_VALUE` (0x0BB5CBDDD0F25AE3)
     */
    getHydraulicWheelValue(wheelId: number): number;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `GET_VEHICLE_INDIVIDUAL_DOOR_LOCK_STATUS` (0xCA4AC3EAAE46EC7B)
     */
    getIndividualDoorLockStatus(doorIndex: number): number;
    /**
     * `GET_VEHICLE_INTERIOR_COLOR` (0x7D1464D472D32136)
     */
    getInteriorColor(color: number): number;
    /**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `GET_LAST_PED_IN_VEHICLE_SEAT` (0x83F969AA1EE2A664)
     */
    getLastPedInSeat(seatIndex: SeatPosition | (number & {})): Ped | undefined;
    /**
     * `GET_VEHICLE_LIGHTS_STATE` (0xB91B4C20085BD12F)
     */
    getLightsState(): [result: boolean, lightsOn: boolean, highbeamsOn: boolean];
    /**
     * ```
     * Second Param = LiveryIndex
     * example
     * int count = VEHICLE::GET_VEHICLE_LIVERY_COUNT(veh);
     * for (int i = 0; i < count; i++)
     * 	{
     * char* LiveryName = VEHICLE::GET_LIVERY_NAME(veh, i);
     * 	}
     * this example will work fine to fetch all names
     * for example for Sanchez we get
     * SANC_LV1
     * SANC_LV2
     * SANC_LV3
     * SANC_LV4
     * SANC_LV5
     * Use _GET_LABEL_TEXT, to get the localized livery name.
     * -----------
     * NOTE: You may need to set the vehicle's modKit to 0 by using this function: SET_VEHICLE_MOD_KIT() before getting the name, otherwise this native may return NULL.
     * dev-c.com/nativedb/func/info/1f2aa07f00b3217a
     * ```
     *
     * `GET_LIVERY_NAME` (0xB4C7A93837C91A1F)
     */
    getLiveryName(liveryIndex: number): string;
    /**
     * `GET_VEHICLE_LOCK_ON_TARGET` (0x8F5EBAB1F260CFCE)
     */
    getLockOnTarget(entity: Entity | number): [result: boolean, entity: Entity | undefined];
    /**
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `GET_VEHICLE_MOD` (0x772960298DA26FDB)
     */
    getMod(modType: VehicleModType | (number & {})): number;
    /**
     * `GET_VEHICLE_MOD_COLOR_1` (0xE8D65CA700C9A693)
     */
    getModColor1(): [paintType: number, color: number, pearlescentColor: number];
    /**
     * ```
     * returns a string which is the codename of the vehicle's currently selected primary color
     * p1 is always 0
     * ```
     *
     * `GET_VEHICLE_MOD_COLOR_1_NAME` (0xB45085B721EFD38C)
     */
    getModColor1Name(p1: boolean): string;
    /**
     * `GET_VEHICLE_MOD_COLOR_2` (0x81592BE4E3878728)
     */
    getModColor2(): [paintType: number, color: number];
    /**
     * ```
     * Can be used for IS_DLC_VEHICLE_MOD and _0xC098810437312FFF
     * ```
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `GET_VEHICLE_MOD_IDENTIFIER_HASH` (0x4593CF82AA179706)
     */
    getModIdentifierHash(modType: VehicleModType | (number & {}), modIndex: number): number;
    /**
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `GET_VEHICLE_MOD_MODIFIER_VALUE` (0x90A38E9838E0A8C1)
     */
    getModModifierValue(modType: VehicleModType | (number & {}), modIndex: number): number;
    /**
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `GET_MOD_SLOT_NAME` (0x51F0FEB9F6AE98C0)
     */
    getModSlotName(modType: VehicleModType | (number & {})): string;
    /**
     * ```
     * Returns the text label of a mod type for a given vehicle
     * Use _GET_LABEL_TEXT to get the part name in the game's language
     * ```
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `GET_MOD_TEXT_LABEL` (0x8935624F8C5592CC)
     */
    getModTextLabel(modType: VehicleModType | (number & {}), modValue: number): string;
    /**
     * ```
     * Only used for wheels(ModType = 23/24) Returns true if the wheels are custom wheels
     * ```
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `GET_VEHICLE_MOD_VARIATION` (0xB3924ECD70E095DC)
     */
    getModVariation(modType: VehicleModType | (number & {})): boolean;
    /**
     * Gets the color of the neon lights of the specified vehicle.
     *
     * See [`_SET_VEHICLE_NEON_LIGHTS_COLOUR`](#\_0x8E0A582209A62695) for more information
     *
     * `GET_VEHICLE_NEON_LIGHTS_COLOUR` (0x7619EEE8C886757F)
     */
    getNeonLightsColour(): [r_: number, g: number, b: number];
    /**
     * ```
     * paintType:
     * 0: Normal
     * 1: Metallic
     * 2: Pearl
     * 3: Matte
     * 4: Metal
     * 5: Chrome
     * ```
     *
     * `GET_NUM_MOD_COLORS` (0xA551BE18C11A476D)
     */
    static getNumModColors(paintType: number, p1: boolean): number;
    /**
     * ```
     * Returns how many possible mods a vehicle has for a given mod type
     * ```
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `GET_NUM_VEHICLE_MODS` (0xE38E9162A2500646)
     */
    getNumMods(modType: VehicleModType | (number & {})): number;
    /**
     * Gets the ped in the specified seat of the passed vehicle.
     *
     * If there is no ped in the seat, and the game considers the vehicle as ambient population, this will create a random occupant ped in the seat, which may be cleaned up by the game fairly soon if not marked as script-owned mission entity.
     *
     * **NativeDB Added Parameter 3**: BOOL p2 (uses a different GetOccupant function)
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `GET_PED_IN_VEHICLE_SEAT` (0xBB40DD2270B65366)
     */
    getPedInSeat(seatIndex: SeatPosition | (number & {})): Ped | undefined;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `GET_PED_USING_VEHICLE_DOOR` (0x218297BF0CFD853B)
     */
    getPedUsingDoor(doorIndex: number): Ped | undefined;
    /**
     * This native does no interpolation between pathpoints. The same position will be returned for all times up to the next pathpoint in the recording.
     *
     * See [`REQUEST_VEHICLE_RECORDING`](#\_0xAF514CABE74CBF15).
     *
     * `GET_POSITION_OF_VEHICLE_RECORDING_AT_TIME` (0xD242728AA6F0FBA2)
     */
    static getPositionOfRecordingAtTime(recording: number, time: number, script: string): Vector3;
    /**
     * `GET_POSITION_OF_VEHICLE_RECORDING_ID_AT_TIME` (0x92523B76657A517D)
     */
    static getPositionOfRecordingIdAtTime(id: number, time: number): Vector3;
    /**
     * `GET_RANDOM_VEHICLE_BACK_BUMPER_IN_SPHERE` (0xB50807EABE20A8DC)
     */
    static getRandomBackBumperInSphere(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): Vehicle | undefined;
    /**
     * `GET_RANDOM_VEHICLE_FRONT_BUMPER_IN_SPHERE` (0xC5574E0AEB86BA68)
     */
    static getRandomFrontBumperInSphere(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): Vehicle | undefined;
    /**
     * ```
     * Gets a random vehicle in a sphere at the specified position, of the specified radius.
     * x: The X-component of the position of the sphere.
     * y: The Y-component of the position of the sphere.
     * z: The Z-component of the position of the sphere.
     * radius: The radius of the sphere. Max is 9999.9004.
     * modelHash: The vehicle model to limit the selection to. Pass 0 for any model.
     * flags: The bitwise flags that modifies the behaviour of this function.
     * ```
     *
     * `GET_RANDOM_VEHICLE_IN_SPHERE` (0x386F6CE5BAF6091C)
     */
    static getRandomInSphere(coords: Vec3Like, radius: number, modelHash: ModelLike, flags: number): Vehicle | undefined;
    /**
     * ```
     * Not present in the retail version! It's just a nullsub.
     * p0 always true (except in one case)
     * p1 a random vehicle hash loaded in memory
     * successIndicator: 0 if success, -1 if failed
     * ```
     *
     * `GET_RANDOM_VEHICLE_MODEL_IN_MEMORY` (0x055BF0AC0C34F4FD)
     */
    static getRandomModelInMemory(p0: boolean): [modelHash: Model, successIndicator: number];
    /**
     * See [`REQUEST_VEHICLE_RECORDING`](#\_0xAF514CABE74CBF15).
     *
     * `GET_VEHICLE_RECORDING_ID` (0x21543C612379DB3C)
     */
    static getRecordingId(recording: number, script: string): number;
    /**
     * `GET_ROTATION_OF_VEHICLE_RECORDING_AT_TIME` (0x2058206FBE79A8AD)
     */
    static getRotationOfRecordingAtTime(recording: number, time: number, script: string): Vector3;
    /**
     * `GET_ROTATION_OF_VEHICLE_RECORDING_ID_AT_TIME` (0xF0F2103EFAF8CBA7)
     */
    static getRotationOfRecordingIdAtTime(id: number, time: number): Vector3;
    /**
     * ```
     * Outputs 2 Vector3's.
     * Scripts check if out2.x - out1.x > something.x
     * Could be suspension related, as in max suspension height and min suspension height, considering the natives location.
     * ```
     *
     * `GET_VEHICLE_SUSPENSION_BOUNDS` (0xDF7E3EEB29642C38)
     */
    getSuspensionBounds(): [out1: Vector3, out2: Vector3];
    /**
     * `GET_TOTAL_DURATION_OF_VEHICLE_RECORDING` (0x0E48D1C262390950)
     */
    static getTotalDurationOfRecording(recording: number, script: string): number;
    /**
     * `GET_TOTAL_DURATION_OF_VEHICLE_RECORDING_ID` (0x102D125411A7B6E6)
     */
    static getTotalDurationOfRecordingId(id: number): number;
    /**
     * ```
     * Gets the trailer of a vehicle and puts it into the trailer parameter.
     * ```
     *
     * `GET_VEHICLE_TRAILER_VEHICLE` (0x1CDD6BADC297830D)
     */
    getTrailerVehicle(trailer: Vehicle | number): [result: boolean, trailer: Vehicle | undefined];
    /**
     * ```
     * Corrected p1. it's basically the 'carriage/trailer number'. So if the train has 3 trailers you'd call the native once with a var or 3 times with 1, 2, 3.
     * ```
     *
     * `GET_TRAIN_CARRIAGE` (0x08AAFD0814722BC3)
     */
    getTrainCarriage(trailerNumber: number): Entity | undefined;
    /**
     * Gets the ratio that a door is open for on a train.
     * @param doorIndex Zero-based door index.
     *
     * `GET_TRAIN_DOOR_OPEN_RATIO` (0x40B16551)
     */
    getTrainDoorOpenRatio(doorIndex: number): number;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `GET_TYRE_HEALTH` (0x55EAB010FAEE9380)
     */
    getTyreHealth(wheelIndex: number): number;
    /**
     * `GET_VEHICLE_TYRE_SMOKE_COLOR` (0xB635392A4938B3C3)
     */
    getTyreSmokeColor(): [r_: number, g: number, b: number];
    /**
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `GET_TYRE_WEAR_MULTIPLIER` (0x6E387895952F4F71)
     */
    getTyreWearMultiplier(wheelIndex: number): number;
    /**
     * `GET_VEHICLE_WEAPON_CAPACITY` (0x8181CE2F25CB9BB7)
     */
    getWeaponCapacity(weaponIndex: number): number;
    /**
     * Gets brake pressure of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     * Normal values around 1.0f when braking.
     *
     * `GET_VEHICLE_WHEEL_BRAKE_PRESSURE` (0x70FE2EFF)
     */
    getWheelBrakePressure(wheelIndex: number): number;
    /**
     * Gets the flags of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `GET_VEHICLE_WHEEL_FLAGS` (0xC70FA0C7)
     */
    getWheelFlags(wheelIndex: number): number;
    /**
     * `GET_VEHICLE_WHEEL_HEALTH` (0x54A677F5)
     */
    getWheelHealth(wheelIndex: number): number;
    /**
     * Gets whether the wheel is powered.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     * This is a shortcut to a flag in GET_VEHICLE_WHEEL_FLAGS.
     *
     * `GET_VEHICLE_WHEEL_IS_POWERED` (0x3CCF1B49)
     */
    getWheelIsPowered(wheelIndex: number): boolean;
    /**
     * Gets power being sent to a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `GET_VEHICLE_WHEEL_POWER` (0xD203287)
     */
    getWheelPower(wheelIndex: number): number;
    /**
     * @param wheelIndex Index of wheel, 0-3.
     *
     * `GET_VEHICLE_WHEEL_RIM_COLLIDER_SIZE` (0xCEE21AB2)
     */
    getWheelRimColliderSize(wheelIndex: number): number;
    /**
     * Gets the rotation speed of a wheel.
     * This is used internally to calcuate GET_VEHICLE_WHEEL_SPEED.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `GET_VEHICLE_WHEEL_ROTATION_SPEED` (0xEA1859E5)
     */
    getWheelRotationSpeed(wheelIndex: number): number;
    /**
     * Gets speed of a wheel at the tyre.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `GET_VEHICLE_WHEEL_SPEED` (0x149C9DA0)
     */
    getWheelSpeed(wheelIndex: number): number;
    /**
     * Gets steering angle of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `GET_VEHICLE_WHEEL_STEERING_ANGLE` (0xA0867448)
     */
    getWheelSteeringAngle(wheelIndex: number): number;
    /**
     * @param wheelIndex Index of wheel, 0-3.
     *
     * `GET_VEHICLE_WHEEL_SURFACE_MATERIAL` (0xA7F04022)
     */
    getWheelSurfaceMaterial(wheelIndex: number): number;
    /**
     * Gets the current suspension compression of a wheel.
     * Returns a positive value. 0 means the suspension is fully extended, the wheel is off the ground.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `GET_VEHICLE_WHEEL_SUSPENSION_COMPRESSION` (0x2B48175B)
     */
    getWheelSuspensionCompression(wheelIndex: number): number;
    /**
     * @param wheelIndex Index of wheel, 0-3.
     *
     * `GET_VEHICLE_WHEEL_TIRE_COLLIDER_SIZE` (0xE0BA9FE6)
     */
    getWheelTireColliderSize(wheelIndex: number): number;
    /**
     * @param wheelIndex Index of wheel, 0-3.
     *
     * `GET_VEHICLE_WHEEL_TIRE_COLLIDER_WIDTH` (0xEF65929C)
     */
    getWheelTireColliderWidth(wheelIndex: number): number;
    /**
     * Gets the traction vector length of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `GET_VEHICLE_WHEEL_TRACTION_VECTOR_LENGTH` (0x3BCFEE14)
     */
    getWheelTractionVectorLength(wheelIndex: number): number;
    /**
     * Returns the offset of the specified wheel relative to the wheel's axle center.
     *
     * `GET_VEHICLE_WHEEL_X_OFFSET` (0xCC90CBCA)
     */
    getWheelXOffset(wheelIndex: number): number;
    /**
     * `GET_VEHICLE_WHEEL_Y_ROTATION` (0x2EA4AFFE)
     */
    getWheelYRotation(wheelIndex: number): number;
    /**
     * Returns vehicle xenon lights custom RGB color values. Do note this native doesn't return non-RGB colors that was set with [\_SET_VEHICLE_XENON_LIGHTS_COLOR](#\_0xE41033B25D003A07).
     *
     * `GET_VEHICLE_XENON_LIGHTS_CUSTOM_COLOR` (0xC715F730)
     */
    getXenonLightsCustomColor(): [result: boolean, red: number, green: number, blue: number];
    /**
     * `GET_VEHICLE_GRAVITY_AMOUNT` (0xB48A1292)
     */
    get gravityAmount(): number;
    /**
     * `SET_VEHICLE_GRAVITY_AMOUNT` (0x1A963E58)
     */
    set gravityAmount(gravity: number);
    /**
     * `GET_VEHICLE_HANDBRAKE` (0x483B013C)
     */
    get handbrake(): boolean;
    /**
     * `SET_VEHICLE_HANDBRAKE` (0x684785568EF26A22)
     */
    set handbrake(toggle: boolean);
    /**
     * `HAS_VEHICLE_ASSET_LOADED` (0x1BBE0523B8DB9A21)
     */
    static hasAssetLoaded(vehicleAsset: number): boolean;
    /**
     * ```
     * HAS_*
     * ```
     *
     * `HAS_FILLED_VEHICLE_POPULATION` (0x91D6DD290888CBAB)
     */
    static get hasFilledPopulation(): boolean;
    /**
     * **Note**: Flags are not the same based on your `gamebuild`. Please see [here](https://docs.fivem.net/docs/game-references/vehicle-references/vehicle-flags) to see a complete list of all vehicle flags.
     *
     * Get vehicle.meta flag by index. Useful examples include `FLAG_LAW_ENFORCEMENT` (31), `FLAG_RICH_CAR` (36), `FLAG_IS_ELECTRIC` (43), `FLAG_IS_OFFROAD_VEHICLE` (48).
     * @param flagIndex Flag index.
     *
     * `GET_VEHICLE_HAS_FLAG` (0xD85C9F57)
     */
    hasFlag(flagIndex: number): boolean;
    /**
     * `GET_VEHICLE_HAS_KERS` (0x50634E348C8D44EF)
     */
    get hasKers(): boolean;
    /**
     * `GET_VEHICLE_HAS_PARACHUTE` (0xBC9CFF381338CB4F)
     */
    get hasParachute(): boolean;
    /**
     * `HAS_VEHICLE_PHONE_EXPLOSIVE_DEVICE` (0x6ADAABD3068C5235)
     */
    static get hasPhoneExplosiveDevice(): boolean;
    /**
     * `HAS_PRELOAD_MODS_FINISHED` (0x06F43E5175EB6D96)
     */
    static hasPreloadModsFinished(p0: number): boolean;
    /**
     * `HAS_VEHICLE_RECORDING_BEEN_LOADED` (0x300D614A4C785FC4)
     */
    static hasRecordingBeenLoaded(recording: number, script: string): boolean;
    /**
     * `GET_HAS_RETRACTABLE_WHEELS` (0xDCA174A42133F08C)
     */
    get hasRetractableWheels(): boolean;
    /**
     * `GET_HAS_ROCKET_BOOST` (0x36D782F68B309BDA)
     */
    get hasRocketBoost(): boolean;
    /**
     * `HAVE_VEHICLE_MODS_STREAMED_IN` (0x9A83F5F9963775EF)
     */
    haveModsStreamedIn(): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: float maxEngineHealth
     * NativeDB Added Parameter 3: float maxPetrolTankHealth
     * NativeDB Added Parameter 4: float maxBodyHealth
     * NativeDB Added Parameter 5: float maxMainRotorHealth
     * NativeDB Added Parameter 6: float maxTailRotorHealth
     * NativeDB Added Parameter 7: float maxUnkHealth
     * ```
     *
     * `GET_VEHICLE_HEALTH_PERCENTAGE` (0xB8EF61207C2393A9)
     */
    get healthPercentage(): number;
    /**
     * ```
     * Max 1000.
     * At 0 the main rotor will stall.
     * ```
     *
     * `GET_HELI_MAIN_ROTOR_HEALTH` (0xE4CB7541F413D2C5)
     */
    get heliMainRotorHealth(): number;
    /**
     * `SET_HELI_MAIN_ROTOR_HEALTH` (0x4056EA1105F5ABD7)
     */
    set heliMainRotorHealth(health: number);
    /**
     * ```
     * Max 1000.
     * At -100 both helicopter rotors will stall.
     * ```
     *
     * `GET_HELI_TAIL_BOOM_HEALTH` (0xAC51915D27E4A5F7)
     */
    get heliTailBoomHealth(): number;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `GET_HELI_TAIL_ROTOR_HEALTH` (0xAE8CE82A4219AC8C)
     */
    get heliTailRotorHealth(): number;
    /**
     * `SET_HELI_TAIL_ROTOR_HEALTH` (0xFE205F38AAA58E5B)
     */
    set heliTailRotorHealth(health: number);
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `HIDE_VEHICLE_TOMBSTONE` (0xAE71FB656C600587)
     */
    hideTombstone(toggle: boolean): this;
    /**
     * `GET_VEHICLE_HIGH_GEAR` (0xF1D1D689)
     */
    get highGear(): number;
    /**
     * `SET_VEHICLE_HIGH_GEAR` (0x20B1B3E6)
     */
    set highGear(gear: number);
    /**
     * ```
     * Returns a value depending on the lock-on state of vehicle weapons.
     * 0: not locked on
     * 1: locking on
     * 2: locked on
     * ```
     *
     * `GET_VEHICLE_HOMING_LOCKON_STATE` (0xE6B0E8CFC3633BF0)
     */
    get homingLockonState(): number;
    /**
     * ```
     * NativeDB Introduced: v1365
     * ```
     *
     * `GET_VEHICLE_HORN_SOUND_INDEX` (0xD53F3A29BCE2580E)
     */
    get hornSoundIndex(): number;
    /**
     * Gets the vehicle indicator light state. 0 = off, 1 = left, 2 = right, 3 = both
     *
     * `GET_VEHICLE_INDICATOR_LIGHTS` (0x83070354)
     */
    get indicatorLights(): number;
    /**
     * `INSTANTLY_FILL_VEHICLE_POPULATION` (0x48ADC8A773564670)
     */
    static instantlyFillPopulation(): void;
    /**
     * Determines if a vehicle is a convertible with an animatable roof. This native checks if the specified vehicle model features a convertible roof that can be lowered or raised through an animation.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param checkRoofExtras When set to `false`, the native checks only for vehicles with an animatable convertible roof. Set to `true` to include additional checks for vehicles that might have a non-animatable roof (i.e., using vehicle extras)
     *
     * `IS_VEHICLE_A_CONVERTIBLE` (0x52F357A30698BCCE)
     */
    isAConvertible(checkRoofExtras: boolean): boolean;
    /**
     * `IS_VEHICLE_ALARM_ACTIVATED` (0x4319E335B71FFF34)
     */
    get isAlarmActivated(): boolean;
    /**
     * `IS_VEHICLE_ALARM_SET` (0xDC921211)
     */
    get isAlarmSet(): boolean;
    /**
     * `IS_ANY_ENTITY_ATTACHED_TO_HANDLER_FRAME` (0x62CA17B74C435651)
     */
    get isAnyEntityAttachedToHandlerFrame(): boolean;
    /**
     * `IS_ANY_VEHICLE_NEAR_POINT` (0x61E1DD6125A3EEE6)
     */
    static isAnyNearPoint(coords: Vec3Like, radius: number): boolean;
    /**
     * `IS_ANY_PED_RAPPELLING_FROM_HELI` (0x291E373D483E7EE7)
     */
    get isAnyPedRappellingFromHeli(): boolean;
    /**
     * `IS_VEHICLE_ATTACHED_TO_CARGOBOB` (0xD40148F22E81A1D9)
     */
    isAttachedToCargobob(vehicleAttached: Vehicle | number): boolean;
    /**
     * ```
     * Scripts verify that towTruck is the first parameter, not the second.
     * ```
     *
     * `IS_VEHICLE_ATTACHED_TO_TOW_TRUCK` (0x146DF9EC4C4B9FD4)
     */
    isAttachedToTowTruck(vehicle: Vehicle | number): boolean;
    /**
     * `IS_VEHICLE_ATTACHED_TO_TRAILER` (0xE7CF3C4F9F489F0C)
     */
    get isAttachedToTrailer(): boolean;
    /**
     * `IS_VEHICLE_AUDIBLY_DAMAGED` (0x5DB8010EE71FDEF2)
     */
    get isAudiblyDamaged(): boolean;
    /**
     * ```
     * Returns true if vehicle is halted by BRING_VEHICLE_TO_HALT
     * _IS_VEHICLE_*
     * ```
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `IS_VEHICLE_BEING_HALTED` (0xC69BB1D832A710EF)
     */
    get isBeingHalted(): boolean;
    /**
     * `IS_BIG_VEHICLE` (0x9F243D3919F442FE)
     */
    get isBig(): boolean;
    /**
     * Checks if a boat is currently anchored.
     *
     * This native is a getter for [SET_BOAT_ANCHOR](#\_0x75DBEC174AEEAD10).
     *
     * ```
     * NativeDB Introduced: v573
     * ```
     *
     * `IS_BOAT_ANCHORED` (0xB0AD1238A709B1A2)
     */
    get isBoatAnchored(): boolean;
    /**
     * Checks whether the specified boat vehicle is capsized, meaning it has overturned or is upside down in the water.
     *
     * `GET_IS_BOAT_CAPSIZED` (0xBA91D045575699AD)
     */
    get isBoatCapsized(): boolean;
    /**
     * `IS_VEHICLE_BUMPER_BOUNCING` (0x27B926779DEB502D)
     */
    isBumperBouncing(frontBumper: boolean): boolean;
    /**
     * `IS_VEHICLE_BUMPER_BROKEN_OFF` (0x468056A6BB6F3846)
     */
    isBumperBrokenOff(front: boolean): boolean;
    /**
     * ```
     * Usage:
     * public bool isCopInRange(Vector3 Location, float Range)
     *         {
     *             return Function.Call<bool>(Hash.IS_COP_PED_IN_AREA_3D, Location.X - Range, Location.Y - Range, Location.Z - Range, Location.X + Range, Location.Y + Range, Location.Z + Range);
     *         }
     * ```
     *
     * `IS_COP_VEHICLE_IN_AREA_3D` (0x7EEF65D5F153E26A)
     */
    static isCopInArea3d(x1: number, x2: number, y1: number, y2: number, z1: number, z2: number): boolean;
    /**
     * ```
     * Appears to return true if the vehicle has any damage, including cosmetically.
     * GET_*
     * ```
     *
     * `IS_VEHICLE_DAMAGED` (0xBCDC5017D3CE1E9E)
     */
    get isDamaged(): boolean;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `IS_VEHICLE_DOOR_DAMAGED` (0xB8E181E559464527)
     */
    isDoorDamaged(doorID: number): boolean;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     * @param doorIndex The index of the door to check.
     *
     * `IS_VEHICLE_DOOR_FULLY_OPEN` (0x3E933CFF7B111C22)
     */
    isDoorFullyOpen(doorIndex: number): boolean;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `GET_IS_DOOR_VALID` (0x645F4B6E8499F632)
     */
    isDoorValid(doorIndex: number): boolean;
    /**
     * ```
     * p1 is always 0 in the scripts.
     * p1 = check if vehicle is on fire
     * ```
     *
     * `IS_VEHICLE_DRIVEABLE` (0x4C241E39B23DF959)
     */
    isDriveable(isOnFireCheck: boolean): boolean;
    /**
     * ```
     * Returns whether this vehicle is currently disabled by an EMP mine.
     *
     * NativeDB Introduced: v1604
     * ```
     *
     * `GET_IS_VEHICLE_EMP_DISABLED` (0x0506ED94363AD905)
     */
    get isEmpDisabled(): boolean;
    /**
     * Only ever used once in decompiled scripts: **am_pi_menu**:
     * Returns true if the engine is on fire, or if the vehicle engine health is < 0 and it **has been** on fire.
     *
     * It sometimes doesn't return true when the vehicle engine has been on fire, and has since been fixed. I'm not really sure what the exact conditions are.
     *
     * This usually returns true even if there are no visible flames yet (engine health > 0). However if you monitor engine health you'll see that it starts decreasing as soon as this returns true.
     *
     * `IS_VEHICLE_ENGINE_ON_FIRE` (0xEC69ADF931AAE0C3)
     */
    get isEngineOnFire(): boolean;
    /**
     * ```
     * Returns true when in a vehicle, false whilst entering/exiting.
     * ```
     *
     * `GET_IS_VEHICLE_ENGINE_RUNNING` (0xAE31E7DF9B5B132E)
     */
    get isEngineRunning(): boolean;
    /**
     * `IS_VEHICLE_ENGINE_STARTING` (0xBB340D04)
     */
    get isEngineStarting(): boolean;
    /**
     * `IS_ENTITY_ATTACHED_TO_HANDLER_FRAME` (0x57715966069157AD)
     */
    isEntityAttachedToHandlerFrame(entity: Entity | number): boolean;
    /**
     * `IS_VEHICLE_EXTRA_TURNED_ON` (0xD2E6822DBFD6C8BD)
     */
    isExtraTurnedOn(extraId: number): boolean;
    /**
     * `IS_HANDLER_FRAME_ABOVE_CONTAINER` (0x89D630CF5EA96D23)
     */
    isHandlerFrameAboveContainer(container: Entity | number): boolean;
    /**
     * `IS_HELI_LANDING_AREA_BLOCKED` (0x634148744F385576)
     */
    get isHeliLandingAreaBlocked(): boolean;
    /**
     * `IS_HELI_PART_BROKEN` (0xBC74B4BE25EB6C8A)
     */
    isHeliPartBroken(p1: boolean, p2: boolean, p3: boolean): boolean;
    /**
     * `IS_VEHICLE_HIGH_DETAIL` (0x1F25887F3C104278)
     */
    get isHighDetail(): boolean;
    /**
     * `IS_HORN_ACTIVE` (0x9D6BFC12B05C6121)
     */
    get isHornActive(): boolean;
    /**
     * ```
     * Returns whether the specified vehicle is currently in a burnout.
     * vb.net
     * Public Function isVehicleInBurnout(vh As Vehicle) As Boolean
     *         Return Native.Function.Call(Of Boolean)(Hash.IS_VEHICLE_IN_BURNOUT, vh)
     *     End Function
     * ```
     *
     * `IS_VEHICLE_IN_BURNOUT` (0x1297A88E081430EB)
     */
    get isInBurnout(): boolean;
    /**
     * ```
     * garageName example "Michael - Beverly Hills"
     * ```
     *
     * `IS_VEHICLE_IN_GARAGE_AREA` (0xCEE4490CD57BB3C2)
     */
    static isInGarageArea(garageName: string, vehicle: Vehicle | number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `IS_VEHICLE_IN_SUBMARINE_MODE` (0xA77DC70BD689A1E5)
     */
    get isInSubmarineMode(): boolean;
    /**
     * `IS_VEHICLE_INTERIOR_LIGHT_ON` (0xA411F72C)
     */
    get isInteriorLightOn(): boolean;
    /**
     * ```
     * From the driver's perspective, is the left headlight broken.
     * ```
     *
     * `GET_IS_LEFT_VEHICLE_HEADLIGHT_DAMAGED` (0x5EF77C9ADD3B11A3)
     */
    get isLeftHeadlightDamaged(): boolean;
    /**
     * Returns whether the specified vehicle is designated as a mercenary vehicle
     *
     * `GET_VEHICLE_IS_MERCENARY` (0xD4C4642CB7F50B5D)
     */
    get isMercenary(): boolean;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `IS_MISSION_TRAIN` (0xAD464F2E18836BFC)
     */
    get isMissionTrain(): boolean;
    /**
     * `IS_VEHICLE_MODEL` (0x423E8DE37D934D89)
     */
    isModel(model: ModelLike): boolean;
    /**
     * ```
     * mpsum2_g9ec
     * ```
     *
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `IS_VEHICLE_MOD_HSW_EXCLUSIVE` (0x00834EAC4A96E010)
     */
    isModHswExclusive(modType: number, modIndex: number): boolean;
    /**
     * `IS_VEHICLE_NEEDS_TO_BE_HOTWIRED` (0xF9933BF4)
     */
    get isNeedsToBeHotwired(): boolean;
    /**
     * ```
     * indices:
     * 0 = Left
     * 1 = Right
     * 2 = Front
     * 3 = Back
     * ```
     *
     * `IS_VEHICLE_NEON_LIGHT_ENABLED` (0x8C4B92553E4766A5)
     */
    isNeonLightEnabled(index: number): boolean;
    /**
     * ```
     * NativeDB Introduced: 3095
     * ```
     *
     * Determines if the nitrous is currently activated in the specified vehicle.
     *
     * `IS_NITROUS_ACTIVE` (0x491E822B2C464FE4)
     */
    get isNitrousActive(): boolean;
    /**
     * ```
     * Public Function isVehicleOnAllWheels(vh As Vehicle) As Boolean
     * Return Native.Function.Call(Of Boolean)(Hash.IS_VEHICLE_ON_ALL_WHEELS, vh)
     * 		    End Function
     * ```
     *
     * `IS_VEHICLE_ON_ALL_WHEELS` (0xB104CD1BABF302E2)
     */
    get isOnAllWheels(): boolean;
    /**
     * Does not work for vehicle of type: CBike, CBmx, CBoat, CTrain, CSubmarine.
     *
     * `IS_VEHICLE_PARACHUTE_ACTIVE` (0x3DE51E9C80B116CF)
     */
    get isParachuteActive(): boolean;
    /**
     * `IS_PLANE_LANDING_GEAR_INTACT` (0x4198AB0022B15F87)
     */
    get isPlaneLandingGearIntact(): boolean;
    /**
     * `IS_PLAYBACK_GOING_ON_FOR_VEHICLE` (0x1C8A4C2C19E68EEC)
     */
    get isPlaybackGoingOn(): boolean;
    /**
     * `IS_PLAYBACK_USING_AI_GOING_ON_FOR_VEHICLE` (0xAEA8FD591FAD4106)
     */
    get isPlaybackUsingAiGoingOn(): boolean;
    /**
     * `IS_VEHICLE_PREVIOUSLY_OWNED_BY_PLAYER` (0xF849ED67)
     */
    get isPreviouslyOwnedByPlayer(): boolean;
    /**
     * `GET_IS_VEHICLE_PRIMARY_COLOUR_CUSTOM` (0xF095C0405307B21B)
     */
    get isPrimaryColourCustom(): boolean;
    /**
     * `IS_VEHICLE_RADIO_ON` (0x0BE4BE946463F917)
     */
    get isRadioOn(): boolean;
    /**
     * ```
     * From the driver's perspective, is the right headlight broken.
     * ```
     *
     * `GET_IS_RIGHT_VEHICLE_HEADLIGHT_DAMAGED` (0xA7ECB73355EB2F20)
     */
    get isRightHeadlightDamaged(): boolean;
    /**
     * `IS_VEHICLE_ROCKET_BOOST_ACTIVE` (0x3D34E80EED4AE3BE)
     */
    get isRocketBoostActive(): boolean;
    /**
     * ```
     * Possibly: Returns whether the searchlight (found on police vehicles) is toggled on.
     * ```
     *
     * `IS_VEHICLE_SEARCHLIGHT_ON` (0xC0F97FCE55094987)
     */
    get isSearchlightOn(): boolean;
    /**
     * Seat indices range from -1 to [`GET_VEHICLE_MAX_NUMBER_OF_PASSENGERS`](#\_0xA7C4F2C6E744A550) minus one.
     *
     * ```cpp
     * // CTaskExitVehicleSeat::eSeatPosition - 1
     * enum eSeatPosition
     * {
     *     SF_FrontDriverSide = -1,
     *     SF_FrontPassengerSide = 0,
     *     SF_BackDriverSide = 1,
     *     SF_BackPassengerSide = 2,
     *     SF_AltFrontDriverSide = 3,
     *     SF_AltFrontPassengerSide = 4,
     *     SF_AltBackDriverSide = 5,
     *     SF_AltBackPassengerSide = 6,
     * };
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: BOOL isTaskRunning
     *
     * isTaskRunning = on true the function returns already false while a task on the target seat is running (TASK_ENTER_VEHICLE/TASK_SHUFFLE_TO_NEXT_VEHICLE_SEAT) - on false only when a ped is finally sitting in the seat.
     * ```
     * @param seatIndex The eSeatPosition or -2 for **any** vehicle seat.
     *
     * `IS_VEHICLE_SEAT_FREE` (0x22AC59A870E6A669)
     */
    isSeatFree(seatIndex: SeatPosition | (number & {})): boolean;
    /**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `IS_SEAT_WARP_ONLY` (0xF7F203E31F96F6A1)
     */
    isSeatWarpOnly(seatIndex: SeatPosition | (number & {})): boolean;
    /**
     * ```
     * Check if Vehicle Secondary is avaliable for customize
     * ```
     *
     * `GET_IS_VEHICLE_SECONDARY_COLOUR_CUSTOM` (0x910A32E7AAD2656C)
     */
    get isSecondaryColourCustom(): boolean;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `GET_IS_VEHICLE_SHUNT_BOOST_ACTIVE` (0xA2459F72C14E2E8D)
     */
    get isShuntBoostActive(): boolean;
    /**
     * `IS_VEHICLE_SIREN_AUDIO_ON` (0xB5CC40FBCB586380)
     */
    get isSirenAudioOn(): boolean;
    /**
     * Returns whether the vehicle's lights and sirens are on.
     *
     * `IS_VEHICLE_SIREN_ON` (0x4C9BF537BE2634B2)
     */
    get isSirenOn(): boolean;
    /**
     * `IS_VEHICLE_SLIPSTREAM_LEADER` (0x48C633E94A8142A7)
     */
    get isSlipstreamLeader(): boolean;
    /**
     * ```
     * Returns false if the vehicle has the FLAG_NO_RESPRAY flag set.
     * ```
     *
     * `IS_VEHICLE_SPRAYABLE` (0x8D474C8FAEFF6CDE)
     */
    get isSprayable(): boolean;
    /**
     * `IS_VEHICLE_STOLEN` (0x4AF9BD80EEBEB453)
     */
    get isStolen(): boolean;
    /**
     * ```
     * Returns true if the vehicle's current speed is less than, or equal to 0.0025f.
     * For some vehicles it returns true if the current speed is <= 0.00039999999.
     * ```
     *
     * `IS_VEHICLE_STOPPED` (0x5721B434AD84D57A)
     */
    get isStopped(): boolean;
    /**
     * This native checks if the given vehicle is stopped at a red or amber traffic light junction, provided the driver's personality is set to not run amber lights.
     *
     * `IS_VEHICLE_STOPPED_AT_TRAFFIC_LIGHTS` (0x2959F696AE390A99)
     */
    get isStoppedAtTrafficLights(): boolean;
    /**
     * `IS_VEHICLE_STUCK_ON_ROOF` (0xB497F06B288DCFDF)
     */
    get isStuckOnRoof(): boolean;
    /**
     * ```
     * p1 can be anywhere from 0 to 3 in the scripts. p2 is generally somewhere in the 1000 to 10000 range.
     * ```
     *
     * `IS_VEHICLE_STUCK_TIMER_UP` (0x679BE1DAF71DA874)
     */
    isStuckTimerUp(p1: number, p2: number): boolean;
    /**
     * `IS_TAXI_LIGHT_ON` (0x7504C0F113AB50FC)
     */
    get isTaxiLightOn(): boolean;
    /**
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `IS_TOGGLE_MOD_ON` (0x84B233A8C8FC8AE7)
     */
    isToggleModOn(modType: VehicleModType | (number & {})): boolean;
    /**
     * @param seatIndex See eSeatPosition declared in [`IS_VEHICLE_SEAT_FREE`](#\_0x22AC59A870E6A669).
     *
     * `IS_TURRET_SEAT` (0xE33FFA906CE74880)
     */
    isTurretSeat(seatIndex: SeatPosition | (number & {})): boolean;
    /**
     * ```cpp
     * enum eVehicleWheels
     * {
     * 	WHEEL_LF = 0, // Vehicle Left front
     * 	WHEEL_RF = 1, // Vehicle Right front
     * 	WHEEL_LM = 2, // Vehicle Left middle
     * 	WHEEL_RM = 3, // Vehicle Right middle
     * 	WHEEL_LR = 4, // Vehicle Left rear
     * 	WHEEL_RR = 5, // Vehicle Right rear
     * 	WHEEL_BF = 6, // Bike front
     * 	WHEEL_BR = 7, // Bike rear
     * 	MAX_WHEELS = 8
     * };
     * ```
     * @param wheelID The wheel id to check, see `eVehicleWheels`
     * @param isBurstToRim Whether it should only return `true` if the tire is bursted to its rims
     *
     * `IS_VEHICLE_TYRE_BURST` (0xBA291848A0815CA9)
     */
    isTyreBurst(wheelID: VehicleWheels | (number & {}), isBurstToRim: boolean): boolean;
    /**
     * `IS_VEHICLE_VISIBLE` (0xAA0A52D24FB98293)
     */
    get isVisible(): boolean;
    /**
     * `IS_VEHICLE_WANTED` (0xA7DAF7C)
     */
    get isWanted(): boolean;
    /**
     * `IS_WAYPOINT_PLAYBACK_GOING_ON_FOR_VEHICLE` (0xF5134943EA29868C)
     */
    get isWaypointPlaybackGoingOn(): boolean;
    /**
     * `IS_VEHICLE_WEAPON_DISABLED` (0x563B65A643ED072E)
     */
    static isWeaponDisabled(weaponHash: number | string, vehicle: Vehicle | number, owner: Ped | number): boolean;
    /**
     * Getter for [BREAK_OFF_VEHICLE_WHEEL](?\_0xA274CADB).
     * @param wheelIndex The wheel index.
     *
     * `IS_VEHICLE_WHEEL_BROKEN_OFF` (0xCF1BC668)
     */
    isWheelBrokenOff(wheelIndex: number): boolean;
    /**
     * `GET_IS_WHEELS_LOWERED_STATE_ACTIVE` (0x1DA0DA9CB3F0C8BF)
     */
    get isWheelsLoweredStateActive(): boolean;
    /**
     * ```cpp
     * enum eWindowId {
     * 	VEH_EXT_WINDOW_LF = 0,
     * 	VEH_EXT_WINDOW_RF = 1,
     * 	VEH_EXT_WINDOW_LR = 2,
     * 	VEH_EXT_WINDOW_RR = 3,
     * 	VEH_EXT_WINDOW_LM = 4,
     * 	VEH_EXT_WINDOW_RM = 5,
     * 	VEH_EXT_WINDSCREEN = 6,
     * 	VEH_EXT_WINDSCREEN_R = 7,
     * }
     * ```
     * @param windowIndex The index of the window
     *
     * `IS_VEHICLE_WINDOW_INTACT` (0x46E571A0E20D01F1)
     */
    isWindowIntact(windowIndex: WindowId | (number & {})): boolean;
    /**
     * ```
     * Landing gear states:
     * 0: Deployed
     * 1: Closing (Retracting)
     * 3: Opening (Deploying)
     * 4: Retracted
     * 5: Broken
     * ```
     *
     * Landing gear state 2 is never used.
     *
     * `GET_LANDING_GEAR_STATE` (0x9B0F3DCA3DB0F4CD)
     */
    get landingGearState(): number;
    /**
     * `GET_LAST_DRIVEN_VEHICLE` (0xB2D06FAEDE65B577)
     */
    static get lastDriven(): Vehicle | undefined;
    /**
     * ```
     * Returns last vehicle that was rammed by the given vehicle using the shunt boost.
     *
     * NativeDB Introduced: v1604
     * ```
     *
     * `GET_LAST_RAMMED_VEHICLE` (0x04F2FA6E234162F7)
     */
    get lastRammed(): Vehicle | undefined;
    /**
     * `GET_VEHICLE_LAYOUT_HASH` (0x28D37D4F71AC5C58)
     */
    get layoutHash(): number;
    /**
     * `GET_VEHICLE_LIGHT_MULTIPLIER` (0x7E6E219C)
     */
    get lightMultiplier(): number;
    /**
     * This multiplier has no limit, by default the game has this set to `1.0`.
     * @param multiplier The multiplier applied to the vehicle's headlights.
     *
     * `SET_VEHICLE_LIGHT_MULTIPLIER` (0xB385454F8791F57C)
     */
    set lightMultiplier(multiplier: number);
    /**
     * ```
     * -1 = no livery
     * ```
     *
     * `GET_VEHICLE_LIVERY` (0x2BB9230590DA5E8A)
     */
    get livery(): number;
    /**
     * `SET_VEHICLE_LIVERY` (0x60BF608F1B8CD1B6)
     */
    set livery(livery: number);
    /**
     * ```
     * Returns -1 if the vehicle has no livery
     * ```
     *
     * `GET_VEHICLE_LIVERY_COUNT` (0x87B63E25A529D526)
     */
    get liveryCount(): number;
    /**
     * Lowers the roof on a convertible vehicle, utilizing any available animations for the action. This native is particularly useful for creating a realistic interaction with convertible vehicles by animating the process of lowering the roof.
     *
     * You can check if the vehicle has an convertible roof using [`IS_VEHICLE_A_CONVERTIBLE`](#\_0x52F357A30698BCCE).
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param instantlyLower A boolean value indicating whether the roof should be lowered instantly without transitioning through the animation. Set to `false` to lower the roof with the animation or `true` to lower it instantly.
     *
     * `LOWER_CONVERTIBLE_ROOF` (0xDED51F703D0FA83D)
     */
    lowerConvertibleRoof(instantlyLower: boolean): this;
    /**
     * `LOWER_RETRACTABLE_WHEELS` (0x5335BE58C083E74E)
     */
    lowerRetractableWheels(): this;
    /**
     * `GET_VEHICLE_MAX_BRAKING` (0xAD7E85FC227197C4)
     */
    get maxBraking(): number;
    /**
     * `GET_VEHICLE_MAX_NUMBER_OF_PASSENGERS` (0xA7C4F2C6E744A550)
     */
    get maxNumberOfPassengers(): number;
    /**
     * `GET_VEHICLE_MAX_TRACTION` (0xA132FB5370554DB0)
     */
    get maxTraction(): number;
    /**
     * ```
     * returns a string which is the codename of the vehicle's currently selected secondary color
     * ```
     *
     * `GET_VEHICLE_MOD_COLOR_2_NAME` (0x4967A516ED23A5A1)
     */
    get modColor2Name(): string;
    /**
     * `MODIFY_VEHICLE_TOP_SPEED` (0x93A3996368C94158)
     */
    modifyTopSpeed(value: number): this;
    /**
     * `GET_VEHICLE_MOD_KIT` (0x6325D1A044AE510D)
     */
    get modKit(): number;
    /**
     * ```
     * Set modKit to 0 if you plan to call SET_VEHICLE_MOD. That's what the game does. Most body modifications through SET_VEHICLE_MOD will not take effect until this is set to 0.
     * ```
     *
     * `SET_VEHICLE_MOD_KIT` (0x1F2AA07F00B3217A)
     */
    set modKit(modKit: number);
    /**
     * `GET_VEHICLE_MOD_KIT_TYPE` (0xFC058F5121E54C32)
     */
    get modKitType(): number;
    /**
     * `NET_TO_VEH` (0x367B936610BA360C)
     */
    static net(netHandle: number): Vehicle | undefined;
    /**
     * ```
     * In the console script dumps, this is only referenced once.
     * NETWORK::NETWORK_EXPLODE_VEHICLE(vehicle, 1, 0, 0);
     * ^^^^^ That must be PC script dumps? In X360 Script Dumps it is reference a few times with 2 differences in the parameters.
     * Which as you see below is 1, 0, 0 + 1, 1, 0 + 1, 0, and a *param?
     * am_plane_takedown.c
     * network_explode_vehicle(net_to_veh(Local_40.imm_2), 1, 1, 0);
     * armenian2.c
     * network_explode_vehicle(Local_80[6 <2>], 1, 0, 0);
     * fm_horde_controler.c
     * network_explode_vehicle(net_to_veh(*uParam0), 1, 0, *uParam0);
     * fm_mission_controller.c, has 6 hits so not going to list them.
     * Side note, setting the first parameter to 0 seems to mute sound or so?
     * Seems it's like ADD_EXPLOSION, etc. the first 2 params. The 3rd atm no need to worry since it always seems to be 0.
     * ```
     *
     * `NETWORK_EXPLODE_VEHICLE` (0x301A42153C9AD707)
     */
    networkExplode(isAudible: boolean, isInvisible: boolean, p3: boolean): this;
    /**
     * `GET_VEHICLE_NEXT_GEAR` (0xDDB298AE)
     */
    get nextGear(): number;
    /**
     * @param nextGear The vehicles next gear.
     *
     * `SET_VEHICLE_NEXT_GEAR` (0x3A4566F4)
     */
    set nextGear(nextGear: number);
    /**
     * `GET_VEHICLE_NUMBER_OF_BROKEN_BONES` (0x2C8CBFE1EA5FC631)
     */
    get numberOfBrokenBones(): number;
    /**
     * ```
     * Also includes some "turnOffBones" when vehicle mods are installed.
     * ```
     *
     * `GET_VEHICLE_NUMBER_OF_BROKEN_OFF_BONES` (0x42A4BEB35D372407)
     */
    get numberOfBrokenOffBones(): number;
    /**
     * ```
     * Actually number of color combinations
     * ```
     *
     * `GET_NUMBER_OF_VEHICLE_COLOURS` (0x3B963160CD65D41E)
     */
    get numberOfColours(): number;
    /**
     * `GET_NUMBER_OF_VEHICLE_DOORS` (0x92922A607497B14D)
     */
    get numberOfDoors(): number;
    /**
     * ```
     * Returns the number of *types* of licence plates, enumerated below in SET_VEHICLE_NUMBER_PLATE_TEXT_INDEX.
     * ```
     *
     * `GET_NUMBER_OF_VEHICLE_NUMBER_PLATES` (0x4C4D6B2644F458CB)
     */
    static get numberOfNumberPlates(): number;
    /**
     * ```
     * Gets the number of passengers, NOT including the driver. Use IS_VEHICLE_SEAT_FREE(Vehicle, -1) to also check for the driver
     * ```
     *
     * `GET_VEHICLE_NUMBER_OF_PASSENGERS` (0x24CB2137731FFE89)
     */
    get numberOfPassengers(): number;
    /**
     * `GET_VEHICLE_NUMBER_OF_WHEELS` (0xEDF4B0FC)
     */
    get numberOfWheels(): number;
    /**
     * ```
     * Returns the license plate text from a vehicle.  8 chars maximum.
     * ```
     *
     * `GET_VEHICLE_NUMBER_PLATE_TEXT` (0x7CE1CCB9B293020E)
     */
    get numberPlateText(): string;
    /**
     * @param plateText The text to set the plate to, 8 chars maximum
     *
     * `SET_VEHICLE_NUMBER_PLATE_TEXT` (0x95A88F0B409CDA47)
     */
    set numberPlateText(plateText: string);
    /**
     * ```cpp
     * enum eVehiclePlateIndicies {
     * 	SanAndreasCursive = 0,
     * 	SanAndreasBlack = 1,
     * 	SanAndreasBlue = 2,
     * 	SanAndreasPlain = 3,
     * 	SRExcept = 4,
     * 	NorthYankton = 5,
     * 	// All indicies below this require b3095
     * 	ECola = 6,
     * 	LasVenturas = 7,
     * 	LiberyCity = 8,
     * 	LSCarMeet = 9,
     * 	LSPanic = 10,
     * 	LSPounders = 11,
     * 	Sprunk = 12,
     * }
     * ```
     *
     * `GET_VEHICLE_NUMBER_PLATE_TEXT_INDEX` (0xF11BC2DD9A3E7195)
     */
    get numberPlateTextIndex(): VehiclePlateIndicies | (number & {});
    /**
     * Please refer to [`GET_VEHICLE_NUMBER_PLATE_TEXT_INDEX`](#\_0xF11BC2DD9A3E7195) for plate indicies.
     * @param plateIndex The style to use for the plate, see plate styles.
     *
     * `SET_VEHICLE_NUMBER_PLATE_TEXT_INDEX` (0x9088EB5A43FFB0A1)
     */
    set numberPlateTextIndex(plateIndex: VehiclePlateIndicies | (number & {}));
    /**
     * `GET_NUM_MOD_KITS` (0x33F2E3FE70EAAE1D)
     */
    get numModKits(): number;
    /**
     * `GET_NUM_VEHICLE_WINDOW_TINTS` (0x9D1224004B3A6707)
     */
    static get numWindowTints(): number;
    /**
     * `GET_VEHICLE_OIL_LEVEL` (0xFC7F8EF4)
     */
    get oilLevel(): number;
    /**
     * `SET_VEHICLE_OIL_LEVEL` (0x90D1CAD1)
     */
    set oilLevel(level: number);
    /**
     * `OPEN_BOMB_BAY_DOORS` (0x87E7F24270732CB1)
     */
    openBombBayDoors(): this;
    /**
     * Overrides the vehicle's horn hash.
     *
     * When changing this hash on a vehicle, [`_GET_VEHICLE_HORN_HASH`](#\_0xACB5DCCA1EC76840) will **not** return the 'overwritten' hash. It will still always return the default horn hash (same as [`GET_VEHICLE_DEFAULT_HORN`](#\_0x02165D55000219AC)).
     *
     * List of possible hashes (found in decompiled scripts):
     *
     * |        signed |     unsigned |      hex     |
     * |--------------:|-------------:|:------------:|
     * |  `1604822495` | `1604822495` | `0x5FA7A5DF` |
     * | `-1262465009` | `3032502287` | `0xB4C0500F` |
     * |  `-889553789` | `3405413507` | `0xCAFA7C83` |
     * | `-1557943086` | `2737024210` | `0xA323ACD2` |
     * | `-1318696617` | `2976270679` | `0xB1664957` |
     * |    `-7740003` | `4287227293` | `0xFF89E59D` |
     * | `-1815146967` | `2479820329` | `0x93CF0E29` |
     * |  `-339919356` | `3955047940` | `0xEBBD3E04` |
     * @param override Must be set to true. If set to false, the default horn hash will be restored.
     * @param hornHash A horn hash.
     *
     * `OVERRIDE_VEH_HORN` (0x3CDC1E622CCE0356)
     */
    overrideHorn(override: boolean, hornHash: number): this;
    /**
     * Overrides whether or not peds can stand on top of the specified vehicle.
     *
     * Note this flag is not replicated automatically, you will have to manually do so.
     * @param can Can they?
     *
     * `OVERRIDE_VEHICLE_PEDS_CAN_STAND_ON_TOP_FLAG` (0x7FA03E76)
     */
    overridePedsCanStandOnTopFlag(can: boolean): this;
    /**
     * `PAUSE_PLAYBACK_RECORDED_VEHICLE` (0x632A689BF42301B1)
     */
    pausePlaybackRecorded(): this;
    /**
     * ```
     * 1000 is max health
     * Begins leaking gas at around 650 health
     * ```
     *
     * `GET_VEHICLE_PETROL_TANK_HEALTH` (0x7D5DABE888D2D074)
     */
    get petrolTankHealth(): number;
    /**
     * ```
     * 1000 is max health
     * Begins leaking gas at around 650 health
     * ```
     *
     * `SET_VEHICLE_PETROL_TANK_HEALTH` (0x70DB57649FA8D0D8)
     */
    set petrolTankHealth(health: number);
    /**
     * Returns the plates a vehicle has.
     *
     * ```cpp
     * enum eVehiclePlateType
     * {
     * 	VPT_FRONT_AND_BACK_PLATES = 0,
     * 	VPT_FRONT_PLATES = 1,
     * 	VPT_BACK_PLATES = 2,
     * 	VPT_NONE = 3,
     * };
     * ```
     *
     * Motorcycles with no visible plates will sometimes return a 2 for unknown reasons.
     *
     * `GET_VEHICLE_PLATE_TYPE` (0x9CCC9525BF2408E0)
     */
    get plateType(): VehiclePlateType | (number & {});
    /**
     * `PLAY_VEHICLE_DOOR_CLOSE_SOUND` (0x62A456AA4769EF34)
     */
    playDoorCloseSound(doorIndex: number): this;
    /**
     * `PLAY_VEHICLE_DOOR_OPEN_SOUND` (0x3A539D52857EA82D)
     */
    playDoorOpenSound(doorIndex: number): this;
    /**
     * ### Warning
     *
     * This native will return `0` if the last vehicle the player was in was destroyed.
     *
     * ### Alternative
     *
     * You can use [GET_VEHICLE_PED_IS_IN](#\_0x9A9112A0FE9A4713), which will actually get the last vehicle, even if it was destroyed.
     *
     * `GET_PLAYERS_LAST_VEHICLE` (0xB6997A7EB3F5C8C0)
     */
    static get playersLast(): Vehicle | undefined;
    /**
     * Plays a preloaded stream back from the specified ped vehicle
     *
     * `PLAY_STREAM_FROM_VEHICLE` (0xB70374A758007DFA)
     */
    playStream(): this;
    /**
     * Detaches the vehicle's windscreen.
     *
     * `POP_OUT_VEHICLE_WINDSCREEN` (0x6D645D59FB5F5AD3)
     */
    popOutWindscreen(): this;
    /**
     * ```
     * Distance traveled in the vehicles current recording.
     * ```
     *
     * `GET_POSITION_IN_RECORDING` (0x2DACD605FC681475)
     */
    get positionInRecording(): number;
    /**
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `PRELOAD_VEHICLE_MOD` (0x758F49C24925568A)
     */
    static preloadMod(p0: number, modType: VehicleModType | (number & {}), p2: number): void;
    /**
     * Raises the roof on a convertible vehicle, utilizing any available animations for the action. This native is particularly useful for creating a realistic interaction with convertible vehicles by animating the process of raising the roof.
     *
     * You can check if the vehicle has an convertible roof using [`IS_VEHICLE_A_CONVERTIBLE`](#\_0x52F357A30698BCCE).
     *
     * To lower the convertible roof, you can use [`LOWER_CONVERTIBLE_ROOF`](#\_0xDED51F703D0FA83D).
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param instantlyRaise A boolean indicating whether the roof should be raised instantly without the animation transition. Set `false` to raise the roof with the animation, or `true` to raise it immediately.
     *
     * `RAISE_CONVERTIBLE_ROOF` (0x8F5FB35D7E88FC70)
     */
    raiseConvertibleRoof(instantlyRaise: boolean): this;
    /**
     * `RAISE_RETRACTABLE_WHEELS` (0xF660602546D27BA8)
     */
    raiseRetractableWheels(): this;
    /**
     * `RELEASE_PRELOAD_MODS` (0x445D79F995508307)
     */
    releasePreloadMods(): this;
    /**
     * ```
     * NativeDB Introduced: 3095
     * ```
     *
     * Retrieves the remaining duration of nitrous boost available for the specified vehicle.
     *
     * `GET_REMAINING_NITROUS_DURATION` (0xBEC4B8653462450E)
     */
    get remainingNitrousDuration(): number;
    /**
     * `REMOVE_VEHICLE_ASSET` (0xACE699C71AB9DEB5)
     */
    static removeAsset(vehicleAsset: number): void;
    /**
     * `REMOVE_VEHICLE_COMBAT_AVOIDANCE_AREA` (0xE30524E1871F481D)
     */
    static removeCombatAvoidanceArea(p0: number): void;
    /**
     * `REMOVE_VEHICLE_CREW_EMBLEM` (0xD2300034310557E4)
     */
    removeCrewEmblem(p1: number): this;
    /**
     * `REMOVE_DECALS_FROM_VEHICLE` (0xE91F1B65F2B48D57)
     */
    removeDecals(): this;
    /**
     * `REMOVE_VEHICLE_HIGH_DETAIL_MODEL` (0x00689CDE5F7C6787)
     */
    removeHighDetailModel(): this;
    /**
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     *
     * `REMOVE_VEHICLE_MOD` (0x92D619E420858204)
     */
    removeMod(modType: VehicleModType | (number & {})): this;
    /**
     * ```
     * Retracts the hook on the cargobob.
     * Note: after you retract it the natives for dropping the hook no longer work
     * ```
     *
     * `REMOVE_PICK_UP_ROPE_FOR_CARGOBOB` (0x9768CF648F54C804)
     */
    removePickUpRopeForCargobob(): this;
    /**
     * See [REQUEST_VEHICLE_RECORDING](#\_0xAF514CABE74CBF15)
     *
     * `REMOVE_VEHICLE_RECORDING` (0xF1160ACCF98A3FC8)
     */
    static removeRecording(recording: number, script: string): void;
    /**
     * `REMOVE_ROAD_NODE_SPEED_ZONE` (0x1033371FC8E842A7)
     */
    static removeRoadNodeSpeedZone(speedzone: number): boolean;
    /**
     * Remove the weird shadow applied by [\_SET_VEHICLE_SHADOW_EFFECT](#\_0x2A70BAE8883E4C81)
     *
     * `REMOVE_VEHICLE_SHADOW_EFFECT` (0xF87D9F2301F7D206)
     */
    removeShadowEffect(): this;
    /**
     * `REMOVE_VEHICLE_STUCK_CHECK` (0x8386BFB614D06749)
     */
    removeStuckCheck(): this;
    /**
     * `REMOVE_VEHICLE_UPSIDEDOWN_CHECK` (0xC53EB42A499A7E90)
     */
    removeUpsidedownCheck(): this;
    /**
     * `REMOVE_VEHICLES_FROM_GENERATORS_IN_AREA` (0x46A1E1A299EC4BBA)
     */
    static removeVehiclesFromGeneratorsInArea(coords1: Vec3Like, coords2: Vec3Like, unk: number): void;
    /**
     * See eWindowId declared in [`IS_VEHICLE_WINDOW_INTACT`](#\_0x46E571A0E20D01F1).
     *
     * `REMOVE_VEHICLE_WINDOW` (0xA711568EEDB43069)
     */
    removeWindow(windowIndex: number): this;
    /**
     * ```
     * REQUEST_VEHICLE_ASSET(GET_HASH_KEY(cargobob3), 3);
     * vehicle found that have asset's:
     * cargobob3
     * submersible
     * blazer
     * ```
     *
     * `REQUEST_VEHICLE_ASSET` (0x81A15811460FAB3A)
     */
    static requestAsset(vehicleHash: number | string, vehicleAsset: number): void;
    /**
     * ```
     * REQUEST_VEHICLE_*
     * ```
     *
     * `REQUEST_VEHICLE_DASHBOARD_SCALEFORM_MOVIE` (0xDBA3C090E3D74690)
     */
    requestDashboardScaleformMovie(): this;
    /**
     * `REQUEST_VEHICLE_HIGH_DETAIL_MODEL` (0xA6E9FDCB2C76785E)
     */
    requestHighDetailModel(): this;
    /**
     * ```
     * Request the vehicle recording defined by the lowercase format string "%s%03d.yvr". For example, REQUEST_VEHICLE_RECORDING(1, "FBIs1UBER") corresponds to fbis1uber001.yvr.
     * For all vehicle recording/playback natives, "script" is a common prefix that usually corresponds to the script/mission the recording is used in, "recording" is its int suffix, and "id" (e.g., in native GET_TOTAL_DURATION_OF_VEHICLE_RECORDING_ID) corresponds to a unique identifier within the recording streaming module.
     * Note that only 24 recordings (hardcoded in multiple places) can ever active at a given time before clobbering begins.
     * ```
     *
     * `REQUEST_VEHICLE_RECORDING` (0xAF514CABE74CBF15)
     */
    static requestRecording(recording: number, script: string): void;
    /**
     * Resets whether or not peds can stand on top of the specified vehicle.
     *
     * Note this flag is not replicated automatically, you will have to manually do so.
     *
     * `RESET_VEHICLE_PEDS_CAN_STAND_ON_TOP_FLAG` (0xDF62CFE2)
     */
    resetPedsCanStandOnTopFlag(): this;
    /**
     * Resets the override for [SET_VEHICLE_STARTUP_REV_SOUND](#\_0xF1F8157B8C3F171C)
     *
     * `RESET_VEHICLE_STARTUP_REV_SOUND` (0xD2DCCD8E16E20997)
     */
    resetStartupRevSound(): this;
    /**
     * ```
     * The inner function has a switch on the second parameter. It's the stuck timer index.
     * Here's some pseudo code I wrote for the inner function:
     * void __fastcall NATIVE_RESET_VEHICLE_STUCK_TIMER_INNER(CUnknown* unknownClassInVehicle, int timerIndex)
     * {
     * 	switch (timerIndex)
     * 	{
     * 	case 0:
     * unknownClassInVehicle->FirstStuckTimer = (WORD)0u;
     * 	case 1:
     * unknownClassInVehicle->SecondStuckTimer = (WORD)0u;
     * 	case 2:
     * unknownClassInVehicle->ThirdStuckTimer = (WORD)0u;
     * 	case 3:
     * unknownClassInVehicle->FourthStuckTimer = (WORD)0u;
     * 	case 4:
     * unknownClassInVehicle->FirstStuckTimer = (WORD)0u;
     * unknownClassInVehicle->SecondStuckTimer = (WORD)0u;
     * unknownClassInVehicle->ThirdStuckTimer = (WORD)0u;
     * unknownClassInVehicle->FourthStuckTimer = (WORD)0u;
     * break;
     * 	};
     * }
     * ```
     *
     * `RESET_VEHICLE_STUCK_TIMER` (0xD7591B0065AFAA7A)
     */
    resetStuckTimer(nullAttributes: number): this;
    /**
     * `RESET_VEHICLE_WHEELS` (0x21D2E5662C1F6FED)
     */
    resetWheels(toggle: boolean): this;
    /**
     * See eWindowId declared in [`IS_VEHICLE_WINDOW_INTACT`](#\_0x46E571A0E20D01F1).
     *
     * `ROLL_DOWN_WINDOW` (0x7AD9E6CE657D69E3)
     */
    rollDownWindow(windowIndex: number): this;
    /**
     * ```
     * Roll down all the windows of the vehicle passed through the first parameter.
     * ```
     *
     * `ROLL_DOWN_WINDOWS` (0x85796B0549DDE156)
     */
    rollDownWindows(): this;
    /**
     * See eWindowId declared in [`IS_VEHICLE_WINDOW_INTACT`](#\_0x46E571A0E20D01F1).
     *
     * `ROLL_UP_WINDOW` (0x602E548F46E24D59)
     */
    rollUpWindow(windowIndex: number): this;
    /**
     * Returns index of the current vehicle's rooftop livery.
     * A getter for [\_SET_VEHICLE_ROOF_LIVERY](#\_0xA6D3A8750DC73270).
     *
     * `GET_VEHICLE_ROOF_LIVERY` (0x60190048C0764A26)
     */
    get roofLivery(): number;
    /**
     * Used to set the tornado custom (convertible) rooftop livery.
     *
     * Livery value that works for tornado custom is between 0 and 9 from what i can tell. Maybe 0-8 even.
     *
     * Might work on other custom vehicles but im not sure what those might be, only confirmed it working with the tornado custom.
     * @param livery Livery index.
     *
     * `SET_VEHICLE_ROOF_LIVERY` (0xA6D3A8750DC73270)
     */
    set roofLivery(livery: number);
    /**
     * Returns a number of available rooftop liveries, or -1 if vehicle has no rooftop liveries available.
     *
     * `GET_VEHICLE_ROOF_LIVERY_COUNT` (0x5ECB40269053C0D4)
     */
    get roofLiveryCount(): number;
    /**
     * This native is used to simulate a high-speed impact for a vehicle when it collides with a breakable object (frag). It's particularly useful in scripted sequences where a vehicle is required to break through a barrier but might not actually be moving at a sufficient speed to do so realistically. Note that this setting is temporary and will reset after one frame, so it needs to be called every frame for a lasting effect.
     * @param actHighSpeed A boolean flag. Set to `true` to make the vehicle act as if it's at high speed for the current frame
     *
     * `SET_VEHICLE_ACT_AS_IF_HIGH_SPEED_FOR_FRAG_SMASHING` (0x1F9FB66F3A3842D2)
     */
    setActAsIfHighSpeedForFragSmashing(actHighSpeed: boolean): this;
    /**
     * `SET_VEHICLE_ACTIVE_DURING_PLAYBACK` (0xDFFCEF48E511DB48)
     */
    setActiveDuringPlayback(toggle: boolean): this;
    /**
     * `SET_VEHICLE_ACTIVE_FOR_PED_NAVIGATION` (0x21115BCD6E44656A)
     */
    setActiveForPedNavigation(toggle: boolean): this;
    /**
     * `SET_VEHICLE_ALARM` (0xCDE5E70C1DDB954C)
     */
    setAlarm(state: boolean): this;
    /**
     * `SET_ALL_VEHICLE_GENERATORS_ACTIVE` (0x34AD89078831A4BC)
     */
    static setAllGeneratorsActive(): void;
    /**
     * `SET_ALL_VEHICLE_GENERATORS_ACTIVE_IN_AREA` (0xC12321827687FE4D)
     */
    static setAllGeneratorsActiveInArea(coords1: Vec3Like, coords2: Vec3Like, p6: boolean, p7: boolean): void;
    /**
     * `SET_ALL_LOW_PRIORITY_VEHICLE_GENERATORS_ACTIVE` (0x608207E7A8FB787C)
     */
    static setAllLowPriorityGeneratorsActive(active: boolean): void;
    /**
     * ```
     * Makes the vehicle accept no passengers.
     * ```
     *
     * `SET_VEHICLE_ALLOW_NO_PASSENGERS_LOCKON` (0x5D14D4154BFE7B2C)
     */
    setAllowNoPassengersLockon(toggle: boolean): this;
    /**
     * @param range Most likely a value between 0.0 and 1.0.
     *
     * `SET_AMBIENT_VEHICLE_RANGE_MULTIPLIER_THIS_FRAME` (0x90B6DA738A9A25DA)
     */
    static setAmbientRangeMultiplierThisFrame(range: number): void;
    /**
     * ```
     * This is an alias of SET_ENTITY_AS_NO_LONGER_NEEDED.
     * ```
     *
     * `SET_VEHICLE_AS_NO_LONGER_NEEDED` (0x629BFA74418D6239)
     */
    setAsNoLongerNeeded(): this;
    /**
     * Vehicle will make a 'rattling' noise when decelerating
     * @param intensity A value 0.0 - 1.0. Higher the value, the more likely the vehicle is to make the sound while decelerating
     *
     * `SET_VEHICLE_AUDIO_BODY_DAMAGE_FACTOR` (0x01BB4D577D38BD9E)
     */
    setAudioBodyDamageFactor(intensity: number): this;
    /**
     * `SET_VEHICLE_AUDIO_ENGINE_DAMAGE_FACTOR` (0x59E7B488451F4D3A)
     */
    setAudioEngineDamageFactor(damageFactor: number): this;
    /**
     * Sets the priority for the given vehicle. This is a hint for the audio system as to what LOD the
     * vehicle should use.
     *
     * 'High' priority will bump up the activation range significantly and prevent it
     * from dropping when the vehicle is not within the view frustrum.
     *
     * 'Max' will attempt to keep the vehicle at maximum LOD regardless of how far it is from the listener or what it is currently doing. Be careful with this!
     *
     * There is a hard limit of 5 simulataneous granular cars (including the player) so we are quite limited on the number
     * we can play at once, so setting vehicles to max priority will reduce the number of engines availble for regular NPC vehicles
     *
     * ```cpp
     * enum eAudVehiclePriority {
     * 	AUDIO_VEHICLE_PRIORITY_NORMAL = 0,
     * 	AUDIO_VEHICLE_PRIORITY_MEDIUM = 1,
     * 	AUDIO_VEHICLE_PRIORITY_MAX = 2,
     * 	AUDIO_VEHICLE_PRIORITY_HIGH = 3,
     * }
     * ```
     *
     * `SET_AUDIO_VEHICLE_PRIORITY` (0xE5564483E407F914)
     */
    setAudioPriority(priority: AudVehiclePriority | (number & {})): this;
    /**
     * `SET_VEHICLE_AUTOMATICALLY_ATTACHES` (0x8BA6F76BC53A1493)
     */
    setAutomaticallyAttaches(p1: boolean, p2: number): number;
    /**
     * Disables the vehicle from being repaired when a vehicle extra is enabled.
     * @param value Setting the value to true prevents the vehicle from being repaired when a extra is enabled. Setting the value to false allows the vehicle from being repaired when a extra is enabled.
     *
     * `SET_VEHICLE_AUTO_REPAIR_DISABLED` (0x5F3A3574)
     */
    setAutoRepairDisabled(value: boolean): this;
    /**
     * ```
     * Only works on bikes, both X and Y work in the -1 - 1 range.
     * X forces the bike to turn left or right (-1, 1)
     * Y forces the bike to lean to the left or to the right (-1, 1)
     * Example with X -1/Y 1
     * http://i.imgur.com/TgIuAPJ.jpg
     * ```
     *
     * `SET_BIKE_ON_STAND` (0x9CFA4896C3A53CBB)
     */
    setBikeOnStand(x: number, y: number): this;
    /**
     * Sets the anchor state for a boat.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * **Note**: You might want to check if you can use your anchor before with [CAN_ANCHOR_BOAT_HERE](#\_0x26C10ECBDA5D043B).
     * @param toggle Set the anchor state `true` deploys the anchor, false `raises` it.
     *
     * `SET_BOAT_ANCHOR` (0x75DBEC174AEEAD10)
     */
    setBoatAnchor(toggle: boolean): this;
    /**
     * `SET_BOAT_DISABLE_AVOIDANCE` (0x0A6A279F3AA4FD70)
     */
    setBoatDisableAvoidance(p1: boolean): this;
    /**
     * `SET_BOAT_IS_SINKING` (0xBD32E46AA95C1DD2)
     */
    setBoatIsSinking(): this;
    /**
     * Sets the distance from the player at which anchored boats switch between high and low LOD (Level of Detail) buoyancy mode.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param value The distance at which the LOD switch occurs. Set to `-1.0` to reset the LOD distance to the default value.
     *
     * `SET_BOAT_LOW_LOD_ANCHOR_DISTANCE` (0xE842A9398079BD82)
     */
    setBoatLowLodAnchorDistance(value: number): this;
    /**
     * Sets whether a boat should remain anchored even when a player is driving it.
     *
     * **Note**: This native is always used with [SET_BOAT_ANCHOR](#\_0x75DBEC174AEEAD10).
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param toggle Set the anchoring behavior. If `true`, the boat will remain anchored even when a player is driving. If `false`, normal anchoring behavior applies (anchor is raised when a player drives).
     *
     * `SET_BOAT_REMAINS_ANCHORED_WHILE_PLAYER_IS_DRIVER` (0xE3EBAAE484798530)
     */
    setBoatRemainsAnchoredWhilePlayerIsDriver(toggle: boolean): this;
    /**
     * `SET_BOAT_SINKS_WHEN_WRECKED` (0x8F719973E1445BA2)
     */
    setBoatSinksWhenWrecked(toggle: boolean): this;
    /**
     * ```
     * SET_VEHICLE_BOOST_ACTIVE(vehicle, 1, 0);
     * SET_VEHICLE_BOOST_ACTIVE(vehicle, 0, 0);
     * Will give a boost-soundeffect.
     * ```
     *
     * `SET_VEHICLE_BOOST_ACTIVE` (0x4A04DE7CAB2739A1)
     */
    setBoostActive(toggle: boolean): this;
    /**
     * `SET_VEHICLE_BRAKE` (0xE4E2FD323574965C)
     */
    setBrake(toggle: boolean): this;
    /**
     * `SET_VEHICLE_BRAKE_LIGHTS` (0x92B35082E0B42F66)
     */
    setBrakeLights(toggle: boolean): this;
    /**
     * Sets the arm position of a bulldozer. Position must be a value between 0.0 and 1.0. Ignored when `p2` is set to false, instead incrementing arm position by 0.1 (or 10%).
     *
     * `SET_VEHICLE_BULLDOZER_ARM_POSITION` (0xF8EBCCC96ADB9FB7)
     */
    setBulldozerArmPosition(position: number, p2: boolean): this;
    /**
     * ```
     * On accelerating, spins the driven wheels with the others braked, so you don't go anywhere.
     * ```
     *
     * `SET_VEHICLE_BURNOUT` (0xFB8794444A7D60FB)
     */
    setBurnout(toggle: boolean): this;
    /**
     * `SET_CAMBERED_WHEELS_DISABLED` (0x1201E8A3290A3B98)
     */
    setCamberedWheelsDisabled(toggle: boolean): this;
    /**
     * ```
     * SET_VEHICLE_AL*
     * ```
     *
     * `SET_VEHICLE_CAN_BE_LOCKED_ON` (0x1DDA078D12879EEE)
     */
    setCanBeLockedOn(canBeLockedOn: boolean, unk: boolean): this;
    /**
     * ```
     * This has not yet been tested - it's just an assumption of what the types could be.
     * ```
     *
     * `SET_VEHICLE_CAN_BE_TARGETTED` (0x3750146A28097A82)
     */
    setCanBeTargetted(state: boolean): this;
    /**
     * `SET_VEHICLE_CAN_BE_USED_BY_FLEEING_PEDS` (0x300504B23BD3B711)
     */
    setCanBeUsedByFleeingPeds(toggle: boolean): this;
    /**
     * `SET_VEHICLE_CAN_BE_VISIBLY_DAMAGED` (0x4C7028F78FFD3681)
     */
    setCanBeVisiblyDamaged(state: boolean): this;
    /**
     * `SET_VEHICLE_CAN_BREAK` (0x59BF8C3D52C92F66)
     */
    setCanBreak(toggle: boolean): this;
    /**
     * `SET_VEHICLE_CAN_DEFORM_WHEELS` (0x0CDDA42F9E360CA6)
     */
    setCanDeformWheels(toggle: boolean): this;
    /**
     * `SET_VEHICLE_CAN_ENGINE_OPERATE_ON_FIRE` (0x206BC5DC9D1AC70A)
     */
    setCanEngineOperateOnFire(toggle: boolean): this;
    /**
     * `SET_VEHICLE_CAN_LEAK_OIL` (0x51BB2D88D31A914B)
     */
    setCanLeakOil(toggle: boolean): this;
    /**
     * `SET_VEHICLE_CAN_LEAK_PETROL` (0x192547247864DFDD)
     */
    setCanLeakPetrol(toggle: boolean): this;
    /**
     * ```
     * Hardcoded to not work in multiplayer.
     * ```
     *
     * `SET_CAN_RESPRAY_VEHICLE` (0x52BBA29D5EC69356)
     */
    setCanRespray(state: boolean): this;
    /**
     * `SET_VEHICLE_CAN_SAVE_IN_GARAGE` (0x428BACCDF5E26EAD)
     */
    setCanSaveInGarage(toggle: boolean): this;
    /**
     * `SET_CAR_BOOT_OPEN` (0xFC40CBF7B90CA77C)
     */
    setCarBootOpen(): this;
    /**
     * Prevents a specified entity from being detached from a Cargobob, even in the event of collisions.
     * @param entity The entity to remain attached to the Cargobob.
     *
     * `SET_CARGOBOB_EXCLUDE_FROM_PICKUP_ENTITY` (0x1F34B0626C594380)
     */
    setCargobobExcludeFromPickupEntity(entity: Entity | number): this;
    /**
     * Stops cargobob from being able to detach the attached vehicle.
     *
     * `SET_CARGOBOB_FORCE_DONT_DETACH_VEHICLE` (0x571FEB383F629926)
     */
    setCargobobForceDontDetach(toggle: boolean): this;
    /**
     * ```
     * Stops the cargobob from being able to attach any vehicle
     * ```
     *
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `SET_CARGOBOB_HOOK_CAN_ATTACH` (0x94A68DA412C4007D)
     */
    setCargobobHookCanAttach(toggle: boolean): this;
    /**
     * ```
     * Won't attract or magnetize to any helicopters or planes of course, but that's common sense.
     * ```
     *
     * `SET_CARGOBOB_PICKUP_MAGNET_ACTIVE` (0x9A665550F8DA349B)
     */
    setCargobobPickupMagnetActive(isActive: boolean): this;
    /**
     * `SET_CARGOBOB_PICKUP_MAGNET_EFFECT_RADIUS` (0xA17BAD153B51547E)
     */
    setCargobobPickupMagnetEffectRadius(p1: number): this;
    /**
     * `SET_CARGOBOB_PICKUP_MAGNET_FALLOFF` (0x685D5561680D088B)
     */
    setCargobobPickupMagnetFalloff(p1: number): this;
    /**
     * `SET_CARGOBOB_PICKUP_MAGNET_PULL_ROPE_LENGTH` (0x6D8EAC07506291FB)
     */
    setCargobobPickupMagnetPullRopeLength(p1: number): this;
    /**
     * `SET_CARGOBOB_PICKUP_MAGNET_PULL_STRENGTH` (0xED8286F71A819BAA)
     */
    setCargobobPickupMagnetPullStrength(p1: number): this;
    /**
     * `SET_CARGOBOB_PICKUP_MAGNET_REDUCED_FALLOFF` (0x66979ACF5102FD2F)
     */
    setCargobobPickupMagnetReducedFalloff(p1: number): this;
    /**
     * `SET_CARGOBOB_PICKUP_MAGNET_REDUCED_STRENGTH` (0xE301BD63E9E13CF0)
     */
    setCargobobPickupMagnetReducedStrength(vehicle: Vehicle | number): this;
    /**
     * `SET_CARGOBOB_PICKUP_MAGNET_STRENGTH` (0xBCBFCD9D1DAC19E2)
     */
    setCargobobPickupMagnetStrength(strength: number): this;
    /**
     * `SET_CARGOBOB_PICKUP_ROPE_DAMPING_MULTIPLIER` (0xCF1182F682F65307)
     */
    setCargobobPickupRopeDampingMultiplier(p1: number): this;
    /**
     * `SET_CARGOBOB_PICKUP_ROPE_TYPE` (0x0D5F65A8F4EBDAB5)
     */
    setCargobobPickupRopeType(state: number): this;
    /**
     * ```
     * Something to do with "high speed bump severity"?
     * if (!sub_87a46("SET_CAR_HIGH_SPEED_BUMP_SEVERITY_MULTIPLIER")) {
     *     VEHICLE::_84FD40F56075E816(0.0);
     *     sub_8795b("SET_CAR_HIGH_SPEED_BUMP_SEVERITY_MULTIPLIER", 1);
     * }
     * ```
     *
     * `SET_CAR_HIGH_SPEED_BUMP_SEVERITY_MULTIPLIER` (0x84FD40F56075E816)
     */
    static setCarHighSpeedBumpSeverityMultiplier(multiplier: number): void;
    /**
     * ```
     * Previously named GET_VEHICLE_DEFORMATION_GET_TREE (hash collision)
     * from Decrypted Scripts I found
     * VEHICLE::SET_VEHICLE_CEILING_HEIGHT(l_BD9[2/*2*\/], 420.0);
     * ```
     *
     * `SET_VEHICLE_CEILING_HEIGHT` (0xA46413066687A328)
     */
    setCeilingHeight(height: number): this;
    /**
     * colorPrimary & colorSecondary are the paint indexes for the vehicle.
     *
     * For a list of valid paint indexes, view: pastebin.com/pwHci0xK
     *
     * `SET_VEHICLE_COLOURS` (0x4F1D4BE3A7F24601)
     */
    setColours(colorPrimary: number, colorSecondary: number): this;
    /**
     * ```
     * Inverts vehicle's controls. So INPUT_VEH_ACCELERATE will be INPUT_VEH_BRAKE and vise versa (same for A/D controls)
     * Doesn't work for planes/helis.
     * ```
     *
     * `SET_VEHICLE_CONTROLS_INVERTED` (0x5B91B229243351A8)
     */
    setControlsInverted(state: boolean): this;
    /**
     * Enables or disables the convertible roof on vehicles that support old-style GTA IV roofs, which are not animated. Setting `toggle` to true will apply the roof to the vehicle, and setting it to false will remove the roof, assuming the vehicle has versions with and without a roof.
     *
     * If you want to lock or unlock the roof mechanism, use [`SET_CONVERTIBLE_ROOF_LATCH_STATE`](#\_0x1A78AD3D8240536F).
     *
     * You can check if the vehicle has a roof with [`DOES_VEHICLE_HAVE_ROOF`](#\_0x8AC862B0B32C5B80).
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * #### Vehicles with both roofed and roofless versions (others may exist; this list is compiled from decompiled scripts).
     *
     * *   chino
     * *   voltic
     * *   buccaneer
     * *   buccaneer2
     * *   chino2
     * *   faction
     * *   faction2
     * *   mamba
     * @param toggle Boolean value where `true` adds the roof and `false` removes it, applicable only if the vehicle has a version with and without a roof.
     *
     * `SET_CONVERTIBLE_ROOF` (0xF39C4F538B5124C2)
     */
    setConvertibleRoof(toggle: boolean): this;
    /**
     * This native is used to latch or unlatch the convertible roof of a vehicle. It allows for direct control over the roof's mechanism without actually opening or closing the roof. This can be useful for scenarios where you need to prepare a vehicle's roof to be opened or closed by another action or to ensure it remains fixed in its current state regardless of other interactions.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param bLatched A boolean value indicating the desired latch state of the roof. Set to `true` to latch (lock) the roof, preventing it from being opened. Set to `false` to unlatch (unlock) the roof, allowing it to be opened or closed.
     *
     * `SET_CONVERTIBLE_ROOF_LATCH_STATE` (0x1A78AD3D8240536F)
     */
    setConvertibleRoofLatchState(bLatched: boolean): this;
    /**
     * ```
     * p1, p2, p3 are RGB values for color (255,0,0 for Red, ect)
     * ```
     *
     * `SET_VEHICLE_CUSTOM_PRIMARY_COLOUR` (0x7141766F91D15BEA)
     */
    setCustomPrimaryColour(r_: number, g: number, b: number): this;
    /**
     * ```
     * p1, p2, p3 are RGB values for color (255,0,0 for Red, ect)
     * ```
     *
     * `SET_VEHICLE_CUSTOM_SECONDARY_COLOUR` (0x36CED73BFED89754)
     */
    setCustomSecondaryColour(r_: number, g: number, b: number): this;
    /**
     * Apply damage to vehicle at a location. Location is relative to vehicle model (not world).
     * Radius of effect damage applied in a sphere at impact location
     * When `focusOnModel` set to `true`, the damage sphere will travel towards the vehicle from the given point, thus guaranteeing an impact
     * @param radius the size of the damage sphere to apply
     * @param focusOnModel when set to `true`, the damage sphere will travel towards the vehicle from the given point, thus guaranteeing an impact
     *
     * `SET_VEHICLE_DAMAGE` (0xA1DD317EA8FD4F29)
     */
    setDamage(offset: Vec3Like, damage: number, radius: number, focusOnModel: boolean): this;
    /**
     * ```
     * SET_VEHICLE_D*
     * ```
     *
     * `SET_VEHICLE_DAMAGE_MODIFIER` (0x4E20D2A627011E8E)
     */
    setDamageModifier(p1: number): number;
    /**
     * `SET_VEHICLE_DASHBOARD_COLOR` (0x6089CDF6A57F326C)
     */
    setDashboardColor(color: number): this;
    /**
     * ```
     * This fixes the deformation of a vehicle but the vehicle health doesn't improve
     * ```
     *
     * `SET_VEHICLE_DEFORMATION_FIXED` (0x953DA1E1B12C0491)
     */
    setDeformationFixed(): this;
    /**
     * **Usage:**
     *
     * *   Use this native inside a looped function.
     * *   Values:
     *     *   `0.0` = no vehicles on streets
     *     *   `1.0` = normal vehicles on streets
     *
     * `1.0` Seems to be the maximum.
     *
     * `SET_VEHICLE_DENSITY_MULTIPLIER_THIS_FRAME` (0x245A6883D966D537)
     */
    static setDensityMultiplierThisFrame(multiplier: number): void;
    /**
     * Only used with the "akula" and "annihilator2" in the decompiled native scripts.
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `SET_DEPLOY_HELI_STUB_WINGS` (0xB251E0B33E58B424)
     */
    setDeployHeliStubWings(deploy: boolean, p2: boolean): this;
    /**
     * Disables the additional physics forces applied to BMX bikes that enable them to perform tricks.
     *
     * ```
     * NativeDB Introduced: v463
     * ```
     * @param disableExtraTrickForces Set to `true` to disable the extra forces applied for tricks on BMX bicycles, making the bike behave more like a regular bicycle without trick capabilities. Set to `false` to allow BMX bikes to perform tricks normally.
     *
     * `SET_DISABLE_BMX_EXTRA_TRICK_FORCES` (0x26D99D5A82FD18E8)
     */
    static setDisableBmxExtraTrickForces(disableExtraTrickForces: boolean): void;
    /**
     * `SET_DISABLE_VEHICLE_ENGINE_FIRES` (0x91A0BD635321F145)
     */
    setDisableEngineFires(toggle: boolean): this;
    /**
     * Prevents a vehicle from exploding upon sustaining body damage from physical collisions. This can be used to increase the durability of vehicles in high-impact scenarios, such as races or combat situations, by preventing them from being destroyed due to collision-induced body damage.
     *
     * For helicopters, you might want to check [`SET_DISABLE_HELI_EXPLODE_FROM_BODY_DAMAGE`](#\_0xEDBC8405B3895CC9) instead.
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     * @param disableExplode `true` to disable explosion from body damage on collision; `false` to allow explosions as normal.
     *
     * `SET_DISABLE_EXPLODE_FROM_BODY_DAMAGE_ON_COLLISION` (0x26E13D440E7F6064)
     */
    setDisableExplodeFromBodyDamageOnCollision(disableExplode: boolean): this;
    /**
     * ```
     * True stops vtols from switching modes. Doesn't stop the sound though.
     * ```
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `SET_DISABLE_VEHICLE_FLIGHT_NOZZLE_POSITION` (0xCE2B43770B655F8F)
     */
    setDisableFlightNozzlePosition(direction: boolean): this;
    /**
     * Prevents a helicopter from exploding due to relatively minor body damage.
     *
     * ```
     * NativeDB Introduced: v1103
     * ```
     * @param disableExplode `true` to disable explosion from body damage on collision; `false` to allow explosions as normal.
     *
     * `SET_DISABLE_HELI_EXPLODE_FROM_BODY_DAMAGE` (0xEDBC8405B3895CC9)
     */
    setDisableHeliExplodeFromBodyDamage(disableExplode: boolean): this;
    /**
     * Disables wings for `Deluxo` and `Oppressor MK II`. For the Deluxo, it retracts the wings immediately, preventing flight. For the Oppressor Mk II, the wings retract after landing and take-off is not possible, though it can still glide if launched into the air.
     * @param toggle Boolean parameter where setting `true` disables the vehicle's wings, preventing flight. Setting it to `false` allows the vehicle to fly as usual.
     *
     * `SET_DISABLE_HOVER_MODE_FLIGHT` (0x2D55FE374D5FDB91)
     */
    setDisableHoverModeFlight(toggle: boolean): this;
    /**
     * `SET_DISABLE_VEHICLE_PETROL_TANK_DAMAGE` (0x37C8252A7C92D017)
     */
    setDisablePetrolTankDamage(toggle: boolean): this;
    /**
     * `SET_DISABLE_VEHICLE_PETROL_TANK_FIRES` (0x465BF26AB9684352)
     */
    setDisablePetrolTankFires(toggle: boolean): this;
    /**
     * `SET_DISABLE_PRETEND_OCCUPANTS` (0x25367DE49D64CF16)
     */
    setDisablePretendOccupants(toggle: boolean): this;
    /**
     * `SET_DISABLE_RANDOM_TRAINS_THIS_FRAME` (0xD4B8E3D1917BC86B)
     */
    static setDisableRandomTrainsThisFrame(toggle: boolean): void;
    /**
     * `SET_DISABLE_SUPERDUMMY_MODE` (0xB088E9A47AE6EDD5)
     */
    setDisableSuperdummyMode(p1: boolean): this;
    /**
     * `SET_VEHICLE_DISABLE_TOWING` (0x2B6747FAA9DB9D6B)
     */
    setDisableTowing(toggle: boolean): this;
    /**
     * Disables turret movement when called in a loop. You can still fire and aim. You cannot shoot backwards though.
     *
     * ```
     * NativeDB Introduced: v1365
     * ```
     *
     * `SET_DISABLE_TURRET_MOVEMENT_THIS_FRAME` (0xE615BB7A7752C76A)
     */
    setDisableTurretMovementThisFrame(turretIdx: number): this;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `SET_DISABLE_VEHICLE_UNK` (0x143921E45EC44D62)
     */
    static setDisableUnk(toggle: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `SET_DISABLE_VEHICLE_UNK_2` (0x211E95CE9903940C)
     */
    static setDisableUnk2(toggle: boolean): void;
    /**
     * R\* used it to "remove" vehicle windows when "nightshark" had some mod, which adding some kind of armored windows. When enabled, you can't break vehicles glass. All your bullets wiil shoot through glass. You also will not able to break the glass with any other way (hitting and etc)
     * @param toggle True disables the collision, false enables the collision
     *
     * `SET_DISABLE_VEHICLE_WINDOW_COLLISIONS` (0x1087BC8EC540DAEB)
     */
    setDisableWindowCollisions(toggle: boolean): this;
    /**
     * ```
     * Toggles to render distant vehicles. They may not be vehicles but images to look like vehicles.
     * ```
     *
     * `SET_DISTANT_CARS_ENABLED` (0xF796359A959DF65D)
     */
    static setDistantCarsEnabled(toggle: boolean): void;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `SET_VEHICLE_DOOR_BROKEN` (0xD4D4F6A4AB575A33)
     */
    setDoorBroken(doorIndex: number, deleteDoor: boolean): this;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `SET_VEHICLE_DOOR_CAN_BREAK` (0x2FA133A4A9D37ED8)
     */
    setDoorCanBreak(doorIndex: number, isBreakable: boolean): this;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     * @param speed 5 is fast, 1 is slow 3 is medium
     *
     * `SET_VEHICLE_DOOR_CONTROL` (0xF2BFA0430F0A0FCB)
     */
    setDoorControl(doorIndex: number, speed: number, angle: number): this;
    /**
     * See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     *
     * `SET_VEHICLE_DOOR_LATCHED` (0xA5A9653A8D2CAF48)
     */
    setDoorLatched(doorIndex: number, forceClose: boolean, lock: boolean, p4: boolean): this;
    /**
     * Sets the specified door index open on the passed vehicle. See [`IS_VEHICLE_DOOR_FULLY_OPEN`](#\_0x3E933CFF7B111C22).
     * @param doorIndex Index of the door you want to open (0-7)
     * @param loose Whether the door is "loose" (if true the doors have no "spring" and can be closed easily.)
     * @param openInstantly Whether the doors open instantly (if true this native seems to ignore loose)
     *
     * `SET_VEHICLE_DOOR_OPEN` (0x7C65DAC73C35C862)
     */
    setDoorOpen(doorIndex: number, loose: boolean, openInstantly: boolean): this;
    /**
     * Sets the specified door index shut on the passed vehicle.
     *
     * ```cpp
     * enum eDoorId
     * {
     * 	VEH_EXT_DOOR_DSIDE_F = 0,
     * 	VEH_EXT_DOOR_DSIDE_R = 1,
     * 	VEH_EXT_DOOR_PSIDE_F = 2,
     * 	VEH_EXT_DOOR_PSIDE_R = 3,
     * 	VEH_EXT_BONNET = 4,
     * 	VEH_EXT_BOOT = 5,
     * 	// 0x872E72B8 = 0xFFFFFFFF,
     * }
     * ```
     * @param doorIndex Index of the door you want to close.
     * @param closeInstantly Whether the doors close instantly.
     *
     * `SET_VEHICLE_DOOR_SHUT` (0x93D9BD300D7789E5)
     */
    setDoorShut(doorIndex: DoorId | (number & {}), closeInstantly: boolean): this;
    /**
     * Locks the doors of a specified vehicle to a defined lock state, affecting how players and NPCs can interact with the vehicle.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * ```cpp
     * enum eVehicleLockState {
     *     // No specific lock state, vehicle behaves according to the game's default settings.
     *     VEHICLELOCK_NONE = 0,
     *     // Vehicle is fully unlocked, allowing free entry by players and NPCs.
     *     VEHICLELOCK_UNLOCKED = 1,
     *     // Vehicle is locked, preventing entry by players and NPCs.
     *     VEHICLELOCK_LOCKED = 2,
     *     // Vehicle locks out only players, allowing NPCs to enter.
     *     VEHICLELOCK_LOCKOUT_PLAYER_ONLY = 3,
     *     // Vehicle is locked once a player enters, preventing others from entering.
     *     VEHICLELOCK_LOCKED_PLAYER_INSIDE = 4,
     *     // Vehicle starts in a locked state, but may be unlocked through game events.
     *     VEHICLELOCK_LOCKED_INITIALLY = 5,
     *     // Forces the vehicle's doors to shut and lock.
     *     VEHICLELOCK_FORCE_SHUT_DOORS = 6,
     *     // Vehicle is locked but can still be damaged.
     *     VEHICLELOCK_LOCKED_BUT_CAN_BE_DAMAGED = 7,
     *     // Vehicle is locked, but its trunk/boot remains unlocked.
     *     VEHICLELOCK_LOCKED_BUT_BOOT_UNLOCKED = 8,
     *     // Vehicle is locked and does not allow passengers, except for the driver.
     *     VEHICLELOCK_LOCKED_NO_PASSENGERS = 9,
     *     // Vehicle is completely locked, preventing entry entirely, even if previously inside.
     *     VEHICLELOCK_CANNOT_ENTER = 10
     * };
     *
     * ```
     * @param doorLockStatus The lock state to apply to the vehicle's doors, see `eVehicleLockState`.
     *
     * `SET_VEHICLE_DOORS_LOCKED` (0xB664292EAECF7FA6)
     */
    setDoorsLocked(doorLockStatus: VehicleLockState | (number & {})): this;
    /**
     * `SET_VEHICLE_DOORS_LOCKED_FOR_ALL_PLAYERS` (0xA2F80B8D040727CC)
     */
    setDoorsLockedForAllPlayers(toggle: boolean): this;
    /**
     * `SET_VEHICLE_DOORS_LOCKED_FOR_NON_SCRIPT_PLAYERS` (0x9737A37136F07E75)
     */
    setDoorsLockedForNonScriptPlayers(toggle: boolean): this;
    /**
     * `SET_VEHICLE_DOORS_LOCKED_FOR_PLAYER` (0x517AAF684BB50CD1)
     */
    setDoorsLockedForPlayer(player: Player | number, toggle: boolean): this;
    /**
     * `SET_VEHICLE_DOORS_LOCKED_FOR_TEAM` (0xB81F6D4A8F5EEBA8)
     */
    setDoorsLockedForTeam(team: number, toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v1365
     * ```
     *
     * `SET_VEHICLE_DOORS_LOCKED_FOR_UNK` (0x203B527D1B77904C)
     */
    setDoorsLockedForUnk(toggle: boolean): this;
    /**
     * ```
     * Closes all doors of a vehicle:
     * ```
     *
     * `SET_VEHICLE_DOORS_SHUT` (0x781B3D62BB013EF5)
     */
    setDoorsShut(closeInstantly: boolean): this;
    /**
     * ```
     * Money pickups are created around cars when they explode. Only works when the vehicle model is a car. A single pickup is between 1 and 18 dollars in size. All car models seem to give the same amount of money.
     * youtu.be/3arlUxzHl5Y
     * i.imgur.com/WrNpYFs.jpg
     * ```
     *
     * `SET_VEHICLE_DROPS_MONEY_WHEN_BLOWN_UP` (0x068F64F2470F9656)
     */
    setDropsMoneyWhenBlownUp(toggle: boolean): this;
    /**
     * Enable/Disables global slipstream physics
     *
     * `SET_ENABLE_VEHICLE_SLIPSTREAMING` (0xE6C0C80B8C867537)
     */
    static setEnableSlipstreaming(toggle: boolean): void;
    /**
     * `SET_VEHICLE_ENGINE_CAN_DEGRADE` (0x983765856F2564F9)
     */
    setEngineCanDegrade(toggle: boolean): this;
    /**
     * Starts or stops the engine on the specified vehicle.
     * From what I've tested when I do this to a helicopter the propellers turn off after the engine has started.
     * @param value true to turn the vehicle on; false to turn it off.
     * @param instantly if true, the vehicle will be set to the state immediately; otherwise, the current driver will physically turn on or off the engine.
     * @param disableAutoStart If true, the system will prevent the engine from starting when the player got into it.
     *
     * `SET_VEHICLE_ENGINE_ON` (0x2497C4717C8B881E)
     */
    setEngineOn(value: boolean, instantly: boolean, disableAutoStart: boolean): this;
    /**
     * Incorrectly named `SET_VEHICLE_EXCLUSIVE_DRIVER`; likely `SET_VEHICLE_ALLOW_*`.
     *
     * Toggles a flag related to `SET_VEHICLE_EXCLUSIVE_DRIVER`, however, doesn't enable that feature (or trigger script events related to it).
     *
     * See [`_SET_VEHICLE_EXCLUSIVE_DRIVER_2`](#\_0xB5C51B5502E85E83).
     *
     * ```
     * NativeDB Removed Parameter 2: int index
     * ```
     *
     * `SET_VEHICLE_EXCLUSIVE_DRIVER` (0x41062318F23ED854)
     */
    setExclusiveDriver(toggle: boolean): this;
    /**
     * The **actual** [`SET_VEHICLE_EXCLUSIVE_DRIVER`](#\_0x41062318F23ED854) native.
     *
     * `SET_VEHICLE_EXCLUSIVE_DRIVER_2` (0xB5C51B5502E85E83)
     */
    setExclusiveDriver2(ped: Ped | number, index: number): this;
    /**
     * ```
     * Sets a vehicle to be strongly resistant to explosions. p0 is the vehicle; set p1 to false to toggle the effect on/off.
     * ```
     *
     * `SET_VEHICLE_EXPLODES_ON_HIGH_EXPLOSION_DAMAGE` (0x71B0892EC081D60A)
     */
    setExplodesOnHighExplosionDamage(toggle: boolean): this;
    /**
     * ```
     * Max value is 32767
     * ```
     *
     * `SET_VEHICLE_EXTENDED_REMOVAL_RANGE` (0x79DF7E806202CE01)
     */
    setExtendedRemovalRange(range: number): this;
    /**
     * ```
     * Note: only some vehicle have extras
     * extra ids are from 1 - 9 depending on the vehicle
     * -------------------------------------------------
     * ^ not sure if outdated or simply wrong. Max extra ID for b944 is 14
     * -------------------------------------------------
     * p2 is not a on/off toggle. mostly 0 means on and 1 means off.
     * not sure if it really should be a BOOL.
     * -------------------------------------------------
     * Confirmed p2 does not work as a bool. Changed to int. [0=on, 1=off]
     * ```
     *
     * `SET_VEHICLE_EXTRA` (0x7EE3A3C5E4A40CC9)
     */
    setExtra(extraId: number, disable: boolean): this;
    /**
     * ```
     * They use the same color indexs as SET_VEHICLE_COLOURS.
     * ```
     *
     * `SET_VEHICLE_EXTRA_COLOURS` (0x2036F561ADD12E33)
     */
    setExtraColours(pearlescentColor: number, wheelColor: number): this;
    /**
     * `SET_FAR_DRAW_VEHICLES` (0x26324F33423F3CC3)
     */
    static setFarDrawVehicles(toggle: boolean): void;
    /**
     * Fix a given vehicle.
     * If the vehicle's engine's broken then you cannot fix it with this native.
     *
     * `SET_VEHICLE_FIXED` (0x115722B1B9C14C1C)
     */
    setFixed(): this;
    /**
     * This native is a setter for [`GET_VEHICLE_HAS_FLAG`](#\_0xD85C9F57).
     * @param flagIndex Flag index.
     * @param value `true` to enable the flag, `false` to disable it.
     *
     * `SET_VEHICLE_FLAG` (0x63AE1A34)
     */
    setFlag(flagIndex: number, value: boolean): boolean;
    /**
     * `SET_VEHICLE_FLIGHT_NOZZLE_POSITION_IMMEDIATE` (0x9AA47FFF660CB932)
     */
    setFlightNozzlePositionImmediate(angle: number): this;
    /**
     * `SET_VEHICLE_FORCE_AFTERBURNER` (0xB055A34527CB8FD7)
     */
    setForceAfterburner(toggle: boolean): this;
    /**
     * `SET_FORCE_HD_VEHICLE` (0x97CE68CB032583F0)
     */
    setForceHd(toggle: boolean): this;
    /**
     * Sets whether a boat should remain in the non-physical, low LOD anchor mode even when a player is driving it.
     *
     * **Note**: This native requires [SET_BOAT_REMAINS_ANCHORED_WHILE_PLAYER_IS_DRIVER](#\_0xE3EBAAE484798530) to be set to `true` to work properly.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param toggle Set the forced low LOD anchor mode. If `true`, the boat will remain in low LOD anchor mode even when a player is driving.
     *
     * `SET_FORCE_LOW_LOD_ANCHOR_MODE` (0xB28B1FE5BFADD7F5)
     */
    setForceLowLodAnchorMode(toggle: boolean): this;
    /**
     * ```
     * 0.0 = Lowest 1.0 = Highest. This is best to be used if you wanna pick-up a car since un-realistically on GTA V forklifts can't pick up much of anything due to vehicle mass. If you put this under a car then set it above 0.0 to a 'lifted-value' it will raise the car with no issue lol
     * ```
     *
     * `SET_FORKLIFT_FORK_HEIGHT` (0x37EBBF3117BD6A25)
     */
    setForkliftForkHeight(height: number): this;
    /**
     * ```
     * SCALE: Setting the speed to 30 would result in a speed of roughly 60mph, according to speedometer.
     * Speed is in meters per second
     * You can convert meters/s to mph here:
     * http://www.calculateme.com/Speed/MetersperSecond/ToMilesperHour.htm
     * ```
     *
     * `SET_VEHICLE_FORWARD_SPEED` (0xAB54A438726D25D5)
     */
    setForwardSpeed(speed: number): this;
    /**
     * ```
     * Seems to be related to the metal parts, not tyres (like i was expecting lol)
     * Must be called every tick.
     * ```
     *
     * `SET_VEHICLE_FRICTION_OVERRIDE` (0x1837AF7C627009BA)
     */
    setFrictionOverride(friction: number): this;
    /**
     * ```
     * It switch to highbeam when p1 is set to true.
     * ```
     *
     * `SET_VEHICLE_FULLBEAM` (0x8B7FD87F0DDB421E)
     */
    setFullbeam(toggle: boolean): this;
    /**
     * Focuses the camera on the specified vehicle.
     * @param offset Position offset
     * @param time Effect duration
     * @param easeInTime Effect fade in duration
     * @param easeOutTime EFfect fade out duration
     *
     * `SET_GAMEPLAY_VEHICLE_HINT` (0xA2297E18F3E71C2E)
     */
    setGameplayHint(offset: Vec3Like, p4: boolean, time: number, easeInTime: number, easeOutTime: number): this;
    /**
     * `SET_GARBAGE_TRUCKS` (0x2AFD795EEAC8D30D)
     */
    static setGarbageTrucks(toggle: boolean): void;
    /**
     * Sets the vehicles gear ratio on choosen gear, reverse gear needs to be a negative float and forward moving gear needs to be a positive float. Refer to the examples if confused.
     * @param gear The vehicles gear you want to change.
     * @param ratio The gear ratio you want to use.
     *
     * `SET_VEHICLE_GEAR_RATIO` (0x496EF2F2)
     */
    setGearRatio(gear: number, ratio: number): this;
    /**
     * ```
     * Allows creation of CEventShockingPlaneFlyby, CEventShockingHelicopterOverhead, and other(?) Shocking events
     * ```
     *
     * `SET_VEHICLE_GENERATES_ENGINE_SHOCKING_EVENTS` (0x279D50DE5652D935)
     */
    setGeneratesEngineShockingEvents(toggle: boolean): this;
    /**
     * Specifies an area of interest where cargens will focus on spawning vehicles
     *
     * You can clear the area of interest with [`CLEAR_VEHICLE_GENERATOR_AREA_OF_INTEREST`](#\_0x0A436B8643716D14)
     * @param coords The coordinate of the central point of the area of interest.
     * @param radius The radius around the central point, defining the size of the area of interest
     *
     * `SET_VEHICLE_GENERATOR_AREA_OF_INTEREST` (0x9A75585FB2E54FAD)
     */
    static setGeneratorAreaOfInterest(coords: Vec3Like, radius: number): void;
    /**
     * `SET_VEHICLE_GRAVITY` (0x89F149B6131E57DA)
     */
    setGravity(toggle: boolean): this;
    /**
     * Sets a handling override for a specific vehicle. Certain handling flags can only be set globally using `SET_HANDLING_FIELD`, this might require some experimentation.
     * Example: `SetVehicleHandlingField(vehicle, 'CHandlingData', 'fSteeringLock', 360.0)`
     * @param class_ The handling class to set. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to set. These match the keys in `handling.meta`.
     * @param value The value to set.
     *
     * `SET_VEHICLE_HANDLING_FIELD` (0x2BA40795)
     */
    setHandlingField(class_: string, fieldName: string, value: number): this;
    /**
     * Sets a handling override for a specific vehicle. Certain handling flags can only be set globally using `SET_HANDLING_FLOAT`, this might require some experimentation.
     * Example: `SetVehicleHandlingFloat(vehicle, 'CHandlingData', 'fSteeringLock', 360.0)`
     * @param class_ The handling class to set. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to set. These match the keys in `handling.meta`.
     * @param value The floating-point value to set.
     *
     * `SET_VEHICLE_HANDLING_FLOAT` (0x488C86D2)
     */
    setHandlingFloat(class_: string, fieldName: string, value: number): this;
    /**
     * `SET_VEHICLE_HANDLING_HASH_FOR_AI` (0x10655FAB9915623D)
     */
    setHandlingHashForAi(hash: number | string): this;
    /**
     * Sets a handling override for a specific vehicle. Certain handling flags can only be set globally using `SET_HANDLING_INT`, this might require some experimentation.
     * @param class_ The handling class to set. Only "CHandlingData" is supported at this time.
     * @param fieldName The field name to set. These match the keys in `handling.meta`.
     * @param value The integer value to set.
     *
     * `SET_VEHICLE_HANDLING_INT` (0xC37F4CF9)
     */
    setHandlingInt(class_: string, fieldName: string, value: number): this;
    /**
     * `SET_VEHICLE_HAS_BEEN_DRIVEN_FLAG` (0x02398B627547189C)
     */
    setHasBeenDrivenFlag(toggle: boolean): this;
    /**
     * `SET_VEHICLE_HAS_BEEN_OWNED_BY_PLAYER` (0x2B5F9D2AF1F1722D)
     */
    setHasBeenOwnedByPlayer(owned: boolean): this;
    /**
     * `SET_VEHICLE_HAS_MUTED_SIRENS` (0xD8050E0EB60CF274)
     */
    setHasMutedSirens(toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_VEH_HAS_RADIO_OVERRIDE` (0x3E45765F3FBB582F)
     */
    setHasRadioOverride(): this;
    /**
     * ```
     * if true, axles won't bend.
     * ```
     *
     * `SET_VEHICLE_HAS_STRONG_AXLES` (0x92F0CF722BC4202F)
     */
    setHasStrongAxles(toggle: boolean): this;
    /**
     * Sets whether the vehicle's lights can be broken.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param toggle Set the lights' breakability `true` makes lights unbreakable, `false` allows them to break.
     *
     * `SET_VEHICLE_HAS_UNBREAKABLE_LIGHTS` (0x1AA8A837D2169D94)
     */
    setHasUnbreakableLights(toggle: boolean): this;
    /**
     * Sets the vehicle headlight shadow flags.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * ```cpp
     * enum eVehicleHeadlightShadowFlags {
     *     // Default (Lights can be toggled between off, normal and high beams)
     *     NO_HEADLIGHT_SHADOWS = 0,
     *     // Lights Disabled (Lights are fully disabled, cannot be toggled)
     *     HEADLIGHTS_CAST_DYNAMIC_SHADOWS = 1,
     *     // Always On (Lights can be toggled between normal and high beams)
     *     HEADLIGHTS_CAST_STATIC_SHADOWS = 2,
     *     HEADLIGHTS_CAST_FULL_SHADOWS = 3
     * };
     * ```
     * @param flag A value from `eVehicleHeadlightShadowFlags` representing the desired headlight shadow flag.
     *
     * `SET_VEHICLE_HEADLIGHT_SHADOWS` (0x1FD09E7390A74D54)
     */
    setHeadlightShadows(flag: VehicleHeadlightShadowFlags | (number & {})): this;
    /**
     * ```
     * Equivalent of SET_HELI_BLADES_SPEED(vehicleHandle, 1.0f);
     * this native works on planes to?
     * ```
     *
     * `SET_HELI_BLADES_FULL_SPEED` (0xA178472EBB8AE60D)
     */
    setHeliBladesFullSpeed(): this;
    /**
     * ```
     * Sets the speed of the helicopter blades in percentage of the full speed.
     * vehicleHandle: The helicopter.
     * speed: The speed in percentage, 0.0f being 0% and 1.0f being 100%.
     * ```
     *
     * `SET_HELI_BLADES_SPEED` (0xFD280B4D7F3ABC4D)
     */
    setHeliBladesSpeed(speed: number): this;
    /**
     * Set a specific offset for helis chasing target in combat
     *
     * ```
     * NativeDB Introduced: v1180
     * ```
     * @param coords Offset along the X-axis (left/right) relative to the helicopter's current position and orientation / Offset along the Y-axis (forward/backward) relative to the helicopter's current position and orientation / Offset along the Z-axis (up/down) relative to the helicopter's current position and orientation.
     *
     * `SET_HELI_COMBAT_OFFSET` (0x0A3F820A9A9A9AC5)
     */
    setHeliCombatOffset(coords: Vec3Like): this;
    /**
     * ```
     * value between 0.0 and 1.0
     * ```
     *
     * `SET_HELICOPTER_ROLL_PITCH_YAW_MULT` (0x6E0859B530A365CC)
     */
    setHelicopterRollPitchYawMult(multiplier: number): this;
    /**
     * Makes a helicopter resistant to multiple explosions. When enabled, helicopters can survive two or more explosions.
     *
     * ```
     * NativeDB Introduced: 2545
     * ```
     * @param bResistToExplosion Set to `true` to make the helicopter resistant to explosions, or `false` to disable this resistance.
     *
     * `SET_HELI_RESIST_TO_EXPLOSION` (0x8074CC1886802912)
     */
    setHeliResistToExplosion(bResistToExplosion: boolean): this;
    /**
     * Enables or disables the ability for a helicopter's tail boom to break off.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param toggle Determines whether the helicopter's tail boom can break off.
     *
     * `SET_HELI_TAIL_BOOM_CAN_BREAK_OFF` (0x3EC8BF18AA453FE9)
     */
    setHeliTailBoomCanBreakOff(toggle: boolean): this;
    /**
     * `SET_HELI_TURBULENCE_SCALAR` (0xE6F13851780394DA)
     */
    setHeliTurbulenceScalar(p1: number): this;
    /**
     * `SET_HORN_ENABLED` (0x76D683C108594D0E)
     */
    setHornEnabled(toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v1365
     * ```
     *
     * `SET_VEHICLE_HORN_VARIATION` (0x0350E7E17BA767D0)
     */
    setHornVariation(value: number): this;
    /**
     * This native allows opening or closing the wings of the Deluxo/Oppressor. For the Deluxo, wing deployment depends on sufficient altitude.
     * @param ratio Between 0.0 and 1.0. 0.0 is wings closed, 1.0 is wings open.
     *
     * `SET_HOVER_MODE_WING_RATIO` (0x70A252F60A3E036B)
     */
    setHoverModeWingRatio(ratio: number): this;
    /**
     * `SET_HYDRAULIC_RAISED` (0x28B18377EB6E25F6)
     */
    setHydraulicRaised(toggle: boolean): this;
    /**
     * `SET_HYDRAULIC_WHEEL_STATE` (0x8EA86DF356801C7D)
     */
    setHydraulicWheelState(state: number): this;
    /**
     * ```
     * Sets vehicle wheel hydraulic states transition. Known states:
     * 0 - reset
     * 1 - raise wheel (uses value arg, works just like _SET_VEHICLE_HYDRAULIC_WHEEL_VALUE)
     * 2 - jump using wheel
     * ```
     *
     * `SET_HYDRAULIC_WHEEL_STATE_TRANSITION` (0xC24075310A8B9CD1)
     */
    setHydraulicWheelStateTransition(wheelId: number, state: number, value: number, p4: number): this;
    /**
     * ```
     * Works only on vehicles that support hydraulic.
     * ```
     *
     * `SET_HYDRAULIC_WHEEL_VALUE` (0x84EA99C62CB3EF0C)
     */
    setHydraulicWheelValue(wheelId: number, value: number): this;
    /**
     * `SET_VEHICLE_INACTIVE_DURING_PLAYBACK` (0x06582AFF74894C75)
     */
    setInactiveDuringPlayback(toggle: boolean): this;
    /**
     * `SET_IN_VEHICLE_CAM_STATE_THIS_UPDATE` (0xE9EA16D6E54CDCA4)
     */
    setInCamStateThisUpdate(p1: number): this;
    /**
     * ```
     * Sets the turn signal enabled for a vehicle.
     * Set turnSignal to 1 for left light, 0 for right light.
     * ```
     *
     * `SET_VEHICLE_INDICATOR_LIGHTS` (0xB5D45264751B7DF0)
     */
    setIndicatorLights(turnSignal: number, toggle: boolean): this;
    /**
     * @param doorIndex See eDoorId declared in [`SET_VEHICLE_DOOR_SHUT`](#\_0x93D9BD300D7789E5)
     * @param doorLockStatus See eCarLock declared in [`SET_VEHICLE_DOORS_LOCKED`](#\_0xB664292EAECF7FA6)
     *
     * `SET_VEHICLE_INDIVIDUAL_DOORS_LOCKED` (0xBE70724027F85BCD)
     */
    setIndividualDoorsLocked(doorIndex: DoorId | (number & {}), doorLockStatus: number): this;
    /**
     * This native sets whether a specific vehicle influences the player's wanted level when it is involved in an incident that typically triggers a wanted response, such as being marked as a "victim" vehicle.
     *
     * This is particularly useful when utilizing the wanted system from GTA, and you want to prevent a vehicle from affecting the wanted level when it is stolen. In the decompiled scripts this native is only used to disable the influence of the vehicle on the wanted level.
     * @param influenceWantedLevel A boolean value. Set to `true` to make the vehicle influence the wanted level; `false` to prevent it from doing so.
     *
     * `SET_VEHICLE_INFLUENCES_WANTED_LEVEL` (0x0AD9E8F87FF7C16F)
     */
    setInfluencesWantedLevel(influenceWantedLevel: boolean): this;
    /**
     * `SET_VEHICLE_INTERIOR_COLOR` (0xF40DD601A65F7F19)
     */
    setInteriorColor(color: number): this;
    /**
     * `SET_VEHICLE_INTERIORLIGHT` (0xBC2042F090AF6AD3)
     */
    setInteriorlight(toggle: boolean): this;
    /**
     * ```
     * Setting this to false, makes the specified vehicle to where if you press Y your character doesn't even attempt the animation to enter the vehicle. Hence it's not considered aka ignored.
     * ```
     *
     * `SET_VEHICLE_IS_CONSIDERED_BY_PLAYER` (0x31B927BBC44156CD)
     */
    setIsConsideredByPlayer(toggle: boolean): this;
    /**
     * ```
     * p1 (toggle) was always 1 (true) except in one case in the b678 scripts.
     * ```
     *
     * `SET_VEHICLE_IS_RACING` (0x07116E24E9D1929D)
     */
    setIsRacing(toggle: boolean): this;
    /**
     * `SET_VEHICLE_IS_STOLEN` (0x67B2C79AA7FF5738)
     */
    setIsStolen(isStolen: boolean): this;
    /**
     * ```
     * Sets the wanted state of this vehicle.
     * ```
     *
     * `SET_VEHICLE_IS_WANTED` (0xF7EC25A3EBEEC726)
     */
    setIsWanted(state: boolean): this;
    /**
     * Calling this native will keep a vehicle's engine running after exiting.
     * @param toggle `true` to keep the engine on, otherwise `false`.
     *
     * `SET_VEHICLE_KEEP_ENGINE_ON_WHEN_ABANDONED` (0xB8FBC8B1330CA9B4)
     */
    setKeepEngineOnWhenAbandoned(toggle: boolean): this;
    /**
     * `SET_VEHICLE_KERS_ALLOWED` (0x99C82F8A139F3E4E)
     */
    setKersAllowed(toggle: boolean): this;
    /**
     * `SET_LAST_DRIVEN_VEHICLE` (0xACFB2463CC22BED2)
     */
    setLastDriven(): this;
    /**
     * `SET_LIGHTS_CUTOFF_DISTANCE_TWEAK` (0xBC3CCA5844452B06)
     */
    static setLightsCutoffDistanceTweak(distance: number): void;
    /**
     * `SET_VEHICLE_LOD_MULTIPLIER` (0x93AE6A61BE015BF1)
     */
    setLodMultiplier(multiplier: number): this;
    /**
     * To reset the max speed, set the `speed` value to `0.0` or lower.
     * @param speed The speed limit in meters per second.
     *
     * `SET_VEHICLE_MAX_SPEED` (0xBAA045B4E42F3C06)
     */
    setMaxSpeed(speed: number): this;
    /**
     * `SET_MISSION_TRAIN_COORDS` (0x591CA673AA6AB736)
     */
    setMissionTrainCoords(coords: Vec3Like): this;
    /**
     * ```cpp
     * // eVehicleModType values modified to conform to script native reorganization (see 0x140D25327 in 1604).
     * enum eVehicleModType
     * {
     * 	VMT_SPOILER = 0,
     * 	VMT_BUMPER_F = 1,
     * 	VMT_BUMPER_R = 2,
     * 	VMT_SKIRT = 3,
     * 	VMT_EXHAUST = 4,
     * 	VMT_CHASSIS = 5,
     * 	VMT_GRILL = 6,
     * 	VMT_BONNET = 7,
     * 	VMT_WING_L = 8,
     * 	VMT_WING_R = 9,
     * 	VMT_ROOF = 10,
     * 	VMT_ENGINE = 11,
     * 	VMT_BRAKES = 12,
     * 	VMT_GEARBOX = 13,
     * 	VMT_HORN = 14,
     * 	VMT_SUSPENSION = 15,
     * 	VMT_ARMOUR = 16,
     * 	VMT_NITROUS = 17,
     * 	VMT_TURBO = 18,
     * 	VMT_SUBWOOFER = 19,
     * 	VMT_TYRE_SMOKE = 20,
     * 	VMT_HYDRAULICS = 21,
     * 	VMT_XENON_LIGHTS = 22,
     * 	VMT_WHEELS = 23,
     * 	VMT_WHEELS_REAR_OR_HYDRAULICS = 24,
     * 	VMT_PLTHOLDER = 25,
     * 	VMT_PLTVANITY = 26,
     * 	VMT_INTERIOR1 = 27,
     * 	VMT_INTERIOR2 = 28,
     * 	VMT_INTERIOR3 = 29,
     * 	VMT_INTERIOR4 = 30,
     * 	VMT_INTERIOR5 = 31,
     * 	VMT_SEATS = 32,
     * 	VMT_STEERING = 33,
     * 	VMT_KNOB = 34,
     * 	VMT_PLAQUE = 35,
     * [...]
     *
     * `SET_VEHICLE_MOD` (0x6AF0636DDEDCB6DD)
     */
    setMod(modType: VehicleModType | (number & {}), modIndex: number, customTires: boolean): this;
    /**
     * ```
     * paintType:
     * 0: Normal
     * 1: Metallic
     * 2: Pearl
     * 3: Matte
     * 4: Metal
     * 5: Chrome
     * color: number of the color.
     * p3 seems to always be 0.
     * ```
     *
     * `SET_VEHICLE_MOD_COLOR_1` (0x43FEB945EE7F85B8)
     */
    setModColor1(paintType: number, color: number, pearlescentColor: number): this;
    /**
     * ```
     * Changes the secondary paint type and color
     * paintType:
     * 0: Normal
     * 1: Metallic
     * 2: Pearl
     * 3: Matte
     * 4: Metal
     * 5: Chrome
     * color: number of the color
     * ```
     *
     * `SET_VEHICLE_MOD_COLOR_2` (0x816562BADFDEC83E)
     */
    setModColor2(paintType: number, color: number): this;
    /**
     * This method is utilized solely for debugging purposes and is functional only in debug builds of the game. Please note that its functionality may not be available in the retail version.
     * @param name Debug name.
     *
     * `SET_VEHICLE_NAME_DEBUG` (0xBFDF984E2C22B94F)
     */
    setNameDebug(name: string): this;
    /**
     * `SET_VEHICLE_NEEDS_TO_BE_HOTWIRED` (0xFBA550EA44404EE6)
     */
    setNeedsToBeHotwired(toggle: boolean): this;
    /**
     * ```
     * Sets the neon lights of the specified vehicle on/off.
     * Indices:
     * 0 = Left
     * 1 = Right
     * 2 = Front
     * 3 = Back
     * ```
     *
     * `SET_VEHICLE_NEON_LIGHT_ENABLED` (0x2AA720E4287BF269)
     */
    setNeonLightEnabled(index: number, toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_VEHICLE_NEON_LIGHTS_COLOR_2` (0xB93B2867F7B479D1)
     */
    setNeonLightsColor2(color: number): this;
    /**
     * Sets the color of the neon lights on the specified vehicle.
     *
     * RGB values and colour names taken from the decompiled scripts:
     *
     * | Colour         |  R  |  G  |  B  |
     * |---------------|:---:|:---:|:---:|
     * | White         | 222 | 222 | 255 |
     * | Blue          | 2   | 21  | 255 |
     * | Electric Blue | 3   | 83  | 255 |
     * | Mint Green    | 0   | 255 | 140 |
     * | Lime Green    | 94  | 255 | 1   |
     * | Yellow        | 255 | 255 | 0   |
     * | Golden Shower | 255 | 150 | 0   |
     * | Orange        | 255 | 62  | 0   |
     * | Red           | 255 | 1   | 1   |
     * | Pony Pink     | 255 | 50  | 100 |
     * | Hot Pink      | 255 | 5   | 190 |
     * | Purple        | 35  | 1   | 255 |
     * | Blacklight    | 15  | 3   | 255 |
     *
     * `SET_VEHICLE_NEON_LIGHTS_COLOUR` (0x8E0A582209A62695)
     */
    setNeonLightsColour(r_: number, g: number, b: number): this;
    /**
     * `SET_NETWORK_VEHICLE_AS_GHOST` (0x6274C4712850841E)
     */
    setNetworkAsGhost(toggle: boolean): this;
    /**
     * ```
     * Enables a periodic ShapeTest within the NetBlender and invokes rage::netBlenderLinInterp::GoStraightToTarget (or some functional wrapper).
     * ```
     *
     * `SET_NETWORK_ENABLE_VEHICLE_POSITION_CORRECTION` (0x838DA0936A24ED4D)
     */
    setNetworkEnablePositionCorrection(toggle: boolean): this;
    /**
     * ```
     * rage::netBlenderLinInterp::GetPositionMaxForUpdateLevel
     * ```
     *
     * `SET_NETWORK_VEHICLE_POSITION_UPDATE_MULTIPLIER` (0xA2A707979FE754DC)
     */
    setNetworkPositionUpdateMultiplier(multiplier: number): this;
    /**
     * ```
     * NativeDB Introduced: 3095
     * ```
     *
     * Activates or deactivates the nitrous system in the specified vehicle, based on the boolean value provided.
     * You can clear the nitrous with [`CLEAR_NITROUS`](#\_0xC889AE921400E1ED), if you want to have more control on the nitrous and those settings, use [`SET_OVERRIDE_NITROUS_LEVEL`](#\_0xC8E9B6B71B8E660D)
     * @param isActive A boolean value where `true` activates the nitrous system and `false` deactivates it.
     *
     * `SET_NITROUS_IS_ACTIVE` (0x465EEA70AF251045)
     */
    setNitrousIsActive(isActive: boolean): this;
    /**
     * `SET_NUMBER_OF_PARKED_VEHICLES` (0xCAA15F13EBD417FF)
     */
    static setNumberOfParkedVehicles(value: number): void;
    /**
     * ```
     * Sets a vehicle on the ground on all wheels.  Returns whether or not the operation was successful.
     * ```
     *
     * ```
     * NativeDB Added Parameter 2: float p1
     * ```
     *
     * `SET_VEHICLE_ON_GROUND_PROPERLY` (0x49733E92263139D1)
     */
    setOnGroundProperly(): boolean;
    /**
     * Enables or disables the opening of a vehicle's rear doors in the event of a sticky bomb explosion. This native is effective for armored vehicles, such as the Stockade (Brinks vehicle), allowing the rear doors to be opened through controlled explosions, which might otherwise remain locked due to the vehicle nature.
     * @param toggle A boolean value where `true` allows the rear doors to open upon explosion, and `false` prevents them from opening.
     *
     * `SET_OPEN_REAR_DOORS_ON_EXPLOSION` (0x1B212B26DD3C04DF)
     */
    setOpenRearDoorsOnExplosion(toggle: boolean): this;
    /**
     * Set state to true to extend the wings, false to retract them.
     * @param extend Set to true to extend the wings, false to retract them.
     *
     * `SET_OPPRESSOR_TRANSFORM_STATE` (0x544996C0081ABDEB)
     */
    setOppressorTransformState(extend: boolean): this;
    /**
     * ```
     * Tested on the player's current vehicle. Unless you kill the driver, the vehicle doesn't loose control, however, if enabled, explodeOnImpact is still active. The moment you crash, boom.
     * ```
     *
     * `SET_VEHICLE_OUT_OF_CONTROL` (0xF19D095E42D430CC)
     */
    setOutOfControl(killDriver: boolean, explodeOnImpact: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v1604
     * NativeDB Added Parameter 2 (2060): float durationMod : A multiplier applied to the default nitrous duration (default is 3 seconds).
     * NativeDB Added Parameter 3 (2060): float power : A multiplier applied to the default nitrous power multiplier (default is 3).
     * NativeDB Added Parameter 4 (2060): float rechargeTime : A multiplier applied to the default nitrous recharge rate.
     * NativeDB Added Parameter 5 (2060): BOOL disableSound : A boolean to disable the default nitrous sound when the nitrous is active.
     * ```
     *
     * Overrides the default settings of a vehicle's nitrous system, allowing custom control over its performance characteristics.
     * @param override A boolean toggle to enable or disable the override settings.
     *
     * `SET_OVERRIDE_NITROUS_LEVEL` (0xC8E9B6B71B8E660D)
     */
    setOverrideNitrousLevel(override: boolean): this;
    /**
     * `SET_VEHICLE_PARACHUTE_ACTIVE` (0x0BFFB028B3DD0A97)
     */
    setParachuteActive(active: boolean): this;
    /**
     * ```
     * parachuteModel = 230075693
     * ```
     *
     * `SET_VEHICLE_PARACHUTE_MODEL` (0x4D610C6B56031351)
     */
    setParachuteModel(modelHash: ModelLike): this;
    /**
     * ```
     * colorIndex = 0 - 7
     * ```
     *
     * `SET_VEHICLE_PARACHUTE_TEXTURE_VARIATION` (0xA74AD2439468C883)
     */
    setParachuteTextureVariation(textureVariation: number): this;
    /**
     * `SET_PARKED_VEHICLE_DENSITY_MULTIPLIER_THIS_FRAME` (0xEAE6DCC7EEE3DB1D)
     */
    static setParkedDensityMultiplierThisFrame(multiplier: number): void;
    /**
     * `SET_PARTICLE_FX_CAM_INSIDE_NONPLAYER_VEHICLE` (0xACEE6F360FC1F6B6)
     */
    setParticleFxCamInsideNonplayer(p1: boolean): this;
    /**
     * ```
     * min: 1.9f, max: 100.0f
     * ```
     *
     * `SET_PICKUP_ROPE_LENGTH_FOR_CARGOBOB` (0x877C1EAEAC531023)
     */
    setPickupRopeLengthForCargobob(length1: number, length2: number, state: boolean): this;
    /**
     * Set the vehicle's pitch bias. Only works on planes.
     * @param value Pitch bias value.
     *
     * `SET_VEHICLE_PITCH_BIAS` (0x2A6CC9F2)
     */
    setPitchBias(value: number): this;
    /**
     * ```
     * Works just like SET_VEHICLE_ENGINE_HEALTH, didn't saw any difference. But this native works only for planes.
     * ```
     *
     * `SET_PLANE_ENGINE_HEALTH` (0x2A86A0475B6A1434)
     */
    setPlaneEngineHealth(health: number): this;
    /**
     * `SET_PLANE_PROPELLERS_HEALTH` (0x4C815EB175086F84)
     */
    setPlanePropellersHealth(health: number): this;
    /**
     * `SET_PLANE_RESIST_TO_EXPLOSION` (0xE16142B94664DEFD)
     */
    setPlaneResistToExplosion(toggle: boolean): this;
    /**
     * Adjusts the scale of damage applied to a specified section of a plane.
     * In the decompiled scripts the `damageScale` is always set to `0f` (maybe to disable damages on the specified section)
     *
     * ```cpp
     * enum ePlaneDamageSection {
     *     WING_L = 0,
     *     WING_R = 1,
     *     TAIL = 2,
     *     ENGINE_L = 3,
     *     ENGINE_R = 4,
     *     ELEVATOR_L = 5,
     *     ELEVATOR_R = 6,
     *     AILERON_L = 7,
     *     AILERON_R = 8,
     *     RUDDER = 9,
     *     RUDDER_2 = 10,
     *     AIRBRAKE_L = 11,
     *     AIRBRAKE_R = 12
     * }
     * ```
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     * @param damageSection Specific section of the plane, as defined in the `ePlaneDamageSection` enum, where the damage scale will be adjusted.
     * @param damageScale A float value representing the scale of damage to be applied to the specified section.
     *
     * `SET_PLANE_SECTION_DAMAGE_SCALE` (0x0BBB9A7A8FFE931B)
     */
    setPlaneSectionDamageScale(damageSection: PlaneDamageSection | (number & {}), damageScale: number): this;
    /**
     * This native sets the turbulence multiplier. It only works for planes.
     * 0.0 = no turbulence at all.
     * 1.0 = heavy turbulence.
     *
     * Works by just calling it once, does not need to be called every tick.
     * @param multiplier The turbulence multiplier. Value between 0.0 and 1.0
     *
     * `SET_PLANE_TURBULENCE_MULTIPLIER` (0xAD2D28A1AFDFF131)
     */
    setPlaneTurbulenceMultiplier(multiplier: number): this;
    /**
     * `SET_PLAYBACK_SPEED` (0x6683AB880E427778)
     */
    setPlaybackSpeed(speed: number): this;
    /**
     * Identical to SET_PLAYBACK_TO_USE_AI_TRY_TO_REVERT_BACK_LATER with 0 as arguments for p1 and p3.
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     *
     * `SET_PLAYBACK_TO_USE_AI` (0xA549C3B37EA28131)
     */
    setPlaybackToUseAi(drivingStyle: number): this;
    /**
     * ```
     * Time is number of milliseconds before reverting, zero for indefinitely.
     * ```
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     *
     * `SET_PLAYBACK_TO_USE_AI_TRY_TO_REVERT_BACK_LATER` (0x6E63860BBB190730)
     */
    setPlaybackToUseAiTryToRevertBackLater(time: number, drivingStyle: number, p3: boolean): this;
    /**
     * Enable player vehicle specific alarm disarm/arm sound triggering
     *
     * `SET_PLAYER_VEHICLE_ALARM_AUDIO_ACTIVE` (0x6FDDAD856E36988A)
     */
    setPlayerAlarmAudioActive(active: boolean): this;
    /**
     * `SET_PLAYERS_LAST_VEHICLE` (0xBCDF8BAF56C87B6A)
     */
    setPlayersLast(): this;
    /**
     * Sets flag on vehicle that changes behaviour in relation to when player gets wanted level
     *
     * `SET_POLICE_FOCUS_WILL_TRACK_VEHICLE` (0x4E74E62E0A97E901)
     */
    setPoliceFocusWillTrack(p1: boolean): this;
    /**
     * `SET_VEHICLE_PROVIDES_COVER` (0x5AFEEDD9BB2899D7)
     */
    setProvidesCover(toggle: boolean): this;
    /**
     * ```
     * can't seem to enable radio on cop cars etc
     * ```
     *
     * `SET_VEHICLE_RADIO_ENABLED` (0x3B988190C0AA6C0B)
     */
    setRadioEnabled(toggle: boolean): this;
    /**
     * `SET_VEHICLE_RADIO_LOUD` (0xBB6F1CAEC68B0BCE)
     */
    setRadioLoud(loud: boolean): this;
    /**
     * Find the radio station list [here](https://gist.github.com/4mmonium/b47d6512a2d992cbf4eea15d9038b581)
     *
     * `SET_VEH_RADIO_STATION` (0x1B9C0099CB942AC6)
     */
    setRadioStation(radioStation: string): this;
    /**
     * `SET_VEHICLE_RAMP_LAUNCH_MODIFIER` (0xEFC13B1CE30D755D)
     */
    setRampLaunchModifier(p1: number): this;
    /**
     * `SET_VEHICLE_RAMP_SIDEWAYS_LAUNCH_MOTION` (0x1BBAC99C0BC53656)
     */
    setRampSidewaysLaunchMotion(toggle: boolean): this;
    /**
     * `SET_VEHICLE_RAMP_UPWARDS_LAUNCH_MOTION` (0x756AE6E962168A04)
     */
    setRampUpwardsLaunchMotion(toggle: boolean): this;
    /**
     * `SET_RANDOM_BOATS` (0x84436EC293B1415F)
     */
    static setRandomBoats(toggle: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_RANDOM_BOATS_IN_MP` (0xDA5E12F728DB30CA)
     */
    static setRandomBoatsInMp(toggle: boolean): void;
    /**
     * `SET_RANDOM_VEHICLE_DENSITY_MULTIPLIER_THIS_FRAME` (0xB3B3359379FE77D3)
     */
    static setRandomDensityMultiplierThisFrame(multiplier: number): void;
    /**
     * Enables spawning random trains on the preset tracks.
     *
     * Requires [`SWITCH_TRAIN_TRACK`](#\_0xFD813BB7DB977F20) and [`SET_TRAIN_TRACK_SPAWN_FREQUENCY`](#\_0x21973BBF8D17EDFA) to be set.
     * @param toggle Whether to enable random trains.
     *
     * `SET_RANDOM_TRAINS` (0x80D9F74197EA47D9)
     */
    static setRandomTrains(toggle: boolean): void;
    /**
     * `SET_VEHICLE_RECEIVES_RAMP_DAMAGE` (0x28D034A93FE31BF5)
     */
    setReceivesRampDamage(toggle: boolean): this;
    /**
     * Lowers the vehicle's stance. Only works for vehicles that support this feature.
     *
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_REDUCE_DRIFT_VEHICLE_SUSPENSION` (0x3A375167F5782A65)
     */
    setReduceDriftSuspension(enable: boolean): this;
    /**
     * ```
     * Reduces grip significantly so it's hard to go anywhere.
     * ```
     *
     * `SET_VEHICLE_REDUCE_GRIP` (0x222FF6A823D122E2)
     */
    setReduceGrip(toggle: boolean): this;
    /**
     * Often used in conjunction with: [SET_VEHICLE_REDUCE_GRIP](#\_0x222FF6A823D122E2).
     *
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `SET_VEHICLE_REDUCE_TRACTION` (0x6DEE944E1EE90CFB)
     */
    setReduceTraction(val: number): this;
    /**
     * ```
     * makes the train all jumbled up and derailed as it moves on the tracks (though that wont stop it from its normal operations)
     * ```
     *
     * `SET_RENDER_TRAIN_AS_DERAILED` (0x317B11A312DF5534)
     */
    setRenderTrainAsDerailed(toggle: boolean): this;
    /**
     * `SET_VEHICLE_ROCKET_BOOST_ACTIVE` (0x81E1552E35DC3839)
     */
    setRocketBoostActive(active: boolean): this;
    /**
     * `SET_VEHICLE_ROCKET_BOOST_PERCENTAGE` (0xFEB2DDED3509562E)
     */
    setRocketBoostPercentage(percentage: number): this;
    /**
     * `SET_VEHICLE_ROCKET_BOOST_REFILL_TIME` (0xE00F2AB100B76E89)
     */
    setRocketBoostRefillTime(time: number): this;
    /**
     * Set the vehicle's roll bias. Only works on planes.
     * @param value Roll bias value.
     *
     * `SET_VEHICLE_ROLL_BIAS` (0x264B45DE)
     */
    setRollBias(value: number): this;
    /**
     * `SET_VEHICLE_RUDDER_BROKEN` (0x09606148B6C71DEF)
     */
    setRudderBroken(toggle: boolean): this;
    /**
     * ```
     * Only called once in the decompiled scripts. Presumably activates the specified generator.
     * ```
     *
     * `SET_SCRIPT_VEHICLE_GENERATOR` (0xD9D620E0AC6DC4B0)
     */
    static setScriptGenerator(vehicleGenerator: number, enabled: boolean): void;
    /**
     * ```
     * Only works during nighttime.
     * ```
     *
     * `SET_VEHICLE_SEARCHLIGHT` (0x14E85C5EE7A4D542)
     */
    setSearchlight(toggle: boolean, canBeUsedByAI: boolean): this;
    /**
     * ```
     * Adds some kind of shadow to the vehicle.
     * -1 disables the effect.
     * DISABLE_*
     * ```
     *
     * `SET_VEHICLE_SHADOW_EFFECT` (0xF0E4BA16D1DB546C)
     */
    setShadowEffect(p1: number, p2: number): this;
    /**
     * ```
     * If set to TRUE, it seems to suppress door noises and doesn't allow the horn to be continuous.
     * ```
     *
     * `SET_VEHICLE_SILENT` (0x9D44FCCE98450843)
     */
    setSilent(toggle: boolean): this;
    /**
     * ```
     * Activate siren on vehicle (Only works if the vehicle has a siren).
     * ```
     *
     * `SET_VEHICLE_SIREN` (0xF4924635A19EB37D)
     */
    setSiren(toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_SIREN_KEEP_ON` (0xF584CF8529B51434)
     */
    setSirenKeepOn(toggle: boolean): this;
    /**
     * `SET_SIREN_WITH_NO_DRIVER` (0x1FEF0683B96EBCF2)
     */
    setSirenWithNoDriver(toggle: boolean): this;
    /**
     * Allows locking the hover/non-hover mode of a vehicle, such as the flying mode of the `Deluxo`. In the decompiled scripts, this native is used on `oppressor2` but couldn't get it to work on it.
     * @param toggle Boolean parameter where setting `false` locks the current state of the vehicle, preventing transitions such as the `Deluxo` or Oppressor switching between their flying and driving modes. Setting it to `true` allows changing the vehicle state as usual.
     *
     * `SET_SPECIAL_FLIGHT_MODE_ALLOWED` (0xF1211889DF15A763)
     */
    setSpecialFlightModeAllowed(toggle: boolean): this;
    /**
     * Used alongside [`SET_SPECIAL_FLIGHT_MODE_TARGET_RATIO`](#\_0x438B3D7CA026FE91), this function initiates hover transformation for vehicles with a hover mode, like the `Deluxo`, based on a specified ratio (0.0 to 1.0). Incorrect values can glitch the vehicle. Without pairing, vehicles revert to car mode. Ineffective on the `oppressor2`
     * @param ratio A value between 0.0 and 1.0 indicating the target state for the vehicle's hover mode transition. In decompiled scripts, a common usage is 0.75 - GetFrameTime(). Exceeding the maximum can cause the `Deluxo's` wheels to glitch, delaying their return to the initial position.
     *
     * `SET_SPECIAL_FLIGHT_MODE_RATIO` (0xD138FA15C9776837)
     */
    setSpecialFlightModeRatio(ratio: number): this;
    /**
     * According to decompiled scripts this should work with the `deluxo` and `oppressor2` vehicles.
     * Does nothing when used on `oppressor2`.
     *
     * For the deluxo:
     *
     * *   Set `state` to `0.0`: Fully transform to a 'road' vehicle (non-hover mode).
     * *   Set `state` to `1.0`: Fully transform to a 'flying' vehicle (hover mode).
     *
     * If you set it to something like 0.5, then something [weird happens](https://streamable.com/p6wmr), you end up in some 50% hover mode, 50% not hover mode.
     *
     * This doesn't need to be called every tick, just once and the vehicle will transform to that state at the usual transform speed. It'll just stop transforming when it reaches the state you provided.
     *
     * Once this native is used then players will just be able to hit the vehicle transform key to toggle the transformation cycle; it won't block users from using the key.
     * @param state The transform state (value between 0.0 and 1.0).
     *
     * `SET_SPECIAL_FLIGHT_MODE_TARGET_RATIO` (0x438B3D7CA026FE91)
     */
    setSpecialFlightModeTargetRatio(state: number): this;
    /**
     * ```
     * Has something to do with trains. Always precedes SET_MISSION_TRAIN_AS_NO_LONGER_NEEDED.
     * ============================================
     * May be true that it can be used with trains not sure, but not specifically for trains. Go find Xbox360 decompiled scripts and search for 'func_1333' in freemode.c it isn't used just for trains. Thanks for the info tho.
     * Btw, func_1333 ends up calling this func which uses this native,
     * void func_1338(int iParam0)//Position
     * {
     * 	ENTITY::FREEZE_ENTITY_POSITION(iParam0, true);
     * 	ENTITY::SET_ENTITY_COLLISION(iParam0, false, 0);
     * 	ENTITY::SET_ENTITY_INVINCIBLE(iParam0, true);
     * 	VEHICLE::_0xDF594D8D(iParam0, true);
     * }
     * ```
     *
     * `SET_VEHICLE_ST` (0x1CF38D529D7441D9)
     */
    setSt(toggle: boolean): this;
    /**
     * Overrides the vehicle's startup engine rev sound.
     *
     * You can reset this with [RESET_VEHICLE_STARTUP_REV_SOUND](#\_0xD2DCCD8E16E20997)
     *
     * `SET_VEHICLE_STARTUP_REV_SOUND` (0xF1F8157B8C3F171C)
     */
    setStartupRevSound(soundName: string, setName: string): this;
    /**
     * ```
     * Locks the vehicle's steering to the desired angle, explained below.
     * Requires to be called onTick. Steering is unlocked the moment the function stops being called on the vehicle.
     * Steer bias:
     * -1.0 = full right
     * 0.0 = centered steering
     * 1.0 = full left
     * ```
     *
     * `SET_VEHICLE_STEER_BIAS` (0x42A8EC77D5150CBE)
     */
    setSteerBias(value: number): this;
    /**
     * `SET_VEHICLE_STEERING_BIAS_SCALAR` (0x9007A2F21DC108D4)
     */
    setSteeringBiasScalar(scalar: number): this;
    /**
     * ```
     * If set to true, vehicle will not take crash damage, but is still susceptible to damage from bullets and explosives
     * ```
     *
     * `SET_VEHICLE_STRONG` (0x3E8C8727991A8A0B)
     */
    setStrong(toggle: boolean): this;
    /**
     * `SET_SUBMARINE_CRUSH_DEPTHS` (0xC59872A5134879C7)
     */
    setSubmarineCrushDepths(toggle: boolean, depth1: number, depth2: number, depth3: number): this;
    /**
     * `SET_VEHICLE_TANK_TURRET_POSITION` (0x56B94C6D7127DFBA)
     */
    setTankTurretPosition(position: number, p2: boolean): this;
    /**
     * `SET_TASK_VEHICLE_GOTO_PLANE_MIN_HEIGHT_ABOVE_TERRAIN` (0xB893215D8D4C015B)
     */
    setTaskGotoPlaneMinHeightAboveTerrain(height: number): this;
    /**
     * ```
     * This is not tested - it's just an assumption.
     * Doesn't seem to work.  I'll try with an int instead. --JT
     * Read the scripts, im dumpass.
     * Doesn't work at all, wether with an bool neither an int
     *                             if (!VEHICLE::IS_TAXI_LIGHT_ON(l_115)) {
     *                                 VEHICLE::SET_TAXI_LIGHTS(l_115, 1);
     *                             }
     * ```
     *
     * `SET_TAXI_LIGHTS` (0x598803E85E8448D9)
     */
    setTaxiLights(state: boolean): this;
    /**
     * `SET_VEHICLE_TIMED_EXPLOSION` (0x2E0A74E1002380B1)
     */
    setTimedExplosion(ped: Ped | number, toggle: boolean): this;
    /**
     * ```
     * Sets how much the crane on the tow truck is raised, where 0.0 is fully lowered and 1.0 is fully raised.
     * ```
     *
     * `SET_VEHICLE_TOW_TRUCK_ARM_POSITION` (0xFE54B92A344583CA)
     */
    setTowTruckArmPosition(position: number): this;
    /**
     * `SET_TRAILER_INVERSE_MASS_SCALE` (0x2A8F319B392E7B3F)
     */
    setTrailerInverseMassScale(p1: number): this;
    /**
     * ```
     * Inverse of 0x95CF53B3D687F9FA
     * ```
     *
     * ```
     * NativeDB Added Parameter 1: Vehicle vehicle
     * ```
     *
     * `SET_TRAILER_LEGS_LOWERED` (0x878C75C09FBDB942)
     */
    static setTrailerLegsLowered(): void;
    /**
     * ```
     * in the decompiled scripts, seems to be always called on the vehicle right after being attached to a trailer.
     * ```
     *
     * `SET_TRAILER_LEGS_RAISED` (0x95CF53B3D687F9FA)
     */
    setTrailerLegsRaised(): this;
    /**
     * Sets the ratio that a door is open for on a train.
     * @param doorIndex Zero-based door index.
     * @param ratio A value between 0.0 (fully closed) and 1.0 (fully open).
     *
     * `SET_TRAIN_DOOR_OPEN_RATIO` (0x2468DBE8)
     */
    setTrainDoorOpenRatio(doorIndex: number, ratio: number): this;
    /**
     * Toggles a train's ability to stop at stations
     * @param state True to make the train stop at stations. False to make the train not stop at stations
     *
     * `SET_TRAIN_STOP_AT_STATIONS` (0xECB8B577)
     */
    setTrainStopAtStations(state: boolean): this;
    /**
     * ```
     * Only called once inside main_persitant with the parameters, 0
     * ```
     *
     * `SET_TRAIN_TRACK_SPAWN_FREQUENCY` (0x21973BBF8D17EDFA)
     */
    static setTrainTrackSpawnFrequency(trackIndex: number, frequency: number): void;
    /**
     * Affects the playback speed of the submarine car conversion animations. Does not affect hardcoded animations such as the wheels being retracted. In decompiled scripts the only value used for transformRate is 2.5.
     * @param transformRate The rate at which the submarine car conversion animations will be played.
     *
     * `SET_TRANSFORM_RATE_FOR_ANIMATION` (0x498218259FB7C72D)
     */
    setTransformRateForAnimation(transformRate: number): this;
    /**
     * Changes the key used to transform a vehicle into submarine mode. When set to true, the transformation key switches from the default raise/lower convertible roof key (usually 'H') to the special vehicle transformation key (usually 'X').
     *
     * ```
     * NativeDB Introduced: v1365
     * ```
     * @param useAlternateInput A boolean switch to enable/disable the use of alternate input.
     *
     * `SET_TRANSFORM_TO_SUBMARINE_USES_ALTERNATE_INPUT` (0x41B9FB92EDED32A6)
     */
    setTransformToSubmarineUsesAlternateInput(useAlternateInput: boolean): this;
    /**
     * `SET_VEHICLE_TURRET_SPEED_THIS_FRAME` (0x1093408B4B9D1146)
     */
    setTurretSpeedThisFrame(speed: number): this;
    /**
     * ```
     * Toggles specific flag on turret
     * ```
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `SET_VEHICLE_TURRET_UNK` (0xC60060EB0D8AC7B1)
     */
    setTurretUnk(index: number, toggle: boolean): this;
    /**
     * ```
     * "To burst tyres VEHICLE::SET_VEHICLE_TYRE_BURST(vehicle, 0, true, 1000.0)
     * to burst all tyres type it 8 times where p1 = 0 to 7.
     * p3 seems to be how much damage it has taken. 0 doesn't deflate them, 1000 completely deflates them.
     * '0 = wheel_lf / bike, plane or jet front
     * '1 = wheel_rf
     * '2 = wheel_lm / in 6 wheels trailer, plane or jet is first one on left
     * '3 = wheel_rm / in 6 wheels trailer, plane or jet is first one on right
     * '4 = wheel_lr / bike rear / in 6 wheels trailer, plane or jet is last one on left
     * '5 = wheel_rr / in 6 wheels trailer, plane or jet is last one on right
     * '45 = 6 wheels trailer mid wheel left
     * '47 = 6 wheels trailer mid wheel right
     * ```
     *
     * `SET_VEHICLE_TYRE_BURST` (0xEC6A202EE4960385)
     */
    setTyreBurst(index: VehicleWheels | (number & {}), onRim: boolean, p3: number): this;
    /**
     * ```
     * tyreIndex = 0 to 4 on normal vehicles
     * '0 = wheel_lf / bike, plane or jet front
     * '1 = wheel_rf
     * '2 = wheel_lm / in 6 wheels trailer, plane or jet is first one on left
     * '3 = wheel_rm / in 6 wheels trailer, plane or jet is first one on right
     * '4 = wheel_lr / bike rear / in 6 wheels trailer, plane or jet is last one on left
     * '5 = wheel_rr / in 6 wheels trailer, plane or jet is last one on right
     * '45 = 6 wheels trailer mid wheel left
     * '47 = 6 wheels trailer mid wheel right
     * ```
     *
     * `SET_VEHICLE_TYRE_FIXED` (0x6E13FC662B882D1D)
     */
    setTyreFixed(tyreIndex: number): this;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `SET_TYRE_HEALTH` (0x74C68EF97645E79D)
     */
    setTyreHealth(wheelIndex: number, health: number): this;
    /**
     * ```
     * Sets the tire smoke's color of this vehicle.
     * vehicle: The vehicle that is the target of this method.
     * r: The red level in the RGB color code.
     * g: The green level in the RGB color code.
     * b: The blue level in the RGB color code.
     * Note:
     * setting r,g,b to 0 will give the car independance day tyre smoke
     * ```
     *
     * `SET_VEHICLE_TYRE_SMOKE_COLOR` (0xB5BA80F839791C0F)
     */
    setTyreSmokeColor(r_: number, g: number, b: number): this;
    /**
     * ```
     * Controls how fast the tires wear out.
     * Default values from Rockstar's Open Wheel Race JSON's:
     * "owrtss" (Soft): 2.2
     * "owrtsm" (Medium): 1.7
     * "owrtsh" (Hard): 1.2
     * Usable wheels:
     * 0: wheel_lf
     * 1: wheel_rf
     * 2: wheel_lm1
     * 3: wheel_rm1
     * 4: wheel_lr
     * 5: wheel_rr
     * ```
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `SET_TYRE_SOFTNESS_MULTIPLIER` (0x392183BB9EA57697)
     */
    setTyreSoftnessMultiplier(wheelIndex: number, multiplier: number): this;
    /**
     * ```
     * Controls how much traction the wheel loses.
     * Default values from Rockstar's Open Wheel Race JSON's:
     * "owrtds" (Soft): 0.05
     * "owrtdm" (Medium): 0.45
     * "owrtdh" (Hard): 0.8
     * Usable wheels:
     * 0: wheel_lf
     * 1: wheel_rf
     * 2: wheel_lm1
     * 3: wheel_rm1
     * 4: wheel_lr
     * 5: wheel_rr
     * ```
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `SET_TYRE_TRACTION_LOSS_MULTIPLIER` (0xC970D0E0FC31D768)
     */
    setTyreTractionLossMultiplier(wheelIndex: number, multiplier: number): this;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `SET_TYRE_WEAR_MULTIPLIER` (0x01894E2EDE923CA2)
     */
    setTyreWearMultiplier(wheelIndex: number, multiplier: number): this;
    /**
     * `SET_VEHICLE_UNDRIVEABLE` (0x8ABA6AF54B942B95)
     */
    setUndriveable(toggle: boolean): this;
    /**
     * `SET_VEHICLE_UNK_DAMAGE_MULTIPLIER` (0x45A561A9421AB6AD)
     */
    setUnkDamageMultiplier(multiplier: number): this;
    /**
     * `SET_VEHICLE_USE_ALTERNATE_HANDLING` (0x1D97D1E3A70A649F)
     */
    setUseAlternateHandling(toggle: boolean): this;
    /**
     * `SET_VEHICLE_USE_CUTSCENE_WHEEL_COMPRESSION` (0xE023E8AC4EF7C117)
     */
    setUseCutsceneWheelCompression(p1: boolean, p2: boolean, p3: boolean): number;
    /**
     * Allows vehicles with the FLAG_JUMPING_CAR flag to jump higher (i.e. Ruiner 2000).
     *
     * `SET_USE_HIGHER_VEHICLE_JUMP_FORCE` (0xF06A16CA55D138D8)
     */
    setUseHigherJumpForce(toggle: boolean): this;
    /**
     * ```
     * NativeDB Introduced: v3095
     * ```
     *
     * Enables or disables the use of the vehicle's horn button for activating the nitrous system.
     * @param bToggle If set to `true`, the horn button will activate the nitrous system; if `false`, it will not.
     *
     * `SET_VEHICLE_USE_HORN_BUTTON_FOR_NITROUS` (0x1980F68872CC2C3D)
     */
    setUseHornButtonForNitrous(bToggle: boolean): this;
    /**
     * `SET_VEHICLE_USE_PLAYER_LIGHT_SETTINGS` (0xC45C27EF50F36ADC)
     */
    setUsePlayerLightSettings(toggle: boolean): this;
    /**
     * ```
     * vehicle must be a plane
     * ```
     *
     * `SET_VEHICLE_USES_LARGE_REAR_RAMP` (0xCAC66558B944DA67)
     */
    setUsesLargeRearRamp(toggle: boolean): this;
    /**
     * `SET_VEHICLE_WEAPON_CAPACITY` (0x44CD1F493DB2A0A6)
     */
    setWeaponCapacity(weaponIndex: number, capacity: number): this;
    /**
     * `SET_VEHICLE_WEAPONS_DISABLED` (0x86B4B6212CB8B627)
     */
    setWeaponsDisabled(weaponSlot: number): this;
    /**
     * Sets brake pressure of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     * Normal values around 1.0f
     *
     * `SET_VEHICLE_WHEEL_BRAKE_PRESSURE` (0xE80F4E31)
     */
    setWheelBrakePressure(wheelIndex: number, pressure: number): this;
    /**
     * Sets the flags of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     * @param flags bit flags
     *
     * `SET_VEHICLE_WHEEL_FLAGS` (0xD2B9E90D)
     */
    setWheelFlags(wheelIndex: number, flags: number): this;
    /**
     * `SET_VEHICLE_WHEEL_HEALTH` (0xB22ECEFD)
     */
    setWheelHealth(wheelIndex: number, health: number): this;
    /**
     * Sets whether the wheel is powered.
     * On all wheel drive cars this works to change which wheels receive power, but if a car's fDriveBiasFront doesn't send power to that wheel, it won't get power anyway. This can be fixed by changing the fDriveBiasFront with SET_VEHICLE_HANDLING_FLOAT.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     * This is a shortcut to a flag in SET_VEHICLE_WHEEL_FLAGS.
     *
     * `SET_VEHICLE_WHEEL_IS_POWERED` (0xBD5291A0)
     */
    setWheelIsPowered(wheelIndex: number, powered: boolean): this;
    /**
     * Sets power being sent to a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `SET_VEHICLE_WHEEL_POWER` (0xC6146043)
     */
    setWheelPower(wheelIndex: number, power: number): this;
    /**
     * Not sure what this changes, probably determines physical rim size in case the tire is blown.
     * @param wheelIndex Index of wheel, 0-3.
     * @param value Size of rim collider.
     *
     * `SET_VEHICLE_WHEEL_RIM_COLLIDER_SIZE` (0xF380E184)
     */
    setWheelRimColliderSize(wheelIndex: number, value: number): this;
    /**
     * Sets the rotation speed of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `SET_VEHICLE_WHEEL_ROTATION_SPEED` (0x35ED100D)
     */
    setWheelRotationSpeed(wheelIndex: number, speed: number): this;
    /**
     * `SET_VEHICLE_WHEELS_CAN_BREAK` (0x29B18B4FD460CA8F)
     */
    setWheelsCanBreak(enabled: boolean): this;
    /**
     * `SET_VEHICLE_WHEELS_CAN_BREAK_OFF_WHEN_BLOW_UP` (0xA37B9A517B133349)
     */
    setWheelsCanBreakOffWhenBlowUp(toggle: boolean): this;
    /**
     * ```
     * Related to monster trucks in native scripts.
     * ```
     *
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `SET_VEHICLE_WHEELS_DEAL_DAMAGE` (0x2970EAA18FD5E42F)
     */
    setWheelsDealDamage(toggle: boolean): this;
    /**
     * ```
     * Allow vehicle wheels to be destructible even when the Vehicle entity is invincible.
     * ```
     *
     * ```
     * NativeDB Introduced: v1365
     * ```
     *
     * `NETWORK_SET_VEHICLE_WHEELS_DESTRUCTIBLE` (0x890E2C5ABED7236D)
     */
    setWheelsDestructible(toggle: boolean): this;
    /**
     * Sets vehicle's wheels' size (size is the same for all the wheels, cannot get/set specific wheel of vehicle).
     * Only works on non-default wheels.
     * Returns whether change was successful (can be false if trying to set size for non-default wheels).
     * @param size Size of the wheels (usually between 0.5 and 1.5 is reasonable).
     *
     * `SET_VEHICLE_WHEEL_SIZE` (0x53AB5C35)
     */
    setWheelSize(size: number): boolean;
    /**
     * Use along with SetVehicleWheelSize to resize the wheels (this native sets the collider size affecting physics while SetVehicleWheelSize will change visual size).
     * @param wheelIndex Index of wheel, 0-3.
     * @param value Radius of tire collider.
     *
     * `SET_VEHICLE_WHEEL_TIRE_COLLIDER_SIZE` (0xB962D05C)
     */
    setWheelTireColliderSize(wheelIndex: number, value: number): this;
    /**
     * Use along with SetVehicleWheelWidth to resize the wheels (this native sets the collider width affecting physics while SetVehicleWheelWidth will change visual width).
     * @param wheelIndex Index of wheel, 0-3.
     * @param value Width of tire collider.
     *
     * `SET_VEHICLE_WHEEL_TIRE_COLLIDER_WIDTH` (0x47BD0270)
     */
    setWheelTireColliderWidth(wheelIndex: number, value: number): this;
    /**
     * Sets the traction vector length of a wheel.
     * Max number of wheels can be retrieved with the native GET_VEHICLE_NUMBER_OF_WHEELS.
     *
     * `SET_VEHICLE_WHEEL_TRACTION_VECTOR_LENGTH` (0x85C85A3A)
     */
    setWheelTractionVectorLength(wheelIndex: number, length: number): this;
    /**
     * Sets vehicle's wheels' width (width is the same for all the wheels, cannot get/set specific wheel of vehicle).
     * Only works on non-default wheels.
     * Returns whether change was successful (can be false if trying to set width for non-default wheels).
     * @param width Width of the wheels (usually between 0.1 and 1.5 is reasonable).
     *
     * `SET_VEHICLE_WHEEL_WIDTH` (0x64C3F1C0)
     */
    setWheelWidth(width: number): boolean;
    /**
     * Adjusts the offset of the specified wheel relative to the wheel's axle center.
     * Needs to be called every frame in order to function properly, as GTA will reset the offset otherwise.
     * This function can be especially useful to set the track width of a vehicle, for example:
     *
     * ```
     * function SetVehicleFrontTrackWidth(vehicle, width)
     * SetVehicleWheelXOffset(vehicle, 0, -width/2)
     * SetVehicleWheelXOffset(vehicle, 1, width/2)
     * end
     * ```
     *
     * `SET_VEHICLE_WHEEL_X_OFFSET` (0xBD6357D)
     */
    setWheelXOffset(wheelIndex: number, offset: number): this;
    /**
     * `SET_VEHICLE_WHEEL_Y_ROTATION` (0xC6C2171F)
     */
    setWheelYRotation(wheelIndex: number, value: number): this;
    /**
     * Sets custom vehicle xenon lights color, allowing to use RGB palette. The game will ignore lights color set by [\_SET_VEHICLE_XENON_LIGHTS_COLOR](#\_0xE41033B25D003A07) when custom color is active. This native is not synced between players. Requires xenon lights mod to be set on vehicle.
     * @param red Red color (0-255).
     * @param green Green color (0-255).
     * @param blue Blue color (0-255).
     *
     * `SET_VEHICLE_XENON_LIGHTS_CUSTOM_COLOR` (0x1683E7F0)
     */
    setXenonLightsCustomColor(red: number, green: number, blue: number): this;
    /**
     * ```
     * SET_TIME_POSITION_IN_RECORDING can be emulated by: desired_time - GET_TIME_POSITION_IN_RECORDING(vehicle)
     * ```
     *
     * `SKIP_TIME_IN_PLAYBACK_RECORDED_VEHICLE` (0x9438F7AD68771A20)
     */
    skipTimeInPlaybackRecorded(time: number): this;
    /**
     * `SKIP_TO_END_AND_STOP_PLAYBACK_RECORDED_VEHICLE` (0xAB8E2EDA0C0A5883)
     */
    skipToEndAndStopPlaybackRecorded(): this;
    /**
     * Smashes a vehicles window. See eWindowId declared in [`IS_VEHICLE_WINDOW_INTACT`](#\_0x46E571A0E20D01F1).
     * @param windowIndex Windows to smash index.
     *
     * `SMASH_VEHICLE_WINDOW` (0x9E5B5E4D2CCD2259)
     */
    smashWindow(windowIndex: number): this;
    /**
     * ```
     * SET_*
     * ```
     *
     * `SOUND_VEHICLE_HORN_THIS_FRAME` (0x9C11908013EA4715)
     */
    soundHornThisFrame(): this;
    /**
     * `STABILISE_ENTITY_ATTACHED_TO_HELI` (0x374706271354CB18)
     */
    stabiliseEntityAttachedToHeli(entity: Entity | number, p2: number): this;
    /**
     * `START_VEHICLE_ALARM` (0xB8FF7AB45305C345)
     */
    startAlarm(): this;
    /**
     * Sounds the horn for the specified vehicle. Note that if a player is in the vehicle, it will only sound briefly.
     * @param duration The duration to sound the horn, in milliseconds.
     * @param mode The hash of "NORMAL" or "HELDDOWN". Can be 0.
     *
     * `START_VEHICLE_HORN` (0x9C8C6504B5B63D2C)
     */
    startHorn(duration: number, mode: number | string, forever: boolean): this;
    /**
     * p3 is some flag related to 'trailers' (invokes CVehicle::GetTrailer).
     *
     * See [`REQUEST_VEHICLE_RECORDING`](#\_0xAF514CABE74CBF15).
     *
     * `START_PLAYBACK_RECORDED_VEHICLE` (0x3F878F92B3A7A071)
     */
    startPlaybackRecorded(recording: number, script: string, p3: boolean): this;
    /**
     * ```
     * AI abides by the provided driving style (e.g., stopping at red lights or waiting behind traffic) while executing the specificed vehicle recording.
     *
     * 0x1F2E4E06DEA8992B is a related native that deals with the AI physics for such recordings.
     * ```
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     *
     * `START_PLAYBACK_RECORDED_VEHICLE_USING_AI` (0x29DE5FA52D00428C)
     */
    startPlaybackRecordedUsingAi(recording: number, script: string, speed: number, drivingStyle: number): this;
    /**
     * ```
     * flags requires further research, e.g., 0x4/0x8 are related to the AI driving task and 0x20 is internally set and interacts with dynamic entity components.
     * time, often zero and capped at 500, is related to SET_PLAYBACK_TO_USE_AI_TRY_TO_REVERT_BACK_LATER
     * ```
     * @param drivingStyle The driving style (default is 0) (see [SetDriveTaskDrivingStyle](#\_0xDACE1BE37D88AF67)).
     *
     * `START_PLAYBACK_RECORDED_VEHICLE_WITH_FLAGS` (0x7D80FD645D4DA346)
     */
    startPlaybackRecordedWithFlags(recording: number, script: string, flags: number, time: number, drivingStyle: number): this;
    /**
     * `GET_VEHICLE_STEERING_ANGLE` (0x1382FCEA)
     */
    get steeringAngle(): number;
    /**
     * `SET_VEHICLE_STEERING_ANGLE` (0xFFCCC2EA)
     */
    set steeringAngle(angle: number);
    /**
     * `GET_VEHICLE_STEERING_SCALE` (0x954465DE)
     */
    get steeringScale(): number;
    /**
     * `SET_VEHICLE_STEERING_SCALE` (0xEB46596F)
     */
    set steeringScale(scale: number);
    /**
     * `STOP_ALL_GARAGE_ACTIVITY` (0x0F87E938BDF29D66)
     */
    static stopAllGarageActivity(): void;
    /**
     * ```
     * Stops CTaskBringVehicleToHalt
     * ```
     *
     * `STOP_BRING_VEHICLE_TO_HALT` (0x7C06330BFDDA182E)
     */
    stopBringToHalt(): this;
    /**
     * `STOP_PLAYBACK_RECORDED_VEHICLE` (0x54833611C17ABDEA)
     */
    stopPlaybackRecorded(): this;
    /**
     * Determines if the submarine is operating below its designated crush depth.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `GET_SUBMARINE_IS_UNDER_DESIGN_DEPTH` (0x3E71D0B300B7AA79)
     */
    get submarineIsUnderDesignDepth(): boolean;
    /**
     * Checks if a Submarine has any air leaks, when there is more than 4 the player will drown.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `GET_SUBMARINE_NUMBER_OF_AIR_LEAKS` (0x093D6DDCA5B8FBAE)
     */
    get submarineNumberOfAirLeaks(): number;
    /**
     * ```
     * Gets the height of the vehicle's suspension.
     * The higher the value the lower the suspension. Each 0.002 corresponds with one more level lowered.
     * 0.000 is the stock suspension.
     * 0.008 is Ultra Suspension.
     * ```
     *
     * `GET_VEHICLE_SUSPENSION_HEIGHT` (0x53952FD2BAA19F17)
     */
    get suspensionHeight(): number;
    /**
     * Sets the height of the vehicle's suspension.
     * This changes the same value set by Suspension in the mod shop.
     * Negatives values raise the car. Positive values lower the car.
     *
     * This is change is visual only. The collision of the vehicle will not move.
     *
     * `SET_VEHICLE_SUSPENSION_HEIGHT` (0xB3439A01)
     */
    set suspensionHeight(newHeight: number);
    /**
     * Toggles whether ambient trains can spawn on the specified track or not.
     *
     * | trackId | File | Description |
     * | --- | --- | --- |
     * | 0 | `trains1.dat` | Main track around SA |
     * | 1 | `trains2.dat` | Davis Quartz Quarry branch |
     * | 2 | `trains3.dat` | Second track alongside live track along Roy Lewenstein Blv. |
     * | 3 | `trains4.dat` | Metro track circuit |
     * | 4 | `trains5.dat` | Branch in Mirror Park Railyard |
     * | 5 | `trains6.dat` | Branch in Mirror Park Railyard |
     * | 6 | `trains7.dat` | LS branch to Mirror Park Railyard |
     * | 7 | `trains8.dat` | Overground part of metro track along Forum Dr. |
     * | 8 | `trains9.dat` | Branch to Mirror Park Railyard |
     * | 9 | `trains10.dat` | Yankton train |
     * | 10 | `trains11.dat` | Part of metro track near mission row |
     * | 11 | `trains12.dat` | Yankton prologue mission train |
     *
     * Tracks IDs `0` and `3` are the main tracks you find trains on during normal gameplay, all the others are used during missions and are not complete tracks.
     * @param trackId The internal id of the train track to switch
     * @param state Whether ambient trains can spawn or not
     *
     * `SWITCH_TRAIN_TRACK` (0xFD813BB7DB977F20)
     */
    static switchTrainTrack(trackId: number, state: boolean): void;
    /**
     * `TASK_EVERYONE_LEAVE_VEHICLE` (0x7F93691AB4B92272)
     */
    taskEveryoneLeave(): this;
    /**
     * ```
     * Most probably plays a specific animation on vehicle. For example getting chop out of van etc...
     * Here's how its used -
     * TASK::TASK_VEHICLE_PLAY_ANIM(l_325, "rcmnigel1b", "idle_speedo");
     * TASK::TASK_VEHICLE_PLAY_ANIM(l_556[0/*1*\/], "missfra0_chop_drhome", "InCar_GetOutofBack_Speedo");
     * FYI : Speedo is the name of van in which chop was put in the mission.
     * ```
     *
     * `TASK_VEHICLE_PLAY_ANIM` (0x69F5C3BD0F3EBD89)
     */
    taskPlayAnim(animationSet: string, animationName: string): this;
    /**
     * `GET_VEHICLE_THROTTLE_OFFSET` (0xD1D07351)
     */
    get throttleOffset(): number;
    /**
     * ```
     * Can be used with GET_TOTAL_DURATION_OF_VEHICLE_RECORDING{_ID} to compute a percentage.
     * ```
     *
     * `GET_TIME_POSITION_IN_RECORDING` (0x5746F3A7AB7FE544)
     */
    get timePositionInRecording(): number;
    /**
     * Enables or disables a vehicle mod by index (`modType`) for a given vehicle.
     *
     * `eVehicleModType` enum, used for `modType` index can be found under [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     * @param modType Refer to eVehicleModType in [`SET_VEHICLE_MOD`](#\_0x6AF0636DDEDCB6DD).
     * @param toggle A bool indicating whether the mod should be enabled/disabled (true/false)
     *
     * `TOGGLE_VEHICLE_MOD` (0x2A1F4F37F95BAD08)
     */
    toggleMod(modType: VehicleModType | (number & {}), toggle: boolean): this;
    /**
     * ```
     * calls from vehicle to net.
     * ```
     *
     * `VEH_TO_NET` (0xB4C94523F023419C)
     */
    toNet(): number;
    /**
     * A getter for [MODIFY_VEHICLE_TOP_SPEED](#\_0x93A3996368C94158). Returns -1.0 if a modifier is not set.
     *
     * `GET_VEHICLE_TOP_SPEED_MODIFIER` (0x998B7FEE)
     */
    get topSpeedModifier(): number;
    /**
     * ```
     * in script hook .net
     * Vehicle v = ...;
     * Function.Call(Hash.TRACK_VEHICLE_VISIBILITY, v.Handle);
     * ```
     *
     * `TRACK_VEHICLE_VISIBILITY` (0x64473AEFDCF47DCA)
     */
    trackVisibility(): this;
    /**
     * Gets the trains desired speed.
     *
     * `GET_TRAIN_CRUISE_SPEED` (0xA4921EF5)
     */
    get trainCruiseSpeed(): number;
    /**
     * Used to control train speed, can be used to start and stop its movement as well.
     *
     * `SET_TRAIN_CRUISE_SPEED` (0x16469284DB8C62B5)
     */
    set trainCruiseSpeed(speed: number);
    /**
     * `GET_TRAIN_CURRENT_TRACK_NODE` (0xE015E854)
     */
    get trainCurrentTrackNode(): number;
    /**
     * Gets the direction the train is facing
     *
     * `GET_TRAIN_DIRECTION` (0x8DAF79B6)
     */
    get trainDirection(): boolean;
    /**
     * Gets the door count for the specified train.
     *
     * `GET_TRAIN_DOOR_COUNT` (0x99974721)
     */
    get trainDoorCount(): number;
    /**
     * Gets the speed the train is currently going.
     *
     * `GET_TRAIN_SPEED` (0x428668B7)
     */
    get trainSpeed(): number;
    /**
     * `SET_TRAIN_SPEED` (0xAA0BC91BE0B796E3)
     */
    set trainSpeed(speed: number);
    /**
     * `GET_TRAIN_STATE` (0x81B50033)
     */
    get trainState(): number;
    /**
     * @param state The trains new state
     *
     * `SET_TRAIN_STATE` (0x61CB74A0)
     */
    set trainState(state: number);
    /**
     * `GET_TRAIN_TRACK_INDEX` (0x9AA339D)
     */
    get trainTrackIndex(): number;
    /**
     * Transforms the `stormberg` to its "road vehicle" variant. If the vehicle is already in that state then the vehicle transformation audio will still play, but the vehicle won't change at all.
     * @param instantly If true, the vehicle will be instantly transformed, when false the transform animation plays normally.
     *
     * `TRANSFORM_TO_CAR` (0x2A69FFD1B42BFF9E)
     */
    transformToCar(instantly: boolean): this;
    /**
     * Transforms the `stormberg` to its "water vehicle" variant. If the vehicle is already in that state then the vehicle transformation audio will still play, but the vehicle won't change at all.
     * @param instantly If true, the vehicle will be instantly transformed, when false the transform animation plays normally.
     *
     * `TRANSFORM_TO_SUBMARINE` (0xBE4C854FFDB6EEBE)
     */
    transformToSubmarine(instantly: boolean): this;
    /**
     * ... When not in a vehicle
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `TRIGGER_SIREN` (0x66C3FB05206041BA)
     */
    triggerSiren(): this;
    /**
     * `GET_VEHICLE_TURBO_PRESSURE` (0xE02B51D7)
     */
    get turboPressure(): number;
    /**
     * `SET_VEHICLE_TURBO_PRESSURE` (0x6485615E)
     */
    set turboPressure(pressure: number);
    /**
     * Returns the model type of the vehicle as defined by:
     *
     * ```cpp
     * enum VehicleType
     * {
     * 	VEHICLE_TYPE_NONE = -1,
     * 	VEHICLE_TYPE_CAR = 0,
     * 	VEHICLE_TYPE_PLANE = 1,
     * 	VEHICLE_TYPE_TRAILER = 2,
     * 	VEHICLE_TYPE_QUADBIKE = 3,
     * 	VEHICLE_TYPE_DRAFT = 4,
     * 	VEHICLE_TYPE_SUBMARINECAR = 5,
     * 	VEHICLE_TYPE_AMPHIBIOUS_AUTOMOBILE = 6,
     * 	VEHICLE_TYPE_AMPHIBIOUS_QUADBIKE = 7,
     * 	VEHICLE_TYPE_HELI = 8,
     * 	VEHICLE_TYPE_BLIMP = 9,
     * 	VEHICLE_TYPE_AUTOGYRO = 10,
     * 	VEHICLE_TYPE_BIKE = 11,
     * 	VEHICLE_TYPE_BICYCLE = 12,
     * 	VEHICLE_TYPE_BOAT = 13,
     * 	VEHICLE_TYPE_TRAIN = 14,
     * 	VEHICLE_TYPE_SUBMARINE = 15,
     * };
     * ```
     *
     * `GET_VEHICLE_TYPE_RAW` (0xDE73BC10)
     */
    get typeRaw(): VehicleType | (number & {});
    /**
     * `GET_VEHICLE_TYRES_CAN_BURST` (0x678B9BB8C3F58FEB)
     */
    get tyresCanBurst(): boolean;
    /**
     * ```
     * Allows you to toggle bulletproof tires.
     * ```
     *
     * `SET_VEHICLE_TYRES_CAN_BURST` (0xEB9DC3C7D8596C46)
     */
    set tyresCanBurst(toggle: boolean);
    /**
     * `UNPAUSE_PLAYBACK_RECORDED_VEHICLE` (0x8879EE09268305D5)
     */
    unpausePlaybackRecorded(): this;
    /**
     * ```
     * Implemented only for Trains.
     * ```
     *
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_USE_HIGH_PRECISION_VEHICLE_BLENDING` (0xEC0C1D4922AF9754)
     */
    useHighPrecisionBlending(toggle: boolean): this;
    /**
     * `USE_SIREN_AS_HORN` (0xFA932DE350266EF8)
     */
    useSirenAsHorn(sirenAsHorn: boolean): this;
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
     * `WASH_DECALS_FROM_VEHICLE` (0x5B712761429DBC14)
     */
    washDecals(p1: number): this;
    /**
     * `VEHICLE_WAYPOINT_PLAYBACK_OVERRIDE_SPEED` (0x121F0593E0A431D7)
     */
    waypointPlaybackOverrideSpeed(speed: number): this;
    /**
     * `VEHICLE_WAYPOINT_PLAYBACK_PAUSE` (0x8A4E6AC373666BC5)
     */
    waypointPlaybackPause(): this;
    /**
     * `VEHICLE_WAYPOINT_PLAYBACK_RESUME` (0xDC04FCAA7839D492)
     */
    waypointPlaybackResume(): this;
    /**
     * `VEHICLE_WAYPOINT_PLAYBACK_USE_DEFAULT_SPEED` (0x5CEB25A7D2848963)
     */
    waypointPlaybackUseDefaultSpeed(): this;
    /**
     * `GET_VEHICLE_WAYPOINT_PROGRESS` (0x9824CFF8FC66E159)
     */
    get waypointProgress(): number;
    /**
     * `GET_VEHICLE_WAYPOINT_TARGET_POINT` (0x416B62AC8B9E5BBD)
     */
    get waypointTargetPoint(): number;
    /**
     * List of known states:
     *
     * ```
     * 1: Not wheeling.
     * 65: Vehicle is ready to do wheelie (burnouting).
     * 129: Vehicle is doing wheelie.
     * ```
     *
     * `GET_VEHICLE_WHEELIE_STATE` (0x137260D1)
     */
    get wheelieState(): number;
    /**
     * Example script: https://pastebin.com/J6XGbkCW
     *
     * List of known states:
     *
     * ```
     * 1: Not wheeling.
     * 65: Vehicle is ready to do wheelie (burnouting).
     * 129: Vehicle is doing wheelie.
     * ```
     * @param state Wheelie state
     *
     * `SET_VEHICLE_WHEELIE_STATE` (0xEAB8DB65)
     */
    set wheelieState(state: number);
    /**
     * Returns vehicle's wheels' size (size is the same for all the wheels, cannot get/set specific wheel of vehicle).
     * Only works on non-default wheels (returns 0 in case of default wheels).
     *
     * `GET_VEHICLE_WHEEL_SIZE` (0x4046B66)
     */
    get wheelSize(): number;
    /**
     * ```cpp
     * enum eVehicleWheelType
     * {
     *     VWT_SPORT = 0,
     *     VWT_MUSCLE = 1,
     *     VWT_LOWRIDER = 2,
     *     VWT_SUV = 3,
     *     VWT_OFFROAD = 4,
     *     VWT_TUNER = 5,
     *     VWT_BIKE = 6,
     *     VWT_HIEND = 7,
     *     // Benny's Original
     *     VWT_SUPERMOD1 = 8,
     *     // Benny's Bespoke
     *     VWT_SUPERMOD2 = 9,
     *     // Open Wheel
     *     VWT_SUPERMOD3 = 10,
     *     // Street
     *     VWT_SUPERMOD4 = 11,
     *     // Track
     *     VWT_SUPERMOD5 = 12,
     * };
     * ```
     *
     * `GET_VEHICLE_WHEEL_TYPE` (0xB3ED1BFB4BE636DC)
     */
    get wheelType(): VehicleWheelType | (number & {});
    /**
     * Refer to [GET_VEHICLE_WHEEL_TYPE](#\_0xB3ED1BFB4BE636DC) for wheel types.
     *
     * `SET_VEHICLE_WHEEL_TYPE` (0x487EB21CC7295BA1)
     */
    set wheelType(wheelType: number);
    /**
     * Returns vehicle's wheels' width (width is the same for all the wheels, cannot get/set specific wheel of vehicle).
     * Only works on non-default wheels (returns 0 in case of default wheels).
     *
     * `GET_VEHICLE_WHEEL_WIDTH` (0x9C7B59F9)
     */
    get wheelWidth(): number;
    /**
     * `GET_VEHICLE_WINDOW_TINT` (0x0EE21293DAD47C95)
     */
    get windowTint(): WindowTints | (number & {});
    /**
     * ```cpp
     * enum WindowTints
     * {
     * 	WINDOWTINT_NONE = 0,
     * 	WINDOWTINT_PURE_BLACK = 1,
     * 	WINDOWTINT_DARKSMOKE = 2,
     * 	WINDOWTINT_LIGHTSMOKE = 3,
     * 	WINDOWTINT_STOCK = 4,
     * 	WINDOWTINT_LIMO = 5,
     * 	WINDOWTINT_GREEN = 6
     * };
     * ```
     *
     * `SET_VEHICLE_WINDOW_TINT` (0x57C51E6BAD752696)
     */
    set windowTint(tint: WindowTints | (number & {}));
    /**
     * Use [\_SET_VEHICLE_HEADLIGHTS_COLOUR](#\_0xE41033B25D003A07) to set the headlights color for the vehicle.
     *
     * You must enable xenon headlights for this native to work properly.
     *
     * ```cpp
     * enum eHeadlightColors {
     *     Default = 255,
     *     White = 0,
     *     Blue = 1,
     *     ElectricBlue = 2,
     *     MintGreen = 3,
     *     LimeGreen = 4,
     *     Yellow = 5,
     *     GoldenShower = 6,
     *     Orange = 7,
     *     Red = 8,
     *     PonyPink = 9,
     *     HotPink = 10,
     *     Purple = 11,
     *     Blacklight = 12
     * }
     * ```
     *
     * `GET_VEHICLE_XENON_LIGHTS_COLOR` (0x3DFF319A831E0CDB)
     */
    get xenonLightsColor(): HeadlightColors | (number & {});
    /**
     * Paint index goes from 0 to 12.
     *
     * You can find the list of colors and ids here: [\_GET_VEHICLE_HEADLIGHTS_COLOUR](#\_0x3DFF319A831E0CDB)
     * @param color The paint index.
     *
     * `SET_VEHICLE_XENON_LIGHTS_COLOR` (0xE41033B25D003A07)
     */
    set xenonLightsColor(color: number);
    /** Raw version: immediate CREATE_VEHICLE. Does not load the model: undefined when it is not loaded, an error in debug mode. */
    static createRaw(model: ModelLike, position: Position, heading?: number, options?: VehicleCreateOptions): Vehicle | undefined;
    /** Loads the model, creates the vehicle, releases the model, then waits for `readyAsync()`. */
    static createAsync(model: ModelLike, position: Position, heading?: number, options?: VehicleCreateOptions): Promise<Vehicle>;
    /**
     * Loads every train model, creates a train of a trains.xml variation (CREATE_MISSION_TRAIN), releases the models, then
     * waits for `readyAsync()`. The position must be on a track.
     * @param variation Variation index of trains.xml (0 to 26 in the base game)
     * @param direction Direction along the track, default false
     * @param timeoutMs Default 10000
     */
    static createMissionTrainAsync(variation: number, position: Position, direction?: boolean, timeoutMs?: number): Promise<Vehicle>;
    /** Mods one by one: `veh.mods.spoiler = 3`, `veh.mods.turbo = true`. */
    get mods(): VehicleModsProxy;
    /** Colours one by one: `veh.colors.primary = 12`, `veh.colors.neon = [255, 0, 255]`. */
    get colors(): VehicleColorsProxy;
    /** Extras one by one: `veh.extras[1] = false`. */
    get extras(): VehicleExtrasProxy;
    /** Damage one by one: `veh.damage.engine = 400`, `veh.damage.repair()`. */
    get damage(): VehicleDamageProxy;
    /**
     * Reads the vehicle properties, by group (every group when `groups` is undefined). Plain values: store them as JSON,
     * send them in an event, give them back to `setProperties`.
     */
    getProperties(groups?: readonly VehiclePropertyGroup[]): VehicleProperties;
    /**
     * Applies properties: only the groups and keys present are applied, in the right order (wheel type, mods, colours,
     * extras, damage, details). Immediate: this client must control the vehicle (error in debug mode otherwise), or the owner
     * overwrites the values. Unknown keys raise.
     */
    setProperties(props: VehicleProperties): this;
    /** Takes network control (`takeControlAsync`), then calls `setProperties`. */
    setPropertiesAsync(props: VehicleProperties, timeoutMs?: number): Promise<this>;
    /**
     * Loads the model, creates a ped in a seat of the vehicle (CREATE_PED_INSIDE_VEHICLE), releases the model, then waits
     * for `readyAsync()`.
     * ```ts
     * const driver = await veh.createPedInsideAsync("s_m_y_cop_01", -1);
     * driver.taskVehicleDriveWander(veh, 20.0, 786603);
     * ```
     * @param seat -1 driver (default), 0 front passenger, 1 and up the back seats
     */
    createPedInsideAsync(model: ModelLike, seat?: number, options?: PedCreateOptions): Promise<Ped>;
    /** Switches the entity lights (`SET_ENTITY_LIGHTS`). */
    setLights(toggle: boolean): this;
    /** Sets the vehicle light mode (`SET_VEHICLE_LIGHTS`): 0 normal, 1 forced off, 2 forced on, 3 on, 4 off. */
    setLights(state: VehicleLightSetting | (number & {})): this;
}
