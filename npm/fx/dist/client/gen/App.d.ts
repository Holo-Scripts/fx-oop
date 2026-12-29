export declare class App {
    private constructor();
    /**
     * `APP_CLEAR_BLOCK` (0x5FE1DF3342DB7DBA)
     */
    static clearBlock(): void;
    /**
     * `APP_CLOSE_APP` (0xE41C65E07A5F05FC)
     */
    static closeApp(): void;
    /**
     * `APP_CLOSE_BLOCK` (0xE8E3FCF72EAC0EF8)
     */
    static closeBlock(): void;
    /**
     * `APP_DATA_VALID` (0x846AA8E7D55EE5B6)
     */
    static dataValid(): boolean;
    /**
     * `APP_DELETE_APP_DATA` (0x44151AEA95C8A003)
     */
    static deleteAppData(appName: string): boolean;
    /**
     * `APP_GET_DELETED_FILE_STATUS` (0xC9853A2BE3DED1A6)
     */
    static get deletedFileStatus(): number;
    /**
     * `APP_GET_FLOAT` (0x1514FB24C02C2322)
     */
    static getFloat(property: string): number;
    /**
     * `APP_GET_INT` (0xD3A58A12C77D9D4B)
     */
    static getInt(property: string): number;
    /**
     * `APP_GET_STRING` (0x749B023950D2311C)
     */
    static getString(property: string): string;
    /**
     * `APP_HAS_LINKED_SOCIAL_CLUB_ACCOUNT` (0x71EEE69745088DA0)
     */
    static get hasLinkedSocialClubAccount(): boolean;
    /**
     * `APP_HAS_SYNCED_DATA` (0xCA52279A7271517F)
     */
    static hasSyncedData(appName: string): boolean;
    /**
     * `APP_SAVE_DATA` (0x95C5D356CDA6E85F)
     */
    static saveData(): void;
    /**
     * ```
     * Called in the gamescripts like:
     * APP::APP_SET_APP("car");
     * APP::APP_SET_APP("dog");
     * ```
     *
     * `APP_SET_APP` (0xCFD0406ADAF90D2B)
     */
    static setApp(appName: string): void;
    /**
     * `APP_SET_BLOCK` (0x262AB456A3D21F93)
     */
    static setBlock(blockName: string): void;
    /**
     * `APP_SET_FLOAT` (0x25D7687C68E0DAA4)
     */
    static setFloat(property: string, value: number): void;
    /**
     * `APP_SET_INT` (0x607E8E3D3E4F9611)
     */
    static setInt(property: string, value: number): void;
    /**
     * `APP_SET_STRING` (0x3FF2FCEC4B7721B4)
     */
    static setString(property: string, value: string): void;
}
