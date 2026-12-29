export declare const VehicleLightSetting: Readonly<{
    /** Normal light behavior. Lights cycle through off, then low beams, then high beams. Note: It's affected by day or night; high beams don't exist in daytime. */
    readonly NO_VEHICLE_LIGHT_OVERRIDE: 0;
    /** Vehicle doesn't have lights, always off. */
    readonly FORCE_VEHICLE_LIGHTS_OFF: 1;
    /** Vehicle has always-on lights. During day: Cycles between low beams and high beams. At night: Cycles between low beams, low beams, and high beams. */
    readonly FORCE_VEHICLE_LIGHTS_ON: 2;
    /** Sets vehicle lights on. Behaves like normal lights (same as 0). */
    readonly SET_VEHICLE_LIGHTS_ON: 3;
    /** Sets vehicle lights off. Behaves like normal lights (same as 0). */
    readonly SET_VEHICLE_LIGHTS_OFF: 4;
}>;
export type VehicleLightSetting = (typeof VehicleLightSetting)[keyof typeof VehicleLightSetting];
