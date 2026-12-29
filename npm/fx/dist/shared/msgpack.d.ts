/** Any class, whatever its constructor takes. */
export type Constructor<T extends object = object> = abstract new (...args: never[]) => T;
/** Extension ids FiveM keeps for itself. */
export declare const ids: Readonly<{
    FUNCREF: 10;
    LOCALFUNCREF: 11;
    VECTOR2: 20;
    VECTOR3: 21;
    VECTOR4: 22;
    QUATERNION: 23;
    ENTITY: 41;
    PLAYER: 42;
}>;
/**
 * How a class travels.
 * - `fields`: only those properties, in this order.
 * - `key`: a reference, only that property travels and the receiver gets its own instance for it.
 * - neither: every own enumerable property travels as one map.
 *
 * `fields` and `key` are exclusive. The receiver never runs the constructor: it gets an object with the class
 * prototype, the travelling values, then `defaults` for the missing ones, then `onDecode`.
 */
export interface TypeOptions<T extends object> {
    /** Required: a minified class name is not stable. */
    name: string;
    fields?: readonly (keyof T & string)[];
    key?: keyof T & string;
    defaults?: Partial<T>;
    /** With `key`: builds the instance for a key instead of the cache of decoded instances. */
    resolve?: (key: string | number) => T | undefined;
    /** With `key`, on the server: decode keys sent by clients. Off by default, a client could name any key. */
    fromClient?: boolean;
    onDecode?: (instance: T) => void;
}
/** Options of `define`. */
export interface DefineOptions<T extends object> extends TypeOptions<T> {
    /** Extension id, 0..127 and not one of `ids`. */
    id: number;
    /** Take an id that is reserved or already registered. */
    force?: boolean;
}
/** Options of `namespace`. */
export interface NamespaceOptions {
    id: number;
    name: string;
    force?: boolean;
}
/** One extension id shared by many classes: each value travels as its sub id, then its values. */
export interface Namespace {
    readonly id: number;
    readonly name: string;
    /** Registers `ctor` under the sub id `sub`. */
    define<T extends object>(sub: number, ctor: Constructor<T>, options: TypeOptions<T>): void;
}
/** An extension written by hand: the payload bytes are yours. */
export interface Extension<T extends object> {
    id: number;
    name: string;
    force?: boolean;
    is(value: unknown): value is T;
    pack(value: T): Uint8Array;
    /** `undefined` when the payload is not a valid value. */
    unpack(payload: Uint8Array): T | undefined;
}
/** Classes made by `define` and `Namespace.define`, by name: what `Schema` string specs resolve against. */
export declare const types: ReadonlyMap<string, Constructor>;
/**
 * Makes `ctor` travel through events, channels, RPCs and state bag handlers as itself: the other side receives an
 * instance of the same class, with its methods. The wire format is the one of `fx.msgpack.define` in Lua, so both
 * runtimes exchange these values.
 * ```ts
 * class Money { constructor(public cents: number, public currency = "EUR") {} }
 * Msgpack.define(Money, { id: 90, name: "Money", fields: ["cents", "currency"], defaults: { currency: "EUR" } });
 * ```
 */
export declare function define<T extends object>(ctor: Constructor<T>, options: DefineOptions<T>): void;
/** One extension id shared by many classes, for when 128 ids are not enough or a family of types belongs together. */
export declare function namespace(options: NamespaceOptions): Namespace;
/** Registers an extension whose payload bytes you write and read yourself. */
export declare function extend<T extends object>(extension: Extension<T>): void;
/**
 * The instance of a reference type (`define` with `key`) for `key`: the cached one while it is alive, else the one
 * `resolve` returns. Throws when `ctor` is not a reference type.
 */
export declare function get<T extends object>(ctor: Constructor<T>, key: string | number): T | undefined;
/** Encodes `args` like an event payload and decodes them back: what the other side of an event receives. */
export declare function roundTrip(...args: unknown[]): unknown[];
/**
 * Converts the values a raw `on` / `onNet` handler receives into fx values: wrappers, vectors and `define` instances.
 * fx listeners (`Channel`, `Rpc`, `Events`) do this themselves. Call it synchronously at the top of the handler:
 * on the server, reference types read the sender (`source`), which is not set after an `await`.
 * ```ts
 * onNet("shop:open", (...raw: unknown[]) => {
 *   const [vehicle, price] = Msgpack.rebuild(...raw);
 *   void openAsync(vehicle, price);
 * });
 * ```
 */
export declare function rebuild(...args: unknown[]): unknown[];
