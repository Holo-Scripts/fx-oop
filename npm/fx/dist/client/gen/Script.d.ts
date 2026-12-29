export declare class Script {
    private constructor();
    /**
     * ```
     * Deletes the given context from the background scripts context map.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `BG_END_CONTEXT` (0xDC2BACD920D0A0DD)
     */
    static bgEndContext(contextName: string): void;
    /**
     * ```
     * Hashed version of 0xDC2BACD920D0A0DD.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `BG_END_CONTEXT_HASH` (0x107E5CC7CA942BC1)
     */
    static bgEndContextHash(contextHash: number | string): void;
    /**
     * ```
     * Inserts the given context into the background scripts context map.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `BG_START_CONTEXT` (0x9D5A25BADB742ACD)
     */
    static bgStartContext(contextName: string): void;
    /**
     * ```
     * Hashed version of 0x9D5A25BADB742ACD.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `BG_START_CONTEXT_HASH` (0x75B18E49607874C7)
     */
    static bgStartContextHash(contextHash: number | string): void;
    /**
     * `DOES_SCRIPT_EXIST` (0xFC04745FBE67C19A)
     */
    static doesScriptExist(scriptName: string): boolean;
    /**
     * `DOES_SCRIPT_WITH_NAME_HASH_EXIST` (0xF86AA3C56BA31381)
     */
    static doesScriptWithNameHashExist(scriptHash: number | string): boolean;
    /**
     * ```
     * eventGroup: 0 = SCRIPT_EVENT_QUEUE_AI (CEventGroupScriptAI), 1 = SCRIPT_EVENT_QUEUE_NETWORK (CEventGroupScriptNetwork)
     * ```
     *
     * `GET_EVENT_AT_INDEX` (0xD8F66A3A60C62153)
     */
    static getEventAtIndex(eventGroup: number, eventIndex: number): number;
    /**
     * ```
     * eventGroup: 0 = SCRIPT_EVENT_QUEUE_AI (CEventGroupScriptAI), 1 = SCRIPT_EVENT_QUEUE_NETWORK (CEventGroupScriptNetwork)
     * Note: eventDataSize is NOT the size in bytes, it is the size determined by the SIZE_OF operator (RAGE Script operator, not C/C++ sizeof). That is, the size in bytes divided by 8 (script variables are always 8-byte aligned!).
     * ```
     *
     * `GET_EVENT_DATA` (0x2902843FCD2B2D79)
     */
    static getEventData(eventGroup: number, eventIndex: number, eventDataSize: number): [result: boolean, eventData: number];
    /**
     * ```
     * eventGroup: 0 = SCRIPT_EVENT_QUEUE_AI (CEventGroupScriptAI), 1 = SCRIPT_EVENT_QUEUE_NETWORK (CEventGroupScriptNetwork)
     * ```
     *
     * `GET_EVENT_EXISTS` (0x936E6168A9BCEDB5)
     */
    static getEventExists(eventGroup: number, eventIndex: number): boolean;
    /**
     * `GET_NAME_OF_THREAD` (0x05A42BA9FC8DA96B)
     */
    static getNameOfThread(threadId: number): string;
    /**
     * ```
     * eventGroup: 0 = SCRIPT_EVENT_QUEUE_AI (CEventGroupScriptAI), 1 = SCRIPT_EVENT_QUEUE_NETWORK (CEventGroupScriptNetwork)
     * ```
     *
     * `GET_NUMBER_OF_EVENTS` (0x5F92A689A06620AA)
     */
    static getNumberOfEvents(eventGroup: number): number;
    /**
     * ```
     * Gets the number of instances of the specified script is currently running.
     * Actually returns numRefs - 1.
     * if (program)
     * 	v3 = rage::scrProgram::GetNumRefs(program) - 1;
     * return v3;
     * ```
     *
     * `GET_NUMBER_OF_REFERENCES_OF_SCRIPT_WITH_NAME_HASH` (0x2C83A9DA6BFFC4F9)
     */
    static getNumberOfReferencesOfScriptWithNameHash(scriptHash: number | string): number;
    /**
     * `GET_HASH_OF_THIS_SCRIPT_NAME` (0x8A1C8B1738FFE87E)
     */
    static get hashOfThisScriptName(): number;
    /**
     * Returns if a script has been loaded into the game. Used to see if a script was loaded after requesting.
     *
     * `HAS_SCRIPT_LOADED` (0xE6CC9F3BA0FB9EF1)
     */
    static hasScriptLoaded(scriptName: string): boolean;
    /**
     * `HAS_SCRIPT_WITH_NAME_HASH_LOADED` (0x5F0F0C783EB16C04)
     */
    static hasScriptWithNameHashLoaded(scriptHash: number | string): boolean;
    /**
     * `GET_ID_OF_THIS_THREAD` (0xC30338E8088E2E21)
     */
    static get idOfThisThread(): number;
    /**
     * `IS_THREAD_ACTIVE` (0x46E9AE36D8FA6417)
     */
    static isThreadActive(threadId: number): boolean;
    /**
     * Updates the display of the MP/SP loading buttons, and locks the state so that other options are not displayed or changed. This can only be done once.
     *
     * `LOCK_LOADING_SCREEN_BUTTONS` (0xB1577667C3708F9B)
     */
    static lockLoadingScreenButtons(): void;
    /**
     * `GET_NO_LOADING_SCREEN` (0x18C1270EA7F199BC)
     */
    static get noLoadingScreen(): boolean;
    /**
     * `SET_NO_LOADING_SCREEN` (0x5262CC1995D07E09)
     */
    static set noLoadingScreen(toggle: boolean);
    /**
     * `REQUEST_SCRIPT` (0x6EB5F71AA68F2E8E)
     */
    static requestScript(scriptName: string): void;
    /**
     * ```
     * formerly _REQUEST_STREAMED_SCRIPT
     * ```
     *
     * `REQUEST_SCRIPT_WITH_NAME_HASH` (0xD62A67D26D9653E6)
     */
    static requestScriptWithNameHash(scriptHash: number | string): void;
    /**
     * `SET_SCRIPT_AS_NO_LONGER_NEEDED` (0xC90D2DCACD56184C)
     */
    static setScriptAsNoLongerNeeded(scriptName: string): void;
    /**
     * `SET_SCRIPT_WITH_NAME_HASH_AS_NO_LONGER_NEEDED` (0xC5BC038960E9DB27)
     */
    static setScriptWithNameHashAsNoLongerNeeded(scriptHash: number | string): void;
    /**
     * `SHUTDOWN_LOADING_SCREEN` (0x078EBE9809CCD637)
     */
    static shutdownLoadingScreen(): void;
    /**
     * `TERMINATE_THIS_THREAD` (0x1090044AD1DA76FA)
     */
    static terminateThisThread(): void;
    /**
     * `TERMINATE_THREAD` (0xC8B189ED9138BCD4)
     */
    static terminateThread(threadId: number): void;
    /**
     * `GET_THIS_SCRIPT_NAME` (0x442E0A7EDE4A738A)
     */
    static get thisScriptName(): string;
    /**
     * ```
     * If the function returns 0, the end of the iteration has been reached.
     * ```
     *
     * `SCRIPT_THREAD_ITERATOR_GET_NEXT_THREAD_ID` (0x30B4FA1C82DD4B9F)
     */
    static threadIteratorGetNextThreadId(): number;
    /**
     * Starts a new iteration of the current threads.
     * Call this first, then SCRIPT_THREAD_ITERATOR_GET_NEXT_THREAD_ID (0x30B4FA1C82DD4B9F)
     *
     * `SCRIPT_THREAD_ITERATOR_RESET` (0xDADFADA5A20143A8)
     */
    static threadIteratorReset(): void;
    /**
     * ```
     * eventGroup: 0 = SCRIPT_EVENT_QUEUE_AI (CEventGroupScriptAI), 1 = SCRIPT_EVENT_QUEUE_NETWORK (CEventGroupScriptNetwork)
     * Note: eventDataSize is NOT the size in bytes, it is the size determined by the SIZE_OF operator (RAGE Script operator, not C/C++ sizeof). That is, the size in bytes divided by 8 (script variables are always 8-byte aligned!).
     * playerBits (also known as playersToBroadcastTo) is a bitset that indicates which players this event should be sent to. In order to send the event to specific players only, use (1 << playerIndex). Set all bits if it should be broadcast to all players.
     * ```
     *
     * `TRIGGER_SCRIPT_EVENT` (0x5AE99C571D5BBE5D)
     */
    static triggerScriptEvent(eventGroup: number, eventDataSize: number, playerBits: number): number;
    /**
     * ```
     * See TRIGGER_SCRIPT_EVENT
     * ```
     *
     * `TRIGGER_SCRIPT_EVENT_2` (0xA40CC53DF8E50837)
     */
    static triggerScriptEvent2(eventGroup: number, eventDataSize: number, playerBits: number): number;
    /**
     * REQUEST_SCRIPT + HAS_SCRIPT_LOADED
     *
     * `REQUEST_SCRIPT` (0x6EB5F71AA68F2E8E)
     */
    static loadScriptAsync(scriptName: string, timeoutMs?: number): Promise<string>;
    /**
     * REQUEST_SCRIPT_WITH_NAME_HASH + HAS_SCRIPT_WITH_NAME_HASH_LOADED
     *
     * `REQUEST_SCRIPT_WITH_NAME_HASH` (0xD62A67D26D9653E6)
     */
    static loadScriptWithNameHashAsync(scriptHash: number | string, timeoutMs?: number): Promise<number>;
}
