export declare const TrafficlightOverrideMode: Readonly<{
    readonly TLO_RED: 0;
    readonly TLO_AMBER: 1;
    readonly TLO_GREEN: 2;
    readonly TLO_NONE: 3;
}>;
export type TrafficlightOverrideMode = (typeof TrafficlightOverrideMode)[keyof typeof TrafficlightOverrideMode];
