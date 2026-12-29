export declare const DriveBehaviorFlags: Readonly<{
    readonly DF_StopForCars: 1;
    readonly DF_StopForPeds: 2;
    readonly DF_SwerveAroundAllCars: 4;
    readonly DF_SteerAroundStationaryCars: 8;
    readonly DF_SteerAroundPeds: 16;
    readonly DF_SteerAroundObjects: 32;
    readonly DF_DontSteerAroundPlayerPed: 64;
    readonly DF_StopAtLights: 128;
    readonly DF_GoOffRoadWhenAvoiding: 256;
    readonly DF_DriveIntoOncomingTraffic: 512;
    readonly DF_DriveInReverse: 1024;
    readonly DF_UseWanderFallbackInsteadOfStraightLine: 2048;
    readonly DF_AvoidRestrictedAreas: 4096;
    /** **These only work on MISSION_CRUISE** */
    readonly DF_PreventBackgroundPathfinding: 8192;
    readonly DF_AdjustCruiseSpeedBasedOnRoadSpeed: 16384;
    readonly DF_UseShortCutLinks: 262144;
    readonly DF_ChangeLanesAroundObstructions: 524288;
    /** cruise tasks ignore this anyway--only used for goto's */
    readonly DF_UseSwitchedOffNodes: 2097152;
    /** if you're going to be primarily driving off road */
    readonly DF_PreferNavmeshRoute: 4194304;
    /** Only works for planes using MISSION_GOTO, will cause them to drive along the ground instead of fly */
    readonly DF_PlaneTaxiMode: 8388608;
    readonly DF_ForceStraightLine: 16777216;
    readonly DF_UseStringPullingAtJunctions: 33554432;
    readonly DF_AvoidHighways: 536870912;
    readonly DF_ForceJoinInRoadDirection: 1073741824;
}>;
export type DriveBehaviorFlags = (typeof DriveBehaviorFlags)[keyof typeof DriveBehaviorFlags];
