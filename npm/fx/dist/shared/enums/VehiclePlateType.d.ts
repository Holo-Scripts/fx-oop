export declare const VehiclePlateType: Readonly<{
    readonly VPT_FRONT_AND_BACK_PLATES: 0;
    readonly VPT_FRONT_PLATES: 1;
    readonly VPT_BACK_PLATES: 2;
    readonly VPT_NONE: 3;
}>;
export type VehiclePlateType = (typeof VehiclePlateType)[keyof typeof VehiclePlateType];
