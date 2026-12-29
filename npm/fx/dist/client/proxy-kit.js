/** A target whose fields are read and written through native calls: `ped.clothes.top = 15`. */
export function fieldProxy(target, fields) {
    return new Proxy(target, {
        get(t, key, receiver) {
            if (typeof key === "string" && fields.has(key))
                return fields.read(key);
            return Reflect.get(t, key, receiver);
        },
        has(t, key) {
            return (typeof key === "string" && fields.has(key)) || Reflect.has(t, key);
        },
        ownKeys: () => [...fields.keys()],
        getOwnPropertyDescriptor(t, key) {
            // an accessor, so Object.keys does not trigger a native read per field
            if (typeof key === "string" && fields.has(key))
                return { get: () => fields.read(key), set: (v) => fields.write(key, v), enumerable: true, configurable: true };
            return Reflect.getOwnPropertyDescriptor(t, key);
        },
        set(_t, key, value) {
            if (typeof key !== "string")
                return false;
            fields.write(key, value);
            return true;
        },
    });
}
/** A getter body that makes one value per owner, then returns it again (a proxy per entity wrapper). */
export function perOwner(make) {
    const cache = new WeakMap();
    return (owner) => {
        let value = cache.get(owner);
        if (value === undefined) {
            value = make(owner);
            cache.set(owner, value);
        }
        return value;
    };
}
