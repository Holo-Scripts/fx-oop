export declare class Kvp {
    private constructor();
    static get(key: string): string | undefined;
    static getInt(key: string): number;
    static getFloat(key: string): number;
    /** `undefined` when the key is absent; throws when the stored text is not valid JSON. */
    static getJson<T = unknown>(key: string): T | undefined;
    static set(key: string, value: string, noSync?: boolean): void;
    static setInt(key: string, value: number, noSync?: boolean): void;
    static setFloat(key: string, value: number, noSync?: boolean): void;
    static setJson(key: string, value: unknown, noSync?: boolean): void;
    static delete(key: string, noSync?: boolean): void;
    static keys(prefix?: string): string[];
    static flush(): void;
}
