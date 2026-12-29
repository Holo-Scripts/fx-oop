export declare const VehicleWheelType: Readonly<{
    readonly VWT_SPORT: 0;
    readonly VWT_MUSCLE: 1;
    readonly VWT_LOWRIDER: 2;
    readonly VWT_SUV: 3;
    readonly VWT_OFFROAD: 4;
    readonly VWT_TUNER: 5;
    readonly VWT_BIKE: 6;
    readonly VWT_HIEND: 7;
    /** Benny's Original */
    readonly VWT_SUPERMOD1: 8;
    /** Benny's Bespoke */
    readonly VWT_SUPERMOD2: 9;
    /** Open Wheel */
    readonly VWT_SUPERMOD3: 10;
    /** Street */
    readonly VWT_SUPERMOD4: 11;
    /** Track */
    readonly VWT_SUPERMOD5: 12;
}>;
export type VehicleWheelType = (typeof VehicleWheelType)[keyof typeof VehicleWheelType];
