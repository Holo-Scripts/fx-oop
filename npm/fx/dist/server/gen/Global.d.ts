import { type StateBag } from "../../shared/states.js";
export declare class Global {
    private constructor();
    /** The global state bag (replaces `GlobalState`); read-only on the client, the server rejects client writes. */
    static get states(): StateBag;
    /** Alias of `states`. */
    static get state(): StateBag;
}
