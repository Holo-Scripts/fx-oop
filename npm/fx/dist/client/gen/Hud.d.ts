import type { BusySpinnerType } from "../../shared/enums/BusySpinnerType.js";
import type { HudColours } from "../../shared/enums/HudColours.js";
import type { HudIndexes } from "../../shared/enums/HudIndexes.js";
import type { InstructionalButtonTypes } from "../../shared/enums/InstructionalButtonTypes.js";
import type { MousePointerStyle } from "../../shared/enums/MousePointerStyle.js";
import type { MpGamerTagComponent } from "../../shared/enums/MpGamerTagComponent.js";
import type { PauseMenuState } from "../../shared/enums/PauseMenuState.js";
import type { TextFonts } from "../../shared/enums/TextFonts.js";
import type { Vec2Like } from "../../shared/vector2.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { type Color } from "../color-kit.js";
import { Entity, Ped } from "./Entity.js";
export interface TextOptions {
    /** Default 0.35. */
    scale?: number;
    /** Default 4. */
    font?: TextFonts | (number & {});
    /** Default white. */
    color?: Color;
    /** Default true. */
    shadow?: boolean;
    /** Default false. */
    outline?: boolean;
    /** Default true. */
    centre?: boolean;
}
export interface NotifyPicture {
    /** Texture dictionary, such as "CHAR_DEFAULT". */
    dict: string;
    /** Texture name, defaults to `dict`. */
    name?: string;
    sender?: string;
    subject?: string;
    icon?: number;
}
export interface NotifyOptions {
    /** Blink. */
    important?: boolean;
    /** HUD colour index (THEFEED_SET_NEXT_POST_BACKGROUND_COLOR). */
    background?: number;
    picture?: NotifyPicture;
}
export type BigmapMode = "normal" | "expanded" | "full";
export declare class Hud {
    private constructor();
    /**
     * Does stuff like this:\
     * gyazo.com/7fcb78ea3520e3dbc5b2c0c0f3712617\
     * Example:\
     * int GetHash = GET_HASH_KEY("fe_menu_version_corona_lobby");\
     * ACTIVATE_FRONTEND_MENU(GetHash, 0, -1);\
     * BOOL p1 is a toggle to define the game in pause.\
     * int p2 is unknown but -1 always works, not sure why though.\
     * \[30/03/2017] ins1de :\
     * the int p2 is actually a component variable. When the pause menu is visible, it opens the tab related to it.\
     * Example : Function.Call(Hash.ACTIVATE_FRONTEND_MENU,-1171018317, 0, 42);\
     * Result : Opens the "Online" tab without pausing the menu, with -1 it opens the map.
     *
     * Below is a list of all known Frontend Menu Hashes.
     *
     * *   FE_MENU_VERSION_SP_PAUSE
     * *   FE_MENU_VERSION_MP_PAUSE
     * *   FE_MENU_VERSION_CREATOR_PAUSE
     * *   FE_MENU_VERSION_CUTSCENE_PAUSE
     * *   FE_MENU_VERSION_SAVEGAME
     * *   FE_MENU_VERSION_PRE_LOBBY
     * *   FE_MENU_VERSION_LOBBY
     * *   FE_MENU_VERSION_MP_CHARACTER_SELECT
     * *   FE_MENU_VERSION_MP_CHARACTER_CREATION
     * *   FE_MENU_VERSION_EMPTY
     * *   FE_MENU_VERSION_EMPTY_NO_BACKGROUND
     * *   FE_MENU_VERSION_TEXT_SELECTION
     * *   FE_MENU_VERSION_CORONA
     * *   FE_MENU_VERSION_CORONA_LOBBY
     * *   FE_MENU_VERSION_CORONA_JOINED_PLAYERS
     * *   FE_MENU_VERSION_CORONA_INVITE_PLAYERS
     * *   FE_MENU_VERSION_CORONA_INVITE_FRIENDS
     * *   FE_MENU_VERSION_CORONA_INVITE_CREWS
     * *   FE_MENU_VERSION_CORONA_INVITE_MATCHED_PLAYERS
     * *   FE_MENU_VERSION_CORONA_INVITE_LAST_JOB_PLAYERS
     * *   FE_MENU_VERSION_CORONA_RACE
     * *   FE_MENU_VERSION_CORONA_BETTING
     * *   FE_MENU_VERSION_JOINING_SCREEN
     * *   FE_MENU_VERSION_LANDING_MENU
     * *   FE_MENU_VERSION_LANDING_KEYMAPPING_MENU
     *
     * `ACTIVATE_FRONTEND_MENU` (0xEF01D36B9C9D0C7B)
     */
    static activateFrontendMenu(menuhash: number | string, togglePause: boolean, component: number): void;
    /**
     * @param addToBrief Toggles if the next help message will be shown in Pause Menu > Info > Help.
     *
     * `ADD_NEXT_MESSAGE_TO_PREVIOUS_BRIEFS` (0x60296AF4BA14ABC5)
     */
    static addNextMessageToPreviousBriefs(addToBrief: boolean): void;
    /**
     * `ADD_POINT_TO_GPS_CUSTOM_ROUTE` (0x311438A071DD9B1A)
     */
    static addPointToGpsCustomRoute(coords: Vec3Like): void;
    /**
     * `ADD_POINT_TO_GPS_MULTI_ROUTE` (0xA905192A6781C41B)
     */
    static addPointToGpsMultiRoute(coords: Vec3Like): void;
    /**
     * Adds a float to a text component placeholder, replacing `~1~` in the current text command's text label.
     *
     * ![Example output](https://i.imgur.com/jvuQ0II.png)
     * @param value The number to substitute in the label.
     * @param decimalPlaces How many decimal places to add
     *
     * `ADD_TEXT_COMPONENT_FLOAT` (0xE7DCB5B874BCD96E)
     */
    static addTextComponentFloat(value: number, decimalPlaces: number): void;
    /**
     * @param value The integer to add to the string
     * @param commaSeparated Whether or not to add comma seperators. So if true 1000 would become 1,000.
     *
     * `ADD_TEXT_COMPONENT_FORMATTED_INTEGER` (0x0E4C749FF9DE9CC4)
     */
    static addTextComponentFormattedInteger(value: number, commaSeparated: boolean): void;
    /**
     * `ADD_TEXT_COMPONENT_INTEGER` (0x03B504CF259931BC)
     */
    static addTextComponentInteger(value: number): void;
    /**
     * Certain characters like `<` will have to be escaped using html entities (e.g. `&lt;`), otherwise the text wont display properly.
     *
     * `ADD_TEXT_COMPONENT_SUBSTRING_KEYBOARD_DISPLAY` (0x5F68520888E69014)
     */
    static addTextComponentSubstringKeyboardDisplay(string_: string): void;
    /**
     * ```
     * p1 was always -1
     * ```
     *
     * `ADD_TEXT_COMPONENT_SUBSTRING_PHONE_NUMBER` (0x761B77454205A61D)
     */
    static addTextComponentSubstringPhoneNumber(p0: string, p1: number): void;
    /**
     * Adds an arbitrary string as a text component placeholder, replacing `~a~` in the current text command's text label.
     *
     * See the documentation on text formatting for more information.
     * @param text A string to add of up to 99 characters. This can contain additional `~` formatting directives.
     *
     * `ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME` (0x6C188BE134E074AA)
     */
    static addTextComponentSubstringPlayerName(text: string): void;
    /**
     * `ADD_TEXT_COMPONENT_SUBSTRING_TEXT_LABEL` (0xC63CD5D2920ACBE7)
     */
    static addTextComponentSubstringTextLabel(labelName: string): void;
    /**
     * ```
     * It adds the localized text of the specified GXT entry name. Eg. if the argument is GET_HASH_KEY("ES_HELP"), adds "Continue". Just uses a text labels hash key
     * ```
     *
     * `ADD_TEXT_COMPONENT_SUBSTRING_TEXT_LABEL_HASH_KEY` (0x17299B63C7683A2B)
     */
    static addTextComponentSubstringTextLabelHashKey(gxtEntryHash: number | string): void;
    /**
     * ```
     * Adds a timer (e.g. "00:00:00:000"). The appearance of the timer depends on the flags, which needs more research.
     * ```
     *
     * `ADD_TEXT_COMPONENT_SUBSTRING_TIME` (0x1115F16B8AB9E8BF)
     */
    static addTextComponentSubstringTime(timestamp: number, flags: number): void;
    /**
     * ```
     * This native (along with 0x5F68520888E69014 and 0x6C188BE134E074AA) do not actually filter anything. They simply add the provided text (as of 944)
     * ```
     *
     * `ADD_TEXT_COMPONENT_SUBSTRING_WEBSITE` (0x94CF4AC034C9C986)
     */
    static addTextComponentSubstringWebsite(website: string): void;
    /**
     * Allows opening the pause menu this frame, when the player is dead.
     *
     * `ALLOW_PAUSE_MENU_WHEN_DEAD_THIS_FRAME` (0xCC3FDDED67BCFC63)
     */
    static allowPauseMenuWhenDeadThisFrame(): void;
    /**
     * `ALLOW_SONAR_BLIPS` (0x60734CC207C9833C)
     */
    static allowSonarBlips(toggle: boolean): void;
    /**
     * ```
     * Initializes the text entry for the the text next to a loading prompt. All natives for for building UI texts can be used here
     * BEGIN_TEXT_COMMAND_PRINT
     * e.g
     * void StartLoadingMessage(char *text, int spinnerType = 3)
     * 	{
     * _SET_LOADING_PROMPT_TEXT_ENTRY("STRING");
     * ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(text);
     * _SHOW_LOADING_PROMPT(spinnerType);
     * 	}
     * /*OR*\/
     * 	void ShowLoadingMessage(char *text, int spinnerType = 3, int timeMs = 10000)
     * 	{
     * _SET_LOADING_PROMPT_TEXT_ENTRY("STRING");
     * ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(text);
     * _SHOW_LOADING_PROMPT(spinnerType);
     * WAIT(timeMs);
     * _REMOVE_LOADING_PROMPT();
     * 	}
     * These are some localized strings used in the loading spinner.
     * "PM_WAIT"                   = Please Wait
     * "CELEB_WPLYRS"              = Waiting For Players.
     * "CELL_SPINNER2"             = Scanning storage.
     * "ERROR_CHECKYACHTNAME" = Registering your yacht's name. Please wait.
     * "ERROR_CHECKPROFANITY"   = Checking your text for profanity. Please wait.
     * "FM_COR_AUTOD"                        = Just spinner no text
     * "FM_IHELP_WAT2"                        = Waiting for other players
     * "FM_JIP_WAITO"                            = Game options are being set
     * "FMMC_DOWNLOAD"                    = Downloading
     * "FMMC_PLYLOAD"                         = Loading
     * "FMMC_STARTTRAN"                    = Launching session
     * "HUD_QUITTING"                           =  Quiting session
     * "KILL_STRIP_IDM"                         = Waiting for to accept
     * "MP_SPINLOADING"                      = Loading
     * ```
     *
     * `BEGIN_TEXT_COMMAND_BUSYSPINNER_ON` (0xABA17D7CE615ADBF)
     */
    static beginTextCommandBusyspinnerOn(string_: string): void;
    /**
     * ```
     * clears a print text command with this text
     * ```
     *
     * `BEGIN_TEXT_COMMAND_CLEAR_PRINT` (0xE124FA80A759019C)
     */
    static beginTextCommandClearPrint(text: string): void;
    /**
     * ```
     * Used to be known as _SET_TEXT_COMPONENT_FORMAT
     * ```
     *
     * `BEGIN_TEXT_COMMAND_DISPLAY_HELP` (0x8509B634FBE7DA11)
     */
    static beginTextCommandDisplayHelp(inputType: string): void;
    /**
     * ```
     * The following were found in the decompiled script files:
     * STRING, TWOSTRINGS, NUMBER, PERCENTAGE, FO_TWO_NUM, ESMINDOLLA, ESDOLLA, MTPHPER_XPNO, AHD_DIST, CMOD_STAT_0, CMOD_STAT_1, CMOD_STAT_2, CMOD_STAT_3, DFLT_MNU_OPT, F3A_TRAFDEST, ES_HELP_SOC3
     * ESDOLLA
     * ESMINDOLLA - cash (negative)
     * Used to be known as _SET_TEXT_ENTRY
     * ```
     *
     * `BEGIN_TEXT_COMMAND_DISPLAY_TEXT` (0x25FBB336DF1804CB)
     */
    static beginTextCommandDisplayText(text: string): void;
    /**
     * ```
     * BEGIN_TEXT_COMMAND_*
     * Example:
     * _BEGIN_TEXT_COMMAND_GET_WIDTH("NUMBER");
     * ADD_TEXT_COMPONENT_FLOAT(69.420f, 2);
     * float width = _END_TEXT_COMMAND_GET_WIDTH(1);
     * ```
     *
     * `BEGIN_TEXT_COMMAND_GET_WIDTH` (0x54CE8AC98E120CAB)
     */
    static beginTextCommandGetWidth(text: string): void;
    /**
     * ```
     * nothin doin.
     * BOOL Message(char* text)
     * 	{
     * BEGIN_TEXT_COMMAND_IS_MESSAGE_DISPLAYED("STRING");
     * ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(text);
     * return END_TEXT_COMMAND_IS_MESSAGE_DISPLAYED();
     * 	}
     * ```
     *
     * `BEGIN_TEXT_COMMAND_IS_MESSAGE_DISPLAYED` (0x853648FD1063A213)
     */
    static beginTextCommandIsMessageDisplayed(text: string): void;
    /**
     * @param labelName Text entry name. This can be created using [`AddTextEntry`](#\_0x32CA01C3).
     *
     * `BEGIN_TEXT_COMMAND_IS_THIS_HELP_MESSAGE_BEING_DISPLAYED` (0x0A24DA3A41B718F5)
     */
    static beginTextCommandIsThisHelpMessageBeingDisplayed(labelName: string): void;
    /**
     * ```
     * get's line count
     * int GetLineCount(char *text, float x, float y)
     * 	{
     * _BEGIN_TEXT_COMMAND_LINE_COUNT("STRING");
     *                 ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(text);
     * return _END_TEXT_COMMAND_GET_LINE_COUNT(x, y);
     * 	}
     * ```
     *
     * `BEGIN_TEXT_COMMAND_LINE_COUNT` (0x521FB041D93DD0E4)
     */
    static beginTextCommandLineCount(entry: string): void;
    /**
     * `BEGIN_TEXT_COMMAND_OBJECTIVE` (0x23D69E0465570028)
     */
    static beginTextCommandObjective(p0: string): void;
    /**
     * `BEGIN_TEXT_COMMAND_OVERRIDE_BUTTON_TEXT` (0x8F9EE5687F8EECCD)
     */
    static beginTextCommandOverrideButtonText(gxtEntry: string): void;
    /**
     * ```
     * Used to be known as _SET_TEXT_ENTRY_2
     * void ShowSubtitle(char *text)
     * {
     * 	BEGIN_TEXT_COMMAND_PRINT("STRING");
     * 	ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(text);
     * 	END_TEXT_COMMAND_PRINT(2000, 1);
     * }
     * ```
     *
     * `BEGIN_TEXT_COMMAND_PRINT` (0xB87A37EEB7FAA67D)
     */
    static beginTextCommandPrint(GxtEntry: string): void;
    /**
     * Starts a text command to change the name of a blip displayed in the pause menu.
     *
     * This should be paired with [`END_TEXT_COMMAND_SET_BLIP_NAME`](#\_0xBC38B49BCB83BC9B), once adding all required text components.
     * @param textLabel The text label to set.
     *
     * `BEGIN_TEXT_COMMAND_SET_BLIP_NAME` (0xF9113A30DE5C6670)
     */
    static beginTextCommandSetBlipName(textLabel: string): void;
    /**
     * Declares the entry type of a notification, for example "STRING".
     * int ShowNotification(char \*text)
     * {
     * BEGIN_TEXT_COMMAND_THEFEED_POST("STRING");
     * ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(text);
     * return \_DRAW_NOTIFICATION(1, 1);
     * }
     * @param text The text label to use.
     *
     * `BEGIN_TEXT_COMMAND_THEFEED_POST` (0x202709F4C58A0424)
     */
    static beginTextCommandThefeedPost(text: string): void;
    /**
     * `BUSYSPINNER_IS_DISPLAYING` (0xB2A592B04648A9CB)
     */
    static busyspinnerIsDisplaying(): boolean;
    /**
     * `BUSYSPINNER_IS_ON` (0xD422FCC5F239A915)
     */
    static busyspinnerIsOn(): boolean;
    /**
     * ```
     * Removes the loading prompt at the bottom right of the screen.
     * ```
     *
     * `BUSYSPINNER_OFF` (0x10D373323E5B9C0D)
     */
    static busyspinnerOff(): void;
    /**
     * ```
     * Displays cash change notifications on HUD.
     * ```
     *
     * `CHANGE_FAKE_MP_CASH` (0x0772DF77852C2E30)
     */
    static changeFakeMpCash(cash: number, bank: number): void;
    /**
     * `CLEAR_ADDITIONAL_TEXT` (0x2A179DF17CCF04CD)
     */
    static clearAdditionalText(p0: number, p1: boolean): void;
    /**
     * Clears all active blip routes that have been set with [`SetBlipRoute`](#\_0x3E160C90).
     *
     * `CLEAR_ALL_BLIP_ROUTES` (0xD12882D3FF82BF11)
     */
    static clearAllBlipRoutes(): void;
    /**
     * `CLEAR_ALL_HELP_MESSAGES` (0x6178F68A87A4D3A0)
     */
    static clearAllHelpMessages(): void;
    /**
     * `CLEAR_BRIEF` (0x9D292F73ADBD9313)
     */
    static clearBrief(): void;
    /**
     * `CLEAR_DYNAMIC_PAUSE_MENU_ERROR_MESSAGE` (0x7792424AA0EAC32E)
     */
    static clearDynamicPauseMenuErrorMessage(): void;
    /**
     * `CLEAR_FLOATING_HELP` (0x50085246ABD3FEFA)
     */
    static clearFloatingHelp(hudIndex: number, p1: boolean): void;
    /**
     * `CLEAR_GPS_CUSTOM_ROUTE` (0xE6DE0561D9232A64)
     */
    static clearGpsCustomRoute(): void;
    /**
     * ```
     * Clears the GPS flags. Only the script that originally called SET_GPS_FLAGS can clear them.
     * Doesn't seem like the flags are actually read by the game at all.
     * ```
     *
     * `CLEAR_GPS_FLAGS` (0x21986729D6A3A830)
     */
    static clearGpsFlags(): void;
    /**
     * Does the same as [`SET_GPS_MULTI_ROUTE_RENDER(false)`](#\_0x3DDA37128DD1ACA8)
     *
     * `CLEAR_GPS_MULTI_ROUTE` (0x67EEDEA1B9BAFD94)
     */
    static clearGpsMultiRoute(): void;
    /**
     * `CLEAR_GPS_PLAYER_WAYPOINT` (0xFF4FB7C8CDFA3DA7)
     */
    static clearGpsPlayerWaypoint(): void;
    /**
     * ```
     * Does the same as SET_RACE_TRACK_RENDER(false);
     * ```
     *
     * `CLEAR_GPS_RACE_TRACK` (0x7AA5B4CE533C858B)
     */
    static clearGpsRaceTrack(): void;
    /**
     * `CLEAR_HELP` (0x8DFCED7A656F8802)
     */
    static clearHelp(toggle: boolean): void;
    /**
     * `CLEAR_PED_IN_PAUSE_MENU` (0x5E62BE5DC58E9E06)
     */
    static clearPedInPauseMenu(): void;
    /**
     * `CLEAR_PRINTS` (0xCC33FA791322B9D9)
     */
    static clearPrints(): void;
    /**
     * `CLEAR_RACE_GALLERY_BLIPS` (0x2708FC083123F9FF)
     */
    static clearRaceGalleryBlips(): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `CLEAR_REMINDER_MESSAGE` (0xB57D8DD645CFA2CF)
     */
    static clearReminderMessage(): void;
    /**
     * `CLEAR_SMALL_PRINTS` (0x2CEA2839313C09AC)
     */
    static clearSmallPrints(): void;
    /**
     * ```
     * p0: found arguments in the b617d scripts: pastebin.com/X5akCN7z
     * ```
     *
     * `CLEAR_THIS_PRINT` (0xCF708001E1E536DD)
     */
    static clearThisPrint(p0: string): void;
    /**
     * `CLOSE_MULTIPLAYER_CHAT` (0x1AC8F4AD40E22127)
     */
    static closeMultiplayerChat(): void;
    /**
     * `CLOSE_SOCIAL_CLUB_MENU` (0xD2B32BE3FC1626C6)
     */
    static closeSocialClubMenu(): void;
    /**
     * ```
     * if (HUD::GET_CURRENT_FRONTEND_MENU_VERSION() == joaat("fe_menu_version_empty_no_background"))
     * ```
     *
     * `GET_CURRENT_FRONTEND_MENU_VERSION` (0x2309595AD6145265)
     */
    static get currentFrontendMenuVersion(): number;
    /**
     * `GET_CURRENT_WEBPAGE_ID` (0x01A358D9128B7A86)
     */
    static get currentWebpageId(): number;
    /**
     * `GET_CURRENT_WEBSITE_ID` (0x97D47996FC48CBAD)
     */
    static get currentWebsiteId(): number;
    /**
     * ```
     * This function is hard-coded to always return 1.
     * ```
     *
     * `GET_DEFAULT_SCRIPT_RENDERTARGET_RENDER_ID` (0x52F0982D7FD156B6)
     */
    static get defaultScriptRendertargetRenderId(): number;
    /**
     * `DELETE_WAYPOINT` (0xD8E694757BCEA8E9)
     */
    static deleteWaypoint(): void;
    /**
     * `DISABLE_FRONTEND_THIS_FRAME` (0x6D3465A73092F0E6)
     */
    static disableFrontendThisFrame(): void;
    /**
     * If true is passed, the player won't be able to open the multiplayer chat
     *
     * `DISABLE_MULTIPLAYER_CHAT` (0x1DB21A44B09E8BA3)
     */
    static disableMultiplayerChat(disable: boolean): void;
    /**
     * `DISPLAY_AMMO_THIS_FRAME` (0xA5E78BA2B1331C55)
     */
    static displayAmmoThisFrame(display: boolean): void;
    /**
     * `DISPLAY_AREA_NAME` (0x276B6CE369C33678)
     */
    static displayAreaName(toggle: boolean): void;
    /**
     * ```
     * "DISPLAY_CASH(true);" makes the cash amount render on the screen when appropriate
     * "DISPLAY_CASH(false);" disables cash amount rendering
     * ```
     *
     * `DISPLAY_CASH` (0x96DEC8D5430208B7)
     */
    static displayCash(display: boolean): void;
    /**
     * Shows a help message for one frame.
     * Do note that this message doesn't get added to the Pause Menu info section.
     * @param pTextLabel Text label for this message.
     * @param bCurvedWindow Unused parameter.
     *
     * `DISPLAY_HELP_TEXT_THIS_FRAME` (0x960C9FF8F616E41C)
     */
    static displayHelpTextThisFrame(pTextLabel: string, bCurvedWindow: boolean): void;
    /**
     * ```
     * If Hud should be displayed
     * ```
     *
     * `DISPLAY_HUD` (0xA6294919E56FF02A)
     */
    static displayHud(toggle: boolean): void;
    /**
     * Enables drawing some hud components, such as help labels, this frame, when the player is dead.
     *
     * `DISPLAY_HUD_WHEN_DEAD_THIS_FRAME` (0x7669F9E39DC17063)
     */
    static displayHudWhenDeadThisFrame(): void;
    /**
     * `DISPLAY_HUD_WHEN_PAUSED_THIS_FRAME` (0x402F9ED62087E898)
     */
    static displayHudWhenPausedThisFrame(): void;
    /**
     * Displays loading screen tips, requires `_0x56C8B608CFD49854` to be called beforehand.
     *
     * `HUD_DISPLAY_LOADING_SCREEN_TIPS` (0x488043841BBE156F)
     */
    static displayLoadingScreenTips(): void;
    /**
     * Toggles whether or not name labels are shown on the expanded minimap next to player blips, like in GTA:O.
     * Doesn't need to be called every frame.
     * Preview: https://i.imgur.com/DfqKWfJ.png
     * Make sure to call SET_BLIP_CATEGORY with index 7 for this to work on the desired blip.
     * @param toggle the toggle boolean
     *
     * `DISPLAY_PLAYER_NAME_TAGS_ON_BLIPS` (0x82CEDC33687E1F50)
     */
    static displayPlayerNameTagsOnBlips(toggle: boolean): void;
    /**
     * ```
     * If Minimap / Radar should be displayed.
     * ```
     *
     * `DISPLAY_RADAR` (0xA0EBB943C300E693)
     */
    static displayRadar(toggle: boolean): void;
    /**
     * ```
     * Displays the crosshair for this frame.
     * ```
     *
     * `DISPLAY_SNIPER_SCOPE_THIS_FRAME` (0x73115226F4814E62)
     */
    static displaySniperScopeThisFrame(): void;
    /**
     * `DOES_TEXT_BLOCK_EXIST` (0x1C7302E725259789)
     */
    static doesTextBlockExist(gxt: string): boolean;
    /**
     * ```
     * Checks if the passed gxt name exists in the game files.
     * ```
     *
     * `DOES_TEXT_LABEL_EXIST` (0xAC09CA973C564252)
     */
    static doesTextLabelExist(gxt: string): boolean;
    /**
     * ```
     * When calling this, the current frame will have the players "arrow icon" be focused on the dead center of the radar.
     * ```
     *
     * `DONT_TILT_MINIMAP_THIS_FRAME` (0x6D14BFDC33B34F55)
     */
    static dontTiltMinimapThisFrame(): void;
    /**
     * ```cpp
     * enum eBusySpinnerType
     * {
     * 	BUSY_SPINNER_LEFT = 0,
     * 	BUSY_SPINNER_LEFT_2 = 1,
     * 	BUSY_SPINNER_LEFT_3 = 2,
     * 	BUSY_SPINNER_SAVE = 3,
     * 	BUSY_SPINNER_RIGHT = 4,
     * };
     * ```
     *
     * `END_TEXT_COMMAND_BUSYSPINNER_ON` (0xBD12F8228410D9B4)
     */
    static endTextCommandBusyspinnerOn(busySpinnerType: BusySpinnerType | (number & {})): void;
    /**
     * `END_TEXT_COMMAND_CLEAR_PRINT` (0xFCC75460ABA29378)
     */
    static endTextCommandClearPrint(): void;
    /**
     * @param shape 0 for a normal rectangle shape, 1 and 2 has rounded edges, and can be used for floating help text hud component `FLOATING_HELP_TEXT_1` and `FLOATING_HELP_TEXT_2`. Use 1 for `FLOATING_HELP_TEXT_1` and 2 for `FLOATING_HELP_TEXT_2`, otherwise the help text will be reset to a normal help text on the top left corner on your screen.
     * @param loop If this is true, the message will stay forever unless you call [`CLEAR_ALL_HELP_MESSAGES`](#\_0x6178F68A87A4D3A0).
     * @param beep If this is true, the beeping sound will play. Beeping sound name is `INFO` in sound set `HUD_FRONTEND_DEFAULT_SOUNDSET`.
     * @param duration Duration in ms of how long this help message should display for. -1 for default.
     *
     * `END_TEXT_COMMAND_DISPLAY_HELP` (0x238FFE5C7B0498A6)
     */
    static endTextCommandDisplayHelp(shape: number, loop: boolean, beep: boolean, duration: number): void;
    /**
     * ```
     * After applying the properties to the text (See UI::SET_TEXT_), this will draw the text in the applied position. Also 0.0f < x, y < 1.0f, percentage of the axis.
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: int p2
     * ```
     *
     * `END_TEXT_COMMAND_DISPLAY_TEXT` (0xCD015E5BB0D96A57)
     */
    static endTextCommandDisplayText(x: number, y: number): void;
    /**
     * ```
     * END_TEXT_COMMAND_*
     * In scripts font most of the time is passed as 1.
     * Use _BEGIN_TEXT_GET_COMMAND_GET_WIDTH
     * param is not font from what i've tested
     * ```
     *
     * `END_TEXT_COMMAND_GET_WIDTH` (0x85F061DA64ED2F67)
     */
    static endTextCommandGetWidth(p0: boolean): number;
    /**
     * `END_TEXT_COMMAND_IS_MESSAGE_DISPLAYED` (0x8A9BA1AB3E237613)
     */
    static endTextCommandIsMessageDisplayed(): boolean;
    /**
     * Returns whether a specific help message is being displayed or not.
     *
     * ```cpp
     * enum HudIndexes {
     *     HELP_TEXT = 0,
     *     FLOATING_HELP_TEXT_1 = 1,
     *     FLOATING_HELP_TEXT_2 = 2,
     * }
     * ```
     * @param hudIndex The hud index for help message.
     *
     * `END_TEXT_COMMAND_IS_THIS_HELP_MESSAGE_BEING_DISPLAYED` (0x10BDDBFC529428DD)
     */
    static endTextCommandIsThisHelpMessageBeingDisplayed(hudIndex: HudIndexes | (number & {})): boolean;
    /**
     * ```
     * END_TEXT_COMMAND_*
     * Determines how many lines the text string will use when drawn on screen.
     * Must use 0x521FB041D93DD0E4 for setting up
     * ```
     *
     * `END_TEXT_COMMAND_LINE_COUNT` (0x9040DFB09BE75706)
     */
    static endTextCommandLineCount(x: number, y: number): number;
    /**
     * `END_TEXT_COMMAND_OBJECTIVE` (0xCFDBDF5AE59BA0F4)
     */
    static endTextCommandObjective(p0: boolean): void;
    /**
     * @param buttonIndex Index of the instructional button
     *
     * `END_TEXT_COMMAND_OVERRIDE_BUTTON_TEXT` (0xA86911979638106F)
     */
    static endTextCommandOverrideButtonText(buttonIndex: number): void;
    /**
     * ```
     * Draws the subtitle at middle center of the screen.
     * int duration = time in milliseconds to show text on screen before disappearing
     * drawImmediately = If true, the text will be drawn immediately, if false, the text will be drawn after the previous subtitle has finished
     * Used to be known as _DRAW_SUBTITLE_TIMED
     * ```
     *
     * `END_TEXT_COMMAND_PRINT` (0x9D77056A530643F6)
     */
    static endTextCommandPrint(duration: number, drawImmediately: boolean): void;
    /**
     * Shows an "award" notification above the minimap, lua example result:
     *
     * ![](https://i.imgur.com/e2DNaKX.png)
     *
     * Old description:
     *
     * ```
     * Example:
     * UI::_SET_NOTIFICATION_TEXT_ENTRY("HUNT");
     * UI::_0xAA295B6F28BD587D("Hunting", "Hunting_Gold_128", 0, 109, "HUD_MED_UNLKED");
     * ```
     * @param textureDict The texture dictionary name for the icon on the left.
     * @param textureName The texture name for the icon on the left.
     * @param rpBonus The gained "RP" amount that will be displayed on the right side of the notification.
     * @param colorOverlay Hudcolor overlay that gets applied on top of the notification, conflicts with text/image visibility in most cases if set to something other than 0.
     * @param titleLabel The label that will be displayed at the top of the notification (title).
     *
     * `END_TEXT_COMMAND_THEFEED_POST_AWARD` (0xAA295B6F28BD587D)
     */
    static endTextCommandThefeedPostAward(textureDict: string, textureName: string, rpBonus: number, colorOverlay: number, titleLabel: string): number;
    /**
     * `END_TEXT_COMMAND_THEFEED_POST_CREW_RANKUP` (0x8EFCCF6EC66D85E4)
     */
    static endTextCommandThefeedPostCrewRankup(chTitle: string, clanTxd: string, clanTxn: string, isImportant: boolean, showSubtitle: boolean): number;
    /**
     * ```
     * This function and the one below it are for after you receive an invite, not sending it.
     * p0 = 1 or 0
     * nothin doin.
     * int invite(Player player)
     * 	{
     * int iVar2, iVar3;
     * networkHandleMgr handle;
     * NETWORK_HANDLE_FROM_PLAYER(player, &handle.netHandle, 13);
     * networkClanMgr clan;
     * char *playerName = GET_PLAYER_NAME(player);
     * _SET_NOTIFICATION_TEXT_ENTRY("STRING");
     * _SET_NOTIFACTION_COLOR_NEXT(0);
     * ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(playerName);
     * if (NETWORK_CLAN_PLAYER_GET_DESC(&clan, 35, &handle.netHandle))
     * {
     * 	iVar2 = 0;
     * 	if (ARE_STRINGS_EQUAL(clan.unk22, "Leader") && clan.unk30 == 0)
     * 	{
     * iVar2 = 1;
     * 	}
     * 	if (clan.unk21 > 0)
     * 	{
     * iVar3 = 0;
     * 	}
     * 	else
     * 	{
     * iVar3 = 1;
     * 	}
     * 	BOOL unused = _0x54E79E9C(&clan.clanHandle, 35);
     * 	return _DRAW_NOTIFICATION_APARTMENT_INVITE(iVar3, 0 /*unused*\/, &clan.unk17, clan.unk30, iVar2, 0, clan.clanHandle, 0, 0, 0);
     * }
     * 	}
     * ```
     *
     * `END_TEXT_COMMAND_THEFEED_POST_CREWTAG` (0x97C9E4E7024A8F2C)
     */
    static endTextCommandThefeedPostCrewtag(crewTypeIsPrivate: boolean, crewTagContainsRockstar: boolean, rank: number, hasFounderStatus: boolean, isImportant: boolean, clanHandle: number, r_: number, g: number, b: number): [result: number, crewTag: number];
    /**
     * ```
     * p0 = 1 or 0
     * crashes my game...
     * this is for sending invites to network players - jobs/apartment/ect...
     * return notification handle
     * int invite(Player player)
     * 	{
     * networkHandleMgr netHandle;
     * networkClanMgr clan;
     * char *playerName = GET_PLAYER_NAME(player);
     * _SET_NOTIFICATION_TEXT_ENTRY("STRING");
     * _SET_NOTIFACTION_COLOR_NEXT(1);
     * ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(playerName);
     * NETWORK_HANDLE_FROM_PLAYER(player, &netHandle.netHandle, 13);
     * if (NETWORK_CLAN_PLAYER_IS_ACTIVE(&netHandle.netHandle))
     * {
     * 	NETWORK_CLAN_PLAYER_GET_DESC(&clan.clanHandle, 35, &netHandle.netHandle);
     * 	_DRAW_NOTIFICATION_CLAN_INVITE(0, _0x54E79E9C(&clan.clanHandle, 35), &clan.unk17, clan.isLeader, 0, 0, clan.clanHandle, playerName, 0, 0, 0);
     * }
     * 	}
     * ```
     *
     * `END_TEXT_COMMAND_THEFEED_POST_CREWTAG_WITH_GAME_NAME` (0x137BC35589E34E1E)
     */
    static endTextCommandThefeedPostCrewtagWithGameName(crewTypeIsPrivate: boolean, crewTagContainsRockstar: boolean, rank: number, isLeader: boolean, isImportant: boolean, clanHandle: number, gamerStr: string, r_: number, g: number, b: number): [result: number, crewTag: number];
    /**
     * Sets some extra options for a notification. It adds an image (or icon type) and sets a notification title (sender) and subtitle (subject).
     *
     * Texture dictionary and texture name parameters are usually the same exact value.
     *
     * Example result:
     *
     * ![](https://i.imgur.com/LviutDl.png)
     *
     * Old description with list of possible icons and texture names:
     *
     * ```
     * List of picNames: pastebin.com/XdpJVbHz
     * flash is a bool for fading in.
     * iconTypes:
     * 1 : Chat Box
     * 2 : Email
     * 3 : Add Friend Request
     * 4 : Nothing
     * 5 : Nothing
     * 6 : Nothing
     * 7 : Right Jumping Arrow
     * 8 : RP Icon
     * 9 : $ Icon
     * "sender" is the very top header. This can be any old string.
     * "subject" is the header under the sender.
     * ```
     * @param textureDict The texture dictionary for the icon.
     * @param textureName The texture name for the icon.
     * @param flash Flash, doesn't seem to work no matter what.
     * @param iconType The icon type, see the list in the description below.
     * @param sender The notification title.
     * @param subject The notification subtitle.
     *
     * `END_TEXT_COMMAND_THEFEED_POST_MESSAGETEXT` (0x1CCD9A37359072CF)
     */
    static endTextCommandThefeedPostMessagetext(textureDict: string, textureName: string, flash: boolean, iconType: number, sender: string, subject: string): number;
    /**
     * This function can show pictures of every texture that can be requested by REQUEST_STREAMED_TEXTURE_DICT.
     * Needs more research.
     * Only one type of usage in the scripts:
     * HUD::\_C6F580E4C94926AC("CHAR_ACTING_UP", "CHAR_ACTING_UP", 0, 0, "DI_FEED_CHAR", a\_0);
     *
     * `END_TEXT_COMMAND_THEFEED_POST_MESSAGETEXT_GXT_ENTRY` (0xC6F580E4C94926AC)
     */
    static endTextCommandThefeedPostMessagetextGxtEntry(txdName: string, textureName: string, flash: boolean, iconType: number, sender: string, subject: string): number;
    /**
     * Example, only occurrence in the scripts:
     *
     * ```
     * v_8 = UI::END_TEXT_COMMAND_THEFEED_POST_MESSAGETEXT_TU("CHAR_SOCIAL_CLUB", "CHAR_SOCIAL_CLUB", 0, 0, &v_9, "", a_5);
     * ```
     *
     * Example result:
     * ![](https://i.imgur.com/YrN4Bcm.png)
     * @param iconType The icon type, you can find those here: [`END_TEXT_COMMAND_THEFEED_POST_MESSAGETEXT`](#\_0x1CCD9A37359072CF)
     * @param durationMultiplier 1.0 is normal, 2.0 is twice as long, and 0.5 is half its normal display time.
     *
     * `END_TEXT_COMMAND_THEFEED_POST_MESSAGETEXT_TU` (0x1E6611149DB3DB6B)
     */
    static endTextCommandThefeedPostMessagetextTu(picTxd: string, picTxn: string, flash: boolean, iconType: number, nameStr: string, subtitleStr: string, durationMultiplier: number): number;
    /**
     * ```
     * List of picNames pastebin.com/XdpJVbHz
     * flash is a bool for fading in.
     * iconTypes:
     * 1 : Chat Box
     * 2 : Email
     * 3 : Add Friend Request
     * 4 : Nothing
     * 5 : Nothing
     * 6 : Nothing
     * 7 : Right Jumping Arrow
     * 8 : RP Icon
     * 9 : $ Icon
     * "sender" is the very top header. This can be any old string.
     * "subject" is the header under the sender.
     * "duration" is a multiplier, so 1.0 is normal, 2.0 is twice as long (very slow), and 0.5 is half as long.
     * "clanTag" shows a crew tag in the "sender" header, after the text. You need to use 3 underscores as padding. Maximum length of this field seems to be 7. (e.g. "MK" becomes "___MK", "ACE" becomes "___ACE", etc.)
     * ```
     *
     * `END_TEXT_COMMAND_THEFEED_POST_MESSAGETEXT_WITH_CREW_TAG` (0x5CBF7BADE20DB93E)
     */
    static endTextCommandThefeedPostMessagetextWithCrewTag(picTxd: string, picTxn: string, flash: boolean, iconType: number, nameStr: string, subtitleStr: string, duration: number, crewPackedStr: string): number;
    /**
     * ```
     * List of picNames: pastebin.com/XdpJVbHz
     * flash is a bool for fading in.
     * iconTypes:
     * 1 : Chat Box
     * 2 : Email
     * 3 : Add Friend Request
     * 4 : Nothing
     * 5 : Nothing
     * 6 : Nothing
     * 7 : Right Jumping Arrow
     * 8 : RP Icon
     * 9 : $ Icon
     * "sender" is the very top header. This can be any old string.
     * "subject" is the header under the sender.
     * "duration" is a multiplier, so 1.0 is normal, 2.0 is twice as long (very slow), and 0.5 is half as long.
     * "clanTag" shows a crew tag in the "sender" header, after the text. You need to use 3 underscores as padding. Maximum length of this field seems to be 7. (e.g. "MK" becomes "___MK", "ACE" becomes "___ACE", etc.)
     * iconType2 is a mirror of iconType. It shows in the "subject" line, right under the original iconType.
     * int IconNotification(char *text, char *text2, char *Subject)
     * {
     * 	_SET_NOTIFICATION_TEXT_ENTRY("STRING");
     * 	ADD_TEXT_COMPONENT_SUBSTRING_PLAYER_NAME(text);
     * 	_SET_NOTIFICATION_MESSAGE_CLAN_TAG_2("CHAR_SOCIAL_CLUB", "CHAR_SOCIAL_CLUB", 1, 7, text2, Subject, 1.0f, "__EXAMPLE", 7);
     * 	return _DRAW_NOTIFICATION(1, 1);
     * }
     * ```
     *
     * `END_TEXT_COMMAND_THEFEED_POST_MESSAGETEXT_WITH_CREW_TAG_AND_ADDITIONAL_ICON` (0x531B84E7DA981FB6)
     */
    static endTextCommandThefeedPostMessagetextWithCrewTagAndAdditionalIcon(picTxd: string, picTxn: string, flash: boolean, iconType1: number, nameStr: string, subtitleStr: string, duration: number, crewPackedStr: string, iconType2: number, textColor: number): number;
    /**
     * `END_TEXT_COMMAND_THEFEED_POST_MPTICKER` (0xF020C96915705B3A)
     */
    static endTextCommandThefeedPostMpticker(blink: boolean, bHasTokens: boolean): number;
    /**
     * ```
     * returns a notification handle, prints out a notification like below:
     * type range: 0
     * if you set type to 1, image goes from 0 - 39 - Xbox you can add text to
     * example:
     * UI::_0xD202B92CBF1D816F(1, 20, "Who you trynna get crazy with, ese? Don't you know I'm LOCO?!");
     * ```
     *
     * `END_TEXT_COMMAND_THEFEED_POST_REPLAY_ICON` (0xD202B92CBF1D816F)
     */
    static endTextCommandThefeedPostReplayIcon(eType: number, iIcon: number, sTitle: string): number;
    /**
     * ```
     * returns a notification handle, prints out a notification like below:
     * type range: 0 - 2
     * if you set type to 1, button accepts "~INPUT_SOMETHING~"
     * example:
     * HUD::_0xDD6CB2CCE7C2735C(1, "~INPUT_TALK~", "Who you trynna get crazy with, ese? Don't you know I'm LOCO?!");
     * - imgur.com/UPy0Ial
     * Examples from the scripts:
     * l_D1[1/*1*\/]=HUD::_DD6CB2CCE7C2735C(1,"~INPUT_REPLAY_START_STOP_RECORDING~","");
     * l_D1[2/*1*\/]=HUD::_DD6CB2CCE7C2735C(1,"~INPUT_SAVE_REPLAY_CLIP~","");
     * l_D1[1/*1*\/]=HUD::_DD6CB2CCE7C2735C(1,"~INPUT_REPLAY_START_STOP_RECORDING~","");
     * l_D1[2/*1*\/]=HUD::_DD6CB2CCE7C2735C(1,"~INPUT_REPLAY_START_STOP_RECORDING_SECONDARY~","");
     * ```
     *
     * `END_TEXT_COMMAND_THEFEED_POST_REPLAY_INPUT` (0xDD6CB2CCE7C2735C)
     */
    static endTextCommandThefeedPostReplayInput(type_: number, button: string, text: string): number;
    /**
     * [List of picture names](https://pastebin.com/XdpJVbHz)
     *
     * Example result:
     *
     * ![](https://i.imgur.com/SdEZ22m.png)
     *
     * `END_TEXT_COMMAND_THEFEED_POST_STATS` (0x2B7E9A4EAAA93C89)
     */
    static endTextCommandThefeedPostStats(statTitle: string, iconEnum: number, stepVal: boolean, barValue: number, isImportant: boolean, picTxd: string, picTxn: string): number;
    /**
     * Example output preview:
     *
     * ![](https://i.imgur.com/TJvqkYq.png)
     * @param isImportant Makes the notification flash on the screen.
     * @param bHasTokens Makes the notification appear in the "Pause Menu > Info/Brief > Notifications" section.
     *
     * `END_TEXT_COMMAND_THEFEED_POST_TICKER` (0x2ED7843F8F801023)
     */
    static endTextCommandThefeedPostTicker(isImportant: boolean, bHasTokens: boolean): number;
    /**
     * `END_TEXT_COMMAND_THEFEED_POST_TICKER_FORCED` (0x44FA03975424A0EE)
     */
    static endTextCommandThefeedPostTickerForced(blink: boolean, bHasTokens: boolean): number;
    /**
     * `END_TEXT_COMMAND_THEFEED_POST_TICKER_WITH_TOKENS` (0x378E809BF61EC840)
     */
    static endTextCommandThefeedPostTickerWithTokens(isImportant: boolean, bHasTokens: boolean): number;
    /**
     * `END_TEXT_COMMAND_THEFEED_POST_UNLOCK` (0x33EE12743CCD6343)
     */
    static endTextCommandThefeedPostUnlock(chTitle: string, iconType: number, chSubtitle: string): number;
    /**
     * `END_TEXT_COMMAND_THEFEED_POST_UNLOCK_TU` (0xC8F3AAF93D0600BF)
     */
    static endTextCommandThefeedPostUnlockTu(chTitle: string, iconType: number, chSubtitle: string, isImportant: boolean): number;
    /**
     * `END_TEXT_COMMAND_THEFEED_POST_UNLOCK_TU_WITH_COLOR` (0x7AE0589093A2E088)
     */
    static endTextCommandThefeedPostUnlockTuWithColor(chTitle: string, iconType: number, chSubtitle: string, isImportant: boolean, titleColor: number, p5: boolean): number;
    /**
     * ```
     * NativeDB Added Parameter 7: int hudColorIndex1
     * NativeDB Added Parameter 8: int hudColorIndex2
     * ```
     *
     * `END_TEXT_COMMAND_THEFEED_POST_VERSUS_TU` (0xB6871B0555B02996)
     */
    static endTextCommandThefeedPostVersusTu(ch1TXD: string, ch1TXN: string, val1: number, ch2TXD: string, ch2TXN: string, val2: number): number;
    /**
     * `FLAG_PLAYER_CONTEXT_IN_TOURNAMENT` (0xCEF214315D276FD1)
     */
    static flagPlayerContextInTournament(toggle: boolean): void;
    /**
     * `FLASH_ABILITY_BAR` (0x02CFBA0C9E9275CE)
     */
    static flashAbilityBar(millisecondsToFlash: number): void;
    /**
     * ```
     * adds a short flash to the Radar/Minimap
     * Usage: UI.FLASH_MINIMAP_DISPLAY
     * ```
     *
     * `FLASH_MINIMAP_DISPLAY` (0xF2DD778C22B15BDA)
     */
    static flashMinimapDisplay(): void;
    /**
     * `FLASH_MINIMAP_DISPLAY_WITH_COLOR` (0x6B1DE27EE78E6A19)
     */
    static flashMinimapDisplayWithColor(hudColorIndex: number): void;
    /**
     * `FLASH_WANTED_DISPLAY` (0xA18AFB39081B6A1F)
     */
    static flashWantedDisplay(p0: boolean): void;
    /**
     * `FORCE_CLOSE_REPORTUGC_MENU` (0xEE4C0E6DBC6F2C6F)
     */
    static forceCloseReportugcMenu(): void;
    /**
     * `FORCE_CLOSE_TEXT_INPUT_BOX` (0x8817605C2BA76200)
     */
    static forceCloseTextInputBox(): void;
    /**
     * ```
     * Doesn't actually return anything.
     * ```
     *
     * `FORCE_SONAR_BLIPS_THIS_FRAME` (0x1121BFA1A1A522A8)
     */
    static forceSonarBlipsThisFrame(): number;
    /**
     * ```
     * Forces the weapon wheel to show/hide.
     * ```
     *
     * `HUD_FORCE_WEAPON_WHEEL` (0xEB354E5376BC81A7)
     */
    static forceWeaponWheel(show: boolean): void;
    /**
     * Gets a localized string literal from a label name. This is used to get the filename of the audio conversation associated with the provided label name.
     * @param labelName The label name for which the audio conversation filename is requested.
     *
     * `GET_FILENAME_FOR_AUDIO_CONVERSATION` (0x7B5280EBA9840C72)
     */
    static getFilenameForAudioConversation(labelName: string): string;
    /**
     * ```
     * Returns the ActionScript flagValue.
     * ActionScript flags are global flags that scaleforms use
     * Flags found during testing
     * 0: Returns 1 if the web_browser keyboard is open, otherwise 0
     * 1: Returns 1 if the player has clicked back twice on the opening page, otherwise 0 (web_browser)
     * 2: Returns how many links the player has clicked in the web_browser scaleform, returns 0 when the browser gets closed
     * 9: Returns the current selection on the mobile phone scaleform
     * There are 20 flags in total.
     * ```
     *
     * `GET_GLOBAL_ACTIONSCRIPT_FLAG` (0xE3B05614DCE1D014)
     */
    static getGlobalActionscriptFlag(flagIndex: number): number;
    /**
     * Gets hud color RGBA parameter values by passing a hud color index (hudColorIndex).
     *
     * HUD colors can be found [here](https://docs.fivem.net/docs/game-references/hud-colors/)
     *
     * `GET_HUD_COLOUR` (0x7C9C91AB74A0360F)
     */
    static getHudColour(hudColorIndex: number): [r_: number, g: number, b: number, a: number];
    /**
     * `GET_HUD_COMPONENT_POSITION` (0x223CA69A8C4417FD)
     */
    static getHudComponentPosition(id: number): Vector3;
    /**
     * ```
     * World to relative screen coords
     * this world to screen will keep the text on screen. it will keep it in the screen pos
     * ```
     *
     * `GET_HUD_SCREEN_POSITION_FROM_WORLD_POSITION` (0xF9904D11F1ACBEC3)
     */
    static getHudScreenPositionFromWorldPosition(world: Vec3Like): [result: boolean, screenX: number, screenY: number];
    /**
     * ```
     * Returns the length of the string passed (much like strlen).
     * ```
     *
     * `GET_LENGTH_OF_LITERAL_STRING` (0xF030907CCBB8A9FD)
     */
    static getLengthOfLiteralString(string_: string): number;
    /**
     * `GET_LENGTH_OF_LITERAL_STRING_IN_BYTES` (0x43E4111189E54F0E)
     */
    static getLengthOfLiteralStringInBytes(string_: string): number;
    /**
     * ```
     * Returns the string length of the string from the gxt string .
     * ```
     *
     * `GET_LENGTH_OF_STRING_WITH_THIS_TEXT_LABEL` (0x801BD273D3A23F74)
     */
    static getLengthOfStringWithThisTextLabel(gxt: string): number;
    /**
     * ```
     * p0 was always 0xAE2602A3.
     * ```
     *
     * `GET_MENU_PED_BOOL_STAT` (0x052991E59076E4E4)
     */
    static getMenuPedBoolStat(p0: number | string, p1: number): [result: boolean, p1: number];
    /**
     * `GET_MENU_PED_FLOAT_STAT` (0x5FBD7095FE7AE57F)
     */
    static getMenuPedFloatStat(p0: number, p1: number): [result: boolean, p1: number];
    /**
     * `GET_MENU_PED_INT_STAT` (0xEF4CED81CEBEDC6D)
     */
    static getMenuPedIntStat(p0: number, p1: number): [result: boolean, p1: number];
    /**
     * `GET_MENU_PED_MASKED_INT_STAT` (0x90A6526CF0381030)
     */
    static getMenuPedMaskedIntStat(p0: number, p2: number, p3: number): [result: boolean, p1: number];
    /**
     * `GET_MINIMAP_FOW_COORDINATE_IS_REVEALED` (0x6E31B91145873922)
     */
    static getMinimapFowCoordinateIsRevealed(coords: Vec3Like): boolean;
    /**
     * `GET_NAMED_RENDERTARGET_RENDER_ID` (0x1A6478B61C6BDC3B)
     */
    static getNamedRendertargetRenderId(name: string): number;
    /**
     * `GET_PAUSE_MENU_SELECTION` (0x36C1451A88A09630)
     */
    static getPauseMenuSelection(): [lastItemMenuId: number, selectedItemUniqueId: number];
    /**
     * ```
     * lastItemMenuId: this is the menuID of the last selected item minus 1000 (lastItem.menuID - 1000)
     * selectedItemMenuId: same as lastItemMenuId except for the currently selected menu item
     * selectedItemUniqueId: this is uniqueID of the currently selected menu item
     * when the pausemenu is closed:
     * lastItemMenuId = -1
     * selectedItemMenuId = -1
     * selectedItemUniqueId = 0
     * when the header gains focus:
     * lastItemMenuId updates as normal or 0 if the pausemenu was just opened
     * selectedItemMenuId becomes a unique id for the pausemenu page that focus was taken from (?) or 0 if the pausemenu was just opened
     * selectedItemUniqueId = -1
     * when focus is moved from the header to a pausemenu page:
     * lastItemMenuId becomes a unique id for the pausemenu page that focus was moved to (?)
     * selectedItemMenuId = -1
     * selectedItemUniqueId updates as normal
     * ```
     *
     * `GET_PAUSE_MENU_SELECTION_DATA` (0x7E17BE53E1AAABAF)
     */
    static getPauseMenuSelectionData(): [lastItemMenuId: number, selectedItemMenuId: number, selectedItemUniqueId: number];
    /**
     * ```
     * This gets the height of the FONT and not the total text. You need to get the number of lines your text uses, and get the height of a newline (I'm using a smaller value) to get the total text height.
     * Old name: _GET_TEXT_SCALE_HEIGHT
     * ```
     *
     * `GET_RENDERED_CHARACTER_HEIGHT` (0xDB88A37483346780)
     */
    static getRenderedCharacterHeight(size: number, font: number): number;
    /**
     * Converts the hash of a street name into a readable string. To retrieve a hash for a given (street) coordinate, see [`GET_STREET_NAME_AT_COORD`](#\_0x2EB41072B4C1E4C0).
     *
     * `GET_STREET_NAME_FROM_HASH_KEY` (0xD0EF8A959B8A4CB9)
     */
    static getStreetNameFromHashKey(hash: number | string): string;
    /**
     * ```
     * Returns a substring of a specified length starting at a specified position.
     * Example:
     * // Get "STRING" text from "MY_STRING"
     * subStr = HUD::_GET_TEXT_SUBSTRING("MY_STRING", 3, 6);
     * ```
     *
     * `GET_TEXT_SUBSTRING` (0x169BD9382084C8C0)
     */
    static getTextSubstring(text: string, position: number, length: number): string;
    /**
     * ```
     * Returns a substring of a specified length starting at a specified position. The result is guaranteed not to exceed the specified max length.
     * NOTE: The 'maxLength' parameter might actually be the size of the buffer that is returned. More research is needed. -CL69
     * Example:
     * // Condensed example of how Rockstar uses this function
     * strLen = HUD::GET_LENGTH_OF_LITERAL_STRING(MISC::GET_ONSCREEN_KEYBOARD_RESULT());
     * subStr = HUD::_GET_TEXT_SUBSTRING_SAFE(MISC::GET_ONSCREEN_KEYBOARD_RESULT(), 0, strLen, 63);
     * --
     * "fm_race_creator.ysc", line 85115:
     * // parameters modified for clarity
     * BOOL sub_8e5aa(char *text, int length) {
     *     for (i = 0; i <= (length - 2); i += 1) {
     *         if (!MISC::ARE_STRINGS_EQUAL(HUD::_GET_TEXT_SUBSTRING_SAFE(text, i, i + 1, 1), " ")) {
     *             return FALSE;
     *         }
     *     }
     *     return TRUE;
     * }
     * ```
     *
     * `GET_TEXT_SUBSTRING_SAFE` (0xB2798643312205C5)
     */
    static getTextSubstringSafe(text: string, position: number, length: number, maxLength: number): string;
    /**
     * ```
     * Returns a substring that is between two specified positions. The length of the string will be calculated using (endPosition - startPosition).
     * Example:
     * // Get "STRING" text from "MY_STRING"
     * subStr = HUD::_GET_TEXT_SUBSTRING_SLICE("MY_STRING", 3, 9);
     * // Overflows are possibly replaced with underscores (needs verification)
     * subStr = HUD::_GET_TEXT_SUBSTRING_SLICE("MY_STRING", 3, 10); // "STRING_"?
     * ```
     *
     * `GET_TEXT_SUBSTRING_SLICE` (0xCE94AEBA5D82908A)
     */
    static getTextSubstringSlice(text: string, startPosition: number, endPosition: number): string;
    /**
     * `HAS_ADDITIONAL_TEXT_LOADED` (0x02245FE4BED318B8)
     */
    static hasAdditionalTextLoaded(slot: number): boolean;
    /**
     * ```
     * HAS_*
     * ```
     *
     * `HAS_DIRECTOR_MODE_BEEN_TRIGGERED` (0xA277800A9EAE340E)
     */
    static get hasDirectorModeBeenTriggered(): boolean;
    /**
     * ```
     * Checks if the specified gxt has loaded into the passed slot.
     * ```
     *
     * `HAS_THIS_ADDITIONAL_TEXT_LOADED` (0xADBF060E2B30C5BC)
     */
    static hasThisAdditionalTextLoaded(gxt: string, slot: number): boolean;
    /**
     * ```
     * HIDE_*_THIS_FRAME
     *
     * Hides area and vehicle name HUD components for one frame.
     * ```
     *
     * `HIDE_AREA_AND_VEHICLE_NAME_THIS_FRAME` (0xA4DEDE28B1814289)
     */
    static hideAreaAndVehicleNameThisFrame(): void;
    /**
     * `HIDE_HELP_TEXT_THIS_FRAME` (0xD46923FC481CA285)
     */
    static hideHelpTextThisFrame(): void;
    /**
     * ```
     * I think this works, but seems to prohibit switching to other weapons (or accessing the weapon wheel)
     * ```
     *
     * `HIDE_HUD_AND_RADAR_THIS_FRAME` (0x719FF505F097FD20)
     */
    static hideHudAndRadarThisFrame(): void;
    /**
     * This function hides various HUD (Heads-up Display) components.
     *
     * Listed below are the integers and the corresponding HUD component.
     *
     * *   1 : WANTED_STARS
     * *   2 : WEAPON_ICON
     * *   3 : CASH
     * *   4 : MP_CASH
     * *   5 : MP_MESSAGE
     * *   6 : VEHICLE_NAME
     * *   7 : AREA_NAME
     * *   8 : VEHICLE_CLASS
     * *   9 : STREET_NAME
     * *   10 : HELP_TEXT
     * *   11 : FLOATING_HELP_TEXT\_1
     * *   12 : FLOATING_HELP_TEXT\_2
     * *   13 : CASH_CHANGE
     * *   14 : RETICLE
     * *   15 : SUBTITLE_TEXT
     * *   16 : RADIO_STATIONS
     * *   17 : SAVING_GAME
     * *   18 : GAME_STREAM
     * *   19 : WEAPON_WHEEL
     * *   20 : WEAPON_WHEEL_STATS
     * *   21 : HUD_COMPONENTS
     * *   22 : HUD_WEAPONS
     *
     * These integers also work for the [`SHOW_HUD_COMPONENT_THIS_FRAME`](#\_0x0B4DF1FA60C0E664) native, but instead shows the HUD Component.
     *
     * `HIDE_HUD_COMPONENT_THIS_FRAME` (0x6806C51AD12B83B8)
     */
    static hideHudComponentThisFrame(id: number): void;
    /**
     * `HIDE_LOADING_ON_FADE_THIS_FRAME` (0x4B0311D3CDC4648F)
     */
    static hideLoadingOnFadeThisFrame(): void;
    /**
     * `HIDE_MINIMAP_EXTERIOR_MAP_THIS_FRAME` (0x5FBAE526203990C9)
     */
    static hideMinimapExteriorMapThisFrame(): void;
    /**
     * `HIDE_MINIMAP_INTERIOR_MAP_THIS_FRAME` (0x20FE7FDFEEAD38C0)
     */
    static hideMinimapInteriorMapThisFrame(): void;
    /**
     * `HIDE_SCRIPTED_HUD_COMPONENT_THIS_FRAME` (0xE374C498D8BADC14)
     */
    static hideScriptedHudComponentThisFrame(id: number): void;
    /**
     * `IS_FLOATING_HELP_TEXT_ON_SCREEN` (0x2432784ACA090DA4)
     */
    static isFloatingHelpTextOnScreen(hudIndex: number): boolean;
    /**
     * `IS_FRONTEND_READY_FOR_CONTROL` (0x3BAB9A4E4F2FF5C7)
     */
    static get isFrontendReadyForControl(): boolean;
    /**
     * `IS_HELP_MESSAGE_BEING_DISPLAYED` (0x4D79439A6B55AC67)
     */
    static get isHelpMessageBeingDisplayed(): boolean;
    /**
     * `IS_HELP_MESSAGE_FADING_OUT` (0x327EDEEEAC55C369)
     */
    static get isHelpMessageFadingOut(): boolean;
    /**
     * `IS_HELP_MESSAGE_ON_SCREEN` (0xDAD37F45428801AE)
     */
    static get isHelpMessageOnScreen(): boolean;
    /**
     * `IS_HOVERING_OVER_MISSION_CREATOR_BLIP` (0x4167EFE0527D706E)
     */
    static get isHoveringOverMissionCreatorBlip(): boolean;
    /**
     * ```
     * Full list of components below
     * HUD = 0;
     * HUD_WANTED_STARS = 1;
     * HUD_WEAPON_ICON = 2;
     * HUD_CASH = 3;
     * HUD_MP_CASH = 4;
     * HUD_MP_MESSAGE = 5;
     * HUD_VEHICLE_NAME = 6;
     * HUD_AREA_NAME = 7;
     * HUD_VEHICLE_CLASS = 8;
     * HUD_STREET_NAME = 9;
     * HUD_HELP_TEXT = 10;
     * HUD_FLOATING_HELP_TEXT_1 = 11;
     * HUD_FLOATING_HELP_TEXT_2 = 12;
     * HUD_CASH_CHANGE = 13;
     * HUD_RETICLE = 14;
     * HUD_SUBTITLE_TEXT = 15;
     * HUD_RADIO_STATIONS = 16;
     * HUD_SAVING_GAME = 17;
     * HUD_GAME_STREAM = 18;
     * HUD_WEAPON_WHEEL = 19;
     * HUD_WEAPON_WHEEL_STATS = 20;
     * MAX_HUD_COMPONENTS = 21;
     * MAX_HUD_WEAPONS = 22;
     * MAX_SCRIPTED_HUD_COMPONENTS = 141;
     * ```
     *
     * `IS_HUD_COMPONENT_ACTIVE` (0xBC4C9EA5391ECC0D)
     */
    static isHudComponentActive(id: number): boolean;
    /**
     * `IS_HUD_HIDDEN` (0xA86478C6958735C5)
     */
    static get isHudHidden(): boolean;
    /**
     * `IS_HUD_PREFERENCE_SWITCHED_ON` (0x1930DFA731813EC4)
     */
    static get isHudPreferenceSwitchedOn(): boolean;
    /**
     * `IS_MESSAGE_BEING_DISPLAYED` (0x7984C03AA5CC2F41)
     */
    static get isMessageBeingDisplayed(): boolean;
    /**
     * `IS_MINIMAP_RENDERING` (0xAF754F20EB5CD51A)
     */
    static get isMinimapRendering(): boolean;
    /**
     * **Note:** The buttons need to support mouse (with the `TOGGLE_MOUSE_SUPPORT` scaleform movie method) for it to return `true`.
     *
     * `IS_MOUSE_ROLLED_OVER_INSTRUCTIONAL_BUTTONS` (0x3D9ACB1EB139E702)
     */
    static get isMouseRolledOverInstructionalButtons(): boolean;
    /**
     * `IS_MP_GAMER_TAG_ACTIVE` (0x4E929E7A5796FD26)
     */
    static isMpGamerTagActive(gamerTagId: number): boolean;
    /**
     * `IS_MP_GAMER_TAG_FREE` (0x595B5178E412E199)
     */
    static isMpGamerTagFree(gamerTagId: number): boolean;
    /**
     * `IS_MP_GAMER_TAG_MOVIE_ACTIVE` (0x6E0EB3EB47C8D7AA)
     */
    static get isMpGamerTagMovieActive(): boolean;
    /**
     * ```
     * Returns whether or not the text chat (MULTIPLAYER_CHAT Scaleform component) is active.
     * ```
     *
     * `IS_MULTIPLAYER_CHAT_ACTIVE` (0xB118AF58B5F332A1)
     */
    static get isMultiplayerChatActive(): boolean;
    /**
     * `IS_NAMED_RENDERTARGET_REGISTERED` (0x78DCDC15C9F116B4)
     */
    static isNamedRendertargetRegistered(name: string): boolean;
    /**
     * `IS_NAVIGATING_MENU_CONTENT` (0x4E3CD0EF8A489541)
     */
    static isNavigatingMenuContent(): number;
    /**
     * Returns the same as `IS_SOCIAL_CLUB_ACTIVE`.
     *
     * `IS_ONLINE_POLICIES_MENU_ACTIVE` (0x6F72CD94F7B5B68C)
     */
    static get isOnlinePoliciesMenuActive(): boolean;
    /**
     * `IS_PAUSEMAP_IN_INTERIOR_MODE` (0x9049FE339D5F6F6F)
     */
    static get isPausemapInInteriorMode(): boolean;
    /**
     * `IS_PAUSE_MENU_ACTIVE` (0xB0034A223497FFCB)
     */
    static get isPauseMenuActive(): boolean;
    /**
     * `IS_PAUSE_MENU_RESTARTING` (0x1C491717107431C7)
     */
    static get isPauseMenuRestarting(): boolean;
    /**
     * `IS_RADAR_HIDDEN` (0x157F93B036700462)
     */
    static get isRadarHidden(): boolean;
    /**
     * `IS_RADAR_PREFERENCE_SWITCHED_ON` (0x9EB6522EA68F22FE)
     */
    static get isRadarPreferenceSwitchedOn(): boolean;
    /**
     * `IS_REPORTUGC_MENU_OPEN` (0x9135584D09A3437E)
     */
    static get isReportugcMenuOpen(): boolean;
    /**
     * `IS_SCRIPTED_HUD_COMPONENT_ACTIVE` (0xDD100EB17A94FF65)
     */
    static isScriptedHudComponentActive(id: number): boolean;
    /**
     * `IS_SCRIPTED_HUD_COMPONENT_HIDDEN_THIS_FRAME` (0x09C0403ED9A751C2)
     */
    static isScriptedHudComponentHiddenThisFrame(id: number): boolean;
    /**
     * `IS_SOCIAL_CLUB_ACTIVE` (0xC406BE343FC4B9AF)
     */
    static get isSocialClubActive(): boolean;
    /**
     * `IS_STREAMING_ADDITIONAL_TEXT` (0x8B6817B71B85EBF0)
     */
    static isStreamingAdditionalText(p0: number): boolean;
    /**
     * `IS_SUBTITLE_PREFERENCE_SWITCHED_ON` (0xAD6DACA4BA53E0A4)
     */
    static get isSubtitlePreferenceSwitchedOn(): boolean;
    /**
     * ```
     * IS_*
     * ```
     *
     * `IS_VALID_MP_GAMER_TAG_MOVIE` (0xEB709A36958ABE0D)
     */
    static isValidMpGamerTagMovie(gamerTagId: number): boolean;
    /**
     * Returns true if a Warning Message or ReportUGC menu is active.
     *
     * `IS_WARNING_MESSAGE_ACTIVE` (0xE18B138FABC53103)
     */
    static get isWarningMessageActive(): boolean;
    /**
     * ```
     * IS_WARNING_MESSAGE_*
     * ```
     *
     * `IS_WARNING_MESSAGE_ACTIVE_2` (0xAF42195A42C63BBA)
     */
    static get isWarningMessageActive2(): boolean;
    /**
     * `IS_WAYPOINT_ACTIVE` (0x1DD1F58F493F1DA5)
     */
    static get isWaypointActive(): boolean;
    /**
     * ```
     * Locks the minimap to the specified angle in integer degrees.
     * angle: The angle in whole degrees. If less than 0 or greater than 360, unlocks the angle.
     * ```
     *
     * `LOCK_MINIMAP_ANGLE` (0x299FAEBB108AE05B)
     */
    static lockMinimapAngle(angle: number): void;
    /**
     * ```
     * Locks the minimap to the specified world position.
     * ```
     *
     * `LOCK_MINIMAP_POSITION` (0x1279E861A329E73F)
     */
    static lockMinimapPosition(x: number, y: number): void;
    /**
     * ```
     * Not present in retail version of the game, actual definiton seems to be
     * _LOG_DEBUG_INFO(const char* category, const char* debugText);
     * ```
     *
     * `LOG_DEBUG_INFO` (0x2162C446DFDF38FD)
     */
    static logDebugInfo(p0: string): void;
    /**
     * `GET_MINIMAP_FOW_DISCOVERY_RATIO` (0xE0130B41D3CF4574)
     */
    static get minimapFowDiscoveryRatio(): number;
    /**
     * `GET_NUMBER_OF_ACTIVE_BLIPS` (0x9A3FF3DE163034E8)
     */
    static get numberOfActiveBlips(): number;
    /**
     * `OPEN_ONLINE_POLICIES_MENU` (0x805D7CBB36FD6C4C)
     */
    static openOnlinePoliciesMenu(): void;
    /**
     * ```
     * Shows a menu for reporting UGC content.
     * ```
     *
     * `OPEN_REPORTUGC_MENU` (0x523A590C1A3CC0D3)
     */
    static openReportugcMenu(): void;
    /**
     * Uses the `SOCIAL_CLUB2` scaleform.
     *
     * `OPEN_SOCIAL_CLUB_MENU` (0x75D3691713C3B05A)
     */
    static openSocialClubMenu(): void;
    /**
     * `OVERRIDE_MULTIPLAYER_CHAT_COLOUR` (0xF47E567B3630DD12)
     */
    static overrideMultiplayerChatColour(p0: number, hudColor: number): void;
    /**
     * `OVERRIDE_MULTIPLAYER_CHAT_PREFIX` (0x6A1738B4323FE2D9)
     */
    static overrideMultiplayerChatPrefix(gxtEntryHash: number | string): void;
    /**
     * Activates the specified frontend menu context.
     *
     * pausemenu.xml defines some specific menu options using 'context'. Context is basically a 'condition'.
     *
     * The `*ALL*` part of the context means that whatever is being defined, will be active when any or all of those conditions after `*ALL*` are met.
     *
     * The `*NONE*` part of the context section means that whatever is being defined, will NOT be active if any or all of the conditions after `*NONE*` are met.
     *
     * This basically allows you to hide certain menu sections, or things like instructional buttons.
     *
     * See the old description below for more info.
     *
     * ***
     *
     * > Seems to add/set the current menu context (to show/hide buttons?)
     * > Pausemenu.xml:
     * > `<Contexts>*ALL*, DISPLAY_CORONA_BUTTONS, *NONE*, BET_LOCKED, BET_AVAILABLE, SCROLL_OPTION</Contexts>`
     * > Code:
     * >
     * > ```
     * > if (...) {
     * >     sub_bbd34(a_0, 0, "FM_BET_HELP");
     * >     UI::PAUSE_MENU_ACTIVATE_CONTEXT(${bet_available}); // This native
     * >     UI::OBJECT_DECAL_TOGGLE(${bet_locked});
     * > } else {
     * >     sub_bbd34(a_0, 0, "");
     * >     UI::OBJECT_DECAL_TOGGLE(${bet_available});
     * >     UI::PAUSE_MENU_ACTIVATE_CONTEXT(${bet_locked}); // This native
     * > }
     * > ```
     * >
     * > OBJECT_DECAL_TOGGLE seems to remove a context, It also has a hash collision
     * > // Old
     * > Scripts do not make this native's purpose clear. However, this native most likely has something to do with decals since in nearly every instance, "OBJECT_DECAL_TOGGLE" is called prior.
     * @param hash Context name hash.
     *
     * `PAUSE_MENU_ACTIVATE_CONTEXT` (0xDD564BDD0472C936)
     */
    static pauseMenuActivateContext(hash: number | string): void;
    /**
     * Sets current pause menu page/component to the specified value.
     * Available page IDs: https://pastebin.com/qxuhwjPT
     *
     * `PAUSE_MENUCEPTION_GO_DEEPER` (0x77F16B447824DA6C)
     */
    static pauseMenuceptionGoDeeper(pageId: number): void;
    /**
     * Forces the Pause Menu to back out of unique pages such as Awards, Unlocks, Key Bindings etc
     *
     * `PAUSE_MENUCEPTION_THE_KICK` (0xCDCA26E80FAECB8F)
     */
    static pauseMenuceptionTheKick(): void;
    /**
     * Name between `GET_ONSCREEN_KEYBOARD_RESULT` and `GET_PAUSE_MENU_STATE`. Likely, `GET_PAUSE_MENU_*`.
     *
     * `GET_PAUSE_MENU_CURSOR_POSITION` (0x5BFF36D6ED83E0AE)
     */
    static get pauseMenuCursorPosition(): Vector3;
    /**
     * `PAUSE_MENU_DEACTIVATE_CONTEXT` (0x444D8CF241EC25C5)
     */
    static pauseMenuDeactivateContext(contextHash: number | string): void;
    /**
     * Disables the loading spinner in Pause Menu when switching from one header tab to another.
     * @param toggle true to disable and false to re-enable the loading icon.
     *
     * `PAUSE_MENU_DISABLE_BUSYSPINNER` (0x9245E81072704B8A)
     */
    static pauseMenuDisableBusyspinner(toggle: boolean): void;
    /**
     * If mouse is hovering on a slot, it returns the slot's index, else it returns -1.
     *
     * `PAUSE_MENU_GET_INDEX_OF_MOUSE_HOVERED_SLOT` (0x359AF31A4B52F5ED)
     */
    static pauseMenuGetIndexOfMouseHoveredSlot(): number;
    /**
     * If mouse is hovering on a slot, it returns uniqueid of that slot, else it returns -1.
     *
     * `PAUSE_MENU_GET_UNIQUE_ID_OF_MOUSE_HOVERED_SLOT` (0x13C4B962653A5280)
     */
    static pauseMenuGetUniqueIdOfMouseHoveredSlot(): number;
    /**
     * `PAUSE_MENU_IS_CONTEXT_ACTIVE` (0x84698AB38D0C6636)
     */
    static pauseMenuIsContextActive(contextHash: number | string): boolean;
    /**
     * `PAUSE_MENU_IS_CONTEXT_MENU_ACTIVE` (0x2A25ADC48F87841F)
     */
    static pauseMenuIsContextMenuActive(): number;
    /**
     * Updates instructional buttons in Pause Menu after menu contexts have been toggled. p0 purpose is currently unknown, only 0 is used in scripts.
     *
     * `PAUSE_MENU_REDRAW_INSTRUCTIONAL_BUTTONS` (0x4895BDEA16E7C080)
     */
    static pauseMenuRedrawInstructionalButtons(p0: number): void;
    /**
     * Sets a loading icon in the pause menu.
     * @param bVisible Sets or removes this spinner.
     * @param iColumnID Location of this spinner (0 - 17). Indexes can be found in `common:\data\ui\frontend.xml`, `PauseMenu\PersistentData\Spinner\Offsets`. If `bVisible` is `false`, this will be ignored.
     * @param iSpinnerIndex Index of this spinner. Can have a maximum of three spinners at a time.
     *
     * `PAUSE_MENU_SET_BUSY_SPINNER` (0xC78E239AC5B2DDB9)
     */
    static pauseMenuSetBusySpinner(bVisible: boolean, iColumnID: number, iSpinnerIndex: number): void;
    /**
     * Shows this warning message when trying to switch pause menu header tabs: https://i.imgur.com/8qmfztu.png
     * @param setWarn Wether to show the message or not.
     *
     * `PAUSE_MENU_SET_WARN_ON_TAB_CHANGE` (0xF06EBB91A81E09E3)
     */
    static pauseMenuSetWarnOnTabChange(setWarn: boolean): void;
    /**
     * ```cpp
     * enum ePauseMenuState
     * {
     *     PM_INACTIVE 	 =  0,
     *     PM_STARTING_UP 	 =  5,
     *     PM_RESTARTING 	 = 10,
     *     PM_READY 		 = 15,
     *     PM_IN_STORE 	 = 20,
     *     PM_IN_SC_MENU 	 = 25,
     *     PM_SHUTTING_DOWN = 30,
     *     PM_IN_VIDEOEDITOR = 35,
     * }
     * ```
     *
     * `GET_PAUSE_MENU_STATE` (0x272ACD84970869C5)
     */
    static get pauseMenuState(): PauseMenuState | (number & {});
    /**
     * Toggles pause menu map rendering.
     *
     * `PAUSE_TOGGLE_FULLSCREEN_MAP` (0x2DE6C5E2E996F178)
     */
    static pauseToggleFullscreenMap(enabled: boolean): void;
    /**
     * `PRELOAD_BUSYSPINNER` (0xC65AB383CD91DF98)
     */
    static preloadBusyspinner(): void;
    /**
     * ```
     * Add a BLIP_GALLERY at the specific coordinate. Used in fm_maintain_transition_players to display race track points.
     * ```
     *
     * `RACE_GALLERY_ADD_BLIP` (0x551DF99658DB6EE8)
     */
    static raceGalleryAddBlip(coords: Vec3Like): number;
    /**
     * ```
     * If toggle is true, the map is shown in full screen
     * If toggle is false, the map is shown in normal mode
     * ```
     *
     * `RACE_GALLERY_FULLSCREEN` (0x5354C5BA2EA868A4)
     */
    static raceGalleryFullscreen(toggle: boolean): void;
    /**
     * ```
     * Sets the sprite of the next BLIP_GALLERY blip, values used in the native scripts: 143 (ObjectiveBlue), 144 (ObjectiveGreen), 145 (ObjectiveRed), 146 (ObjectiveYellow).
     * ```
     *
     * `RACE_GALLERY_NEXT_BLIP_SPRITE` (0x1EAE6DD17B7A5EFA)
     */
    static raceGalleryNextBlipSprite(spriteId: number): void;
    /**
     * `REFRESH_WAYPOINT` (0x81FA173F170560D1)
     */
    static refreshWaypoint(): void;
    /**
     * `REGISTER_NAMED_RENDERTARGET` (0x57D9C12635E25CE3)
     */
    static registerNamedRendertarget(name: string, p1: boolean): boolean;
    /**
     * Enables frontend (works in custom frontends, not sure about regular pause menu) navigation keys on keyboard if they were disabled using the native below.
     *
     * To disable the keys, use [`0xEC9264727EEC0F28`](#\_0xEC9264727EEC0F28).
     *
     * `RELEASE_CONTROL_OF_FRONTEND` (0x14621BB1DF14E2B2)
     */
    static releaseControlOfFrontend(): void;
    /**
     * `RELEASE_NAMED_RENDERTARGET` (0xE9F6FFE837354DD4)
     */
    static releaseNamedRendertarget(name: string): boolean;
    /**
     * Forces the map menu to reload.
     *
     * `RELOAD_MAP_MENU` (0x2916A928514C9827)
     */
    static reloadMapMenu(): void;
    /**
     * Removes the gamer tag associated with the provided ID. This does not happen instantly. Use [IS_MP_GAMER_TAG_FREE](#\_0x595B5178E412E199) to determine when the ID is free for reuse.
     * @param gamerTagId A player ID with a gamer tag or a fake gamer tag ID.
     *
     * `REMOVE_MP_GAMER_TAG` (0x31698AA80E0223F8)
     */
    static removeMpGamerTag(gamerTagId: number): void;
    /**
     * `REMOVE_MULTIPLAYER_BANK_CASH` (0xC7C6789AA1CFEDD0)
     */
    static removeMultiplayerBankCash(): void;
    /**
     * ```
     * Removes multiplayer cash hud each frame
     * ```
     *
     * `REMOVE_MULTIPLAYER_HUD_CASH` (0x968F270E39141ECA)
     */
    static removeMultiplayerHudCash(): void;
    /**
     * `REMOVE_MULTIPLAYER_WALLET_CASH` (0x95CF81BD06EE1887)
     */
    static removeMultiplayerWalletCash(): void;
    /**
     * `REMOVE_WARNING_MESSAGE_LIST_ITEMS` (0x6EF54AB721DC6242)
     */
    static removeWarningMessageListItems(): void;
    /**
     * Changes the hud color at a given index (hudColorIndex) by another one (hudColorIndex2).
     *
     * HUD colors can be found [here](https://docs.fivem.net/docs/game-references/hud-colors/)
     *
     * `REPLACE_HUD_COLOUR` (0x1CCC708F0F850613)
     */
    static replaceHudColour(hudColorIndex: number, hudColorIndex2: number): void;
    /**
     * Hud colors can be found [here](https://docs.fivem.net/docs/game-references/hud-colors/)
     *
     * `REPLACE_HUD_COLOUR_WITH_RGBA` (0xF314CF4F0211894E)
     */
    static replaceHudColourWithRgba(hudColorIndex: number, r_: number, g: number, b: number, a: number): void;
    /**
     * ```
     * Request a gxt into the passed slot.
     * ```
     *
     * `REQUEST_ADDITIONAL_TEXT` (0x71A78003C8E71424)
     */
    static requestAdditionalText(gxt: string, slot: number): void;
    /**
     * `REQUEST_ADDITIONAL_TEXT_FOR_DLC` (0x6009F9F1AE90D8A6)
     */
    static requestAdditionalTextForDlc(gxt: string, slot: number): void;
    /**
     * `RESET_GLOBAL_ACTIONSCRIPT_FLAG` (0xB99C4E4D9499DF29)
     */
    static resetGlobalActionscriptFlag(flagIndex: number): void;
    /**
     * `RESET_HUD_COMPONENT_VALUES` (0x450930E616475D0D)
     */
    static resetHudComponentValues(id: number): void;
    /**
     * `RESET_RETICULE_VALUES` (0x12782CE0A636E9F0)
     */
    static resetReticuleValues(): void;
    /**
     * Changes the current frontend menu to the desired frontend menu version.
     * @param menuHash Hash of the frontend menu. See [`ACTIVATE_FRONTEND_MENU`](#\_0xEF01D36B9C9D0C7B) for the list of available menus.
     * @param highlightedTab Menu ID (from PauseMenuLUT (in pause_menu_sp_content.gfx files), but the value - 1000) of which tab to have highlighted on the header, or -1.
     *
     * `RESTART_FRONTEND_MENU` (0x10706DC6AD2D49C0)
     */
    static restartFrontendMenu(menuHash: number | string, highlightedTab: number): void;
    /**
     * `SET_ABILITY_BAR_VALUE` (0x9969599CCFF5D85E)
     */
    static setAbilityBarValue(value: number, maxValue: number): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_ABILITY_BAR_VISIBILITY_IN_MULTIPLAYER` (0x1DFEDD15019315A9)
     */
    static setAbilityBarVisibilityInMultiplayer(visible: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `SET_ALLOW_ABILITY_BAR_IN_MULTIPLAYER` (0x889329C80FE5963C)
     */
    static setAllowAbilityBarInMultiplayer(toggle: boolean): void;
    /**
     * **NOTE:** This must be called before you open the text input box.
     * @param allow Toggles if the comma can be used in conjuction with the `filename` text input box type.
     *
     * `SET_ALLOW_COMMA_ON_TEXT_INPUT` (0x577599CCED639CA2)
     */
    static setAllowCommaOnTextInput(allow: boolean): void;
    /**
     * Toggles the big minimap state like in GTA:Online.
     *
     * To get the current state of the minimap, use [`IS_BIGMAP_ACTIVE`](#\_0xFFF65C63).
     * @param toggleBigMap Enable or disable the expanded minimap.
     * @param showFullMap Enable or disable the full map from being shown on the minimap, requires p0 to be true.
     *
     * `SET_BIGMAP_ACTIVE` (0x231C8F89D0539D8F)
     */
    static setBigmapActive(toggleBigMap: boolean, showFullMap: boolean): void;
    /**
     * `SET_COLOUR_OF_NEXT_TEXT_COMPONENT` (0x39BBF623FC803EAC)
     */
    static setColourOfNextTextComponent(hudColor: number): void;
    /**
     * Set a custom color for the MP HUD, providing a way to customize the HUD's appearance similar to character color changes in MP.
     *
     * ```cpp
     * enum eHudColours {
     *     HUD_COLOUR_PURE_WHITE = 0,
     *     HUD_COLOUR_WHITE = 1,
     *     HUD_COLOUR_BLACK = 2,
     *     HUD_COLOUR_GREY = 3,
     *     HUD_COLOUR_GREYLIGHT = 4,
     *     HUD_COLOUR_GREYDARK = 5,
     *     HUD_COLOUR_RED = 6,
     *     HUD_COLOUR_REDLIGHT = 7,
     *     HUD_COLOUR_REDDARK = 8,
     *     HUD_COLOUR_BLUE = 9,
     *     HUD_COLOUR_BLUELIGHT = 10,
     *     HUD_COLOUR_BLUEDARK = 11,
     *     HUD_COLOUR_YELLOW = 12,
     *     HUD_COLOUR_YELLOWLIGHT = 13,
     *     HUD_COLOUR_YELLOWDARK = 14,
     *     HUD_COLOUR_ORANGE = 15,
     *     HUD_COLOUR_ORANGELIGHT = 16,
     *     HUD_COLOUR_ORANGEDARK = 17,
     *     HUD_COLOUR_GREEN = 18,
     *     HUD_COLOUR_GREENLIGHT = 19,
     *     HUD_COLOUR_GREENDARK = 20,
     *     HUD_COLOUR_PURPLE = 21,
     *     HUD_COLOUR_PURPLELIGHT = 22,
     *     HUD_COLOUR_PURPLEDARK = 23,
     *     HUD_COLOUR_PINK = 24,
     *     HUD_COLOUR_STAR = 25,
     *     HUD_COLOUR_STARLIGHT = 26,
     *     HUD_COLOUR_STARDARK = 27,
     *     HUD_COLOUR_NET_PLAYER1 = 28,
     *     HUD_COLOUR_NET_PLAYER2 = 29,
     *     HUD_COLOUR_NET_PLAYER3 = 30,
     *     HUD_COLOUR_NET_PLAYER4 = 31,
     *     HUD_COLOUR_NET_PLAYER5 = 32,
     *     HUD_COLOUR_NET_PLAYER6 = 33,
     *     HUD_COLOUR_NET_PLAYER7 = 34,
     *     HUD_COLOUR_NET_PLAYER8 = 35,
     * [...]
     * @param hudColorId The ID of the custom HUD color. Use -1 (`HUD_COLOUR_INVALID`) to clear the custom color. Refer to the `eHudColours` enum for valid color IDs.
     *
     * `SET_CUSTOM_MP_HUD_COLOR` (0x2ACCB195F3CCD9DE)
     */
    static setCustomMpHudColor(hudColorId: HudColours | (number & {})): void;
    /**
     * ```
     * SET_*
     * ```
     *
     * `SET_DIRECTOR_MODE_CLEAR_TRIGGERED_FLAG` (0x2632482FD6B9AB87)
     */
    static setDirectorModeClearTriggeredFlag(): void;
    /**
     * Overrides the position of the main player blip for the current frame.
     * @param x X coord of the position.
     * @param y Y coord of the position.
     *
     * `SET_FAKE_PAUSEMAP_PLAYER_POSITION_THIS_FRAME` (0x77E2DD177910E1CF)
     */
    static setFakePausemapPlayerPositionThisFrame(x: number, y: number): void;
    /**
     * `SET_FLOATING_HELP_TEXT_SCREEN_POSITION` (0x7679CC1BCEBE3D4C)
     */
    static setFloatingHelpTextScreenPosition(hudIndex: number, x: number, y: number): void;
    /**
     * ### Arrow Positions
     *
     * *   0 = Off / No arrow
     * *   1 = Top
     * *   2 = Left
     * *   3 = Bottom
     * *   4 = Right
     *
     * ### Note
     *
     * Any numeric value greater than 4 will result in a right arrow (Index 4)
     *
     * ### Important
     *
     * Needs to be called every frame
     *
     * ![Preview of the provided example code](https://forum.cfx.re/uploads/default/original/4X/7/f/3/7f319bc93c3a00b8829bd4ac8dddc235fbf3a9ef.png)
     * @param hudIndex The hud index for the floating help message
     * @param style Value 0 won't show an arrow at all. Values 1, 2 and -2 will display an arrow.
     * @param hudColor https://docs.fivem.net/docs/game-references/hud-colors/
     * @param alpha Value for the help box opacity, from 0-255. Anything greater will simply ignore the alpha value. Always 191 in R\* scripts.
     * @param arrowPosition Used to set the arrow positon. No value will hide the arrow
     * @param boxOffset Offset for the floating help box. Note: Arrow stays fixed
     *
     * `SET_FLOATING_HELP_TEXT_STYLE` (0x788E7FD431BD67F1)
     */
    static setFloatingHelpTextStyle(hudIndex: number, style: number, hudColor: number, alpha: number, arrowPosition: number, boxOffset: number): void;
    /**
     * `SET_FLOATING_HELP_TEXT_TO_ENTITY` (0xB094BC1DB4018240)
     */
    static setFloatingHelpTextToEntity(hudIndex: number, entity: Entity | number, offsetX: number, offsetY: number): void;
    /**
     * `SET_FLOATING_HELP_TEXT_WORLD_POSITION` (0x784BA7E0ECEB4178)
     */
    static setFloatingHelpTextWorldPosition(hudIndex: number, coords: Vec3Like): void;
    /**
     * `SET_FRONTEND_ACTIVE` (0x745711A75AB09277)
     */
    static setFrontendActive(active: boolean): void;
    /**
     * @param radarThickness The width of the GPS route on the radar
     * @param mapThickness The width of the GPS route on the map
     *
     * `SET_GPS_CUSTOM_ROUTE_RENDER` (0x900086F371220B6F)
     */
    static setGpsCustomRouteRender(toggle: boolean, radarThickness: number, mapThickness: number): void;
    /**
     * ```
     * Only the script that originally called SET_GPS_FLAGS can set them again. Another script cannot set the flags, until the first script that called it has called CLEAR_GPS_FLAGS.
     * Doesn't seem like the flags are actually read by the game at all.
     * ```
     *
     * `SET_GPS_FLAGS` (0x5B440763A4C8D15B)
     */
    static setGpsFlags(p0: number, p1: number): void;
    /**
     * `SET_GPS_FLASHES` (0x320D0E0D936A0E9B)
     */
    static setGpsFlashes(toggle: boolean): void;
    /**
     * `SET_GPS_MULTI_ROUTE_RENDER` (0x3DDA37128DD1ACA8)
     */
    static setGpsMultiRouteRender(toggle: boolean): void;
    /**
     * `SET_HEALTH_HUD_DISPLAY_VALUES` (0x3F5CC444DCAAA8F2)
     */
    static setHealthHudDisplayValues(health: number, capacity: number, wasAdded: boolean): void;
    /**
     * `SET_HELP_MESSAGE_TEXT_STYLE` (0xB9C362BABECDDC7A)
     */
    static setHelpMessageTextStyle(style: number, hudColor: number, alpha: number, p3: number, p4: number): void;
    /**
     * `SET_HUD_COMPONENT_POSITION` (0xAABB1F56E2A17CED)
     */
    static setHudComponentPosition(id: number, x: number, y: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `SET_INTERIOR_ZOOM_LEVEL_DECREASED` (0x7EC8ABA5E74B3D7A)
     */
    static setInteriorZoomLevelDecreased(toggle: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `SET_INTERIOR_ZOOM_LEVEL_INCREASED` (0x504DFE62A1692296)
     */
    static setInteriorZoomLevelIncreased(toggle: boolean): void;
    /**
     * `SET_MAIN_PLAYER_BLIP_COLOUR` (0x7B21E0BB01E8224A)
     */
    static setMainPlayerBlipColour(color: number): void;
    /**
     * `SET_MAX_ARMOUR_HUD_DISPLAY` (0x06A320535F5F0248)
     */
    static setMaxArmourHudDisplay(maximumValue: number): void;
    /**
     * `SET_MAX_HEALTH_HUD_DISPLAY` (0x975D66A0BC17064C)
     */
    static setMaxHealthHudDisplay(maximumValue: number): void;
    /**
     * ```
     * Argument must be 0.0f or above 38.0f, or it will be ignored.
     * ```
     *
     * ```
     * NativeDB Added Parameter 3: Any p2
     * ```
     *
     * `SET_MINIMAP_ALTITUDE_INDICATOR_LEVEL` (0xD201F3FF917A506D)
     */
    static setMinimapAltitudeIndicatorLevel(altitude: number, p1: boolean): void;
    /**
     * `SET_MINIMAP_BLOCK_WAYPOINT` (0x58FADDED207897DC)
     */
    static setMinimapBlockWaypoint(toggle: boolean): void;
    /**
     * This native is used to colorize/toggle certain map components like the army base.
     *
     * Component IDs 6 through 14 are used by the freemode event King of the Castle in GTA Online.
     *
     * ### An incomplete list of component IDs:
     *
     * *   **0**: Los Santos International Airport yellow runway markers
     * *   **1**: Sandy Shores Airfield yellow runway markers
     * *   **2**: McKenzie Field yellow runway markers
     * *   **6**: Vespucci Beach lifeguard building
     * *   **7**: Top level zone of Alien Camp (Hippy Camp)
     * *   **8**: Paleto Bay fire station drill tower
     * *   **9** Land Act Dam tower
     * *   **10** Pala Springs Aerial Tramway
     * *   **11** Galileo Observatory power unit
     * *   **12** Small zone (empty "interior") near Central Los Santos Medical Center
     * *   **13** Richman Mansion grotto
     * *   **14** 2 Alien Camp (Hippy Camp) circles
     * *   **15** Fort Zancudo
     * @param componentID The component ID to change.
     * @param toggle True to enable/colorize, false to disable.
     * @param hudColor The hudcolor index, the list of hud colors can be found [here](https://docs.fivem.net/docs/game-references/hud-colors/).
     *
     * `SET_MINIMAP_COMPONENT` (0x75A9A10948D1DEA6)
     */
    static setMinimapComponent(componentID: number, toggle: boolean, hudColor: number): number;
    /**
     * `SET_MINIMAP_FOW_REVEAL_COORDINATE` (0x0923DBF87DFF735E)
     */
    static setMinimapFowRevealCoordinate(coords: Vec3Like): void;
    /**
     * Not much is known so far on what it does *exactly*.
     * All I know for sure is that it draws the specified hole ID on the pause menu map as well as on the mini-map/radar. This native also seems to change some other things related to the pause menu map's behaviour, for example: you can no longer set waypoints, the pause menu map starts up in a 'zoomed in' state. This native does not need to be executed every tick.
     *
     * You need to center the minimap manually as well as change/lock it's zoom and angle in order for it to appear correctly on the minimap.
     * You'll also need to use the `GOLF` scaleform in order to get the correct minmap border to show up.
     *
     * Use [`SET_MINIMAP_GOLF_COURSE_OFF()`](#\_0x35EDD5B2E3FF01C0) to reset the map when you no longer want to display any golf holes (you still need to unlock zoom, position and angle of the radar manually after calling this).
     * @param hole The ID of the hole to draw on the map. ID starts with 1 for hole 1, 2 for hole 2, etc. 0 disables the golf map behaviour.
     *
     * `SET_MINIMAP_GOLF_COURSE` (0x71BDB63DBAF8DA59)
     */
    static setMinimapGolfCourse(hole: number): void;
    /**
     * `SET_MINIMAP_GOLF_COURSE_OFF` (0x35EDD5B2E3FF01C0)
     */
    static setMinimapGolfCourseOff(): void;
    /**
     * ```
     * If true, the entire map will be revealed.
     * ```
     *
     * `SET_MINIMAP_HIDE_FOW` (0xF8DEE0A5600CBB93)
     */
    static setMinimapHideFow(toggle: boolean): void;
    /**
     * ```
     * Toggles the North Yankton map
     * ```
     *
     * `SET_MINIMAP_IN_PROLOGUE` (0x9133955F1A2DA957)
     */
    static setMinimapInPrologue(toggle: boolean): void;
    /**
     * `SET_MINIMAP_IN_SPECTATOR_MODE` (0x1A5CD7752DD28CD3)
     */
    static setMinimapInSpectatorMode(toggle: boolean, ped: Ped | number): void;
    /**
     * Enables or disables the sonar sweep animation on the minimap.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     * @param toggle A boolean value where `true` activates the sonar sweep animation on the minimap, and `false` turns it off.
     *
     * `SET_MINIMAP_SONAR_SWEEP` (0x6B50FC8749632EC1)
     */
    static setMinimapSonarSweep(toggle: boolean): void;
    /**
     * `SET_MISSION_NAME` (0x5F28ECF5FC84772F)
     */
    static setMissionName(p0: boolean, name: string): void;
    /**
     * `SET_MISSION_NAME_2` (0xE45087D85F468BC2)
     */
    static setMissionName2(p0: boolean, name: string): void;
    /**
     * Changes the mouse style.
     *
     * ```cpp
     * enum eMousePointerStyle {
     * 	ARROW = 1,
     * 	ARROW_DIMMED = 2,
     * 	HAND_OPEN = 3,
     * 	HAND_GRAB = 4,
     * 	HAND_MIDDLE_FINGER = 5,
     * 	ARROW_LEFT = 6,
     * 	ARROW_RIGHT = 7,
     * 	ARROW_UP = 8,
     * 	ARROW_DOWN = 9,
     * 	ARROW_TRIMMING = 10,
     * 	ARROW_PLUS = 11,
     * 	ARROW_MINUS = 12
     * };
     * ```
     * @param style Which sprite to change to, see declared enum `eMousePointerStyle`.
     *
     * `SET_MOUSE_CURSOR_STYLE` (0x8DB8CFFD58B62552)
     */
    static setMouseCursorStyle(style: MousePointerStyle | (number & {})): void;
    /**
     * Sets the mouse pointer to be active on current frame.
     *
     * `SET_MOUSE_CURSOR_THIS_FRAME` (0xAAE7CE1D63167423)
     */
    static setMouseCursorThisFrame(): void;
    /**
     * Toggles the visibility of the cursor. Do note that if the game loses focus and then regains it, the cursor will become visible again.
     * @param isVisible If the mouse cursor is visible
     *
     * `SET_MOUSE_CURSOR_VISIBLE` (0x98215325A695E78A)
     */
    static setMouseCursorVisible(isVisible: boolean): void;
    /**
     * ```
     * Sets flag's sprite transparency. 0-255.
     * ```
     *
     * `SET_MP_GAMER_TAG_ALPHA` (0xD48FE545CD46F857)
     */
    static setMpGamerTagAlpha(gamerTagId: number, component: number, alpha: number): void;
    /**
     * `SET_MP_GAMER_TAG_BIG_TEXT` (0x7B7723747CCB55B6)
     */
    static setMpGamerTagBigText(gamerTagId: number, string_: string): void;
    /**
     * Sets a gamer tag's component colour
     * @param gamerTagId a gamerTagId obtained using for example: [`CREATE_FAKE_MP_GAMER_TAG`](#\_0xBFEFE3321A3F5015).
     * @param component a component id, see the full list here: [link](https://docs.fivem.net/docs/game-references/gamer-tags/#components-list)
     * @param hudColorIndex a hud color index, see the full list here: [link](https://docs.fivem.net/docs/game-references/hud-colors/)
     *
     * `SET_MP_GAMER_TAG_COLOUR` (0x613ED644950626AE)
     */
    static setMpGamerTagColour(gamerTagId: number, component: number, hudColorIndex: number): void;
    /**
     * By default, the player health value shown by a gamer tag's health bar is synchronised with the health of the ped it is attached to.
     * This native disables that behaviour, allowing [`_SET_MP_GAMER_TAG_OVERRIDE_PLAYER_HEALTH`](#\_0x1563FE35E9928E67) to have an effect.
     * @param toggle If player health synchronisation should be disabled.
     *
     * `SET_MP_GAMER_TAG_DISABLE_PLAYER_HEALTH_SYNC` (0xD29EC58C2F6B5014)
     */
    static setMpGamerTagDisablePlayerHealthSync(gamerTagId: number, toggle: boolean): void;
    /**
     * Should be enabled as component (2). Has 0 alpha by default.
     * @param gamerTagId a gamerTagId obtained using for example: [CREATE_FAKE_MP_GAMER_TAG](https://runtime.fivem.net/doc/natives/?\_0xBFEFE3321A3F5015)
     * @param hudColorIndex a hud color index, see the full list here: [link](https://docs.fivem.net/docs/game-references/hud-colors/)
     *
     * `SET_MP_GAMER_TAG_HEALTH_BAR_COLOUR` (0x3158C77A7E888AB4)
     */
    static setMpGamerTagHealthBarColour(gamerTagId: number, hudColorIndex: number): void;
    /**
     * ```
     * displays wanted star above head
     * ```
     *
     * `SET_MP_GAMER_TAG_MP_BAG_LARGE_COUNT` (0x9C16459B2324B2CF)
     */
    static setMpGamerTagMpBagLargeCount(gamerTagId: number, count: number): void;
    /**
     * `SET_MP_GAMER_TAG_NAME` (0xDEA2B8283BAA3944)
     */
    static setMpGamerTagName(gamerTagId: number, string_: string): void;
    /**
     * Manually sets the player health value for a gamer tag, using the maximum health to calculate what percentage of the bar should be filled.
     * Has no effect unless [\_SET_MP_GAMER_TAG_DISABLE_PLAYER_HEALTH_SYNC](#\_0xD29EC58C2F6B5014) has been called prior to disable synchronisation with the attached ped.
     * @param health The amount the health the player has.
     * @param maximumHealth The maximum amount of health the player could have.
     *
     * `SET_MP_GAMER_TAG_OVERRIDE_PLAYER_HEALTH` (0x1563FE35E9928E67)
     */
    static setMpGamerTagOverridePlayerHealth(gamerTagId: number, health: number, maximumHealth: number): void;
    /**
     * Sets the health bar of a gamer tag to show the health of the last (or current) vehicle of the ped the gamer tag is attached to.
     * The vehicle health value is stored separate from the player health and using it won't clear any player health overrides.
     * @param toggle If vehicle health should be displayed instead of player health.
     *
     * `SET_MP_GAMER_TAG_USE_VEHICLE_HEALTH` (0xA67F9C46D612B6F1)
     */
    static setMpGamerTagUseVehicleHealth(gamerTagId: number, toggle: boolean): void;
    /**
     * ```cpp
     * enum eMpGamerTagComponent
     * {
     * 	MP_TAG_GAMER_NAME = 0,
     * 	MP_TAG_CREW_TAG = 1,
     * 	MP_TAG_HEALTH_ARMOUR = 2,
     * 	MP_TAG_BIG_TEXT = 3,
     * 	MP_TAG_AUDIO_ICON = 4,
     * 	MP_TAG_USING_MENU = 5,
     * 	MP_TAG_PASSIVE_MODE = 6,
     * 	MP_TAG_WANTED_STARS = 7,
     * 	MP_TAG_DRIVER = 8,
     * 	MP_TAG_CO_DRIVER = 9,
     * 	MP_TAG_TAGGED = 10,
     * 	MP_TAG_GAMER_NAME_NEARBY = 11,
     * 	MP_TAG_ARROW = 12,
     * 	MP_TAG_PACKAGES = 13,
     * 	MP_TAG_INV_IF_PED_FOLLOWING = 14,
     * 	MP_TAG_RANK_TEXT = 15,
     * 	MP_TAG_TYPING = 16,
     * 	MP_TAG_BAG_LARGE = 17,
     * 	MP_TAG_ARROW = 18,
     * 	MP_TAG_GANG_CEO = 19,
     * 	MP_TAG_GANG_BIKER = 20,
     * 	MP_TAG_BIKER_ARROW = 21,
     * 	MP_TAG_MC_ROLE_PRESIDENT = 22,
     * 	MP_TAG_MC_ROLE_VICE_PRESIDENT = 23,
     * 	MP_TAG_MC_ROLE_ROAD_CAPTAIN = 24,
     * 	MP_TAG_MC_ROLE_SARGEANT = 25,
     * 	MP_TAG_MC_ROLE_ENFORCER = 26,
     * 	MP_TAG_MC_ROLE_PROSPECT = 27,
     * 	MP_TAG_TRANSMITTER = 28,
     * 	MP_TAG_BOMB = 29
     * };
     * ```
     *
     * ```
     * NativeDB Added Parameter 4: Any p3
     * ```
     *
     * `SET_MP_GAMER_TAG_VISIBILITY` (0x63BB75ABEDC1F6A0)
     */
    static setMpGamerTagVisibility(gamerTagId: MpGamerTagComponent | (number & {}), component: MpGamerTagComponent | (number & {}), toggle: boolean): void;
    /**
     * Sets the visibility of all components of the gamer tag to the specified value.
     * @param toggle The new visibility state of all gamer tag components.
     *
     * `SET_MP_GAMER_TAG_VISIBILITY_ALL` (0xEE76FF7E6A0166B0)
     */
    static setMpGamerTagVisibilityAll(gamerTagId: number, toggle: boolean): void;
    /**
     * ```
     * displays wanted star above head
     * ```
     *
     * `SET_MP_GAMER_TAG_WANTED_LEVEL` (0xCF228E2AA03099C3)
     */
    static setMpGamerTagWantedLevel(gamerTagId: number, wantedlvl: number): void;
    /**
     * Preview image:
     *
     * ![](https://i.imgur.com/1BTmdyv.png)
     *
     * To change the bank balance use [`STAT_SET_INT`](#\_0xB3271D7AB655B441) with "BANK_BALANCE" to whatever value you need to.
     *
     * `SET_MULTIPLAYER_BANK_CASH` (0xDD21B55DF695CD0A)
     */
    static setMultiplayerBankCash(): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `SET_MULTIPLAYER_HUD_CASH` (0xFD1D220394BCB824)
     */
    static setMultiplayerHudCash(p0: number, p1: number): void;
    /**
     * Preview image:
     *
     * ![](https://i.imgur.com/1BTmdyv.png)
     *
     * To change money value use [`STAT_SET_INT`](#\_0xB3271D7AB655B441) with "MP0\_WALLET_BALANCE" to whatever value you need to.
     *
     * `SET_MULTIPLAYER_WALLET_CASH` (0xC2D15BEF167E27BC)
     */
    static setMultiplayerWalletCash(): void;
    /**
     * `SET_NEW_WAYPOINT` (0xFE43368D2AA4F2FC)
     */
    static setNewWaypoint(x: number, y: number): void;
    /**
     * This native is deprecated.
     *
     * If you're looking to:
     *
     * *   Toggle the pause menu on, use [`ACTIVATE_FRONTEND_MENU`](#\_0xEF01D36B9C9D0C7B)
     * *   Toggle the pause menu off, use [`SET_FRONTEND_ACTIVE`](#\_0x745711A75AB09277)
     * *   Disable toggling the pause menu, use [`DISABLE_FRONTEND_THIS_FRAME`](#\_0x6D3465A73092F0E6)
     *
     * `SET_PAUSE_MENU_ACTIVE` (0xDF47FC56C71569CF)
     *
     * @deprecated
     */
    static setPauseMenuActive(toggle: boolean): void;
    /**
     * Toggles the light state for the pause menu ped in frontend menus.
     *
     * This is used by R\* in combination with [`SET_PAUSE_MENU_PED_SLEEP_STATE`](#\_0xECF128344E9FF9F1) to toggle the "offline" or "online" state in the "friends" tab of the pause menu in GTA Online.
     *
     * Example:
     * On: ![lights on](https://vespura.com/hi/i/2019-04-01\_16-09\_540ee\_1015.png)
     * Off: ![lights off](https://vespura.com/hi/i/2019-04-01\_16-10\_8b5e7\_1016.png)
     * @param state True enables the light, false disables the light.
     *
     * `SET_PAUSE_MENU_PED_LIGHTING` (0x3CA6050692BC61B0)
     */
    static setPauseMenuPedLighting(state: boolean): void;
    /**
     * Toggles the pause menu ped sleep state for frontend menus.
     *
     * [Example GIF](https://vespura.com/hi/i/2019-04-01\_15-51\_8ed38\_1014.gif)
     * @param state 0 will make the ped slowly fall asleep, 1 will slowly wake the ped up.
     *
     * `SET_PAUSE_MENU_PED_SLEEP_STATE` (0xECF128344E9FF9F1)
     */
    static setPauseMenuPedSleepState(state: boolean): void;
    /**
     * ```
     * If toggle is true, hides special ability bar / character name in the pause menu
     * If toggle is false, shows special ability bar / character name in the pause menu
     * SET_PLAYER_*
     * ```
     *
     * `SET_PLAYER_IS_IN_DIRECTOR_MODE` (0x808519373FD336A3)
     */
    static setPlayerIsInDirectorMode(toggle: boolean): void;
    /**
     * `SET_RACE_TRACK_RENDER` (0x1EAC5F91BCBC5073)
     */
    static setRaceTrackRender(toggle: boolean): void;
    /**
     * `SET_RADAR_AS_EXTERIOR_THIS_FRAME` (0xE81B7D2A3DAB2D81)
     */
    static setRadarAsExteriorThisFrame(): void;
    /**
     * ```
     * List of interior hashes: pastebin.com/1FUyXNqY
     * Not for every interior zoom > 0 available.
     * ```
     *
     * `SET_RADAR_AS_INTERIOR_THIS_FRAME` (0x59E727A1C9D3E31A)
     */
    static setRadarAsInteriorThisFrame(interior: number | string, x: number, y: number, heading: number, zoom: number): void;
    /**
     * ```
     * zoomLevel ranges from 0 to 200
     * ```
     *
     * `SET_RADAR_ZOOM` (0x096EF57A0C999BBA)
     */
    static setRadarZoom(zoomLevel: number): void;
    /**
     * `SET_RADAR_ZOOM_PRECISE` (0xBD12C5EEE184C337)
     */
    static setRadarZoomPrecise(zoom: number): void;
    /**
     * `SET_RADAR_ZOOM_TO_DISTANCE` (0xCB7CC0D58405AD41)
     */
    static setRadarZoomToDistance(zoom: number): void;
    /**
     * ```
     * Sets the color of HUD_COLOUR_SCRIPT_VARIABLE_2
     * ```
     *
     * `SET_SCRIPT_VARIABLE_2_HUD_COLOUR` (0x16A304E6CB2BFAB9)
     */
    static setScriptVariable2HudColour(r_: number, g: number, b: number, a: number): void;
    /**
     * ```
     * Sets the color of HUD_COLOUR_SCRIPT_VARIABLE
     * ```
     *
     * `SET_SCRIPT_VARIABLE_HUD_COLOUR` (0xD68A5FF8A3A89874)
     */
    static setScriptVariableHudColour(r_: number, g: number, b: number, a: number): void;
    /**
     * ```
     * HUD::SET_SOCIAL_CLUB_TOUR("Gallery");
     * HUD::SET_SOCIAL_CLUB_TOUR("Missions");
     * HUD::SET_SOCIAL_CLUB_TOUR("General");
     * HUD::SET_SOCIAL_CLUB_TOUR("Playlists");
     * ```
     *
     * `SET_SOCIAL_CLUB_TOUR` (0x9E778248D6685FE0)
     */
    static setSocialClubTour(name: string): void;
    /**
     * `SET_TEXT_CENTRE` (0xC02F4DBFB51D988B)
     */
    static setTextCentre(align: boolean): void;
    /**
     * ```
     * colors you input not same as you think?
     * A: for some reason its R B G A
     * ```
     *
     * `SET_TEXT_COLOUR` (0xBE6B23FFA53FB442)
     */
    static setTextColour(red: number, green: number, blue: number, alpha: number): void;
    /**
     * distance - shadow distance in pixels, both horizontal and vertical
     * r, g, b, a - color
     * @param distance Shadow distance in pixels, both horizontal and vertical.
     * @param r_ Red color.
     * @param g Green color.
     * @param b Blue color.
     * @param a Alpha.
     *
     * `SET_TEXT_DROPSHADOW` (0x465C84BC39F1C351)
     */
    static setTextDropshadow(distance: number, r_: number, g: number, b: number, a: number): void;
    /**
     * `SET_TEXT_DROP_SHADOW` (0x1CA3E9EAC9D93E5E)
     */
    static setTextDropShadow(): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `SET_TEXT_EDGE` (0x441603240D202FA6)
     */
    static setTextEdge(p0: number, r_: number, g: number, b: number, a: number): void;
    /**
     * ```cpp
     * enum eTextFonts
     * {
     *     FONT_STANDARD = 0,
     *     FONT_CURSIVE = 1,
     *     FONT_ROCKSTAR_TAG = 2,
     *     FONT_LEADERBOAR0D = 3,
     *     FONT_CONDENSED = 4,
     *     FONT_STYLE_FIXED_WIDTH_NUMBERS = 5,
     *     FONT_CONDENSED_NOT_GAMERNAME = 6,
     *     FONT_STYLE_PRICEDOWN = 7,
     *     FONT_STYLE_TAXI = 8,
     * }
     * ```
     *
     * `SET_TEXT_FONT` (0x66E0276CC5F6B9DA)
     */
    static setTextFont(fontType: TextFonts | (number & {})): void;
    /**
     * Toggles if the text input box can be opened with [`DISPLAY_ONSCREEN_KEYBOARD`](#\_0x00DC833F2568DBF6).
     *
     * `SET_TEXT_INPUT_BOX_ENABLED` (0x1185A8087587322C)
     */
    static setTextInputBoxEnabled(state: boolean): void;
    /**
     * ```
     * Types -
     * 0: Center-Justify
     * 1: Left-Justify
     * 2: Right-Justify
     * Right-Justify requires SET_TEXT_WRAP, otherwise it will draw to the far right of the screen
     * ```
     *
     * `SET_TEXT_JUSTIFICATION` (0x4E096588B13FFECA)
     */
    static setTextJustification(justifyType: number): void;
    /**
     * `SET_TEXT_LEADING` (0xA50ABC31E3CDFAFF)
     */
    static setTextLeading(p0: number): void;
    /**
     * `SET_TEXT_OUTLINE` (0x2513DFB0FB8400FE)
     */
    static setTextOutline(): void;
    /**
     * **This native does absolutely nothing, just a nullsub**
     *
     * `SET_TEXT_PROPORTIONAL` (0x038C1F517D7FDCF8)
     */
    static setTextProportional(p0: boolean): void;
    /**
     * `SET_TEXT_RENDER_ID` (0x5F15302936E07111)
     */
    static setTextRenderId(renderId: number): void;
    /**
     * `SET_TEXT_RIGHT_JUSTIFY` (0x6B3C4650BC8BEE47)
     */
    static setTextRightJustify(toggle: boolean): void;
    /**
     * ```
     * Size range : 0F to 1.0F
     * p0 is unknown and doesn't seem to have an effect, yet in the game scripts it changes to 1.0F sometimes.
     * ```
     *
     * `SET_TEXT_SCALE` (0x07C837F9A01C34C9)
     */
    static setTextScale(scale: number, size: number): void;
    /**
     * ```
     * It sets the text in a specified box and wraps the text if it exceeds the boundries. Both values are for X axis. Useful when positioning text set to center or aligned to the right.
     * start - left boundry on screen position (0.0 - 1.0)
     * end - right boundry on screen position (0.0 - 1.0)
     * ```
     *
     * `SET_TEXT_WRAP` (0x63145D9C883A1A70)
     */
    static setTextWrap(start: number, end_: number): void;
    /**
     * Switches the display of the in-game minimap to the Cayo Perico map. This native needs to be called every frame to maintain the toggled state effectively.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     * @param toggle A boolean value where `true` switches the minimap to the Cayo Perico map, and `false` reverts it to the standard map.
     *
     * `SET_USE_ISLAND_MAP` (0x5E1460624D194A38)
     */
    static setUseIslandMap(toggle: boolean): void;
    /**
     * Sets a global mode which makes the pause menu map show 'Destination' instead of 'Waypoint' in the key legend on the
     * bottom of the screen.
     *
     * <!--
     *
     * Name guess:
     *
     *   - alphabetical function order, below [SET_USER_RADIO_CONTROL_ENABLED, SET_USE_HI_DOF], above SET_VARIABLE_ON_SOUND.
     *
     * -->
     * @param toggle `true` to show 'Destination', `false` to show 'Waypoint' (the default)
     *
     * `SET_USE_WAYPOINT_AS_DESTINATION` (0x6CDD58146A436083)
     */
    static setUseWaypointAsDestination(toggle: boolean): void;
    /**
     * ```cpp
     * enum eInstructionalButtonTypes
     * {
     *     NONE = 0,
     *     SELECT = 1,
     *     OK = 2,
     *     YES = 4,
     *     BACK = 8,
     *     BACK_SELECT = 9,
     *     BACK_OK = 10,
     *     BACK_YES = 12,
     *     CANCEL = 16,
     *     CANCEL_SELECT = 17,
     *     CANCEL_OK = 18,
     *     CANCEL_YES = 20,
     *     NO = 32,
     *     NO_SELECT = 33,
     *     NO_OK = 34,
     *     YES_NO = 36,
     *     RETRY = 64,
     *     RETRY_SELECT = 65,
     *     RETRY_OK = 66,
     *     RETRY_YES = 68,
     *     RETRY_BACK = 72,
     *     RETRY_BACK_SELECT = 73,
     *     RETRY_BACK_OK = 74,
     *     RETRY_BACK_YES = 76,
     *     RETRY_CANCEL = 80,
     *     RETRY_CANCEL_SELECT = 81,
     *     RETRY_CANCEL_OK = 82,
     *     RETRY_CANCEL_YES = 84,
     *     SKIP = 256,
     *     SKIP_SELECT = 257,
     *     SKIP_OK = 258,
     *     SKIP_YES = 260,
     *     SKIP_BACK = 264,
     *     SKIP_BACK_SELECT = 265,
     *     SKIP_BACK_OK = 266,
     *     SKIP_BACK_YES = 268,
     *     SKIP_CANCEL = 272,
     * [...]
     * @param entryLine1 The text label to display as the first line of the warning message.
     * @param instructionalKey This is an enum, check the description for a list.
     * @param entryLine2 The text label to display as the second line of the warning message.
     * @param p3 Purpose unknown.
     * @param p4 Purpose unknown.
     * @param background Set to anything other than 0 or false (even any string) and it will draw a background. Setting it to 0 or false will draw no background.
     * @param p6 Purpose unknown.
     * @param showBg Purpose unknown.
     * @param errorCode When not 0, adds a field displaying the value as 'error code' to the warning message.
     *
     * `SET_WARNING_MESSAGE` (0x7B1776B3B53F8D74)
     */
    static setWarningMessage(entryLine1: string, instructionalKey: InstructionalButtonTypes | (number & {}), entryLine2: string, p3: boolean, p4: number, background: string, p6: string, showBg: boolean, errorCode: number): void;
    /**
     * ```
     * Param names copied from the corresponding scaleform function "SET_LIST_ROW"
     * ```
     *
     * `SET_WARNING_MESSAGE_LIST_ROW` (0x0C5A80A9E096D529)
     */
    static setWarningMessageListRow(index: number, name: string, cash: number, rp: number, lvl: number, colour: number): boolean;
    /**
     * instructionalKey enum list:
     *
     * ```
     * Buttons = {
     *       Empty = 0,
     *       Select = 1, -- (RETURN)
     *       Ok = 2, -- (RETURN)
     *       Yes = 4, -- (RETURN)
     *       Back = 8, -- (ESC)
     *       Cancel = 16, -- (ESC)
     *       No = 32, -- (ESC)
     *       RetrySpace = 64, -- (SPACE)
     *       Restart = 128, -- (SPACE)
     *       Skip = 256, -- (SPACE)
     *       Quit = 512, -- (ESC)
     *       Adjust = 1024, -- (ARROWS)
     *       SpaceKey = 2048, -- (SPACE)
     *       Share = 4096, -- (SPACE)
     *       SignIn = 8192, -- (SPACE)
     *       Continue = 16384, -- (RETURN)
     *       AdjustLeftRight = 32768, -- (SCROLL L/R)
     *       AdjustUpDown = 65536, -- (SCROLL U/D)
     *       Overwrite = 131072, -- (SPACE)
     *       SocialClubSignup = 262144, -- (RETURN)
     *       Confirm = 524288, -- (RETURN)
     *       Queue = 1048576, -- (RETURN)
     *       RetryReturn = 2097152, -- (RETURN)
     *       BackEsc = 4194304, -- (ESC)
     *       SocialClub = 8388608, -- (RETURN)
     *       Spectate = 16777216, -- (SPACE)
     *       OkEsc = 33554432, -- (ESC)
     *       CancelTransfer = 67108864, -- (ESC)
     *       LoadingSpinner = 134217728,
     *       NoReturnToGTA = 268435456, -- (ESC)
     *       CancelEsc = 536870912, -- (ESC)
     * }
     *
     * Alt = {
     *       Empty = 0,
     *       No = 1, -- (SPACE)
     * [...]
     * @param labelTitle Label of the alert's title.
     * @param labelMsg Label of the alert's message.
     * @param p2 This is an enum, check the description for a list.
     * @param p3 This is an enum, check the description for a list.
     * @param labelMsg2 Label of another message line
     * @param p5 usually 0
     * @param p6 usually -1
     * @param p7 usually 0
     * @param p8 unknown label
     * @param p9 unknown label
     * @param background Set to anything other than 0 or false (even any string) and it will draw a background. Setting it to 0 or false will draw no background.
     * @param errorCode Error code, shown at the bottom left if set to value other than 0.
     *
     * `SET_WARNING_MESSAGE_WITH_ALERT` (0x15803FEC3B9A872B)
     */
    static setWarningMessageWithAlert(labelTitle: string, labelMsg: string, p2: number, p3: number, labelMsg2: string, p5: boolean, p6: number, p7: number, p8: string, p9: string, background: boolean, errorCode: number): void;
    /**
     * ```
     * You can only use text entries. No custom text.
     * C# Example :
     * Function.Call(Hash._SET_WARNING_MESSAGE_2, "HUD_QUIT", "HUD_CGIGNORE", 2, "HUD_CGINVITE", 0, -1, 0, 0, 1);
     * you can recreate this easily with scaleforms
     * ---------------
     * Fixed native name, from before nativedb restoration.
     * ```
     *
     * ```
     * NativeDB Added Parameter 10: Any p9
     * ```
     *
     * `SET_WARNING_MESSAGE_WITH_HEADER` (0xDC38CC1E35B6A5D7)
     */
    static setWarningMessageWithHeader(titleMsg: string, entryLine1: string, flags: number, promptMsg: string, p4: boolean, p5: number, background: boolean, showBg: boolean): number;
    /**
     * ```
     * You can only use text entries. No custom text.
     * ```
     *
     * ```
     * NativeDB Added Parameter 11: Any p10
     * ```
     *
     * `SET_WARNING_MESSAGE_WITH_HEADER_AND_SUBSTRING_FLAGS` (0x701919482C74B5AB)
     */
    static setWarningMessageWithHeaderAndSubstringFlags(entryHeader: string, entryLine1: string, instructionalKey: number, entryLine2: string, p4: boolean, p5: number, p6: number, p9: boolean): [p7: number, p8: number];
    /**
     * Sets a warning message for one frame with header and upper buttons bit field that don't fit the standard 32 bit set.
     * @param headerTextLabel Text label to set on the header/title.
     * @param line1TextLabel Text label to set on the first line of the body..
     * @param buttonsBitField Bit field of the button flags. See [`SET_WARNING_MESSAGE`](#\_0x7B1776B3B53F8D74).
     * @param buttonsBitFieldUpper Bit field of the upper button flags. See [`SET_WARNING_MESSAGE_WITH_HEADER_AND_SUBSTRING_FLAGS_EXTENDED`](#\_0x15803FEC3B9A872B).
     * @param line2TextLabel Text label to set on the second line of the body.
     * @param addNumber If number should be inserted into `~1~` in the body.
     * @param numberToAdd What number to insert into `~1~` in the body.
     * @param firstSubstring First substring text label to insert into `~a~` in the body.
     * @param secondSubstring Second substring text label to insert into `~a~` in the body.
     * @param showBackground Bool indicating if the message should have a black background.
     * @param errorCode Error number to show at the bottom of the message. `0` is the default.
     *
     * `SET_WARNING_MESSAGE_WITH_HEADER_EXTENDED` (0x38B55259C2E078ED)
     */
    static setWarningMessageWithHeaderExtended(headerTextLabel: string, line1TextLabel: string, buttonsBitField: number, buttonsBitFieldUpper: number, line2TextLabel: string, addNumber: boolean, numberToAdd: number, firstSubstring: string, secondSubstring: string, showBackground: boolean, errorCode: number): void;
    /**
     * ```
     * This native removes the current waypoint from the map.
     * Example:
     * C#:
     * Function.Call(Hash.SET_WAYPOINT_OFF);
     * C++:
     * HUD::SET_WAYPOINT_OFF();
     * ```
     *
     * `SET_WAYPOINT_OFF` (0xA7E4E2D361C2627F)
     */
    static setWaypointOff(): void;
    /**
     * ```
     * Set the active slotIndex in the wheel weapon to the slot associated with the provided Weapon hash
     * ```
     *
     * `HUD_SET_WEAPON_WHEEL_TOP_SLOT` (0x72C1056D678BB7D8)
     */
    static setWeaponWheelTopSlot(weaponHash: number | string): void;
    /**
     * `SET_WIDESCREEN_FORMAT` (0xC3B07BA00A83B0F1)
     */
    static setWidescreenFormat(p0: number): void;
    /**
     * Controls the visibility of the "Contact" instructional buttons on the map screen.
     *
     * ```
     * NativeDB Introduced: 2545
     * ```
     * @param toggle Set to `true` to show the instructional buttons, or `false` to hide them.
     *
     * `SHOW_CONTACT_INSTRUCTIONAL_BUTTON` (0xC772A904CDE1186F)
     */
    static showContactInstructionalButton(toggle: boolean): void;
    /**
     * This function shows various HUD (Heads-up Display) components.
     *
     * Listed below are the integers and the corresponding HUD component.
     *
     * *   1 : WANTED_STARS
     * *   2 : WEAPON_ICON
     * *   3 : CASH
     * *   4 : MP_CASH
     * *   5 : MP_MESSAGE
     * *   6 : VEHICLE_NAME
     * *   7 : AREA_NAME
     * *   8 : VEHICLE_CLASS
     * *   9 : STREET_NAME
     * *   10 : HELP_TEXT
     * *   11 : FLOATING_HELP_TEXT\_1
     * *   12 : FLOATING_HELP_TEXT\_2
     * *   13 : CASH_CHANGE
     * *   14 : RETICLE
     * *   15 : SUBTITLE_TEXT
     * *   16 : RADIO_STATIONS
     * *   17 : SAVING_GAME
     * *   18 : GAME_STREAM
     * *   19 : WEAPON_WHEEL
     * *   20 : WEAPON_WHEEL_STATS
     * *   21 : HUD_COMPONENTS
     * *   22 : HUD_WEAPONS
     *
     * These integers also work for the [`HIDE_HUD_COMPONENT_THIS_FRAME`](#\_0x6806C51AD12B83B8) native, but instead hides the HUD component.
     *
     * `SHOW_HUD_COMPONENT_THIS_FRAME` (0x0B4DF1FA60C0E664)
     */
    static showHudComponentThisFrame(id: number): void;
    /**
     * SHOW_\*
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `SHOW_SCRIPTED_HUD_COMPONENT_THIS_FRAME` (0x4F38DCA127DAAEA2)
     */
    static showScriptedHudComponentThisFrame(id: number): void;
    /**
     * `SHOW_SIGNIN_UI` (0x60E892BA4F5BDCA4)
     */
    static showSigninUi(): void;
    /**
     * `SHOW_START_MISSION_INSTRUCTIONAL_BUTTON` (0xF1A6C18B35BCADE6)
     */
    static showStartMissionInstructionalButton(p0: boolean): void;
    /**
     * `GET_STANDARD_BLIP_ENUM_ID` (0x4A9923385BDB9DAD)
     */
    static get standardBlipEnumId(): number;
    /**
     * Starts a new GPS custom-route, allowing you to plot lines on the map.
     * Lines are drawn directly between points.
     * The GPS custom route works like the GPS multi route, except it does not follow roads.
     *
     * **Example result:**
     *
     * ![](https://i.imgur.com/BDm5pzt.png)
     * @param hudColor The HUD color of the GPS path.
     * @param displayOnFoot Draws the path regardless if the player is in a vehicle or not.
     * @param followPlayer Draw the path partially between the previous and next point based on the players position between them. When false, the GPS appears to not disappear after the last leg is completed.
     *
     * `START_GPS_CUSTOM_ROUTE` (0xDB34E8D56FC13B08)
     */
    static startGpsCustomRoute(hudColor: number, displayOnFoot: boolean, followPlayer: boolean): void;
    /**
     * Starts a new GPS multi-route, allowing you to create custom GPS paths.
     * GPS functions like the waypoint, except it can contain multiple points it's forced to go through.
     * Once the player has passed a point, the GPS will no longer force its path through it.
     *
     * Works independently from the player-placed waypoint and blip routes.
     *
     * **Example result:**
     *
     * ![](https://i.imgur.com/ZZHQatX.png)
     * @param hudColor The HUD color of the GPS path.
     * @param routeFromPlayer Makes the GPS draw a path from the player to the next point, rather than the original path from the previous point.
     * @param displayOnFoot Draws the GPS path regardless if the player is in a vehicle or not.
     *
     * `START_GPS_MULTI_ROUTE` (0x3D3D15AF7BCAAF83)
     */
    static startGpsMultiRoute(hudColor: number, routeFromPlayer: boolean, displayOnFoot: boolean): void;
    /**
     * `SUPPRESS_FRONTEND_RENDERING_THIS_FRAME` (0xBA751764F0821256)
     */
    static suppressFrontendRenderingThisFrame(): void;
    /**
     * Disables frontend (works in custom frontends, not sure about regular pause menu) navigation keys on keyboard. Not sure about controller. Does not disable mouse controls. No need to call this every tick.
     *
     * To enable the keys again, use [`0x14621BB1DF14E2B2`](#\_0x14621BB1DF14E2B2).
     *
     * `TAKE_CONTROL_OF_FRONTEND` (0xEC9264727EEC0F28)
     */
    static takeControlOfFrontend(): void;
    /**
     * `THEFEED_CLEAR_FROZEN_POST` (0x80FE4F3AB4E1B62A)
     */
    static thefeedClearFrozenPost(): void;
    /**
     * ```
     * Displays "normal" notifications again after calling `_0x56C8B608CFD49854` (those that were drawn before calling this native too), though those will have a weird offset and stay on screen forever (tested with notifications created from same script).
     * ```
     *
     * `THEFEED_COMMENT_TELEPORT_POOL_OFF` (0xADED7F5748ACAFE6)
     */
    static thefeedCommentTeleportPoolOff(): void;
    /**
     * ```
     * Enables loading screen tips to be be shown (`_0x15CFA549788D35EF` and `_0x488043841BBE156F`), blocks other kinds of notifications from being displayed (at least from current script). Call `0xADED7F5748ACAFE6` to display those again.
     * ```
     *
     * `THEFEED_COMMENT_TELEPORT_POOL_ON` (0x56C8B608CFD49854)
     */
    static thefeedCommentTeleportPoolOn(): void;
    /**
     * Stops loading screen tips shown by invoking either `0x488043841BBE156F` or `0x15CFA549788D35EF`
     *
     * `THEFEED_DISABLE_LOADING_SCREEN_TIPS` (0x32888337579A5970)
     */
    static thefeedDisableLoadingScreenTips(): void;
    /**
     * Displays loading screen tips, requires `0x56C8B608CFD49854` to be called beforehand.
     *
     * `THEFEED_DISPLAY_LOADING_SCREEN_TIPS` (0x15CFA549788D35EF)
     */
    static thefeedDisplayLoadingScreenTips(): void;
    /**
     * `THEFEED_FLUSH_QUEUE` (0xA8FDB297A8D25FBA)
     */
    static thefeedFlushQueue(): void;
    /**
     * Enables loading screen tips to be be shown (`_0x15CFA549788D35EF` and `_0x488043841BBE156F`), blocks other kinds of notifications from being displayed (at least from current script). Call `0xADED7F5748ACAFE6` to display those again.
     *
     * `THEFEED_FORCE_RENDER_OFF` (0x583049884A2EEE3C)
     */
    static thefeedForceRenderOff(): void;
    /**
     * `THEFEED_FORCE_RENDER_ON` (0xA13C11E1B5C06BFC)
     */
    static thefeedForceRenderOn(): void;
    /**
     * ```
     * Requires manual management of game stream handles (i.e., 0xBE4390CB40B3E627).
     * ```
     *
     * `THEFEED_FREEZE_NEXT_POST` (0xFDEC055AB549E328)
     */
    static thefeedFreezeNextPost(): void;
    /**
     * ```
     * Returns the handle for the notification currently displayed on the screen. Name may be a hash collision, but describes the function accurately.
     * ```
     *
     * `THEFEED_GET_FIRST_VISIBLE_DELETE_REMAINING` (0x82352748437638CA)
     */
    static thefeedGetFirstVisibleDeleteRemaining(): number;
    /**
     * Once called each frame hides all above radar notifications.
     *
     * `THEFEED_HIDE_THIS_FRAME` (0x25F87B30C382FCA7)
     */
    static thefeedHideThisFrame(): void;
    /**
     * `THEFEED_IS_PAUSED` (0xA9CBFD40B3FA3010)
     */
    static thefeedIsPaused(): boolean;
    /**
     * `THEFEED_ONLY_SHOW_TOOLTIPS` (0x6F1554B0CC2089FA)
     */
    static thefeedOnlyShowTooltips(toggle: boolean): void;
    /**
     * `THEFEED_PAUSE` (0xFDB423997FA30340)
     */
    static thefeedPause(): void;
    /**
     * ```
     * Removes a notification instantly instead of waiting for it to disappear
     * ```
     *
     * `THEFEED_REMOVE_ITEM` (0xBE4390CB40B3E627)
     */
    static thefeedRemoveItem(notificationId: number): void;
    /**
     * `THEFEED_RESET_ALL_PARAMETERS` (0xFDD85225B2DEA55E)
     */
    static thefeedResetAllParameters(): void;
    /**
     * `THEFEED_RESUME` (0xE1CD1E48E025E661)
     */
    static thefeedResume(): void;
    /**
     * `THEFEED_SET_ANIMPOSTFX_COLOR` (0x17430B918701C342)
     */
    static thefeedSetAnimpostfxColor(red: number, green: number, blue: number, alpha: number): void;
    /**
     * Related to notification color flashing, setting p0 to 0 invalidates a `_SET_NOTIFICATION_FLASH_COLOR` call for the target notification.
     *
     * `THEFEED_SET_ANIMPOSTFX_COUNT` (0x17AD8C9706BDD88A)
     */
    static thefeedSetAnimpostfxCount(count: number): void;
    /**
     * ```
     * Requires GAME_STREAM_ENUMS.MSGTEXT. Default sounds: "DPAD_WEAPON_SCROLL" and "HUD_FRONTEND_DEFAULT_SOUNDSET"
     * ```
     *
     * `THEFEED_SET_ANIMPOSTFX_SOUND` (0x4A0C7C9BB10ABB36)
     */
    static thefeedSetAnimpostfxSound(toggle: boolean): void;
    /**
     * ```
     * If true, remove all feed components instantly. Otherwise tween/animate close each component
     * ```
     *
     * `THEFEED_SET_FLUSH_ANIMPOSTFX` (0xBAE4F9B97CD43B30)
     */
    static thefeedSetFlushAnimpostfx(toggle: boolean): void;
    /**
     * ```
     * From the decompiled scripts:
     * HUD::_92F0DA1E27DB96DC(6);
     * HUD::_92F0DA1E27DB96DC(184);
     * HUD::_92F0DA1E27DB96DC(190);
     * sets background color for the next notification
     * 6 = red
     * 184 = green
     * 190 = yellow
     * Here is a list of some colors that can be used: gyazo.com/68bd384455fceb0a85a8729e48216e15
     * ```
     *
     * `THEFEED_SET_NEXT_POST_BACKGROUND_COLOR` (0x92F0DA1E27DB96DC)
     */
    static thefeedSetNextPostBackgroundColor(hudColorIndex: number): void;
    /**
     * `THEFEED_SET_SCRIPTED_MENU_HEIGHT` (0x55598D21339CB998)
     */
    static thefeedSetScriptedMenuHeight(pos: number): void;
    /**
     * `THEFEED_SPS_EXTEND_WIDESCREEN_OFF` (0xB695E2CD0A2DA9EE)
     */
    static thefeedSpsExtendWidescreenOff(): void;
    /**
     * `THEFEED_SPS_EXTEND_WIDESCREEN_ON` (0xD4438C0564490E63)
     */
    static thefeedSpsExtendWidescreenOn(): void;
    /**
     * ```
     * Used in the native scripts to reference "GET_PEDHEADSHOT_TXD_STRING" and "CHAR_DEFAULT".
     *
     * NativeDB Introduced: v323
     * ```
     *
     * `THEFEED_UPDATE_ITEM_TEXTURE` (0x317EBA71D7543F52)
     */
    static thefeedUpdateItemTexture(txdString1: string, txnString1: string, txdString2: string, txnString2: string): void;
    /**
     * `TOGGLE_STEALTH_RADAR` (0x6AFDFB93754950C7)
     */
    static toggleStealthRadar(toggle: boolean): void;
    /**
     * `TRIGGER_SONAR_BLIP` (0x72DD432F3CDFC0EE)
     */
    static triggerSonarBlip(pos: Vec3Like, radius: number, p4: number): void;
    /**
     * `UNLOCK_MINIMAP_ANGLE` (0x8183455E16C42E3A)
     */
    static unlockMinimapAngle(): void;
    /**
     * `UNLOCK_MINIMAP_POSITION` (0x3E93E06DB8EF1F30)
     */
    static unlockMinimapPosition(): void;
    /**
     * ```
     * Related to displaying cash on the HUD
     * Always called before HUD::CHANGE_FAKE_MP_CASH in decompiled scripts
     * ```
     *
     * `USE_FAKE_MP_CASH` (0x170F541E1CADD1DE)
     */
    static useFakeMpCash(p0: boolean): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `GET_WARNING_MESSAGE_TITLE_HASH` (0x81DF9ABA6C83DFF9)
     */
    static get warningMessageTitleHash(): number;
    /**
     * `GET_WAYPOINT_BLIP_ENUM_ID` (0x186E5D252FA50E7D)
     */
    static get waypointBlipEnumId(): number;
    /**
     * ```
     * Returns the weapon hash to the selected/highlighted weapon in the wheel
     * ```
     *
     * `HUD_WEAPON_WHEEL_GET_SELECTED_HASH` (0xA48931185F0536FE)
     */
    static weaponWheelGetSelectedHash(): number;
    /**
     * ```
     * Returns the weapon hash active in a specific weapon wheel slotList
     * ```
     *
     * `HUD_WEAPON_WHEEL_GET_SLOT_HASH` (0xA13E93403F26C812)
     */
    static weaponWheelGetSlotHash(weaponTypeIndex: number): number;
    /**
     * ```
     * Sets a global that disables many weapon input tasks (shooting, aiming, etc.). Does not work with vehicle weapons, only used in selector.ysc
     * ```
     *
     * `HUD_WEAPON_WHEEL_IGNORE_CONTROL_INPUT` (0x14C9FDCC41F81F63)
     */
    static weaponWheelIgnoreControlInput(toggle: boolean): void;
    /**
     * ```
     * Calling this each frame, stops the player from receiving a weapon via the weapon wheel.
     * ```
     *
     * `HUD_WEAPON_WHEEL_IGNORE_SELECTION` (0x0AFC4AF510774B47)
     */
    static weaponWheelIgnoreSelection(): void;
    /** Feed notification (above the minimap). Texts over 99 bytes are split into UTF-8 safe chunks. */
    static notify(text: unknown, options?: NotifyOptions): number;
    /** Help text (top left). `duration` -1 (default): the game's default display time; `options.loop` keeps it until it is replaced or cleared. */
    static help(text: unknown, duration?: number, options?: {
        beep?: boolean;
        loop?: boolean;
    }): void;
    /** Subtitle (bottom centre), replaces the current one. `duration` in ms, default 2500. */
    static subtitle(text: unknown, duration?: number): void;
    /** 2D text at screen coordinates (0..1). Call EVERY FRAME. */
    static drawText(text: unknown, x: number, y: number, options?: TextOptions): void;
    /**
     * 3D text anchored at a world position. Call EVERY FRAME. Each call uses a draw origin: the game allows 32 per frame, shared by
     * every resource, so beyond that texts are misplaced or missing.
     */
    static drawText3d(text: unknown, position: Vec3Like, options?: TextOptions): void;
    /** Loads a block of game texts (GXT) into a slot (0 to 19) and resolves with its name: the labels of minigames and missions are not in memory until then. Timeout default 10000. */
    static loadAdditionalTextAsync(gxt: string, slot: number, timeoutMs?: number): Promise<string>;
    /** The map waypoint, undefined when none. Its z is not the ground: see `Game.getGroundZAsync`. Assign a vector2 / vector3 to set it, undefined to remove it. */
    static get waypoint(): Vector3 | undefined;
    static set waypoint(v: Vec2Like | Vec3Like | undefined);
    /** The minimap. */
    static get radar(): boolean;
    static set radar(on: boolean);
    /** The whole HUD. */
    static get visible(): boolean;
    static set visible(on: boolean);
    /** Size of the minimap: normal, expanded like in GTA Online, or expanded on the whole map. */
    static get bigmap(): BigmapMode;
    static set bigmap(mode: BigmapMode);
    /** Zoom of the minimap, 0 to 200. Reads what was set through this API, undefined before. */
    static get radarZoom(): number | undefined;
    static set radarZoom(zoom: number);
}
