import type { AudContextBlockTarget } from "../../shared/enums/AudContextBlockTarget.js";
import type { AudSpecialEffectMode } from "../../shared/enums/AudSpecialEffectMode.js";
import type { Audibility } from "../../shared/enums/Audibility.js";
import type { Vec3Like } from "../../shared/vector3.js";
import { Entity, Ped } from "./Entity.js";
export declare class Audio {
    private constructor();
    /**
     * Below is a list of modes and their respective hashes.
     *
     * | Mode (string)               | Hash               |
     * |-----------------------------|--------------------|
     * | SLOWMO_BIG_SCORE_JUMP       | 0x2B981B0C         |
     * | JSH_EXIT_TUNNEL_SLOWMO      | 0x2562AA6          |
     * | SLOW_MO_METH_HOUSE_RAYFIRE  | 0xDB9E1909         |
     * | SLOWMO_FIB4\_TRUCK_SMASH     | 0x9E144347         |
     * | SLOWMO_PROLOGUE_VAULT       | 0xEA2E68E1         |
     * | SLOWMO_T1\_RAYFIRE_EXPLOSION | 0xD6D358F3         |
     * | SLOWMO_T1\_TRAILER_SMASH     | 0xBE607345         |
     * | BARRY\_01\_SLOWMO             | 0xD59540D4         |
     * | BARRY\_02\_SLOWMO             | 0x12F140B3         |
     * | SLOWMO_EXTREME\_04           | 0xF562EA50         |
     * | NIGEL\_02\_SLOWMO_SETTING     | 0x384689B0         |
     * @param mode A string indicating the audio slow motion mode to use, *see the table*.
     *
     * `ACTIVATE_AUDIO_SLOWMO_MODE` (0xD01005D2BA2EB778)
     */
    static activateAudioSlowmoMode(mode: string): void;
    /**
     * ```cpp
     * enum eAudibility {
     * 	AUD_AUDIBILITY_NORMAL = 0,
     * 	AUD_AUDIBILITY_CLEAR = 1,
     * 	AUD_AUDIBILITY_CRITICAL = 2,
     * 	AUD_AUDIBILITY_LEAD_IN = 3
     * }
     * ```
     * @param audibility See eAudibility
     *
     * `ADD_LINE_TO_CONVERSATION` (0xC5EF963405593646)
     */
    static addLineToConversation(speakerConversationIndex: number, context: string, subtitle: string, listenerNumber: number, volumeType: number, isRandom: boolean, interruptible: boolean, ducksRadio: boolean, ducksScore: boolean, audibility: Audibility | (number & {}), headset: boolean, dontInterruptForSpecialAbility: boolean, isPadSpeakerRoute: boolean): void;
    /**
     * `ADD_PED_TO_CONVERSATION` (0x95D9F4BC443956E7)
     */
    static addPedToConversation(speakerConversationIndex: number, ped: Ped | number, voiceName: string): void;
    /**
     * `GET_AUDIBLE_MUSIC_TRACK_TEXT_ID` (0x50B196FC9ED6545B)
     */
    static get audibleMusicTrackTextId(): number;
    /**
     * @param blocked Sets if the death jingle can play when a player dies or not
     *
     * `BLOCK_DEATH_JINGLE` (0xF154B8D1775B2DEC)
     */
    static blockDeathJingle(blocked: boolean): void;
    /**
     * ```cpp
     * enum eAudContextBlockTarget {
     * 	AUD_CONTEXT_BLOCK_PLAYER = 0,
     * 	AUD_CONTEXT_BLOCK_NPCS = 1,
     * 	AUD_CONTEXT_BLOCK_BUDDYS = 2,
     * 	AUD_CONTEXT_BLOCK_EVERYONE = 3,
     *
     * 	AUD_CONTEXT_BLOCK_TARGETS_TOTAL
     * }
     * ```
     *
     * Stop a certain group of peds from using a certain group of speech contexts.
     *
     * Note that the block will be automatically removed when the calling script finishes
     * @param groupName the name of the context group to be blocked
     * @param contextBlockTarget the group of peds that should be used (refer to eAudContextBlockTarget)
     *
     * `BLOCK_SPEECH_CONTEXT_GROUP` (0xA8A7D434AFB4B97B)
     */
    static blockSpeechContextGroup(groupName: string, contextBlockTarget: AudContextBlockTarget | (number & {})): void;
    /**
     * `CANCEL_ALL_POLICE_REPORTS` (0xB4F90FAF7670B16F)
     */
    static cancelAllPoliceReports(): void;
    /**
     * ```
     * All music event names found in the b617d scripts: pastebin.com/GnYt0R3P
     * ```
     * @param eventName the name of the event to cancel
     *
     * `CANCEL_MUSIC_EVENT` (0x5B17A90291133DA5)
     */
    static cancelMusicEvent(eventName: string): boolean;
    /**
     * `CLEAR_ALL_BROKEN_GLASS` (0xB32209EFFDC04913)
     */
    static clearAllBrokenGlass(): void;
    /**
     * Resets the list of ambients zones enabled/disabled status to its value before it was modified by this script.
     *
     * Default behaviour is that any state change only gets applied once the player leaves the zone.
     * @param zoneListName The zone name to clear
     * @param forceUpdate Whether ot not to force a zone to become disabled even if its currently active
     *
     * `CLEAR_AMBIENT_ZONE_LIST_STATE` (0x120C48C614909FA4)
     */
    static clearAmbientZoneListState(zoneListName: string, forceUpdate: boolean): void;
    /**
     * Resets the ambient zone enabled/disabled status to its value before it was modified by this script
     *
     * Default behaviour is that any state change only gets applied once the player leaves the zone.
     * @param zoneName the zone name to clear
     * @param forceUpdate Whether ot not to force a zone to become disabled even if its currently active
     *
     * `CLEAR_AMBIENT_ZONE_STATE` (0x218DD44AAAC964FF)
     */
    static clearAmbientZoneState(zoneName: string, forceUpdate: boolean): void;
    /**
     * Clears the previously queued custom track lost for the given radio station.
     *
     * `CLEAR_CUSTOM_RADIO_TRACK_LIST` (0x1654F24A88A8E3FE)
     */
    static clearCustomRadioTrackList(radioStation: string): void;
    /**
     * `CREATE_NEW_SCRIPTED_CONVERSATION` (0xD2C91A0B572AAE56)
     */
    static createNewScriptedConversation(): void;
    /**
     * `GET_CURRENT_SCRIPTED_CONVERSATION_LINE` (0x480357EE890C295A)
     */
    static get currentScriptedConversationLine(): number;
    /**
     * Deactivates the named slowmo mode.
     * @param mode name of the mode to deactivate
     *
     * `DEACTIVATE_AUDIO_SLOWMO_MODE` (0xDDC635D5B3262C56)
     */
    static deactivateAudioSlowmoMode(mode: string): void;
    /**
     * Toggles fake distant siren sounds
     * @param shouldPlay True will play distand sounds, false will disable them.
     *
     * `DISTANT_COP_CAR_SIRENS` (0x552369F549563AD5)
     */
    static distantCopCarSirens(shouldPlay: boolean): void;
    /**
     * `DOES_PLAYER_VEH_HAVE_RADIO` (0x109697E2FFBAC8A1)
     */
    static get doesPlayerVehHaveRadio(): boolean;
    /**
     * Enable the stunt jump audio detection code
     *
     * This native is meant to be called per-frame for as long as detection is wanted.
     *
     * `ENABLE_STUNT_JUMP_AUDIO` (0xB81CF134AEB56FFB)
     */
    static enableStuntJumpAudio(): void;
    /**
     * @param stationNameHash the station name hash to search for
     *
     * `FIND_RADIO_STATION_INDEX` (0x8D67489793FF428B)
     */
    static findRadioStationIndex(stationNameHash: number): number;
    /**
     * Forces the chosen station to paly the given music track list. All other music track lists will be locked.
     *
     * `FORCE_MUSIC_TRACK_LIST` (0x4E0AF9114608257C)
     */
    static forceMusicTrackList(radioStation: string, trackListName: string, timeOffsetMilliseconds: number): void;
    /**
     * Forces the ambient peds into their panic walla state
     *
     * `FORCE_PED_PANIC_WALLA` (0x062D5EAD4DA2FA6A)
     */
    static forcePedPanicWalla(): void;
    /**
     * Allows script to freeze the microphone for a single frame, mantaining its current transform/settings.
     * This native should be called every frame you want to keep the microphone frozen, when you stop calling it it will automatically unfreeze
     *
     * `FREEZE_MICROPHONE` (0xD57AAAE0E2214D11)
     */
    static freezeMicrophone(): void;
    /**
     * `FREEZE_RADIO_STATION` (0x344F393B027E38C3)
     */
    static freezeRadioStation(radioStation: string): void;
    /**
     * ```
     * Return the playback time (in milliseconds) of the radio stations current track.
     *
     * NativeDB Introduced: v1493
     * ```
     *
     * `GET_CURRENT_RADIO_TRACK_PLAYBACK_TIME` (0x3E65CDE5215832C1)
     */
    static getCurrentRadioTrackPlaybackTime(radioStationName: string): number;
    /**
     * `GET_CURRENT_TRACK_SOUND_NAME` (0x34D66BC058019CE0)
     */
    static getCurrentTrackSoundName(radioStationName: string): number;
    /**
     * `GET_NEXT_AUDIBLE_BEAT` (0xC64A06D939F826F5)
     */
    static getNextAudibleBeat(): [result: boolean, timeInSeconds: number, bpm: number, beatNum: number];
    /**
     * `GET_RADIO_STATION_NAME` (0xB28ECA15046CA8B9)
     */
    static getRadioStationName(stationIndex: number): string;
    /**
     * @param textLabel all the text labels for filenames in `AmericanDialogueFiles.txt` appear to end with the letter 'A', it is the script's responsibility to add this 'A' before calling `GET_VARIATION_CHOSEN_FOR_SCRIPTED_LINE`.
     *
     * `GET_VARIATION_CHOSEN_FOR_SCRIPTED_LINE` (0xAA19F5572C38B564)
     */
    static getVariationChosenForScriptedLine(textLabel: string): number;
    /**
     * `HAS_LOADED_MP_DATA_SET` (0x544810ED9DB6BBE6)
     */
    static get hasLoadedMpDataSet(): boolean;
    /**
     * `HAS_LOADED_SP_DATA_SET` (0x5B50ABB1FE3746F4)
     */
    static get hasLoadedSpDataSet(): boolean;
    /**
     * This native is marked as a deprecated native internally, use [HINT_SCRIPT_AUDIO_BANK](#\_0xFB380A29641EC31A) instead
     *
     * `HINT_AMBIENT_AUDIO_BANK` (0x8F8C0E370AE62F5C)
     *
     * @deprecated
     */
    static hintAmbientAudioBank(bankName: string, bOverNetwork: boolean): boolean;
    /**
     * This is marked as a deprecated function internally, please use [HINT_SCRIPT_AUDIO_BANK](#\_0xFB380A29641EC31A) instead.
     *
     * `HINT_MISSION_AUDIO_BANK` (0x40763EA7B9B783E7)
     *
     * @deprecated
     */
    static hintMissionAudioBank(bankName: string, bOverNetwork: boolean, playerBits: number): boolean;
    /**
     * Hints that this bank would be good to load if there are free slots.
     * Does not guarentee loading of the bank, [REQUEST_SCRIPT_AUDIO_BANK](#\_0xFE02FFBED8CA9D99) MUST be used as normal before triggering sounds"
     *
     * This native has a new argument on newer game builds:
     *
     * *   **playerBits**: likely used to specifiy players to sync to as a bit mask (1 << (0-128))
     *
     * `HINT_SCRIPT_AUDIO_BANK` (0xFB380A29641EC31A)
     */
    static hintScriptAudioBank(bankName: string, bOverNetwork: boolean): boolean;
    /**
     * `INIT_SYNCH_SCENE_AUDIO_WITH_ENTITY` (0x950A154B8DAB6185)
     */
    static initSynchSceneAudioWithEntity(audioName: string, entity: Entity | number): void;
    /**
     * `INIT_SYNCH_SCENE_AUDIO_WITH_POSITION` (0xC8EDE9BDBCCBA6D4)
     */
    static initSynchSceneAudioWithPosition(audioName: string, coords: Vec3Like): void;
    /**
     * `IS_ALARM_PLAYING` (0x226435CB96CCFC8C)
     */
    static isAlarmPlaying(alarmName: string): boolean;
    /**
     * `IS_AMBIENT_ZONE_ENABLED` (0x01E2817A479A7F9B)
     */
    static isAmbientZoneEnabled(ambientZone: string): boolean;
    /**
     * Determines if any ped-independent, positionally-based scripted speech is currently active. This typically includes speech events triggered using [`PLAY_AMBIENT_SPEECH_FROM_POSITION_NATIVE`](#\_0xED640017ED337E45).
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `IS_ANY_POSITIONAL_SPEECH_PLAYING` (0x30CA2EF91D15ADF8)
     */
    static get isAnyPositionalSpeechPlaying(): boolean;
    /**
     * @param scene the name of the scene
     *
     * `IS_AUDIO_SCENE_ACTIVE` (0xB65B60556E2A9225)
     */
    static isAudioSceneActive(scene: string): boolean;
    /**
     * ```
     * Hardcoded to return 1
     * ```
     *
     * `IS_GAME_IN_CONTROL_OF_MUSIC` (0x6D28DC1671E334FD)
     */
    static get isGameInControlOfMusic(): boolean;
    /**
     * `IS_MISSION_COMPLETE_PLAYING` (0x19A30C23F5827F8A)
     */
    static get isMissionCompletePlaying(): boolean;
    /**
     * `IS_MISSION_COMPLETE_READY_FOR_UI` (0x6F259F82D873B8B8)
     */
    static get isMissionCompleteReadyForUi(): boolean;
    /**
     * `IS_MISSION_NEWS_STORY_UNLOCKED` (0x66E49BF55B4B1874)
     */
    static isMissionNewsStoryUnlocked(newsStory: number): boolean;
    /**
     * `IS_MOBILE_INTERFERENCE_ACTIVE` (0xC8B1B2425604CDD0)
     */
    static get isMobileInterferenceActive(): boolean;
    /**
     * `IS_MOBILE_PHONE_CALL_ONGOING` (0x7497D2CE2C30D24C)
     */
    static get isMobilePhoneCallOngoing(): boolean;
    /**
     * `IS_MOBILE_PHONE_RADIO_ACTIVE` (0xB35CE999E8EF317E)
     */
    static get isMobilePhoneRadioActive(): boolean;
    /**
     * `IS_MUSIC_ONESHOT_PLAYING` (0xA097AB275061FB21)
     */
    static get isMusicOneshotPlaying(): boolean;
    /**
     * `IS_PLAYER_VEH_RADIO_ENABLE` (0x5F43D83FD6738741)
     */
    static get isPlayerVehRadioEnable(): boolean;
    /**
     * `GET_IS_PRELOADED_CONVERSATION_READY` (0xE73364DB90778FFA)
     */
    static get isPreloadedConversationReady(): boolean;
    /**
     * `IS_RADIO_FADED_OUT` (0x0626A247D2405330)
     */
    static get isRadioFadedOut(): boolean;
    /**
     * `IS_RADIO_RETUNING` (0xA151A7394A214E65)
     */
    static get isRadioRetuning(): boolean;
    /**
     * `IS_RADIO_STATION_FAVOURITED` (0x2B1784DB08AFEA79)
     */
    static isRadioStationFavourited(radioStation: string): boolean;
    /**
     * `IS_SCRIPTED_CONVERSATION_LOADED` (0xDF0D54BE7A776737)
     */
    static get isScriptedConversationLoaded(): boolean;
    /**
     * `IS_SCRIPTED_CONVERSATION_ONGOING` (0x16754C556D2EDE3D)
     */
    static get isScriptedConversationOngoing(): boolean;
    /**
     * `AUDIO_IS_SCRIPTED_MUSIC_PLAYING` (0x845FFC3A4FEEFA3E)
     */
    static get isScriptedMusicPlaying(): boolean;
    /**
     * `IS_STREAM_PLAYING` (0xD11FA52EB849D978)
     */
    static get isStreamPlaying(): boolean;
    /**
     * Links a static emitter to the given entity
     *
     * `LINK_STATIC_EMITTER_TO_ENTITY` (0x651D3228960D08AF)
     */
    static linkStaticEmitterToEntity(emitterName: string, entity: Entity | number): void;
    /**
     * Load in named stream. Optionally can specify a sound set which contains the sound specified by name.
     *
     * Names for the streams can be found [here](https://gist.github.com/4mmonium/2bd2c9c54d6ca5cbdb7b156a82a3a85a), the list will be updated as more are found.
     * @param soundSet an optional sound set, default is null
     *
     * `LOAD_STREAM` (0x1F1F957154EC51DF)
     */
    static loadStream(streamName: string, soundSet: string): boolean;
    /**
     * Load in named stream. Optionally can specify a sound set which contains the sound specified by name.
     *
     * `LOAD_STREAM_WITH_START_OFFSET` (0x59C16B79F53B3712)
     */
    static loadStreamWithStartOffset(streamName: string, startOffset: number, soundSet: string): boolean;
    /**
     * This disables the radio station completely - it won't be selectable on the radio wheel or ever be heard coming from a vehicle/ambient emitter
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `LOCK_RADIO_STATION` (0x477D9DB48F889591)
     */
    static lockRadioStation(radioStationName: string, toggle: boolean): void;
    /**
     * `LOCK_RADIO_STATION_TRACK_LIST` (0xFF5E5EA2DCEEACF3)
     */
    static lockRadioStationTrackList(radioStation: string, trackListName: string): void;
    /**
     * `GET_MUSIC_PLAYTIME` (0xE7A0D23DC414507B)
     */
    static get musicPlaytime(): number;
    /**
     * `GET_MUSIC_VOL_SLIDER` (0x3A48AB4445D499BE)
     */
    static get musicVolSlider(): number;
    /**
     * `GET_NUM_UNLOCKED_RADIO_STATIONS` (0xF1620ECB50E01DE7)
     */
    static get numUnlockedRadioStations(): number;
    /**
     * Sets audio flag "OverrideMicrophoneSettings"
     *
     * Allows the script to ovverride the current microphone settings
     *
     * `OVERRIDE_MICROPHONE_SETTINGS` (0x75773E11BA459E90)
     */
    static overrideMicrophoneSettings(hash: number | string, toggle: boolean): void;
    /**
     * Sets the footstep tuning modes
     * @param scriptOverrides True to override with the given overridenMaterialHash, false to stop overriding
     *
     * `OVERRIDE_PLAYER_GROUND_MATERIAL` (0xD2CC78CD3D0B50F9)
     */
    static overridePlayerGroundMaterial(overriddenMaterialHash: number | string, scriptOverrides: boolean): void;
    /**
     * This native enables the audio flag "TrevorRageIsOverridden" and sets the voice effect to `voiceEffect`
     *
     * To clear the override use [RESET_TREVOR_RAGE](#\_0xE78503B10C4314E0)
     *
     * `OVERRIDE_TREVOR_RAGE` (0x13AD665062541A7E)
     */
    static overrideTrevorRage(voiceEffect: string): void;
    /**
     * This native allows a scripter to override the current underwater stream.
     * It needs to be called before going into the water
     *
     * It needs to also be called with OVERRIDE_UNDERWATER_STREAM("", false) in order to stop overriding.
     *
     * `OVERRIDE_UNDERWATER_STREAM` (0xF2A9CDABCEA04BD6)
     */
    static overrideUnderwaterStream(streamName: string, override: boolean): void;
    /**
     * To resume the conversation use [RESTART_SCRIPTED_CONVERSATION](#\_0x9AEB285D1818C9AC)
     *
     * `PAUSE_SCRIPTED_CONVERSATION` (0x8530AD776CD72B12)
     */
    static pauseScriptedConversation(finishCurrentLine: boolean): void;
    /**
     * @param speechParam See [`PLAY_PED_AMBIENT_SPEECH_NATIVE`](#\_0x8E04FEDD28D42462) for params
     *
     * `PLAY_AMBIENT_SPEECH_FROM_POSITION_NATIVE` (0xED640017ED337E45)
     */
    static playAmbientSpeechFromPositionNative(speechName: string, voiceName: string, coords: Vec3Like, speechParam: string): void;
    /**
     * `PLAY_DEFERRED_SOUND_FRONTEND` (0xCADA5A0D0702381E)
     */
    static playDeferredSoundFrontend(soundName: string, soundsetName: string): void;
    /**
     * `PLAY_END_CREDITS_MUSIC` (0xCD536C4D33DCC900)
     */
    static playEndCreditsMusic(bActive: boolean): void;
    /**
     * `GET_PLAYER_RADIO_STATION_GENRE` (0xA571991A7FE6CCEB)
     */
    static get playerRadioStationGenre(): number;
    /**
     * `GET_PLAYER_RADIO_STATION_INDEX` (0xE8AF77C4C06ADC93)
     */
    static get playerRadioStationIndex(): number;
    /**
     * `GET_PLAYER_RADIO_STATION_NAME` (0xF6D733C32076AD03)
     */
    static get playerRadioStationName(): string;
    /**
     * ```
     * Called 38 times in the scripts. There are 5 different audioNames used.
     *  One unknown removed below.
     * AUDIO::PLAY_MISSION_COMPLETE_AUDIO("DEAD");
     * AUDIO::PLAY_MISSION_COMPLETE_AUDIO("FRANKLIN_BIG_01");
     * AUDIO::PLAY_MISSION_COMPLETE_AUDIO("GENERIC_FAILED");
     * AUDIO::PLAY_MISSION_COMPLETE_AUDIO("TREVOR_SMALL_01");
     * ```
     *
     * `PLAY_MISSION_COMPLETE_AUDIO` (0xB138AAB8A70D3C69)
     */
    static playMissionCompleteAudio(audioName: string): void;
    /**
     * ```
     * All found occurrences in b617d, sorted alphabetically and identical lines removed: pastebin.com/RFb4GTny
     * AUDIO::PLAY_PED_RINGTONE("Remote_Ring", PLAYER::PLAYER_PED_ID(), 1);
     * AUDIO::PLAY_PED_RINGTONE("Dial_and_Remote_Ring", PLAYER::PLAYER_PED_ID(), 1);
     * ```
     *
     * `PLAY_PED_RINGTONE` (0xF9E56683CA8E11A5)
     */
    static playPedRingtone(ringtoneName: string, ped: Ped | number, p2: boolean): void;
    /**
     * ```
     * Plays the given police radio message.
     * All found occurrences in b617d, sorted alphabetically and identical lines removed: pastebin.com/GBnsQ5hr
     * ```
     *
     * `PLAY_POLICE_REPORT` (0xDFEBD56D9BD1EB16)
     */
    static playPoliceReport(name: string, p1: number): number;
    /**
     * Plays a preloaded stream back from the specified Vector3.
     *
     * `PLAY_STREAM_FROM_POSITION` (0x21442F412E8DE56B)
     */
    static playStreamFromPosition(coords: Vec3Like): void;
    /**
     * `PLAY_STREAM_FRONTEND` (0x58FCE43488F9F5F4)
     */
    static playStreamFrontend(): void;
    /**
     * `PLAY_SYNCHRONIZED_AUDIO_EVENT` (0x8B2FD4560E55DD2D)
     */
    static playSynchronizedAudioEvent(sceneId: number): boolean;
    /**
     * Similar to [START_SCRIPT_CONVERSATION](#\_0x6B17C62C9635D2DC), except that is starts the conversation off paused.
     *
     * A scripter can then kick off the conversation by calling [START_PRELOADED_CONVERSATION](#\_0x23641AFE870AF385).
     *
     * If they want to check that the conversation is done preloading, they can use [GET_IS_PRELOADED_CONVERSATION_READY](#\_0xE73364DB90778FFA)
     * @param addToBriefScreen Defaults to true
     * @param cloneConversation Defaults to false
     * @param interruptible Defaults to true
     *
     * `PRELOAD_SCRIPT_CONVERSATION` (0x3B3CAD6166916D87)
     */
    static preloadScriptConversation(displaySubtitles: boolean, addToBriefScreen: boolean, cloneConversation: boolean, interruptible: boolean): void;
    /**
     * @param addToBriefScreen Defaults to true
     *
     * `PRELOAD_SCRIPT_PHONE_CONVERSATION` (0x6004BCB0E226AAEA)
     */
    static preloadScriptPhoneConversation(displaySubtitles: boolean, addToBriefScreen: boolean): void;
    /**
     * Prepares any banks required to play the given alarm
     *
     * `PREPARE_ALARM` (0x9D74AE343DB65533)
     */
    static prepareAlarm(alarmName: string): boolean;
    /**
     * Prepares the specified music event. Preparing it in advance will preload any required data so that it's ready to play immediately.
     *
     * `PREPARE_MUSIC_EVENT` (0x1E5185B72EF5158A)
     */
    static prepareMusicEvent(eventName: string): boolean;
    /**
     * @param audioEvent The audio event name.
     * @param startOffsetMs Unused parameter (since v323)
     *
     * `PREPARE_SYNCHRONIZED_AUDIO_EVENT` (0xC7ABCACA4985A766)
     */
    static prepareSynchronizedAudioEvent(audioEvent: string, startOffsetMs: number): boolean;
    /**
     * `PREPARE_SYNCHRONIZED_AUDIO_EVENT_FOR_SCENE` (0x029FE7CD1B7E2E75)
     */
    static prepareSynchronizedAudioEventForScene(sceneId: number, audioEvent: string): boolean;
    /**
     * Creates a broken glass area
     *
     * `RECORD_BROKEN_GLASS` (0xFBE20329593DEC9D)
     */
    static recordBrokenGlass(coords: Vec3Like, radius: number): void;
    /**
     * Refreshes the closest shoreline using the nearest road position.
     *
     * `REFRESH_CLOSEST_OCEAN_SHORELINE` (0x5D2BFAAB8D956E0E)
     */
    static refreshClosestOceanShoreline(): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `REGISTER_SCRIPT_WITH_AUDIO` (0xC6ED9D5092438D91)
     */
    static registerScriptWithAudio(inChargeOfAudio: boolean): void;
    /**
     * This native has been marked as deprecated internally, please use [RELEASE_SCRIPT_AUDIO_BANK](#\_0x7A2D8AD0A9EB9C3F) instead.
     *
     * `RELEASE_AMBIENT_AUDIO_BANK` (0x65475A218FFAA93D)
     *
     * @deprecated
     */
    static releaseAmbientAudioBank(): void;
    /**
     * This native has been marked as deprecated internally, please use [RELEASE_SCRIPT_AUDIO_BANK](#\_0x7A2D8AD0A9EB9C3F) instead.
     *
     * `RELEASE_MISSION_AUDIO_BANK` (0x0EC92A1BF0857187)
     *
     * @deprecated
     */
    static releaseMissionAudioBank(): void;
    /**
     * Unloads the specified audioBank
     *
     * `RELEASE_NAMED_SCRIPT_AUDIO_BANK` (0x77ED170667F50170)
     */
    static releaseNamedScriptAudioBank(audioBank: string): void;
    /**
     * Unloads all audio banks requested by this script.
     *
     * `RELEASE_SCRIPT_AUDIO_BANK` (0x7A2D8AD0A9EB9C3F)
     */
    static releaseScriptAudioBank(): void;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `RELEASE_WEAPON_AUDIO` (0xCE4AC0439F607045)
     */
    static releaseWeaponAudio(): void;
    /**
     * ```
     *  Found in the b617d scripts, duplicates removed:
     *  AUDIO::_B4BBFD9CD8B3922B("V_CARSHOWROOM_PS_WINDOW_UNBROKEN");
     *  AUDIO::_B4BBFD9CD8B3922B("V_CIA_PS_WINDOW_UNBROKEN");
     *  AUDIO::_B4BBFD9CD8B3922B("V_DLC_HEIST_APARTMENT_DOOR_CLOSED");
     *  AUDIO::_B4BBFD9CD8B3922B("V_FINALEBANK_PS_VAULT_INTACT");
     *  AUDIO::_B4BBFD9CD8B3922B("V_MICHAEL_PS_BATHROOM_WITH_WINDOW");
     * ```
     *
     * For events like cars driving through windows, allows script to unocclude that window
     *
     * `REMOVE_PORTAL_SETTINGS_OVERRIDE` (0xB4BBFD9CD8B3922B)
     */
    static removePortalSettingsOverride(portalSettingsName: string): void;
    /**
     * This native is marked as deprecated internally, please use [REQUEST_SCRIPT_AUDIO_BANK](#\_0x2F844A8B08D76685)
     *
     * This native has a new argument on newer game builds:
     *
     * *   **playerBits**:
     *
     * `REQUEST_AMBIENT_AUDIO_BANK` (0xFE02FFBED8CA9D99)
     *
     * @deprecated
     */
    static requestAmbientAudioBank(bankName: string, bOverNetwork: boolean): boolean;
    /**
     * This native is marked as deprecated internally, please use [REQUEST_SCRIPT_AUDIO_BANK](#\_0x2F844A8B08D76685)
     *
     * This native has a new argument on newer game builds:
     *
     * *   **playerBits**:
     *
     * `REQUEST_MISSION_AUDIO_BANK` (0x7345BDD95E62E0F2)
     *
     * @deprecated
     */
    static requestMissionAudioBank(bankName: string, bOverNetwork: boolean): boolean;
    /**
     * This native has a new argument on newer game builds:
     *
     * *   **playerBits**:
     *
     * `REQUEST_SCRIPT_AUDIO_BANK` (0x2F844A8B08D76685)
     */
    static requestScriptAudioBank(bankName: string, bOverNetwork: boolean): boolean;
    /**
     * Clears the override set by [OVERRIDE_TREVOR_RAGE](#\_0x13AD665062541A7E)
     *
     * `RESET_TREVOR_RAGE` (0xE78503B10C4314E0)
     */
    static resetTrevorRage(): void;
    /**
     * Restarts a conversation that was previously paused with [PAUSE_SCRIPTED_CONVERSATION](#\_0x8530AD776CD72B12)
     *
     * `RESTART_SCRIPTED_CONVERSATION` (0x9AEB285D1818C9AC)
     */
    static restartScriptedConversation(): void;
    /**
     * Overrides wind elevation sounds
     *
     * `SCRIPT_OVERRIDES_WIND_ELEVATION` (0x70B8EC8FC108A634)
     */
    static scriptOverridesWindElevation(override: boolean, windElevationHashName: number | string): void;
    /**
     * Makes pedestrians sound their horn longer, faster and more agressive when they use their horn.
     *
     * `SET_AGGRESSIVE_HORNS` (0x395BF71085D1B1D9)
     */
    static setAggressiveHorns(toggle: boolean): void;
    /**
     * @param enabled Enables/disables a list of ambient zones for the duration of this script
     * @param forceUpdate Set to true to force a zone to become disabled even if its currently active, default behaviour is to only change state when the player leaves the zone.
     *
     * `SET_AMBIENT_ZONE_LIST_STATE` (0x9748FA4DE50CCE3E)
     */
    static setAmbientZoneListState(zoneListName: string, enabled: boolean, forceUpdate: boolean): void;
    /**
     * @param enabled Enables/disables a list of ambient zones persistently
     * @param forceUpdate Set to true to force a zone to become disabled even if its currently active, default behaviour is to only change state when the player leaves the zone.
     *
     * `SET_AMBIENT_ZONE_LIST_STATE_PERSISTENT` (0xF3638DAE8C4045E1)
     */
    static setAmbientZoneListStatePersistent(ambientZone: string, enabled: boolean, forceUpdate: boolean): void;
    /**
     * @param enabled Enables/disables an ambient zone for the duration of this script
     * @param forceUpdate Set to true to force a zone to become disabled even if its currently active, default behaviour is to only change state when the player leaves the zone.
     *
     * `SET_AMBIENT_ZONE_STATE` (0xBDA07E5950085E46)
     */
    static setAmbientZoneState(zoneName: string, enabled: boolean, forceUpdate: boolean): void;
    /**
     * @param enabled Enables/disables an ambient zone for the duration of this script
     * @param forceUpdate Set to true to force a zone to become disabled even if its currently active, default behaviour is to only change state when the player leaves the zone.
     *
     * `SET_AMBIENT_ZONE_STATE_PERSISTENT` (0x1D6650420CEC9D3B)
     */
    static setAmbientZoneStatePersistent(zoneName: string, enabled: boolean, forceUpdate: boolean): void;
    /**
     * Generic interface to toggle audio functionality, with auto-reset on script termination and support for multiple script threads
     *
     * Flags used in game scripts:
     * | Flag Name | Description of Usage |
     * | ----- | -------- |
     * | ActivateSwitchWheelAudio | |
     * | AllowAmbientSpeechInSlowMo | |
     * | AllowCutsceneOverScreenFade | |
     * | AllowForceRadioAfterRetune | |
     * | AllowPainAndAmbientSpeechToPlayDuringCutscene | |
     * | AllowPlayerAIOnMission | |
     * | AllowPoliceScannerWhenPlayerHasNoControl | |
     * | AllowRadioDuringSwitch | |
     * | AllowRadioOverScreenFade | |
     * | AllowScoreAndRadio | |
     * | AllowScriptedSpeechInSlowMo | |
     * | AvoidMissionCompleteDelay | |
     * | DisableAbortConversationForDeathAndInjury | |
     * | DisableAbortConversationForRagdoll | |
     * | DisableBarks | |
     * | DisableFlightMusic | |
     * | DisableNPCHeadsetSpeechAttenuation | |
     * | DisableReplayScriptStreamRecording | |
     * | EnableHeadsetBeep | |
     * | EnableMissileLockWarningForAllVehicles | |
     * | ForceConversationInterrupt | |
     * | ForceSeamlessRadioSwitch | |
     * | ForceSniperAudio | |
     * | FrontendRadioDisabled | |
     * | HoldMissionCompleteWhenPrepared | |
     * | IsDirectorModeActive |  Allows you to play speech infinitely without any pauses like in Director Mode. |
     * | IsPlayerOnMissionForSpeech | |
     * | ListenerReverbDisabled | |
     * | LoadMPData | |
     * | MobileRadioInGame | |
     * | OnlyAllowScriptTriggerPoliceScanner | |
     * | PlayerOnDLCHeist4Island | |
     * | PlayMenuMusic | |
     * | PoliceScannerDisabled | |
     * | ScriptedConvListenerMaySpeak | |
     * [...]
     *
     * `SET_AUDIO_FLAG` (0xB9EFD5C25018725A)
     */
    static setAudioFlag(flagName: string, toggle: boolean): void;
    /**
     * @param scene name of the scene
     * @param variableName name of the variable to add/change
     * @param value value to set the variable to
     *
     * `SET_AUDIO_SCENE_VARIABLE` (0xEF21A9EF089A2668)
     */
    static setAudioSceneVariable(scene: string, variableName: string, value: number): void;
    /**
     * Set a delay in milliseconds for the audio to be cleaned up when the script finishes.
     *
     * `SET_AUDIO_SCRIPT_CLEANUP_TIME` (0xA5F377B175A699C5)
     */
    static setAudioScriptCleanupTime(timeMs: number): void;
    /**
     * Needs to be called every frame.
     *
     * ```cpp
     * enum eAudSpecialEffectMode
     * {
     * 	kSpecialEffectModeNormal = 0,
     * 	kSpecialEffectModeUnderwater = 1,
     * 	kSpecialEffectModeStoned = 2,
     * 	kSpecialEffectModePauseMenu = 3,
     * 	kSpecialEffectModeSlowMotion = 4,
     * 	kSpecialEffectModeDrunkStage01 = 5,
     * 	kSpecialEffectModeDrunkStage02 = 6,
     * 	kSpecialEffectModeDrunkStage03 = 7,
     * 	NUM_AUDSPECIALEFFECTMODE
     * };
     * ```
     * @param mode Audio mode to apply this frame
     *
     * `SET_AUDIO_SPECIAL_EFFECT_MODE` (0x12561FCBB62D5B9C)
     */
    static setAudioSpecialEffectMode(mode: AudSpecialEffectMode | (number & {})): void;
    /**
     * Sets whether or not scripted conversation flow should be controlled by anim triggers
     * @param enable Pass in true to set conversation flow to be controlled by animation triggers.
     *
     * `SET_CONVERSATION_AUDIO_CONTROLLED_BY_ANIM` (0x0B568201DD99F0EB)
     */
    static setConversationAudioControlledByAnim(enable: boolean): void;
    /**
     * Used to determine whether conversation should use robot speech or not
     * @param isPlaceHolder Whether or not the conversation should use robot speech or not
     *
     * `SET_CONVERSATION_AUDIO_PLACEHOLDER` (0x61631F5DF50D1C34)
     */
    static setConversationAudioPlaceholder(isPlaceHolder: boolean): void;
    /**
     * Queues up a custom track list on the specified radio station. The content in the track list will be played as soon as possible.
     * The station does not have to be frozen.
     * @param forceNow wheter or not to interrupt the current track on the tracklist
     *
     * `SET_CUSTOM_RADIO_TRACK_LIST` (0x4E404A9361F75BB2)
     */
    static setCustomRadioTrackList(radioStation: string, trackListName: string, forceNow: boolean): void;
    /**
     * ```
     * All occurrences found in b617d, sorted alphabetically and identical lines removed:
     * AUDIO::SET_CUTSCENE_AUDIO_OVERRIDE("_AK");
     * AUDIO::SET_CUTSCENE_AUDIO_OVERRIDE("_CUSTOM");
     * AUDIO::SET_CUTSCENE_AUDIO_OVERRIDE("_TOOTHLESS");
     * ```
     *
     * Add a suffix to the cutscene audio name. Call before loading the cutscene.
     *
     * `SET_CUTSCENE_AUDIO_OVERRIDE` (0x3B4BF5F0859204D9)
     */
    static setCutsceneAudioOverride(name: string): void;
    /**
     * Retunes a named static emitter to the specified station
     *
     * `SET_EMITTER_RADIO_STATION` (0xACF57305B12AF907)
     */
    static setEmitterRadioStation(emitterName: string, radioStation: string): void;
    /**
     * `SET_ENTITY_FOR_NULL_CONV_PED` (0x892B6AB8F33606F5)
     */
    static setEntityForNullConvPed(speakerConversationIndex: number, entity: Entity | number): void;
    /**
     * Allows the radio to be played in the frontend.
     *
     * `SET_FRONTEND_RADIO_ACTIVE` (0xF7F26C6E9CC9EBB8)
     */
    static setFrontendRadioActive(active: boolean): void;
    /**
     * Sets the global radio signal level, lower value will cause radio static.
     * Used only a handful of times in scripts.
     * @param signalLevel Radio signal level.
     *
     * `SET_GLOBAL_RADIO_SIGNAL_LEVEL` (0x159B7318403A1CD8)
     */
    static setGlobalRadioSignalLevel(signalLevel: number): void;
    /**
     * `SET_GPS_ACTIVE` (0x3BD3F52BA9B1E4E8)
     */
    static setGpsActive(active: boolean): void;
    /**
     * `SET_INITIAL_PLAYER_STATION` (0x88795F13FACDA88D)
     */
    static setInitialPlayerStation(radioStation: string): void;
    /**
     * ```
     * If this is the correct name, what microphone? I know your TV isn't going to reach out and adjust your headset so..
     * ```
     *
     * `SET_MICROPHONE_POSITION` (0xB6AE90EDDE95C762)
     */
    static setMicrophonePosition(p0: boolean, coords1: Vec3Like, coords2: Vec3Like, coords3: Vec3Like): void;
    /**
     * `SET_MOBILE_PHONE_RADIO_STATE` (0xBF286C554784F3DF)
     */
    static setMobilePhoneRadioState(state: boolean): void;
    /**
     * `SET_MOBILE_RADIO_ENABLED_DURING_GAMEPLAY` (0x1098355A16064BB3)
     */
    static setMobileRadioEnabledDuringGameplay(toggle: boolean): void;
    /**
     * Overrides the calculated ped density that is used to modulate the ambient ped walla sounds (in exteriors only)
     *
     * If you want to use this for interiors, use [SET_PED_INTERIOR_WALLA_DENSITY](#\_0x8BF907833BE275DE)
     * @param density desired walla density
     * @param applyValue how much the desired density affects the actual one
     *
     * `SET_PED_WALLA_DENSITY` (0x149AEE66F0CB3A99)
     */
    static setPedWallaDensity(density: number, applyValue: number): void;
    /**
     * `SET_PORTAL_SETTINGS_OVERRIDE` (0x044DBAD7A7FA2BE5)
     */
    static setPortalSettingsOverride(oldPortalSettingsName: string, newPortalSettingsName: string): void;
    /**
     * @param enabled enables/disables a positioned emitter for the player vehicle radio
     *
     * `SET_POSITIONED_PLAYER_VEHICLE_RADIO_EMITTER_ENABLED` (0xDA07819E452FFE8F)
     */
    static setPositionedPlayerVehicleRadioEmitterEnabled(enabled: boolean): void;
    /**
     * `SET_POSITION_FOR_NULL_CONV_PED` (0x33E3C6C6F2F0B506)
     */
    static setPositionForNullConvPed(speakerConversationIndex: number, coords: Vec3Like): void;
    /**
     * @param toggle if true the radio will automatically unfreeze as soon as the player gets in a vehicle
     *
     * `SET_RADIO_AUTO_UNFREEZE` (0xC1AA9F53CE982990)
     */
    static setRadioAutoUnfreeze(toggle: boolean): void;
    /**
     * `SET_RADIO_FRONTEND_FADE_TIME` (0x2C96CDB04FCA358E)
     */
    static setRadioFrontendFadeTime(fadeTime: number): void;
    /**
     * Doesn't have an effect in Story Mode.
     *
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_RADIO_STATION_IS_VISIBLE` (0x4CAFEBFA21EC188D)
     */
    static setRadioStationIsVisible(radioStation: string, toggle: boolean): void;
    /**
     * ```
     * 6 calls in the b617d scripts, removed identical lines:
     * AUDIO::SET_RADIO_STATION_MUSIC_ONLY("RADIO_01_CLASS_ROCK", 1);
     * AUDIO::SET_RADIO_STATION_MUSIC_ONLY(AUDIO::GET_RADIO_STATION_NAME(10), 0);
     * AUDIO::SET_RADIO_STATION_MUSIC_ONLY(AUDIO::GET_RADIO_STATION_NAME(10), 1);
     * ```
     *
     * `SET_RADIO_STATION_MUSIC_ONLY` (0x774BD811F656A122)
     */
    static setRadioStationMusicOnly(radioStation: string, toggle: boolean): void;
    /**
     * ```
     * Sets radio station by index.
     * ```
     *
     * `SET_RADIO_TO_STATION_INDEX` (0xA619B168B8A8570F)
     */
    static setRadioToStationIndex(radioStation: number): void;
    /**
     * Find the radio station list [here](https://gist.github.com/4mmonium/b47d6512a2d992cbf4eea15d9038b581)
     *
     * `SET_RADIO_TO_STATION_NAME` (0xC69EDA28699D5107)
     */
    static setRadioToStationName(stationName: string): void;
    /**
     * ```
     * Only found this one in the decompiled scripts:
     * AUDIO::SET_RADIO_TRACK("RADIO_03_HIPHOP_NEW", "ARM1_RADIO_STARTS");
     * ```
     *
     * `SET_RADIO_TRACK` (0xB39786F201FEE30B)
     */
    static setRadioTrack(radioStation: string, radioTrack: string): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_RADIO_TRACK_MIX` (0x2CB0075110BE1E56)
     */
    static setRadioTrackMix(radioStationName: string, mixName: string, p2: number): void;
    /**
     * `SET_SCRIPT_UPDATE_DOOR_AUDIO` (0x06C0023BED16DD6B)
     */
    static setScriptUpdateDoorAudio(doorHash: number | string, toggle: boolean): void;
    /**
     * ```
     * Example:
     * AUDIO::SET_STATIC_EMITTER_ENABLED((Any*)"LOS_SANTOS_VANILLA_UNICORN_01_STAGE", false);    AUDIO::SET_STATIC_EMITTER_ENABLED((Any*)"LOS_SANTOS_VANILLA_UNICORN_02_MAIN_ROOM", false);    AUDIO::SET_STATIC_EMITTER_ENABLED((Any*)"LOS_SANTOS_VANILLA_UNICORN_03_BACK_ROOM", false);
     * This turns off surrounding sounds not connected directly to peds.
     * ```
     *
     * `SET_STATIC_EMITTER_ENABLED` (0x399D2D3B33F1B8EB)
     */
    static setStaticEmitterEnabled(emitterName: string, toggle: boolean): void;
    /**
     * `SET_USER_RADIO_CONTROL_ENABLED` (0x19F21E63AE6EAE4E)
     */
    static setUserRadioControlEnabled(toggle: boolean): void;
    /**
     * ```
     * SET_VARIABLE_ON_*
     * ```
     *
     * `SET_VARIABLE_ON_CUTSCENE_AUDIO` (0xBCC29F935ED07688)
     */
    static setVariableOnCutsceneAudio(variableName: string, value: number): void;
    /**
     * ```
     * From the scripts, p0:
     * "ArmWrestlingIntensity",
     * "INOUT",
     * "Monkey_Stream",
     * "ZoomLevel"
     * ```
     *
     * `SET_VARIABLE_ON_STREAM` (0x2F9D3834AEB9EF79)
     */
    static setVariableOnStream(p0: string, p1: number): void;
    /**
     * ```
     * AUDIO::SET_VARIABLE_ON_UNDER_WATER_STREAM("inTunnel", 1.0);
     * AUDIO::SET_VARIABLE_ON_UNDER_WATER_STREAM("inTunnel", 0.0);
     * ```
     *
     * `SET_VARIABLE_ON_UNDER_WATER_STREAM` (0x733ADF241531E5C2)
     */
    static setVariableOnUnderWaterStream(variableName: string, value: number): void;
    /**
     * `SKIP_RADIO_FORWARD` (0x6DDBBDD98E2E9C25)
     */
    static skipRadioForward(): void;
    /**
     * `SKIP_TO_NEXT_SCRIPTED_CONVERSATION_LINE` (0x9663FE6B7A61EB00)
     */
    static skipToNextScriptedConversationLine(): void;
    /**
     * You should call [PREPARE_ALARM](#\_0x9D74AE343DB65533) and wait for its value to be true before using this
     *
     * `START_ALARM` (0x0355EF116C4C97B2)
     */
    static startAlarm(alarmName: string, skipStartup: boolean): void;
    /**
     * ```
     * Used to prepare a scene where the surrounding sound is muted or a bit changed. This does not play any sound.
     * List of all usable scene names found in b617d. Sorted alphabetically and identical names removed: pastebin.com/MtM9N9CC
     * ```
     *
     * `START_AUDIO_SCENE` (0x013A80FC08F6E4F2)
     */
    static startAudioScene(scene: string): boolean;
    /**
     * For use with [PRELOAD_SCRIPT_CONVERSATION](#\_0x3B3CAD6166916D87) and [GET_IS_PRELOADED_CONVERSATION_READY](#\_0xE73364DB90778FFA)
     *
     * `START_PRELOADED_CONVERSATION` (0x23641AFE870AF385)
     */
    static startPreloadedConversation(): void;
    /**
     * @param addToBriefScreen Defaults to true
     * @param cloneConversation Defaults to false
     * @param interruptible Defaults to true
     *
     * `START_SCRIPT_CONVERSATION` (0x6B17C62C9635D2DC)
     */
    static startScriptConversation(displaySubtitles: boolean, addToBriefScreen: boolean, cloneConversation: boolean, interruptible: boolean): void;
    /**
     * @param addToBriefScreen Defaults to true
     *
     * `START_SCRIPT_PHONE_CONVERSATION` (0x252E5F915EABB675)
     */
    static startScriptPhoneConversation(displaySubtitles: boolean, addToBriefScreen: boolean): void;
    /**
     * @param instantStop Whether to kill the alarm instantly, or to let the audio system turn it off when it becomes inaudible
     *
     * `STOP_ALARM` (0xA1CADDCD98415A41)
     */
    static stopAlarm(alarmName: string, instantStop: boolean): void;
    /**
     * @param instantStop Whether to kill the alarm instantly, or to let the audio system turn it off when it becomes inaudible
     *
     * `STOP_ALL_ALARMS` (0x2F794A877ADD4C92)
     */
    static stopAllAlarms(instantStop: boolean): void;
    /**
     * Stops the named mixing scene (which was previously started by this script)
     *
     * `STOP_AUDIO_SCENE` (0xDFE8422B3B94E688)
     */
    static stopAudioScene(sceneName: string): void;
    /**
     * Stops all mixed scenes which were previously started by this script
     *
     * `STOP_AUDIO_SCENES` (0xBAC7FC81A75EC1A1)
     */
    static stopAudioScenes(): void;
    /**
     * Stops audio for the current cutscene.
     *
     * `STOP_CUTSCENE_AUDIO` (0x806058BBDC136E06)
     */
    static stopCutsceneAudio(): void;
    /**
     * `STOP_SCRIPTED_CONVERSATION` (0xD79DEEFB53455EBA)
     */
    static stopScriptedConversation(finishCurrentLine: boolean): number;
    /**
     * Stops all smoke grenade sounds
     *
     * `STOP_SMOKE_GRENADE_EXPLOSION_SOUNDS` (0xE4E6DD5566D28C82)
     */
    static stopSmokeGrenadeExplosionSounds(): void;
    /**
     * `STOP_STREAM` (0xA4718A1419D18151)
     */
    static stopStream(): void;
    /**
     * `STOP_SYNCHRONIZED_AUDIO_EVENT` (0x92D6A88E64A94430)
     */
    static stopSynchronizedAudioEvent(p0: number): boolean;
    /**
     * `GET_STREAM_PLAY_TIME` (0x4E72BBDBCA58A3DB)
     */
    static get streamPlayTime(): number;
    /**
     * ```
     * List of all usable event names found in b617d used with this native. Sorted alphabetically and identical names removed: pastebin.com/RzDFmB1W
     * All music event names found in the b617d scripts: pastebin.com/GnYt0R3P
     * ```
     *
     * `TRIGGER_MUSIC_EVENT` (0x706D57B0F50DA710)
     */
    static triggerMusicEvent(eventName: string): boolean;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * Removes all instances of a given context block.
     * @param groupName Context group name to unblock.
     *
     * `UNBLOCK_SPEECH_CONTEXT_GROUP` (0x2ACABED337622DF2)
     */
    static unblockSpeechContextGroup(groupName: string): void;
    /**
     * `UNFREEZE_RADIO_STATION` (0xFC00454CF60B91DD)
     */
    static unfreezeRadioStation(radioStation: string): void;
    /**
     * `UNLOCK_MISSION_NEWS_STORY` (0xB165AB7C248B2DC1)
     */
    static unlockMissionNewsStory(newsStory: number): void;
    /**
     * ```
     * AUDIO::UNLOCK_RADIO_STATION_TRACK_LIST("RADIO_16_SILVERLAKE", "MIRRORPARK_LOCKED");
     * ```
     *
     * `UNLOCK_RADIO_STATION_TRACK_LIST` (0x031ACB6ABA18C729)
     */
    static unlockRadioStationTrackList(radioStation: string, trackListName: string): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * ```
     * On last-gen this just runs blr and this func is called by several other functions other then the native's table.
     * ```
     *
     * `UNREGISTER_SCRIPT_WITH_AUDIO` (0xA8638BE228D4751A)
     */
    static unregisterScriptWithAudio(): void;
    /**
     * Unloads tennis vocalization banks loaded with [`REQUEST_TENNIS_BANKS`](#\_0x4ADA3F19BE4A6047).
     *
     * `UNREQUEST_TENNIS_BANKS` (0x0150B6FF25A9E2E5)
     */
    static unrequestTennisBanks(): void;
    /**
     * Unlocks any available DJ radio tracks based on the tuneable status
     *
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `UPDATE_UNLOCKABLE_DJ_RADIO_TRACKS` (0x47AED84213A47510)
     */
    static updateUnlockableDjRadioTracks(allowTrackReprioritization: boolean): void;
}
