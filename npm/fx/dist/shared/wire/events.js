import { encodeArgs } from "./encode.js";
import { rebuildArgs } from "./rebuild.js";
const isFn = (v) => typeof v === "function";
function getFn(name) {
    const v = Reflect.get(globalThis, name);
    return isFn(v) ? v : undefined;
}
/** Looked up on every call: the client and server typings declare the natives differently. */
export function callGlobal(name, ...args) {
    const fn = getFn(name);
    if (fn === undefined)
        throw new Error(`fx: missing global ${name}`);
    return fn(...args);
}
/** `source` is read on entry (it is `undefined` after an await); `""` of a local event becomes `undefined`. */
export function listen(event, net, fn) {
    const handler = (...args) => {
        const s = Reflect.get(globalThis, "source");
        fn(typeof s === "number" ? s : undefined, rebuildArgs(args));
    };
    callGlobal(net ? "onNet" : "on", event, handler);
    let removed = false;
    return () => {
        if (removed)
            return;
        removed = true;
        callGlobal("removeEventListener", event, handler);
    };
}
export function emitLocal(event, args) {
    const bytes = encodeArgs(args);
    callGlobal("TriggerEventInternal", event, bytes, bytes.length);
}
export function emitServer(event, args) {
    const bytes = encodeArgs(args);
    callGlobal("TriggerServerEventInternal", event, bytes, bytes.length);
}
/** `target` -1 is every client. */
export function emitClient(event, target, args) {
    const bytes = encodeArgs(args);
    callGlobal("TriggerClientEventInternal", event, String(target), bytes, bytes.length);
}
/** One encoding for every target (`emitClient` would encode the arguments again per client). */
export function emitClientEach(event, targets, args) {
    const bytes = encodeArgs(args);
    for (const target of targets)
        callGlobal("TriggerClientEventInternal", event, String(target), bytes, bytes.length);
}
