import { Logger } from "./logger.js";
import { Vector3 } from "./vector3.js";
import { callGlobal, listen } from "./wire/events.js";
const log = Logger.of("fx").child("Events");
export function isRecord(v) {
    return typeof v === "object" && v !== null;
}
export function asRecord(v) {
    return isRecord(v) ? v : {};
}
export function asList(v) {
    return Array.isArray(v) ? v : [];
}
/** An integer from a number or a numeric string, `undefined` otherwise. */
export function toInt(v) {
    const n = toNum(v);
    return n !== undefined && Number.isInteger(n) ? n : undefined;
}
export function toNum(v) {
    if (typeof v === "number")
        return Number.isNaN(v) ? undefined : v;
    if (typeof v === "string" && v.trim() !== "") {
        const n = Number(v);
        return Number.isNaN(n) ? undefined : n;
    }
    return undefined;
}
/** A hash as GetHashKey returns it: signed 32 bits (the server sends some of them unsigned). */
export function toHash(v) {
    const h = toInt(v) ?? 0;
    return h >= 0x80000000 ? h - 0x100000000 : h;
}
export function toVec(x, y, z) {
    return new Vector3(toNum(x) ?? 0, toNum(y) ?? 0, toNum(z) ?? 0);
}
/** `""` for a missing value. */
export function toText(v) {
    return v === undefined || v === null ? "" : String(v);
}
export function toStr(v) {
    return v === undefined || v === null ? undefined : String(v);
}
/** A resource name an event may carry: `undefined` when absent or empty. */
export function toResourceName(v) {
    return v === undefined || v === null || v === "" ? undefined : String(v);
}
export function toStrings(v) {
    return asList(v).map(String);
}
export function checkFn(label, fn) {
    if (typeof fn !== "function")
        throw new Error(`fx.Events.${label}: fn must be a function`);
}
export function checkName(label, name) {
    if (typeof name !== "string" || name === "")
        throw new Error(`fx.Events.${label}: name must be an event name`);
}
export function errText(e) {
    return e instanceof Error ? e.message : String(e);
}
export function logError(label, e) {
    log.error("%s: %s", label, errText(e));
}
/** Runs `fn`: a throw and a rejected promise are logged. Returns false when it threw. */
export function callHandler(label, fn, args) {
    try {
        const r = fn(...args);
        if (r instanceof Promise)
            r.then(undefined, (e) => logError(label, e));
        return true;
    }
    catch (e) {
        logError(label, e);
        return false;
    }
}
export function cancelEvent() {
    callGlobal("CancelEvent");
}
/**
 * `on*` function of an event: checks `fn`, decodes the arguments, calls `fn` with the decoded values. An event for
 * which `decode` returns nothing, or whose first value is `undefined`, is skipped.
 */
export function on(label, event, net, decode) {
    return (fn) => {
        checkFn(label, fn);
        return listen(event, net, (src, args) => {
            let decoded;
            try {
                decoded = decode(src, args);
            }
            catch (e) {
                logError(label, e);
                return;
            }
            if (decoded === undefined || decoded[0] === undefined)
                return;
            callHandler(label, fn, decoded);
        });
    };
}
/** A resource name, a resource handle or nothing (every resource), as a name. */
export function resourceFilter(label, filter) {
    if (filter === undefined || filter === null)
        return undefined;
    if (typeof filter === "string")
        return filter;
    if (isRecord(filter) && typeof filter.name === "string")
        return filter.name;
    throw new Error(`fx.Events.${label}: resource must be a name or an fx.Resource`);
}
/** `on*` function of a resource event, for every resource or only the one of the filter. */
export function onResource(label, event, toRef, cancelable) {
    return (fn, filter) => {
        checkFn(label, fn);
        const only = resourceFilter(label, filter);
        return listen(event, false, (_src, args) => {
            const name = args[0];
            if (typeof name !== "string" || (only !== undefined && name !== only))
                return;
            callHandler(label, fn, [toRef(name), cancelable ? cancelEvent : noop]);
        });
    };
}
function noop() { }
/** `fn` when the current resource stops. */
export function onCurrentStop(label, fn) {
    checkFn(label, fn);
    const self = GetCurrentResourceName();
    return listen("onResourceStop", false, (_src, args) => {
        if (args[0] === self)
            callHandler(label, fn, []);
    });
}
/** One disposer out of several. */
export function disposeAll(offs) {
    let done = false;
    return () => {
        if (done)
            return;
        done = true;
        for (const off of offs)
            off();
    };
}
const bits = new DataView(new ArrayBuffer(4));
/** Each game event argument is the low 32 bits of a script slot: a float arrives as its IEEE-754 bits. */
export function floatOfBits(v) {
    bits.setInt32(0, v, true);
    return bits.getFloat32(0, true);
}
