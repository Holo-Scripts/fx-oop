import { hashOf } from "../shared/model.js";
import { Vector3 } from "../shared/vector3.js";
import { Vector4 } from "../shared/vector4.js";
/** The explicit heading, else the w of a vector4 (or a four-number array), else 0. */
export function headingOf(position, heading) {
    if (heading !== undefined)
        return heading;
    if (position instanceof Vector4)
        return position.w;
    if (position instanceof Vector3)
        return 0;
    return position.length === 4 ? position[3] : 0;
}
export function applyServerOptions(handle, options) {
    if (options?.routingBucket !== undefined)
        SetEntityRoutingBucket(handle, options.routingBucket);
    if (options?.orphanMode !== undefined)
        SetEntityOrphanMode(handle, options.orphanMode);
}
/** The model hash, or undefined for a value that is no model. */
export function tryHash(model) {
    try {
        const hash = hashOf(model);
        return typeof hash === "number" ? hash : undefined;
    }
    catch {
        return undefined;
    }
}
/** `readyAsync`, deleting the entity when it never gets ready: nobody holds it, a server-setter entity left behind is never cleaned up. */
export async function readyOrDelete(e, onDelete, options) {
    try {
        await e.readyAsync(options?.timeout, options?.waitOwner !== false);
    }
    catch (err) {
        if (DoesEntityExist(e.handle))
            DeleteEntity(e.handle);
        // handles are reused: a stale wrapper must not come back from of()
        onDelete(e);
        throw err;
    }
    return e;
}
/** There is no model streaming on the server: raw create, then `readyAsync`. */
export async function createAsync(label, model, raw, onDelete, options) {
    const hash = tryHash(model);
    if (hash === undefined)
        throw new Error(`${label}: invalid model '${String(model)}'`);
    const e = raw(hash);
    if (e === undefined)
        throw new Error(`${label}: creation failed for model '${String(model)}' (no free object id, or invalid arguments)`);
    return readyOrDelete(e, onDelete, options);
}
