export declare class TimeoutError extends Error {
    readonly timeout?: number | undefined;
    name: string;
    /** `timeout` is the delay that ran out, in milliseconds. */
    constructor(message?: string, timeout?: number | undefined);
}
export declare const DEFAULT_TIMEOUT = 10000;
/** Test-only (not exported by the package index): forgets pending tasks and the tick handler across mock reinstalls. */
export declare function resetTasks(): void;
/** Runs `task` every tick until it returns true. */
export declare function addTask(task: () => boolean): void;
/** Resolves with `value` once `cond` holds, checked now then every tick; rejects with a TimeoutError after `timeoutMs`. */
export declare function waitUntilAsync<T>(label: string, cond: () => boolean, value: T, timeoutMs?: number): Promise<T>;
/** REQUEST_X / HAS_X_LOADED pair: resolves `value` once loaded. `request` runs even when already loaded, an asset released meanwhile can unload. */
export declare function loadAsync<T>(label: string, argName: string, request: () => void, loaded: () => boolean, validate: (() => boolean) | undefined, value: T, timeoutMs?: number): Promise<T>;
/** Polls a start-and-status native (0 invalid, 1 pending, 2 done) every tick and resolves its value when done. */
export declare function pollStatusAsync<T>(label: string, poll: () => [status: number, value: T], timeoutMs?: number): Promise<T>;
/** Resolves after `ms` milliseconds: `await delayAsync(500)`. To run code on every frame, use `setTick`. */
export declare function delayAsync(ms: number): Promise<void>;
