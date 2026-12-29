/** `%f` of a 32-bit float, the format of a vector component in CfxLua. */
export function floatText(n) {
    return Math.fround(n).toFixed(6);
}
