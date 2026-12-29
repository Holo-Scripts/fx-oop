/** How a registered value travels: the ext id and the payload bytes. */
export interface Packer {
    id: number;
    pack(value: object): Uint8Array;
}
/** Turns the payload of an incoming ext value back into a value; `undefined` when it cannot be rebuilt. */
export type Unpacker = (payload: Uint8Array) => unknown;
/** A custom type recognised by a predicate rather than by its class. */
export interface Matcher {
    is(value: object): boolean;
    packer: Packer;
}
/** Registers how instances whose prototype is exactly `proto` are written. */
export declare function addPacker(proto: object, packer: Packer): void;
/** Registers a predicate-based packer, tried after the class-based ones. */
export declare function addMatcher(matcher: Matcher): void;
/** Registers the decoder of an ext id. */
export declare function addUnpacker(id: number, unpacker: Unpacker): void;
/** The packer of a value, or `undefined` for anything that is not a registered type. */
export declare function packerOf(value: object): Packer | undefined;
/** The decoder of an ext id, if one is registered. */
export declare function unpackerOf(id: number): Unpacker | undefined;
