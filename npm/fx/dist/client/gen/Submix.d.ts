import { Player } from "./Player.js";
export interface SubmixOptions {
    /** Radio effect: its parameters by name (`freq_low`, `freq_hi`, `fudge`, `rm_mod_freq`, `rm_mix`, `o_freq_lo`, `o_freq_hi`...). */
    radio?: Readonly<Record<string, number>>;
    /** Output volumes of the 6 channels (default 1, 1, 0, 0, 1, 1). */
    volumes?: readonly number[];
}
/** An audio submix created by this resource: one object per name. */
declare class SubmixRef {
    #private;
    readonly id: number;
    readonly name: string;
    private constructor();
    toString(): string;
    /** Sets a float effect parameter by name (freq_hi, rm_mix...), also when the value is a whole number. */
    setParam(name: string, value: number, slot?: number): void;
    /** Sets an int effect parameter by name (`default`, `enabled`...). */
    setParamInt(name: string, value: number, slot?: number): void;
    /** Sends the voice of these players (a Player or a server id) through this submix. */
    assign(...players: (Player | number)[]): void;
}
export { SubmixRef };
export declare class Submix {
    private constructor();
    /** Creates the submix of that name once (later calls return it and apply the options again). */
    static create(name: string, options?: SubmixOptions): SubmixRef;
    /** Gives these players (a Player or a server id) back their normal voice. */
    static reset(...players: (Player | number)[]): void;
}
