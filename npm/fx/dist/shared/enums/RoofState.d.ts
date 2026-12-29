export declare const RoofState: Readonly<{
    readonly RAISED: 0;
    readonly LOWERING: 1;
    readonly LOWERED: 2;
    readonly RAISING: 3;
    readonly CLOSING_BOOT: 4;
    readonly ROOF_STUCK_RAISED: 5;
    readonly ROOF_STUCK_LOWERED: 6;
}>;
export type RoofState = (typeof RoofState)[keyof typeof RoofState];
