export declare const TempAction: Readonly<{
    readonly TA_NONE: 0;
    readonly TA_WAIT: 1;
    readonly TA_UNUSED: 2;
    readonly TA_BRAKE_REVERSE: 3;
    readonly TA_HANDBRAKE_TURN_LEFT: 4;
    readonly TA_HANDBRAKE_TURN_RIGHT: 5;
    readonly TA_HANDBRAKE_UNTIL_TIME_ENDS: 6;
    readonly TA_TURN_LEFT: 7;
    readonly TA_TURN_RIGHT: 8;
    readonly TA_ACCELERATE: 9;
    readonly TA_TURN_LEFT_10: 10;
    readonly TA_TURN_RIGHT_11: 11;
    readonly TA_UNUSED_12: 12;
    readonly TA_TURN_LEFT_GO_REVERSE: 13;
    readonly TA_TURN_RIGHT_GO_REVERSE: 14;
    /** (crashes game if not in plane) */
    readonly TA_PLANE_FLY_UP: 15;
    /** (crashes game if not in plane) */
    readonly TA_PLANE_FLY_STRAIGHT: 16;
    /** (crashes game if not in plane) */
    readonly TA_PLANE_SHARP_LEFT: 17;
    /** (crashes game if not in plane) */
    readonly TA_PLANE_SHARP_RIGHT: 18;
    readonly TA_STRONG_BRAKE: 19;
    readonly TA_TURN_LEFT_AND_STOP: 20;
    readonly TA_TURN_RIGHT_AND_STOP: 21;
    readonly TA_GO_IN_REVERSE: 22;
    readonly TA_ACCELERATE_FAST: 23;
    readonly TA_BRAKE_ACTION: 24;
    readonly TA_HANDBRAKE_TURN_LEFT_MORE: 25;
    readonly TA_HANDBRAKE_TURN_RIGHT_MORE: 26;
    readonly TA_HANDBRAKE_BRAKE_STRAIGHT: 27;
    readonly TA_BRAKE_STRONG_REVERSE_ACCELERATION: 28;
    readonly TA_UNUSED_29: 29;
    readonly TA_PERFORMS_BURNOUT: 30;
    readonly TA_REV_ENGINE: 31;
    readonly TA_ACCELERATE_VERY_STRONG: 32;
    readonly TA_SURFACE_IN_SUBMARINE: 33;
}>;
export type TempAction = (typeof TempAction)[keyof typeof TempAction];
