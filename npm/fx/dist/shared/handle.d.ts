/** Base of every fx wrapper around a game handle (entity, blip, camera...) or a hash (model). */
export declare abstract class Handle {
    #private;
    protected constructor(handle: number);
    /** The raw handle; a class whose handle changes over time (the client Player) overrides this accessor. */
    get handle(): number;
    /** Same handle. Use it rather than `===` across a wrapper that was collected and rebuilt. */
    equals(other: Handle): boolean;
}
/** The numeric handle of a wrapper, or the number itself. */
export declare function handleOf(x: Handle | number): number;
