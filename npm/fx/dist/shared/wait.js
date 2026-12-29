export class TimeoutError extends Error {
    timeout;
    name = "TimeoutError";
    /** `timeout` is the delay that ran out, in milliseconds. */
    constructor(message, timeout) {
        super(message);
        this.timeout = timeout;
    }
}
export const DEFAULT_TIMEOUT = 10000;
// one tick handler for every pending wait, removed while nothing waits
const tasks = new Set();
let tickId;
function runTasks() {
    for (const task of tasks)
        if (task())
            tasks.delete(task);
    if (tasks.size === 0 && tickId !== undefined) {
        clearTick(tickId);
        tickId = undefined;
    }
}
/** Test-only (not exported by the package index): forgets pending tasks and the tick handler across mock reinstalls. */
export function resetTasks() {
    tasks.clear();
    tickId = undefined;
}
/** Runs `task` every tick until it returns true. */
export function addTask(task) {
    tasks.add(task);
    tickId ??= setTick(runTasks);
}
/** Resolves with `value` once `cond` holds, checked now then every tick; rejects with a TimeoutError after `timeoutMs`. */
export function waitUntilAsync(label, cond, value, timeoutMs = DEFAULT_TIMEOUT) {
    return new Promise((resolve, reject) => {
        if (cond())
            return resolve(value);
        const deadline = GetGameTimer() + timeoutMs;
        addTask(() => {
            let done;
            try {
                done = cond();
            }
            catch (e) {
                reject(e);
                return true;
            }
            if (done) {
                resolve(value);
                return true;
            }
            if (GetGameTimer() > deadline) {
                reject(new TimeoutError(`${label}: timed out after ${timeoutMs} ms`, timeoutMs));
                return true;
            }
            return false;
        });
    });
}
/** REQUEST_X / HAS_X_LOADED pair: resolves `value` once loaded. `request` runs even when already loaded, an asset released meanwhile can unload. */
export function loadAsync(label, argName, request, loaded, validate, value, timeoutMs) {
    try {
        if (validate && !validate()) {
            return Promise.reject(new Error(`${label}: invalid ${argName} '${String(value)}'`));
        }
        request();
    }
    catch (err) {
        return Promise.reject(err);
    }
    return waitUntilAsync(label, loaded, value, timeoutMs);
}
/** Polls a start-and-status native (0 invalid, 1 pending, 2 done) every tick and resolves its value when done. */
export function pollStatusAsync(label, poll, timeoutMs = DEFAULT_TIMEOUT) {
    return new Promise((resolve, reject) => {
        const deadline = GetGameTimer() + timeoutMs;
        addTask(() => {
            let status;
            let value;
            try {
                [status, value] = poll();
            }
            catch (e) {
                reject(e);
                return true;
            }
            if (status === 2) {
                resolve(value);
                return true;
            }
            if (status !== 1) {
                reject(new Error(`${label}: invalid handle (status ${status})`));
                return true;
            }
            if (GetGameTimer() > deadline) {
                reject(new TimeoutError(`${label}: timed out after ${timeoutMs} ms`, timeoutMs));
                return true;
            }
            return false;
        });
    });
}
/** Resolves after `ms` milliseconds: `await delayAsync(500)`. To run code on every frame, use `setTick`. */
export function delayAsync(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
