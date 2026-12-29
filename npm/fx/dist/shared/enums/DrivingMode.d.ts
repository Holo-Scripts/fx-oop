export declare const DrivingMode: Readonly<{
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
    /** If pathfinding fails, cruise randomly instead of going on a straight line */
    readonly DF_UseWanderFallbackInsteadOfStraightLine: 2048;
    readonly DF_AvoidRestrictedAreas: 4096;
    /** These only work on MISSION_CRUISE */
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
    /** DF_StopForCars|DF_StopForPeds|DF_SteerAroundObjects|DF_SteerAroundStationaryCars|DF_StopAtLights|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions, // Obey lights too */
    readonly DRIVINGMODE_STOPFORCARS: 786603;
    /** DF_StopForCars|DF_StopForPeds|DF_StopAtLights|DF_UseShortCutLinks, // Doesn't deviate an inch. */
    readonly DRIVINGMODE_STOPFORCARS_STRICT: 262275;
    /** DF_SwerveAroundAllCars|DF_SteerAroundObjects|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions|DF_StopForCars, */
    readonly DRIVINGMODE_AVOIDCARS: 786469;
    /** DF_SwerveAroundAllCars|DF_SteerAroundObjects|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions, */
    readonly DRIVINGMODE_AVOIDCARS_RECKLESS: 786468;
    /** DF_UseShortCutLinks */
    readonly DRIVINGMODE_PLOUGHTHROUGH: 262144;
    /** DF_StopForCars|DF_SteerAroundStationaryCars|DF_StopForPeds|DF_SteerAroundObjects|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions */
    readonly DRIVINGMODE_STOPFORCARS_IGNORELIGHTS: 786475;
    /** DF_SwerveAroundAllCars|DF_StopAtLights|DF_SteerAroundObjects|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions|DF_StopForCars */
    readonly DRIVINGMODE_AVOIDCARS_OBEYLIGHTS: 786597;
    /** DF_SwerveAroundAllCars|DF_StopAtLights|DF_StopForPeds|DF_SteerAroundObjects|DF_UseShortCutLinks|DF_ChangeLanesAroundObstructions|DF_StopForCars */
    readonly DRIVINGMODE_AVOIDCARS_STOPFORPEDS_OBEYLIGHTS: 786599;
}>;
export type DrivingMode = (typeof DrivingMode)[keyof typeof DrivingMode];
