import { bindSide, entityParts } from "../shared/wire/side.js";
import { Entity, Ped, Prop, Vehicle } from "./gen/Entity.js";
import { Player } from "./gen/Player.js";
const entities = entityParts({ Entity, Ped, Vehicle, Prop });
bindSide({
    isServer: false,
    entityFromNetId: entities.entityFromNetId,
    netIdOf: entities.netIdOf,
    isNetworked: (h) => NetworkGetEntityIsNetworked(h.handle),
    playerFromServerId: (id) => Player.ofServerId(id),
    serverIdOf: (v) => (v instanceof Player ? v.serverId : undefined),
    defaultPlayer: () => undefined,
    schemaTypes: { ...entities.schemaTypes, Player: (v) => v instanceof Player },
});
