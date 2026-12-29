export declare const MousePointerStyle: Readonly<{
    readonly ARROW: 1;
    readonly ARROW_DIMMED: 2;
    readonly HAND_OPEN: 3;
    readonly HAND_GRAB: 4;
    readonly HAND_MIDDLE_FINGER: 5;
    readonly ARROW_LEFT: 6;
    readonly ARROW_RIGHT: 7;
    readonly ARROW_UP: 8;
    readonly ARROW_DOWN: 9;
    readonly ARROW_TRIMMING: 10;
    readonly ARROW_PLUS: 11;
    readonly ARROW_MINUS: 12;
}>;
export type MousePointerStyle = (typeof MousePointerStyle)[keyof typeof MousePointerStyle];
