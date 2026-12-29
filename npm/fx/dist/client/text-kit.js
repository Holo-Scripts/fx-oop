import { isDebug, Logger } from "../shared/logger.js";
// a text component holds at most 99 bytes: a longer text uses CELL_EMAIL_BCON, ten ~a~ placeholders
const MAX_CHUNK = 99;
const MAX_CHUNKS = 10;
const LONG_LABEL = "CELL_EMAIL_BCON";
function utf8Length(s) {
    let n = 0;
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        if (c < 0x80)
            n += 1;
        else if (c < 0x800)
            n += 2;
        else if (c >= 0xd800 && c <= 0xdbff) {
            n += 4;
            i++;
        }
        else
            n += 3;
    }
    return n;
}
/** The text label that carries `text`: STRING for a short text, CELL_EMAIL_BCON for a long one. */
export function textLabel(text) {
    return utf8Length(text) <= MAX_CHUNK ? "STRING" : LONG_LABEL;
}
/** Adds `text` to the open text command, in chunks of at most 99 bytes that never cut a character; at most 10 chunks are rendered. */
export function addText(text) {
    const total = utf8Length(text);
    if (total <= MAX_CHUNK) {
        AddTextComponentSubstringPlayerName(text);
        return;
    }
    let chunk = "";
    let bytes = 0;
    let sent = 0;
    for (const ch of text) {
        const n = utf8Length(ch);
        if (bytes + n > MAX_CHUNK) {
            AddTextComponentSubstringPlayerName(chunk);
            sent++;
            chunk = "";
            bytes = 0;
            if (sent === MAX_CHUNKS) {
                if (isDebug())
                    Logger.of("fx").warn("text truncated: %d bytes, only %d chunks of %d bytes are rendered", total, MAX_CHUNKS, MAX_CHUNK);
                return;
            }
        }
        chunk += ch;
        bytes += n;
    }
    if (bytes > 0)
        AddTextComponentSubstringPlayerName(chunk);
}
