export declare class Clock {
    private constructor();
    /**
     * `ADD_TO_CLOCK_TIME` (0xD716F30D8C8980E2)
     */
    static addToClockTime(hours: number, minutes: number, seconds: number): void;
    /**
     * `ADVANCE_CLOCK_TIME_TO` (0xC8CA9670B9D83B3B)
     */
    static advanceClockTimeTo(hour: number, minute: number, second: number): void;
    /**
     * `GET_CLOCK_DAY_OF_MONTH` (0x3D10BC92A4DB1D35)
     */
    static get clockDayOfMonth(): number;
    /**
     * ```
     * Gets the current day of the week.
     * 0: Sunday
     * 1: Monday
     * 2: Tuesday
     * 3: Wednesday
     * 4: Thursday
     * 5: Friday
     * 6: Saturday
     * ```
     *
     * `GET_CLOCK_DAY_OF_WEEK` (0xD972E4BD7AEB235F)
     */
    static get clockDayOfWeek(): number;
    /**
     * ```
     * Gets the current ingame hour, expressed without zeros. (09:34 will be represented as 9)
     * ```
     *
     * `GET_CLOCK_HOURS` (0x25223CA6B4D20B7F)
     */
    static get clockHours(): number;
    /**
     * ```
     * Gets the current ingame clock minute.
     * ```
     *
     * `GET_CLOCK_MINUTES` (0x13D2B8ADD79640F2)
     */
    static get clockMinutes(): number;
    /**
     * `GET_CLOCK_MONTH` (0xBBC72712E80257A1)
     */
    static get clockMonth(): number;
    /**
     * ```
     * Gets the current ingame clock second. Note that ingame clock seconds change really fast since a day in GTA is only 48 minutes in real life.
     * ```
     *
     * `GET_CLOCK_SECONDS` (0x494E97C2EF27C470)
     */
    static get clockSeconds(): number;
    /**
     * `GET_CLOCK_YEAR` (0x961777E64BDAF717)
     */
    static get clockYear(): number;
    /**
     * ```
     * Gets local system time as year, month, day, hour, minute and second.
     * Example usage:
     * int year;
     * int month;
     * int day;
     * int hour;
     * int minute;
     * int second;
     * or use std::tm struct
     * TIME::GET_LOCAL_TIME(&year, &month, &day, &hour, &minute, &second);
     * ```
     *
     * `GET_LOCAL_TIME` (0x50C7A99057A69748)
     */
    static getLocalTime(): [year: number, month: number, day: number, hour: number, minute: number, second: number];
    /**
     * ```
     * Gets system time as year, month, day, hour, minute and second.
     * Example usage:
     * 	int year;
     * 	int month;
     * 	int day;
     * 	int hour;
     * 	int minute;
     * 	int second;
     * 	TIME::GET_POSIX_TIME(&year, &month, &day, &hour, &minute, &second);
     * ```
     *
     * `GET_POSIX_TIME` (0xDA488F299A5B164E)
     */
    static getPosixTime(): [year: number, month: number, day: number, hour: number, minute: number, second: number];
    /**
     * ```
     * Gets current UTC time
     * ```
     *
     * `GET_UTC_TIME` (0x8117E09A19EEF4D3)
     */
    static getUtcTime(): [year: number, month: number, day: number, hour: number, minute: number, second: number];
    /**
     * Returns how many real ms are equal to one game minute.
     * A getter for [`SetMillisecondsPerGameMinute`](#\_0x36CA2554).
     *
     * `GET_MILLISECONDS_PER_GAME_MINUTE` (0x2F8B4D1C595B11DB)
     */
    static get millisecondsPerGameMinute(): number;
    /**
     * `PAUSE_CLOCK` (0x4055E40BD2DBEC1D)
     */
    static pauseClock(toggle: boolean): void;
    /**
     * `SET_CLOCK_DATE` (0xB096419DF0D06CE7)
     */
    static setClockDate(day: number, month: number, year: number): void;
    /**
     * ```
     * SET_CLOCK_TIME(12, 34, 56);
     * ```
     *
     * `SET_CLOCK_TIME` (0x47C3B5848C3E45D8)
     */
    static setClockTime(hour: number, minute: number, second: number): void;
}
