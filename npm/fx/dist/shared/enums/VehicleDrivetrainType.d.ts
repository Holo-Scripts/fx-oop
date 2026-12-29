export declare const VehicleDrivetrainType: Readonly<{
    readonly INVALID: 0;
    readonly FWD: 1;
    readonly RWD: 2;
    readonly AWD: 3;
}>;
export type VehicleDrivetrainType = (typeof VehicleDrivetrainType)[keyof typeof VehicleDrivetrainType];
