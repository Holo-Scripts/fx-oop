export declare const ForceType: Readonly<{
    readonly MinForce: 0;
    readonly MaxForceRot: 1;
    readonly MinForce2: 2;
    readonly MaxForceRot2: 3;
    readonly ForceNoRot: 4;
    readonly ForceRotPlusForce: 5;
}>;
export type ForceType = (typeof ForceType)[keyof typeof ForceType];
