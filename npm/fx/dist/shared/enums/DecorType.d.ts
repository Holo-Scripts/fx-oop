export declare const DecorType: Readonly<{
    readonly DECOR_TYPE_FLOAT: 1;
    readonly DECOR_TYPE_BOOL: 2;
    readonly DECOR_TYPE_INT: 3;
    readonly DECOR_TYPE_STRING: 4;
    readonly DECOR_TYPE_TIME: 5;
}>;
export type DecorType = (typeof DecorType)[keyof typeof DecorType];
