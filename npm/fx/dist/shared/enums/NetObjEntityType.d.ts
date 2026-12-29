export declare const NetObjEntityType: Readonly<{
    readonly Automobile: 0;
    readonly Bike: 1;
    readonly Boat: 2;
    readonly Door: 3;
    readonly Heli: 4;
    readonly Object: 5;
    readonly Ped: 6;
    readonly Pickup: 7;
    readonly PickupPlacement: 8;
    readonly Plane: 9;
    readonly Submarine: 10;
    readonly Player: 11;
    readonly Trailer: 12;
    readonly Train: 13;
}>;
export type NetObjEntityType = (typeof NetObjEntityType)[keyof typeof NetObjEntityType];
