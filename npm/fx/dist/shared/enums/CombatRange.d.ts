export declare const CombatRange: Readonly<{
    /** keeps within 5-15m */
    readonly CR_NEAR: 0;
    /** keeps within 7-30m */
    readonly CR_MEDIUM: 1;
    /** keeps within 15-40m */
    readonly CR_FAR: 2;
    /** keeps within 22-45m */
    readonly CR_VERY_FAR: 3;
}>;
export type CombatRange = (typeof CombatRange)[keyof typeof CombatRange];
