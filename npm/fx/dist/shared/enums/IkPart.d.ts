export declare const IkPart: Readonly<{
    readonly IK_PART_INVALID: 0;
    /** head */
    readonly IK_PART_HEAD: 1;
    /** spine */
    readonly IK_PART_SPINE: 2;
    /** Left Arm */
    readonly IK_PART_ARM_LEFT: 3;
    /** Right Arm */
    readonly IK_PART_ARM_RIGHT: 4;
    /** Left Leg */
    readonly IK_PART_LEG_LEFT: 5;
    /** Right Leg */
    readonly IK_PART_LEG_RIGHT: 6;
}>;
export type IkPart = (typeof IkPart)[keyof typeof IkPart];
