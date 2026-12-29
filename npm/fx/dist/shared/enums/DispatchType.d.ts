export declare const DispatchType: Readonly<{
    readonly DT_Invalid: 0;
    readonly DT_PoliceAutomobile: 1;
    readonly DT_PoliceHelicopter: 2;
    readonly DT_FireDepartment: 3;
    readonly DT_SwatAutomobile: 4;
    readonly DT_AmbulanceDepartment: 5;
    readonly DT_PoliceRiders: 6;
    readonly DT_PoliceVehicleRequest: 7;
    readonly DT_PoliceRoadBlock: 8;
    readonly DT_PoliceAutomobileWaitPulledOver: 9;
    readonly DT_PoliceAutomobileWaitCruising: 10;
    readonly DT_Gangs: 11;
    readonly DT_SwatHelicopter: 13;
    readonly DT_PoliceBoat: 14;
    readonly DT_ArmyVehicle: 15;
    readonly DT_BikerBackup: 15;
}>;
export type DispatchType = (typeof DispatchType)[keyof typeof DispatchType];
