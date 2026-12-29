/** The text label that carries `text`: STRING for a short text, CELL_EMAIL_BCON for a long one. */
export declare function textLabel(text: string): string;
/** Adds `text` to the open text command, in chunks of at most 99 bytes that never cut a character; at most 10 chunks are rendered. */
export declare function addText(text: string): void;
