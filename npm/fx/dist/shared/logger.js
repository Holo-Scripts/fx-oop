import { LogLevel } from "./enums/LogLevel.js";
const STYLE = {
    log: ["", "^7"],
    debug: ["DEBUG", "^9"],
    info: ["INFO", "^5"],
    success: ["SUCCESS", "^2"],
    warn: ["WARN", "^3"],
    error: ["ERROR", "^1"],
    fatal: ["FATAL", "^8"],
    dump: ["DUMP", "^6"],
    time: ["TIME", "^9"],
};
const MAX_DEPTH = 10;
const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/;
const INT_KEY = /^(?:0|-?[1-9]\d*)$/;
const LEVEL_NAMES = new Map(Object.entries(LogLevel).map(([name, value]) => [value, name]));
function isLevel(v) {
    return typeof v === "number" && LEVEL_NAMES.has(v);
}
let debugOn;
export function isDebug() {
    debugOn ??= GetConvarInt("fx_debug", 0) === 1;
    return debugOn;
}
export function setDebug(on) {
    debugOn = on;
}
function quote(s) {
    let out = '"';
    for (let i = 0; i < s.length; i++) {
        const c = s.charAt(i);
        const code = s.charCodeAt(i);
        if (c === '"')
            out += '\\"';
        else if (c === "\\")
            out += "\\\\";
        else if (c === "\n")
            out += "\\n";
        else if (code < 32 || code === 127) {
            const next = s.charCodeAt(i + 1);
            const digits = next >= 48 && next <= 57 ? String(code).padStart(3, "0") : String(code);
            out += "\\" + digits;
        }
        else
            out += c;
    }
    return out + '"';
}
const UNPRINTABLE = "[unprintable]";
function hasToString(v) {
    if (Array.isArray(v) || v instanceof Map || v instanceof Set)
        return false;
    return typeof v.toString === "function" && v.toString !== Object.prototype.toString;
}
function plainText(v) {
    if (typeof v === "function")
        return "function";
    try {
        return String(v);
    }
    catch {
        return UNPRINTABLE;
    }
}
function entriesOf(v) {
    const raw = v instanceof Map ? [...v] : Object.entries(v);
    return raw
        .filter(([, x]) => x !== undefined)
        .map(([k, x]) => {
        if (typeof k === "number")
            return [k, x];
        const text = plainText(k);
        return [INT_KEY.test(text) ? Number(text) : text, x];
    });
}
// Numbers first, then strings.
function keyLess(a, b) {
    const ta = typeof a;
    if (ta !== typeof b)
        return ta === "number" ? -1 : 1;
    if (typeof a === "number" || typeof b === "number")
        return a < b ? -1 : a > b ? 1 : 0;
    return compareCodePoints(a, b);
}
// UTF-8 byte order is code point order; UTF-16 order differs when a surrogate pair meets U+E000..U+FFFF.
function compareCodePoints(a, b) {
    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
        const ca = a.codePointAt(i) ?? 0;
        const cb = b.codePointAt(j) ?? 0;
        if (ca !== cb)
            return ca < cb ? -1 : 1;
        i = i + (ca > 0xffff ? 2 : 1);
        j = j + (cb > 0xffff ? 2 : 1);
    }
    return a.length - i === b.length - j ? 0 : a.length - i < b.length - j ? -1 : 1;
}
function keyText(k) {
    if (typeof k === "number")
        return "[" + k + "]";
    return IDENT.test(k) ? k : "[" + quote(k) + "]";
}
function serializeValue(v, indent, depth, seen) {
    if (typeof v === "string")
        return quote(v);
    if (typeof v !== "object" || v === null)
        return plainText(v);
    if (hasToString(v))
        return plainText(v);
    if (seen.has(v))
        return "<cycle>";
    const list = Array.isArray(v) || v instanceof Set ? [...v] : undefined;
    const entries = list ? [] : entriesOf(v).sort((a, b) => keyLess(a[0], b[0]));
    const [open, close] = list ? ["[", "]"] : ["{", "}"];
    if (list ? list.length === 0 : entries.length === 0)
        return open + close;
    if (depth >= MAX_DEPTH)
        return open + "..." + close;
    seen.add(v);
    const parts = list
        ? list.map((x) => serializeValue(x, indent, depth + 1, seen))
        : entries.map(([k, x]) => keyText(k) + " = " + serializeValue(x, indent, depth + 1, seen));
    seen.delete(v);
    if (indent === undefined)
        return open + " " + parts.join(", ") + " " + close;
    const pad = " ".repeat(indent * depth);
    const inner = " ".repeat(indent * (depth + 1));
    return open + "\n" + inner + parts.join(",\n" + inner) + ",\n" + pad + close;
}
function safeSerialize(v, indent) {
    try {
        return serializeValue(v, indent, 0, new Set());
    }
    catch {
        return UNPRINTABLE;
    }
}
function inline(v) {
    return safeSerialize(v, undefined);
}
const SPEC = /%([-+ 0#]*)(\d+)?(?:\.(\d+))?(.)/g;
function toNumber(v) {
    if (typeof v === "number")
        return v;
    if (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v)))
        return Number(v);
    throw new Error("number expected");
}
function toInteger(v) {
    const n = toNumber(v);
    if (!Number.isSafeInteger(n))
        throw new Error("number has no integer representation");
    return n;
}
function pad(body, flags, width, sign = "") {
    const len = sign.length + body.length;
    if (len >= width)
        return sign + body;
    if (flags.includes("-"))
        return sign + body + " ".repeat(width - len);
    if (flags.includes("0"))
        return sign + "0".repeat(width - len) + body;
    return " ".repeat(width - len) + sign + body;
}
function signOf(n, flags, negZero) {
    if (n < 0 || (negZero && Object.is(n, -0)))
        return "-";
    return flags.includes("+") ? "+" : flags.includes(" ") ? " " : "";
}
// C printf rounds an exact decimal tie to even; toFixed rounds it up.
function toFixedLua(n, digits) {
    if (digits < 100 && n < 1e21 && Number.isInteger(n * 2 ** (digits + 1))) {
        const exact = n.toFixed(digits + 1);
        if (exact.endsWith("5")) {
            const cut = exact.slice(0, digits === 0 ? -2 : -1);
            if ((cut.charCodeAt(cut.length - 1) - 48) % 2 === 0)
                return cut;
        }
    }
    return n.toFixed(digits);
}
function formatOne(conv, flags, width, precision, arg) {
    switch (conv) {
        case "s": {
            const text = plainText(arg);
            return pad(precision === undefined ? text : text.slice(0, precision), flags.replace("0", ""), width);
        }
        case "q": {
            if (typeof arg === "string")
                return quote(arg);
            if (typeof arg === "number" || typeof arg === "boolean" || arg === undefined || arg === null)
                return plainText(arg);
            throw new Error("value has no literal form");
        }
        case "d":
        case "i": {
            const n = toInteger(arg);
            return pad(String(Math.abs(n)), precision === undefined ? flags : flags.replace("0", ""), width, signOf(n, flags, false));
        }
        case "f": {
            const n = toNumber(arg);
            const body = Number.isFinite(n) ? toFixedLua(Math.abs(n), precision ?? 6) : String(Math.abs(n));
            return pad(body, Number.isFinite(n) ? flags : flags.replace("0", ""), width, signOf(n, flags, true));
        }
        case "x": {
            const n = toInteger(arg);
            const body = (n < 0 ? BigInt.asUintN(64, BigInt(n)) : BigInt(n)).toString(16);
            return pad(flags.includes("#") && n !== 0 ? "0x" + body : body, flags, width);
        }
        default:
            throw new Error(`invalid conversion '%${conv}'`);
    }
}
function formatLua(fmt, args) {
    let next = 0;
    return fmt.replace(SPEC, (_m, flags, w, p, conv) => {
        if (conv === "%")
            return "%";
        if (next >= args.length)
            throw new Error("no value");
        return formatOne(conv, flags, w === undefined ? 0 : Number(w), p === undefined ? undefined : Number(p), args[next++]);
    });
}
function asText(a) {
    return typeof a === "string" ? a : inline(a);
}
/** Never throws: a logger must not break its caller. A wrong format appends the arguments. */
export function format(fmt, args) {
    try {
        if (typeof fmt !== "string")
            return [inline(fmt), ...args.map(asText)].join(" ");
        if (args.length === 0)
            return fmt;
        const prepared = args.map((a) => (typeof a === "object" && a !== null && !hasToString(a) ? inline(a) : a));
        try {
            return formatLua(fmt, prepared);
        }
        catch {
            return [fmt, ...args.map(asText)].join(" ");
        }
    }
    catch {
        return UNPRINTABLE;
    }
}
const hooks = [];
const roots = new Map();
const CONSTRUCT = Symbol("Logger.construct");
function clock() {
    if (!IsDuplicityVersion())
        return undefined;
    const d = new Date();
    const two = (n) => String(n).padStart(2, "0");
    return `${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`;
}
export class Logger {
    name;
    parent;
    ownLevel;
    children = new Map();
    timers = new Map();
    constructor(token, name, parent) {
        if (token !== CONSTRUCT)
            throw new Error("fx.Logger: use Logger.of(name)");
        this.name = name;
        if (parent)
            this.parent = parent;
    }
    /** One logger per name; no name: the resource name. */
    static of(name) {
        const key = name !== undefined ? String(name) : GetCurrentResourceName();
        let l = roots.get(key);
        if (!l) {
            l = new Logger(CONSTRUCT, key);
            roots.set(key, l);
        }
        return l;
    }
    /** Calls `fn(entry)` for every printed entry. Returns a function removing the hook. */
    static onLog(fn) {
        if (typeof fn !== "function")
            throw new Error("fx.Logger.onLog: expected a function");
        hooks.push(fn);
        return () => {
            for (let i = hooks.length - 1; i >= 0; i--)
                if (hooks[i] === fn)
                    hooks.splice(i, 1);
        };
    }
    /** Sorted keys, cycles marked; `indent` undefined: one line. */
    static serialize(value, indent) {
        return safeSerialize(value, indent);
    }
    /** Minimum level printed: own, else the parent's, else Debug. */
    get level() {
        return this.ownLevel ?? this.parent?.level ?? LogLevel.Debug;
    }
    set level(v) {
        if (v !== undefined && !isLevel(v))
            throw new Error(`fx.Logger: level must be a LogLevel member, got ${plainText(v)}`);
        this.ownLevel = v;
    }
    log(fmt, ...args) {
        return this.at("log", LogLevel.Info, fmt, args);
    }
    info(fmt, ...args) {
        return this.at("info", LogLevel.Info, fmt, args);
    }
    success(fmt, ...args) {
        return this.at("success", LogLevel.Success, fmt, args);
    }
    warn(fmt, ...args) {
        return this.at("warn", LogLevel.Warn, fmt, args);
    }
    error(fmt, ...args) {
        return this.at("error", LogLevel.Error, fmt, args);
    }
    /** Debug mode only; nothing is formatted otherwise. */
    debug(fmt, ...args) {
        if (!isDebug() || LogLevel.Debug < this.level)
            return this;
        this.emit("debug", LogLevel.Debug, format(fmt, args));
        return this;
    }
    /** Logs, then throws "[name] message". */
    fatal(fmt, ...args) {
        const message = format(fmt, args);
        if (LogLevel.Fatal >= this.level)
            this.emit("fatal", LogLevel.Fatal, message);
        throw new Error(`[${this.name}] ${message}`);
    }
    dump(a, b, c) {
        if (LogLevel.Info < this.level)
            return this;
        let message;
        let value;
        let indent;
        if (typeof a === "string" && b !== undefined) {
            message = a;
            value = b;
            indent = c;
        }
        else {
            value = a;
            indent = b ?? c;
        }
        const width = typeof indent === "number" && Number.isInteger(indent) && indent >= 0 ? indent : 4;
        const text = safeSerialize(value, width);
        this.emit("dump", LogLevel.Info, message !== undefined ? message + " " + text : text);
        return this;
    }
    /** Logs an error when `cond` is falsy, without throwing. Returns `cond`. */
    assert(cond, fmt, ...args) {
        if (!cond && LogLevel.Error >= this.level) {
            this.emit("error", LogLevel.Error, fmt !== undefined ? format(fmt, args) : "assertion failed");
        }
        return cond;
    }
    /** Debug mode only, like `debug`. */
    time(label) {
        if (isDebug())
            this.timers.set(label ?? "default", GetGameTimer());
        return this;
    }
    timeEnd(label) {
        const key = label ?? "default";
        const start = this.timers.get(key);
        if (start === undefined)
            return this;
        this.timers.delete(key);
        if (isDebug() && LogLevel.Debug >= this.level) {
            this.emit("time", LogLevel.Debug, `${key}: ${GetGameTimer() - start} ms`);
        }
        return this;
    }
    /** "Parent:Name", created once; follows the parent's level until it sets its own. */
    child(name) {
        let c = this.children.get(name);
        if (!c) {
            c = new Logger(CONSTRUCT, `${this.name}:${name}`, this);
            this.children.set(name, c);
        }
        return c;
    }
    toString() {
        return `fx.Logger(${this.name})`;
    }
    at(kind, level, fmt, args) {
        if (level < this.level)
            return this;
        this.emit(kind, level, format(fmt, args));
        return this;
    }
    emit(kind, level, message) {
        const [label, color] = STYLE[kind];
        const time = clock();
        let head = (time !== undefined ? "^9" + time + " " : "") + "^6[" + this.name + "]^7 ";
        if (label !== "")
            head += color + label + "^7 ";
        console.log(head + message + "^0");
        if (hooks.length === 0)
            return;
        const entry = {
            logger: this.name,
            kind,
            level,
            levelName: LEVEL_NAMES.get(level) ?? String(level),
            message: message.replace(/\^\d/g, ""),
            gameTimer: GetGameTimer(),
        };
        if (time !== undefined)
            entry.time = time;
        for (const hook of [...hooks]) {
            try {
                hook(entry);
            }
            catch (err) {
                console.log("^1[fx.Logger] hook error: " + plainText(err) + "^0");
            }
        }
    }
}
