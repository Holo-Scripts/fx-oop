export declare const AudSpecialEffectMode: Readonly<{
    readonly kSpecialEffectModeNormal: 0;
    readonly kSpecialEffectModeUnderwater: 1;
    readonly kSpecialEffectModeStoned: 2;
    readonly kSpecialEffectModePauseMenu: 3;
    readonly kSpecialEffectModeSlowMotion: 4;
    readonly kSpecialEffectModeDrunkStage01: 5;
    readonly kSpecialEffectModeDrunkStage02: 6;
    readonly kSpecialEffectModeDrunkStage03: 7;
    readonly NUM_AUDSPECIALEFFECTMODE: 8;
}>;
export type AudSpecialEffectMode = (typeof AudSpecialEffectMode)[keyof typeof AudSpecialEffectMode];
