import type { ExtValue } from "./rebuild.js";
/** Receives every ext value of a payload and returns what it stands for. */
export type ExtHook = (ext: ExtValue) => unknown;
/**
 * Decodes the msgpack values written one after another in `bytes` (the payload of a define type is not an array).
 * nil becomes `undefined`, bin a `Uint8Array`, int64 a number (exact up to 2^53). Throws a `RangeError` on a
 * truncated or malformed payload.
 */
export declare function decodeValues(bytes: Uint8Array, onExt: ExtHook): unknown[];
