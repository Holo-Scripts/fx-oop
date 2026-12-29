import { LogLevel } from "./enums/LogLevel.js";
export type LogKind = "log" | "debug" | "info" | "success" | "warn" | "error" | "fatal" | "dump" | "time";
export interface LogEntry {
    /** Logger name ("Garage:Spawn"). */
    logger: string;
    kind: LogKind;
    level: LogLevel;
    /** "Info", "Warn", ... */
    levelName: string;
    /** The message, without color codes. */
    message: string;
    /** "HH:MM:SS" (server only). */
    time?: string;
    /** GetGameTimer() when logged. */
    gameTimer: number;
}
export declare function isDebug(): boolean;
export declare function setDebug(on: boolean): void;
/** Never throws: a logger must not break its caller. A wrong format appends the arguments. */
export declare function format(fmt: unknown, args: readonly unknown[]): string;
export declare class Logger {
    readonly name: string;
    readonly parent?: Logger;
    private ownLevel;
    private readonly children;
    private readonly timers;
    private constructor();
    /** One logger per name; no name: the resource name. */
    static of(name?: string): Logger;
    /** Calls `fn(entry)` for every printed entry. Returns a function removing the hook. */
    static onLog(fn: (e: LogEntry) => void): () => void;
    /** Sorted keys, cycles marked; `indent` undefined: one line. */
    static serialize(value: unknown, indent?: number): string;
    /** Minimum level printed: own, else the parent's, else Debug. */
    get level(): LogLevel;
    set level(v: LogLevel | undefined);
    log(fmt: unknown, ...args: unknown[]): this;
    info(fmt: unknown, ...args: unknown[]): this;
    success(fmt: unknown, ...args: unknown[]): this;
    warn(fmt: unknown, ...args: unknown[]): this;
    error(fmt: unknown, ...args: unknown[]): this;
    /** Debug mode only; nothing is formatted otherwise. */
    debug(fmt: unknown, ...args: unknown[]): this;
    /** Logs, then throws "[name] message". */
    fatal(fmt: unknown, ...args: unknown[]): never;
    dump(value: unknown, indent?: number): this;
    dump(message: string, value: unknown, indent?: number): this;
    /** Logs an error when `cond` is falsy, without throwing. Returns `cond`. */
    assert<V>(cond: V, fmt?: unknown, ...args: unknown[]): V;
    /** Debug mode only, like `debug`. */
    time(label?: string): this;
    timeEnd(label?: string): this;
    /** "Parent:Name", created once; follows the parent's level until it sets its own. */
    child(name: string): Logger;
    toString(): string;
    private at;
    private emit;
}
