import { type PlayerTarget, type ChannelContext, type ChannelFrom, type ChannelOptions } from "./channel.js";
import type { Infer, InferArgs, SchemaSpec } from "./schema.js";
export declare class RpcError extends Error {
    name: string;
}
export type RpcResult<R extends readonly SchemaSpec[] | undefined> = [R] extends [undefined] ? unknown[] : R extends readonly [] ? void : R extends readonly [infer S extends SchemaSpec] ? Infer<S> : R extends readonly SchemaSpec[] ? InferArgs<R> : never;
export type RpcArgList = readonly (SchemaSpec | "...")[];
export interface RpcOptions<A extends RpcArgList, R extends readonly SchemaSpec[] | undefined> extends ChannelOptions<A> {
    /** Checks of the returned values (always set it when a client answers). */
    returns?: R;
    /** Milliseconds before the call rejects with a TimeoutError (default 10000). */
    timeout?: number;
}
export declare class Rpc<const A extends RpcArgList = ["..."], const R extends readonly SchemaSpec[] | undefined = undefined> {
    #private;
    readonly name: string;
    readonly from: ChannelFrom;
    constructor(name: string, opts?: RpcOptions<A, R>);
    toString(): string;
    /** Registers the handler. One handler per RPC in this resource. */
    handle(fn: (ctx: ChannelContext, ...args: InferArgs<A>) => RpcResult<R> | Promise<RpcResult<R>>): () => void;
    /** Client -> server, or local. Resolves with the handler's result. */
    callAsync(...args: InferArgs<A>): Promise<RpcResult<R>>;
    /** Server -> one client. Resolves with the client's result, checked against `returns`. */
    callOnAsync(player: PlayerTarget, ...args: InferArgs<A>): Promise<RpcResult<R>>;
}
