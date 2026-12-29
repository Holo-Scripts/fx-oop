/** Looked up on every call: the client and server typings declare the natives differently. */
export declare function callGlobal(name: string, ...args: unknown[]): unknown;
/** `source` is read on entry (it is `undefined` after an await); `""` of a local event becomes `undefined`. */
export declare function listen(event: string, net: boolean, fn: (src: number | undefined, args: unknown[]) => void): () => void;
export declare function emitLocal(event: string, args: readonly unknown[]): void;
export declare function emitServer(event: string, args: readonly unknown[]): void;
/** `target` -1 is every client. */
export declare function emitClient(event: string, target: number, args: readonly unknown[]): void;
/** One encoding for every target (`emitClient` would encode the arguments again per client). */
export declare function emitClientEach(event: string, targets: readonly number[], args: readonly unknown[]): void;
