export declare class Nui {
    private constructor();
    /**
     * Sends `{ action, data }` to the page (one JSON message), read there in `window.addEventListener("message", (e) => ...)`
     * as `e.data.action` and `e.data.data`.
     */
    static send(action: string, data?: unknown): void;
    /**
     * Handles the page's `fetch("https://<resource>/<name>", { method: "POST", body: JSON.stringify(data) })`. The value `fn`
     * returns is the reply; a returned Promise is awaited. `undefined` replies `{}`. When `fn` throws or the promise rejects,
     * the error is logged and the reply is `{ error: message }`. Registering a name again replaces its handler.
     * Returns a function that removes the handler: later calls reply `{ error: "no handler" }`.
     * `data` is the parsed JSON body: narrow it with a type guard first.
     * ```ts
     * Nui.on("buy", (data) => (isBuy(data) ? buyRpc.callAsync(data.item, data.count) : { error: "bad request" }));
     * ```
     */
    static on(name: string, fn: (data: unknown) => unknown): () => void;
    /**
     * Gives or takes the NUI focus. `hasCursor` defaults to `hasFocus`; `keepInput` lets the game keep the keyboard while focused.
     * Released automatically when this resource stops, so a crashed page never leaves the player stuck.
     */
    static focus(hasFocus: boolean, hasCursor?: boolean, keepInput?: boolean): void;
    /** (read-only) This resource holds the NUI focus or cursor (set through `Nui.focus`). */
    static get focused(): boolean;
}
