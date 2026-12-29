export type WeatherType = "EXTRASUNNY" | "CLEAR" | "NEUTRAL" | "SMOG" | "FOGGY" | "OVERCAST" | "CLOUDS" | "CLEARING" | "RAIN" | "THUNDER" | "SNOW" | "BLIZZARD" | "SNOWLIGHT" | "XMAS" | "HALLOWEEN"
/** Game build 3095 and later. */
 | "RAIN_HALLOWEEN"
/** Game build 3095 and later. */
 | "SNOW_HALLOWEEN";
export type CloudHat = "altostratus" | "Cirrus" | "cirrocumulus" | "Clear 01" | "Cloudy 01" | "Contrails" | "Horizon" | "horizonband1" | "horizonband2" | "horizonband3" | "horsey" | "Nimbus" | "Puffs" | "RAIN" | "shower" | "Snowy 01" | "Stormy 01" | "stratoscumulus" | "Stripey" | "Wispy";
/** What `Weather.reset` gives back to the game. */
export type WeatherPart = "weather" | "rain" | "snow" | "wind" | "clouds";
export interface WeatherTransition {
    /** The hash when it is not a known weather type. */
    from: WeatherType | number;
    to: WeatherType | number;
    /** 0 = all `from`, 1 = all `to`. */
    progress: number;
}
export declare class Weather {
    private constructor();
    /**
     * The weather shown, the dominant one during a transition (the hash when it is not a known weather type). Assign one to change at
     * once and keep it: the game stops cycling weathers until `reset()`.
     */
    static get current(): WeatherType | number;
    static set current(weather: WeatherType);
    /** (read-only) The two weathers being mixed and how far the mix is. */
    static get transition(): WeatherTransition;
    /**
     * Moves to a weather over `seconds` (default 15) and keeps it, like assigning `current` but gradual. Rejects when another change
     * of the weather replaces it before the end.
     * ```ts
     * await Weather.transitionAsync("THUNDER", 30);
     * ```
     */
    static transitionAsync(weather: WeatherType, seconds?: number): Promise<WeatherType>;
    /** Shows a mix of two weathers and keeps it. The weather stops being owned by the network (SET_WEATHER_OWNED_BY_NETWORK) until `reset("weather")`. */
    static mix(from: WeatherType, to: WeatherType, progress: number): void;
    /** Rain level, 0 to 1 (above 0.5 only puddles grow faster). Assigned, it stays until `reset("rain")`. */
    static get rain(): number;
    static set rain(v: number);
    /** Snow level, 0 to 1. Assigned, it stays until `reset("snow")`. */
    static get snow(): number;
    static set snow(v: number);
    /** Snow on the ground, with tracks behind vehicles and peds, whatever the weather. */
    static get snowOnGround(): boolean;
    static set snowOnGround(on: boolean);
    /** Meters per second, 0 to 12. Assigned, it stays until `reset("wind")`. */
    static get windSpeed(): number;
    static set windSpeed(v: number);
    /** Heading the wind blows from, in degrees (0 = north, 90 = west, like entity headings). Assigned, it stays until `reset("wind")`. */
    static get windDirection(): number;
    static set windDirection(deg: number);
    /** Shows a cloud hat in place of the weather's own clouds. `seconds` is the transition, default 0. */
    static setClouds(name: CloudHat, seconds?: number): void;
    /** Opacity of the clouds, 0 to 1. */
    static get cloudsOpacity(): number;
    static set cloudsOpacity(v: number);
    /** Gives the weather back to the game: the natural cycle of weathers, and the rain, snow, wind and clouds of the weather. Without a part, all of them. */
    static reset(part?: WeatherPart): void;
}
