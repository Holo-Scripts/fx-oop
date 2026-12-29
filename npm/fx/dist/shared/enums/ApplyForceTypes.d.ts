export declare const ApplyForceTypes: Readonly<{
    readonly APPLY_TYPE_FORCE: 0;
    readonly APPLY_TYPE_IMPULSE: 1;
    readonly APPLY_TYPE_EXTERNAL_FORCE: 2;
    readonly APPLY_TYPE_EXTERNAL_IMPULSE: 3;
    readonly APPLY_TYPE_TORQUE: 4;
    readonly APPLY_TYPE_ANGULAR_IMPULSE: 5;
}>;
export type ApplyForceTypes = (typeof ApplyForceTypes)[keyof typeof ApplyForceTypes];
