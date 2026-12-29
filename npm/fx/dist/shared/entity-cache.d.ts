/**
 * Wrapper of each entity, shared by the entity classes. Natives also give a handle as another class
 * (GET_PED_INDEX_FROM_ENTITY_INDEX on a vehicle): that wrapper is kept beside the one of the real class.
 */
export interface EntityCache<T extends object> {
    get(h: number): T | undefined;
    /** The wrapper of a class that is not the one `get` gives. */
    other<C extends T>(h: number, is: (v: unknown) => v is C): C | undefined;
    add<C extends T>(h: number, made: C): C;
    /** `real` has the class the game gave: any other wrapper of the handle is a wrong guess, or an earlier entity's. */
    confirm<C extends T>(h: number, real: C | undefined): C | undefined;
    /** Drops the wrappers of every class. */
    delete(h: number): void;
}
export declare function createEntityCache<T extends object>(): EntityCache<T>;
