export declare const OSKStatus: Readonly<{
    readonly OSK_INVALID: -1;
    readonly OSK_PENDING: 0;
    readonly OSK_SUCCESS: 1;
    readonly OSK_CANCELLED: 2;
    readonly OSK_FAILED: 3;
}>;
export type OSKStatus = (typeof OSKStatus)[keyof typeof OSKStatus];
