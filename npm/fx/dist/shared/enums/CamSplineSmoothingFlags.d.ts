export declare const CamSplineSmoothingFlags: Readonly<{
    /** No smoothing just moves at a constant rate */
    readonly CAM_SPLINE_NO_SMOOTH: 0;
    /** Decelerates when approaching a node */
    readonly CAM_SPLINE_SLOW_IN_SMOOTH: 1;
    /** Accelerates slowly when leaving a node */
    readonly CAM_SPLINE_SLOW_OUT_SMOOTH: 2;
    /** Decelerates when approaching a node and accelerates slowly when leaving a node */
    readonly CAM_SPLINE_SLOW_IN_OUT_SMOOTH: 3;
    readonly CAM_SPLINE_VERY_SLOW_IN: 4;
    readonly CAM_SPLINE_VERY_SLOW_OUT: 5;
    readonly CAM_SPLINE_VERY_SLOW_IN_SLOW_OUT: 6;
    readonly CAM_SPLINE_SLOW_IN_VERY_SLOW_OUT: 7;
    readonly CAM_SPLINE_VERY_SLOW_IN_VERY_SLOW_OUT: 8;
    readonly CAM_SPLINE_EASE_IN: 9;
    readonly CAM_SPLINE_EASE_OUT: 10;
    readonly CAM_SPLINE_QUADRATIC_EASE_IN: 11;
    readonly CAM_SPLINE_QUADRATIC_EASE_OUT: 12;
    readonly CAM_SPLINE_QUADRATIC_EASE_IN_OUT: 13;
    readonly CAM_SPLINE_CUBIC_EASE_IN: 14;
    readonly CAM_SPLINE_CUBIC_EASE_OUT: 15;
    readonly CAM_SPLINE_CUBIC_EASE_IN_OUT: 16;
    readonly CAM_SPLINE_QUARTIC_EASE_IN: 17;
    readonly CAM_SPLINE_QUARTIC_EASE_OUT: 18;
    readonly CAM_SPLINE_QUARTIC_EASE_IN_OUT: 19;
    readonly CAM_SPLINE_QUINTIC_EASE_IN: 20;
    readonly CAM_SPLINE_QUINTIC_EASE_OUT: 21;
    readonly CAM_SPLINE_QUINTIC_EASE_IN_OUT: 22;
    readonly CAM_SPLINE_CIRCULAR_EASE_IN: 23;
    readonly CAM_SPLINE_CIRCULAR_EASE_OUT: 24;
    readonly CAM_SPLINE_CIRCULAR_EASE_IN_OUT: 25;
}>;
export type CamSplineSmoothingFlags = (typeof CamSplineSmoothingFlags)[keyof typeof CamSplineSmoothingFlags];
