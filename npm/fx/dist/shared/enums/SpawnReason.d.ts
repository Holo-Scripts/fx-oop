export declare const SpawnReason: Readonly<{
    readonly SPAWN_REASON_DEATH: 0;
    readonly SPAWN_REASON_TRANSITION: 1;
    readonly SPAWN_REASON_MANUAL: 2;
    readonly SPAWN_REASON_RESTORE_CHARACTER: 3;
    readonly SPAWN_REASON_IN_VEHICLE: 4;
}>;
export type SpawnReason = (typeof SpawnReason)[keyof typeof SpawnReason];
