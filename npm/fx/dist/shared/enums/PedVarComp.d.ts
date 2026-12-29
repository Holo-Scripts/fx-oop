export declare const PedVarComp: Readonly<{
    readonly PV_COMP_INVALID: -1;
    /** "HEAD" */
    readonly PV_COMP_HEAD: 0;
    /** "BEARD" */
    readonly PV_COMP_BERD: 1;
    /** "HAIR" */
    readonly PV_COMP_HAIR: 2;
    /** "UPPER" */
    readonly PV_COMP_UPPR: 3;
    /** "LOWER" */
    readonly PV_COMP_LOWR: 4;
    /** "HAND" */
    readonly PV_COMP_HAND: 5;
    /** "FEET" */
    readonly PV_COMP_FEET: 6;
    /** "TEETH" */
    readonly PV_COMP_TEEF: 7;
    /** "ACCESSORIES" */
    readonly PV_COMP_ACCS: 8;
    /** "TASK" */
    readonly PV_COMP_TASK: 9;
    /** "DECL" */
    readonly PV_COMP_DECL: 10;
    /** "JBIB" */
    readonly PV_COMP_JBIB: 11;
    readonly PV_COMP_MAX: 12;
}>;
export type PedVarComp = (typeof PedVarComp)[keyof typeof PedVarComp];
