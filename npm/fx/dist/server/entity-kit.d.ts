import type { Handle } from "../shared/handle.js";
import { type ModelLike } from "../shared/model.js";
import { type Vec3Like } from "../shared/vector3.js";
import { type Vec4Like } from "../shared/vector4.js";
export interface CreateOptions {
    /** SET_ENTITY_ROUTING_BUCKET right after creation. */
    routingBucket?: number;
    /** SET_ENTITY_ORPHAN_MODE. Entities created by the server setters are not garbage collected in the default mode: delete them yourself (on resource stop for instance). */
    orphanMode?: number;
    /** `createAsync` waits for a network owner (default true; needs a player in scope). */
    waitOwner?: boolean;
    /** `readyAsync` timeout in ms (default 10000). */
    timeout?: number;
}
export type Position = Vec3Like | Vec4Like;
interface Creatable extends Handle {
    readyAsync(timeoutMs?: number, waitOwner?: boolean): Promise<unknown>;
}
/** The explicit heading, else the w of a vector4 (or a four-number array), else 0. */
export declare function headingOf(position: Position, heading?: number): number;
export declare function applyServerOptions(handle: number, options?: CreateOptions): void;
/** The model hash, or undefined for a value that is no model. */
export declare function tryHash(model: ModelLike): number | undefined;
/** `readyAsync`, deleting the entity when it never gets ready: nobody holds it, a server-setter entity left behind is never cleaned up. */
export declare function readyOrDelete<T extends Creatable>(e: T, onDelete: (e: T) => void, options?: CreateOptions): Promise<T>;
/** There is no model streaming on the server: raw create, then `readyAsync`. */
export declare function createAsync<T extends Creatable>(label: string, model: ModelLike, raw: (hash: number) => T | undefined, onDelete: (e: T) => void, options?: CreateOptions): Promise<T>;
export {};
