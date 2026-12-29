export declare const VehicleDrivingFlags: Readonly<{
    readonly None: 0;
    readonly StopForVehicles: 1;
    readonly StopForPeds: 2;
    readonly SwerveAroundAllVehicles: 4;
    readonly SteerAroundStationaryVehicles: 8;
    readonly SteerAroundPeds: 16;
    readonly SteerAroundObjects: 32;
    readonly DontSteerAroundPlayerPed: 64;
    readonly StopAtTrafficLights: 128;
    readonly GoOffRoadWhenAvoiding: 256;
    readonly AllowGoingWrongWay: 512;
    readonly Reverse: 1024;
    readonly UseWanderFallbackInsteadOfStraightLine: 2048;
    readonly AvoidRestrictedAreas: 4096;
    readonly PreventBackgroundPathfinding: 8192;
    readonly AdjustCruiseSpeedBasedOnRoadSpeed: 16384;
    readonly UseShortCutLinks: 262144;
    readonly ChangeLanesAroundObstructions: 524288;
    readonly UseSwitchedOffNodes: 2097152;
    readonly PreferNavmeshRoute: 4194304;
    readonly PlaneTaxiMode: 8388608;
    readonly ForceStraightLine: 16777216;
    readonly UseStringPullingAtJunctions: 33554432;
    readonly TryToAvoidHighways: 536870912;
    readonly ForceJoinInRoadDirection: 1073741824;
    readonly StopAtDestination: 2147483648;
    /** StopForVehicles | StopForPeds | SteerAroundObjects | SteerAroundStationaryVehicles | StopAtTrafficLights | UseShortCutLinks | ChangeLanesAroundObstructions */
    readonly DrivingModeStopForVehicles: 786603;
    /** StopForVehicles | StopForPeds | StopAtTrafficLights | UseShortCutLinks */
    readonly DrivingModeStopForVehiclesStrict: 262275;
    /** SwerveAroundAllVehicles | SteerAroundObjects | UseShortCutLinks | ChangeLanesAroundObstructions | StopForVehicles */
    readonly DrivingModeAvoidVehicles: 786469;
    /** SwerveAroundAllVehicles | SteerAroundObjects | UseShortCutLinks | ChangeLanesAroundObstructions */
    readonly DrivingModeAvoidVehiclesReckless: 786468;
    /** StopForVehicles | SteerAroundStationaryVehicles | StopForPeds | SteerAroundObjects | UseShortCutLinks | ChangeLanesAroundObstructions */
    readonly DrivingModeStopForVehiclesIgnoreLights: 786475;
    /** SwerveAroundAllVehicles | StopAtTrafficLights | SteerAroundObjects | UseShortCutLinks | ChangeLanesAroundObstructions | StopForVehicles */
    readonly DrivingModeAvoidVehiclesObeyLights: 786597;
    /** SwerveAroundAllVehicles | StopAtTrafficLights | StopForPeds | SteerAroundObjects | UseShortCutLinks | ChangeLanesAroundObstructions | StopForVehicles */
    readonly DrivingModeAvoidVehiclesStopForPedsObeyLights: 786599;
}>;
export type VehicleDrivingFlags = (typeof VehicleDrivingFlags)[keyof typeof VehicleDrivingFlags];
