export interface ExtValue {
    type: number;
    buffer: Uint8Array;
}
export declare function isExt(v: unknown): v is ExtValue;
/** The value an ext stands for: an fx wrapper, a vector, a registered type, or the ext itself when unknown. */
export declare function fromExt(e: ExtValue): unknown;
/** Replaces the ext values of a decoded message with fx values. Returns `v` itself when nothing changed. */
export declare function rebuild<T>(v: T): T;
export declare function rebuildArgs(args: unknown[]): unknown[];
