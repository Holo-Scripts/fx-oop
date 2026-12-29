export declare const PlayerSwitchType: Readonly<{
    readonly SWITCH_TYPE_AUTO: 0;
    readonly SWITCH_TYPE_LONG: 1;
    readonly SWITCH_TYPE_MEDIUM: 2;
    readonly SWITCH_TYPE_SHORT: 3;
}>;
export type PlayerSwitchType = (typeof PlayerSwitchType)[keyof typeof PlayerSwitchType];
