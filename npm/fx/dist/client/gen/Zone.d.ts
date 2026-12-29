import type { ZoneScumminess } from "../../shared/enums/ZoneScumminess.js";
import type { Vec3Like } from "../../shared/vector3.js";
export declare class Zone {
    private constructor();
    /**
     * ```
     * Only used once in the decompiled scripts. Seems to be related to scripted vehicle generators.
     * Modified example from "am_imp_exp.c4", line 6418:
     * /* popSchedules[0] = ZONE::GET_ZONE_POPSCHEDULE(ZONE::GET_ZONE_AT_COORDS(891.3, 807.9, 188.1));
     * etc.
     * *\/
     * STREAMING::SET_MODEL_AS_NO_LONGER_NEEDED(vehicleHash);
     * ZONE::CLEAR_POPSCHEDULE_OVERRIDE_VEHICLE_MODEL(popSchedules[index]);
     * ```
     *
     * `CLEAR_POPSCHEDULE_OVERRIDE_VEHICLE_MODEL` (0x5C0DE367AA0D911C)
     */
    static clearPopscheduleOverrideVehicleModel(scheduleId: number): void;
    /**
     * ```
     * Returns a hash representing which part of the map the given coords are located.
     * Possible return values:
     * (Hash of) city -> -289320599
     * (Hash of) countryside -> 2072609373
     * C# Example :
     * Ped player = Game.Player.Character;
     * Hash h = Function.Call<Hash>(Hash.GET_HASH_OF_MAP_AREA_AT_COORDS, player.Position.X, player.Position.Y, player.Position.Z);
     * ```
     *
     * `GET_HASH_OF_MAP_AREA_AT_COORDS` (0x7EE64D51E8498728)
     */
    static getHashOfMapAreaAtCoords(coords: Vec3Like): number;
    /**
     * ```
     * AIRP = Los Santos International Airport
     * ALAMO = Alamo Sea
     * ALTA = Alta
     * ARMYB = Fort Zancudo
     * BANHAMC = Banham Canyon Dr
     * BANNING = Banning
     * BEACH = Vespucci Beach
     * BHAMCA = Banham Canyon
     * BRADP = Braddock Pass
     * BRADT = Braddock Tunnel
     * BURTON = Burton
     * CALAFB = Calafia Bridge
     * CANNY = Raton Canyon
     * CCREAK = Cassidy Creek
     * CHAMH = Chamberlain Hills
     * CHIL = Vinewood Hills
     * CHU = Chumash
     * CMSW = Chiliad Mountain State Wilderness
     * CYPRE = Cypress Flats
     * DAVIS = Davis
     * DELBE = Del Perro Beach
     * DELPE = Del Perro
     * DELSOL = La Puerta
     * DESRT = Grand Senora Desert
     * DOWNT = Downtown
     * DTVINE = Downtown Vinewood
     * EAST_V = East Vinewood
     * EBURO = El Burro Heights
     * ELGORL = El Gordo Lighthouse
     * ELYSIAN = Elysian Island
     * GALFISH = Galilee
     * GOLF = GWC and Golfing Society
     * GRAPES = Grapeseed
     * GREATC = Great Chaparral
     * HARMO = Harmony
     * HAWICK = Hawick
     * HORS = Vinewood Racetrack
     * HUMLAB = Humane Labs and Research
     * JAIL = Bolingbroke Penitentiary
     * [...]
     *
     * `GET_NAME_OF_ZONE` (0xCD90657D4C30E1CA)
     */
    static getNameOfZone(coords: Vec3Like): string;
    /**
     * `GET_ZONE_AT_COORDS` (0x27040C25DE6CB2F4)
     */
    static getZoneAtCoords(coords: Vec3Like): number;
    /**
     * ```
     * 'zoneName' corresponds to an entry in 'popzone.ipl'.
     * AIRP = Los Santos International Airport
     * ALAMO = Alamo Sea
     * ALTA = Alta
     * ARMYB = Fort Zancudo
     * BANHAMC = Banham Canyon Dr
     * BANNING = Banning
     * BEACH = Vespucci Beach
     * BHAMCA = Banham Canyon
     * BRADP = Braddock Pass
     * BRADT = Braddock Tunnel
     * BURTON = Burton
     * CALAFB = Calafia Bridge
     * CANNY = Raton Canyon
     * CCREAK = Cassidy Creek
     * CHAMH = Chamberlain Hills
     * CHIL = Vinewood Hills
     * CHU = Chumash
     * CMSW = Chiliad Mountain State Wilderness
     * CYPRE = Cypress Flats
     * DAVIS = Davis
     * DELBE = Del Perro Beach
     * DELPE = Del Perro
     * DELSOL = La Puerta
     * DESRT = Grand Senora Desert
     * DOWNT = Downtown
     * DTVINE = Downtown Vinewood
     * EAST_V = East Vinewood
     * EBURO = El Burro Heights
     * ELGORL = El Gordo Lighthouse
     * ELYSIAN = Elysian Island
     * GALFISH = Galilee
     * GOLF = GWC and Golfing Society
     * GRAPES = Grapeseed
     * GREATC = Great Chaparral
     * HARMO = Harmony
     * HAWICK = Hawick
     * HORS = Vinewood Racetrack
     * HUMLAB = Humane Labs and Research
     * [...]
     *
     * `GET_ZONE_FROM_NAME_ID` (0x98CD1D2934B76CC1)
     */
    static getZoneFromNameId(zoneName: string): number;
    /**
     * `GET_ZONE_POPSCHEDULE` (0x4334BC40AA0CB4BB)
     */
    static getZonePopschedule(zoneId: number): number;
    /**
     * Gets the zone scumminess level, used to calculate the cellphone signal strength.
     *
     * ```cpp
     * enum eZoneScumminess
     * {
     *     SCUMMINESS_POSH = 0,
     *     SCUMMINESS_NICE = 1,
     *     SCUMMINESS_ABOVE_AVERAGE = 2,
     *     SCUMMINESS_BELOW_AVERAGE = 3,
     *     SCUMMINESS_CRAP = 4,
     *     SCUMMINESS_SCUM = 5
     * }
     * ```
     * @param zoneId The zone id
     *
     * `GET_ZONE_SCUMMINESS` (0x5F7B268D15BA0739)
     */
    static getZoneScumminess(zoneId: number): ZoneScumminess | (number & {});
    /**
     * ```
     * Only used once in the decompiled scripts. Seems to be related to scripted vehicle generators.
     * Modified example from "am_imp_exp.c4", line 6406:
     * /* popSchedules[0] = ZONE::GET_ZONE_POPSCHEDULE(ZONE::GET_ZONE_AT_COORDS(891.3, 807.9, 188.1));
     * etc.
     * *\/
     * ZONE::OVERRIDE_POPSCHEDULE_VEHICLE_MODEL(popSchedules[index], vehicleHash);
     * STREAMING::REQUEST_MODEL(vehicleHash);
     * ```
     *
     * `OVERRIDE_POPSCHEDULE_VEHICLE_MODEL` (0x5F7D596BAC2E7777)
     */
    static overridePopscheduleVehicleModel(scheduleId: number, vehicleHash: number | string): void;
    /**
     * `SET_ZONE_ENABLED` (0xBA5ECEEA120E5611)
     */
    static setZoneEnabled(zoneId: number, toggle: boolean): void;
}
