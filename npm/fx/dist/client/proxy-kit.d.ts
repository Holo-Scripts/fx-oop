export interface FieldHandler {
    /** Names listed by `Object.keys`, in order. */
    keys(): readonly string[];
    /** True for a key that reads as a field; any other key falls through to the target (its methods). */
    has(key: string): boolean;
    read(key: string): unknown;
    /** Called for every assigned string key: raises for a key that is not writable. */
    write(key: string, value: unknown): void;
}
/** A target whose fields are read and written through native calls: `ped.clothes.top = 15`. */
export declare function fieldProxy<T extends object>(target: T, fields: FieldHandler): T;
/** A getter body that makes one value per owner, then returns it again (a proxy per entity wrapper). */
export declare function perOwner<K extends object, V>(make: (owner: K) => V): (owner: K) => V;
