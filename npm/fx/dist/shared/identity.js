/** Weak cache: an entry lasts as long as its object is referenced elsewhere. */
export function createIdentityCache() {
    const refs = new Map();
    const registry = new FinalizationRegistry((key) => {
        // the key may hold a newer object by now
        if (refs.get(key)?.deref() === undefined)
            refs.delete(key);
    });
    return {
        get size() {
            return refs.size;
        },
        get: (key) => refs.get(key)?.deref(),
        set: (key, value) => {
            refs.set(key, new WeakRef(value));
            registry.register(value, key);
        },
        delete: (key) => {
            refs.delete(key);
        },
    };
}
/** The cached object for `key`, made by `make` on first use or after the previous one was collected. */
export function identity(cache, key, make) {
    const hit = cache.get(key);
    if (hit)
        return hit;
    const made = make(key);
    cache.set(key, made);
    return made;
}
