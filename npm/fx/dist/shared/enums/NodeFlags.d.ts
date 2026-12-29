export declare const NodeFlags: Readonly<{
    readonly NONE: 0;
    readonly INCLUDE_SWITCHED_OFF_NODES: 1;
    readonly INCLUDE_BOAT_NODES: 2;
    readonly IGNORE_SLIPLANES: 4;
    readonly IGNORE_SWITCHED_OFF_DEAD_ENDS: 8;
}>;
export type NodeFlags = (typeof NodeFlags)[keyof typeof NodeFlags];
