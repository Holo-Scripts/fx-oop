import type { DecorType } from "../../shared/enums/DecorType.js";
export declare class Decorator {
    private constructor();
    /**
     * @param type_ See [`DECOR_REGISTER`](#\_0x9FD90732F56403CE).
     *
     * `DECOR_IS_REGISTERED_AS_TYPE` (0x4F14F9F870D6FBC8)
     */
    static isRegisteredAsType(propertyName: string, type_: number): boolean;
    /**
     * ```cpp
     * enum eDecorType
     * {
     *     DECOR_TYPE_FLOAT = 1,
     *     DECOR_TYPE_BOOL = 2,
     *     DECOR_TYPE_INT = 3,
     *     DECOR_TYPE_STRING = 4,
     *     DECOR_TYPE_TIME = 5
     * };
     * ```
     *
     * `DECOR_REGISTER` (0x9FD90732F56403CE)
     */
    static register(propertyName: string, type_: DecorType | (number & {})): void;
    /**
     * ```
     * Called after all decorator type initializations.
     * ```
     *
     * `DECOR_REGISTER_LOCK` (0xA9D14EEA259F9248)
     */
    static registerLock(): void;
}
