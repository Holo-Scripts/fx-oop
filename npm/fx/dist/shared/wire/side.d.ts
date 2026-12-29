import { Handle } from "../handle.js";
/** What the wire codec needs from the side it runs on (client or server). */
export interface SideBinding {
    isServer: boolean;
    entityFromNetId(netId: number): Handle | undefined;
    /** The network id of an entity wrapper, `undefined` when `v` is not an entity. */
    netIdOf(v: unknown): number | undefined;
    isNetworked(v: Handle): boolean;
    playerFromServerId(id: number): Handle | undefined;
    /** The server id of a player wrapper, `undefined` when `v` is not a player. */
    serverIdOf(v: unknown): number | undefined;
    schemaTypes: Record<string, (v: unknown) => boolean>;
    defaultPlayer(source: number): unknown;
}
export declare function bindSide(b: SideBinding): void;
export declare function side(): SideBinding;
export interface EntityClass {
    readonly prototype: Handle;
    of(handle: number): Handle | undefined;
}
export interface EntityKit {
    Entity: EntityClass;
    Ped: {
        readonly prototype: Handle;
    };
    Vehicle: {
        readonly prototype: Handle;
    };
    Prop: {
        readonly prototype: Handle;
    };
}
type EntityParts = Pick<SideBinding, "entityFromNetId" | "netIdOf" | "schemaTypes">;
/** The entity half of a binding, identical on both sides; the caller adds the player half. */
export declare function entityParts(kit: EntityKit): EntityParts;
export {};
