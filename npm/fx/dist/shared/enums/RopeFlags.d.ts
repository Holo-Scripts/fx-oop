export declare const RopeFlags: Readonly<{
    readonly DrawShadowEnabled: 2;
    readonly Breakable: 4;
    readonly RopeUnwindingFront: 8;
    readonly RopeWinding: 32;
}>;
export type RopeFlags = (typeof RopeFlags)[keyof typeof RopeFlags];
