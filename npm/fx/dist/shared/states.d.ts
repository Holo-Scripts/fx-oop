import type { Handle } from "./handle.js";
export declare class StateBag<S extends Record<string, unknown> = Record<string, unknown>> {
    readonly bag: string;
    private constructor();
    /**
     * `replicated` sends the value to every client (server, the default there) or to the server (client, local by default).
     * The server drops a client write unless the client owns the bag. Unlike this method, Lua's `:set` is never replicated
     * by default.
     */
    set<K extends keyof S & string>(key: K, value: S[K], replicated?: boolean): this;
    /**
     * The runtime converts state bag values to JSON for JavaScript: an entity, a player, a vector or a quat set on a key
     * reads back as undefined. Store net ids, server ids or number arrays for keys that JavaScript must read.
     */
    get<K extends keyof S & string>(key: K): S[K] | undefined;
    /**
     * The native runs the handler before it stores the value: `deferred` waits one tick for the store (citizenfx/fivem#1304).
     *
     * The new value is delivered even for an entity, a player, a vector or a quat, but `old` is undefined for those values
     * (see {@link StateBag.get}).
     */
    on<K extends keyof S & string>(key: K, fn: (value: S[K] | undefined, old: S[K] | undefined, replicated: boolean) => void, opts?: {
        deferred?: boolean;
    }): () => void;
    /**
     * Resolves with the value of `key` as soon as it exists, or as soon as `predicate(value)` holds. Rejects with a TimeoutError.
     * A key already holding an entity, a player, a vector or a quat reads as undefined: this waits for the next change (see {@link StateBag.get}).
     */
    waitForAsync<K extends keyof S & string>(key: K, timeoutMs?: number, predicate?: (v: S[K]) => boolean): Promise<S[K]>;
}
/** The bag name of an entity right now: it changes when a client entity gets its network id. */
export declare function entityBagName(handle: number): string;
export declare function entity<S extends Record<string, unknown> = Record<string, unknown>>(e: Handle): StateBag<S>;
export declare function player<S extends Record<string, unknown> = Record<string, unknown>>(serverId: number, isLocal?: boolean): StateBag<S>;
export declare function global<S extends Record<string, unknown> = Record<string, unknown>>(): StateBag<S>;
export declare function bagOf(b: StateBag): string;
