/** Multipliers of the ambient population, 0 to 1 (the game's own is 1). A missing key stays at 1. */
export interface PopulationDensity {
    /** Peds walking around. */
    peds?: number;
    /** Peds of scenarios (sitting, smoking, working), inside and outside. */
    scenarioPeds?: number;
    /** Traffic. */
    vehicles?: number;
    /** Vehicles created along the roads. */
    randomVehicles?: number;
    parkedVehicles?: number;
}
export declare class Population {
    private constructor();
    /** Applied every frame while set (the game resets it each frame). Assign undefined to stop. Reads give a copy. */
    static get density(): PopulationDensity | undefined;
    static set density(d: PopulationDensity | undefined);
    /** Cops among the ambient peds and on their scenarios. */
    static get randomCops(): boolean;
    static set randomCops(on: boolean);
    static get randomBoats(): boolean;
    static set randomBoats(on: boolean);
    static get randomTrains(): boolean;
    static set randomTrains(on: boolean);
    static get garbageTrucks(): boolean;
    static set garbageTrucks(on: boolean);
    /** Emergency services sent after crimes: police cars, helicopters, ambulances, fire trucks, army. */
    static get dispatch(): boolean;
    static set dispatch(on: boolean);
    /** Gives the population back to the game: density, cops, boats, trains, garbage trucks and dispatch. */
    static reset(): void;
}
