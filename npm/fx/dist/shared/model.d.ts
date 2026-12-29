import { Handle } from "./handle.js";
export type ModelLike = Model | number | string;
/** Model hash as a signed int32, the form natives return: the server sends some hashes unsigned. */
export declare function hashOf(m: ModelLike): number;
/** A game model, one object per hash: `Model.of("adder") === Model.of(GetHashKey("adder"))`. */
export declare class Model extends Handle {
    protected constructor(hash: number);
    static of(m: ModelLike): Model;
    static is(v: unknown): v is Model;
    get hash(): number;
    toString(): string;
}
