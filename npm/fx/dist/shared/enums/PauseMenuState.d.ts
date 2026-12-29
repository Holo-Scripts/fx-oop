export declare const PauseMenuState: Readonly<{
    readonly PM_INACTIVE: 0;
    readonly PM_STARTING_UP: 5;
    readonly PM_RESTARTING: 10;
    readonly PM_READY: 15;
    readonly PM_IN_STORE: 20;
    readonly PM_IN_SC_MENU: 25;
    readonly PM_SHUTTING_DOWN: 30;
    readonly PM_IN_VIDEOEDITOR: 35;
}>;
export type PauseMenuState = (typeof PauseMenuState)[keyof typeof PauseMenuState];
