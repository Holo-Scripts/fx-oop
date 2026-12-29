import { Handle } from "../handle.js";
let bound;
export function bindSide(b) {
    bound = b;
}
export function side() {
    if (bound === undefined)
        throw new Error("fx: no side bound, import @holoscripts/fx/client or @holoscripts/fx/server once in the resource");
    return bound;
}
function inherits(kind, v) {
    return v instanceof Handle && kind.prototype.isPrototypeOf(v);
}
/** The entity half of a binding, identical on both sides; the caller adds the player half. */
export function entityParts(kit) {
    const isProp = (v) => inherits(kit.Prop, v);
    return {
        entityFromNetId: (id) => {
            const h = NetworkGetEntityFromNetworkId(id);
            return h === 0 ? undefined : kit.Entity.of(h);
        },
        netIdOf: (v) => (v instanceof Handle && inherits(kit.Entity, v) ? NetworkGetNetworkIdFromEntity(v.handle) : undefined),
        schemaTypes: {
            Entity: (v) => inherits(kit.Entity, v),
            Ped: (v) => inherits(kit.Ped, v),
            Vehicle: (v) => inherits(kit.Vehicle, v),
            Prop: isProp,
            Object: isProp,
        },
    };
}
