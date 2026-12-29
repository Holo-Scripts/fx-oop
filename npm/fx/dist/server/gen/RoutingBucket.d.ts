import { Entity } from "./Entity.js";
import { Player } from "./Player.js";
/** Which entities clients may create in a bucket: `"strict"` none, `"relaxed"` all but those of their scripts (the ambient population stays), `"inactive"` all of them. */
export type EntityLockdown = "strict" | "relaxed" | "inactive";
/** A routing bucket: players and entities only see the others of their bucket. Bucket 0 is the default one. */
declare class RoutingBucketRef {
    #private;
    readonly id: number;
    private constructor();
    /** The mode set through this API, undefined before (the server's `sv_entityLockdown` applies). */
    get lockdown(): EntityLockdown | undefined;
    set lockdown(mode: EntityLockdown);
    /** Ambient peds and vehicles, true until set. */
    get population(): boolean;
    set population(on: boolean);
    /** Moves players or entities into the bucket. */
    add(...targets: (Player | Entity)[]): void;
    /** The connected players in the bucket. */
    players(): Player[];
    /** The peds, vehicles and objects in the bucket. */
    entities(): Entity[];
    toString(): string;
}
export { RoutingBucketRef };
export declare class RoutingBucket {
    private constructor();
    /** The bucket of that id (one object per id), or the bucket a player or an entity is in. */
    static of(id: number): RoutingBucketRef;
    static of(target: Player | Entity): RoutingBucketRef;
    /** A bucket no player or entity is in, and that `create` has not handed out before. */
    static create(): RoutingBucketRef;
}
