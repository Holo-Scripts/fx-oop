import type { Vec3Like } from "../../shared/vector3.js";
import { Entity } from "./Entity.js";
export declare class Event {
    private constructor();
    /**
     * ```
     * eventType: https://alloc8or.re/gta5/doc/enums/eEventType.txt
     * ```
     *
     * `ADD_SHOCKING_EVENT_AT_POSITION` (0xD9F8455409B525E9)
     */
    static addShockingEventAtPosition(eventType: number, coords: Vec3Like, duration: number): number;
    /**
     * ```
     * eventType: https://alloc8or.re/gta5/doc/enums/eEventType.txt
     * ```
     *
     * `ADD_SHOCKING_EVENT_FOR_ENTITY` (0x7FD8F3BE76F89422)
     */
    static addShockingEventForEntity(eventType: number, entity: Entity | number, duration: number): number;
    /**
     * ```
     * eventType: https://alloc8or.re/gta5/doc/enums/eEventType.txt
     * This is limited to 4 blocked events at a time.
     * ```
     *
     * `BLOCK_DECISION_MAKER_EVENT` (0xE42FCDFD0E4196F7)
     */
    static blockDecisionMakerEvent(name: number | string, eventType: number): void;
    /**
     * ```
     * eventType: https://alloc8or.re/gta5/doc/enums/eEventType.txt
     * ```
     *
     * `CLEAR_DECISION_MAKER_EVENT_RESPONSE` (0x4FC9381A7AEE8968)
     */
    static clearDecisionMakerEventResponse(name: number | string, eventType: number): void;
    /**
     * ```
     * eventType: https://alloc8or.re/gta5/doc/enums/eEventType.txt
     * ```
     *
     * `IS_SHOCKING_EVENT_IN_SPHERE` (0x1374ABB7C15BAB92)
     */
    static isShockingEventInSphere(eventType: number, coords: Vec3Like, radius: number): boolean;
    /**
     * `REMOVE_ALL_SHOCKING_EVENTS` (0xEAABE8FDFA21274C)
     */
    static removeAllShockingEvents(p0: boolean): void;
    /**
     * `REMOVE_SHOCKING_EVENT` (0x2CDA538C44C6CCE5)
     */
    static removeShockingEvent(event: number): boolean;
    /**
     * `REMOVE_SHOCKING_EVENT_SPAWN_BLOCKING_AREAS` (0x340F1415B68AEADE)
     */
    static removeShockingEventSpawnBlockingAreas(): void;
    /**
     * `SUPPRESS_AGITATION_EVENTS_NEXT_FRAME` (0x5F3B7749C112D552)
     */
    static suppressAgitationEventsNextFrame(): void;
    /**
     * `SUPPRESS_SHOCKING_EVENTS_NEXT_FRAME` (0x2F9A292AD0A3BD89)
     */
    static suppressShockingEventsNextFrame(): void;
    /**
     * ```
     * eventType: https://alloc8or.re/gta5/doc/enums/eEventType.txt
     * ```
     *
     * `SUPPRESS_SHOCKING_EVENT_TYPE_NEXT_FRAME` (0x3FD2EC8BF1F1CF30)
     */
    static suppressShockingEventTypeNextFrame(eventType: number): void;
    /**
     * ```
     * eventType: https://alloc8or.re/gta5/doc/enums/eEventType.txt
     * ```
     *
     * `UNBLOCK_DECISION_MAKER_EVENT` (0xD7CD9CF34F2C99E8)
     */
    static unblockDecisionMakerEvent(name: number | string, eventType: number): void;
}
