export type ConvarSetMode = "local" | "replicated" | "serverInfo";
/** What a convar handle shares between the sides; each side extends it as `ConvarRef`. */
declare class ConvarRefBase {
    readonly name: string;
    protected constructor(name: string);
    /** Current value, "" when not set. */
    get value(): string;
    toString(): string;
    get(def?: string): string;
    getInt(def?: number): number;
    getFloat(def?: number): number;
    /** `true`, `1`, `false` or `0`. */
    getBool(def?: boolean): boolean;
    /** Calls `fn(value, name)` each time the convar changes; the name may be a pattern (`Convar.of("ns_*")`), `name` is then the convar that changed. */
    onChange(fn: (value: string, name: string) => void): () => void;
}
export { ConvarRefBase };
/** A convar handle: one object per name, the convar does not have to be set. */
declare class ConvarRef extends ConvarRefBase {
    set(value: string | number | boolean, mode?: ConvarSetMode): void;
}
export { ConvarRef };
export declare class Convar {
    private constructor();
    /** The convar of that name (one object per name). */
    static of(name: string): ConvarRef;
}
