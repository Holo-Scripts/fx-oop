export declare const Context: Readonly<{
    /** [G|S]ET_FOLLOW_PED_CAM_* */
    readonly ON_FOOT: 0;
    /** [G|S]ET_FOLLOW_VEHICLE_CAM_* */
    readonly IN_VEHICLE: 1;
    readonly ON_BIKE: 2;
    readonly IN_BOAT: 3;
    readonly IN_AIRCRAFT: 4;
    readonly IN_SUBMARINE: 5;
    readonly IN_HELI: 6;
    readonly IN_TURRET: 7;
}>;
export type Context = (typeof Context)[keyof typeof Context];
