export declare const GfxDrawOrder: Readonly<{
    readonly GFX_ORDER_BEFORE_HUD_PRIORITY_LOW: 0;
    readonly GFX_ORDER_BEFORE_HUD: 1;
    readonly GFX_ORDER_BEFORE_HUD_PRIORITY_HIGH: 2;
    readonly GFX_ORDER_AFTER_HUD_PRIORITY_LOW: 3;
    readonly GFX_ORDER_AFTER_HUD: 4;
    readonly GFX_ORDER_AFTER_HUD_PRIORITY_HIGH: 5;
    readonly GFX_ORDER_AFTER_FADE_PRIORITY_LOW: 6;
    readonly GFX_ORDER_AFTER_FADE: 7;
    readonly GFX_ORDER_AFTER_FADE_PRIORITY_HIGH: 8;
}>;
export type GfxDrawOrder = (typeof GfxDrawOrder)[keyof typeof GfxDrawOrder];
