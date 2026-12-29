export declare const PedDecorationZone: Readonly<{
    readonly ZONE_TORSO: 0;
    readonly ZONE_HEAD: 1;
    readonly ZONE_LEFT_ARM: 2;
    readonly ZONE_RIGHT_ARM: 3;
    readonly ZONE_LEFT_LEG: 4;
    readonly ZONE_RIGHT_LEG: 5;
    readonly ZONE_UNKNOWN: 6;
    readonly ZONE_NONE: 7;
}>;
export type PedDecorationZone = (typeof PedDecorationZone)[keyof typeof PedDecorationZone];
