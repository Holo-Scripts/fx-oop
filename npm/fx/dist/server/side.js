import { bindSide, entityParts } from "../shared/wire/side.js";
import { Entity, Ped, Prop, Vehicle } from "./gen/Entity.js";
import { Player } from "./gen/Player.js";
const entities = entityParts({ Entity, Ped, Vehicle, Prop });
bindSide({
    isServer: true,
    entityFromNetId: entities.entityFromNetId,
    netIdOf: entities.netIdOf,
    isNetworked: () => true,
    playerFromServerId: (id) => Player.decode(id),
    serverIdOf: (v) => (v instanceof Player ? v.handle : undefined),
    defaultPlayer: (source) => Player.of(source),
    schemaTypes: { ...entities.schemaTypes, Player: (v) => v instanceof Player && DoesPlayerExist(String(v.handle)) },
});
