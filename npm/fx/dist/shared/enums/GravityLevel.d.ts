export declare const GravityLevel: Readonly<{
    /** earth gravity 9.8m/s2 */
    readonly GRAV_EARTH: 0;
    /** moon gravity 2.4m/s2 */
    readonly GRAV_MOON: 1;
    /** very low gravity */
    readonly GRAV_LOW: 2;
    /** zero gravity */
    readonly GRAV_ZERO: 3;
}>;
export type GravityLevel = (typeof GravityLevel)[keyof typeof GravityLevel];
