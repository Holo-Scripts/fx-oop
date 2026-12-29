export declare const LogLevel: Readonly<{
    /** debug() and timers, shown only in debug mode */
    readonly Debug: 0;
    /** log(), info(), dump() */
    readonly Info: 1;
    readonly Success: 2;
    readonly Warn: 3;
    /** error(), assert() */
    readonly Error: 4;
    readonly Fatal: 5;
    /** nothing is printed */
    readonly None: 6;
}>;
export type LogLevel = (typeof LogLevel)[keyof typeof LogLevel];
