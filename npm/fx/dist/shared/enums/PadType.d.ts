export declare const PadType: Readonly<{
    readonly PLAYER_CONTROL: 0;
    readonly CAMERA_CONTROL: 1;
    readonly FRONTEND_CONTRO: 2;
}>;
export type PadType = (typeof PadType)[keyof typeof PadType];
