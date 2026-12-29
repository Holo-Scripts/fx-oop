import { Ped } from "./Entity.js";
/** How two groups see each other. */
export type Relationship = "companion" | "respect" | "like" | "neutral" | "dislike" | "hate";
/** A relationship group: one object per hash. */
declare class RelationshipGroupRef {
    #private;
    readonly hash: number;
    private constructor();
    /** The name, when known (groups made by name and the game's own have one). */
    get name(): string | undefined;
    /** The group still exists in the game. */
    get exists(): boolean;
    toString(): string;
    /** How this group sees `other` (a group or a group name), and the other way round unless `oneWay`. */
    set(other: RelationshipGroupRef | string, relationship: Relationship, oneWay?: boolean): void;
    /** How this group sees `other`: a relationship name, or the game's number when it has none (255: not set). */
    get(other: RelationshipGroupRef | string): Relationship | number;
    /** Moves these peds into this group. */
    add(...peds: Ped[]): void;
    /** Removes the group from the game (its peds go back to the default group). */
    remove(): void;
}
export { RelationshipGroupRef };
export declare class RelationshipGroup {
    private constructor();
    /** The group of that name, created when the game does not have it yet. */
    static create(name: string): RelationshipGroupRef;
    /** The group of that name (one object per group), whether or not it exists in the game. */
    static named(name: string): RelationshipGroupRef;
    /** The group a ped belongs to. */
    static of(ped: Ped): RelationshipGroupRef;
}
