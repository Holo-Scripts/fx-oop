import type { Handle } from "../shared/handle.js";
import { type ModelLike } from "../shared/model.js";
import { type Vec3Like } from "../shared/vector3.js";
import { type Vec4Like } from "../shared/vector4.js";
/** Entities created with a network request: `readyAsync` then waits for their network id. */
export declare const netIntent: WeakSet<Handle>;
export interface CreateOptions {
    /** Default 10000. */
    timeout?: number;
}
export type Position = Vec3Like | Vec4Like;
/** The w of a vector4 (or a four-number array), undefined for a position without one. */
export declare function wOf(position: Position): number | undefined;
/** The explicit heading, else the w of the position, else 0. */
export declare function headingOf(position: Position, heading?: number): number;
export declare function xyz(position: Position): [x: number, y: number, z: number];
/** Creation natives return 0 when they fail. */
export type RawCreate<T extends Handle, A extends unknown[]> = (hash: number, ...args: A) => T | undefined;
export type ModelLoader = (label: string, hash: number, timeoutMs: number) => Promise<unknown>;
export declare function loadModelAsync(label: string, hash: number, timeoutMs: number): Promise<number>;
/** False for an unloaded model; debug mode raises instead, so a raw create on an unloaded model is noticed. */
export declare function requireLoaded(label: string, hash: number, model: ModelLike | string, isLoaded?: (hash: number) => boolean): boolean;
/**
 * Creation pipeline of an `…Async` member: validates the model, loads it, runs the raw create, releases the model, then
 * waits for the entity (`readyAsync`). An entity that never gets ready is deleted.
 */
export declare function createAsync<T extends Handle & {
    readyAsync(timeoutMs?: number): Promise<unknown>;
}, A extends unknown[]>(label: string, model: ModelLike, isValid: (hash: number) => boolean, raw: RawCreate<T, A>, args: A, onDelete: (e: T) => void, timeoutMs: number | undefined, load?: ModelLoader): Promise<T>;
/** `readyAsync`, deleting the entity (and calling `onDelete` to drop its wrapper) when it never gets ready. */
export declare function readyOrDelete<T extends Handle & {
    readyAsync(timeoutMs?: number): Promise<unknown>;
}>(e: T, onDelete: (e: T) => void, timeoutMs?: number): Promise<T>;
export declare const isPedModel: (hash: number) => boolean;
/** Checks a table to write: an object whose keys are groups of `all` (or `model`); in debug mode the client must control the entity. */
export declare function checkWrite(entity: Handle, noun: string, data: unknown, all: readonly string[], what: string): object;
/** Runs one group of a write, prefixing its errors with the entity. */
export declare function applyGroup(entity: Handle, what: string, apply: () => void): void;
