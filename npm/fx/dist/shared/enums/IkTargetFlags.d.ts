export declare const IkTargetFlags: Readonly<{
    readonly ITF_DEFAULT: 0;
    /** arm target relative to the handbone */
    readonly ITF_ARM_TARGET_WRT_HANDBON: 1;
    /** arm target relative to the pointhelper */
    readonly ITF_ARM_TARGET_WRT_POINTHELPER: 2;
    /** arm target relative to the ikhelper */
    readonly ITF_ARM_TARGET_WRT_IKHELPE: 4;
    /** use animation tags directly */
    readonly ITF_IK_TAG_MODE_NORMAL: 8;
    /** use animation tags in ALLOW mode */
    readonly ITF_IK_TAG_MODE_ALLOW: 16;
    /** use animation tags in BLOCK mode */
    readonly ITF_IK_TAG_MODE_BLOCK: 32;
    /** solve for orientation in addition to position */
    readonly ITF_ARM_USE_ORIENTATION: 64;
}>;
export type IkTargetFlags = (typeof IkTargetFlags)[keyof typeof IkTargetFlags];
