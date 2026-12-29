export interface RgbaObject {
    r: number;
    g: number;
    b: number;
    a?: number;
}
/** `[r, g, b, a?]` or `{ r, g, b, a? }`. */
export type Color = readonly number[] | RgbaObject;
/** One channel (0 r, 1 g, 2 b, 3 a) of a colour, `fallback` when the colour or the channel is missing. Allocation free: runs per frame. */
export declare function channel(color: Color | undefined, index: 0 | 1 | 2 | 3, fallback: number): number;
