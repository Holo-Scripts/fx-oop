export declare class Mumble {
    private constructor();
    /**
     * Create a permanent voice channel.
     * @param id ID of the channel.
     *
     * `MUMBLE_CREATE_CHANNEL` (0x262663C5)
     */
    static createChannel(id: number): void;
    /**
     * Checks if the player is currently muted
     * @param playerSrc The player to get the mute state for
     *
     * `MUMBLE_IS_PLAYER_MUTED` (0x1D5D50C2)
     */
    static isPlayerMuted(playerSrc: number): boolean;
    /**
     * Mutes or unmutes the specified player
     * @param playerSrc The player to set the mute state of
     * @param toggle Whether to mute or unmute the player
     *
     * `MUMBLE_SET_PLAYER_MUTED` (0xCC6C2EB1)
     */
    static setPlayerMuted(playerSrc: number, toggle: boolean): void;
}
