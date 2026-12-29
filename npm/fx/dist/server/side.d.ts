import { Entity, Ped, Prop, Vehicle } from "./gen/Entity.js";
import { Player } from "./gen/Player.js";
declare module "../shared/schema-types.js" {
    interface SchemaTypes {
        Entity: Entity;
        Ped: Ped;
        Vehicle: Vehicle;
        Prop: Prop;
        Object: Prop;
        Player: Player;
    }
}
declare module "../shared/channel.js" {
    interface ChannelDefaults {
        player: Player;
    }
}
