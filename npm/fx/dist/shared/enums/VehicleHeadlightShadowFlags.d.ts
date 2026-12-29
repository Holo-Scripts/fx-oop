export declare const VehicleHeadlightShadowFlags: Readonly<{
    /** Default (Lights can be toggled between off, normal and high beams) */
    readonly NO_HEADLIGHT_SHADOWS: 0;
    /** Lights Disabled (Lights are fully disabled, cannot be toggled) */
    readonly HEADLIGHTS_CAST_DYNAMIC_SHADOWS: 1;
    /** Always On (Lights can be toggled between normal and high beams) */
    readonly HEADLIGHTS_CAST_STATIC_SHADOWS: 2;
    readonly HEADLIGHTS_CAST_FULL_SHADOWS: 3;
}>;
export type VehicleHeadlightShadowFlags = (typeof VehicleHeadlightShadowFlags)[keyof typeof VehicleHeadlightShadowFlags];
