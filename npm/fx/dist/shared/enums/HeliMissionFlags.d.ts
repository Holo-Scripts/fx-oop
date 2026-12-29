export declare const HeliMissionFlags: Readonly<{
    readonly None: 0;
    readonly AttainRequestedOrientation: 1;
    readonly DontModifyOrientation: 2;
    readonly DontModifyPitch: 4;
    readonly DontModifyThrottle: 8;
    readonly DontModifyRoll: 16;
    readonly LandOnArrival: 32;
    readonly DontDoAvoidance: 64;
    readonly StartEngineImmediately: 128;
    readonly ForceHeightMapAvoidance: 256;
    readonly DontClampProbesToDestination: 512;
    readonly EnableTimeslicingWhenPossible: 1024;
    readonly CircleOppositeDirection: 2048;
    readonly MaintainHeightAboveTerrain: 4096;
    readonly IgnoreHiddenEntitiesDuringLand: 8192;
    readonly DisableAllHeightMapAvoidance: 16384;
    /** ForceHeightMapAvoidance | DontDoAvoidance */
    readonly HeightMapOnlyAvoidance: 320;
}>;
export type HeliMissionFlags = (typeof HeliMissionFlags)[keyof typeof HeliMissionFlags];
