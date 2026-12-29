export declare const VehicleWheels: Readonly<{
    /** Vehicle Left front */
    readonly WHEEL_LF: 0;
    /** Vehicle Right front */
    readonly WHEEL_RF: 1;
    /** Vehicle Left middle */
    readonly WHEEL_LM: 2;
    /** Vehicle Right middle */
    readonly WHEEL_RM: 3;
    /** Vehicle Left rear */
    readonly WHEEL_LR: 4;
    /** Vehicle Right rear */
    readonly WHEEL_RR: 5;
    /** Bike front */
    readonly WHEEL_BF: 6;
    /** Bike rear */
    readonly WHEEL_BR: 7;
    readonly MAX_WHEELS: 8;
}>;
export type VehicleWheels = (typeof VehicleWheels)[keyof typeof VehicleWheels];
