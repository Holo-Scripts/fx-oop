export declare const AnchorPoints: Readonly<{
    /** "p_head" */
    readonly ANCHOR_HEAD: 0;
    /** "p_eyes" */
    readonly ANCHOR_EYES: 1;
    /** "p_ears" */
    readonly ANCHOR_EARS: 2;
    /** "p_mouth" */
    readonly ANCHOR_MOUTH: 3;
    /** "p_lhand" */
    readonly ANCHOR_LEFT_HAND: 4;
    /** "p_rhand" */
    readonly ANCHOR_RIGHT_HAND: 5;
    /** "p_lwrist" */
    readonly ANCHOR_LEFT_WRIST: 6;
    /** "p_rwrist" */
    readonly ANCHOR_RIGHT_WRIST: 7;
    /** "p_lhip" */
    readonly ANCHOR_HIP: 8;
    /** "p_lfoot" */
    readonly ANCHOR_LEFT_FOOT: 9;
    /** "p_rfoot" */
    readonly ANCHOR_RIGHT_FOOT: 10;
    /** "ph_lhand" */
    readonly ANCHOR_PH_L_HAND: 11;
    /** "ph_rhand" */
    readonly ANCHOR_PH_R_HAND: 12;
    readonly NUM_ANCHORS: 13;
}>;
export type AnchorPoints = (typeof AnchorPoints)[keyof typeof AnchorPoints];
