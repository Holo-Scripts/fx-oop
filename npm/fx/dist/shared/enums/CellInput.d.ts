export declare const CellInput: Readonly<{
    readonly CELL_INPUT_NONE: 0;
    readonly CELL_INPUT_UP: 1;
    readonly CELL_INPUT_DOWN: 2;
    readonly CELL_INPUT_LEFT: 3;
    readonly CELL_INPUT_RIGHT: 4;
    readonly CELL_INPUT_SELECT: 5;
}>;
export type CellInput = (typeof CellInput)[keyof typeof CellInput];
