export declare const ViolationType: Readonly<{
    /** Checks if the player is driving on pedestrians walk ways */
    readonly VT_PAVED_PEDESTRIAN_AREAS: 0;
    /** Checks if the player is running through red lights This takes some time to return true. */
    readonly VT_RUNNING_REDS: 1;
    /** checks if the player is driving on the wrong side of the road */
    readonly VT_AGAINST_TRAFFIC: 2;
}>;
export type ViolationType = (typeof ViolationType)[keyof typeof ViolationType];
