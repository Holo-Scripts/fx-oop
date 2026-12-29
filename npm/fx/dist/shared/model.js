import { Handle } from "./handle.js";
import { createIdentityCache, identity } from "./identity.js";
/** Model hash as a signed int32, the form natives return: the server sends some hashes unsigned. */
export function hashOf(m) {
    if (typeof m === "string")
        return GetHashKey(m) | 0;
    if (typeof m === "number")
        return m | 0;
    return m.hash;
}
const cache = createIdentityCache();
/** A game model, one object per hash: `Model.of("adder") === Model.of(GetHashKey("adder"))`. */
export class Model extends Handle {
    constructor(hash) {
        super(hash);
    }
    static of(m) {
        return m instanceof Model ? m : identity(cache, hashOf(m), (h) => new Model(h));
    }
    static is(v) {
        return v instanceof Model;
    }
    get hash() {
        return this.handle;
    }
    toString() {
        return `Model(${this.handle})`;
    }
}
