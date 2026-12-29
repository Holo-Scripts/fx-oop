export declare const TrackedStuntType: Readonly<{
    readonly ST_FRONTFLIP: 0;
    readonly ST_BACKFLIP: 1;
    readonly ST_SPIN: 2;
    readonly ST_WHEELIE: 3;
    readonly ST_STOPPIE: 4;
    readonly ST_BOWLING_PIN: 5;
    readonly ST_FOOTBALL: 6;
    readonly ST_ROLL: 7;
}>;
export type TrackedStuntType = (typeof TrackedStuntType)[keyof typeof TrackedStuntType];
