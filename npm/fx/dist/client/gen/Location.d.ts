import type { Vec3Like } from "../../shared/vector3.js";
export interface LocationInfo {
    /** Zone code ("DOWNT", "SANDY", "AIRP"). */
    zone: string;
    /** Zone name in the game's language ("Downtown"), the code when the game has no name for it. */
    zoneName: string;
    /** Name of the nearest street, "" when none. */
    street: string;
    /** The street crossing it at an intersection. */
    crossing?: string;
    area: "city" | "countryside";
}
export declare class Location {
    private constructor();
    /** Zone and street names of a position. */
    static at(position: Vec3Like): LocationInfo;
}
