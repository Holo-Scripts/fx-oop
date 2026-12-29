/** A command registered by a resource (`GET_RESOURCE_COMMANDS`). */
export interface ResourceCommand {
    name: string;
    /** The resource that registered it. */
    resource: string;
    /** Number of arguments, -1 when not fixed. */
    arity: number;
}
/** Result of `ResourceRef.call`: the export result, or the error message. */
export type ResourceCallResult = [ok: true, result: unknown] | [ok: false, error: string];
/** Another resource, seen from this one: its state, its manifest, its files, its exports, its starts and stops. On the client, only the resources the client downloaded are seen. */
declare class ResourceRefBase {
    readonly name: string;
    protected constructor(name: string);
    toString(): string;
    /** `GET_RESOURCE_STATE`: "started", "starting", "stopped", "stopping", "missing", "uninitialized" or "unknown". */
    get state(): string;
    /** The resource is started: its exports can be called. */
    get started(): boolean;
    /** The resource is known here (state neither "missing" nor "unknown"). */
    get exists(): boolean;
    get version(): string | undefined;
    get author(): string | undefined;
    get description(): string | undefined;
    get fxVersion(): string | undefined;
    /** Resources named by `dependency` / `dependencies`, without the `/server:...` and `/onesync` requirements. */
    get dependencies(): string[];
    /** Commands the resource registered. */
    get commands(): ResourceCommand[];
    /**
     * Calls an export of the resource, protected: never throws, `[false, message]` when the resource is not started,
     * the export does not exist or it threw. FiveM does not pass the message of an error thrown in another resource.
     * ```ts
     * const [ok, id] = Resource.of("my_garage").call("registerGarage", "pillbox", { slots: 10 });
     * ```
     */
    call(exportName: string, ...args: unknown[]): ResourceCallResult;
    /** Runs `fn(resource)` each time the resource is started (its exports can be called), and right away when it already is. */
    onStart(fn: (resource: ResourceRef) => void): () => void;
    /** Runs `fn(resource)` each time the resource stops. */
    onStop(fn: (resource: ResourceRef) => void): () => void;
    /** First value of a manifest key, undefined when absent; the singular and the plural directive read the same entries. */
    getMetadata(key: string): string | undefined;
    getMetadataList(key: string): string[];
    /** Content of a file of the resource, undefined when it does not exist. */
    loadFile(path: string): string | undefined;
    /** A JSON file of the resource, decoded; throws when the file does not exist or is not valid JSON. */
    loadJson<T = unknown>(path: string): T;
    /** Whether the `version` of the manifest is `min` or newer, compared number by number; false without a version. */
    isVersionAtLeast(min: string): boolean;
    /** Resolves with the resource once it is started (right away when it already is). */
    waitForStartAsync(timeoutMs?: number): Promise<this>;
    private checkKey;
    private listeners;
}
export { ResourceRefBase };
/** Another resource, seen from this one: its state, its manifest, its files, its exports, its starts and stops. */
declare class ResourceRef extends ResourceRefBase {
    /** The folder of the resource. */
    get path(): string;
    saveFile(path: string, data: string): boolean;
    start(): boolean;
    stop(): boolean;
    restart(): boolean;
    private notSelf;
}
export { ResourceRef };
export declare class Resource {
    private constructor();
    /** This resource. */
    static get current(): ResourceRef;
    /** The resource calling the export or the event being handled, undefined when none. */
    static get invoking(): ResourceRef | undefined;
    /** Every resource known here (on the client: the resources the client downloaded). */
    static all(): ResourceRef[];
    /** The resource of that name (one object per name, the resource does not have to exist yet). */
    static of(name: string): ResourceRef;
}
