const KEYS = ["r", "g", "b", "a"];
/** One channel (0 r, 1 g, 2 b, 3 a) of a colour, `fallback` when the colour or the channel is missing. Allocation free: runs per frame. */
export function channel(color, index, fallback) {
    if (color === undefined)
        return fallback;
    return ("r" in color ? color[KEYS[index]] : color[index]) ?? fallback;
}
