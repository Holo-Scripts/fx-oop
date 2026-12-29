export declare const Reactions: Readonly<{
    readonly Left: 0;
    readonly Right: 1;
    readonly Stop: 2;
}>;
export type Reactions = (typeof Reactions)[keyof typeof Reactions];
