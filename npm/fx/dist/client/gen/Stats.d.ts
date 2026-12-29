import type { Vec3Like } from "../../shared/vector3.js";
import { Player } from "./Player.js";
export declare class Stats {
    private constructor();
    /**
     * `STAT_GET_CANCEL_SAVE_MIGRATION_STATUS` (0x567384DFA67029E6)
     */
    static get cancelSaveMigrationStatus(): number;
    /**
     * ```
     * Example:
     * for (v_2 = 0; v_2 <= 4; v_2 += 1) {
     *     STATS::STAT_CLEAR_SLOT_FOR_RELOAD(v_2);
     * }
     * ```
     *
     * `STAT_CLEAR_SLOT_FOR_RELOAD` (0xEB0A72181D4AA4AD)
     */
    static clearSlotForReload(statSlot: number): number;
    /**
     * `STAT_DELETE_SLOT` (0x49A49BED12794D70)
     */
    static deleteSlot(p0: number): number;
    /**
     * `STAT_GET_BOOL` (0x11B5E6D2AE73F48E)
     */
    static getBool(statHash: number | string, p2: number): [result: boolean, outValue: boolean];
    /**
     * ```
     * p2 - Default value? Seems to be -1 most of the time.
     * ```
     *
     * `STAT_GET_BOOL_MASKED` (0x10FE3F1B79F9B071)
     */
    static getBoolMasked(statName: number | string, mask: number, p2: number): boolean;
    /**
     * `STAT_GET_DATE` (0x8B0FACEFC36C824B)
     */
    static getDate(statHash: number | string, p2: number, p3: number): [result: boolean, p1: number];
    /**
     * `STAT_GET_FLOAT` (0xD7AE6C9C9C6AC54C)
     */
    static getFloat(statHash: number | string, p2: number): [result: boolean, outValue: number];
    /**
     * ```
     * p2 appears to always be -1
     * ```
     *
     * `STAT_GET_INT` (0x767FBC2AC802EF3D)
     */
    static getInt(statHash: number | string, p2: number): [result: boolean, outValue: number];
    /**
     * `STAT_GET_LICENSE_PLATE` (0x5473D4195058B2E4)
     */
    static getLicensePlate(statName: number | string): string;
    /**
     * `STAT_GET_MASKED_INT` (0x655185A06D9EEAAB)
     */
    static getMaskedInt(p0: number, p2: number, p3: number, p4: number): [result: boolean, p1: number];
    /**
     * ```
     * Needs more research. Gets the stat name of a masked bool?
     * section - values used in the decompiled scripts:
     * "_NGPSTAT_BOOL"
     * "_NGTATPSTAT_BOOL"
     * "_NGDLCPSTAT_BOOL"
     * "_DLCBIKEPSTAT_BOOL"
     * "_DLCGUNPSTAT_BOOL"
     * "_GUNTATPSTAT_BOOL"
     * "_DLCSMUGCHARPSTAT_BOOL"
     * "_GANGOPSPSTAT_BOOL"
     * "_BUSINESSBATPSTAT_BOOL"
     * "_ARENAWARSPSTAT_BOOL"
     * "_CASINOPSTAT_BOOL"
     * "_CASINOHSTPSTAT_BOOL"
     * "_HEIST3TATTOOSTAT_BOOL"
     * ```
     *
     * `GET_NGSTAT_BOOL_HASH` (0xBA52FF538ED2BC71)
     */
    static getNgstatBoolHash(index: number, spStat: boolean, charStat: boolean, character: number, section: string): number;
    /**
     * ```
     * Needs more research. Gets the stat name of a masked int?
     * section - values used in the decompiled scripts:
     * "_NGPSTAT_INT"
     * "_MP_NGPSTAT_INT"
     * "_MP_LRPSTAT_INT"
     * "_MP_APAPSTAT_INT"
     * "_MP_LR2PSTAT_INT"
     * "_MP_BIKEPSTAT_INT"
     * "_MP_IMPEXPPSTAT_INT"
     * "_MP_GUNRPSTAT_INT"
     * "_NGDLCPSTAT_INT"
     * "_MP_NGDLCPSTAT_INT"
     * "_DLCSMUGCHARPSTAT_INT"
     * "_GANGOPSPSTAT_INT"
     * "_BUSINESSBATPSTAT_INT"
     * "_ARENAWARSPSTAT_INT"
     * "_CASINOPSTAT_INT"
     * "_CASINOHSTPSTAT_INT"
     * ```
     *
     * `GET_NGSTAT_INT_HASH` (0x2B4CDCA6F07FF3DA)
     */
    static getNgstatIntHash(index: number, spStat: boolean, charStat: boolean, character: number, section: string): number;
    /**
     * `STAT_GET_NUMBER_OF_DAYS` (0xE0E854F5280FB769)
     */
    static getNumberOfDays(statName: number | string): number;
    /**
     * `STAT_GET_NUMBER_OF_HOURS` (0xF2D4B2FE415AAFC3)
     */
    static getNumberOfHours(statName: number | string): number;
    /**
     * `STAT_GET_NUMBER_OF_MINUTES` (0x7583B4BE4C5A41B5)
     */
    static getNumberOfMinutes(statName: number | string): number;
    /**
     * `STAT_GET_NUMBER_OF_SECONDS` (0x2CE056FF3723F00B)
     */
    static getNumberOfSeconds(statName: number | string): number;
    /**
     * ```
     * Needs more research. Possibly used to calculate the "mask" when calling "STAT_SET_BOOL_MASKED"?
     * ```
     *
     * `STAT_GET_PACKED_BOOL_MASK` (0xF4D8E7AC2A27758C)
     */
    static getPackedBoolMask(p0: number): number;
    /**
     * `GET_PACKED_BOOL_STAT_KEY` (0x80C75307B1C42837)
     */
    static getPackedBoolStatKey(index: number, spStat: boolean, charStat: boolean, character: number): number;
    /**
     * ```
     * Needs more research. Possibly used to calculate the "mask" when calling "STAT_SET_MASKED_INT"?
     * ```
     *
     * `STAT_GET_PACKED_INT_MASK` (0x94F12ABF9C79E339)
     */
    static getPackedIntMask(p0: number): number;
    /**
     * `GET_PACKED_INT_STAT_KEY` (0x61E111E323419E07)
     */
    static getPackedIntStatKey(index: number, spStat: boolean, charStat: boolean, character: number): number;
    /**
     * `GET_PACKED_TU_BOOL_STAT_KEY` (0xC4BB08EE7907471E)
     */
    static getPackedTuBoolStatKey(index: number, spStat: boolean, charStat: boolean, character: number): number;
    /**
     * `GET_PACKED_TU_INT_STAT_KEY` (0xD16C2AD6B8E32854)
     */
    static getPackedTuIntStatKey(index: number, spStat: boolean, charStat: boolean, character: number): number;
    /**
     * `STAT_GET_POS` (0x350F82CCB186AA1B)
     */
    static getPos(p0: number, p4: number): [result: boolean, p1: number, p2: number, p3: number];
    /**
     * `STAT_GET_SAVE_MIGRATION_CONSUME_CONTENT_UNLOCK_STATUS` (0xCE5AA445ABA8DEE0)
     */
    static getSaveMigrationConsumeContentUnlockStatus(p0: number): [result: number, p0: number];
    /**
     * `STAT_GET_SAVE_MIGRATION_STATUS` (0x886913BBEACA68C1)
     */
    static getSaveMigrationStatus(data: number): [result: number, data: number];
    /**
     * ```
     * p1 is always -1 in the script files
     * ```
     *
     * `STAT_GET_STRING` (0xE50384ACC2C3DB74)
     */
    static getString(statHash: number | string, p1: number): string;
    /**
     * ```
     * Needs more research. Seems to return "STAT_UNKNOWN" if no such user id exists.
     * ```
     *
     * `STAT_GET_USER_ID` (0x2365C388E393BBE2)
     */
    static getUserId(p0: number): string;
    /**
     * `HIRED_LIMO` (0x792271AB35C356A4)
     */
    static hiredLimo(p0: number, p1: number): void;
    /**
     * `STAT_INCREMENT` (0x9B5A68C6489E9909)
     */
    static increment(statName: number | string, value: number): void;
    /**
     * `LEADERBOARDS2_READ_BY_HANDLE` (0xC30713A383BFBF0E)
     */
    static leaderboards2ReadByHandle(): [result: boolean, p0: number, p1: number];
    /**
     * `LEADERBOARDS2_READ_BY_PLATFORM` (0xF1AE5DCDBFCA2721)
     */
    static leaderboards2ReadByPlatform(gamerHandleCsv: string, platformName: string): [result: boolean, p0: number];
    /**
     * `LEADERBOARDS2_READ_BY_RADIUS` (0x5CE587FB5A42C8C4)
     */
    static leaderboards2ReadByRadius(p1: number): [result: boolean, p0: number, p2: number];
    /**
     * `LEADERBOARDS2_READ_BY_RANK` (0xBA2C7DB0C129449A)
     */
    static leaderboards2ReadByRank(p1: number, p2: number): [result: boolean, p0: number];
    /**
     * `LEADERBOARDS2_READ_BY_ROW` (0xA9CDB1E3F0A49883)
     */
    static leaderboards2ReadByRow(p2: number, p4: number, p6: number): [result: boolean, p0: number, p1: number, p3: number, p5: number];
    /**
     * `LEADERBOARDS2_READ_BY_SCORE_FLOAT` (0xE662C8B759D08F3C)
     */
    static leaderboards2ReadByScoreFloat(p1: number, p2: number): [result: boolean, p0: number];
    /**
     * `LEADERBOARDS2_READ_BY_SCORE_INT` (0x7EEC7E4F6984A16A)
     */
    static leaderboards2ReadByScoreInt(p1: number, p2: number): [result: boolean, p0: number];
    /**
     * `LEADERBOARDS2_READ_FRIENDS_BY_ROW` (0x918B101666F9CB83)
     */
    static leaderboards2ReadFriendsByRow(p2: number, p3: boolean, p4: number, p5: number): [result: boolean, p0: number, p1: number];
    /**
     * `LEADERBOARDS2_READ_RANK_PREDICTION` (0xC38DC1E90D22547C)
     */
    static leaderboards2ReadRankPrediction(): [result: boolean, p0: number, p1: number, p2: number];
    /**
     * `LEADERBOARDS2_WRITE_DATA` (0xAE2206545888AE49)
     */
    static leaderboards2WriteData(p0: number): [result: boolean, p0: number];
    /**
     * `LEADERBOARDS2_WRITE_DATA_FOR_EVENT_TYPE` (0xC980E62E33DF1D5C)
     */
    static leaderboards2WriteDataForEventType(): [result: boolean, p0: number, p1: number];
    /**
     * `LEADERBOARDS_CACHE_DATA_ROW` (0xB9BB18E2C40142ED)
     */
    static leaderboardsCacheDataRow(p0: number): [result: boolean, p0: number];
    /**
     * `LEADERBOARDS_CLEAR_CACHE_DATA` (0xD4B02A6B476E1FDC)
     */
    static leaderboardsClearCacheData(): void;
    /**
     * `LEADERBOARDS_DEATHS` (0x428EAF89E24F6C36)
     */
    static leaderboardsDeaths(statName: number | string, value: number): void;
    /**
     * `LEADERBOARDS_GET_CACHE_DATA_ROW` (0x9120E8DBA3D69273)
     */
    static leaderboardsGetCacheDataRow(p0: number, p1: number, p2: number): [result: boolean, p2: number];
    /**
     * `LEADERBOARDS_GET_CACHE_EXISTS` (0x9C51349BE6CDFE2C)
     */
    static leaderboardsGetCacheExists(p0: number): boolean;
    /**
     * `LEADERBOARDS_GET_CACHE_NUMBER_OF_ROWS` (0x58A651CD201D89AD)
     */
    static leaderboardsGetCacheNumberOfRows(p0: number): number;
    /**
     * `LEADERBOARDS_GET_CACHE_TIME` (0xF04C1C27DA35F6C8)
     */
    static leaderboardsGetCacheTime(p0: number): number;
    /**
     * `LEADERBOARDS_GET_COLUMN_ID` (0xC4B5467A1886EA7E)
     */
    static leaderboardsGetColumnId(p0: number, p1: number, p2: number): number;
    /**
     * `LEADERBOARDS_GET_COLUMN_TYPE` (0xBF4FEF46DB7894D3)
     */
    static leaderboardsGetColumnType(p0: number, p1: number, p2: number): number;
    /**
     * `LEADERBOARDS_GET_NUMBER_OF_COLUMNS` (0x117B45156D7EFF2E)
     */
    static leaderboardsGetNumberOfColumns(p0: number, p1: number): number;
    /**
     * `LEADERBOARDS_READ_ANY_PENDING` (0xA31FD15197B192BD)
     */
    static leaderboardsReadAnyPending(): boolean;
    /**
     * `LEADERBOARDS_READ_CLEAR` (0x7CCE5C737A665701)
     */
    static leaderboardsReadClear(p0: number, p1: number, p2: number): number;
    /**
     * `LEADERBOARDS_READ_CLEAR_ALL` (0xA34CB6E6F0DF4A0B)
     */
    static leaderboardsReadClearAll(): number;
    /**
     * `LEADERBOARDS_READ_PENDING` (0xAC392C8483342AC2)
     */
    static leaderboardsReadPending(p0: number, p1: number, p2: number): boolean;
    /**
     * `LEADERBOARDS_READ_SUCCESSFUL` (0x2FB19228983E832C)
     */
    static leaderboardsReadSuccessful(p0: number, p1: number, p2: number): boolean;
    /**
     * `LEADERBOARDS_WRITE_ADD_COLUMN` (0x0BCA1D2C47B0D269)
     */
    static leaderboardsWriteAddColumn(p0: number, p1: number, p2: number): void;
    /**
     * `LEADERBOARDS_WRITE_ADD_COLUMN_LONG` (0x2E65248609523599)
     */
    static leaderboardsWriteAddColumnLong(p0: number, p1: number, p2: number): void;
    /**
     * `STAT_LOAD` (0xA651443F437B1CE6)
     */
    static load(p0: number): boolean;
    /**
     * `STAT_LOAD_PENDING` (0xA1750FFAFA181661)
     */
    static loadPending(p0: number): boolean;
    /**
     * ```
     * platformName must be one of the following: ps3, xbox360, ps4, xboxone
     * ```
     *
     * `STAT_MIGRATE_SAVE` (0xA5C80D8E768A9E66)
     */
    static migrateSave(platformName: string): boolean;
    /**
     * `ORDERED_BOSS_VEHICLE` (0xCEA553E35C2246E1)
     */
    static orderedBossVehicle(p0: number, p1: number, vehicleHash: number | string): void;
    /**
     * `PLAYSTATS_ACQUIRED_HIDDEN_PACKAGE` (0x79AB33F0FBFAC40C)
     */
    static playstatsAcquiredHiddenPackage(p0: number): void;
    /**
     * `PLAYSTATS_ACTIVITY_DONE` (0xA071E0ED98F91286)
     */
    static playstatsActivityDone(p0: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_ARCADEGAME` (0x533A7D1EA58DF958)
     */
    static playstatsArcadegame(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `PLAYSTATS_ARENA_WAR_SPECTATOR` (0x6F4F599753F8200A)
     */
    static playstatsArenaWarSpectator(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * `PLAYSTATS_AWARD_BADSPORT` (0x47B32F5611E6E483)
     */
    static playstatsAwardBadsport(id: number): void;
    /**
     * `PLAYSTATS_AWARD_XP` (0x46F917F6B4128FE4)
     */
    static playstatsAwardXp(amount: number, type_: number | string, category: number | string): void;
    /**
     * `PLAYSTATS_BACKGROUND_SCRIPT_ACTION` (0x5009DFD741329729)
     */
    static playstatsBackgroundScriptAction(action: string, value: number): void;
    /**
     * `PLAYSTATS_BAN_ALERT` (0x516FC96EB88EEFE5)
     */
    static playstatsBanAlert(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `PLAYSTATS_CARCLUB_CHALLENGE` (0x1187CB58D7F3BED7)
     */
    static playstatsCarclubChallenge(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `PLAYSTATS_CARCLUB_POINTS` (0xFF14D6FEEC507BBE)
     */
    static playstatsCarclubPoints(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `PLAYSTATS_CARCLUB_PRIZE` (0x69C922B677621428)
     */
    static playstatsCarclubPrize(p0: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_BLACKJACK` (0x3EAE97309727E7AD)
     */
    static playstatsCasinoBlackjack(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_BLACKJACK_LIGHT` (0xD5451C7BF151EB6F)
     */
    static playstatsCasinoBlackjackLight(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_CHIP` (0x0999F3F090EC5012)
     */
    static playstatsCasinoChip(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_INSIDETRACK` (0x049F059625058A86)
     */
    static playstatsCasinoInsidetrack(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_INSIDETRACK_LIGHT` (0x23A3CBCD50D54E47)
     */
    static playstatsCasinoInsidetrackLight(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_LUCKYSEVEN` (0x0C432C1435F5E4FA)
     */
    static playstatsCasinoLuckyseven(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_ROULETTE` (0x95101C443A84E7F1)
     */
    static playstatsCasinoRoulette(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_ROULETTE_LIGHT` (0x6572ABA3DE1197FC)
     */
    static playstatsCasinoRouletteLight(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_SLOTMACHINE` (0xEF5EC67D392B830A)
     */
    static playstatsCasinoSlotmachine(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_SLOTMACHINE_LIGHT` (0xE60054A0FAE8227F)
     */
    static playstatsCasinoSlotmachineLight(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_STORY_MISSION_ENDED` (0xFCCCAC2BD3C1F180)
     */
    static playstatsCasinoStoryMissionEnded(p0: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_THREECARDPOKER` (0xF740FB339D471C35)
     */
    static playstatsCasinoThreecardpoker(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_CASINO_THREECARDPOKER_LIGHT` (0xC9001364B4388F22)
     */
    static playstatsCasinoThreecardpokerLight(p0: number): void;
    /**
     * `PLAYSTATS_CHANGE_MC_EMBLEM` (0x0A50D2604E05CB94)
     */
    static playstatsChangeMcEmblem(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * `PLAYSTATS_CHEAT_APPLIED` (0x6058665D72302D3F)
     */
    static playstatsCheatApplied(cheat: string): void;
    /**
     * `PLAYSTATS_CLOTH_CHANGE` (0x34B973047A2268B9)
     */
    static playstatsClothChange(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_COLLECTIBLE` (0xCD0A8A9338681CF2)
     */
    static playstatsCollectible(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number): void;
    /**
     * `PLAYSTATS_COPY_RANK_INTO_NEW_SLOT` (0xB7257BA2550EA10A)
     */
    static playstatsCopyRankIntoNewSlot(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): void;
    /**
     * `PLAYSTATS_CRATE_CREATED` (0xAFC7E5E075A96F46)
     */
    static playstatsCrateCreated(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Added Parameter 7: Any p6
     * NativeDB Added Parameter 8: Any p7
     * ```
     *
     * `PLAYSTATS_CRATE_DROP_MISSION_DONE` (0x1CAE5D2E3F9A07F0)
     */
    static playstatsCrateDropMissionDone(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `PLAYSTATS_DRONE_USAGE` (0x66C7BB2416ED3FCE)
     */
    static playstatsDroneUsage(p0: number, p1: number, p2: number): void;
    /**
     * `PLAYSTATS_EARNED_MC_POINTS` (0x501478855A6074CE)
     */
    static playstatsEarnedMcPoints(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `PLAYSTATS_EXTRA_EVENT` (0xFA5B74BAB8A7EF99)
     */
    static playstatsExtraEvent(p0: number): void;
    /**
     * `PLAYSTATS_FRIEND_ACTIVITY` (0x0F71DE29AB2258F1)
     */
    static playstatsFriendActivity(p0: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `PLAYSTATS_H2_INSTANCE_END` (0x1E1497D0D2108115)
     */
    static playstatsH2InstanceEnd(p1: number, p2: number, p3: number): number;
    /**
     * `PLAYSTATS_HEIST_SAVE_CHEAT` (0xF4FF020A08BC8863)
     */
    static playstatsHeistSaveCheat(hash: number | string, p1: number): void;
    /**
     * `PLAYSTATS_HOLD_UP_MISSION_DONE` (0xCB00196B31C39EB1)
     */
    static playstatsHoldUpMissionDone(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * longest time being ilde?
     * ```
     *
     * `PLAYSTATS_IDLE_KICK` (0x5DA3A8DE8CB6226F)
     */
    static playstatsIdleKick(time: number): void;
    /**
     * `PLAYSTATS_IMPORT_EXPORT_MISSION_DONE` (0x2B69F5074C894811)
     */
    static playstatsImportExportMissionDone(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `PLAYSTATS_INVENTORY` (0x887DAD63CF5B7908)
     */
    static playstatsInventory(p0: number): void;
    /**
     * `PLAYSTATS_JOB_BEND` (0xF5BB8DAC426A52C0)
     */
    static playstatsJobBend(): [p0: number, p1: number, p2: number, p3: number];
    /**
     * `PLAYSTATS_LEAVE_JOB_CHAIN` (0xC5BE134EC7BA96A0)
     */
    static playstatsLeaveJobChain(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Removed Parameter 4: Any p3
     * NativeDB Removed Parameter 5: Any p4
     * NativeDB Removed Parameter 6: Any p5
     * NativeDB Removed Parameter 7: Any p6
     * ```
     *
     * `PLAYSTATS_MATCH_STARTED` (0xBC80E22DED931E3D)
     */
    static playstatsMatchStarted(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): void;
    /**
     * `PLAYSTATS_MISSION_CHECKPOINT` (0xC900596A63978C1D)
     */
    static playstatsMissionCheckpoint(p1: number, p2: number, p3: number): number;
    /**
     * `PLAYSTATS_MISSION_OVER` (0x7C4BB33A8CED7324)
     */
    static playstatsMissionOver(p1: number, p2: number, p3: boolean, p4: boolean, p5: boolean): number;
    /**
     * `PLAYSTATS_MISSION_STARTED` (0xC19A2925C34D2231)
     */
    static playstatsMissionStarted(p1: number, p2: number, p3: boolean): number;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `PLAYSTATS_ODDJOB_DONE` (0x69DEA3E9DB727B4C)
     */
    static playstatsOddjobDone(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `PLAYSTATS_PASSIVE_MODE` (0x35EEC6C2BC821A71)
     */
    static playstatsPassiveMode(p0: boolean, p1: number, p2: number, p3: number): void;
    /**
     * `PLAYSTATS_PROP_CHANGE` (0xBA739D6D5A05D6E7)
     */
    static playstatsPropChange(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `PLAYSTATS_QUICKFIX_TOOL` (0x90D0622866E80445)
     */
    static playstatsQuickfixTool(element: number, item: string): void;
    /**
     * `PLAYSTATS_RACE_CHECKPOINT` (0x9C375C315099DDE4)
     */
    static playstatsRaceCheckpoint(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Removed Parameter 5: Any p4
     * NativeDB Removed Parameter 6: Any p5
     * NativeDB Removed Parameter 7: Any p6
     * NativeDB Removed Parameter 8: Any p7
     * NativeDB Removed Parameter 9: Any p8
     * NativeDB Removed Parameter 10: Any p9
     * ```
     *
     * `PLAYSTATS_RACE_TO_POINT_MISSION_DONE` (0xADDD1C754E2E2914)
     */
    static playstatsRaceToPointMissionDone(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number): void;
    /**
     * `PLAYSTATS_RANDOM_MISSION_DONE` (0x71862B1D855F32E1)
     */
    static playstatsRandomMissionDone(name: string, p1: number, p2: number, p3: number): void;
    /**
     * `PLAYSTATS_RANK_UP` (0xC7F2DE41D102BFB4)
     */
    static playstatsRankUp(rank: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `PLAYSTATS_ROBBERY_FINALE` (0xBBA55BE9AAAABF44)
     */
    static playstatsRobberyFinale(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `PLAYSTATS_ROBBERY_PREP` (0x1A67DFBF1F5C3835)
     */
    static playstatsRobberyPrep(p0: number): void;
    /**
     * `PLAYSTATS_ROS_BET` (0x121FB4DDDC2D5291)
     */
    static playstatsRosBet(amount: number, act: number, player: Player | number, cm: number): void;
    /**
     * Sets a byte that is then used in session_host and session_join metrics when hosting or joining a session
     *
     * `PLAYSTATS_SET_JOIN_TYPE` (0xD1032E482629049E)
     */
    static playstatsSetJoinType(joinType: number): void;
    /**
     * `PLAYSTATS_SHOP_ITEM` (0x176852ACAAC173D1)
     */
    static playstatsShopItem(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `PLAYSTATS_SPECTATOR_WHEEL_SPIN` (0x6731DE84A38BFAD0)
     */
    static playstatsSpectatorWheelSpin(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `PLAYSTATS_SPENT_PI_CUSTOM_LOADOUT` (0xBE509B0A3693DE8B)
     */
    static playstatsSpentPiCustomLoadout(amount: number): void;
    /**
     * ```
     * PLAYSTATS_START_INVITE_DESPAWNING?
     * ```
     *
     * `PLAYSTATS_START_OFFLINE_MODE` (0x098760C7461724CD)
     */
    static playstatsStartOfflineMode(): void;
    /**
     * Allows stunts to be triggered and sent as a `CEventNetworkStuntPerformed` event.
     *
     * Event types are shown below:
     *
     * ```cpp
     * enum eTrackedStuntType
     * {
     *     ST_FRONTFLIP = 0,
     *     ST_BACKFLIP = 1,
     *     ST_SPIN = 2,
     *     ST_WHEELIE = 3,
     *     ST_STOPPIE = 4,
     *     ST_BOWLING_PIN = 5,
     *     ST_FOOTBALL = 6,
     *     ST_ROLL = 7
     * };
     * ```
     *
     * `PLAYSTATS_START_TRACKING_STUNTS` (0x928DBFB892638EF3)
     */
    static playstatsStartTrackingStunts(): void;
    /**
     * Disallows CEventNetworkStuntPerformed to be triggered (Resets [`PLAYSTATS_START_TRACKING_STUNTS`](#\_0x928DBFB892638EF3)).
     *
     * `PLAYSTATS_STOP_TRACKING_STUNTS` (0x8A800DACCC0DA55D)
     */
    static playstatsStopTrackingStunts(): void;
    /**
     * `PLAYSTATS_WEAPON_MODE_CHANGE` (0xE95C8A1875A02CA4)
     */
    static playstatsWeaponModeChange(weaponHash: number | string, componentHashTo: number | string, componentHashFrom: number | string): void;
    /**
     * `PLAYSTATS_WEBSITE_VISITED` (0xDDF24D535060F811)
     */
    static playstatsWebsiteVisited(scaleformHash: number | string, p1: number): void;
    /**
     * `PRESENCE_EVENT_UPDATESTAT_FLOAT` (0x30A6614C1F7799B8)
     */
    static presenceEventUpdatestatFloat(statHash: number | string, value: number, p2: number): void;
    /**
     * `PRESENCE_EVENT_UPDATESTAT_INT` (0x11FF1C80276097ED)
     */
    static presenceEventUpdatestatInt(statHash: number | string, value: number, p2: number): void;
    /**
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `STAT_SAVE` (0xE07BCA305B82D2FD)
     */
    static save(p0: number, p1: boolean, p2: number): boolean;
    /**
     * `STAT_SAVE_MIGRATION_CANCEL` (0x4FEF53183C3C6414)
     */
    static saveMigrationCancel(): boolean;
    /**
     * `STAT_SAVE_MIGRATION_CONSUME_CONTENT_UNLOCK` (0x3270F67EED31FBC1)
     */
    static saveMigrationConsumeContentUnlock(contentId: number | string, srcPlatform: string, srcGamerHandle: string): boolean;
    /**
     * `STAT_SAVE_MIGRATION_STATUS_START` (0xC70DDCE56D0D3A99)
     */
    static saveMigrationStatusStart(): boolean;
    /**
     * `STAT_SAVE_PENDING` (0x7D3A583856F2C5AC)
     */
    static savePending(): boolean;
    /**
     * `STAT_SAVE_PENDING_OR_REQUESTED` (0xBBB6AD006F1BBEA3)
     */
    static savePendingOrRequested(): boolean;
    /**
     * `STAT_SET_BLOCK_SAVES` (0xF434A10BA01C37D0)
     */
    static setBlockSaves(toggle: boolean): void;
    /**
     * ```
     * Example:
     *  STATS::STAT_SET_BOOL(MISC::GET_HASH_KEY("MPPLY_MELEECHLENGECOMPLETED"), trur, true);
     * ```
     *
     * `STAT_SET_BOOL` (0x4B33C4243DE0C432)
     */
    static setBool(statName: number | string, value: boolean, save: boolean): boolean;
    /**
     * `STAT_SET_BOOL_MASKED` (0x5BC62EC1937B9E5B)
     */
    static setBoolMasked(statName: number | string, value: boolean, mask: number, save: boolean): boolean;
    /**
     * `STAT_SET_CHEAT_IS_ACTIVE` (0x047CBED6F6F8B63C)
     */
    static setCheatIsActive(): void;
    /**
     * ```
     * p1 always true.
     * ```
     *
     * `STAT_SET_CURRENT_POSIX_TIME` (0xC2F84B7F9C4D0C61)
     */
    static setCurrentPosixTime(statName: number | string, p1: boolean): boolean;
    /**
     * ```
     * 'value' is a structure to a structure, 'numFields' is how many fields there are in said structure (usually 7).
     * The structure looks like this:
     * int year
     * int month
     * int day
     * int hour
     * int minute
     * int second
     * int millisecond
     * The decompiled scripts use TIME::GET_POSIX_TIME to fill this structure.
     * ```
     *
     * `STAT_SET_DATE` (0x2C29BFB64F4FCBE4)
     */
    static setDate(statName: number | string, numFields: number, save: boolean): [result: boolean, value: number];
    /**
     * ```
     * Example:
     *  STATS::STAT_SET_FLOAT(MISC::GET_HASH_KEY("MP0_WEAPON_ACCURACY"), 66.6f, true);
     * ```
     *
     * `STAT_SET_FLOAT` (0x4851997F37FE9B3C)
     */
    static setFloat(statName: number | string, value: number, save: boolean): boolean;
    /**
     * ```
     * The following values have been found in the decompiled scripts:
     * "RC_ABI1"
     * "RC_ABI2"
     * "RC_BA1"
     * "RC_BA2"
     * "RC_BA3"
     * "RC_BA3A"
     * "RC_BA3C"
     * "RC_BA4"
     * "RC_DRE1"
     * "RC_EPS1"
     * "RC_EPS2"
     * "RC_EPS3"
     * "RC_EPS4"
     * "RC_EPS5"
     * "RC_EPS6"
     * "RC_EPS7"
     * "RC_EPS8"
     * "RC_EXT1"
     * "RC_EXT2"
     * "RC_EXT3"
     * "RC_EXT4"
     * "RC_FAN1"
     * "RC_FAN2"
     * "RC_FAN3"
     * "RC_HAO1"
     * "RC_HUN1"
     * "RC_HUN2"
     * "RC_JOS1"
     * "RC_JOS2"
     * "RC_JOS3"
     * "RC_JOS4"
     * "RC_MAU1"
     * "RC_MIN1"
     * "RC_MIN2"
     * "RC_MIN3"
     * "RC_MRS1"
     * "RC_MRS2"
     * "RC_NI1"
     * [...]
     *
     * `STAT_SET_GXT_LABEL` (0x17695002FD8B2AE0)
     */
    static setGxtLabel(statName: number | string, value: string, save: boolean): boolean;
    /**
     * ```
     * Sets profile setting 866
     * SET_*
     * ```
     *
     * `SET_HAS_CONTENT_UNLOCKS_FLAGS` (0xDAC073C7901F9E15)
     */
    static setHasContentUnlocksFlags(value: number): void;
    /**
     * `STAT_SET_INT` (0xB3271D7AB655B441)
     */
    static setInt(statName: number | string, value: number, save: boolean): boolean;
    /**
     * `STAT_SET_LICENSE_PLATE` (0x69FF13266D7296DA)
     */
    static setLicensePlate(statName: number | string, str: string): boolean;
    /**
     * `STAT_SET_MASKED_INT` (0x7BBB1B54583ED410)
     */
    static setMaskedInt(statName: number | string, p1: number, p2: number, p3: number, save: boolean): boolean;
    /**
     * `STAT_SET_POS` (0xDB283FDE680FE72E)
     */
    static setPos(statName: number | string, coords: Vec3Like, save: boolean): boolean;
    /**
     * `SET_PROFILE_SETTING_PROLOGUE_COMPLETE` (0xB475F27C6A994D65)
     */
    static setProfileSettingPrologueComplete(): void;
    /**
     * ```
     * Does not take effect immediately, unfortunately.
     * profileSetting seems to only be 936, 937 and 938 in scripts
     * ```
     *
     * `STAT_SET_PROFILE_SETTING_VALUE` (0x68F01422BE1D838F)
     */
    static setProfileSettingValue(profileSetting: number, value: number): void;
    /**
     * ```
     * Sets profile setting 501
     * ```
     *
     * `SET_SAVE_MIGRATION_TRANSACTION_ID` (0xF6792800AC95350D)
     */
    static setSaveMigrationTransactionId(transactionId: number): void;
    /**
     * `STAT_SET_STRING` (0xA87B2335D12531D7)
     */
    static setString(statName: number | string, value: string, save: boolean): boolean;
    /**
     * `STAT_SET_USER_ID` (0x8CDDF1E452BABE11)
     */
    static setUserId(statName: number | string, value: string, save: boolean): boolean;
    /**
     * `STAT_SLOT_IS_LOADED` (0x0D0A9F0E7BD91E3C)
     */
    static slotIsLoaded(p0: number): boolean;
}
