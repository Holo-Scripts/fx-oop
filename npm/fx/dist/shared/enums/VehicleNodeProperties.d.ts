export declare const VehicleNodeProperties: Readonly<{
    readonly OFF_ROAD: 1;
    readonly ON_PLAYERS_ROAD: 2;
    readonly NO_BIG_VEHICLES: 4;
    readonly SWITCHED_OFF: 8;
    readonly TUNNEL_OR_INTERIOR: 16;
    readonly LEADS_TO_DEAD_END: 32;
    readonly HIGHWAY: 64;
    readonly JUNCTION: 128;
    readonly TRAFFIC_LIGHT: 256;
    readonly GIVE_WAY: 512;
    readonly WATER: 1024;
}>;
export type VehicleNodeProperties = (typeof VehicleNodeProperties)[keyof typeof VehicleNodeProperties];
