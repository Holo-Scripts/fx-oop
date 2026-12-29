import { Vector3 } from "./vector3.js";
/** Removes exactly the handler it was returned for; calling it again does nothing. */
export type Disposer = () => void;
export type EventHandler<A extends readonly unknown[]> = (...args: A) => void;
export declare function isRecord(v: unknown): v is Record<string, unknown>;
export declare function asRecord(v: unknown): Record<string, unknown>;
export declare function asList(v: unknown): unknown[];
/** An integer from a number or a numeric string, `undefined` otherwise. */
export declare function toInt(v: unknown): number | undefined;
export declare function toNum(v: unknown): number | undefined;
/** A hash as GetHashKey returns it: signed 32 bits (the server sends some of them unsigned). */
export declare function toHash(v: unknown): number;
export declare function toVec(x: unknown, y: unknown, z: unknown): Vector3;
/** `""` for a missing value. */
export declare function toText(v: unknown): string;
export declare function toStr(v: unknown): string | undefined;
/** A resource name an event may carry: `undefined` when absent or empty. */
export declare function toResourceName(v: unknown): string | undefined;
export declare function toStrings(v: unknown): string[];
export declare function checkFn(label: string, fn: unknown): void;
export declare function checkName(label: string, name: unknown): void;
export declare function errText(e: unknown): string;
export declare function logError(label: string, e: unknown): void;
/** Runs `fn`: a throw and a rejected promise are logged. Returns false when it threw. */
export declare function callHandler<A extends readonly unknown[]>(label: string, fn: EventHandler<A>, args: A): boolean;
export declare function cancelEvent(): void;
/** What a decoder gets: the `source` read on entry and the event arguments. */
export type Decode<A extends readonly unknown[]> = (src: number | undefined, args: unknown[]) => A | undefined;
/**
 * `on*` function of an event: checks `fn`, decodes the arguments, calls `fn` with the decoded values. An event for
 * which `decode` returns nothing, or whose first value is `undefined`, is skipped.
 */
export declare function on<A extends readonly unknown[]>(label: string, event: string, net: boolean, decode: Decode<A>): (fn: EventHandler<A>) => Disposer;
/** A resource name, a resource handle or nothing (every resource), as a name. */
export declare function resourceFilter(label: string, filter: unknown): string | undefined;
/** `on*` function of a resource event, for every resource or only the one of the filter. */
export declare function onResource<R>(label: string, event: string, toRef: (name: string) => R, cancelable: boolean): (fn: (resource: R, cancel: () => void) => void, filter?: string | {
    readonly name: string;
}) => Disposer;
/** `fn` when the current resource stops. */
export declare function onCurrentStop(label: string, fn: () => void): Disposer;
/** One disposer out of several. */
export declare function disposeAll(offs: readonly Disposer[]): Disposer;
/** Each game event argument is the low 32 bits of a script slot: a float arrives as its IEEE-754 bits. */
export declare function floatOfBits(v: number): number;
