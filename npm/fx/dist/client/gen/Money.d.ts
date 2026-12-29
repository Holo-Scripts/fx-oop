import { type ModelLike } from "../../shared/model.js";
import { Player } from "./Player.js";
export declare class Money {
    private constructor();
    /**
     * ```
     * p1 = 0 (always)
     * p2 = 1 (always)
     * ```
     *
     * `NETWORK_BUY_AIRSTRIKE` (0x763B4BD305338F19)
     */
    static buyAirstrike(cost: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_BUY_BACKUP_GANG` (0xA3EDDAA42411D3B9)
     */
    static buyBackupGang(p0: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * ```
     * p1 is just an assumption. p2 was false and p3 was true.
     * ```
     *
     * `NETWORK_BUY_BOUNTY` (0x7B718E197453F2D9)
     */
    static buyBounty(amount: number, victim: Player | number, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_BUY_CONTRABAND` (0x30FD873ECE50E9F6)
     */
    static buyContraband(p0: number, p1: number, p2: number | string, p3: boolean, p4: boolean): void;
    /**
     * ```
     * The first parameter is the amount spent which is store in a global when this native is called. The global returns 10. Which is the price for both rides.
     * The last 3 parameters are,
     * 2,0,1 in the am_ferriswheel.c
     * 1,0,1 in the am_rollercoaster.c
     * ```
     *
     * `NETWORK_BUY_FAIRGROUND_RIDE` (0x8A7B3952DD64D2B5)
     */
    static buyFairgroundRide(amountSpent: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_BUY_HEALTHCARE` (0xD9B067E55253E3DD)
     */
    static buyHealthcare(cost: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * p1 = 0 (always)
     * p2 = 1 (always)
     * ```
     *
     * `NETWORK_BUY_HELI_STRIKE` (0x81AA4610E3FD3A69)
     */
    static buyHeliStrike(cost: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_BUY_ITEM` (0xF0077C797F66A355)
     */
    static buyItem(amount: number, item: number | string, p2: number, p3: number, p4: boolean, item_name: string, p6: number, p7: number, p8: number, p9: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_BUY_LOTTERY_TICKET` (0xD987F2489969668C)
     */
    static buyLotteryTicket(p0: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_BUY_PROPERTY` (0x650A08A280870AF6)
     */
    static buyProperty(propertyCost: number, propertyName: number | string, p2: boolean, p3: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_BUY_SMOKES` (0x75AF80E61248EEBD)
     */
    static buySmokes(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_CAN_BET` (0x3A54E33660DED67F)
     */
    static canBet(amount: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_CAN_BUY_LOTTERY_TICKET` (0xC62DD18375C99130)
     */
    static canBuyLotteryTicket(cost: number): boolean;
    /**
     * ```
     * NativeDB Added Parameter 1: int p0
     * NativeDB Added Parameter 2: int p1
     * NativeDB Added Parameter 3: int amount
     * NativeDB Added Parameter 4: int* p3
     * ```
     *
     * `CAN_PAY_GOON` (0x9777734DAD16992F)
     */
    static get canPayGoon(): boolean;
    /**
     * `NETWORK_CAN_RECEIVE_PLAYER_CASH` (0x5D17BE59D2123284)
     */
    static canReceivePlayerCash(p0: number, p1: number, p2: number, p3: number): boolean;
    /**
     * `NETWORK_CAN_SHARE_JOB_CASH` (0x1C2473301B1C66BA)
     */
    static get canShareJobCash(): boolean;
    /**
     * ```
     * NativeDB Added Parameter 6: Any p5
     * ```
     *
     * `NETWORK_CAN_SPEND_MONEY` (0xAB3CAA6B422164DA)
     */
    static canSpendMoney(p0: number, p1: boolean, p2: boolean, p3: boolean, p4: number): boolean;
    /**
     * ```
     * NETWORK_CAN_R??? or NETWORK_CAN_S???
     * ```
     *
     * ```
     * NativeDB Added Parameter 7: Any p6
     * ```
     *
     * `NETWORK_CAN_SPEND_MONEY_2` (0x7303E27CC6532080)
     */
    static canSpendMoney2(p0: number, p1: boolean, p2: boolean, p3: boolean, p5: number): [result: boolean, p4: number];
    /**
     * NETWORK_C\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_CASINO_CAN_GAMBLE` (0xF62F6D9528358FE4)
     */
    static casinoCanGamble(p0: number): boolean;
    /**
     * Same as 0x8968D4D8C6C40C11.
     * NETWORK_C\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_CASINO_CAN_PURCHASE_CHIPS_WITH_PVC` (0x394DCDB9E836B7A9)
     */
    static casinoCanPurchaseChipsWithPvc(): boolean;
    /**
     * Same as 0x394DCDB9E836B7A9.
     * NETWORK_C\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_CASINO_CAN_PURCHASE_CHIPS_WITH_PVC_2` (0x8968D4D8C6C40C11)
     */
    static casinoCanPurchaseChipsWithPvc2(): boolean;
    /**
     * GTAO_CASINO_HOUSE
     * GTAO_CASINO_INSIDETRACK
     * GTAO_CASINO_LUCKYWHEEL
     * GTAO_CASINO_BLACKJACK
     * GTAO_CASINO_ROULETTE
     * GTAO_CASINO_SLOTS
     * GTAO_CASINO_PURCHASE_CHIPS
     * NETWORK_C\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_CASINO_CAN_USE_GAMBLING_TYPE` (0x158C16F5E4CF41F8)
     */
    static casinoCanUseGamblingType(hash: number | string): boolean;
    /**
     * NETWORK_C\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_CASINO_PURCHASE_CHIPS` (0x3BD101471C7F9EEC)
     */
    static casinoPurchaseChips(p0: number, p1: number): boolean;
    /**
     * NETWORK_C\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_CASINO_SELL_CHIPS` (0xED44897CB336F480)
     */
    static casinoSellChips(p0: number, p1: number): boolean;
    /**
     * `NETWORK_CLEAR_CHARACTER_WALLET` (0xA921DED15FDF28F5)
     */
    static clearCharacterWallet(characterSlot: number): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_DEDUCT_CASH` (0x18B7AE224B087E26)
     */
    static deductCash(amount: number, p1: string, p2: string, p3: boolean, p4: boolean, p5: boolean): void;
    /**
     * ```
     * Note the 2nd parameters are always 1, 0. I have a feeling it deals with your money, wallet, bank. So when you delete the character it of course wipes the wallet cash at that time. So if that was the case, it would be eg, NETWORK_DELETE_CHARACTER(characterIndex, deleteWalletCash, deleteBankCash);
     * ```
     *
     * `NETWORK_DELETE_CHARACTER` (0x05A50AF38947EB8D)
     */
    static deleteCharacter(characterSlot: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * Does nothing and always returns false.
     * ```
     *
     * `DEPOSIT_VC` (0xE260E0BB9CD995AC)
     */
    static depositVc(amount: number): boolean;
    /**
     * `NETWORK_EARN_BOSS` (0x08B0CA7A6AB3AC32)
     */
    static earnBoss(p0: number, p1: number, p2: number): void;
    /**
     * `NETWORK_EARN_BOSS_AGENCY` (0x0CB1BE0633C024A8)
     */
    static earnBossAgency(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_BOUNTY_HUNTER_REWARD` (0xF6B170F9A02E9E87)
     */
    static earnBountyHunterReward(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `NETWORK_EARN_CASINO_HEIST` (0x72E7C7B9615FA3C3)
     */
    static earnCasinoHeist(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `NETWORK_EARN_CASINO_HEIST_BONUS` (0x3EC7471E6909798A)
     */
    static earnCasinoHeistBonus(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `NETWORK_EARN_COLLECTABLE_COMPLETED_COLLECTION` (0x5C9B198AF5A54FA6)
     */
    static earnCollectableCompletedCollection(amount: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_FMBB_WAGE_BONUS` (0xFFFBA1B1F7C0B6F4)
     */
    static earnFmbbWageBonus(p0: number): void;
    /**
     * ```
     * DSPORT
     * ```
     *
     * `NETWORK_EARN_FROM_AI_TARGET_KILL` (0x515B4A22E4D3C6D7)
     */
    static earnFromAiTargetKill(p0: number, p1: number): void;
    /**
     * ```
     * Example for p1: "AM_DISTRACT_COPS"
     * ```
     *
     * `NETWORK_EARN_FROM_AMBIENT_JOB` (0xFB6DB092FBAE29E6)
     */
    static earnFromAmbientJob(p0: number, p1: string, p2: number): number;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_ARENA_CAREER_PROGRESSION` (0x0F99F70C61F14619)
     */
    static earnFromArenaCareerProgression(amount: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_ARENA_SKILL_LEVEL_PROGRESSION` (0xE08256F972C7BB2C)
     */
    static earnFromArenaSkillLevelProgression(amount: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_ARENA_WAR` (0x631F1CB8FB4130AA)
     */
    static earnFromArenaWar(amount: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * For the money bags that drop a max of $40,000. Often called 40k bags.
     * Most likely NETWORK_EARN_FROM_ROB***
     * ```
     *
     * `NETWORK_EARN_FROM_ARMOUR_TRUCK` (0xF514621E8EA463D0)
     */
    static earnFromArmourTruck(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_ASSASSINATE_TARGET_KILLED` (0xFA700D8A9905F78A)
     */
    static earnFromAssassinateTargetKilled(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_ASSASSINATE_TARGET_KILLED_2` (0x5E7AE8AABE8B7C0D)
     */
    static earnFromAssassinateTargetKilled2(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_AUTOSHOP_BUSINESS` (0x36A7FD5A7194B03E)
     */
    static earnFromAutoshopBusiness(p0: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_AUTOSHOP_INCOME` (0xC66D1CF99ED7FE25)
     */
    static earnFromAutoshopIncome(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_BB_EVENT_BONUS` (0xFDD8D2440DAF1590)
     */
    static earnFromBbEventBonus(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_BB_EVENT_CARGO` (0xA82959062361B259)
     */
    static earnFromBbEventCargo(amount: number): void;
    /**
     * `NETWORK_EARN_FROM_BEND_JOB` (0x61326EE6DF15B0CA)
     */
    static earnFromBendJob(amount: number, heistHash: string): void;
    /**
     * `NETWORK_EARN_FROM_BETTING` (0x827A5BA1A44ACA6D)
     */
    static earnFromBetting(amount: number, p1: string): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_EARN_FROM_BIKER_INCOME` (0x71BEC32FA466E105)
     */
    static earnFromBikerIncome(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_EARN_FROM_BIKE_SHOP_BUSINESS` (0x2C5809EB9DF57257)
     */
    static earnFromBikeShopBusiness(p0: number, p1: number): void;
    /**
     * `NETWORK_EARN_FROM_BOUNTY` (0x131BB5DA15453ACF)
     */
    static earnFromBounty(amount: number, p3: number): [networkHandle: number, p2: number];
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_FROM_BUSINESS_BATTLE` (0x42FCE14F50F27291)
     */
    static earnFromBusinessBattle(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_FROM_BUSINESS_HUB_SELL` (0x0B39CF0D53F1C883)
     */
    static earnFromBusinessHubSell(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_EARN_FROM_BUSINESS_HUB_SOURCE` (0x59498BC8B1C8B15C)
     */
    static earnFromBusinessHubSource(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_EARN_FROM_BUSINESS_PRODUCT` (0x8586789730B10CAF)
     */
    static earnFromBusinessProduct(amount: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_CARCLUB_MEMBERSHIP` (0xBC6227792A188E2E)
     */
    static earnFromCarclubMembership(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_CASHING_OUT` (0xEFE9C9A1651B81E6)
     */
    static earnFromCashingOut(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_CASINO_AWARD` (0x973A9781A34F8DEB)
     */
    static earnFromCasinoAward(amount: number, hash: number | string): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_CASINO_MISSION_PARTICIPATION` (0x09E8F18641BE2575)
     */
    static earnFromCasinoMissionParticipation(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_CASINO_MISSION_REWARD` (0x566FD402B25787DE)
     */
    static earnFromCasinoMissionReward(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_CASINO_STORY_MISSION_REWARD` (0xAC95ED552157E092)
     */
    static earnFromCasinoStoryMissionReward(amount: number): void;
    /**
     * `NETWORK_EARN_FROM_CHALLENGE_WIN` (0x2B171E6B2F64D8DF)
     */
    static earnFromChallengeWin(p0: number, p2: boolean): number;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_FROM_CLUB_MANAGEMENT_PARTICIPATION` (0xA75EAC69F59E96E7)
     */
    static earnFromClubManagementParticipation(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_COLLECTABLES_ACTION_FIGURES` (0x5517F90043466049)
     */
    static earnFromCollectablesActionFigures(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_COLLECTION_ITEM` (0x84FF63BD4966F33D)
     */
    static earnFromCollectionItem(amount: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_COMPLETE_COLLECTION` (0x83AD64F53F4E9483)
     */
    static earnFromCompleteCollection(amount: number): void;
    /**
     * `NETWORK_EARN_FROM_CONTRABAND` (0xECA658CE2A4E5A72)
     */
    static earnFromContraband(amount: number, p1: number): void;
    /**
     * `NETWORK_EARN_FROM_CRATE_DROP` (0xB1CC1B9EC3007A2A)
     */
    static earnFromCrateDrop(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_CRIMINAL_MASTERMIND_BONUS` (0xFA009A62990671D4)
     */
    static earnFromCriminalMastermindBonus(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_DAILY_OBJECTIVE_EVENT` (0x5128DF14A5BB86FC)
     */
    static earnFromDailyObjectiveEvent(amount: number): void;
    /**
     * `NETWORK_EARN_FROM_DAILY_OBJECTIVES` (0x6EA318C91C1A8786)
     */
    static earnFromDailyObjectives(p0: number, p1: string, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_DAR_CHALLENGE` (0xCAC672087B4A24AB)
     */
    static earnFromDarChallenge(amount: number, p1: number): void;
    /**
     * `NETWORK_EARN_FROM_DESTROYING_CONTRABAND` (0x84C0116D012E8FC2)
     */
    static earnFromDestroyingContraband(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_DOOMSDAY_FINALE_BONUS` (0x128A747F4A230952)
     */
    static earnFromDoomsdayFinaleBonus(amount: number, vehicleHash: number | string): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_FROM_FMBB_BOSS_WORK` (0x1FDA0AA679C9919B)
     */
    static earnFromFmbbBossWork(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_FROM_FMBB_PHONECALL_MISSION` (0xC5156361F26E2212)
     */
    static earnFromFmbbPhonecallMission(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_GANGOPS_AWARDS` (0xA9A31475F530DFDA)
     */
    static earnFromGangopsAwards(amount: number, unk: string, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_GANGOPS_ELITE` (0x2597A0D4A4FC2C77)
     */
    static earnFromGangopsElite(amount: number, unk: string, actIndex: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_GANGOPS_JOBS_FINALE` (0x1C121FC9545E0D52)
     */
    static earnFromGangopsJobsFinale(amount: number, unk: string): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_GANGOPS_JOBS_PREP_PARTICIPATION` (0xED26584F6BDCBBFD)
     */
    static earnFromGangopsJobsPrepParticipation(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_GANGOPS_JOBS_SETUP` (0xA9160796D47A2CF8)
     */
    static earnFromGangopsJobsSetup(amount: number, unk: string): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_GANGOPS_WAGES` (0x2DCB19ABAB0380A8)
     */
    static earnFromGangopsWages(amount: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_GANGOPS_WAGES_BONUS` (0x15BB2A5C757EB91F)
     */
    static earnFromGangopsWagesBonus(amount: number, p1: number): void;
    /**
     * `NETWORK_EARN_FROM_GANG_PICKUP` (0xA03D4ACE0A3284CE)
     */
    static earnFromGangPickup(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_EARN_FROM_HACKER_TRUCK_MISSION` (0xE8815FE993896AD3)
     */
    static earnFromHackerTruckMission(p0: number, amount: number, p2: number, p3: number): void;
    /**
     * `NETWORK_EARN_FROM_HOLDUPS` (0x45B8154E077D9E4D)
     */
    static earnFromHoldups(amount: number): void;
    /**
     * `NETWORK_EARN_FROM_IMPORT_EXPORT` (0xF92A014A634442D6)
     */
    static earnFromImportExport(amount: number, modelHash: ModelLike): void;
    /**
     * `NETWORK_EARN_FROM_JOB` (0xB2CC4836834E8A98)
     */
    static earnFromJob(amount: number, p1: string): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_EARN_FROM_JOB_BONUS` (0x6816FB4416760775)
     */
    static earnFromJobBonus(p0: number): [p1: number, p2: number];
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_JOB_X2` (0xDEBBF584665411D0)
     */
    static earnFromJobX2(amount: number, p1: string): void;
    /**
     * `NETWORK_EARN_FROM_NOT_BADSPORT` (0x4337511FA8221D36)
     */
    static earnFromNotBadsport(amount: number): void;
    /**
     * `NETWORK_EARN_FROM_PERSONAL_VEHICLE` (0x3F4D00167E41E0AD)
     */
    static earnFromPersonalVehicle(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number): void;
    /**
     * `NETWORK_EARN_FROM_PICKUP` (0xED1517D3AF17C698)
     */
    static earnFromPickup(amount: number): void;
    /**
     * `NETWORK_EARN_FROM_PREMIUM_JOB` (0xC8407624CEF2354B)
     */
    static earnFromPremiumJob(amount: number, p1: string): void;
    /**
     * `NETWORK_EARN_FROM_PROPERTY` (0x849648349D77F5C5)
     */
    static earnFromProperty(amount: number, propertyName: number | string): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_RC_TIME_TRIAL` (0xDFF49EE984E7AAE8)
     */
    static earnFromRcTimeTrial(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_RDR_BONUS` (0x7A5349B773584675)
     */
    static earnFromRdrBonus(amount: number, p1: number): void;
    /**
     * `NETWORK_EARN_FROM_ROCKSTAR` (0x02CE1D6AC0FC73EA)
     */
    static earnFromRockstar(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_SELL_BASE` (0x0E1E2FF3F4EC11AA)
     */
    static earnFromSellBase(amount: number, baseNameHash: number | string): void;
    /**
     * `NETWORK_EARN_FROM_SELL_BUNKER` (0x9251B6ABF2D0A5B4)
     */
    static earnFromSellBunker(amount: number, bunkerHash: number | string): void;
    /**
     * ```
     * NativeDB Added Parameter 2: Any p1
     * NativeDB Added Parameter 3: Any p2
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_SELLING_VEHICLE` (0x8BCB27A057DF7B7F)
     */
    static earnFromSellingVehicle(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_EARN_FROM_SIGHTSEEING` (0x45087AE480B233AC)
     */
    static earnFromSightseeing(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `NETWORK_EARN_FROM_SMUGGLING` (0xDEE612F2D71B0308)
     */
    static earnFromSmuggling(amount: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_EARN_FROM_SPIN_THE_WHEEL_CASH` (0x676C48776CACBB5A)
     */
    static earnFromSpinTheWheelCash(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_FROM_TARGET_REFUND` (0x5B669CF2299A271F)
     */
    static earnFromTargetRefund(amount: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_EARN_FROM_TIME_TRIAL_WIN` (0x0819DB99FD2FBBD8)
     */
    static earnFromTimeTrialWin(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_TUNER_AWARD` (0xB846F547D3792DF6)
     */
    static earnFromTunerAward(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_TUNER_FINALE` (0xBCB266247193AC61)
     */
    static earnFromTunerFinale(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_UPGRADE_AUTOSHOP_LOCATION` (0xC10322A8D3E061EE)
     */
    static earnFromUpgradeAutoshopLocation(p0: number, p1: number): void;
    /**
     * `NETWORK_EARN_FROM_VEHICLE` (0xB539BD8A4C1EECF8)
     */
    static earnFromVehicle(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_VEHICLE_AUTOSHOP` (0x533073E8A596008C)
     */
    static earnFromVehicleAutoshop(p0: number, p1: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_EARN_FROM_VEHICLE_AUTOSHOP_BONUS` (0xFE65AFE7308E32B2)
     */
    static earnFromVehicleAutoshopBonus(p0: number): void;
    /**
     * `NETWORK_EARN_FROM_VEHICLE_EXPORT` (0xEDEAD9A91EC768B3)
     */
    static earnFromVehicleExport(amount: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `NETWORK_EARN_FROM_WAGE_PAYMENT` (0x35F8DA0E8A31EF1B)
     */
    static earnFromWagePayment(amount: number): void;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `NETWORK_EARN_FROM_WAGE_PAYMENT_BONUS` (0x005ACA7100BD101D)
     */
    static earnFromWagePaymentBonus(amount: number): void;
    /**
     * ```
     * NativeDB Added Parameter 1: int amount
     * NativeDB Added Parameter 2: int id
     * ```
     *
     * `NETWORK_EARN_FROM_WAREHOUSE` (0x3E4ADAFF1830F146)
     */
    static earnFromWarehouse(): void;
    /**
     * `NETWORK_EARN_GOON` (0xCDA1C62BE2777802)
     */
    static earnGoon(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `NETWORK_EARN_ISLAND_HEIST` (0xD21D111C46BA9F15)
     */
    static earnIslandHeist(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_JOB_BONUS_FIRST_TIME_BONUS` (0x11B0A20C493F7E36)
     */
    static earnJobBonusFirstTimeBonus(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_EARN_JOB_BONUS_HEIST_AWARD` (0x9D4FDBB035229669)
     */
    static earnJobBonusHeistAward(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_EVC_BALANCE` (0x5D1E75F91C07DEE5)
     */
    static get evcBalance(): number;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_STRING_WALLET_BALANCE` (0xF9B10B529DCFB33B)
     */
    static getStringWalletBalance(characterSlot: number): string;
    /**
     * ```
     * Returns true if bank balance >= amount.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_VC_BANK_BALANCE_IS_NOT_LESS_THAN` (0xA31FD6A0865B6D14)
     */
    static getVcBankBalanceIsNotLessThan(amount: number): boolean;
    /**
     * ```
     * Returns true if bank balance + wallet balance >= amount.
     * ```
     *
     * `NETWORK_GET_VC_BANK_WALLET_BALANCE_IS_NOT_LESS_THAN` (0xDC18531D7019A535)
     */
    static getVcBankWalletBalanceIsNotLessThan(amount: number, characterSlot: number): boolean;
    /**
     * `NETWORK_GET_VC_WALLET_BALANCE` (0xA40F9C2623F6A8B5)
     */
    static getVcWalletBalance(characterSlot: number): number;
    /**
     * ```
     * Returns true if wallet balance >= amount.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_VC_WALLET_BALANCE_IS_NOT_LESS_THAN` (0xED5AB8860415BABA)
     */
    static getVcWalletBalanceIsNotLessThan(amount: number, characterSlot: number): boolean;
    /**
     * `NETWORK_GIVE_PLAYER_JOBSHARE_CASH` (0xFB18DF9CB95E0105)
     */
    static givePlayerJobshareCash(amount: number, networkHandle: number): number;
    /**
     * `NETWORK_INITIALIZE_CASH` (0x3DA5ECD1A56CBA6D)
     */
    static initializeCash(wallet: number, bank: number): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_IS_HIGH_EARNER` (0xFB2456B2040A6A67)
     */
    static get isHighEarner(): boolean;
    /**
     * `NETWORK_MANUAL_DELETE_CHARACTER` (0x821418C727FCACD7)
     */
    static manualDeleteCharacter(characterSlot: number): void;
    /**
     * `NETWORK_MONEY_CAN_BET` (0x81404F3DC124FE5B)
     */
    static moneyCanBet(amount: number, p1: boolean, p2: boolean): boolean;
    /**
     * `NETWORK_PAY_EMPLOYEE_WAGE` (0x5FD5ED82CBBE9989)
     */
    static payEmployeeWage(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_PAY_MATCH_ENTRY_FEE` (0x9346E14F2AF74D46)
     */
    static payMatchEntryFee(amount: number, matchId: string, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_PAY_UTILITY_BILL` (0xAFE08B35EC0C9EAE)
     */
    static payUtilityBill(amount: number, p1: boolean, p2: boolean): void;
    /**
     * `PROCESS_CASH_GIFT` (0x20194D48EAEC9A41)
     */
    static processCashGift(p2: string): [result: string, p0: number, p1: number];
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_PVC_BALANCE` (0x4F54F3B6C202FB4E)
     */
    static get pvcBalance(): number;
    /**
     * ```
     * Same as 0xEA560AC9EEB1E19B.
     * ```
     *
     * ```
     * Same as 0xEA560AC9EEB1E19B.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_PVC_TRANSFER_BALANCE` (0x13A8DE2FD77D04F3)
     */
    static get pvcTransferBalance(): number;
    /**
     * `NETWORK_RECEIVE_PLAYER_JOBSHARE_CASH` (0x56A3B51944C50598)
     */
    static receivePlayerJobshareCash(value: number, networkHandle: number): number;
    /**
     * ```
     * index
     * -------
     * See function sub_1005 in am_boat_taxi.ysc
     * context
     * ----------
     * "BACKUP_VAGOS"
     * "BACKUP_LOST"
     * "BACKUP_FAMILIES"
     * "HIRE_MUGGER"
     * "HIRE_MERCENARY"
     * "BUY_CARDROPOFF"
     * "HELI_PICKUP"
     * "BOAT_PICKUP"
     * "CLEAR_WANTED"
     * "HEAD_2_HEAD"
     * "CHALLENGE"
     * "SHARE_LAST_JOB"
     * "DEFAULT"
     * reason
     * ---------
     * "NOTREACHTARGET"
     * "TARGET_ESCAPE"
     * "DELIVERY_FAIL"
     * "NOT_USED"
     * "TEAM_QUIT"
     * "SERVER_ERROR"
     * "RECEIVE_LJ_L"
     * "CHALLENGE_PLAYER_LEFT"
     * "DEFAULT"
     * unk
     * -----
     * Unknown bool value
     * ```
     *
     * `NETWORK_REFUND_CASH` (0xF9C812CD7C46E817)
     */
    static refundCash(index: number, context: string, reason: string, unk: boolean): void;
    /**
     * ```
     * Same as 0x13A8DE2FD77D04F3.
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_REMAINING_TRANSFER_BALANCE` (0xEA560AC9EEB1E19B)
     */
    static get remainingTransferBalance(): number;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_RIVAL_DELIVERY_COMPLETED` (0x1B882107C23A9022)
     */
    static rivalDeliveryCompleted(earnedMoney: number): void;
    /**
     * `NETWORK_SPENT_AMMO_DROP` (0xB162DC95C0A3317B)
     */
    static spentAmmoDrop(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `NETWORK_SPENT_ARCADE_GAME` (0xEAD3D81F2C3A1458)
     */
    static spentArcadeGame(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `NETWORK_SPENT_ARCADE_GENERIC` (0x43AA7FAC4E6D6687)
     */
    static spentArcadeGeneric(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_SPENT_ARENA_JOIN_SPECTATOR` (0x14EAEA58F93B55AF)
     */
    static spentArenaJoinSpectator(amount: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_SPENT_ARENA_PREMIUM` (0x619496D837EFD920)
     */
    static spentArenaPremium(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_SPENT_ARENA_SPECTATOR_BOX` (0x7049BF858601DC0F)
     */
    static spentArenaSpectatorBox(amount: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_SPENT_ARREST_BAIL` (0x812F5488B1B2A299)
     */
    static spentArrestBail(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_AUTOSHOP_MODIFICATIONS` (0x9BEA350D7C48061B)
     */
    static spentAutoshopModifications(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_AUTOSHOP_PROPERTY_UTILITY_FEE` (0xB40F96D6D252839B)
     */
    static spentAutoshopPropertyUtilityFee(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_BALLISTIC_EQUIPMENT` (0x5D97630A8A0EF123)
     */
    static spentBallisticEquipment(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_SPENT_BANK_INTEREST` (0xCA230C9682556CF1)
     */
    static spentBankInterest(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_BA_SERVICE` (0xD7CCCBA28C4ECAF0)
     */
    static spentBaService(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `NETWORK_SPENT_BEACH_PARTY_GENERIC` (0x54ABA22FA6371249)
     */
    static spentBeachPartyGeneric(p0: number): void;
    /**
     * `NETWORK_SPENT_BETTING` (0x1C436FD11FFA692F)
     */
    static spentBetting(amount: number, p1: number, matchId: string, p3: boolean, p4: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SPENT_BIKE_SHOP_MODIFY` (0x923AEA8E78F8DF0B)
     */
    static spentBikeShopModify(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_BOAT_PICKUP` (0x524EE43A37232C00)
     */
    static spentBoatPickup(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Added Parameter 1: int amount
     * NativeDB Added Parameter 2: BOOL p1
     * NativeDB Added Parameter 3: BOOL p2
     * ```
     *
     * `NETWORK_SPENT_BOSS` (0xFFBE02CD385356BD)
     */
    static spentBoss(): boolean;
    /**
     * `NETWORK_SPENT_BOUNTY` (0x29B260B84947DFCC)
     */
    static spentBounty(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_SPENT_BOUNTY_HUNTER_MISSION` (0x1BEA0CD93470BB1F)
     */
    static spentBountyHunterMission(amount: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_BULL_SHARK` (0xA6DD8458CE24012C)
     */
    static spentBullShark(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_BUSINESS` (0x0035BB914316F1E3)
     */
    static spentBusiness(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_SPENT_BUY_ARENA` (0x40D5DA9550B7CB46)
     */
    static spentBuyArena(amount: number, p1: boolean, p2: boolean, p3: string): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_BUY_AUTOSHOP` (0xEEB7E5D1FEB20869)
     */
    static spentBuyAutoshop(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_BUY_BASE` (0x4EA3F425C7744D21)
     */
    static spentBuyBase(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_BUY_BUNKER` (0x12D148D26538D0F9)
     */
    static spentBuyBunker(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_SPENT_BUY_CASINO` (0x34A6FC4D06C4DA0F)
     */
    static spentBuyCasino(amount: number, p1: boolean, p2: boolean, data: number): number;
    /**
     * `NETWORK_SPENT_BUY_OFFTHERADAR` (0xA628A745E2275C5D)
     */
    static spentBuyOfftheradar(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_BUY_PASSIVE_MODE` (0x6D3A430D1A809179)
     */
    static spentBuyPassiveMode(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_BUY_REVEAL_PLAYERS` (0x6E176F1B18BC0637)
     */
    static spentBuyRevealPlayers(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_BUY_TILTROTOR` (0x0CCE73BC7A11E885)
     */
    static spentBuyTiltrotor(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_BUY_TRUCK` (0xAC272C0AE01B4BD8)
     */
    static spentBuyTruck(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_BUY_WANTEDLEVEL` (0xE1B13771A843C4F6)
     */
    static spentBuyWantedlevel(p0: number, p2: boolean, p3: boolean): number;
    /**
     * `NETWORK_SPENT_CALL_PLAYER` (0xACDE7185B374177C)
     */
    static spentCallPlayer(p0: number, p2: boolean, p3: boolean): number;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_CARCLUB` (0x925227803A0EAA1B)
     */
    static spentCarclub(p0: number, p1: boolean, p2: boolean, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_CARCLUB_MEMBERSHIP` (0x1464E17207CD36E2)
     */
    static spentCarclubMembership(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_CARCLUB_TAKEOVER` (0xD1E46824E6FB92B5)
     */
    static spentCarclubTakeover(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SPENT_CARGO_SOURCING` (0x948705F6F9C50824)
     */
    static spentCargoSourcing(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * `NETWORK_SPENT_CARWASH` (0xEC03C719DB2F4306)
     */
    static spentCarwash(p0: number, p1: number, p2: number, p3: boolean, p4: boolean): void;
    /**
     * `NETWORK_SPENT_CASH_DROP` (0x289016EC778D60E0)
     */
    static spentCashDrop(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `NETWORK_SPENT_CASINO_CLUB_GENERIC` (0xC991C255AA6D90B2)
     */
    static spentCasinoClubGeneric(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_SPENT_CASINO_GENERIC` (0x88BF9B612B84D3C3)
     */
    static spentCasinoGeneric(amount: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `NETWORK_SPENT_CASINO_HEIST` (0xD30E8392F407C328)
     */
    static spentCasinoHeist(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number, p10: number): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `NETWORK_SPENT_CASINO_HEIST_SKIP_MISSION` (0x487009DD91D93429)
     */
    static spentCasinoHeistSkipMission(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_SPENT_CASINO_MEMBERSHIP` (0xFBBE0570EDF39D46)
     */
    static spentCasinoMembership(amount: number, p1: boolean, p2: boolean, p3: number): void;
    /**
     * `NETWORK_SPENT_CINEMA` (0x6B38ECB05A63A685)
     */
    static spentCinema(p0: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_EMPLOY_ASSASSINS` (0x5BBBD92186E1F1C5)
     */
    static spentEmployAssassins(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_FROM_BANK` (0xB9F7A469460E7A4A)
     */
    static spentFromBank(p0: number, p1: number, p2: number, p3: boolean): void;
    /**
     * `NETWORK_SPENT_FROM_ROCKSTAR` (0x6A445B64ED7ABEB5)
     */
    static spentFromRockstar(bank: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_GANGOPS_CANNON` (0x771ADB0E7635B7BF)
     */
    static spentGangopsCannon(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_GANGOPS_START_MISSION` (0xDA947AE8880D5C18)
     */
    static spentGangopsStartMission(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_GANGOPS_START_STRAND` (0xA19EC0786E326E06)
     */
    static spentGangopsStartStrand(type_: number, amount: number, p2: boolean, p3: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_GANGOPS_TRIP_SKIP` (0x5ECE6FD7B4EC8D6A)
     */
    static spentGangopsTripSkip(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SPENT_GUNRUNNING_CONTACT_SERVICE` (0x2CEB0E0BC2A77C05)
     */
    static spentGunrunningContactService(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `NETWORK_SPENT_HANGAR_STAFF_CHARGES` (0xB1F1346FD57685D7)
     */
    static spentHangarStaffCharges(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `NETWORK_SPENT_HANGAR_UTILITY_CHARGES` (0xB18AC2ECBB15CB6A)
     */
    static spentHangarUtilityCharges(amount: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_HELI_PICKUP` (0x7BF1D73DB2ECA492)
     */
    static spentHeliPickup(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_HIRE_MERCENARY` (0xE7B80E2BF9D80BD6)
     */
    static spentHireMercenary(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * Only used once in a script (am_contact_requests)
     * p1 = 0
     * p2 = 1
     * ```
     *
     * `NETWORK_SPENT_HIRE_MUGGER` (0xE404BFB981665BF0)
     */
    static spentHireMugger(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_HOLDUPS` (0xD9B86B9872039763)
     */
    static spentHoldups(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_IM_ABILITY` (0x93AA4165CB67E925)
     */
    static spentImAbility(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_IMPORT_EXPORT_REPAIR` (0xC1952F3773BA18FE)
     */
    static spentImportExportRepair(p0: number, p1: number, p2: number): void;
    /**
     * `NETWORK_SPENT_IN_STRIPCLUB` (0xEE99784E4467689C)
     */
    static spentInStripclub(p0: number, p1: boolean, p2: number, p3: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `NETWORK_SPENT_ISLAND_HEIST` (0xE86689E5F82DE429)
     */
    static spentIslandHeist(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_SPENT_JOB_SKIP` (0x28F174A67B8D0C2F)
     */
    static spentJobSkip(amount: number, matchId: string, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_SPENT_JUKEBOX` (0x5BCDE0F640C773D2)
     */
    static spentJukebox(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_SPENT_MAKE_IT_RAIN` (0xE5F5A060439C2F5D)
     */
    static spentMakeItRain(amount: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_MOVE_YACHT` (0xE7DF4E0545DFB56E)
     */
    static spentMoveYacht(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_SPENT_NIGHTCLUB_BAR_DRINK` (0xDD21B016E4289465)
     */
    static spentNightclubBarDrink(amount: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_SPENT_NO_COPS` (0xD5BB406F4E04019F)
     */
    static spentNoCops(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_ORDER_BODYGUARD_VEHICLE` (0xE8B0B270B6E7C76E)
     */
    static spentOrderBodyguardVehicle(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_ORDER_WAREHOUSE_VEHICLE` (0x05F04155A226FBBF)
     */
    static spentOrderWarehouseVehicle(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_PA_SERVICE_DANCER` (0xB49ECA122467D05F)
     */
    static spentPaServiceDancer(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_PA_SERVICE_HELI_PICKUP` (0x0FE8E1FCD2B86B33)
     */
    static spentPaServiceHeliPickup(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_PAY_BOSS` (0xDBC966A01C02BCA7)
     */
    static spentPayBoss(p0: number, p1: number, p2: number): void;
    /**
     * `NETWORK_SPENT_PAY_GOON` (0x08A1B82B91900682)
     */
    static spentPayGoon(p0: number, p1: number, amount: number): void;
    /**
     * ```
     * According to how I understood this in the freemode script alone,
     * The first parameter is determined by a function named, func_5749 within the freemode script which has a list of all the vehicles and a set price to return which some vehicles deals with globals as well. So the first parameter is basically the set in stone insurance cost it's gonna charge you for that specific vehicle model.
     * The second parameter whoever put it was right, they call GET_ENTITY_MODEL with the vehicle as the paremeter.
     * The third parameter is the network handle as they call their little struct<13> func or atleast how the script decompiled it to look which in lamens terms just returns the network handle of the previous owner based on DECOR_GET_INT(vehicle, "Previous_Owner").
     * The fourth parameter is a bool that returns true/false depending on if your bank balance is greater then 0.
     * The fifth and last parameter is a bool that returns true/false depending on if you have the money for the car based on the cost returned by func_5749. In the freemode script eg,
     * bool hasTheMoney = MONEY::_GET_BANK_BALANCE() < carCost.
     * ```
     *
     * `NETWORK_SPENT_PAY_VEHICLE_INSURANCE_PREMIUM` (0x9FF28D88C766E3E8)
     */
    static spentPayVehicleInsurancePremium(amount: number, vehicleModel: ModelLike, notBankrupt: boolean, hasTheMoney: boolean): number;
    /**
     * `NETWORK_SPENT_PLAYER_HEALTHCARE` (0x7C99101F7FCE2EE5)
     */
    static spentPlayerHealthcare(p0: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_SPENT_PROSTITUTES` (0xB21B89501CFAC79E)
     */
    static spentProstitutes(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `NETWORK_SPENT_PURCHASE_HANGAR` (0xCCB339CC970452DA)
     */
    static spentPurchaseHangar(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_PURCHASE_WAREHOUSE` (0x33981D6804E62F49)
     */
    static spentPurchaseWarehouse(amount: number, data: number, p2: boolean, p3: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_SPENT_RDRHATCHET_BONUS` (0xE284D46FFDB82E36)
     */
    static spentRdrhatchetBonus(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `NETWORK_SPENT_REHIRE_DJ` (0xF6C8A544E4CF14FC)
     */
    static spentRehireDj(amount: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * `NETWORK_SPENT_RENAME_ORGANIZATION` (0xFC4EE00A7B3BFB76)
     */
    static spentRenameOrganization(p0: number, p1: number, p2: number): void;
    /**
     * `NETWORK_SPENT_REQUEST_HEIST` (0x9D26502BB97BFE62)
     */
    static spentRequestHeist(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_REQUEST_JOB` (0x8204DA7934DF3155)
     */
    static spentRequestJob(p0: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_ROBBED_BY_MUGGER` (0x995A65F15F581359)
     */
    static spentRobbedByMugger(amount: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SPENT_SALES_DISPLAY` (0x7E2F4E8F44CAF4E0)
     */
    static spentSalesDisplay(p0: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     *
     * NativeDB Removed Parameter 4: BOOL p3
     * ```
     *
     * `NETWORK_SPENT_SPIN_THE_WHEEL_PAYMENT` (0x9A5BD1D0000B339C)
     */
    static spentSpinTheWheelPayment(amount: number, p1: number, p2: boolean, p3: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `NETWORK_SPENT_SUBMARINE` (0x6C8BC1488527AAAB)
     */
    static spentSubmarine(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
    /**
     * `NETWORK_SPENT_TAXI` (0x17C3A7D31EAE39F9)
     */
    static spentTaxi(amount: number, p1: boolean, p2: boolean): void;
    /**
     * `NETWORK_SPENT_TELESCOPE` (0x7FE61782AD94CC09)
     */
    static spentTelescope(p0: number, p1: boolean, p2: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `NETWORK_SPENT_UPGRADE_ARENA` (0x037ABB06825D7AB1)
     */
    static spentUpgradeArena(amount: number, p1: boolean, p2: boolean, p3: string): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `NETWORK_SPENT_UPGRADE_AUTOSHOP` (0xDD829AA198FDC46C)
     */
    static spentUpgradeAutoshop(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_UPGRADE_BASE` (0x3DD3F33A5D55EA6F)
     */
    static spentUpgradeBase(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_UPGRADE_BUNKER` (0x0C82D21A77C22D49)
     */
    static spentUpgradeBunker(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `NETWORK_SPENT_UPGRADE_CASINO` (0x4740D62BC1B4EBEA)
     */
    static spentUpgradeCasino(amount: number, p1: boolean, p2: boolean, data: number): number;
    /**
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `NETWORK_SPENT_UPGRADE_HANGAR` (0x615EB504B0788DAF)
     */
    static spentUpgradeHangar(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `NETWORK_SPENT_UPGRADE_SUB` (0x89049A84065CE68E)
     */
    static spentUpgradeSub(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `NETWORK_SPENT_UPGRADE_TILTROTOR` (0x165E135D6DFA2907)
     */
    static spentUpgradeTiltrotor(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_UPGRADE_TRUCK` (0x365E877C61D6988B)
     */
    static spentUpgradeTruck(p0: number, p1: number, p2: number, p3: number): void;
    /**
     * `NETWORK_SPENT_VEHICLE_EXPORT_MODS` (0xA75CCF58A60A5FD1)
     */
    static spentVehicleExportMods(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `NETWORK_SPENT_VEHICLE_REQUESTED` (0x02D24A35A9CC3503)
     */
    static spentVehicleRequested(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * `NETWORK_SPENT_VIP_UTILITY_CHARGES` (0x5182A339A3474510)
     */
    static spentVipUtilityCharges(p0: number, p1: number, p2: number): void;
    /**
     * `NETWORK_SPENT_WAGER` (0xD99DB210089617FE)
     */
    static spentWager(p0: number, p1: number, amount: number): void;
    /**
     * `NETWORK_GET_STRING_BANK_BALANCE` (0xA6FA3979BED01B81)
     */
    static get stringBankBalance(): string;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `NETWORK_GET_STRING_BANK_WALLET_BALANCE` (0x700AF71AE615E6DD)
     */
    static get stringBankWalletBalance(): string;
    /**
     * `NETWORK_GET_VC_BALANCE` (0x5CBAD97E059E1B94)
     */
    static get vcBalance(): number;
    /**
     * `NETWORK_GET_VC_BANK_BALANCE` (0x76EF28DA05EA395A)
     */
    static get vcBankBalance(): number;
    /**
     * ```
     * Does nothing and always returns 0.
     * ```
     *
     * `WITHDRAW_VC` (0xF70EFA14FE091429)
     */
    static withdrawVc(amount: number): number;
}
