import { createIdentityCache } from "./identity.js";
export function createEntityCache() {
    const main = createIdentityCache();
    const others = new Map();
    const registry = new FinalizationRegistry((h) => {
        const alive = others.get(h)?.filter((ref) => ref.deref() !== undefined);
        if (alive?.length)
            others.set(h, alive);
        else
            others.delete(h);
    });
    const drop = (h) => {
        main.delete(h);
        others.delete(h);
    };
    return {
        get: main.get,
        other(h, is) {
            if (others.size === 0)
                return undefined;
            for (const ref of others.get(h) ?? []) {
                const o = ref.deref();
                if (is(o))
                    return o;
            }
            return undefined;
        },
        add(h, made) {
            const current = main.get(h);
            // a plain Entity was wrapped before the entity had a type: it gives its place
            if (current === undefined || made instanceof current.constructor) {
                main.set(h, made);
                return made;
            }
            const refs = others.get(h);
            if (refs)
                refs.push(new WeakRef(made));
            else
                others.set(h, [new WeakRef(made)]);
            registry.register(made, h);
            return made;
        },
        confirm(h, real) {
            if (others.size !== 0 && real !== undefined && main.get(h) !== real) {
                drop(h);
                main.set(h, real);
            }
            return real;
        },
        delete: drop,
    };
}
