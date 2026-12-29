export declare const PhysicsRopeType: Readonly<{
    /** Verticies: 1, Radius: 0.03, Textures: rope & rope_n */
    readonly RopeThin: 0;
    /** Verticies: 4, Radius: 0.015, Textures: steel_cable & steel_cable_n */
    readonly RopeWire6: 1;
    /** Verticies: 32, Radius: 0.025, Textures: steel_cable & steel_cable_n */
    readonly RopeWire32: 2;
    /** Verticies: 6, Radius: 0.03, Textures: rope & rope_n */
    readonly RopeMesh: 3;
    /** Verticies: 32, Radius: 0.01, Textures: rope & rope_n */
    readonly RopeThinWire32: 4;
    /** Verticies: 32, Radius: 0.005, Textures: rope & rope_n */
    readonly RopeReins: 5;
    /** Verticies: 4, Radius: 0.03, Textures: rope & rope_n */
    readonly RopeThin4: 6;
    /** Verticies: 64, Radius: 0.025, Textures: steel_cable & steel_cable_n */
    readonly RopeWire64: 7;
}>;
export type PhysicsRopeType = (typeof PhysicsRopeType)[keyof typeof PhysicsRopeType];
