import { Vector3, type Vec3Like } from "../../shared/vector3.js";
export declare class Datafile {
    private constructor();
    /**
     * `DATAFILE_CLEAR_WATCH_LIST` (0x6CC86E78358D5119)
     */
    static clearWatchList(): void;
    /**
     * `DATAARRAY_ADD_BOOL` (0xF8B0F5A43E928C76)
     */
    static dataarrayAddBool(value: boolean): number;
    /**
     * `DATAARRAY_ADD_DICT` (0x6889498B3E19C797)
     */
    static dataarrayAddDict(arrayData: number): [result: number, arrayData: number];
    /**
     * `DATAARRAY_ADD_FLOAT` (0x57A995FD75D37F56)
     */
    static dataarrayAddFloat(value: number): number;
    /**
     * `DATAARRAY_ADD_INT` (0xCABDB751D86FE93B)
     */
    static dataarrayAddInt(value: number): number;
    /**
     * `DATAARRAY_ADD_STRING` (0x2F0661C155AEEEAA)
     */
    static dataarrayAddString(value: string): number;
    /**
     * `DATAARRAY_ADD_VECTOR` (0x407F8D034F70F0C2)
     */
    static dataarrayAddVector(value: Vec3Like): number;
    /**
     * `DATAARRAY_GET_BOOL` (0x50C1B2874E50C114)
     */
    static dataarrayGetBool(arrayIndex: number): [result: boolean, arrayData: number];
    /**
     * `DATAARRAY_GET_COUNT` (0x065DB281590CEA2D)
     */
    static dataarrayGetCount(arrayData: number): [result: number, arrayData: number];
    /**
     * `DATAARRAY_GET_DICT` (0x8B5FADCC4E3A145F)
     */
    static dataarrayGetDict(arrayIndex: number): [result: number, arrayData: number];
    /**
     * `DATAARRAY_GET_FLOAT` (0xC0C527B525D7CFB5)
     */
    static dataarrayGetFloat(arrayIndex: number): [result: number, arrayData: number];
    /**
     * `DATAARRAY_GET_INT` (0x3E5AE19425CD74BE)
     */
    static dataarrayGetInt(arrayIndex: number): [result: number, arrayData: number];
    /**
     * `DATAARRAY_GET_STRING` (0xD3F2FFEB8D836F52)
     */
    static dataarrayGetString(arrayIndex: number): [result: string, arrayData: number];
    /**
     * ```
     * Types:
     * 1 = Boolean
     * 2 = Integer
     * 3 = Float
     * 4 = String
     * 5 = Vector3
     * 6 = Object
     * 7 = Array
     * ```
     *
     * `DATAARRAY_GET_TYPE` (0x3A0014ADB172A3C5)
     */
    static dataarrayGetType(arrayIndex: number): [result: number, arrayData: number];
    /**
     * `DATAARRAY_GET_VECTOR` (0x8D2064E5B64A628A)
     */
    static dataarrayGetVector(arrayIndex: number): [result: Vector3, arrayData: number];
    /**
     * `DATADICT_CREATE_ARRAY` (0x5B11728527CA6E5F)
     */
    static datadictCreateArray(key: string): [result: number, objectData: number];
    /**
     * `DATADICT_CREATE_DICT` (0xA358F56F10732EE1)
     */
    static datadictCreateDict(key: string): [result: number, objectData: number];
    /**
     * `DATADICT_GET_ARRAY` (0x7A983AA9DA2659ED)
     */
    static datadictGetArray(key: string): [result: number, objectData: number];
    /**
     * `DATADICT_GET_BOOL` (0x1186940ED72FFEEC)
     */
    static datadictGetBool(key: string): [result: boolean, objectData: number];
    /**
     * `DATADICT_GET_DICT` (0xB6B9DDC412FCEEE2)
     */
    static datadictGetDict(key: string): [result: number, objectData: number];
    /**
     * `DATADICT_GET_FLOAT` (0x06610343E73B9727)
     */
    static datadictGetFloat(key: string): [result: number, objectData: number];
    /**
     * `DATADICT_GET_INT` (0x78F06F6B1FB5A80C)
     */
    static datadictGetInt(key: string): [result: number, objectData: number];
    /**
     * `DATADICT_GET_STRING` (0x3D2FD9E763B24472)
     */
    static datadictGetString(key: string): [result: string, objectData: number];
    /**
     * ```
     * Types:
     * 1 = Boolean
     * 2 = Integer
     * 3 = Float
     * 4 = String
     * 5 = Vector3
     * 6 = Object
     * 7 = Array
     * ```
     *
     * `DATADICT_GET_TYPE` (0x031C55ED33227371)
     */
    static datadictGetType(key: string): [result: number, objectData: number];
    /**
     * `DATADICT_GET_VECTOR` (0x46CD3CB66E0825CC)
     */
    static datadictGetVector(key: string): [result: Vector3, objectData: number];
    /**
     * `DATADICT_SET_BOOL` (0x35124302A556A325)
     */
    static datadictSetBool(key: string, value: boolean): number;
    /**
     * `DATADICT_SET_FLOAT` (0xC27E1CC2D795105E)
     */
    static datadictSetFloat(key: string, value: number): number;
    /**
     * `DATADICT_SET_INT` (0xE7E035450A7948D5)
     */
    static datadictSetInt(key: string, value: number): number;
    /**
     * `DATADICT_SET_STRING` (0x8FF3847DADD8E30C)
     */
    static datadictSetString(key: string, value: string): number;
    /**
     * `DATADICT_SET_VECTOR` (0x4CD49B76338C7DEE)
     */
    static datadictSetVector(key: string, value: Vec3Like): number;
    /**
     * ```
     * NativeDB Added Parameter 1: int p0
     * ```
     *
     * `DATAFILE_CREATE` (0xD27058A1CA2B13EE)
     */
    static datafileCreate(): void;
    /**
     * ```
     * NativeDB Added Parameter 1: int p0
     * ```
     *
     * `DATAFILE_DELETE` (0x9AB9C1CFC8862DFB)
     */
    static datafileDelete(): void;
    /**
     * `DATAFILE_DELETE_REQUESTED_FILE` (0x8F5EA1C01D65A100)
     */
    static deleteRequestedFile(p0: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 1: int p0
     * ```
     *
     * `DATAFILE_GET_FILE_DICT` (0x906B778CA1DC72B6)
     */
    static get fileDict(): string;
    /**
     * `DATAFILE_FLUSH_MISSION_HEADER` (0xC55854C7D7274882)
     */
    static flushMissionHeader(): void;
    /**
     * `DATAFILE_HAS_LOADED_FILE_DATA` (0x15FF52B809DB2353)
     */
    static hasLoadedFileData(p0: number): boolean;
    /**
     * `DATAFILE_HAS_VALID_FILE_DATA` (0xF8CC1EBE0B62E29F)
     */
    static hasValidFileData(p0: number): boolean;
    /**
     * ```
     * Example:
     * if (!DATAFILE::_BEDB96A7584AA8CF())
     * {
     *     if (!g_109E3)
     * 	{
     *         if (((sub_d4f() == 2) == 0) && (!NETWORK::NETWORK_IS_GAME_IN_PROGRESS()))
     * {
     *             if (NETWORK::NETWORK_IS_CLOUD_AVAILABLE())
     * 	{
     *                 g_17A8B = 0;
     *             }
     *             if (!g_D52C)
     * 	{
     *                 sub_730();
     *             }
     *         }
     *     }
     * }
     * ```
     *
     * `DATAFILE_IS_SAVE_PENDING` (0xBEDB96A7584AA8CF)
     */
    static get isSavePending(): boolean;
    /**
     * `DATAFILE_IS_VALID_REQUEST_ID` (0xFCCAE5B92A830878)
     */
    static isValidRequestId(index: number): boolean;
    /**
     * ```
     * Loads a User-Generated Content (UGC) file. These files can be found in "[GTA5]\data\ugc" and "[GTA5]\common\patch\ugc". They seem to follow a naming convention, most likely of "[name]_[part].ugc". See example below for usage.
     * Returns whether or not the file was successfully loaded.
     * Example:
     * DATAFILE::_LOAD_UGC_FILE("RockstarPlaylists") // loads "rockstarplaylists_00.ugc"
     * ```
     *
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `DATAFILE_LOAD_OFFLINE_UGC` (0xC5238C011AF405E4)
     */
    static loadOfflineUgc(filename: string): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `DATAFILE_SELECT_ACTIVE_FILE` (0x22DA66936E0FFF37)
     */
    static selectActiveFile(p0: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `DATAFILE_SELECT_CREATOR_STATS` (0x01095C95CD46B624)
     */
    static selectCreatorStats(p0: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `DATAFILE_SELECT_UGC_DATA` (0xA69AC4ADE82B57A4)
     */
    static selectUgcData(p0: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `DATAFILE_SELECT_UGC_PLAYER_DATA` (0x52818819057F2B40)
     */
    static selectUgcPlayerData(p0: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `DATAFILE_SELECT_UGC_STATS` (0x9CB0BFA7A9342C3D)
     */
    static selectUgcStats(p0: number, p1: boolean): boolean;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `DATAFILE_START_SAVE_TO_CLOUD` (0x83BCCE3224735F05)
     */
    static startSaveToCloud(filename: string): boolean;
    /**
     * ```
     * NativeDB Added Parameter 1: int p0
     * ```
     *
     * `DATAFILE_STORE_MISSION_HEADER` (0x2ED61456317B8178)
     */
    static storeMissionHeader(): void;
    /**
     * ```
     * NativeDB Added Parameter 8: Any p7
     * ```
     *
     * `UGC_CREATE_CONTENT` (0xC84527E235FCA219)
     */
    static ugcCreateContent(data: string, dataCount: number, contentName: string, description: string, tagsCsv: string, contentTypeName: string, publish: boolean): boolean;
    /**
     * ```
     * NativeDB Added Parameter 6: Any p5
     * ```
     *
     * `UGC_CREATE_MISSION` (0xA5EFC3E847D60507)
     */
    static ugcCreateMission(contentName: string, description: string, tagsCsv: string, contentTypeName: string, publish: boolean): boolean;
    /**
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `UGC_SET_PLAYER_DATA` (0x692D808C34A82143)
     */
    static ugcSetPlayerData(contentId: string, rating: number, contentTypeName: string): boolean;
    /**
     * ```
     * NativeDB Added Parameter 8: Any p7
     * ```
     *
     * `UGC_UPDATE_CONTENT` (0x648E7A5434AF7969)
     */
    static ugcUpdateContent(contentId: string, dataCount: number, contentName: string, description: string, tagsCsv: string, contentTypeName: string): [result: boolean, data: number];
    /**
     * ```
     * NativeDB Added Parameter 6: Any p5
     * ```
     *
     * `UGC_UPDATE_MISSION` (0x4645DE9980999E93)
     */
    static ugcUpdateMission(contentId: string, contentName: string, description: string, tagsCsv: string, contentTypeName: string): boolean;
    /**
     * `DATAFILE_UPDATE_SAVE_TO_CLOUD` (0x4DFDD9EB705F8140)
     */
    static updateSaveToCloud(): [result: boolean, p0: boolean];
    /**
     * ```
     * Adds the given request ID to the watch list.
     * ```
     *
     * `DATAFILE_WATCH_REQUEST_ID` (0xAD6875BBC0FC899C)
     */
    static watchRequestId(id: number): void;
}
