export declare const PeerStatistics: Readonly<{
    /** PacketLoss will only update once every 10 seconds, use PacketLossEpoch if you want the time since the last time the packet loss was updated. the amount of packet loss the player has, needs to be scaled with PACKET_LOSS_SCALE */
    readonly PacketLoss: 0;
    /** The variance in the packet loss */
    readonly PacketLossVariance: 1;
    /** The time since the last packet update in ms, relative to the peers connection time */
    readonly PacketLossEpoch: 2;
    /** The mean amount of time it takes for a packet to get to the client (ping) */
    readonly RoundTripTime: 3;
    /** The variance in the round trip time */
    readonly RoundTripTimeVariance: 4;
    /** Despite their name, these are only updated once every 5 seconds, you can get the last time this was updated with PacketThrottleEpoch The last recorded round trip time of a packet */
    readonly LastRoundTripTime: 5;
    /** The last round trip time variance */
    readonly LastRoundTripTimeVariance: 6;
    /** The time since the last packet throttle update, relative to the peers connection time */
    readonly PacketThrottleEpoch: 7;
}>;
export type PeerStatistics = (typeof PeerStatistics)[keyof typeof PeerStatistics];
