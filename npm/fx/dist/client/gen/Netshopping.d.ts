export declare class Netshopping {
    private constructor();
    /**
     * `NET_GAMESERVER_BASKET_ADD_ITEM` (0xF30980718C8ED876)
     */
    static basketAddItem(quantity: number): [result: boolean, itemData: number];
    /**
     * `NET_GAMESERVER_BASKET_APPLY_SERVER_DATA` (0xE1A0450ED46A7812)
     */
    static basketApplyServerData(p0: number, p1: number): [result: boolean, p1: number];
    /**
     * ```
     * NativeDB Introduced: v372
     * ```
     *
     * `NET_GAMESERVER_BASKET_DELETE` (0xFA336E7F40C0A0D0)
     */
    static basketDelete(): boolean;
    /**
     * `NET_GAMESERVER_BASKET_END` (0xA65568121DF2EA26)
     */
    static basketEnd(): boolean;
    /**
     * `NET_GAMESERVER_BASKET_IS_FULL` (0x27F76CC6C55AD30E)
     */
    static basketIsFull(): boolean;
    /**
     * `NET_GAMESERVER_BASKET_START` (0x279F08B1A4B29B7E)
     */
    static basketStart(categoryHash: number | string, actionHash: number | string, flags: number): [result: boolean, transactionId: number];
    /**
     * `NET_GAMESERVER_BEGIN_SERVICE` (0x3C5FD37B5499582E)
     */
    static beginService(categoryHash: number | string, itemHash: number | string, actionTypeHash: number | string, value: number, flags: number): [result: boolean, transactionId: number];
    /**
     * `NET_GAMESERVER_CATALOG_IS_READY` (0x3C4487461E9B0DCB)
     */
    static catalogIsReady(): boolean;
    /**
     * `NET_GAMESERVER_CATALOG_ITEM_EXISTS` (0xBD4D7EAF8A30F637)
     */
    static catalogItemExists(name: string): boolean;
    /**
     * `NET_GAMESERVER_CATALOG_ITEM_EXISTS_HASH` (0x247F0F73A182EA0B)
     */
    static catalogItemExistsHash(hash: number | string): boolean;
    /**
     * `NET_GAMESERVER_CHECKOUT_START` (0x39BE7CEA8D9CC8E6)
     */
    static checkoutStart(transactionId: number): boolean;
    /**
     * `NET_GAMESERVER_DELETE_CHARACTER_SLOT` (0x51F1A8E48C3D2F6D)
     */
    static deleteCharacterSlot(slot: number, transfer: boolean, reason: number | string): boolean;
    /**
     * `NET_GAMESERVER_DELETE_CHARACTER_SLOT_GET_STATUS` (0x0A6D923DFFC9BD89)
     */
    static deleteCharacterSlotGetStatus(): number;
    /**
     * `NET_GAMESERVER_DELETE_SET_TELEMETRY_NONCE_SEED` (0x112CEF1615A1139F)
     */
    static deleteSetTelemetryNonceSeed(): boolean;
    /**
     * `NET_GAMESERVER_END_SERVICE` (0xE2A99A9B524BEFFF)
     */
    static endService(transactionId: number): boolean;
    /**
     * ```
     * Note: only one of the arguments can be set to true at a time
     * ```
     *
     * `NET_GAMESERVER_GET_BALANCE` (0x35A1B3E1D1315CFA)
     */
    static getBalance(inventory: boolean, playerbalance: boolean): boolean;
    /**
     * `NET_GAMESERVER_GET_CATALOG_STATE` (0xCF38DAFBB49EDE5E)
     */
    static getCatalogState(state: number): [result: boolean, state: number];
    /**
     * ```
     * bool is always true in game scripts
     * ```
     *
     * `NET_GAMESERVER_GET_PRICE` (0xC27009422FCCA88D)
     */
    static getPrice(itemHash: number | string, categoryHash: number | string, p2: boolean): number;
    /**
     * `NET_GAMESERVER_GET_TRANSACTION_MANAGER_DATA` (0x897433D292B44130)
     */
    static getTransactionManagerData(): [result: boolean, p0: number, p1: boolean];
    /**
     * `NET_GAMESERVER_IS_CATALOG_VALID` (0x2B949A1E6AEC8F6A)
     */
    static get isCatalogValid(): boolean;
    /**
     * `NET_GAMESERVER_IS_SESSION_REFRESH_PENDING` (0x810E8431C0614BF9)
     */
    static get isSessionRefreshPending(): boolean;
    /**
     * `NET_GAMESERVER_IS_SESSION_VALID` (0xB24F0944DA203D9E)
     */
    static isSessionValid(charSlot: number): boolean;
    /**
     * `NET_GAMESERVER_SESSION_APPLY_RECEIVED_DATA` (0x2F41D51BA3BCD1F1)
     */
    static sessionApplyReceivedData(charSlot: number): boolean;
    /**
     * `NET_GAMESERVER_SET_TELEMETRY_NONCE_SEED` (0x9507D4271988E1AE)
     */
    static setTelemetryNonceSeed(p0: number): boolean;
    /**
     * `NET_GAMESERVER_START_SESSION` (0xA135AC892A58FC07)
     */
    static startSession(charSlot: number): boolean;
    /**
     * `NET_GAMESERVER_TRANSFER_BANK_TO_WALLET` (0xD47A2C1BA117471D)
     */
    static transferBankToWallet(charSlot: number, amount: number): boolean;
    /**
     * ```
     * Same as 0x350AA5EBC03D3BD2
     * ```
     *
     * `NET_GAMESERVER_TRANSFER_CASH_GET_STATUS` (0x23789E777D14CE44)
     */
    static transferCashGetStatus(): number;
    /**
     * ```
     * Same as 0x23789E777D14CE44
     * ```
     *
     * `NET_GAMESERVER_TRANSFER_CASH_GET_STATUS_2` (0x350AA5EBC03D3BD2)
     */
    static transferCashGetStatus2(): number;
    /**
     * ```
     * Used to be NETWORK_SHOP_CASH_TRANSFER_SET_TELEMETRY_NONCE_SEED
     * ```
     *
     * `NET_GAMESERVER_TRANSFER_CASH_SET_TELEMETRY_NONCE_SEED` (0x498C1E05CE5F7877)
     */
    static transferCashSetTelemetryNonceSeed(): boolean;
    /**
     * `NET_GAMESERVER_TRANSFER_WALLET_TO_BANK` (0xC2F7FE5309181C7D)
     */
    static transferWalletToBank(charSlot: number, amount: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NET_GAMESERVER_USE_SERVER_TRANSACTIONS` (0x7D2708796355B20B)
     */
    static useServerTransactions(): boolean;
}
