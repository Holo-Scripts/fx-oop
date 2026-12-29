export declare const TraceFlags: Readonly<{
    readonly None: 0;
    readonly IntersectWorld: 1;
    readonly IntersectVehicles: 2;
    readonly IntersectPeds: 4;
    readonly IntersectRagdolls: 8;
    readonly IntersectObjects: 16;
    readonly IntersectWater: 32;
    readonly IntersectGlass: 64;
    readonly IntersectRiver: 128;
    readonly IntersectFoliage: 256;
    readonly IntersectEverything: -1;
}>;
export type TraceFlags = (typeof TraceFlags)[keyof typeof TraceFlags];
