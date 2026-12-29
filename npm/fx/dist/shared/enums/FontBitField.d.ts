export declare const FontBitField: Readonly<{
    readonly FONT_BIT_STANDARD: 1;
    readonly FONT_BIT_CURSIVE: 2;
    readonly FONT_BIT_ROCKSTAR_TAG: 4;
    readonly FONT_BIT_LEADERBOARD: 8;
    readonly FONT_BIT_CONDENSED: 16;
    readonly FONT_BIT_FIXED_WIDTH_NUMBERS: 32;
    readonly FONT_BIT_CONDENSED_NOT_GAMERNAME: 64;
    readonly FONT_BIT_PRICEDOWN: 128;
}>;
export type FontBitField = (typeof FontBitField)[keyof typeof FontBitField];
