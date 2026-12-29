export declare class Itemset {
    private constructor();
    /**
     * `ADD_TO_ITEMSET` (0xE3945201F14637DD)
     */
    static addToItemset(p0: number, p1: number): boolean;
    /**
     * `CLEAN_ITEMSET` (0x41BC0D722FC04221)
     */
    static cleanItemset(p0: number): void;
    /**
     * `DESTROY_ITEMSET` (0xDE18220B1C183EDA)
     */
    static destroyItemset(p0: number): void;
    /**
     * `GET_INDEXED_ITEM_IN_ITEMSET` (0x7A197E2521EE2BAB)
     */
    static getIndexedItemInItemset(p0: number, p1: number): number;
    /**
     * `GET_ITEMSET_SIZE` (0xD9127E83ABF7C631)
     */
    static getItemsetSize(x: number): number;
    /**
     * `IS_IN_ITEMSET` (0x2D0FC594D1E9C107)
     */
    static isInItemset(p0: number, p1: number): boolean;
    /**
     * `IS_ITEMSET_VALID` (0xB1B1EA596344DFAB)
     */
    static isItemsetValid(p0: number): boolean;
    /**
     * `REMOVE_FROM_ITEMSET` (0x25E68244B0177686)
     */
    static removeFromItemset(p0: number, p1: number): void;
}
