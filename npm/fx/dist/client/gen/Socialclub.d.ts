export declare class Socialclub {
    private constructor();
    /**
     * `SC_EMAIL_MESSAGE_CLEAR_RECIP_LIST` (0x55DF6DB45179236E)
     */
    static emailMessageClearRecipList(): void;
    /**
     * ```
     * sfink: from scripts:
     * func_720(socialclub::_0x8416FE4E4629D7D7("bIgnoreCheaterOverride"));
     * func_719(socialclub::_0x8416FE4E4629D7D7("bIgnoreBadSportOverride"));
     * ```
     *
     * `SC_GAMERDATA_GET_BOOL` (0x8416FE4E4629D7D7)
     */
    static gamerdataGetBool(name: string): boolean;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `SC_GAMERDATA_GET_FLOAT` (0xA770C8EEC6FB2AC5)
     */
    static gamerdataGetFloat(name: string, outValue: number): [result: boolean, outValue: number];
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `SC_GAMERDATA_GET_INT` (0xC85A7127E7AD02AA)
     */
    static gamerdataGetInt(name: string, outValue: number): [result: boolean, outValue: number];
    /**
     * ```
     * Same as HAS_ACHIEVEMENT_BEEN_PASSED
     * ```
     *
     * `SC_GET_HAS_ACHIEVEMENT_BEEN_PASSED` (0x418DC16FAE452C1C)
     */
    static hasAchievementBeenPassed(achievement: number): boolean;
    /**
     * `SC_INBOX_GET_EMAILS` (0x040ADDCBAFA1018A)
     */
    static inboxGetEmails(offset: number, limit: number): void;
    /**
     * `SC_INBOX_GET_MESSAGE_IS_READ_AT_INDEX` (0x93028F1DB42BFD08)
     */
    static inboxGetMessageIsReadAtIndex(msgIndex: number): boolean;
    /**
     * `SC_INBOX_GET_MESSAGE_TYPE_AT_INDEX` (0xBB8EA16ECBC976C4)
     */
    static inboxGetMessageTypeAtIndex(msgIndex: number): number;
    /**
     * `SC_INBOX_GET_TOTAL_NUM_MESSAGES` (0x03A93FF1A2CA0864)
     */
    static inboxGetTotalNumMessages(): number;
    /**
     * `SC_INBOX_MESSAGE_DO_APPLY` (0x9A2C8064B6C1E41A)
     */
    static inboxMessageDoApply(p0: number): boolean;
    /**
     * `SC_INBOX_MESSAGE_GET_BOUNTY_DATA` (0x87E0052F08BD64E6)
     */
    static inboxMessageGetBountyData(index: number, outData: number): [result: boolean, outData: number];
    /**
     * `SC_INBOX_MESSAGE_GET_DATA_BOOL` (0xFFE5C16F402D851D)
     */
    static inboxMessageGetDataBool(p0: number, p1: string): boolean;
    /**
     * `SC_INBOX_MESSAGE_GET_DATA_INT` (0xA00EFE4082C4056E)
     */
    static inboxMessageGetDataInt(p0: number, context: string, out: number): [result: boolean, out: number];
    /**
     * `SC_INBOX_MESSAGE_GET_DATA_STRING` (0x7572EF42FC6A9B6D)
     */
    static inboxMessageGetDataString(p0: number, context: string, out: string): boolean;
    /**
     * `SC_INBOX_MESSAGE_GET_STRING` (0xF3E31D16CBDCB304)
     */
    static inboxMessageGetString(p0: number): string;
    /**
     * `SC_INBOX_MESSAGE_GET_UGCDATA` (0x69D82604A1A5A254)
     */
    static inboxMessageGetUgcdata(p0: number, p1: number): [result: boolean, p1: number];
    /**
     * `SC_INBOX_MESSAGE_POP` (0x2C015348CF19CA1D)
     */
    static inboxMessagePop(p0: number): boolean;
    /**
     * `SC_INBOX_MESSAGE_SEND_BOUNTY_PRESENCE_EVENT` (0x6AFD2CD753FEEF83)
     */
    static inboxMessageSendBountyPresenceEvent(data: string): boolean;
    /**
     * `SC_INBOX_MESSAGE_SEND_UGC_STAT_UPDATE_EVENT` (0xA68D3D229F4F3B06)
     */
    static inboxMessageSendUgcStatUpdateEvent(data: string): void;
    /**
     * `IS_ROCKSTAR_MESSAGE_READY_FOR_SCRIPT` (0xBC1CC91205EC8D6E)
     */
    static get isRockstarMessageReadyForScript(): boolean;
    /**
     * Social Club native to add license plate for the user
     *
     * `SC_LICENSEPLATE_ADD` (0x1989C6E6F67E76A8)
     */
    static licenseplateAdd(plateText: string, plateData: string, tokenOut: number): [result: boolean, tokenOut: number];
    /**
     * Returns true if the add license plate text request is still pending.
     *
     * `SC_LICENSEPLATE_GET_ADD_IS_PENDING` (0x07C61676E5BB52CD)
     */
    static licenseplateGetAddIsPending(token: number): boolean;
    /**
     * Returns a status for adding the license plate
     *
     * `SC_LICENSEPLATE_GET_ADD_STATUS` (0x8147FFF6A718E1AD)
     */
    static licenseplateGetAddStatus(token: number): number;
    /**
     * Gets number of plates in the response of the get license plates request.
     * Range: \[0, count) can be used as second argument to \_0x1D4446A62D35B0D0 and \_0x2E89990DDFF670C3
     *
     * `SC_LICENSEPLATE_GET_COUNT` (0x700569DBA175A77C)
     */
    static licenseplateGetCount(token: number): number;
    /**
     * Checks if the "is valid license plate" request is still pending.
     *
     * `SC_LICENSEPLATE_GET_ISVALID_IS_PENDING` (0xD302E99EDF0449CF)
     */
    static licenseplateGetIsvalidIsPending(token: number): boolean;
    /**
     * Gets the status of the is valid license plate request
     *
     * `SC_LICENSEPLATE_GET_ISVALID_STATUS` (0x5C4EBFFA98BDB41C)
     */
    static licenseplateGetIsvalidStatus(token: number): number;
    /**
     * Gets license plate text related to the get license plate info request
     * @param plateIndex The plate index from the list of result plates. Use SC_LICENSEPLATE_GET_COUNT for the number of plates.
     *
     * `SC_LICENSEPLATE_GET_PLATE` (0x1D4446A62D35B0D0)
     */
    static licenseplateGetPlate(token: number, plateIndex: number): string;
    /**
     * Gets license plate data related to the get license plate info request
     * @param plateIndex The plate index from the list of result plates. Use SC_LICENSEPLATE_GET_COUNT for the number of plates.
     *
     * `SC_LICENSEPLATE_GET_PLATE_DATA` (0x2E89990DDFF670C3)
     */
    static licenseplateGetPlateData(token: number, plateIndex: number): string;
    /**
     * SC native to start a request for if license plate text is valid
     *
     * `SC_LICENSEPLATE_ISVALID` (0x0F73393BAC7E6730)
     */
    static licenseplateIsvalid(plateText: string, tokenOut: number): [result: boolean, tokenOut: number];
    /**
     * Changes the license plate for the user (no insert).
     *
     * `SC_LICENSEPLATE_SET_PLATE_DATA` (0xD0EE05FE193646EA)
     */
    static licenseplateSetPlateData(oldPlateText: string, newPlateText: string, plateData: string): boolean;
    /**
     * ```
     * Returns the nickname of the logged-in Rockstar Social Club account.
     * ```
     *
     * `SC_GET_NICKNAME` (0x198D161F458ECC7F)
     */
    static get nickname(): string;
    /**
     * ```
     * NativeDB Introduced: v323
     * NativeDB Added Parameter 1: Hash attrHash
     * NativeDB Added Parameter 2: float value
     * ```
     *
     * `SC_PRESENCE_ATTR_SET_FLOAT` (0xC4C4575F62534A24)
     */
    static presenceAttrSetFloat(): boolean;
    /**
     * `SC_PRESENCE_ATTR_SET_INT` (0x1F1E9682483697C7)
     */
    static presenceAttrSetInt(attrHash: number | string, value: number): boolean;
    /**
     * `SC_PRESENCE_ATTR_SET_STRING` (0x287F1F75D2803595)
     */
    static presenceAttrSetString(attrHash: number | string, value: string): boolean;
    /**
     * Starts a task to check an entered string for profanity on the ROS/Social Club services.
     *
     * See also: [`SC_PROFANITY_GET_CHECK_IS_VALID`](#\_0x1753344C770358AE) and [`SC_PROFANITY_GET_CHECK_IS_PENDING`](#\_0x82E4A58BABC15AE7).
     *
     * `SC_PROFANITY_CHECK_STRING` (0x75632C5ECD7ED843)
     */
    static profanityCheckString(string_: string, token: number): [result: boolean, token: number];
    /**
     * `SC_PROFANITY_CHECK_UGC_STRING` (0xEB2BF817463DFA28)
     */
    static profanityCheckUgcString(string_: string, token: number): [result: boolean, token: number];
    /**
     * `SC_PROFANITY_GET_CHECK_IS_PENDING` (0x82E4A58BABC15AE7)
     */
    static profanityGetCheckIsPending(token: number): boolean;
    /**
     * `SC_PROFANITY_GET_CHECK_IS_VALID` (0x1753344C770358AE)
     */
    static profanityGetCheckIsValid(token: number): boolean;
    /**
     * `SC_PROFANITY_GET_STRING_PASSED` (0x85535ACF97FC0969)
     */
    static profanityGetStringPassed(token: number): boolean;
    /**
     * `SC_PROFANITY_GET_STRING_STATUS` (0x930DE22F07B1CCE3)
     */
    static profanityGetStringStatus(token: number): number;
    /**
     * `ROCKSTAR_MESSAGE_GET_STRING` (0xDF649C4E9AFDD788)
     */
    static rockstarMessageGetString(): string;
    /**
     * `SET_HANDLE_ROCKSTAR_MESSAGE_VIA_SCRIPT` (0xBFA0A56A817C6C7D)
     */
    static setHandleRockstarMessageViaScript(toggle: boolean): void;
}
