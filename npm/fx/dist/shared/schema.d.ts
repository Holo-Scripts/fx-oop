import type { Infer, InferArgs, SchemaCheck, SchemaRule, SchemaSpec, SchemaTypes } from "./schema-types.js";
export type { Infer, InferArgs, SchemaCheck, SchemaRule, SchemaSpec, SchemaTypes };
export type Opt<O, T> = O extends {
    readonly optional: true;
} ? T | undefined : T;
export interface BaseOpts {
    readonly optional?: boolean;
}
export interface IntegerOpts extends BaseOpts {
    readonly min?: number;
    readonly max?: number;
}
export interface StringOpts extends BaseOpts {
    readonly min?: number;
    readonly max?: number;
    readonly pattern?: RegExp;
}
export interface TableOpts extends BaseOpts {
    readonly fields?: {
        readonly [k: string]: SchemaSpec;
    };
    readonly strict?: boolean;
    readonly min?: number;
    readonly max?: number;
}
export interface ArrayOpts extends BaseOpts {
    readonly min?: number;
    readonly max?: number;
}
export declare function integer<const O extends IntegerOpts = {}>(o?: O): SchemaRule<Opt<O, number>>;
export declare function number<const O extends IntegerOpts = {}>(o?: O): SchemaRule<Opt<O, number>>;
export declare function boolean<const O extends BaseOpts = {}>(o?: O): SchemaRule<Opt<O, boolean>>;
export declare function any<const O extends BaseOpts = {}>(o?: O): SchemaRule<Opt<O, {}>>;
export declare function string<const O extends StringOpts = {}>(o?: O): SchemaRule<Opt<O, string>>;
export type TableValue<O> = O extends {
    readonly fields: infer F extends {
        readonly [k: string]: SchemaSpec;
    };
} ? Infer<F> : SchemaTypes["table"];
export declare function table<const O extends TableOpts = {}>(o?: O): SchemaRule<Opt<O, TableValue<O>>>;
export declare function array<const S extends SchemaSpec, const O extends ArrayOpts = {}>(of: S, o?: O): SchemaRule<Opt<O, Infer<S>[]>>;
export declare function oneOf<const T extends readonly (string | number | boolean)[]>(...values: T): SchemaRule<T[number]>;
export declare function optional<const S extends SchemaSpec>(spec: S): SchemaRule<Infer<S> | undefined>;
/** The function returns true when the value is valid, a string (the reason) or false when it is not. */
export declare function custom<T>(fn: (v: unknown) => boolean | string): SchemaRule<T>;
export declare function compile(spec: SchemaSpec): (v: unknown) => [boolean, string?];
export declare function check(spec: SchemaSpec, v: unknown): [ok: boolean, reason?: string];
/** A last entry `"..."` accepts any extra arguments unchecked. */
export declare function args<const L extends readonly (SchemaSpec | "...")[]>(list: L): (given: readonly unknown[]) => [ok: boolean, reason?: string];
