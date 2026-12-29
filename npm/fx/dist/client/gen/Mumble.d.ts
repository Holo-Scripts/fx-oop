import { Player } from "./Player.js";
export declare class Mumble {
    private constructor();
    /**
     * Starts listening to the specified channel, when available.
     * @param channel A game voice channel ID.
     *
     * `MUMBLE_ADD_VOICE_CHANNEL_LISTEN` (0xC79F44BF)
     */
    static addVoiceChannelListen(channel: number): void;
    /**
     * Adds the specified channel to the target list for the specified Mumble voice target ID.
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     * @param channel A game voice channel ID.
     *
     * `MUMBLE_ADD_VOICE_TARGET_CHANNEL` (0x4D386C9E)
     */
    static addVoiceTargetChannel(targetId: number, channel: number): void;
    /**
     * Adds the specified player to the target list for the specified Mumble voice target ID.
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     * @param player A game player index.
     *
     * `MUMBLE_ADD_VOICE_TARGET_PLAYER` (0x32C5355A)
     */
    static addVoiceTargetPlayer(targetId: number, player: Player | number): void;
    /**
     * Adds the specified player to the target list for the specified Mumble voice target ID.
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     * @param serverId The player's server id.
     *
     * `MUMBLE_ADD_VOICE_TARGET_PLAYER_BY_SERVER_ID` (0x25F2B65F)
     */
    static addVoiceTargetPlayerByServerId(targetId: number, serverId: number): void;
    /**
     * `MUMBLE_CLEAR_VOICE_CHANNEL` (0xBF847807)
     */
    static clearVoiceChannel(): void;
    /**
     * Clears the target list for the specified Mumble voice target ID.
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     *
     * `MUMBLE_CLEAR_VOICE_TARGET` (0x8555DCBA)
     */
    static clearVoiceTarget(targetId: number): void;
    /**
     * Clears channels from the target list for the specified Mumble voice target ID.
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     *
     * `MUMBLE_CLEAR_VOICE_TARGET_CHANNELS` (0x5EA72E76)
     */
    static clearVoiceTargetChannels(targetId: number): void;
    /**
     * Clears players from the target list for the specified Mumble voice target ID.
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     *
     * `MUMBLE_CLEAR_VOICE_TARGET_PLAYERS` (0x912E21DA)
     */
    static clearVoiceTargetPlayers(targetId: number): void;
    /**
     * Check whether specified channel exists on the Mumble server.
     * @param channel A game voice channel ID.
     *
     * `MUMBLE_DOES_CHANNEL_EXIST` (0xCC8CA25)
     */
    static doesChannelExist(channel: number): boolean;
    /**
     * Returns the mumble voice channel from a player's server id.
     * @param serverId The player's server id.
     *
     * `MUMBLE_GET_VOICE_CHANNEL_FROM_SERVER_ID` (0x221C09F1)
     */
    static getVoiceChannelFromServerId(serverId: number): number;
    /**
     * `MUMBLE_IS_ACTIVE` (0xE820BC10)
     */
    static get isActive(): boolean;
    /**
     * This native will return true if the user succesfully connected to the voice server.
     * If the user disabled the voice-chat setting it will return false.
     *
     * `MUMBLE_IS_CONNECTED` (0xB816370A)
     */
    static get isConnected(): boolean;
    /**
     * @param player The target player.
     *
     * `MUMBLE_IS_PLAYER_TALKING` (0x33EEF97F)
     */
    static isPlayerTalking(player: Player | number): boolean;
    /**
     * Stops listening to the specified channel.
     * @param channel A game voice channel ID.
     *
     * `MUMBLE_REMOVE_VOICE_CHANNEL_LISTEN` (0x231523B7)
     */
    static removeVoiceChannelListen(channel: number): void;
    /**
     * Removes the specified voice channel from the user's voice targets.
     *
     * Performs the opposite operation of [MUMBLE_ADD_VOICE_TARGET_CHANNEL](#\_0x4D386C9E)
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     * @param channel The game voice channel ID to remove from the target.
     *
     * `MUMBLE_REMOVE_VOICE_TARGET_CHANNEL` (0x268DB867)
     */
    static removeVoiceTargetChannel(targetId: number, channel: number): void;
    /**
     * Removes the specified player from the user's voice targets.
     *
     * Performs the opposite operation of [MUMBLE_ADD_VOICE_TARGET_PLAYER](#\_0x32C5355A)
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     * @param player The player index to remove from the target.
     *
     * `MUMBLE_REMOVE_VOICE_TARGET_PLAYER` (0x88CD646F)
     */
    static removeVoiceTargetPlayer(targetId: number, player: Player | number): void;
    /**
     * Removes the specified player from the user's voice targets.
     *
     * Performs the opposite operation of [MUMBLE_ADD_VOICE_TARGET_PLAYER_BY_SERVER_ID](#\_0x25F2B65F)
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive).
     * @param serverId The player's server id to remove from the target.
     *
     * `MUMBLE_REMOVE_VOICE_TARGET_PLAYER_BY_SERVER_ID` (0x930BD34B)
     */
    static removeVoiceTargetPlayerByServerId(targetId: number, serverId: number): void;
    /**
     * @param state Voice chat state.
     *
     * `MUMBLE_SET_ACTIVE` (0xD932A3F3)
     */
    static setActive(state: boolean): void;
    /**
     * Sets the current input distance. The player will be able to talk to other players within this distance.
     * @param distance The input distance.
     *
     * `MUMBLE_SET_AUDIO_INPUT_DISTANCE` (0x1B1052E2)
     */
    static setAudioInputDistance(distance: number): void;
    /**
     * Use this native to disable noise suppression and high pass filters.
     *
     * The possible intents for this are as follows (backticks are used to represent hashes):
     *
     * | Index | Description |
     * |-|-|
     * | \`speech\` | Default intent |
     * | \`music\` | Disable noise suppression and high pass filter |
     * @param intentHash The intent hash.
     *
     * `MUMBLE_SET_AUDIO_INPUT_INTENT` (0x6383526B)
     */
    static setAudioInputIntent(intentHash: number | string): void;
    /**
     * Sets the current output distance. The player will be able to hear other players talking within this distance.
     * @param distance The output distance.
     *
     * `MUMBLE_SET_AUDIO_OUTPUT_DISTANCE` (0x74C597D9)
     */
    static setAudioOutputDistance(distance: number): void;
    /**
     * Changes the Mumble server address to connect to, and reconnects to the new address.
     *
     * Setting the address to an empty string and the port to -1 will reset to the built in FXServer Mumble Implementation.
     * @param address The address of the mumble server.
     * @param port The port of the mumble server.
     *
     * `MUMBLE_SET_SERVER_ADDRESS` (0xE6EB2CD8)
     */
    static setServerAddress(address: string, port: number): void;
    /**
     * Sets the audio submix ID for a specified player using Mumble 'Native Audio' functionality.
     * @param serverId The player's server ID.
     * @param submixId The submix ID.
     *
     * `MUMBLE_SET_SUBMIX_FOR_SERVER_ID` (0xFE3A3054)
     */
    static setSubmixForServerId(serverId: number, submixId: number): void;
    /**
     * @param channel A game voice channel ID.
     *
     * `MUMBLE_SET_VOICE_CHANNEL` (0x8737EEE8)
     */
    static setVoiceChannel(channel: number): void;
    /**
     * Sets the current Mumble voice target ID to broadcast voice to.
     * @param targetId A Mumble voice target ID, ranging from 1..30 (inclusive). 0 disables voice targets, and 31 is server loopback.
     *
     * `MUMBLE_SET_VOICE_TARGET` (0x960A4A95)
     */
    static setVoiceTarget(targetId: number): void;
    /**
     * Overrides the output volume for a particular player on Mumble. This will also bypass 3D audio and distance calculations. -1.0 to reset the override.
     *
     * Set to -1.0 to reset the Volume override.
     * @param player A game player index.
     * @param volume The volume, ranging from 0.0 to 1.0 (or above).
     *
     * `MUMBLE_SET_VOLUME_OVERRIDE` (0x61C309E3)
     */
    static setVolumeOverride(player: Player | number, volume: number): void;
    /**
     * Overrides the output volume for a particular player with the specified server id and player name on Mumble. This will also bypass 3D audio and distance calculations. -1.0 to reset the override.
     * @param serverId The player's server id.
     * @param volume The volume, ranging from 0.0 to 1.0 (or above).
     *
     * `MUMBLE_SET_VOLUME_OVERRIDE_BY_SERVER_ID` (0xCE8E25B4)
     */
    static setVolumeOverrideByServerId(serverId: number, volume: number): void;
    /**
     * `MUMBLE_GET_TALKER_PROXIMITY` (0x84E02A32)
     */
    static get talkerProximity(): number;
    /**
     * @param value Proximity value.
     *
     * `MUMBLE_SET_TALKER_PROXIMITY` (0x74E927B0)
     */
    static set talkerProximity(value: number);
}
