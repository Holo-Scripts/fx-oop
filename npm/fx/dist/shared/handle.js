/** Base of every fx wrapper around a game handle (entity, blip, camera...) or a hash (model). */
export class Handle {
    #handle;
    constructor(handle) {
        this.#handle = handle;
    }
    /** The raw handle; a class whose handle changes over time (the client Player) overrides this accessor. */
    get handle() {
        return this.#handle;
    }
    /** Same handle. Use it rather than `===` across a wrapper that was collected and rebuilt. */
    equals(other) {
        return this.handle === other.handle;
    }
}
/** The numeric handle of a wrapper, or the number itself. */
export function handleOf(x) {
    return typeof x === "number" ? x : x.handle;
}
