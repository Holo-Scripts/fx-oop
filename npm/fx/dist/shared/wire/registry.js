const byPrototype = new Map();
const matchers = [];
const unpackers = new Map();
/** Registers how instances whose prototype is exactly `proto` are written. */
export function addPacker(proto, packer) {
    byPrototype.set(proto, packer);
}
/** Registers a predicate-based packer, tried after the class-based ones. */
export function addMatcher(matcher) {
    matchers.push(matcher);
}
/** Registers the decoder of an ext id. */
export function addUnpacker(id, unpacker) {
    unpackers.set(id, unpacker);
}
/** The packer of a value, or `undefined` for anything that is not a registered type. */
export function packerOf(value) {
    const found = byPrototype.get(Object.getPrototypeOf(value));
    if (found !== undefined || matchers.length === 0)
        return found;
    for (const m of matchers)
        if (m.is(value))
            return m.packer;
    return undefined;
}
/** The decoder of an ext id, if one is registered. */
export function unpackerOf(id) {
    return unpackers.get(id);
}
