import { Handle } from "./handle.js";
import { type InferArgs, type SchemaSpec } from "./schema.js";
/** Augment it with `player`, the type of `ctx.player` once {@link Channel.setPlayerResolver} is used. */
export interface ChannelTypes {
}
/** The type of `ctx.player` without an augmentation of {@link ChannelTypes}. The library fills it, not a resource. */
export interface ChannelDefaults {
}
export type ChannelPlayer = ChannelTypes extends {
    player: infer P;
} ? P : ChannelDefaults extends {
    player: infer D;
} ? D : unknown;
export type ChannelFrom = "client" | "server" | "local";
export type ChannelKind = "Channel" | "Rpc";
export type ArgList = readonly (SchemaSpec | "...")[];
export type ArgsCheck = (given: readonly unknown[]) => [ok: boolean, reason?: string];
export interface ChannelContext {
    name: string;
    from: ChannelFrom;
    /** Server id of the sending client (server side). */
    source?: number;
    player?: ChannelPlayer;
    /** Resource that triggered a local event. */
    resource?: string;
}
export interface ChannelOptions<A extends ArgList = ArgList> {
    from?: ChannelFrom;
    args?: A;
    /** At most `count` events per player per window (default 1000 ms), for events from clients. */
    rate?: [count: number, windowMs?: number];
}
export interface RejectInfo {
    kind: ChannelKind;
    name: string;
    from: ChannelFrom;
    source?: number;
    player?: ChannelPlayer;
    reason: string;
}
export interface ChannelState {
    /** Name shown in rejects. */
    label: string;
    kind: ChannelKind;
    check: ArgsCheck;
    allow: ((src: number) => boolean) | undefined;
}
/** Test hook: the event mocks are recreated per test, so the shared listener must be registered again. */
export declare function resetRateLimitsForTests(): void;
/** Origin of the event being handled, from the `source` that `listen` read on entry. */
export declare function origin(source: number | undefined): {
    from: ChannelFrom;
    src?: number;
};
export declare function resolvePlayer(src: number): unknown;
export declare function reject(kind: ChannelKind, name: string, from: ChannelFrom, src: number | undefined, reason: string): void;
export type PlayerTarget = Handle | number | {
    source: number;
};
/** A single client: a server id above 0, or a player wrapper. -1 (everyone) goes through emitAll only. */
export declare function targetId(t: unknown): number | undefined;
export declare function compileArgs(list: ArgList, kind: ChannelKind, name: string): ArgsCheck;
export declare function describeTarget(t: unknown): string;
export declare function isThenable(v: unknown): v is PromiseLike<unknown>;
export declare class Channel<const A extends ArgList = ["..."]> {
    #private;
    readonly name: string;
    readonly from: ChannelFrom;
    constructor(name: string, opts?: ChannelOptions<A>);
    /**
     * Chooses what `ctx.player` is for an event from a client, `Player` by default. Declare its type once:
     * ```ts
     * declare module "@holoscripts/fx/server" {
     *   interface ChannelTypes { player: Account }
     * }
     * Channel.setPlayerResolver((source) => accounts.get(source));
     * ```
     */
    static setPlayerResolver(fn: (source: number) => ChannelPlayer | undefined): void;
    /** Called for every rejected event or RPC of this resource. */
    static onReject(fn: (info: RejectInfo) => void): () => void;
    toString(): string;
    /** Registers a handler. Returns a function that removes it. */
    on(fn: (ctx: ChannelContext, ...args: InferArgs<A>) => void): () => void;
    /** Local channel (same side, every resource), or client -> server. Arguments are checked first. */
    emit(...args: InferArgs<A>): void;
    /** Server -> one client, or a list of clients (players or server ids). */
    emitTo(target: PlayerTarget | readonly PlayerTarget[], ...args: InferArgs<A>): void;
    /** Server -> every client. */
    emitAll(...args: InferArgs<A>): void;
}
/** For Rpc: a channel declared as `kind`, showing `label` in rejects. */
export declare function createChannel<const A extends ArgList>(name: string, opts: ChannelOptions<A> | undefined, kind: ChannelKind, label?: string): {
    channel: Channel<A>;
    state: ChannelState;
    reject: typeof reject;
};
