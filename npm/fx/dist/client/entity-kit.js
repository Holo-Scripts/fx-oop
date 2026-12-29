import { hashOf } from "../shared/model.js";
import { isDebug } from "../shared/logger.js";
import { Vector3 } from "../shared/vector3.js";
import { Vector4 } from "../shared/vector4.js";
import { DEFAULT_TIMEOUT, loadAsync } from "../shared/wait.js";
/** Entities created with a network request: `readyAsync` then waits for their network id. */
export const netIntent = new WeakSet();
/** The w of a vector4 (or a four-number array), undefined for a position without one. */
export function wOf(position) {
    if (position instanceof Vector4)
        return position.w;
    if (position instanceof Vector3)
        return undefined;
    return position.length === 4 ? position[3] : undefined;
}
/** The explicit heading, else the w of the position, else 0. */
export function headingOf(position, heading) {
    return heading ?? wOf(position) ?? 0;
}
export function xyz(position) {
    return [position[0], position[1], position[2]];
}
export function loadModelAsync(label, hash, timeoutMs) {
    return loadAsync(label, "model", () => RequestModel(hash), () => HasModelLoaded(hash), undefined, hash, timeoutMs);
}
/** False for an unloaded model; debug mode raises instead, so a raw create on an unloaded model is noticed. */
export function requireLoaded(label, hash, model, isLoaded = (h) => HasModelLoaded(h)) {
    if (isLoaded(hash))
        return true;
    if (isDebug())
        throw new Error(`${label}: model '${String(model)}' is not loaded (use the Promise version, or load it first)`);
    return false;
}
/**
 * Creation pipeline of an `…Async` member: validates the model, loads it, runs the raw create, releases the model, then
 * waits for the entity (`readyAsync`). An entity that never gets ready is deleted.
 */
export function createAsync(label, model, isValid, raw, args, onDelete, timeoutMs, load = loadModelAsync) {
    let hash;
    try {
        hash = hashOf(model);
        if (typeof hash !== "number" || !isValid(hash))
            throw new Error(`${label}: invalid model '${String(model)}'`);
    }
    catch (err) {
        return Promise.reject(err);
    }
    const timeout = timeoutMs ?? DEFAULT_TIMEOUT;
    return load(label, hash, timeout).then(async () => {
        const e = raw(hash, ...args);
        SetModelAsNoLongerNeeded(hash);
        if (e === undefined)
            throw new Error(`${label}: creation failed (native returned 0)`);
        return readyOrDelete(e, onDelete, timeout);
    });
}
/** `readyAsync`, deleting the entity (and calling `onDelete` to drop its wrapper) when it never gets ready. */
export async function readyOrDelete(e, onDelete, timeoutMs) {
    try {
        await e.readyAsync(timeoutMs);
    }
    catch (err) {
        // DeleteEntity, not the typed deletes: they need mission-entity ownership and can leave the entity behind
        if (DoesEntityExist(e.handle))
            DeleteEntity(e.handle);
        // handles are reused: a stale wrapper must not come back from of()
        onDelete(e);
        throw err;
    }
    return e;
}
export const isPedModel = (hash) => Boolean(IsModelInCdimage(hash)) && Boolean(IsModelAPed(hash));
/** Checks a table to write: an object whose keys are groups of `all` (or `model`); in debug mode the client must control the entity. */
export function checkWrite(entity, noun, data, all, what) {
    if (typeof data !== "object" || data === null)
        throw new Error(`${noun}:${what}: expected a table`);
    const h = entity.handle;
    if (isDebug() && NetworkGetEntityIsNetworked(h) && !NetworkHasControlOfEntity(h)) {
        throw new Error(`${String(entity)}:${what}: this client does not control the ${noun} (use ${what}Async)`);
    }
    for (const key of Object.keys(data)) {
        if (key !== "model" && !all.includes(key))
            throw new Error(`${noun}:${what}: unknown group '${key}' (${all.join(", ")})`);
    }
    return data;
}
/** Runs one group of a write, prefixing its errors with the entity. */
export function applyGroup(entity, what, apply) {
    try {
        apply();
    }
    catch (err) {
        throw new Error(`${String(entity)}:${what}: ${err instanceof Error ? err.message : String(err)}`);
    }
}
