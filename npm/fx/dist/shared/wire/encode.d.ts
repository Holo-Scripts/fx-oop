export declare function utf8Length(s: string): number;
/** A msgpack array of `args`. Entities and players travel as ext 41 / 42, a `Vector2`, `Vector3`, `Vector4` and `Quat` as ext 20 to 23. */
export declare function encodeArgs(args: readonly unknown[]): Uint8Array;
/** The values written one after another, with no array header: the payload of a define type. Safe to call from a packer. */
export declare function encodeValues(values: readonly unknown[]): Uint8Array;
/** One own-property map of `o`, the payload of a define type without `fields` or `key`. Safe to call from a packer. */
export declare function encodeMap(o: object): Uint8Array;
