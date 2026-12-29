export declare const PlaneDamageSection: Readonly<{
    readonly WING_L: 0;
    readonly WING_R: 1;
    readonly TAIL: 2;
    readonly ENGINE_L: 3;
    readonly ENGINE_R: 4;
    readonly ELEVATOR_L: 5;
    readonly ELEVATOR_R: 6;
    readonly AILERON_L: 7;
    readonly AILERON_R: 8;
    readonly RUDDER: 9;
    readonly RUDDER_2: 10;
    readonly AIRBRAKE_L: 11;
    readonly AIRBRAKE_R: 12;
}>;
export type PlaneDamageSection = (typeof PlaneDamageSection)[keyof typeof PlaneDamageSection];
