export declare const Audibility: Readonly<{
    readonly AUD_AUDIBILITY_NORMAL: 0;
    readonly AUD_AUDIBILITY_CLEAR: 1;
    readonly AUD_AUDIBILITY_CRITICAL: 2;
    readonly AUD_AUDIBILITY_LEAD_IN: 3;
}>;
export type Audibility = (typeof Audibility)[keyof typeof Audibility];
