import { type InferArgs, type SchemaSpec } from "../../shared/schema.js";
import { Player } from "./Player.js";
export type ArgSpecs = readonly (SchemaSpec | "...")[];
/** A parameter shown by the chat suggestion and the usage line. */
export interface CommandParam {
    name: string;
    help?: string;
}
export interface CommandOptions<A extends ArgSpecs = ArgSpecs> {
    /** Argument contract like Rpc: the text of an argument is converted when its spec starts with `integer`, `number` or `boolean` (`"true"`, `"1"`, `"yes"`); a last `"..."` passes the extra arguments unchecked. */
    args?: A;
    /** The last argument takes the rest of the line (`/me waves at everyone`). */
    rest?: boolean;
    /** Text of the chat suggestion. */
    help?: string;
    /** Parameters of the chat suggestion and of the usage line. */
    params?: readonly CommandParam[];
    /** Server: only players with the ACE `command.<name>` can use it. */
    restricted?: boolean;
}
/** What a command handler receives before its arguments. */
export interface CommandContext {
    readonly name: string;
    /** Server id of the player, 0 for the server console (and on the client). */
    readonly source: number;
    /** Server side: the player who typed it, undefined for the console. */
    readonly player?: Player | undefined;
    /** The whole line, without the slash. */
    readonly raw: string;
    /** Chat message to the player who typed it, or a console print. */
    reply(message: string): void;
}
export declare class Command {
    private constructor();
    /**
     * Registers a chat / console command whose arguments are converted and checked before the handler runs. An invalid
     * call answers with the usage line and the reason; an error in the handler is logged.
     * ```ts
     * Command.register("car", {
     *   args: ["string:32", "integer?"],
     *   params: [{ name: "model" }, { name: "count", help: "1 by default" }],
     *   help: "Spawns a vehicle",
     *   restricted: true,
     * }, (ctx, model, count) => {
     *   ctx.reply(`spawning ${count ?? 1} ${model}`);
     * });
     * ```
     */
    static register<const A extends ArgSpecs>(name: string, options: CommandOptions<A>, handler: (ctx: CommandContext, ...args: InferArgs<A>) => void | Promise<void>): void;
    static register(name: string, handler: (ctx: CommandContext, ...args: unknown[]) => void | Promise<void>): void;
}
