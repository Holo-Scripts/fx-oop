import { Handle } from "../../shared/handle.js";
export declare class PedGroup extends Handle {
    static of(h: number): PedGroup | undefined;
    static is(v: unknown): v is PedGroup;
    toString(): string;
    /**
     * ```
     * Creates a new ped group.
     * Groups can contain up to 8 peds.
     * The parameter is unused.
     * Returns a handle to the created group, or 0 if a group couldn't be created.
     * ```
     *
     * `CREATE_GROUP` (0x90370EBE0FEE1A3D)
     */
    static create(unused: number): PedGroup | undefined;
    /**
     * `DOES_GROUP_EXIST` (0x7C6B0C22F9F40BBE)
     */
    get exists(): boolean;
    /**
     * `REMOVE_GROUP` (0x8EB2F69076AF7053)
     */
    remove(): void;
    /**
     * `NETWORK_SESSION_ADD_ACTIVE_MATCHMAKING_GROUP` (0xCAE55F48D3D7875C)
     */
    sessionAddActiveMatchmaking(): this;
    /**
     * ```
     * 0: Freedom to move
     * 1: Circle Around Leader
     * 2: Alternative Circle Around Leader
     * 3: Line, with Leader at center
     * 4: Arrow Formation
     * 5: "V" Formation
     * 6: Line Follow Formation
     * 7: Single Formation
     * 8: Pairwise
     * ```
     *
     * `SET_GROUP_FORMATION` (0xCE2F5FC3AF7E8C1E)
     */
    setFormation(formationType: number): this;
    /**
     * `SET_GROUP_FORMATION_SPACING` (0x1D9D45004C28C916)
     */
    setFormationSpacing(p1: number, p2: number, p3: number): this;
}
