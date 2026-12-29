export declare const SwitchFlags: Readonly<{
    readonly SKIP_INTRO: 1;
    readonly SKIP_OUTRO: 2;
    readonly PAUSE_BEFORE_PAN: 4;
    readonly PAUSE_BEFORE_OUTRO: 8;
    readonly SKIP_PAN: 16;
    readonly UNKNOWN_DEST: 32;
    readonly DESCENT_ONLY: 64;
    readonly START_FROM_CAMPOS: 128;
    readonly PAUSE_BEFORE_ASCENT: 256;
    readonly PAUSE_BEFORE_DESCENT: 512;
    readonly ALLOW_SNIPER_AIM_INTRO: 1024;
    readonly ALLOW_SNIPER_AIM_OUTRO: 2048;
    readonly SKIP_TOP_DESCENT: 4096;
    readonly SUPPRESS_OUTRO_FX: 8192;
    readonly SUPPRESS_INTRO_FX: 16384;
    readonly DELAY_ASCENT_FX: 32768;
}>;
export type SwitchFlags = (typeof SwitchFlags)[keyof typeof SwitchFlags];
