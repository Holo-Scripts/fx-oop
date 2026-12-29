export declare const EventType: Readonly<{
    readonly RC_PED_STEAL_VEHICLE: 0;
    readonly RC_PED_JAY_WALK_LIGHT: 1;
    readonly RC_COP_PURSUE: 2;
    readonly RC_COP_PURSUE_VEHICLE_FLEE_SPAWNED: 3;
    readonly RC_COP_VEHICLE_DRIVING_FAST: 4;
    readonly RC_COP_VEHICLE_DRIVING_SLOW: 5;
    readonly RC_DRIVER_RECKLESS: 6;
    readonly RC_DRIVER_PRO: 7;
    readonly RC_PED_PURSUE_WHEN_HIT_BY_CAR: 8;
}>;
export type EventType = (typeof EventType)[keyof typeof EventType];
