import type { DecalTypes } from "../../shared/enums/DecalTypes.js";
import type { GfxDrawOrder } from "../../shared/enums/GfxDrawOrder.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { type Color } from "../color-kit.js";
import { Entity, Ped } from "./Entity.js";
export interface MarkerOptions {
    coords: Vec3Like;
    /** Default 0. */
    type?: number;
    dir?: Vec3Like;
    rot?: Vec3Like;
    /** Default 2, 2, 1. */
    scale?: Vec3Like;
    /** Default 255, 100, 0, 100. */
    color?: Color;
    bob?: boolean;
    faceCamera?: boolean;
    rotate?: boolean;
    textureDict?: string;
    textureName?: string;
    drawOnEntities?: boolean;
}
export interface LightOptions {
    position: Vec3Like;
    /** Default white. */
    color?: Color;
    /** How far the light reaches, default 10. */
    range?: number;
    /** Default 1. */
    intensity?: number;
    /** Makes it a spot light pointing that way. */
    direction?: Vec3Like;
    /** Spot light: size of the cone, default 13. */
    radius?: number;
    /** Spot light: how the light fades to the edge of the cone, default 1. */
    falloff?: number;
    /** Spot light: sharpness of the cone edge, default 0. */
    hardness?: number;
}
export declare class Graphics {
    private constructor();
    /**
     * Places a decal into the world
     *
     * ```cs
     * public enum DecalTypes
     * {
     *     splatters_blood = 1010,
     *     splatters_blood_dir = 1015,
     *     splatters_blood_mist = 1017,
     *     splatters_mud = 1020,
     *     splatters_paint = 1030,
     *     splatters_water = 1040,
     *     splatters_water_hydrant = 1050,
     *     splatters_blood2 = 1110,
     *     weapImpact_metal = 4010,
     *     weapImpact_concrete = 4020,
     *     weapImpact_mattress = 4030,
     *     weapImpact_mud = 4032,
     *     weapImpact_wood = 4050,
     *     weapImpact_sand = 4053,
     *     weapImpact_cardboard = 4040,
     *     weapImpact_melee_glass = 4100,
     *     weapImpact_glass_blood = 4102,
     *     weapImpact_glass_blood2 = 4104,
     *     weapImpact_shotgun_paper = 4200,
     *     weapImpact_shotgun_mattress,
     *     weapImpact_shotgun_metal,
     *     weapImpact_shotgun_wood,
     *     weapImpact_shotgun_dirt,
     *     weapImpact_shotgun_tvscreen,
     *     weapImpact_shotgun_tvscreen2,
     *     weapImpact_shotgun_tvscreen3,
     *     weapImpact_melee_concrete = 4310,
     *     weapImpact_melee_wood = 4312,
     *     weapImpact_melee_metal = 4314,
     *     burn1 = 4421,
     *     burn2,
     *     burn3,
     *     burn4,
     *     burn5,
     *     bang_concrete_bang = 5000,
     * [...]
     * @param decalType which type of decal to place, based on the ID, see `DecalTypes` enum.
     * @param pos position coordinate.
     * @param dir Orientation.
     * @param side Usually set to 0. / Usually set to 1. / Usually set to 0.
     * @param width Width of the decal.
     * @param height Height of the decal.
     * @param rCoef Red Color.
     * @param gCoef Green Color.
     * @param bCoef Blue Color.
     * @param opacity Alpha Color.
     * @param timeout The lifetime of the decal.
     * @param isLongRange toggle further LOD draw distance.
     * @param isDynamic toggle dynamics.
     * @param useComplexColn use complex coloring.
     *
     * `ADD_DECAL` (0xB302244A1839BDAD)
     */
    static addDecal(decalType: DecalTypes | (number & {}), pos: Vec3Like, dir: Vec3Like, side: Vec3Like, width: number, height: number, rCoef: number, gCoef: number, bCoef: number, opacity: number, timeout: number, isLongRange: boolean, isDynamic: boolean, useComplexColn: boolean): number;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `ADD_OIL_DECAL` (0x126D7F89FE859A5E)
     */
    static addOilDecal(coords: Vec3Like, groundLvl: number, width: number, transparency: number): number;
    /**
     * `ADD_PETROL_DECAL` (0x4F5212C7AD880DF8)
     */
    static addPetrolDecal(coords: Vec3Like, groundLvl: number, width: number, transparency: number): number;
    /**
     * `ADD_PETROL_TRAIL_DECAL_INFO` (0x967278682CB6967A)
     */
    static addPetrolTrailDecalInfo(coords: Vec3Like, p3: number): void;
    /**
     * `ADD_TCMODIFIER_OVERRIDE` (0x1A8E2C8B9CF4549C)
     */
    static addTcmodifierOverride(modifierName1: string, modifierName2: string): void;
    /**
     * See [`ANIMPOSTFX_PLAY`](#\_0x2206BF9A37B7F724)
     *
     * `ANIMPOSTFX_GET_UNK` (0xE35B38A27E8E7179)
     */
    static animpostfxGetUnk(effectName: string): number;
    /**
     * See [`ANIMPOSTFX_PLAY`](#\_0x2206BF9A37B7F724).
     *
     * `ANIMPOSTFX_IS_RUNNING` (0x36AD3E690DA5ACEB)
     */
    static animpostfxIsRunning(effectName: string): boolean;
    /**
     * ```
     * duration - is how long to play the effect for in milliseconds. If 0, it plays the default length
     * if loop is true, the effect won't stop until you call ANIMPOSTFX_STOP on it. (only loopable effects)
     * ```
     *
     * `ANIMPOSTFX_PLAY` (0x2206BF9A37B7F724)
     */
    static animpostfxPlay(effectName: string, duration: number, looped: boolean): void;
    /**
     * See [`ANIMPOSTFX_PLAY`](#\_0x2206BF9A37B7F724).
     *
     * `ANIMPOSTFX_STOP` (0x068E835A1D0DC0E3)
     */
    static animpostfxStop(effectName: string): void;
    /**
     * `ANIMPOSTFX_STOP_ALL` (0xB4EDDC19532BFB85)
     */
    static animpostfxStopAll(): void;
    /**
     * Stops the effect and sets a value (bool) in its data (+0x199) to false; See [`ANIMPOSTFX_PLAY`](#\_0x2206BF9A37B7F724).
     *
     * `ANIMPOSTFX_STOP_AND_DO_UNK` (0xD2209BE128B5418C)
     */
    static animpostfxStopAndDoUnk(effectName: string): void;
    /**
     * Starts frontend (pause menu) scaleform movie methods.
     * This can be used when you want to make custom frontend menus, and customize things like images or text in the menus etc.
     *
     * Use [`BEGIN_SCALEFORM_MOVIE_METHOD_ON_FRONTEND_HEADER`](#\_0xB9449845F73F5E9C) for header scaleform functions.
     * @param functionName The function name of the scaleform to call.
     *
     * `BEGIN_SCALEFORM_MOVIE_METHOD_ON_FRONTEND` (0xAB58C27C2E6123C6)
     */
    static beginScaleformMovieMethodOnFrontend(functionName: string): boolean;
    /**
     * Starts frontend (pause menu) scaleform movie methods for header options.
     *
     * Use [`BEGIN_SCALEFORM_MOVIE_METHOD_ON_FRONTEND`](#\_0xAB58C27C2E6123C6) to customize the content inside the frontend menus.
     * @param functionName Scaleform function name.
     *
     * `BEGIN_SCALEFORM_MOVIE_METHOD_ON_FRONTEND_HEADER` (0xB9449845F73F5E9C)
     */
    static beginScaleformMovieMethodOnFrontendHeader(functionName: string): boolean;
    /**
     * ```
     * Pushes a function from the Hud component Scaleform onto the stack. Same behavior as GRAPHICS::BEGIN_SCALEFORM_MOVIE_METHOD, just a hud component id instead of a Scaleform.
     * Known components:
     * 19 - MP_RANK_BAR
     * 20 - HUD_DIRECTOR_MODE
     * This native requires more research - all information can be found inside of 'hud.gfx'. Using a decompiler, the different components are located under "scripts\__Packages\com\rockstargames\gtav\hud\hudComponents" and "scripts\__Packages\com\rockstargames\gtav\Multiplayer".
     * ```
     *
     * `BEGIN_SCALEFORM_SCRIPT_HUD_MOVIE_METHOD` (0x98C494FD5BDFBFD5)
     */
    static beginScaleformScriptHudMovieMethod(hudComponent: number, methodName: string): boolean;
    /**
     * `BEGIN_TAKE_HIGH_QUALITY_PHOTO` (0xA67C35C56EB1BD9D)
     */
    static beginTakeHighQualityPhoto(): boolean;
    /**
     * `BEGIN_TAKE_MISSION_CREATOR_PHOTO` (0x1DD2139A9A20DCE8)
     */
    static beginTakeMissionCreatorPhoto(): boolean;
    /**
     * ```
     * Called prior to adding a text component to the UI. After doing so, GRAPHICS::END_TEXT_COMMAND_SCALEFORM_STRING is called.
     * Examples:
     * GRAPHICS::BEGIN_TEXT_COMMAND_SCALEFORM_STRING("NUMBER");
     * HUD::ADD_TEXT_COMPONENT_INTEGER(MISC::ABSI(a_1));
     * GRAPHICS::END_TEXT_COMMAND_SCALEFORM_STRING();
     * GRAPHICS::BEGIN_TEXT_COMMAND_SCALEFORM_STRING("STRING");
     * HUD::_ADD_TEXT_COMPONENT_STRING(a_2);
     * GRAPHICS::END_TEXT_COMMAND_SCALEFORM_STRING();
     * GRAPHICS::BEGIN_TEXT_COMMAND_SCALEFORM_STRING("STRTNM2");
     * HUD::_0x17299B63C7683A2B(v_3);
     * HUD::_0x17299B63C7683A2B(v_4);
     * GRAPHICS::END_TEXT_COMMAND_SCALEFORM_STRING();
     * GRAPHICS::BEGIN_TEXT_COMMAND_SCALEFORM_STRING("STRTNM1");
     * HUD::_0x17299B63C7683A2B(v_3);
     * GRAPHICS::END_TEXT_COMMAND_SCALEFORM_STRING();
     * ```
     * @param textLabel a GXT text label
     *
     * `BEGIN_TEXT_COMMAND_SCALEFORM_STRING` (0x80338406F3475E55)
     */
    static beginTextCommandScaleformString(textLabel: string): void;
    /**
     * `CASCADE_SHADOWS_CLEAR_SHADOW_SAMPLE_TYPE` (0x27CB772218215325)
     */
    static cascadeShadowsClearShadowSampleType(): void;
    /**
     * ```
     * When this is set to ON, shadows only draw as you get nearer.
     * When OFF, they draw from a further distance.
     * ```
     *
     * `CASCADE_SHADOWS_ENABLE_ENTITY_TRACKER` (0x80ECBC0C856D3B0B)
     */
    static cascadeShadowsEnableEntityTracker(toggle: boolean): void;
    /**
     * `CASCADE_SHADOWS_INIT_SESSION` (0x03FC694AE06C5A20)
     */
    static cascadeShadowsInitSession(): void;
    /**
     * `CASCADE_SHADOWS_SET_AIRCRAFT_MODE` (0x6DDBF9DFFC4AC080)
     */
    static cascadeShadowsSetAircraftMode(p0: boolean): void;
    /**
     * `CASCADE_SHADOWS_SET_CASCADE_BOUNDS` (0xD2936CAB8B58FCBD)
     */
    static cascadeShadowsSetCascadeBounds(p0: number, p1: boolean, p2: number, p3: number, p4: number, p5: number, p6: boolean, p7: number): void;
    /**
     * `CASCADE_SHADOWS_SET_CASCADE_BOUNDS_SCALE` (0x5F0F3F56635809EF)
     */
    static cascadeShadowsSetCascadeBoundsScale(p0: number): void;
    /**
     * `CASCADE_SHADOWS_SET_DYNAMIC_DEPTH_MODE` (0xD39D13C9FEBF0511)
     */
    static cascadeShadowsSetDynamicDepthMode(p0: boolean): void;
    /**
     * `CASCADE_SHADOWS_SET_DYNAMIC_DEPTH_VALUE` (0x02AC28F3A01FA04A)
     */
    static cascadeShadowsSetDynamicDepthValue(p0: number): void;
    /**
     * `CASCADE_SHADOWS_SET_ENTITY_TRACKER_SCALE` (0x5E9DAF5A20F15908)
     */
    static cascadeShadowsSetEntityTrackerScale(p0: number): void;
    /**
     * ```
     * Possible values:
     * "CSM_ST_POINT"
     * "CSM_ST_LINEAR"
     * "CSM_ST_TWOTAP"
     * "CSM_ST_BOX3x3"
     * "CSM_ST_BOX4x4"
     * "CSM_ST_DITHER2_LINEAR"
     * "CSM_ST_CUBIC"
     * "CSM_ST_DITHER4"
     * "CSM_ST_DITHER16"
     * "CSM_ST_SOFT16"
     * "CSM_ST_DITHER16_RPDB"
     * "CSM_ST_POISSON16_RPDB_GNORM"
     * "CSM_ST_HIGHRES_BOX4x4"
     * "CSM_ST_CLOUDS_SIMPLE"
     * "CSM_ST_CLOUDS_LINEAR"
     * "CSM_ST_CLOUDS_TWOTAP"
     * "CSM_ST_CLOUDS_BOX3x3"
     * "CSM_ST_CLOUDS_BOX4x4"
     * "CSM_ST_CLOUDS_DITHER2_LINEAR"
     * "CSM_ST_CLOUDS_SOFT16"
     * "CSM_ST_CLOUDS_DITHER16_RPDB"
     * "CSM_ST_CLOUDS_POISSON16_RPDB_GNORM"
     * ```
     *
     * `CASCADE_SHADOWS_SET_SHADOW_SAMPLE_TYPE` (0xB11D94BC55F41932)
     */
    static cascadeShadowsSetShadowSampleType(type_: string): void;
    /**
     * Resets the screen's draw-origin which was changed by the function [`SET_DRAW_ORIGIN`](#\_0xAA0008F3BBB8F416) back to `x=0, y=0`. See [`SET_DRAW_ORIGIN`](#\_0xAA0008F3BBB8F416) for further information.
     *
     * `CLEAR_DRAW_ORIGIN` (0xFF0B610F6BE0D7AF)
     */
    static clearDrawOrigin(): void;
    /**
     * Clears the secondary timecycle modifier usually set with [`SetExtraTimecycleModifier`](#\_0x5096FD9CCB49056D)
     *
     * `CLEAR_EXTRA_TIMECYCLE_MODIFIER` (0x92CCC17A7A2285DA)
     */
    static clearExtraTimecycleModifier(): void;
    /**
     * `CLEAR_TIMECYCLE_MODIFIER` (0x0F07E7745A236711)
     */
    static clearTimecycleModifier(): void;
    /**
     * `CLEAR_TV_CHANNEL_PLAYLIST` (0xBEB3D46BB7F043C0)
     */
    static clearTvChannelPlaylist(tvChannel: number): void;
    /**
     * Creates a tracked point: useful for checking the visibility of a 3D point on screen.
     *
     * Tracked points must be manually managed and will not be destroyed on resource stop (they are not an instance of CScriptResource). See [`DESTROY_TRACKED_POINT`](#\_0xB25DC90BAD56CA42) and [onResourceStop](https://docs.fivem.net/docs/scripting-reference/events/list/onResourceStop/).
     *
     * Only 64 points may be tracked at a given time.
     *
     * `CREATE_TRACKED_POINT` (0xE2C9439ED45DEA60)
     */
    static createTrackedPoint(): number;
    /**
     * `GET_CURRENT_NUMBER_OF_CLOUD_PHOTOS` (0x473151EBC762C6DA)
     */
    static get currentNumberOfCloudPhotos(): number;
    /**
     * `DESTROY_TRACKED_POINT` (0xB25DC90BAD56CA42)
     */
    static destroyTrackedPoint(point: number): void;
    /**
     * Removes any custom moon cycle overrides that have been configured with [ENABLE_MOON_CYCLE_OVERRIDE](#\_0x2C328AF17210F009)
     *
     * `DISABLE_MOON_CYCLE_OVERRIDE` (0x2BF72AD5B41AA739)
     */
    static disableMoonCycleOverride(): void;
    /**
     * `DISABLE_OCCLUSION_THIS_FRAME` (0x3669F1B198DCAA4F)
     */
    static disableOcclusionThisFrame(): void;
    /**
     * `DISABLE_SCREENBLUR_FADE` (0xDE81239437E8C5A8)
     */
    static disableScreenblurFade(): void;
    /**
     * `DISABLE_SCRIPT_AMBIENT_EFFECTS` (0xEFD97FF47B745B8D)
     */
    static disableScriptAmbientEffects(p0: number): void;
    /**
     * `DISABLE_VEHICLE_DISTANTLIGHTS` (0xC9F98AC1884E73A2)
     */
    static disableVehicleDistantlights(toggle: boolean): void;
    /**
     * Used in pi_menu.c. Checks if there is a brief entry for specified value.
     * Values:
     * 0 - Dialogue brief
     * 1 - Help text brief
     * 2 - Mission Objective brief
     * @param briefValue A value indicating brief text.
     *
     * `DOES_LATEST_BRIEF_STRING_EXIST` (0x5E657EF1099EDD65)
     */
    static doesLatestBriefStringExist(briefValue: number): boolean;
    /**
     * `DONT_RENDER_IN_GAME_UI` (0x22A249A53034450A)
     */
    static dontRenderInGameUi(p0: boolean): void;
    /**
     * Must be called each frame, will play at specified position on screen when called with [`_PLAY_BINK_MOVIE`](#\_0x70D2CC8A542A973C)
     * @param binkMovie The movie to be drawn (from [`_SET_BINK_MOVIE`](#\_0x338D9F609FD632DB)).
     * @param posX The centered x position of the movie (0.0 - 1.0).
     * @param posY The centered y position of the movie (0.0 - 1.0).
     * @param scaleX The x scale of the movie (0.0 - 1.0).
     * @param scaleY The y scale of the movie (0.0 - 1.0).
     * @param rotation The rotation of the movie (0.0 - 360.0).
     * @param r_ The red value of the movie (0 - 255).
     * @param g The green value of the movie (0 - 255).
     * @param b The blue value of the movie (0 - 255).
     * @param a The alpha value of the movie (0 - 255).
     *
     * `DRAW_BINK_MOVIE` (0x7118E83EEB9F7238)
     */
    static drawBinkMovie(binkMovie: number, posX: number, posY: number, scaleX: number, scaleY: number, rotation: number, r_: number, g: number, b: number, a: number): void;
    /**
     * This native draws a box between two vectors in the game world. It is typically used for visualizing boundaries or areas of interest. The color of the box is specified by the red, green, and blue parameters, with alpha determining its opacity. This native should be called every frame for continuous rendering.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param coords1 The -coordinate of the first corner of the box.
     * @param coords2 The -coordinate of the opposite corner of the box.
     * @param red The red color component of the box (0 - 255).
     * @param green The green color component of the box (0 - 255).
     * @param blue The blue color component of the box (0 - 255).
     * @param alpha The alpha value of the box (0 - 255).
     *
     * `DRAW_BOX` (0xD3A9971CADAC7252)
     */
    static drawBox(coords1: Vec3Like, coords2: Vec3Like, red: number, green: number, blue: number, alpha: number): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `DRAW_DEBUG_BOX` (0x083A2CA4F2E573BD)
     */
    static drawDebugBox(coords1: Vec3Like, coords2: Vec3Like, r_: number, g: number, b: number, a: number): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `DRAW_DEBUG_CROSS` (0x73B1189623049839)
     */
    static drawDebugCross(coords: Vec3Like, size: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `DRAW_DEBUG_LINE` (0x7FDFADE676AA3CB0)
     */
    static drawDebugLine(coords1: Vec3Like, coords2: Vec3Like, r_: number, g: number, b: number, a: number): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `DRAW_DEBUG_LINE_WITH_TWO_COLOURS` (0xD8B9A8AC5608FF94)
     */
    static drawDebugLineWithTwoColours(coords1: Vec3Like, coords2: Vec3Like, r1_: number, g1: number, b1: number, r2_: number, g2: number, b2: number, alpha1: number, alpha2: number): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `DRAW_DEBUG_SPHERE` (0xAAD68E1AB39DA632)
     */
    static drawDebugSphere(coords: Vec3Like, radius: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `DRAW_DEBUG_TEXT` (0x3903E216620488E8)
     */
    static drawDebugText(text: string, coords: Vec3Like, red: number, green: number, blue: number, alpha: number): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `DRAW_DEBUG_TEXT_2D` (0xA3BB2E9555C05A8F)
     */
    static drawDebugText2d(text: string, coords: Vec3Like, red: number, green: number, blue: number, alpha: number): void;
    /**
     * Similar to [\_DRAW_SPRITE](#\_0xE7FFAE5EBF23D890), but seems to be some kind of "interactive" sprite, at least used by render targets.
     * These seem to be the only dicts ever requested by this native:
     *
     * ```
     * prop_screen_biker_laptop
     * Prop_Screen_GR_Disruption
     * Prop_Screen_TaleOfUs
     * prop_screen_nightclub
     * Prop_Screen_IE_Adhawk
     * prop_screen_sm_free_trade_shipping
     * prop_screen_hacker_truck
     * MPDesktop
     * Prop_Screen_Nightclub
     * And a few others
     * ```
     * @param textureDict Name of texture dictionary to load texture from
     * @param textureName Name of texture to load from texture dictionary
     * @param screenX Screen X
     * @param screenY Screen Y
     * @param width Scale X
     * @param height Scale Y
     * @param heading Texture rotation in degrees (default = 0.0) positive is clockwise, measured in degrees
     * @param red Color
     * @param green Color
     * @param blue Color
     * @param alpha Opacity level
     *
     * `DRAW_INTERACTIVE_SPRITE` (0x2BC54A8188768488)
     */
    static drawInteractiveSprite(textureDict: string, textureName: string, screenX: number, screenY: number, width: number, height: number, heading: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * `DRAW_LIGHT_WITH_RANGE` (0xF2A1B2771A01DBD4)
     */
    static drawLightWithRange(pos: Vec3Like, colorR: number, colorG: number, colorB: number, range: number, intensity: number): void;
    /**
     * `DRAW_LIGHT_WITH_RANGE_AND_SHADOW` (0xF49E9A9716A04595)
     */
    static drawLightWithRangeAndShadow(coords: Vec3Like, r_: number, g: number, b: number, range: number, intensity: number, shadow: number): void;
    /**
     * This native draws a line between two vectors in the game world. It is typically used for visualizing paths or connections between points. The color of the line is specified by the red, green, and blue parameters, with alpha determining its opacity. This native should be called every frame for continuous rendering.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param coords1 The -coordinate of the starting point of the line.
     * @param coords2 The -coordinate of the ending point of the line.
     * @param red The red color component of the line (0 - 255).
     * @param green The green color component of the line (0 - 255).
     * @param blue The blue color component of the line (0 - 255).
     * @param alpha The alpha value of the line (0 - 255).
     *
     * `DRAW_LINE` (0x6B7256074AE34680)
     */
    static drawLine(coords1: Vec3Like, coords2: Vec3Like, red: number, green: number, blue: number, alpha: number): void;
    /**
     * `DRAW_LOW_QUALITY_PHOTO_TO_PHONE` (0x1072F115DAB0717E)
     */
    static drawLowQualityPhotoToPhone(p0: boolean, p1: boolean): void;
    /**
     * Draws a marker with the specified appearance at the target location. This has to be called every frame, e.g. in a `Wait(0)` loop.
     *
     * There's a [list of markers](https://docs.fivem.net/game-references/markers/) on the FiveM documentation site.
     * @param type_ The marker type to draw.
     * @param pos The coordinate to draw the marker at.
     * @param dir The component of the direction vector for the marker, or 0.0 to use rotX/Y/Z.
     * @param rot The rotation for the marker. Only used if the direction vector is 0.0.
     * @param scale The scale for the marker on the axis.
     * @param red The red component of the marker color, on a scale from 0-255.
     * @param green The green component of the marker color, on a scale from 0-255.
     * @param blue The blue component of the marker color, on a scale from 0-255.
     * @param alpha The alpha component of the marker color, on a scale from 0-255.
     * @param bobUpAndDown Whether or not the marker should slowly animate up/down.
     * @param faceCamera Whether the marker should be a 'billboard', as in, should constantly face the camera.
     * @param p19 Typically set to `2`. Does not seem to matter directly.
     * @param rotate Rotations only apply to the heading.
     * @param textureDict A texture dictionary to draw the marker with, or NULL. Example: 'GolfPutting'
     * @param textureName A texture name in `textureDict` to draw the marker with, or NULL. Example: 'PuttingMarker'
     * @param drawOnEnts Whether or not the marker should draw on intersecting entities.
     *
     * `DRAW_MARKER` (0x28477EC23D892089)
     */
    static drawMarker(type_: number, pos: Vec3Like, dir: Vec3Like, rot: Vec3Like, scale: Vec3Like, red: number, green: number, blue: number, alpha: number, bobUpAndDown: boolean, faceCamera: boolean, p19: number, rotate: boolean, textureDict: string, textureName: string, drawOnEnts: boolean): void;
    /**
     * ```
     * NativeDB Added Parameter 26: BOOL p25
     * ```
     *
     * `DRAW_MARKER_2` (0xE82728F0DE75D13A)
     */
    static drawMarker2(type_: number, pos: Vec3Like, dir: Vec3Like, rot: Vec3Like, scale: Vec3Like, red: number, green: number, blue: number, alpha: number, bobUpAndDown: boolean, faceCamera: boolean, p19: number, rotate: boolean, textureDict: string, textureName: string, drawOnEnts: boolean, p24: boolean): void;
    /**
     * ```
     * x/y/z - Location of a vertex (in world coords), presumably.
     * ----------------
     * x1, y1, z1     : Coordinates for the first point
     * x2, y2, z2     : Coordinates for the second point
     * x3, y3, z3     : Coordinates for the third point
     * r, g, b, alpha : Color with RGBA-Values
     * Keep in mind that only one side of the drawn triangle is visible: It's the side, in which the vector-product of the vectors heads to: (b-a)x(c-a) Or (b-a)x(c-b).
     * But be aware: The function seems to work somehow differently. I have trouble having them drawn in rotated orientation. Try it yourself and if you somehow succeed, please edit this and post your solution.
     * I recommend using a predefined function to call this.
     * [VB.NET]
     * Public Sub DrawPoly(a As Vector3, b As Vector3, c As Vector3, col As Color)
     *     [Function].Call(Hash.DRAW_POLY, a.X, a.Y, a.Z, b.X, b.Y, b.Z, c.X, c.Y, c.Z, col.R, col.G, col.B, col.A)
     * End Sub
     * [C#]
     * public void DrawPoly(Vector3 a, Vector3 b, Vector3 c, Color col)
     * {
     *     Function.Call(Hash.DRAW_POLY, a.X, a.Y, a.Z, b.X, b.Y, b.Z, c.X, c.Y, c.Z, col.R, col.G, col.B, col.A);
     * }
     * BTW: Intersecting triangles are not supported: They overlap in the order they were called.
     * ```
     *
     * `DRAW_POLY` (0xAC26716048436851)
     */
    static drawPoly(coords1: Vec3Like, coords2: Vec3Like, coords3: Vec3Like, red: number, green: number, blue: number, alpha: number): void;
    /**
     * ```
     * Draws a rectangle on the screen.
     * -x: The relative X point of the center of the rectangle. (0.0-1.0, 0.0 is the left edge of the screen, 1.0 is the right edge of the screen)
     * -y: The relative Y point of the center of the rectangle. (0.0-1.0, 0.0 is the top edge of the screen, 1.0 is the bottom edge of the screen)
     * -width: The relative width of the rectangle. (0.0-1.0, 1.0 means the whole screen width)
     * -height: The relative height of the rectangle. (0.0-1.0, 1.0 means the whole screen height)
     * -R: Red part of the color. (0-255)
     * -G: Green part of the color. (0-255)
     * -B: Blue part of the color. (0-255)
     * -A: Alpha part of the color. (0-255, 0 means totally transparent, 255 means totally opaque)
     * The total number of rectangles to be drawn in one frame is apparently limited to 399.
     * ```
     *
     * ```
     * NativeDB Added Parameter 9: BOOL p8
     * ```
     *
     * `DRAW_RECT` (0x3A618A217E5154F0)
     */
    static drawRect(x: number, y: number, width: number, height: number, r_: number, g: number, b: number, a: number): void;
    /**
     * `DRAW_SCALEFORM_MOVIE_FULLSCREEN_MASKED` (0xCF537FDE4FBD4CE5)
     */
    static drawScaleformMovieFullscreenMasked(scaleform1: number, scaleform2: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * ```
     * It's called after 0xD3A10FC7FD8D98CD and 0xF1CEA8A4198D8E9A
     * p0 was always "CELEBRATION_WINNER"
     * ```
     *
     * `DRAW_SHOWROOM` (0x98C4FE6EC34154CA)
     */
    static drawShowroom(p0: string, ped: Ped | number, p2: number, pos: Vec3Like): boolean;
    /**
     * Draws a 3D sphere, typically seen in the GTA:O freemode event "Penned In".
     *
     * Example [image](https://imgur.com/nCbtS4H):
     *
     * ```lua
     * DrawSphere(35.45, 172.66, 126.22, 1.0, 0, 0, 255, 0.2)
     * ```
     * @param coords coordinate of the sphere
     * @param radius Size of the sphere, `1.0` = 1 meter
     * @param r_ Color red `0`-`255`
     * @param g Color green `0`-`255`
     * @param b Color blue `0`-`255`
     * @param opacity Opacity from `0.0`-`1.0`
     *
     * `DRAW_SPHERE` (0x799017F9E3B10112)
     */
    static drawSphere(coords: Vec3Like, radius: number, r_: number, g: number, b: number, opacity: number): void;
    /**
     * ```
     * Parameters:
     * * pos - coordinate where the spotlight is located
     * * dir - the direction vector the spotlight should aim at from its current position
     * * r,g,b - color of the spotlight
     * * distance - the maximum distance the light can reach
     * * brightness - the brightness of the light
     * * roundness - "smoothness" of the circle edge
     * * radius - the radius size of the spotlight
     * * falloff - the falloff size of the light's edge (example: www.i.imgur.com/DemAWeO.jpg)
     * Example in C# (spotlight aims at the closest vehicle):
     * Vector3 myPos = Game.Player.Character.Position;
     * Vehicle nearest = World.GetClosestVehicle(myPos , 1000f);
     * Vector3 destinationCoords = nearest.Position;
     * Vector3 dirVector = destinationCoords - myPos;
     * dirVector.Normalize();
     * Function.Call(Hash.DRAW_SPOT_LIGHT, pos.X, pos.Y, pos.Z, dirVector.X, dirVector.Y, dirVector.Z, 255, 255, 255, 100.0f, 1f, 0.0f, 13.0f, 1f);
     * ```
     *
     * `DRAW_SPOT_LIGHT` (0xD0F64B265C8C8B33)
     */
    static drawSpotLight(pos: Vec3Like, dir: Vec3Like, colorR: number, colorG: number, colorB: number, distance: number, brightness: number, hardness: number, radius: number, falloff: number): void;
    /**
     * `DRAW_SPOT_LIGHT_WITH_SHADOW` (0x5BCA583A583194DB)
     */
    static drawSpotLightWithShadow(pos: Vec3Like, dir: Vec3Like, colorR: number, colorG: number, colorB: number, distance: number, brightness: number, roundness: number, radius: number, falloff: number, shadowId: number): void;
    /**
     * ```
     * Draws a 2D sprite on the screen.
     * Parameters:
     * textureDict - Name of texture dictionary to load texture from (e.g. "CommonMenu", "MPWeaponsCommon", etc.)
     * textureName - Name of texture to load from texture dictionary (e.g. "last_team_standing_icon", "tennis_icon", etc.)
     * screenX/Y - Screen offset (0.5 = center)
     * scaleX/Y - Texture scaling. Negative values can be used to flip the texture on that axis. (0.5 = half)
     * heading - Texture rotation in degrees (default = 0.0) positive is clockwise, measured in degrees
     * red,green,blue - Sprite color (default = 255/255/255)
     * alpha - opacity level
     * ```
     *
     * ```
     * NativeDB Added Parameter 12: BOOL p11
     * ```
     *
     * `DRAW_SPRITE` (0xE7FFAE5EBF23D890)
     */
    static drawSprite(textureDict: string, textureName: string, screenX: number, screenY: number, width: number, height: number, heading: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * Used for drawling Deadline trailing lights, see deadline.ytd
     *
     * Each vertex has its own colour that is blended/illuminated on the texture. Additionally, the R, G, and B components are floats that are int-casted internally.
     *
     * For UVW mapping (u,v,w parameters), reference your favourite internet resource for more details.
     *
     * `DRAW_SPRITE_POLY_2` (0x736D7AA1B750856B)
     */
    static drawSpritePoly2(coords1: Vec3Like, coords2: Vec3Like, coords3: Vec3Like, red1: number, green1: number, blue1: number, alpha1: number, red2: number, green2: number, blue2: number, alpha2: number, red3: number, green3: number, blue3: number, alpha3: number, textureDict: string, textureName: string, u1: number, v1: number, w1: number, u2: number, v2: number, w2: number, u3: number, v3: number, w3: number): void;
    /**
     * Similar to DRAW_SPRITE, but allows to specify the texture coordinates used to draw the sprite.
     * u1, v1 - texture coordinates for the top-left corner
     * u2, v2 - texture coordinates for the bottom-right corner
     *
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `DRAW_SPRITE_UV` (0x95812F9B26074726)
     */
    static drawSpriteUv(textureDict: string, textureName: string, x: number, y: number, width: number, height: number, u1: number, v1: number, u2: number, v2: number, heading: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * This native draws a textured polygon between three vectors in the game world. It's commonly utilized for rendering deadline trailing lights, with additional details available in the `deadline.ytd` file. UVW mapping details (u,v,w parameters) can be found on various internet resources. This native is specifically used for drawing textured polygons on the screen, where UV coordinates define the texture mapping and color/alpha parameters define the appearance of the polygon. This native should be called every frame for continuous rendering.
     *
     * ```
     * NativeDB Introduced: v877
     * ```
     * @param coords1 The -coordinate of the first vector.
     * @param coords2 The -coordinate of the second vector.
     * @param coords3 The -coordinate of the third vector.
     * @param red The red color component of the polygon (0 - 255).
     * @param green The green color component of the polygon (0 - 255).
     * @param blue The blue color component of the polygon (0 - 255).
     * @param alpha The alpha value of the polygon (0 - 255).
     * @param textureDict The name of the texture dictionary.
     * @param textureName The name of the texture.
     * @param u1 The u-coordinate of the first UV mapping.
     * @param v1 The v-coordinate of the first UV mapping.
     * @param w1 The w-coordinate of the first UV mapping.
     * @param u2 The u-coordinate of the second UV mapping.
     * @param v2 The v-coordinate of the second UV mapping.
     * @param w2 The w-coordinate of the second UV mapping.
     * @param u3 The u-coordinate of the third UV mapping.
     * @param v3 The v-coordinate of the third UV mapping.
     * @param w3 The w-coordinate of the third UV mapping.
     *
     * `DRAW_TEXTURED_POLY` (0x29280002282F1928)
     */
    static drawTexturedPoly(coords1: Vec3Like, coords2: Vec3Like, coords3: Vec3Like, red: number, green: number, blue: number, alpha: number, textureDict: string, textureName: string, u1: number, v1: number, w1: number, u2: number, v2: number, w2: number, u3: number, v3: number, w3: number): void;
    /**
     * ```
     * All calls to this native are preceded by calls to GRAPHICS::_0x61BB1D9B3A95D802 and GRAPHICS::_0xC6372ECD45D73BCD, respectively.
     * "act_cinema.ysc", line 1483:
     * HUD::SET_HUD_COMPONENT_POSITION(15, 0.0, -0.0375);
     * HUD::SET_TEXT_RENDER_ID(l_AE);
     * GRAPHICS::_0x61BB1D9B3A95D802(4);
     * GRAPHICS::_0xC6372ECD45D73BCD(1);
     * if (GRAPHICS::_0x0AD973CA1E077B60(${movie_arthouse})) {
     *     GRAPHICS::DRAW_TV_CHANNEL(0.5, 0.5, 0.7375, 1.0, 0.0, 255, 255, 255, 255);
     * } else {
     *     GRAPHICS::DRAW_TV_CHANNEL(0.5, 0.5, 1.0, 1.0, 0.0, 255, 255, 255, 255);
     * }
     * "am_mp_property_int.ysc", line 102545:
     * if (ENTITY::DOES_ENTITY_EXIST(a_2._f3)) {
     *     if (HUD::IS_NAMED_RENDERTARGET_LINKED(ENTITY::GET_ENTITY_MODEL(a_2._f3))) {
     *         HUD::SET_TEXT_RENDER_ID(a_2._f1);
     *         GRAPHICS::_0x61BB1D9B3A95D802(4);
     *         GRAPHICS::_0xC6372ECD45D73BCD(1);
     *         GRAPHICS::DRAW_TV_CHANNEL(0.5, 0.5, 1.0, 1.0, 0.0, 255, 255, 255, 255);
     *         if (GRAPHICS::GET_TV_CHANNEL() == -1) {
     *             sub_a8fa5(a_2, 1);
     *         } else {
     *             sub_a8fa5(a_2, 1);
     *             GRAPHICS::ATTACH_TV_AUDIO_TO_ENTITY(a_2._f3);
     *         }
     *         HUD::SET_TEXT_RENDER_ID(HUD::GET_DEFAULT_SCRIPT_RENDERTARGET_RENDER_ID());
     *     }
     * }
     * ```
     *
     * `DRAW_TV_CHANNEL` (0xFDDC2B4ED3C69DF0)
     */
    static drawTvChannel(xPos: number, yPos: number, xScale: number, yScale: number, rotation: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * Creates a motion-blur sort of effect, this native does not seem to work, however by using the [`ANIMPOSTFX_PLAY`](#\_0x2206BF9A37B7F724) native with `"DrugsMichaelAliensFight"` as the effect parameter, you should be able to get the effect.
     *
     * This native does not seem to work, however by using the [ANIMPOSTFX_PLAY](#\_0x2206BF9A37B7F724) native with "DrugsMichaelAliensFight" as the effect parameter, you should be able to get the effect.
     *
     * `ENABLE_ALIEN_BLOOD_VFX` (0x9DCE1F0F78260875)
     */
    static enableAlienBloodVfx(toggle: boolean): void;
    /**
     * If true, this native will create purple explosions upon projectile impact, add comic-like PTFX when firing a weapon, create a sound on bullet impact and have its own "blood effect".
     *
     * If the PTFX asset "scr_rcbarry2" is not requested using ([`RequestNamedPtfxAsset`](#\_0xD821490579791273)) then this native **will not work as intended**.
     *
     * Excerpt from fm_content_drug_lab_work.c:
     *
     * ```
     * STREAMING::REQUEST_NAMED_PTFX_ASSET("scr_rcbarry2");
     * if (STREAMING::HAS_NAMED_PTFX_ASSET_LOADED("scr_rcbarry2"))
     * {
     *   GRAPHICS::ENABLE_CLOWN_BLOOD_VFX(true);
     *   AUDIO::START_AUDIO_SCENE("DLC_CM2022_DRUG_TRIP_SPRINKLERS_SCENE");
     *   func_720(26);
     * }
     * ```
     * @param toggle Whether to toggle the clown VFX on or off.
     *
     * `ENABLE_CLOWN_BLOOD_VFX` (0xD821490579791273)
     */
    static enableClownBloodVfx(toggle: boolean): void;
    /**
     * Enable a custom moon cycle, allowing control of which lunar phase the moon is in.
     *
     * Valid values are from `0.0` to `1.0`, with `0.5` representing a full moon.
     *
     * | Value |   Lunar Phase   |
     * | :---: | :-------------: |
     * | `0.1` | Waxing Crescent |
     * | `0.2` |  First Quarter  |
     * | `0.3` | Waxing Gibbous  |
     * | `0.5` |    Full Moon    |
     * | `0.7` | Waning Gibbous  |
     * | `0.8` |  Third Quarter  |
     * | `0.9` | Waning Crescent |
     *
     * The moon phase can be disabled with [DISABLE_MOON_CYCLE_OVERRIDE](#\_0x2BF72AD5B41AA739)
     * @param phase A value indicating the moon cycle.
     *
     * `ENABLE_MOON_CYCLE_OVERRIDE` (0x2C328AF17210F009)
     */
    static enableMoonCycleOverride(phase: number): void;
    /**
     * `ENABLE_MOVIE_KEYFRAME_WAIT` (0x74C180030FDE4B69)
     */
    static enableMovieKeyframeWait(toggle: boolean): void;
    /**
     * `ENABLE_MOVIE_SUBTITLES` (0x873FA65C778AD970)
     */
    static enableMovieSubtitles(toggle: boolean): void;
    /**
     * `END_PETROL_TRAIL_DECALS` (0x0A123435A26C36CD)
     */
    static endPetrolTrailDecals(): void;
    /**
     * ```
     * Pops and calls the Scaleform function on the stack
     * ```
     *
     * `END_SCALEFORM_MOVIE_METHOD` (0xC6796A8FFA375E53)
     */
    static endScaleformMovieMethod(): void;
    /**
     * `END_SCALEFORM_MOVIE_METHOD_RETURN_VALUE` (0xC50AA39A577AF886)
     */
    static endScaleformMovieMethodReturnValue(): number;
    /**
     * `END_TEXT_COMMAND_SCALEFORM_STRING` (0x362E2D3FE93A9959)
     */
    static endTextCommandScaleformString(): void;
    /**
     * Same as END_TEXT_COMMAND_SCALEFORM_STRING but does not perform HTML conversion for text tokens.
     * Also useful for when you are trying to add blips and inputs in your scaleform (If the scaleform supports it).
     *
     * `END_TEXT_COMMAND_UNPARSED_SCALEFORM_STRING` (0xAE4E8157D9ECF087)
     */
    static endTextCommandUnparsedScaleformString(): void;
    /**
     * See [`GET_TIMECYCLE_MODIFIER_INDEX`](#\_0xFDF3D97C674AFB66) for use, works the same just for the secondary timecycle modifier.
     *
     * `GET_EXTRA_TIMECYCLE_MODIFIER_INDEX` (0xBB0527EC6341496D)
     */
    static get extraTimecycleModifierIndex(): number;
    /**
     * @param duration A duration in seconds.
     *
     * `FADE_DECALS_IN_RANGE` (0xD77EDADB0420E6E0)
     */
    static fadeDecalsInRange(coords: Vec3Like, radius: number, duration: number): void;
    /**
     * `FADE_UP_PED_LIGHT` (0xC9B18B4619F48F7B)
     */
    static fadeUpPedLight(p0: number): void;
    /**
     * `FORCE_RENDER_IN_GAME_UI` (0xDC459CFA0CCE245B)
     */
    static forceRenderInGameUi(toggle: boolean): void;
    /**
     * `FREE_MEMORY_FOR_HIGH_QUALITY_PHOTO` (0xD801CC02177FA3F1)
     */
    static freeMemoryForHighQualityPhoto(): void;
    /**
     * `FREE_MEMORY_FOR_LOW_QUALITY_PHOTO` (0x6A12D88881435DCA)
     */
    static freeMemoryForLowQualityPhoto(): void;
    /**
     * `FREE_MEMORY_FOR_MISSION_CREATOR_PHOTO` (0x0A46AF8A78DC5E0A)
     */
    static freeMemoryForMissionCreatorPhoto(): void;
    /**
     * Returns current screen resolution.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `GET_ACTUAL_SCREEN_RESOLUTION` (0x873C9F3104101DD3)
     */
    static getActualScreenResolution(): [x: number, y: number];
    /**
     * This native retrieves the aspect ratio of the game window. If `physicalAspect` is `true`, it returns the physical aspect ratio of the game window, which is useful for 3x1 modes. Otherwise, it returns the aspect ratio of the main game window, considering any custom overrides from the settings menu.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param physicalAspect A boolean value. Passing in `true` returns the physical aspect ratio of the game window. Passing in `false` returns the aspect ratio of the main game window.
     *
     * `GET_ASPECT_RATIO` (0xF1307EF624A80D87)
     */
    static getAspectRatio(physicalAspect: boolean): number;
    /**
     * In percentage: 0.0 - 100.0
     *
     * ```
     * NativeDB Introduced: v1734
     * ```
     *
     * `GET_BINK_MOVIE_TIME` (0x8E17DDD6B9D5BF29)
     */
    static getBinkMovieTime(binkMovie: number): number;
    /**
     * `GET_DECAL_WASH_LEVEL` (0x323F647679A09103)
     */
    static getDecalWashLevel(decal: number): number;
    /**
     * @param methodReturn Operation handle returned by [`END_SCALEFORM_MOVIE_METHOD_RETURN_VALUE`](#\_0xC50AA39A577AF886)
     *
     * `GET_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_BOOL` (0xD80A80346A45D761)
     */
    static getScaleformMovieMethodReturnValueBool(methodReturn: number): boolean;
    /**
     * Used to get a return value from a scaleform function. Returns an int in the same way GET_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_STRING returns a string.
     * @param method_return The return value of this native: `EndScaleformMovieMethodReturn`
     *
     * `GET_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_INT` (0x2DE7EFA66B906036)
     */
    static getScaleformMovieMethodReturnValueInt(method_return: number): number;
    /**
     * Used to get a return value from a scaleform function. Returns a string in the same way GET_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_INT returns an int.
     * @param method_return The return value of this native: `EndScaleformMovieMethodReturn`
     *
     * `GET_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_STRING` (0xE1E258829A885245)
     */
    static getScaleformMovieMethodReturnValueString(method_return: number): string;
    /**
     * ```
     * Convert a world coordinate into its relative screen coordinate.  (WorldToScreen)
     * Returns a boolean; whether or not the operation was successful. It will return false if the coordinates given are not visible to the rendering camera.
     * For .NET users...
     * VB:
     * Public Shared Function World3DToScreen2d(pos as vector3) As Vector2
     *         Dim x2dp, y2dp As New Native.OutputArgument
     *         Native.Function.Call(Of Boolean)(Native.Hash.GET_SCREEN_COORD_FROM_WORLD_COORD , pos.x, pos.y, pos.z, x2dp, y2dp)
     *         Return New Vector2(x2dp.GetResult(Of Single), y2dp.GetResult(Of Single))
     *
     *     End Function
     * C#:
     * Vector2 World3DToScreen2d(Vector3 pos)
     *     {
     *         var x2dp = new OutputArgument();
     *         var y2dp = new OutputArgument();
     *         Function.Call<bool>(Hash.GET_SCREEN_COORD_FROM_WORLD_COORD , pos.X, pos.Y, pos.Z, x2dp, y2dp);
     *         return new Vector2(x2dp.GetResult<float>(), y2dp.GetResult<float>());
     *     }
     * //USE VERY SMALL VALUES FOR THE SCALE OF RECTS/TEXT because it is dramatically larger on screen than in 3D, e.g '0.05' small.
     * Used to be called _WORLD3D_TO_SCREEN2D
     * I thought we lost you from the scene forever. It does seem however that calling SET_DRAW_ORIGIN then your natives, then ending it. Seems to work better for certain things such as keeping boxes around people for a predator missile e.g.
     * ```
     *
     * `GET_SCREEN_COORD_FROM_WORLD_COORD` (0x34E82F05DF2974F5)
     */
    static getScreenCoordFromWorldCoord(world: Vec3Like): [result: boolean, screenX: number, screenY: number];
    /**
     * Hardcoded to always return 1280x720. Use [`_GET_ACTIVE_SCREEN_RESOLUTION`](?\_0x873C9F3104101DD3) to retrieve the correct screen resolution.
     *
     * `GET_SCREEN_RESOLUTION` (0x888D57E407E63624)
     */
    static getScreenResolution(): [x: number, y: number];
    /**
     * Calculates the effective X/Y fractions when applying the values set by `SET_SCRIPT_GFX_ALIGN` and
     * `SET_SCRIPT_GFX_ALIGN_PARAMS`.
     * @param x The input X coordinate.
     * @param y The input Y coordinate.
     *
     * `GET_SCRIPT_GFX_POSITION` (0x6DD8F5AA635EB4B2)
     */
    static getScriptGfxPosition(x: number, y: number): [calculatedX: number, calculatedY: number];
    /**
     * `GET_STATUS_OF_LOAD_MISSION_CREATOR_PHOTO` (0x1670F8D05056F257)
     */
    static getStatusOfLoadMissionCreatorPhoto(p0: string): number;
    /**
     * Returns status of gallery photo fetch, which was requested by [`QUEUE_OPERATION_TO_CREATE_SORTED_LIST_OF_PHOTOS`](#\_0x2A893980E96B659A).
     *
     * `GET_STATUS_OF_SORTED_LIST_OPERATION` (0xF5BED327CEA362B1)
     */
    static getStatusOfSortedListOperation(scanForSaving: boolean): number;
    /**
     * ```
     * Returns the texture resolution of the passed texture dict+name.
     * Note: Most texture resolutions are doubled compared to the console version of the game.
     * ```
     *
     * `GET_TEXTURE_RESOLUTION` (0x35736EE65BD00C11)
     */
    static getTextureResolution(textureDict: string, textureName: string): Vector3;
    /**
     * `GOLF_TRAIL_GET_MAX_HEIGHT` (0xA4819F5E23E2FFAD)
     */
    static golfTrailGetMaxHeight(): number;
    /**
     * `GOLF_TRAIL_GET_VISUAL_CONTROL_POINT` (0xA4664972A9B8F8BA)
     */
    static golfTrailGetVisualControlPoint(p0: number): Vector3;
    /**
     * `GOLF_TRAIL_SET_COLOUR` (0x12995F2E53FFA601)
     */
    static golfTrailSetColour(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: number, p10: number, p11: number): void;
    /**
     * `GOLF_TRAIL_SET_ENABLED` (0xA51C4B86B71652AE)
     */
    static golfTrailSetEnabled(toggle: boolean): void;
    /**
     * `GOLF_TRAIL_SET_FACING` (0x06F761EA47C1D3ED)
     */
    static golfTrailSetFacing(p0: boolean): void;
    /**
     * ```
     * 12 matches across 4 scripts. All 4 scripts were job creators.
     * type ranged from 0 - 2.
     * p4 was always 0.2f. Likely scale.
     * assuming p5 - p8 is RGBA, the graphic is always yellow (255, 255, 0, 255).
     * Tested but noticed nothing.
     * ```
     *
     * `GOLF_TRAIL_SET_FIXED_CONTROL_POINT` (0xB1BB03742917A5D6)
     */
    static golfTrailSetFixedControlPoint(type_: number, pos: Vec3Like, p4: number, red: number, green: number, blue: number, alpha: number): void;
    /**
     * ```
     * p8 seems to always be false.
     * ```
     *
     * `GOLF_TRAIL_SET_PATH` (0x312342E1A4874F3F)
     */
    static golfTrailSetPath(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: boolean): void;
    /**
     * `GOLF_TRAIL_SET_RADIUS` (0x2485D34E50A22E84)
     */
    static golfTrailSetRadius(p0: number, p1: number, p2: number): void;
    /**
     * ```
     * Only appeared in Golf & Golf_mp. Parameters were all ptrs
     * ```
     *
     * `GOLF_TRAIL_SET_SHADER_PARAMS` (0x9CFDD90B2B844BF7)
     */
    static golfTrailSetShaderParams(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * `GOLF_TRAIL_SET_TESSELLATION` (0xDBAA5EC848BA2D46)
     */
    static golfTrailSetTessellation(p0: number, p1: number): void;
    /**
     * `GRASS_LOD_RESET_SCRIPT_AREAS` (0x302C91AB2D477F7E)
     */
    static grassLodResetScriptAreas(): void;
    /**
     * ```
     * Wraps 0xAAE9BE70EC7C69AB with FLT_MAX as p7, Jenkins: 0x73E96210?
     * ```
     *
     * `GRASS_LOD_SHRINK_SCRIPT_AREAS` (0x6D955F6A9E0295B1)
     */
    static grassLodShrinkScriptAreas(coords: Vec3Like, radius: number, p4: number, p5: number, p6: number): void;
    /**
     * ```
     * Only values used in the scripts are:
     * "heist_mp"
     * "heistmap_mp"
     * "instructional_buttons"
     * "heist_pre"
     * ```
     *
     * `HAS_SCALEFORM_MOVIE_FILENAME_LOADED` (0x0C1C5D756FB5F337)
     */
    static hasScaleformMovieFilenameLoaded(scaleformName: string): boolean;
    /**
     * `HAS_SCALEFORM_SCRIPT_HUD_MOVIE_LOADED` (0xDF6E5987D2B4D140)
     */
    static hasScaleformScriptHudMovieLoaded(hudComponent: number): boolean;
    /**
     * `HAS_STREAMED_TEXTURE_DICT_LOADED` (0x0145F696AAAAD2E4)
     */
    static hasStreamedTextureDictLoaded(textureDict: string): boolean;
    /**
     * `IS_DECAL_ALIVE` (0xC694D74949CAFD0C)
     */
    static isDecalAlive(decal: number): boolean;
    /**
     * This native indicates whether the game is running in high-definition (HD) resolution. It returns `false` if the resolution is less than `1280x720` and `true` if it's equal to or greater than `1280x720`.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `GET_IS_HIDEF` (0x84ED31191CC5D2C9)
     */
    static get isHidef(): boolean;
    /**
     * `GET_IS_PETROL_DECAL_IN_RANGE` (0x2F09F7976C512404)
     */
    static isPetrolDecalInRange(coord: Vec3Like, radius: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1604
     * ```
     *
     * `IS_PLAYLIST_UNK` (0x1F710BFF7DAE6261)
     */
    static isPlaylistUnk(tvChannel: number, p1: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     * @param scaleformIndex Scaleform index returned by [`REQUEST_SCALEFORM_MOVIE`](#\_0x11FE353CF9733E6F) (or similar natives).
     *
     * `IS_SCALEFORM_MOVIE_DELETING` (0x86255B1FC929E33E)
     */
    static isScaleformMovieDeleting(scaleformIndex: number): boolean;
    /**
     * methodReturn: The return value of this native: END_SCALEFORM_MOVIE_METHOD_RETURN_VALUE
     * Returns true if the return value of a scaleform function is ready to be collected (using GET_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_STRING or GET_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_INT).
     * @param method_return The return value of this native: `EndScaleformMovieMethodReturn`
     *
     * `IS_SCALEFORM_MOVIE_METHOD_RETURN_VALUE_READY` (0x768FF8961BA904D6)
     */
    static isScaleformMovieMethodReturnValueReady(method_return: number): boolean;
    /**
     * ```
     * Returns whether screen transition to blur/from blur is running.
     * ```
     *
     * `IS_SCREENBLUR_FADE_RUNNING` (0x7B226C785A52A0A9)
     */
    static get isScreenblurFadeRunning(): boolean;
    /**
     * `IS_TRACKED_POINT_VISIBLE` (0xC45CCDAAC9221CA8)
     */
    static isTrackedPointVisible(point: number): boolean;
    /**
     * ```
     * IS_*
     * ```
     *
     * `IS_TV_PLAYLIST_ITEM_PLAYING` (0x0AD973CA1E077B60)
     */
    static isTvPlaylistItemPlaying(videoCliphash: number | string): boolean;
    /**
     * This native retrieves whether the game is running in widescreen mode or not.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `GET_IS_WIDESCREEN` (0x30CF4BDA4FCB1905)
     */
    static get isWidescreen(): boolean;
    /**
     * `LOAD_MISSION_CREATOR_PHOTO` (0x4862437A486F91B0)
     */
    static loadMissionCreatorPhoto(p0: string, p3: boolean): [result: boolean, p1: number, p2: number];
    /**
     * `LOAD_MOVIE_MESH_SET` (0xB66064452270E8F1)
     */
    static loadMovieMeshSet(movieMeshSetName: string): number;
    /**
     * ```
     * This function is hard-coded to always return 96.
     * ```
     *
     * `GET_MAXIMUM_NUMBER_OF_CLOUD_PHOTOS` (0xDC54A7AF8B3A14EF)
     */
    static get maximumNumberOfCloudPhotos(): number;
    /**
     * ```
     * This function is hard-coded to always return 0.
     * ```
     *
     * `GET_MAXIMUM_NUMBER_OF_PHOTOS` (0x34D23450F028B0BF)
     */
    static get maximumNumberOfPhotos(): number;
    /**
     * `MOVE_VEHICLE_DECALS` (0x84C8D7C2D30D3280)
     */
    static moveVehicleDecals(p0: number, p1: number): void;
    /**
     * `OVERRIDE_INTERIOR_SMOKE_END` (0xEFB55E7C25D3B3BE)
     */
    static overrideInteriorSmokeEnd(): void;
    /**
     * `OVERRIDE_INTERIOR_SMOKE_LEVEL` (0x1600FD8CF72EBC12)
     */
    static overrideInteriorSmokeLevel(level: number): void;
    /**
     * `OVERRIDE_INTERIOR_SMOKE_NAME` (0x2A2A52824DB96700)
     */
    static overrideInteriorSmokeName(name: string): void;
    /**
     * ```
     * REQUEST_STREAMED_TEXTURE_DICT("MPOnMissMarkers", false);
     * *uParam0.f_809 = add_decal(9120, vParam1, vVar4, vVar7, 2f, 2f, to_float(iVar0) / 255f, to_float(iVar1) / 255f, to_float(iVar2) / 255f, 1f, -1f, 1, 0, 0);
     * PATCH_DECAL_DIFFUSE_MAP(9120, "MPOnMissMarkers", "Capture_The_Flag_Base_Icon");
     * ```
     *
     * `PATCH_DECAL_DIFFUSE_MAP` (0x8A35C742130C6080)
     */
    static patchDecalDiffuseMap(decalType: number, textureDict: string, textureName: string): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `PLAY_BINK_MOVIE` (0x70D2CC8A542A973C)
     */
    static playBinkMovie(binkMovie: number): void;
    /**
     * `POP_TIMECYCLE_MODIFIER` (0x3C8938D7D872211E)
     */
    static popTimecycleModifier(): void;
    /**
     * ```
     * Only one match in the scripts:
     * GRAPHICS::PRESET_INTERIOR_AMBIENT_CACHE("int_carrier_hanger");
     * ```
     *
     * `PRESET_INTERIOR_AMBIENT_CACHE` (0xD7021272EB0A451E)
     */
    static presetInteriorAmbientCache(timecycleModifierName: string): void;
    /**
     * `PUSH_TIMECYCLE_MODIFIER` (0x58F735290861E6B4)
     */
    static pushTimecycleModifier(): void;
    /**
     * `QUERY_MOVIE_MESH_SET_STATE` (0x9B6E70C5CEEF4EEB)
     */
    static queryMovieMeshSetState(p0: number): number;
    /**
     * Queues a scan of all gallery photos.
     * Also see [`GET_STATUS_OF_SORTED_LIST_OPERATION`](#\_0xF5BED327CEA362B1)
     *
     * `QUEUE_OPERATION_TO_CREATE_SORTED_LIST_OF_PHOTOS` (0x2A893980E96B659A)
     */
    static queueOperationToCreateSortedListOfPhotos(scanForSaving: boolean): boolean;
    /**
     * Used with 'NG_filmnoir_BW{01,02}' timecycles and the "NOIR_FILTER_SOUNDS" audioref.
     *
     * `REGISTER_NOIR_SCREEN_EFFECT_THIS_FRAME` (0xA44FF770DFBC5DAE)
     */
    static registerNoirScreenEffectThisFrame(): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `RELEASE_BINK_MOVIE` (0x04D950EEFA4EED8C)
     */
    static releaseBinkMovie(binkMovie: number): void;
    /**
     * `RELEASE_MOVIE_MESH_SET` (0xEB119AA014E89183)
     */
    static releaseMovieMeshSet(movieMeshSet: number): void;
    /**
     * `REMOVE_DECAL` (0xED3F346429CCD659)
     */
    static removeDecal(decal: number): void;
    /**
     * ```
     * Removes all decals in range from a position, it includes the bullet holes, blood pools, petrol...
     * ```
     *
     * `REMOVE_DECALS_IN_RANGE` (0x5D6B2D4830A67C62)
     */
    static removeDecalsInRange(coords: Vec3Like, range: number): void;
    /**
     * `REMOVE_PARTICLE_FX_IN_RANGE` (0xDD19FA1C6D657305)
     */
    static removeParticleFxInRange(coords: Vec3Like, radius: number): void;
    /**
     * `REMOVE_SCALEFORM_SCRIPT_HUD_MOVIE` (0xF44A5456AC3F4F97)
     */
    static removeScaleformScriptHudMovie(hudComponent: number): void;
    /**
     * `REMOVE_TCMODIFIER_OVERRIDE` (0x15E33297C3E8DC60)
     */
    static removeTcmodifierOverride(p0: string): void;
    /**
     * `GET_REQUESTINGNIGHTVISION` (0x35FB78DC42B7BD21)
     */
    static get requestingnightvision(): boolean;
    /**
     * `REQUEST_SCALEFORM_SCRIPT_HUD_MOVIE` (0x9304881D6F6537EA)
     */
    static requestScaleformScriptHudMovie(hudComponent: number): void;
    /**
     * ```
     * This function can requests texture dictonaries from following RPFs:
     * scaleform_generic.rpf
     * scaleform_minigames.rpf
     * scaleform_minimap.rpf
     * scaleform_web.rpf
     * last param isnt a toggle
     * ```
     *
     * `REQUEST_STREAMED_TEXTURE_DICT` (0xDFA2EF8E04127DD5)
     */
    static requestStreamedTextureDict(textureDict: string, p1: boolean): void;
    /**
     * ```
     * Resets the effect of SET_PARTICLE_FX_OVERRIDE
     * ```
     *
     * `RESET_PARTICLE_FX_OVERRIDE` (0x89C8553DD3274AAE)
     */
    static resetParticleFxOverride(name: string): void;
    /**
     * `RESET_PAUSED_RENDERPHASES` (0xE1C8709406F2C41C)
     */
    static resetPausedRenderphases(): void;
    /**
     * This function resets the alignment set using `SET_SCRIPT_GFX_ALIGN` and `SET_SCRIPT_GFX_ALIGN_PARAMS` to the default
     * values ('I', 'I'; 0, 0, 0, 0). This should be used after having used the aforementioned functions in order to not affect
     * any other scripts attempting to draw.
     *
     * `RESET_SCRIPT_GFX_ALIGN` (0xE3A3DB414A373DAB)
     */
    static resetScriptGfxAlign(): void;
    /**
     * `RETURN_TWO` (0x40AFB081F8ADD4EE)
     */
    static returnTwo(p0: number): number;
    /**
     * ```
     * Gets the scale of safe zone. if the safe zone size scale is max, it will return 1.0.
     * ```
     *
     * `GET_SAFE_ZONE_SIZE` (0xBAF107B6BB2C97F0)
     */
    static get safeZoneSize(): number;
    /**
     * `SAVE_HIGH_QUALITY_PHOTO` (0x3DEC726C25A11BAC)
     */
    static saveHighQualityPhoto(unused: number): boolean;
    /**
     * ```
     * Pushes a boolean for the Scaleform function onto the stack.
     * ```
     *
     * `SCALEFORM_MOVIE_METHOD_ADD_PARAM_BOOL` (0xC58424BA936EB458)
     */
    static scaleformMovieMethodAddParamBool(value: boolean): void;
    /**
     * ```
     * Pushes a float for the Scaleform function onto the stack.
     * ```
     *
     * `SCALEFORM_MOVIE_METHOD_ADD_PARAM_FLOAT` (0xD69736AAE04DB51A)
     */
    static scaleformMovieMethodAddParamFloat(value: number): void;
    /**
     * ```
     * Pushes an integer for the Scaleform function onto the stack.
     * ```
     *
     * `SCALEFORM_MOVIE_METHOD_ADD_PARAM_INT` (0xC3D0841A0CC546A6)
     */
    static scaleformMovieMethodAddParamInt(value: number): void;
    /**
     * Values:
     * 0 - Dialogue Brief
     * 1 - Help Text Brief
     * 2 - Mission Objective Brief
     *
     * `SCALEFORM_MOVIE_METHOD_ADD_PARAM_LATEST_BRIEF_STRING` (0xEC52C631A1831C03)
     */
    static scaleformMovieMethodAddParamLatestBriefString(value: number): void;
    /**
     * Adds a literal string to a scaleform movie method.
     * There doesn't seem to be any difference between this and other `SCALEFORM_MOVIE_METHOD_ADD_PARAM_*_STRING` natives in game code.
     *
     * `SCALEFORM_MOVIE_METHOD_ADD_PARAM_LITERAL_STRING` (0x77FE3402004CD1B0)
     */
    static scaleformMovieMethodAddParamLiteralString(string_: string): void;
    /**
     * ```
     * This method is the equivalent to PUSH_SCALEFORM_MOVIE_FUNCTION_PARAMETER_STRING when using it to add a new button (like "INSTRUCTIONAL_BUTTONS").
     * When switching with a controller, the icons update and become the controller's icons.
     * ```
     *
     * `SCALEFORM_MOVIE_METHOD_ADD_PARAM_PLAYER_NAME_STRING` (0xE83A3E3557A56640)
     */
    static scaleformMovieMethodAddParamPlayerNameString(string_: string): void;
    /**
     * `SCALEFORM_MOVIE_METHOD_ADD_PARAM_TEXTURE_NAME_STRING` (0xBA7148484BD90365)
     */
    static scaleformMovieMethodAddParamTextureNameString(string_: string): void;
    /**
     * `GET_SCREENBLUR_FADE_CURRENT_TIME` (0x5CCABFFCA31DDE33)
     */
    static get screenblurFadeCurrentTime(): number;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `SEETHROUGH_GET_MAX_THICKNESS` (0x43DBAE39626CE83F)
     */
    static seethroughGetMaxThickness(): number;
    /**
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `SEETHROUGH_RESET` (0x70A64C0234EF522C)
     */
    static seethroughReset(): void;
    /**
     * `SEETHROUGH_SET_COLOR_NEAR` (0x1086127B3A63505E)
     */
    static seethroughSetColorNear(red: number, green: number, blue: number): void;
    /**
     * `SEETHROUGH_SET_FADE_END_DISTANCE` (0x9D75795B9DC6EBBF)
     */
    static seethroughSetFadeEndDistance(distance: number): void;
    /**
     * `SEETHROUGH_SET_FADE_START_DISTANCE` (0xA78DE25577300BA1)
     */
    static seethroughSetFadeStartDistance(distance: number): void;
    /**
     * @param heatScale min: 0.0 max: 0.75
     *
     * `SEETHROUGH_SET_HEATSCALE` (0xD7D0B00177485411)
     */
    static seethroughSetHeatscale(index: number, heatScale: number): void;
    /**
     * `SEETHROUGH_SET_HI_LIGHT_INTENSITY` (0x19E50EB6E33E1D28)
     */
    static seethroughSetHiLightIntensity(intensity: number): void;
    /**
     * `SEETHROUGH_SET_HI_LIGHT_NOISE` (0x1636D7FC127B10D2)
     */
    static seethroughSetHiLightNoise(noise: number): void;
    /**
     * @param thickness min: 1.0 max: 10000.0
     *
     * `SEETHROUGH_SET_MAX_THICKNESS` (0x0C8FAC83902A62DF)
     */
    static seethroughSetMaxThickness(thickness: number): void;
    /**
     * `SEETHROUGH_SET_NOISE_AMOUNT_MAX` (0xFEBFBFDFB66039DE)
     */
    static seethroughSetNoiseAmountMax(amount: number): void;
    /**
     * `SEETHROUGH_SET_NOISE_AMOUNT_MIN` (0xFF5992E1C9E65D05)
     */
    static seethroughSetNoiseAmountMin(amount: number): void;
    /**
     * Does not affect weapons, particles, fire/explosions, flashlights or the sun.
     *
     * When set to true, all emissive textures (including ped components that have light effects), street lights, building lights, vehicle lights, etc will all be turned off.
     *
     * Used in Humane Labs Heist for EMP.
     * @param state True turns off all artificial light sources in the map: buildings, street lights, car lights, etc. False turns them back on.
     *
     * `SET_ARTIFICIAL_LIGHTS_STATE` (0x1268615ACE24D504)
     */
    static setArtificialLightsState(state: boolean): void;
    /**
     * If "blackout" is enabled, this native allows you to ignore "blackout" for vehicles.
     *
     * ```
     * NativeDB Introduced: v2060
     * ```
     *
     * `SET_ARTIFICIAL_LIGHTS_STATE_AFFECTS_VEHICLES` (0xE2B187C0939B3D32)
     */
    static setArtificialLightsStateAffectsVehicles(toggle: boolean): void;
    /**
     * `SET_BACKFACECULLING` (0x23BA6B0C2AD7B0D3)
     */
    static setBackfaceculling(toggle: boolean): void;
    /**
     * Creates an integer (usually 1) for a BINK movie to be called with other natives.
     * [List of all BINK movies (alphabetically ordered) as of b2802](https://gist.github.com/ItsJunction/8046f28c29ea8ff2821e9e4f933f595f)
     * @param name The BINK movie to play (with or without file extension).
     *
     * `SET_BINK_MOVIE` (0x338D9F609FD632DB)
     */
    static setBinkMovie(name: string): number;
    /**
     * Seeks a BINK movie to a specified position.
     * @param binkMovie The movie that is being played.
     * @param progress As a percentage (0.0 - 100.0).
     *
     * `SET_BINK_MOVIE_TIME` (0x0CB6B3446855B57A)
     */
    static setBinkMovieTime(binkMovie: number, progress: number): void;
    /**
     * ```
     * NativeDB Introduced: v1868
     * ```
     *
     * `SET_BINK_MOVIE_UNK_2` (0xF816F2933752322D)
     */
    static setBinkMovieUnk2(binkMovie: number, p1: boolean): void;
    /**
     * ```
     * binkMovie: Is return value from _SET_BINK_MOVIE. Has something to do with bink volume? (audRequestedSettings::SetVolumeCurveScale)
     * ```
     *
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `SET_BINK_MOVIE_VOLUME` (0xAFF33B1178172223)
     */
    static setBinkMovieVolume(binkMovie: number, value: number): void;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `SET_BINK_SHOULD_SKIP` (0x6805D58CAA427B72)
     */
    static setBinkShouldSkip(binkMovie: number, shouldSkip: boolean): void;
    /**
     * `SET_CURRENT_PLAYER_TCMODIFIER` (0xBBF327DED94E4DEB)
     */
    static setCurrentPlayerTcmodifier(modifierName: string): void;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `SET_DEBUG_LINES_AND_SPHERES_DRAWING_ACTIVE` (0x175B6BFC15CDD0C5)
     */
    static setDebugLinesAndSpheresDrawingActive(enabled: boolean): void;
    /**
     * `SET_DISABLE_DECAL_RENDERING_THIS_FRAME` (0x4B5CFC83122DF602)
     */
    static setDisableDecalRenderingThisFrame(): void;
    /**
     * Prevents gas / petrol decals (aka gas / petrol trails and puddles) to be ignited on fire during the frame in which the native is called.
     *
     * **Note**: This native needs to be called every frame to prevent ignition.
     *
     * `SET_DISABLE_PETROL_DECALS_IGNITING_THIS_FRAME` (0xD9454B5752C857DC)
     */
    static setDisablePetrolDecalsIgnitingThisFrame(): void;
    /**
     * Sets the on-screen drawing origin for draw-functions in world coordinates.
     *
     * The effect can be reset by calling [`CLEAR_DRAW_ORIGIN`](#\_0xFF0B610F6BE0D7AF) and is limited to 32 different origins each frame.
     *
     * `SET_DRAW_ORIGIN` (0xAA0008F3BBB8F416)
     */
    static setDrawOrigin(coords: Vec3Like, p3: number): void;
    /**
     * `SET_EXTRA_TIMECYCLE_MODIFIER` (0x5096FD9CCB49056D)
     */
    static setExtraTimecycleModifier(modifierName: string): void;
    /**
     * ```
     * Purpose of p0 and p1 unknown.
     * ```
     *
     * `SET_FLASH` (0x0AB84296FED9CFC6)
     */
    static setFlash(p0: number, p1: number, fadeIn: number, duration: number, fadeOut: number): void;
    /**
     * ```
     * Forces footstep tracks on all surfaces.
     * USE_/USING_*
     * ```
     *
     * `SET_FORCE_PED_FOOTSTEPS_TRACKS` (0xAEEDAD1420C65CC0)
     */
    static setForcePedFootstepsTracks(toggle: boolean): void;
    /**
     * ```
     * Forces vehicle trails on all surfaces.
     * USE_/USING_*
     * ```
     *
     * `SET_FORCE_VEHICLE_TRAILS` (0x4CC7F0FEA5283FE0)
     */
    static setForceVehicleTrails(toggle: boolean): void;
    /**
     * `SET_HIDOF_OVERRIDE` (0xBA3D65906822BED5)
     */
    static setHidofOverride(p0: boolean, p1: boolean, nearplaneOut: number, nearplaneIn: number, farplaneOut: number, farplaneIn: number): void;
    /**
     * `SET_NEXT_PLAYER_TCMODIFIER` (0xBF59707B3E5ED531)
     */
    static setNextPlayerTcmodifier(modifierName: string): void;
    /**
     * ```
     * Enables Night Vision.
     * Example:
     * C#: Function.Call(Hash.SET_NIGHTVISION, true);
     * C++: GRAPHICS::SET_NIGHTVISION(true);
     * BOOL toggle:
     * true = turns night vision on for your player.
     * false = turns night vision off for your player.
     * ```
     *
     * `SET_NIGHTVISION` (0x18F621F7A5B1F85D)
     */
    static setNightvision(toggle: boolean): void;
    /**
     * `SET_NOISEOVERIDE` (0xE787BF1C5CF823C9)
     */
    static setNoiseoveride(toggle: boolean): void;
    /**
     * `SET_NOISINESSOVERIDE` (0xCB6A7C3BB17A0C67)
     */
    static setNoisinessoveride(value: number): void;
    /**
     * `SET_PARTICLE_FX_BULLET_IMPACT_SCALE` (0x27E32866E9A5C416)
     */
    static setParticleFxBulletImpactScale(scale: number): void;
    /**
     * `SET_PARTICLE_FX_CAM_INSIDE_VEHICLE` (0xEEC4047028426510)
     */
    static setParticleFxCamInsideVehicle(p0: boolean): void;
    /**
     * ```
     * Usage example for C#:
     * Function.Call(Hash.SET_PARTICLE_FX_NON_LOOPED_ALPHA, new InputArgument[] { 0.1f });
     * 		Note: the argument alpha ranges from 0.0f-1.0f !
     * ```
     *
     * `SET_PARTICLE_FX_NON_LOOPED_ALPHA` (0x77168D722C58B2FC)
     */
    static setParticleFxNonLoopedAlpha(alpha: number): void;
    /**
     * Only works on some fx's, while on others it might SEEM to work "properly", but the colors can be "strange" or even completly different from what you've expected. Reason for this is that those fx's might already have colors "baked into them" which then start to act as a "mixing palette", resulting in a different color than expected. A hypothetical example of this would be if the fx itself is already full (bright) red (RGB: 1.0, 0.0, 0.0) and you then set the color to (bright) green (RGB: 0.0, 1.0, 0.0), that it MIGHT result in Yellow (RGB: 1.0, 1.0, 0.0).
     *
     * This doc previously stated that the set color is **NOT** networked, however it does actually turns out to be networked. Tested with all fireworks effects and several other FX effects resulted in colored fx effects on all clients when used in combination with [START_NETWORKED_PARTICLE_FX_NON_LOOPED_AT_COORD](#\_0xF56B8137DF10135D).
     * This might however not be the case for all types of particle fx's, so it's recommended to test this thoroughly with multiple clients before releasing your script for example.
     * @param r_ Red (0.0 - 1.0)
     * @param g Green (0.0 - 1.0)
     * @param b Blue (0.0 - 1.0)
     *
     * `SET_PARTICLE_FX_NON_LOOPED_COLOUR` (0x26143A59EF48B262)
     */
    static setParticleFxNonLoopedColour(r_: number, g: number, b: number): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `SET_PARTICLE_FX_NON_LOOPED_EMITTER_SCALE` (0x1E2E01C00837D26E)
     */
    static setParticleFxNonLoopedEmitterScale(p0: number, p1: number, scale: number): void;
    /**
     * `SET_PARTICLE_FX_OVERRIDE` (0xEA1E2D93F6F75ED9)
     */
    static setParticleFxOverride(oldAsset: string, newAsset: string): void;
    /**
     * `SET_PARTICLE_FX_SHOOTOUT_BOAT` (0x96EF97DAEB89BEF5)
     */
    static setParticleFxShootoutBoat(p0: number): void;
    /**
     * `SET_PLAYER_TCMODIFIER_TRANSITION` (0xBDEB86F4D5809204)
     */
    static setPlayerTcmodifierTransition(value: number): void;
    /**
     * ```
     * NativeDB Introduced: v573
     * ```
     *
     * Configures a Scaleform movie to render to a large render target (1280x720), which is useful for ensuring higher quality and clarity in certain display scenarios. Such as displaying the name of an organization (CEO Office) in a visually impactful way for example.
     * @param scaleformMovieId The handle of the Scaleform to be used.
     * @param useLargeRT A boolean switch to enable/disable the use of the large rendertarget.
     *
     * `SET_SCALEFORM_MOVIE_TO_USE_LARGE_RT` (0x32F34FF7F617643B)
     */
    static setScaleformMovieToUseLargeRt(scaleformMovieId: number, useLargeRT: boolean): void;
    /**
     * This function anchors script draws to a side of the safe zone. This needs to be called to make the interface
     * independent of the player's safe zone configuration.
     *
     * These values are equivalent to `alignX` and `alignY` in `common:/data/ui/frontend.xml`, which can be used as a baseline
     * for default alignment.
     *
     * Valid values for `horizontalAlign`, from original documentation:
     *
     * *   **C (67)** - Center: DRAW_TEXT starts in the middle of the screen, while DRAW_RECT starts on the right; both move with
     *     the right side of the screen.
     * *   **L (76)** - Left: Anchors to the left side, DRAW_RECT starts on the left side of the screen, same as DRAW_TEXT when
     *     centered.
     * *   **R (82)** - Right: DRAW_TEXT starts on the left side (normal 0,0), while DRAW_RECT starts some short distance away
     *     from the right side of the screen, both move with the right side of the screen.
     *
     * Valid values for `verticalAlign`, from original documentation:
     *
     * *   **B (66)** - Bottom: DRAW_RECT starts about as far as the middle of the map from the bottom, while DRAW_TEXT is about
     *     rather centered.
     * *   **C (67)** - Center: It starts at a certain distance from the bottom, but the distance is fixed, the distance is
     *     different from 66.
     * *   **T (84)** - Top: Anchors to the top, DRAW_RECT starts on the top of the screen, DRAW_TEXT just below it.
     *
     * Using any other value (including 0) will result in the safe zone not being taken into account for this draw. The
     * canonical value for this is 'I' (73).
     *
     * For example, you can use `SET_SCRIPT_GFX_ALIGN(0, 84)` to only scale on the Y axis (to the top), but not change the X
     * axis.
     *
     * To reset the value, use `RESET_SCRIPT_GFX_ALIGN`.
     * @param horizontalAlign The horizontal alignment. This can be 67 ('C'), 76 ('L'), or 82 ('R').
     * @param verticalAlign The vertical alignment. This can be 67 ('C'), 66 ('B'), or 84 ('T').
     *
     * `SET_SCRIPT_GFX_ALIGN` (0xB8A850F20A067EB6)
     */
    static setScriptGfxAlign(horizontalAlign: number, verticalAlign: number): void;
    /**
     * Sets the draw offset/calculated size for `SET_SCRIPT_GFX_ALIGN`. If using any alignment other than left/top, the game
     * expects the width/height to be configured using this native in order to get a proper starting position for the draw
     * command.
     * @param x The X offset for the item to be drawn.
     * @param y The Y offset for the item to be drawn.
     * @param w The width of the item to be drawn.
     * @param h The height of the item to be drawn.
     *
     * `SET_SCRIPT_GFX_ALIGN_PARAMS` (0xF5A2C681787E579D)
     */
    static setScriptGfxAlignParams(x: number, y: number, w: number, h: number): void;
    /**
     * Sets a flag defining whether or not script draw commands should continue being drawn behind the pause menu. This is usually used for TV channels and other draw commands that are used with a world render target.
     * @param flag A boolean value.
     *
     * `SET_SCRIPT_GFX_DRAW_BEHIND_PAUSEMENU` (0xC6372ECD45D73BCD)
     */
    static setScriptGfxDrawBehindPausemenu(flag: boolean): void;
    /**
     * Sets the draw order for script draw commands.
     * Examples from decompiled scripts:
     * GRAPHICS::SET_SCRIPT_GFX_DRAW_ORDER(7);
     * GRAPHICS::DRAW_RECT(0.5, 0.5, 3.0, 3.0, v\_4, v\_5, v\_6, a\_0.\_f172, 0);
     * GRAPHICS::SET_SCRIPT_GFX_DRAW_ORDER(1);
     * GRAPHICS::DRAW_RECT(0.5, 0.5, 1.5, 1.5, 0, 0, 0, 255, 0);
     *
     * ```cpp
     * enum eGfxDrawOrder
     * {
     *     GFX_ORDER_BEFORE_HUD_PRIORITY_LOW = 0,
     *     GFX_ORDER_BEFORE_HUD = 1,
     *     GFX_ORDER_BEFORE_HUD_PRIORITY_HIGH = 2,
     *     GFX_ORDER_AFTER_HUD_PRIORITY_LOW = 3,
     *     GFX_ORDER_AFTER_HUD = 4,
     *     GFX_ORDER_AFTER_HUD_PRIORITY_HIGH = 5,
     *     GFX_ORDER_AFTER_FADE_PRIORITY_LOW = 6,
     *     GFX_ORDER_AFTER_FADE = 7,
     *     GFX_ORDER_AFTER_FADE_PRIORITY_HIGH = 8,
     * }
     * ```
     * @param order The intended draw order/layer.
     *
     * `SET_SCRIPT_GFX_DRAW_ORDER` (0x61BB1D9B3A95D802)
     */
    static setScriptGfxDrawOrder(order: GfxDrawOrder | (number & {})): void;
    /**
     * ```
     * Toggles Heatvision on/off.
     * ```
     *
     * `SET_SEETHROUGH` (0x7E08924259E08CE0)
     */
    static setSeethrough(toggle: boolean): void;
    /**
     * `SET_STREAMED_TEXTURE_DICT_AS_NO_LONGER_NEEDED` (0xBE2CACCF5A8AA805)
     */
    static setStreamedTextureDictAsNoLongerNeeded(textureDict: string): void;
    /**
     * ```
     * Loads the specified timecycle modifier. Modifiers are defined separately in another file (e.g. "timecycle_mods_1.xml")
     * Parameters:
     * modifierName - The modifier to load (e.g. "V_FIB_IT3", "scanline_cam", etc.)
     * ```
     *
     * `SET_TIMECYCLE_MODIFIER` (0x2C933ABF17A1DF41)
     */
    static setTimecycleModifier(modifierName: string): void;
    /**
     * `SET_TIMECYCLE_MODIFIER_STRENGTH` (0x82E7FFCD5B2326B3)
     */
    static setTimecycleModifierStrength(strength: number): void;
    /**
     * `SET_TRACKED_POINT_INFO` (0x164ECBB3CF750CB0)
     */
    static setTrackedPointInfo(point: number, coords: Vec3Like, radius: number): void;
    /**
     * This native doesn't work like [`SetWeatherTypeTransition`](#\_0x578C752848ECFA0C).
     * @param modifierName The name of a timecycle
     * @param transition The speed to transition to `modifierName`. Appears to be half-seconds (?)
     *
     * `SET_TRANSITION_TIMECYCLE_MODIFIER` (0x3BCF567485E1971C)
     */
    static setTransitionTimecycleModifier(modifierName: string, transition: number): void;
    /**
     * ```
     * Probably changes tvs from being a 3d audio to being "global" audio
     * ```
     *
     * `SET_TV_AUDIO_FRONTEND` (0x113D2C5DC57E1774)
     */
    static setTvAudioFrontend(toggle: boolean): void;
    /**
     * Loads specified video sequence into the TV Channel
     * TV_Channel ranges from 0-2
     * VideoSequence can be any of the following:
     * "PL_STD_CNT" CNT Standard Channel
     * "PL_STD_WZL" Weazel Standard Channel
     * "PL_LO_CNT"
     * "PL_LO_WZL"
     * "PL_SP_WORKOUT"
     * "PL_SP_INV" - Jay Norris Assassination Mission Fail
     * "PL_SP_INV_EXP" - Jay Norris Assassination Mission Success
     * "PL_LO_RS" - Righteous Slaughter Ad
     * "PL_LO_RS_CUTSCENE" - Righteous Slaughter Cut-scene
     * "PL_SP_PLSH1\_INTRO"
     * "PL_LES1\_FAME_OR_SHAME"
     * "PL_STD_WZL_FOS_EP2"
     * "PL_MP_WEAZEL" - Weazel Logo on loop
     * "PL_MP_CCTV" - Generic CCTV loop
     * Restart:
     * 0=video sequence continues as normal
     * 1=sequence restarts from beginning every time that channel is selected
     * The above playlists work as intended, and are commonly used, but there are many more playlists, as seen in `tvplaylists.xml`. A pastebin below outlines all playlists, they will be surronded by the name tag I.E. (<Name>PL_STD_CNT</Name> = PL_STD_CNT).
     * https://pastebin.com/zUzGB6h7
     *
     * `SET_TV_CHANNEL_PLAYLIST` (0xF7B38B8305F1FE8B)
     */
    static setTvChannelPlaylist(tvChannel: number, playlistName: string, restart: boolean): void;
    /**
     * `SET_TV_CHANNEL_PLAYLIST_AT_HOUR` (0x2201C576FACAEBE8)
     */
    static setTvChannelPlaylistAtHour(tvChannel: number, playlistName: string, hour: number): void;
    /**
     * NOTE: the [USE_PARTICLE_FX_ASSET](#\_0x6C38AF3693A69A91) needs to be called before EVERY StartNetworkedParticleFxNonLoopedAtCoord(....) call!
     *
     * List with lots of particle effects: https://vespura.com/fivem/particle-list/
     *
     * Note: Not all particles on this list are for non looped and vice versa, neither are all of them suited/meant to have SetParticleFxNonLoopedColour(....) called on them.
     *
     * ```
     * NativeDB Added Parameter 12: BOOL p11
     * ```
     *
     * `START_NETWORKED_PARTICLE_FX_NON_LOOPED_AT_COORD` (0xF56B8137DF10135D)
     */
    static startNetworkedParticleFxNonLoopedAtCoord(effectName: string, pos: Vec3Like, rot: Vec3Like, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean): boolean;
    /**
     * `START_NETWORKED_PARTICLE_FX_NON_LOOPED_ON_ENTITY` (0xC95EB1DB6E92113D)
     */
    static startNetworkedParticleFxNonLoopedOnEntity(effectName: string, entity: Entity | number, offset: Vec3Like, rot: Vec3Like, scale: number, axisX: boolean, axisY: boolean, axisZ: boolean): boolean;
    /**
     * ```
     * NativeDB Introduced: v2189
     * ```
     *
     * `START_NETWORKED_PARTICLE_FX_NON_LOOPED_ON_ENTITY_BONE` (0x02B1F2A72E0F5325)
     */
    static startNetworkedParticleFxNonLoopedOnEntityBone(effectName: string, entity: Entity | number, offset: Vec3Like, rot: Vec3Like, boneIndex: number, scale: number, axisX: boolean, axisY: boolean, axisZ: boolean): boolean;
    /**
     * `START_NETWORKED_PARTICLE_FX_NON_LOOPED_ON_PED_BONE` (0xA41B6A43642AC2CF)
     */
    static startNetworkedParticleFxNonLoopedOnPedBone(effectName: string, ped: Ped | number, offset: Vec3Like, rot: Vec3Like, boneIndex: number, scale: number, axisX: boolean, axisY: boolean, axisZ: boolean): boolean;
    /**
     * ```
     * GRAPHICS::START_PARTICLE_FX_NON_LOOPED_AT_COORD("scr_paleto_roof_impact", -140.8576f, 6420.789f, 41.1391f, 0f, 0f, 267.3957f, 0x3F800000, 0, 0, 0);
     * Axis - Invert Axis Flags
     * list: pastebin.com/N9unUFWY
     * -------------------------------------------------------------------
     * C#
     * Function.Call<int>(Hash.START_PARTICLE_FX_NON_LOOPED_AT_COORD, = you are calling this function.
     * char *effectname = This is an in-game effect name, for e.g. "scr_fbi4_trucks_crash" is used to give the effects when truck crashes etc
     * float x, y, z pos = this one is Simple, you just have to declare, where do you want this effect to take place at, so declare the ordinates
     * float xrot, yrot, zrot = Again simple? just mention the value in case if you want the effect to rotate.
     * float scale = is declare the scale of the effect, this may vary as per the effects for e.g 1.0f
     * bool xaxis, yaxis, zaxis = To bool the axis values.
     * example:
     * Function.Call<int>(Hash.START_PARTICLE_FX_NON_LOOPED_AT_COORD, "scr_fbi4_trucks_crash", GTA.Game.Player.Character.Position.X, GTA.Game.Player.Character.Position.Y, GTA.Game.Player.Character.Position.Z + 4f, 0, 0, 0, 5.5f, 0, 0, 0);
     * ```
     *
     * `START_PARTICLE_FX_NON_LOOPED_AT_COORD` (0x25129531F77B9ED3)
     */
    static startParticleFxNonLoopedAtCoord(effectName: string, pos: Vec3Like, rot: Vec3Like, scale: number, xAxis: boolean, yAxis: boolean, zAxis: boolean): number;
    /**
     * ```
     * Starts a particle effect on an entity for example your player.
     * List: pastebin.com/N9unUFWY
     * Example:
     * C#:
     * Function.Call(Hash.REQUEST_NAMED_PTFX_ASSET, "scr_rcbarry2");                     Function.Call(Hash._SET_PTFX_ASSET_NEXT_CALL, "scr_rcbarry2");                             Function.Call(Hash.START_PARTICLE_FX_NON_LOOPED_ON_ENTITY, "scr_clown_appears", Game.Player.Character, 0.0, 0.0, -0.5, 0.0, 0.0, 0.0, 1.0, false, false, false);
     * Internally this calls the same function as GRAPHICS::START_PARTICLE_FX_NON_LOOPED_ON_PED_BONE
     * however it uses -1 for the specified bone index, so it should be possible to start a non looped fx on an entity bone using that native
     * ```
     *
     * `START_PARTICLE_FX_NON_LOOPED_ON_ENTITY` (0x0D53A3B8DA0809D2)
     */
    static startParticleFxNonLoopedOnEntity(effectName: string, entity: Entity | number, offset: Vec3Like, rot: Vec3Like, scale: number, axisX: boolean, axisY: boolean, axisZ: boolean): boolean;
    /**
     * ```
     * GRAPHICS::START_PARTICLE_FX_NON_LOOPED_ON_PED_BONE("scr_sh_bong_smoke", PLAYER::PLAYER_PED_ID(), -0.025f, 0.13f, 0f, 0f, 0f, 0f, 31086, 0x3F800000, 0, 0, 0);
     * Axis - Invert Axis Flags
     * list: pastebin.com/N9unUFWY
     * ```
     *
     * `START_PARTICLE_FX_NON_LOOPED_ON_PED_BONE` (0x0E7E72961BA18619)
     */
    static startParticleFxNonLoopedOnPedBone(effectName: string, ped: Ped | number, offset: Vec3Like, rot: Vec3Like, boneIndex: number, scale: number, axisX: boolean, axisY: boolean, axisZ: boolean): boolean;
    /**
     * `START_PETROL_TRAIL_DECALS` (0x99AC7F0D8B9C893D)
     */
    static startPetrolTrailDecals(p0: number): void;
    /**
     * `GET_STATUS_OF_SAVE_HIGH_QUALITY_PHOTO` (0x0C0C4E81E1AC60A0)
     */
    static get statusOfSaveHighQualityPhoto(): number;
    /**
     * `GET_STATUS_OF_TAKE_HIGH_QUALITY_PHOTO` (0x0D6CA79EEEBD8CA3)
     */
    static get statusOfTakeHighQualityPhoto(): number;
    /**
     * `GET_STATUS_OF_TAKE_MISSION_CREATOR_PHOTO` (0x90A78ECAA4E78453)
     */
    static get statusOfTakeMissionCreatorPhoto(): number;
    /**
     * ```
     * NativeDB Introduced: v1290
     * ```
     *
     * `STOP_BINK_MOVIE` (0x63606A61DE68898A)
     */
    static stopBinkMovie(binkMovie: number): void;
    /**
     * This native enables/disables the gold putting grid display (https://i.imgur.com/TC6cku6.png).
     * This requires these two natives to be called as well to configure the grid: [`TERRAINGRID_SET_PARAMS`](#\_0x1C4FC5752BCD8E48) and [`TERRAINGRID_SET_COLOURS`](#\_0x5CE62918F8D703C7).
     * @param toggle Enables or disables the golf putting grid display.
     *
     * `TERRAINGRID_ACTIVATE` (0xA356990E161C9E65)
     */
    static terraingridActivate(toggle: boolean): void;
    /**
     * This native is used along with these two natives: [`TERRAINGRID_ACTIVATE`](#\_0xA356990E161C9E65) and [`TERRAINGRID_SET_PARAMS`](#\_0x1C4FC5752BCD8E48).
     * This native sets the colors for the golf putting grid. the 'min...' values are for the lower areas that the grid covers, the 'max...' values are for the higher areas that the grid covers, all remaining values are for the 'normal' ground height.
     * All those natives combined they will output something like this: https://i.imgur.com/TC6cku6.png
     *
     * Old description:
     * Only called in golf and golf_mp\
     * parameters used are\
     * GRAPHICS::\_0x5CE62918F8D703C7(255, 0, 0, 64, 255, 255, 255, 5, 255, 255, 0, 64);
     * @param lowR red value for the lower level
     * @param lowG green value for the lower level
     * @param lowB blue value for the lower level
     * @param lowAlpha alpha value for the lower level
     * @param R red value for the normal level
     * @param G green value for the normal level
     * @param B blue value for the normal level
     * @param Alpha alpha value for the normal level
     * @param highR red value for the upper level
     * @param highG green value for the upper level
     * @param highB blue value for the upper level
     * @param highAlpha alpha value for the upper level
     *
     * `TERRAINGRID_SET_COLOURS` (0x5CE62918F8D703C7)
     */
    static terraingridSetColours(lowR: number, lowG: number, lowB: number, lowAlpha: number, R: number, G: number, B: number, Alpha: number, highR: number, highG: number, highB: number, highAlpha: number): void;
    /**
     * This native is used along with these two natives: [`TERRAINGRID_ACTIVATE`](#\_0xA356990E161C9E65) and [`TERRAINGRID_SET_COLOURS`](#\_0x5CE62918F8D703C7).
     *
     * This native configures the location, size, rotation, normal height, and the difference ratio between min, normal and max.
     *
     * All those natives combined they will output something like this: https://i.imgur.com/TC6cku6.png
     * @param coords Grid center coord.
     * @param p3 Not sure, but seems to be the amount of lines top/bottom there are in the grid. -1.0 works best.
     * @param rotation Grid rotation (keep between 0.0 and 1.0).
     * @param p5 Offset top/bottom (? not sure about this one, seems weird).
     * @param width Grid width (usually 15.0).
     * @param height Grid height (usually 15.0).
     * @param p8 Not sure, but seems to be the amount of lines left/right there are in the grid. -1.0 works best.
     * @param scale Zoom / scale (higher values = smaller (more) squares) (lower values = bigger (less) squares).
     * @param glowIntensity glow intensity / opacity (40.0 is fine for daylight, 15.0 is fine for night time).
     * @param normalHeight The z coord for 'normal' height (white grid lines level).
     * @param heightDiff This is the height difference/margin used for line color changes. 0.2 works fine (normalHeight + 0.2 = yellow, normalHeight - 0.2 = red).
     *
     * `TERRAINGRID_SET_PARAMS` (0x1C4FC5752BCD8E48)
     */
    static terraingridSetParams(coords: Vec3Like, p3: number, rotation: number, p5: number, width: number, height: number, p8: number, scale: number, glowIntensity: number, normalHeight: number, heightDiff: number): void;
    /**
     * ```
     * Only use for this in the PC scripts is:
     * if (GRAPHICS::GET_TIMECYCLE_MODIFIER_INDEX() != -1)
     * For a full list, see here: pastebin.com/cnk7FTF2
     * ```
     *
     * `GET_TIMECYCLE_MODIFIER_INDEX` (0xFDF3D97C674AFB66)
     */
    static get timecycleModifierIndex(): number;
    /**
     * `GET_TIMECYCLE_TRANSITION_MODIFIER_INDEX` (0x459FD2C8D0AB78BC)
     */
    static get timecycleTransitionModifierIndex(): number;
    /**
     * Switches the rendering display to exclude everything except PostFX, resulting in a frozen screen before the UI pass.
     * @param toggle Setting it to `false` will exclude render updates as mentioned in the description, until it's set back to `true`.
     *
     * `TOGGLE_PAUSED_RENDERPHASES` (0xDFC252D8A3E15AB7)
     */
    static togglePausedRenderphases(toggle: boolean): void;
    /**
     * `GET_TOGGLE_PAUSED_RENDERPHASES_STATUS` (0xEB3DAC2C86001E5E)
     */
    static get togglePausedRenderphasesStatus(): boolean;
    /**
     * @param transitionTime Time in milliseconds to transition into a fully blurred screen
     *
     * `TRIGGER_SCREENBLUR_FADE_IN` (0xA328A24AAA6B7FDC)
     */
    static triggerScreenblurFadeIn(transitionTime: number): boolean;
    /**
     * `TRIGGER_SCREENBLUR_FADE_OUT` (0xEFACC8AEF94430D5)
     */
    static triggerScreenblurFadeOut(transitionTime: number): boolean;
    /**
     * `GET_TV_CHANNEL` (0xFC1E275A90D39995)
     */
    static get tvChannel(): number;
    /**
     * `SET_TV_CHANNEL` (0xBAABBB23EB6E484E)
     */
    static set tvChannel(channel: number);
    /**
     * `GET_TV_VOLUME` (0x2170813D3DD8661B)
     */
    static get tvVolume(): number;
    /**
     * `SET_TV_VOLUME` (0x2982BF73F66E9DDC)
     */
    static set tvVolume(volume: number);
    /**
     * `UI3DSCENE_IS_AVAILABLE` (0xD3A10FC7FD8D98CD)
     */
    static ui3dsceneIsAvailable(): boolean;
    /**
     * ```
     * All presets can be found in common\data\ui\uiscenes.meta
     * ```
     *
     * `UI3DSCENE_PUSH_PRESET` (0xF1CEA8A4198D8E9A)
     */
    static ui3dscenePushPreset(presetName: string): boolean;
    /**
     * ```
     * GRAPHICS::UNPATCH_DECAL_DIFFUSE_MAP(9123);
     * GRAPHICS::SET_STREAMED_TEXTURE_DICT_AS_NO_LONGER_NEEDED("MPMissMarkers256");
     * ```
     *
     * `UNPATCH_DECAL_DIFFUSE_MAP` (0xB7ED70C49521A61D)
     */
    static unpatchDecalDiffuseMap(decalType: number): void;
    /**
     * ```
     * From the b678d decompiled scripts:
     *  GRAPHICS::_SET_PTFX_ASSET_NEXT_CALL("FM_Mission_Controler");
     *  GRAPHICS::_SET_PTFX_ASSET_NEXT_CALL("scr_apartment_mp");
     *  GRAPHICS::_SET_PTFX_ASSET_NEXT_CALL("scr_indep_fireworks");
     *  GRAPHICS::_SET_PTFX_ASSET_NEXT_CALL("scr_mp_cig_plane");
     *  GRAPHICS::_SET_PTFX_ASSET_NEXT_CALL("scr_mp_creator");
     *  GRAPHICS::_SET_PTFX_ASSET_NEXT_CALL("scr_ornate_heist");
     *  GRAPHICS::_SET_PTFX_ASSET_NEXT_CALL("scr_prison_break_heist_station");
     * ```
     *
     * `USE_PARTICLE_FX_ASSET` (0x6C38AF3693A69A91)
     */
    static useParticleFxAsset(name: string): void;
    /**
     * `GET_USINGNIGHTVISION` (0x2202A3F42C8E5F79)
     */
    static get usingnightvision(): boolean;
    /**
     * `GET_USINGSEETHROUGH` (0x44B80ABAB9D80BD3)
     */
    static get usingseethrough(): boolean;
    /**
     * `WASH_DECALS_IN_RANGE` (0x9C30613D50A6ADEF)
     */
    static washDecalsInRange(p0: number, p1: number, p2: number, p3: number, p4: number): void;
    /**
     * REQUEST_SCALEFORM_SCRIPT_HUD_MOVIE + HAS_SCALEFORM_SCRIPT_HUD_MOVIE_LOADED
     *
     * `REQUEST_SCALEFORM_SCRIPT_HUD_MOVIE` (0x9304881D6F6537EA)
     */
    static loadScaleformScriptHudMovieAsync(hudComponent: number, timeoutMs?: number): Promise<number>;
    /** DRAW_MARKER with defaults (all 24 arguments). Call EVERY FRAME. */
    static marker(options: MarkerOptions): void;
    /** A point light, or a spot light when `direction` is set. Call EVERY FRAME. */
    static light(options: LightOptions): void;
}
