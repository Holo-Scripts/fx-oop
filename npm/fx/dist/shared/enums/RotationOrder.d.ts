export declare const RotationOrder: Readonly<{
    /** Rotate around the z-axis, then the y-axis and finally the x-axis. */
    readonly ROT_ZYX: 0;
    /** Rotate around the y-axis, then the z-axis and finally the x-axis. */
    readonly ROT_YZX: 1;
    /** Rotate around the z-axis, then the x-axis and finally the y-axis. */
    readonly ROT_ZXY: 2;
    /** Rotate around the x-axis, then the z-axis and finally the y-axis. */
    readonly ROT_XZY: 3;
    /** Rotate around the y-axis, then the x-axis and finally the z-axis. */
    readonly ROT_YXZ: 4;
    /** Rotate around the x-axis, then the y-axis and finally the z-axis. */
    readonly ROT_XYZ: 5;
}>;
export type RotationOrder = (typeof RotationOrder)[keyof typeof RotationOrder];
