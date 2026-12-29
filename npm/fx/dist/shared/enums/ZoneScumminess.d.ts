export declare const ZoneScumminess: Readonly<{
    readonly SCUMMINESS_POSH: 0;
    readonly SCUMMINESS_NICE: 1;
    readonly SCUMMINESS_ABOVE_AVERAGE: 2;
    readonly SCUMMINESS_BELOW_AVERAGE: 3;
    readonly SCUMMINESS_CRAP: 4;
    readonly SCUMMINESS_SCUM: 5;
}>;
export type ZoneScumminess = (typeof ZoneScumminess)[keyof typeof ZoneScumminess];
