import { Handle } from "../../shared/handle.js";
import { type ModelLike } from "../../shared/model.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Blip } from "./Blip.js";
import { Prop } from "./Entity.js";
export declare class Pickup extends Handle {
    static of(h: number): Pickup | undefined;
    static is(v: unknown): v is Pickup;
    toString(): string;
    /**
     * `ADD_BLIP_FOR_PICKUP` (0xBE339365C863BD36)
     */
    addBlip(): Blip | undefined;
    /**
     * `ADD_PICKUP_TO_INTERIOR_ROOM_BY_NAME` (0x3F6167F351168730)
     */
    addToInteriorRoomByName(roomName: string): this;
    /**
     * `GET_PICKUP_COORDS` (0x225B8B35C88029B3)
     */
    get coords(): Vector3;
    /**
     * Pickup hashes can be found [here](https://gist.github.com/4mmonium/1eabfb6b3996e3aa6b9525a3eccf8a0b).
     *
     * `CREATE_PICKUP` (0xFBA08C503DD5FA58)
     */
    static create(pickupHash: number | string, pos: Vec3Like, p4: number, value: number, p6: boolean, modelHash: ModelLike): Pickup | undefined;
    /**
     * Creates an ambient pickup given the hash. Pickup hashes can be found [here](https://gist.github.com/4mmonium/1eabfb6b3996e3aa6b9525a3eccf8a0b).
     *
     * `CREATE_AMBIENT_PICKUP` (0x673966A0C0FD7171)
     */
    static createAmbient(pickupHash: number | string, pos: Vec3Like, flags: number, value: number, modelHash: ModelLike, returnHandle: boolean, p8: boolean): Pickup | undefined;
    /**
     * ```
     * Pickup hashes: pastebin.com/8EuSv2r1
     * flags:
     * 8 (1 << 3): place on ground
     * 512 (1 << 9): spin around
     * ```
     *
     * `CREATE_PICKUP_ROTATE` (0x891804727E0A98B7)
     */
    static createRotate(pickupHash: number | string, pos: Vec3Like, rot: Vec3Like, flag: number, amount: number, p9: number, p10: boolean, modelHash: ModelLike): Pickup | undefined;
    /**
     * `DOES_PICKUP_EXIST` (0xAFC1CA75AD4074D1)
     */
    get exists(): boolean;
    /**
     * `HAS_PICKUP_BEEN_COLLECTED` (0x80EC48E6679313F9)
     */
    get hasBeenCollected(): boolean;
    /**
     * `NETWORK_HAS_CONTROL_OF_PICKUP` (0x5BC9495F0B3B6FA6)
     */
    get hasControl(): boolean;
    /**
     * `HIDE_PORTABLE_PICKUP_WHEN_DETACHED` (0x867458251D47CCB2)
     */
    hidePortableWhenDetached(toggle: boolean): this;
    /**
     * `GET_PICKUP_OBJECT` (0x5099BC55630B25AE)
     */
    get object(): Prop | undefined;
    /**
     * `REMOVE_PICKUP` (0x3288D8ACAECD2AB2)
     */
    remove(): void;
    /**
     * `SET_PICKUP_REGENERATION_TIME` (0x78015C9B4B3ECC9D)
     */
    setRegenerationTime(duration: number): this;
}
