export declare const NMFallType: Readonly<{
    readonly TYPE_FROM_HIGH: 0;
    readonly TYPE_OVER_WALL: 1;
    readonly TYPE_DOWN_STAIRS: 2;
    readonly TYPE_DIE_TYPES: 3;
    readonly TYPE_DIE_FROM_HIGH: 4;
    readonly TYPE_DIE_OVER_WALL: 5;
    readonly TYPE_DIE_DOWN_STAIRS: 6;
}>;
export type NMFallType = (typeof NMFallType)[keyof typeof NMFallType];
