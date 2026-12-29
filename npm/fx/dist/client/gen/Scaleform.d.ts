import { Handle } from "../../shared/handle.js";
import type { Vec3Like } from "../../shared/vector3.js";
export type ScaleformParam = string | number | boolean;
export interface ScaleformLoadOptions {
    /** REQUEST_SCALEFORM_MOVIE_INSTANCE (ultrawide). */
    instance?: boolean;
    /** Milliseconds, default 10000. */
    timeout?: number;
}
export declare class Scaleform extends Handle {
    static of(h: number): Scaleform | undefined;
    static is(v: unknown): v is Scaleform;
    toString(): string;
    /**
     * ```
     * Push a function from the Scaleform onto the stack
     * ```
     *
     * `BEGIN_SCALEFORM_MOVIE_METHOD` (0xF6E48914C7A8694E)
     */
    beginMethod(methodName: string): boolean;
    /**
     * ```
     * Calls the Scaleform function.
     * ```
     *
     * `CALL_SCALEFORM_MOVIE_METHOD` (0xFBD96D87AC96D533)
     */
    callMethod(method: string): this;
    /**
     * ```
     * Calls the Scaleform function and passes the parameters as floats.
     * The number of parameters passed to the function varies, so the end of the parameter list is represented by -1.0.
     * ```
     *
     * `CALL_SCALEFORM_MOVIE_METHOD_WITH_NUMBER` (0xD0837058AE2E4BEE)
     */
    callMethodWithNumber(methodName: string, param1: number, param2: number, param3: number, param4: number, param5: number): this;
    /**
     * ```
     * Calls the Scaleform function and passes both float and string parameters (in their respective order).
     * The number of parameters passed to the function varies, so the end of the float parameters is represented by -1.0, and the end of the string parameters is represented by 0 (NULL).
     * NOTE: The order of parameters in the function prototype is important! All float parameters must come first, followed by the string parameters.
     * Examples:
     * // function MY_FUNCTION(floatParam1, floatParam2, stringParam)
     * GRAPHICS::_CALL_SCALEFORM_MOVIE_FUNCTION_MIXED_PARAMS(scaleform, "MY_FUNCTION", 10.0, 20.0, -1.0, -1.0, -1.0, "String param", 0, 0, 0, 0);
     * // function MY_FUNCTION_2(floatParam, stringParam1, stringParam2)
     * GRAPHICS::_CALL_SCALEFORM_MOVIE_FUNCTION_MIXED_PARAMS(scaleform, "MY_FUNCTION_2", 10.0, -1.0, -1.0, -1.0, -1.0, "String param #1", "String param #2", 0, 0, 0);
     * ```
     *
     * `CALL_SCALEFORM_MOVIE_METHOD_WITH_NUMBER_AND_STRING` (0xEF662D8D57E290B1)
     */
    callMethodWithNumberAndString(methodName: string, floatParam1: number, floatParam2: number, floatParam3: number, floatParam4: number, floatParam5: number, stringParam1: string, stringParam2: string, stringParam3: string, stringParam4: string, stringParam5: string): this;
    /**
     * ```
     * Calls the Scaleform function and passes the parameters as strings.
     * The number of parameters passed to the function varies, so the end of the parameter list is represented by 0 (NULL).
     * ```
     *
     * `CALL_SCALEFORM_MOVIE_METHOD_WITH_STRING` (0x51BC1ED3CC44E8F7)
     */
    callMethodWithString(methodName: string, param1: string, param2: string, param3: string, param4: string, param5: string): this;
    /**
     * `DRAW_SCALEFORM_MOVIE` (0x54972ADAF0294A93)
     */
    draw(x: number, y: number, width: number, height: number, red: number, green: number, blue: number, alpha: number, unk: number): this;
    /**
     * `DRAW_SCALEFORM_MOVIE_3D` (0x87D51D72255D4E78)
     */
    draw3d(pos: Vec3Like, rot: Vec3Like, p7: number, sharpness: number, p9: number, scale: Vec3Like, p13: number): this;
    /**
     * `DRAW_SCALEFORM_MOVIE_3D_SOLID` (0x1CE592FDC749D6F5)
     */
    draw3dSolid(pos: Vec3Like, rot: Vec3Like, p7: number, p8: number, p9: number, scale: Vec3Like, p13: number): this;
    /**
     * ```
     * unk is not used so no need
     * ```
     *
     * `DRAW_SCALEFORM_MOVIE_FULLSCREEN` (0x0DF606929C105BE1)
     */
    drawFullscreen(red: number, green: number, blue: number, alpha: number, unk: number): this;
    /**
     * Gets mouse selection data from scaleforms with mouse support. Must be checked every frame.
     * Returns item index if using the COLOUR_SWITCHER\_02 scaleform.
     * Selection types, found in MOUSE_EVENTS.as:
     * MOUSE_DRAG_OUT = 0;
     * MOUSE_DRAG_OVER = 1;
     * MOUSE_DOWN = 2;
     * MOUSE_MOVE = 3;
     * MOUSE_UP = 4;
     * MOUSE_PRESS = 5;
     * MOUSE_RELEASE = 6;
     * MOUSE_RELEASE_OUTSIDE = 7;
     * MOUSE_ROLL_OUT = 8;
     * MOUSE_ROLL_OVER = 9;
     * MOUSE_WHEEL_UP = 10;
     * MOUSE_WHEEL_DOWN = 11;
     *
     * Scaleforms that this works with:
     *
     * *   COLOUR_SWITCHER\_02
     * *   MP_RESULTS_PANEL
     * *   MP_NEXT_JOB_SELECTION
     * *   SC_LEADERBOARD
     *     Probably works with other scaleforms, needs more research.
     *     In order to use this Native you MUST have controls 239, 240, 237, 238 enabled!
     *     This native, due to its erroneous redundancy of the returned boolean value, works differently in C#: shifting the parameters (where `received` becomes `selectionType` and so on making the fourth parameter unused and always 0).
     *
     * `GET_SCALEFORM_MOVIE_CURSOR_SELECTION` (0x632B2940C67F4EA9)
     */
    getCursorSelection(): [result: boolean, received: boolean, selectionType: number, context: number, slotIndex: number];
    /**
     * `HAS_SCALEFORM_CONTAINER_MOVIE_LOADED_INTO_PARENT` (0x8217150E1217EBFD)
     */
    get hasContainerMovieLoadedIntoParent(): boolean;
    /**
     * `HAS_SCALEFORM_MOVIE_LOADED` (0x85F01B8D5B90570E)
     */
    get hasLoaded(): boolean;
    /**
     * Passes keyboard input to scaleform. You must call this native every frame. Once an input occurs, this native will return true and call `SET_PC_KEY` scaleform movie method with the key that has been inputted.
     *
     * The key parameter which is passed to the scaleform can also be: "BACKSPACE", "ENTER" or "\x1b" (Which is ESC).
     * This native is only used in `web_browser.c` as of game build 2944.
     *
     * `PASS_KEYBOARD_INPUT_TO_SCALEFORM` (0xD1C7CB175E012964)
     */
    passKeyboardInput(): boolean;
    /**
     * `SET_SCALEFORM_MOVIE_AS_NO_LONGER_NEEDED` (0x1D132D614DD86811)
     */
    release(): void;
    /**
     * `REQUEST_SCALEFORM_MOVIE` (0x11FE353CF9733E6F)
     */
    static request(scaleformName: string): Scaleform | undefined;
    /**
     * Same as [REQUEST_SCALEFORM_MOVIE](#\_0x11FE353CF9733E6F), except it seems to fix stretched scaleforms on ultrawide.
     *
     * `REQUEST_SCALEFORM_MOVIE_INSTANCE` (0xC514489CFB8AF806)
     */
    static requestInstance(scaleformName: string): Scaleform | undefined;
    /**
     * Requests a scaleform movie that doesn't render when the game is paused (With [`SET_GAME_PAUSED`](#\_0x577D1284D6873711)).
     *
     * `REQUEST_SCALEFORM_MOVIE_SKIP_RENDER_WHILE_PAUSED` (0xBD06C611BB9048C2)
     */
    static requestSkipRenderWhilePaused(scaleformName: string): Scaleform | undefined;
    /**
     * Requests a scaleform movie, which has no widescreen adjustments while rendering (Useful for when your scaleform doesn't fully draw on the screen and borders are visible).
     *
     * `REQUEST_SCALEFORM_MOVIE_WITH_IGNORE_SUPER_WIDESCREEN` (0x65E7E78842E74CDB)
     */
    static requestWithIgnoreSuperWidescreen(scaleformName: string): Scaleform | undefined;
    /**
     * Adjusts a scaleform movie's dimensions to fit a large rendertarget. Mostly used in casino scripts.
     *
     * `SET_SCALEFORM_MOVIE_TO_USE_SUPER_LARGE_RT` (0xE6A9F00D4240B519)
     */
    setToUseSuperLargeRt(toggle: boolean): this;
    /**
     * `SET_SCALEFORM_MOVIE_TO_USE_SYSTEM_TIME` (0x6D8EB211944DCE08)
     */
    setToUseSystemTime(toggle: boolean): this;
    /**
     * Requests the movie and waits until it is loaded. Draw it every frame with `sf.drawFullscreen(255, 255, 255, 255, 0)`, release it
     * with `sf.release()`.
     */
    static loadAsync(name: string, options?: ScaleformLoadOptions): Promise<Scaleform>;
    /**
     * Calls a movie method. Parameters by type: string is PLAYER_NAME_STRING, an integer INT, any other number FLOAT, boolean BOOL
     * (a whole number is always sent as an INT, there is no float literal in JS).
     */
    call(method: string, ...params: ScaleformParam[]): this;
    /** Calls a movie method and waits for its return value (needs at least one frame, 1 s timeout). `resultType` defaults to "int". */
    callWithResultAsync(method: string, resultType?: "int", ...params: ScaleformParam[]): Promise<number>;
    callWithResultAsync(method: string, resultType: "bool", ...params: ScaleformParam[]): Promise<boolean>;
    callWithResultAsync(method: string, resultType: "string", ...params: ScaleformParam[]): Promise<string>;
}
