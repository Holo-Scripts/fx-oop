export declare const BoatMissionFlags: Readonly<{
    readonly None: 0;
    readonly StopAtEnd: 1;
    readonly StopAtShore: 2;
    readonly AvoidShore: 4;
    readonly PreferForward: 8;
    readonly NeverStop: 16;
    readonly NeverNavMesh: 32;
    readonly NeverRoute: 64;
    readonly ForceBeached: 128;
    readonly UseWanderRoute: 256;
    readonly UseFleeRoute: 512;
    readonly NeverPause: 1024;
    /** StopAtEnd | StopAtShore | AvoidShore */
    readonly DefaultSettings: 7;
    /** StopAtEnd | StopAtShore | AvoidShore | PreferForward | NeverNavMesh | NeverRoute */
    readonly OpenOceanSettings: 111;
    /** StopAtEnd | StopAtShore | AvoidShore | PreferForward | NeverNavMesh | NeverPause */
    readonly BoatTaxiSettings: 1071;
}>;
export type BoatMissionFlags = (typeof BoatMissionFlags)[keyof typeof BoatMissionFlags];
