import { Handle } from "../../shared/handle.js";
import type { Vec3Like } from "../../shared/vector3.js";
import { Entity } from "./Entity.js";
export interface SoundOptions {
    /** Play from an entity. */
    entity?: Entity | number;
    /** Play from a position. */
    coords?: Vec3Like;
    /** With coords. */
    range?: number;
    /** Default false. */
    networked?: boolean;
}
export declare class Sound extends Handle {
    static of(h: number): Sound | undefined;
    static is(v: unknown): v is Sound;
    toString(): string;
    /**
     * If a playback function has a soundId field but the sound doesn't need to be altered after triggering then pass a value of -1 for fire-and-forget playback, rather than getting a soundId.
     *
     * SoundId's can be reused, without needing to release them and grab a new one.
     *
     * If a sound's finished playing, you can reuse its SoundId to kick off another one.
     *
     * If the sound's not finished playing, it'll be stopped first (fading out or whatever is set up in RAVE by the sound designer), and the new one kicked off; usually it is safer to just get a new SoundId.
     *
     * SoundId's are not automatically cleaned up, you must use [RELEASE_SOUND_ID](#\_0x353FC880830B88FA) after you've finished using them to allow the engine to recycle the sound id.
     *
     * `GET_SOUND_ID` (0x430386FE9BF80B45)
     */
    static create(): Sound | undefined;
    /**
     * Counterpart: [`GET_NETWORK_ID_FROM_SOUND_ID`](#\_0x2DE3F0A134FFBC0D).
     * @param netId Network ID of sound.
     *
     * `GET_SOUND_ID_FROM_NETWORK_ID` (0x75262FD12D0A1C84)
     */
    static getIdFromNetworkId(netId: number): Sound | undefined;
    /**
     * `HAS_SOUND_FINISHED` (0xFCBDCE714A7C88E5)
     */
    get hasFinished(): boolean;
    /**
     * `GET_NETWORK_ID_FROM_SOUND_ID` (0x2DE3F0A134FFBC0D)
     */
    get networkIdFromId(): number;
    /**
     * ```
     * All found occurrences in b617d, sorted alphabetically and identical lines removed: pastebin.com/A8Ny8AHZ
     * ```
     *
     * `PLAY_SOUND` (0x7FF4944CC209192D)
     */
    play(audioName: string, audioRef: string, p3: boolean, p4: number, p5: boolean): this;
    /**
     * ```
     * All found occurrences in b617d, sorted alphabetically and identical lines removed: pastebin.com/eeFc5DiW
     * gtaforums.com/topic/795622-audio-for-mods
     * ```
     *
     * `PLAY_SOUND_FROM_COORD` (0x8D8686B622B88120)
     */
    playFromCoord(audioName: string, coords: Vec3Like, audioRef: string, isNetwork: boolean, range: number, p8: boolean): this;
    /**
     * ```
     * All found occurrences in b617d, sorted alphabetically and identical lines removed: pastebin.com/f2A7vTj0
     * No changes made in b678d.
     * gtaforums.com/topic/795622-audio-for-mods
     * ```
     *
     * `PLAY_SOUND_FROM_ENTITY` (0xE65F427EB70AB1ED)
     */
    playFromEntity(audioName: string, entity: Entity | number, audioRef: string, isNetwork: boolean, p5: number): this;
    /**
     * ```
     * List: https://pastebin.com/DCeRiaLJ
     * All occurrences as of Cayo Perico Heist DLC (b2189), sorted alphabetically and identical lines removed: https://git.io/JtLxM
     * ```
     *
     * `PLAY_SOUND_FRONTEND` (0x67C540AA08E4A6F5)
     */
    playFrontend(audioName: string, audioRef: string, p3: boolean): this;
    /**
     * This should be called once a sound has finished being manipulated by the script so that its SoundId can be released and re-used.
     *
     * `RELEASE_SOUND_ID` (0x353FC880830B88FA)
     */
    releaseId(): this;
    /**
     * `SET_VARIABLE_ON_SOUND` (0xAD6B3148A78AE9B6)
     */
    setVariable(variableName: string, value: number): this;
    /**
     * Stops the sound from currently playing, there isn't a way to resume a sound
     * after stopping it.
     *
     * `STOP_SOUND` (0xA3B0C41BA5CC0BB5)
     */
    stop(): this;
    /**
     * Updates a playing sounds absolute position.
     *
     * `UPDATE_SOUND_COORD` (0x7EC3C679D0E7E46B)
     */
    updateCoord(coords: Vec3Like): this;
    /** Loads a script audio bank (REQUEST_SCRIPT_AUDIO_BANK re-called every tick until it returns true). */
    static loadBankAsync(bank: string, timeoutMs?: number, overNetwork?: boolean): Promise<string>;
    /** Plays a sound and returns it: call `release()` when done. No entity / coords: frontend sound. Undefined when the 100 sound ids shared by every script are used up. */
    static play(name: string, set?: string, options?: SoundOptions): Sound | undefined;
    /** Fire-and-forget sound (id -1: nothing to release, cannot be stopped). */
    static playOnce(name: string, set?: string, options?: SoundOptions): void;
    /** Stops and releases the sound id (ids are NOT freed automatically). */
    release(): void;
}
