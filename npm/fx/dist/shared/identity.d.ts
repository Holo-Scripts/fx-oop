export interface IdentityCache<T extends object> {
    readonly size: number;
    get(key: number): T | undefined;
    set(key: number, value: T): void;
    delete(key: number): void;
}
/** Weak cache: an entry lasts as long as its object is referenced elsewhere. */
export declare function createIdentityCache<T extends object>(): IdentityCache<T>;
/** The cached object for `key`, made by `make` on first use or after the previous one was collected. */
export declare function identity<T extends object>(cache: IdentityCache<T>, key: number, make: (key: number) => T): T;
