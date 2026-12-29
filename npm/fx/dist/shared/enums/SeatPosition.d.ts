export declare const SeatPosition: Readonly<{
    readonly SF_FrontDriverSide: -1;
    readonly SF_FrontPassengerSide: 0;
    readonly SF_BackDriverSide: 1;
    readonly SF_BackPassengerSide: 2;
    readonly SF_AltFrontDriverSide: 3;
    readonly SF_AltFrontPassengerSide: 4;
    readonly SF_AltBackDriverSide: 5;
    readonly SF_AltBackPassengerSide: 6;
}>;
export type SeatPosition = (typeof SeatPosition)[keyof typeof SeatPosition];
