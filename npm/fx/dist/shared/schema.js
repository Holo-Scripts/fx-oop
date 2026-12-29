import { utf8Length } from "./wire/encode.js";
import { side } from "./wire/side.js";
import { types } from "./msgpack.js";
import { Handle } from "./handle.js";
import { Vector2 } from "./vector2.js";
import { Vector3 } from "./vector3.js";
import { Vector4 } from "./vector4.js";
import { Quat } from "./quat.js";
const rules = new WeakMap();
function isRule(spec) {
    return rules.has(spec);
}
function isTable(v) {
    return typeof v === "object" && v !== null;
}
function isPlainTable(v) {
    return isTable(v) && !(v instanceof Vector2) && !(v instanceof Vector3) && !(v instanceof Vector4)
        && !(v instanceof Quat) && !(v instanceof Handle);
}
// Lua counts bytes (#v): bounds on a string guard what a client sends
function describe(v) {
    if (v === undefined || v === null)
        return "nil";
    if (typeof v === "string")
        return `string(${utf8Length(v)})`;
    if (typeof v === "bigint")
        return "number";
    if (typeof v !== "object")
        return typeof v;
    if (Array.isArray(v))
        return "table";
    const name = v.constructor?.name;
    return name === undefined || name === "Object" ? "table" : name;
}
function numberOf(s) {
    if (s.trim() === "")
        return undefined;
    const n = Number(s);
    return Number.isNaN(n) ? undefined : n;
}
function parseBounds(b, where) {
    if (b === undefined || b === "")
        return [undefined, undefined];
    const i = b.indexOf("..");
    if (i < 0) {
        const max = numberOf(b);
        if (max === undefined)
            throw new Error(`fx.Schema: invalid bound '${b}' in '${where}'`);
        return [undefined, max];
    }
    const lo = b.slice(0, i);
    const hi = b.slice(i + 2);
    const min = numberOf(lo);
    const max = numberOf(hi);
    if ((lo !== "" && min === undefined) || (hi !== "" && max === undefined)) {
        throw new Error(`fx.Schema: invalid bounds '${b}' in '${where}'`);
    }
    return [min, max];
}
function sizeOf(v) {
    if (typeof v === "string")
        return utf8Length(v);
    if (Array.isArray(v))
        return v.length;
    if (isTable(v))
        return Object.keys(v).length;
    return v;
}
function sized(check, min, max, label) {
    if (min === undefined && max === undefined)
        return check;
    return (v) => {
        const res = check(v);
        if (!res[0])
            return res;
        const n = sizeOf(v);
        if (typeof n !== "number")
            return [true];
        if (min !== undefined && n < min)
            return [false, `${label} below ${min} (${n})`, true];
        if (max !== undefined && n > max)
            return [false, `${label} above ${max} (${n})`, true];
        return [true];
    };
}
const ANY = (v) => [v !== undefined && v !== null, "expected a value"];
const BOOLEAN = (v) => [typeof v === "boolean", "expected boolean"];
// NaN and infinities break any arithmetic done on a value a client sent
const NUMBER = (v) => [typeof v === "number" && Number.isFinite(v), "expected number"];
const INTEGER = (v) => [Number.isSafeInteger(v), "expected integer"];
const STRING = (v) => [typeof v === "string", "expected string"];
const TABLE = (v) => [isPlainTable(v), "expected table"];
const BASIC = new Map([
    ["any", ANY],
    ["boolean", BOOLEAN],
    ["bool", BOOLEAN],
    ["number", NUMBER],
    ["integer", INTEGER],
    ["string", STRING],
    ["table", TABLE],
    ["function", (v) => [typeof v === "function", "expected function"]],
    ["vector2", (v) => [v instanceof Vector2, "expected vector2"]],
    ["vector3", (v) => [v instanceof Vector3, "expected vector3"]],
    ["vector4", (v) => [v instanceof Vector4, "expected vector4"]],
    ["quat", (v) => [v instanceof Quat, "expected quat"]],
]);
// Resolved on first use: sides define their types after this module loads.
function namedType(name) {
    let resolved;
    return (v) => {
        if (resolved === undefined) {
            const defined = types.get(name);
            const found = side().schemaTypes[name];
            if (defined !== undefined)
                resolved = (v) => v instanceof defined;
            else if (found !== undefined)
                resolved = found;
            else
                throw new Error(`fx.Schema: unknown type '${name}'`);
        }
        return [resolved(v), `expected ${name}`];
    };
}
function withValue(why, nested, v) {
    if (nested)
        return why ?? "";
    return `${why}, got ${describe(v)}`;
}
function nilOk(check) {
    return (v) => (v === undefined || v === null ? [true] : check(v));
}
function make(check, opts) {
    const rule = { check: opts?.optional ? nilOk(check) : check };
    rules.set(rule, rule.check);
    return rule;
}
function arrayCheck(item, min, max) {
    return (v) => {
        if (!Array.isArray(v))
            return [false, "expected array"];
        const n = v.length;
        for (let i = 0; i < n; i++)
            if (!(i in v))
                return [false, "expected array (holes)"];
        if (min !== undefined && n < min)
            return [false, `size below ${min} (${n})`];
        if (max !== undefined && n > max)
            return [false, `size above ${max} (${n})`];
        for (let i = 0; i < n; i++) {
            const [ok, why, nested] = item(v[i]);
            if (!ok)
                return [false, `item ${i + 1}: ${withValue(why, nested, v[i])}`, true];
        }
        return [true];
    };
}
function compileAtom(s, where) {
    const m = /^([A-Za-z_][A-Za-z0-9_]*)([\s\S]*)$/.exec(s);
    if (m === null)
        throw new Error(`fx.Schema: invalid spec '${where}'`);
    const base = m[1] ?? "";
    let rest = m[2] ?? "";
    const isArray = rest.startsWith("[]");
    if (isArray)
        rest = rest.slice(2);
    let bounds;
    if (rest !== "") {
        if (!rest.startsWith(":"))
            throw new Error(`fx.Schema: invalid spec '${where}'`);
        bounds = rest.slice(1);
    }
    const [min, max] = parseBounds(bounds, where);
    const check = BASIC.get(base) ?? namedType(base);
    if (isArray)
        return arrayCheck(check, min, max);
    if ((min !== undefined || max !== undefined) && !["string", "number", "integer", "table"].includes(base)) {
        throw new Error(`fx.Schema: bounds are not supported on '${base}' ('${where}')`);
    }
    const label = base === "string" ? "length" : base === "table" ? "size" : "value";
    return sized(check, min, max, label);
}
function compileString(s) {
    const optional = s.endsWith("?");
    const body = optional ? s.slice(0, -1) : s;
    const alts = body
        .split("|")
        .filter((p) => p !== "")
        .map((p) => compileAtom(p.trim(), s));
    const first = alts[0];
    if (first === undefined)
        throw new Error(`fx.Schema: empty spec '${s}'`);
    let check = first;
    if (alts.length > 1) {
        check = (v) => {
            let why;
            for (const alt of alts) {
                const [ok, w] = alt(v);
                if (ok)
                    return [true];
                why = why === undefined ? w : `${why} or ${(w ?? "").replace(/^expected /, "")}`;
            }
            return why === undefined ? [false] : [false, why];
        };
    }
    return optional ? nilOk(check) : check;
}
function shape(fields, strict) {
    const checks = new Map();
    for (const [k, spec] of Object.entries(fields))
        checks.set(k, compileSpec(spec));
    return (v) => {
        if (!isPlainTable(v))
            return [false, "expected table"];
        for (const [k, check] of checks) {
            const fv = Reflect.get(v, k);
            const [ok, why, nested] = check(fv);
            if (!ok)
                return [false, `field '${k}': ${withValue(why, nested, fv)}`, true];
        }
        if (strict) {
            for (const k of Object.keys(v))
                if (!checks.has(k) && Reflect.get(v, k) != null)
                    return [false, `unexpected field '${k}'`];
        }
        return [true];
    };
}
function compileSpec(spec) {
    if (typeof spec === "string")
        return compileString(spec);
    if (typeof spec === "function") {
        return (v) => (spec(v) ? [true] : [false, "invalid value"]);
    }
    if (typeof spec === "object" && spec !== null) {
        if (isRule(spec))
            return spec.check;
        if (Array.isArray(spec) || Object.prototype.hasOwnProperty.call(spec, "0")) {
            throw new Error("fx.Schema: a list is a table shape with field 0, not a list of choices: write the spec without braces " +
                'or brackets ("A|B"), or use Schema.array / Schema.table({ fields })');
        }
        return shape(spec, false);
    }
    throw new Error(`fx.Schema: invalid spec (${typeof spec})`);
}
export function integer(o) {
    return make(sized(INTEGER, o?.min, o?.max, "value"), o);
}
export function number(o) {
    return make(sized(NUMBER, o?.min, o?.max, "value"), o);
}
export function boolean(o) {
    return make(BOOLEAN, o);
}
export function any(o) {
    return make(ANY, o);
}
export function string(o) {
    let check = sized(STRING, o?.min, o?.max, "length");
    const pattern = o?.pattern;
    if (pattern !== undefined) {
        const inner = check;
        check = (v) => {
            const res = inner(v);
            if (!res[0])
                return res;
            pattern.lastIndex = 0;
            return typeof v === "string" && pattern.test(v) ? [true] : [false, `does not match ${pattern}`];
        };
    }
    return make(check, o);
}
export function table(o) {
    const check = o?.fields ? shape(o.fields, o.strict) : TABLE;
    return make(sized(check, o?.min, o?.max, "size"), o);
}
export function array(of, o) {
    return make(arrayCheck(compileSpec(of), o?.min, o?.max), o);
}
export function oneOf(...values) {
    const set = new Set(values);
    const label = `expected one of ${values.map(String).join(", ")}`;
    return make((v) => [v !== undefined && v !== null && set.has(v), label]);
}
export function optional(spec) {
    return make(nilOk(compileSpec(spec)));
}
/** The function returns true when the value is valid, a string (the reason) or false when it is not. */
export function custom(fn) {
    return make((v) => {
        const res = fn(v);
        if (res === true)
            return [true];
        return [false, typeof res === "string" ? res : "invalid value"];
    });
}
export function compile(spec) {
    const checkFn = compileSpec(spec);
    return (v) => {
        const [ok, why] = checkFn(v);
        if (ok)
            return [true];
        return why === undefined ? [false] : [false, why];
    };
}
export function check(spec, v) {
    return compile(spec)(v);
}
/** A last entry `"..."` accepts any extra arguments unchecked. */
export function args(list) {
    const rest = list[list.length - 1] === "...";
    const specs = rest ? list.slice(0, -1) : list;
    const checks = specs.map(compileSpec);
    const n = checks.length;
    return (given) => {
        if (given.length > n && !rest)
            return [false, `expected at most ${n} arguments, got ${given.length}`];
        for (let i = 0; i < n; i++) {
            const v = given[i];
            const [ok, why, nested] = checks[i]?.(v) ?? [true];
            if (!ok)
                return [false, `argument #${i + 1}: ${withValue(why, nested, v)}`];
        }
        return [true];
    };
}
