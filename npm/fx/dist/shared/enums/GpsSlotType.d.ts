export declare const GpsSlotType: Readonly<{
    readonly GPS_SLOT_WAYPOINT: 0;
    readonly GPS_SLOT_RADAR_BLIP: 1;
    readonly GPS_SLOT_DISCRETE: 2;
}>;
export type GpsSlotType = (typeof GpsSlotType)[keyof typeof GpsSlotType];
