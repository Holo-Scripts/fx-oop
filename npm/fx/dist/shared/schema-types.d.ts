import type { Vector2 } from "./vector2.js";
import type { Vector3 } from "./vector3.js";
import type { Vector4 } from "./vector4.js";
import type { Quat } from "./quat.js";
/** `nested` is true when the reason already names the faulty value, so callers do not append the whole argument. */
export type SchemaCheck = (v: unknown) => [ok: boolean, reason?: string, nested?: boolean];
export interface SchemaRule<T> {
    readonly check: SchemaCheck;
    /** Phantom: carries the inferred type, never set. */
    readonly _type?: T;
}
export type SchemaSpec = string | SchemaRule<unknown> | {
    readonly [k: string]: SchemaSpec;
} | ((v: unknown) => boolean);
/** Names usable in string specs. Each side augments it with its entity and player types. */
export interface SchemaTypes {
    integer: number;
    number: number;
    boolean: boolean;
    bool: boolean;
    string: string;
    table: Record<string, unknown> | unknown[];
    any: {};
    function: (...args: never[]) => unknown;
    vector2: Vector2;
    vector3: Vector3;
    vector4: Vector4;
    quat: Quat;
}
export type Trim<S extends string> = S extends ` ${infer R}` ? Trim<R> : S extends `${infer R} ` ? Trim<R> : S;
export type WithoutBounds<S extends string> = S extends `${infer B}:${string}` ? B : S;
export type Named<N extends string> = N extends keyof SchemaTypes ? SchemaTypes[N] : unknown;
export type Atom<S extends string> = WithoutBounds<Trim<S>> extends `${infer N}[]` ? Named<N>[] : Named<WithoutBounds<Trim<S>>>;
export type Alternatives<S extends string> = S extends `${infer H}|${infer T}` ? Atom<H> | Alternatives<T> : Atom<S>;
export type FromString<S extends string> = S extends `${infer B}?` ? Alternatives<B> | undefined : Alternatives<S>;
export type Infer<S extends SchemaSpec> = S extends string ? FromString<S> : S extends SchemaRule<infer T> ? T : S extends (v: unknown) => v is infer T ? T : S extends (v: unknown) => boolean ? unknown : S extends {
    readonly [k: string]: SchemaSpec;
} ? {
    -readonly [K in keyof S]: Infer<S[K]>;
} : never;
export type InferTuple<L extends readonly SchemaSpec[]> = {
    -readonly [K in keyof L]: L[K] extends SchemaSpec ? Infer<L[K]> : never;
};
/** A trailing `"..."` accepts any extra arguments. */
export type InferArgs<L extends readonly (SchemaSpec | "...")[]> = L extends readonly [
    ...infer H extends readonly SchemaSpec[],
    "..."
] ? [...InferTuple<H>, ...unknown[]] : L extends readonly SchemaSpec[] ? InferTuple<L> : never;
