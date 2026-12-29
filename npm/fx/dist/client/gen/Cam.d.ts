import type { CamSplineSmoothingFlags } from "../../shared/enums/CamSplineSmoothingFlags.js";
import type { CamViewMode } from "../../shared/enums/CamViewMode.js";
import type { Context } from "../../shared/enums/Context.js";
import type { RotationOrder } from "../../shared/enums/RotationOrder.js";
import { Handle } from "../../shared/handle.js";
import { Vector3, type Vec3Like } from "../../shared/vector3.js";
import { Entity, Ped, Vehicle } from "./Entity.js";
export interface CamCreateOptions {
    /** Default `DEFAULT_SCRIPTED_CAMERA`. */
    name?: string;
    coords: Vec3Like;
    rot?: Vec3Like;
    /** Default 50. */
    fov?: number;
    /** Default 2 (YXZ), the order the game scripts use. */
    rotationOrder?: RotationOrder | (number & {});
    /** Render the camera right away (default true). */
    render?: boolean;
    /** Ease into the camera when rendering. */
    ease?: boolean;
    easeTime?: number;
}
export declare class Cam extends Handle {
    static of(h: number): Cam | undefined;
    static is(v: unknown): v is Cam;
    toString(): string;
    /**
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * `ACTIVATE_CAM_WITH_INTERP_AND_FOV_CURVE` (0x34CFC4C2A38E83E3)
     */
    activateWithInterpAndFovCurve(camFrom: Cam | number, duration: number, easeLocation: number, easeRotation: number, easeFove: number): this;
    /**
     * Enumerated type defined in camControlHelperMetadataViewModes:
     *
     * ```cpp
     * enum eContext {
     *     ON_FOOT = 0, // [G|S]ET_FOLLOW_PED_CAM_*
     *     IN_VEHICLE = 1, // [G|S]ET_FOLLOW_VEHICLE_CAM_*
     *     ON_BIKE = 2,
     *     IN_BOAT = 3,
     *     IN_AIRCRAFT = 4,
     *     IN_SUBMARINE = 5,
     *     IN_HELI = 6,
     *     IN_TURRET = 7,
     * }
     * ```
     *
     * `GET_CAM_ACTIVE_VIEW_MODE_CONTEXT` (0x19CAFA3C87F7C2FF)
     */
    static get activeViewModeContext(): Context | (number & {});
    /**
     * ```
     * I filled p1-p6 (the floats) as they are as other natives with 6 floats in a row are similar and I see no other method. So if a test from anyone proves them wrong please correct.
     * p7 (length) determines the length of the spline, affects camera path and duration of transition between previous node and this one
     * p8 big values ~100 will slow down the camera movement before reaching this node
     * p9 != 0 seems to override the rotation/pitch (bool?)
     * ```
     *
     * `ADD_CAM_SPLINE_NODE` (0x8609C75EC438FB3B)
     */
    addSplineNode(coords: Vec3Like, rot: Vec3Like, length: number, p8: number, transitionType: number): this;
    /**
     * Takes a camera and uses the information from it as a camera spline node.
     * @param cam2 Camera used for reference
     * @param length Duration used for transition, has no effect for the first node.
     *
     * `ADD_CAM_SPLINE_NODE_USING_CAMERA` (0x0FB82563989CF4FB)
     */
    addSplineNodeUsingCamera(cam2: Cam | number, length: number, p3: number): this;
    /**
     * `ADD_CAM_SPLINE_NODE_USING_CAMERA_FRAME` (0x0A9F2A468B328E74)
     */
    addSplineNodeUsingCameraFrame(cam2: Cam | number, p2: number, p3: number): this;
    /**
     * `ADD_CAM_SPLINE_NODE_USING_GAMEPLAY_FRAME` (0x609278246A29CA34)
     */
    addSplineNodeUsingGameplayFrame(p1: number, p2: number): this;
    /**
     * ```
     * Example from michael2 script.
     * CAM::ANIMATED_SHAKE_CAM(l_5069, "shake_cam_all@", "light", "", 1f);
     * ```
     *
     * `ANIMATED_SHAKE_CAM` (0xA2746EEAE3E577CD)
     */
    animatedShake(p1: string, p2: string, p3: string, amplitude: number): this;
    /**
     * ```
     * CAM::ANIMATED_SHAKE_SCRIPT_GLOBAL("SHAKE_CAM_medium", "medium", "", 0.5f);
     * ```
     *
     * `ANIMATED_SHAKE_SCRIPT_GLOBAL` (0xC2EAE3FB8CDBED31)
     */
    static animatedShakeScriptGlobal(p0: string, p1: string, p2: string, p3: number): void;
    /**
     * ```
     * Seems to animate the gameplay camera zoom.
     * Eg. _ANIMATE_GAMEPLAY_CAM_ZOOM(1f, 1000f);
     * will animate the camera zooming in from 1000 meters away.
     * Game scripts use it like this:
     * // Setting this to 1 prevents V key from changing zoom
     * PLAYER::SET_PLAYER_FORCED_ZOOM(PLAYER::PLAYER_ID(), 1);
     * // These restrict how far you can move cam up/down left/right
     * CAM::_CLAMP_GAMEPLAY_CAM_YAW(-20f, 50f);
     * CAM::_CLAMP_GAMEPLAY_CAM_PITCH(-60f, 0f);
     * CAM::_ANIMATE_GAMEPLAY_CAM_ZOOM(1f, 1f);
     * ```
     *
     * `ANIMATE_GAMEPLAY_CAM_ZOOM` (0xDF2E1F7742402E81)
     */
    static animateGameplayZoom(p0: number, distance: number): void;
    /**
     * `GET_CAM_ANIM_CURRENT_PHASE` (0xA10B2DB49E92A6B0)
     */
    get animCurrentPhase(): number;
    /**
     * `SET_CAM_ANIM_CURRENT_PHASE` (0x4145A4C44FF3B5A6)
     */
    set animCurrentPhase(phase: number);
    /**
     * ```
     * Last param determines if its relative to the Entity
     * ```
     * @param entity The entity handle.
     * @param offset -axis offset
     * @param isRelative Whether or not the camera will be relative to the entity
     *
     * `ATTACH_CAM_TO_ENTITY` (0xFEDB7D269E8C60E3)
     */
    attachToEntity(entity: Entity | number, offset: Vec3Like, isRelative: boolean): this;
    /**
     * This native works with peds only.
     * @param ped The ped handle.
     * @param boneIndex This is different to boneID, use ['GET_PED_BONE_INDEX'](#\_0x3F428D08BE5AAE31) to get the index from the ID. use the index for attaching to specific bones. `cam` will be attached to the center of `ped` if bone index given doesn't correspond to bone indexes for that entity type.
     * @param offset -axis offset
     * @param isRelative Whether or not the camera will be relative to the bone
     *
     * `ATTACH_CAM_TO_PED_BONE` (0x61A3DBA14AB7F411)
     */
    attachToPedBone(ped: Ped | number, boneIndex: number, offset: Vec3Like, isRelative: boolean): this;
    /**
     * This native works with vehicles only.
     * Bone indexes are usually given by this native [GET_ENTITY_BONE_INDEX_BY_NAME](#\_0xFB71170B7E76ACBA).
     * @param vehicle The vehicle handle.
     * @param relativeRotation Whether or not the camera rotation will relative the vehicle rotation.
     * @param rot The rotation.
     * @param off The offset direction.
     * @param fixedDirection Whether or not the camera direction will relative to the vehicle direction.
     *
     * `ATTACH_CAM_TO_VEHICLE_BONE` (0x8DB3F12A02CAEF72)
     */
    attachToVehicleBone(vehicle: Vehicle | number, boneIndex: number, relativeRotation: boolean, rot: Vec3Like, off: Vec3Like, fixedDirection: boolean): this;
    /**
     * ```
     * minimum: Degrees between -90f and 90f.
     * maximum: Degrees between -90f and 90f.
     * Clamps the gameplay camera's current pitch.
     * Eg. _CLAMP_GAMEPLAY_CAM_PITCH(0.0f, 0.0f) will set the vertical angle directly behind the player.
     * ```
     *
     * `CLAMP_GAMEPLAY_CAM_PITCH` (0xA516C198B7DCA1E1)
     */
    static clampGameplayPitch(minimum: number, maximum: number): void;
    /**
     * ```
     * minimum: Degrees between -180f and 180f.
     * maximum: Degrees between -180f and 180f.
     * Clamps the gameplay camera's current yaw.
     * Eg. _CLAMP_GAMEPLAY_CAM_YAW(0.0f, 0.0f) will set the horizontal angle directly behind the player.
     * ```
     *
     * `CLAMP_GAMEPLAY_CAM_YAW` (0x8F993D26E0CA5E8E)
     */
    static clampGameplayYaw(minimum: number, maximum: number): void;
    /**
     * `GET_CAM_COORD` (0xBAC038F7459AE5AE)
     */
    get coord(): Vector3;
    /**
     * ```
     * Sets the position of the cam.
     * ```
     *
     * `SET_CAM_COORD` (0x4D41783FB745E42E)
     */
    set coord(pos: Vec3Like);
    /**
     * Creates a camera with the specified camera hash, You can use `SET_CAM_` natives to manipulate the camera.
     * Make sure to call [RENDER_SCRIPT_CAMS](#\_0x07E5B515DB0636FC) once the camera is created, or this won't have any visible effect.
     *
     * Take a look at [CREATE_CAM](#\_0xC3981DCE61D9E13F) if you would like to see the available camera names.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param camHash The hash of the camera type, use [GET_HASH_KEY](#\_0xD24D37CC275948CC) to get the camera hash from the name.
     * @param active Set to true if you wish to make this new camera the active camera.
     *
     * `CREATE_CAMERA` (0x5E3CF89C6BCCA67D)
     */
    static createCamera(camHash: number | string, active: boolean): Cam | undefined;
    /**
     * Create a camera with the specified camera hash, You can use `SET_CAM_` natives to manipulate the camera.
     * Make sure to call [RENDER_SCRIPT_CAMS](#\_0x07E5B515DB0636FC) once the camera is created, or this won't have any visible effect.
     *
     * Take a look at [CREATE_CAM](#\_0xC3981DCE61D9E13F) if you would like to see the available camera names.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param camHash The hash of the camera type, use [GET_HASH_KEY](#\_0xD24D37CC275948CC) to get the camera hash from the name.
     * @param pos The position of the camera.
     * @param rot The rotation of the camera.
     * @param fov The Field Of View of the camera, is the observable world that is seen.
     * @param active Set to true if you wish to make this new camera the active camera.
     * @param rotationOrder The order of rotation, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9).
     *
     * `CREATE_CAMERA_WITH_PARAMS` (0x6ABFA3E16460F22D)
     */
    static createCameraWithParams(camHash: number | string, pos: Vec3Like, rot: Vec3Like, fov: number, active: boolean, rotationOrder: RotationOrder | (number & {})): Cam | undefined;
    /**
     * `CREATE_CINEMATIC_SHOT` (0x741B0129D4560F31)
     */
    static createCinematicShot(p0: number, p1: number, p2: number, entity: Entity | number): void;
    /**
     * Creates a camera with the specified cam name, You can use `SET_CAM_` natives to manipulate the camera.\
     * Make sure to call [RENDER_SCRIPT_CAMS](#\_0x07E5B515DB0636FC) once the camera is created, or this won't have any visible effect.
     *
     * ### Camera names:
     *
     * *   DEFAULT_SCRIPTED_CAMERA
     * *   DEFAULT_ANIMATED_CAMERA
     * *   DEFAULT_SPLINE_CAMERA
     * *   DEFAULT_SCRIPTED_FLY_CAMERA
     * *   TIMED_SPLINE_CAMERA
     * *   CUSTOM_TIMED_SPLINE_CAMERA
     * *   ROUNDED_SPLINE_CAMERA
     * *   SMOOTHED_SPLINE_CAMERA
     * @param camName A string representing the camera type, the game will convert the string into a joaat hash upon native execution.
     * @param active Set to true if you wish to make this new camera the active camera.
     *
     * `CREATE_CAM` (0xC3981DCE61D9E13F)
     */
    static createNative(camName: string, active: boolean): Cam | undefined;
    /**
     * Create a camera with the specified cam name/type, You can use `SET_CAM_` natives to manipulate the camera.
     *
     * Take a look at [CREATE_CAM](#\_0xC3981DCE61D9E13F) if you would like to see the available camera names.
     * @param camName A string representing the camera type, the game will convert the string into a joaat hash upon native execution.
     * @param pos The position of the camera (you can also send a vector3 instead of the bulk coordinates)
     * @param rot The rotation of the camera
     * @param fov The Field Of View of the camera, is the observable world that is seen
     * @param active Set to true if you wish to make this new camera the active camera.
     * @param rotationOrder The order of rotation, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9)
     *
     * `CREATE_CAM_WITH_PARAMS` (0xB51194800B257161)
     */
    static createWithParams(camName: string, pos: Vec3Like, rot: Vec3Like, fov: number, active: boolean, rotationOrder: RotationOrder | (number & {})): Cam | undefined;
    /**
     * ```
     * some camera effect that is used in the drunk-cheat, and turned off (by setting it to 0.0) along with the shaking effects once the drunk cheat is disabled.
     * ```
     *
     * `CUSTOM_MENU_COORDINATES` (0x487A82C650EB7799)
     */
    static customMenuCoordinates(p0: number): void;
    /**
     * ```
     * NativeDB Introduced: v2372
     * ```
     *
     * `GET_DEBUG_CAMERA` (0x77C3CEC46BE286F6)
     */
    static get debugCamera(): Cam | undefined;
    /**
     * ```
     * BOOL param indicates whether the cam should be destroyed if it belongs to the calling script.
     * ```
     *
     * `DESTROY_ALL_CAMS` (0x8E5FB15663F79120)
     */
    static destroyAllCams(bScriptHostCam: boolean): void;
    /**
     * ```
     * BOOL param indicates whether the cam should be destroyed if it belongs to the calling script.
     * ```
     *
     * `DESTROY_CAM` (0x865908C81A2C22E9)
     */
    destroyNative(bScriptHostCam: boolean): void;
    /**
     * `DETACH_CAM` (0xA2FABBE87F4BAD82)
     */
    detach(): this;
    /**
     * `DISABLE_AIM_CAM_THIS_UPDATE` (0x1A31FE0049E542F6)
     */
    static disableAimThisUpdate(): void;
    /**
     * ```
     * Disables first person camera for the current frame.
     * Found in decompiled scripts:
     * GRAPHICS::DRAW_DEBUG_TEXT_2D("Disabling First Person Cam", 0.5, 0.8, 0.0, 0, 0, 255, 255);
     * CAM::_DE2EF5DA284CC8DF();
     * ```
     *
     * `DISABLE_FIRST_PERSON_CAM_THIS_FRAME` (0xDE2EF5DA284CC8DF)
     */
    static disableFirstPersonThisFrame(): void;
    /**
     * `DISABLE_VEHICLE_FIRST_PERSON_CAM_THIS_FRAME` (0xADFF1B2A555F5FBA)
     */
    static disableVehicleFirstPersonThisFrame(): void;
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `GET_CAM_DOF_STRENGTH` (0x06D153C0B99B6128)
     */
    get dofStrength(): number;
    /**
     * Specifies how much the DoF effect should be applied (Set using [`SET_CAM_NEAR_DOF`](#\_0x3FA4BF0A7AB7DE2C), [`SET_CAM_FAR_DOF`](#\_0xEDD91296CD01AEE0), etc.)
     * @param dofStrength Depth of Field strength (between 0.0 and 1.0)
     *
     * `SET_CAM_DOF_STRENGTH` (0x5EE29B4D7D5DF897)
     */
    set dofStrength(dofStrength: number);
    /**
     * ```
     * Fades the screen in.
     * duration: The time the fade should take, in milliseconds.
     * ```
     *
     * `DO_SCREEN_FADE_IN` (0xD4E8E24955024033)
     */
    static doScreenFadeIn(duration: number): void;
    /**
     * ```
     * Fades the screen out.
     * duration: The time the fade should take, in milliseconds.
     * ```
     *
     * `DO_SCREEN_FADE_OUT` (0x891B5B39AC6302AF)
     */
    static doScreenFadeOut(duration: number): void;
    /**
     * ```
     * Shows the crosshair even if it wouldn't show normally. Only works for one frame, so make sure to call it repeatedly.
     * ```
     *
     * `ENABLE_CROSSHAIR_THIS_FRAME` (0xEA7F0AD7E9BA676F)
     */
    static enableCrosshairThisFrame(): void;
    /**
     * Looks up a camera handle in the current camera pool and returns `true` if the handle is found, otherwise it returns `false`.
     *
     * `DOES_CAM_EXIST` (0xA7A932170592B50E)
     */
    get exists(): boolean;
    /**
     * `GET_CAM_FAR_CLIP` (0xB60A9CFEB21CA6AA)
     */
    get farClip(): number;
    /**
     * `SET_CAM_FAR_CLIP` (0xAE306F2A904BF86E)
     */
    set farClip(farClip: number);
    /**
     * `GET_CAM_FAR_DOF` (0x255F8DAFD540D397)
     */
    get farDof(): number;
    /**
     * Specifies when the camera should stop being in focus. Can be used together with [`SET_USE_HI_DOF`](#\_0xA13B0222F3D94A94), [`SET_CAM_NEAR_DOF`](#\_0x3FA4BF0A7AB7DE2C), [`SET_CAM_USE_SHALLOW_DOF_MODE`](#\_0x16A96863A17552BB), [`SET_CAM_DOF_STRENGTH`](#\_0x5EE29B4D7D5DF897) and other DoF related natives.
     *
     * ### Usage Example
     *
     * A usage example for this native can be found in the following native documentation: [`SET_CAM_DOF_STRENGTH`](#\_0x5EE29B4D7D5DF897).
     * @param farDOF Distance in in standard units
     *
     * `SET_CAM_FAR_DOF` (0xEDD91296CD01AEE0)
     */
    set farDof(farDOF: number);
    /**
     * `GET_FINAL_RENDERED_CAM_COORD` (0xA200EB1EE790F448)
     */
    static get finalRenderedCoord(): Vector3;
    /**
     * `GET_FINAL_RENDERED_CAM_FAR_CLIP` (0xDFC8CBC606FDB0FC)
     */
    static get finalRenderedFarClip(): number;
    /**
     * `GET_FINAL_RENDERED_CAM_FAR_DOF` (0x9780F32BCAF72431)
     */
    static get finalRenderedFarDof(): number;
    /**
     * `GET_FINAL_RENDERED_CAM_FOV` (0x80EC114669DAEFF4)
     */
    static get finalRenderedFov(): number;
    /**
     * `GET_FINAL_RENDERED_CAM_MOTION_BLUR_STRENGTH` (0x162F9D995753DC19)
     */
    static get finalRenderedMotionBlurStrength(): number;
    /**
     * `GET_FINAL_RENDERED_CAM_NEAR_CLIP` (0xD0082607100D7193)
     */
    static get finalRenderedNearClip(): number;
    /**
     * `GET_FINAL_RENDERED_CAM_NEAR_DOF` (0xA03502FC581F7D9B)
     */
    static get finalRenderedNearDof(): number;
    /**
     * `GET_FIRST_PERSON_AIM_CAM_ZOOM_FACTOR` (0x7EC52CC40597D170)
     */
    static get firstPersonAimZoomFactor(): number;
    /**
     * `SET_FIRST_PERSON_AIM_CAM_ZOOM_FACTOR` (0x70894BD0915C5BCA)
     */
    static set firstPersonAimZoomFactor(zoomFactor: number);
    /**
     * ```cpp
     * // view mode enumeration
     * enum eCamViewMode
     * {
     * 	THIRD_PERSON_NEAR = 0,
     * 	THIRD_PERSON_MEDIUM = 1,
     * 	THIRD_PERSON_FAR = 2,
     * 	CINEMATIC = 3,
     * 	FIRST_PERSON = 4,
     * };
     * ```
     *
     * `GET_FOLLOW_PED_CAM_VIEW_MODE` (0x8D4D46230B2C353A)
     */
    static get followPedViewMode(): CamViewMode | (number & {});
    /**
     * See [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A) for the follow mode enum.
     *
     * `SET_FOLLOW_PED_CAM_VIEW_MODE` (0x5A4F9EDF1673F704)
     */
    static set followPedViewMode(viewMode: number);
    /**
     * See [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A) for the follow mode enum.
     *
     * `GET_FOLLOW_PED_CAM_ZOOM_LEVEL` (0x33E6C8EFD0CD93E9)
     */
    static get followPedZoomLevel(): number;
    /**
     * See [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A) for the follow mode enum.
     *
     * `GET_FOLLOW_VEHICLE_CAM_VIEW_MODE` (0xA4FF579AC0E3AAAE)
     */
    static get followVehicleViewMode(): number;
    /**
     * See [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A) for the follow mode enum.
     *
     * `SET_FOLLOW_VEHICLE_CAM_VIEW_MODE` (0xAC253D7842768F48)
     */
    static set followVehicleViewMode(viewMode: number);
    /**
     * See [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A) for the follow mode enum.
     *
     * `GET_FOLLOW_VEHICLE_CAM_ZOOM_LEVEL` (0xEE82280AB767B690)
     */
    static get followVehicleZoomLevel(): number;
    /**
     * See [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A) for the follow mode enum.
     *
     * `SET_FOLLOW_VEHICLE_CAM_ZOOM_LEVEL` (0x19464CB6E4078C8A)
     */
    static set followVehicleZoomLevel(zoomLevel: number);
    /**
     * `FORCE_CINEMATIC_RENDERING_THIS_UPDATE` (0xA41BCD7213805AAC)
     */
    static forceCinematicRenderingThisUpdate(p0: boolean): void;
    /**
     * `GET_CAM_FOV` (0xC3330A45CCCDB26A)
     */
    get fov(): number;
    /**
     * Adjusts the field of view (FOV) for a specified camera, allowing for a wider or narrower perspective of the game world. The field of view is measured in degrees and affects how much of the game world is visible at any given moment through the camera.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param fieldOfView The new FOV value, in degrees. Valid range is from `1.0f` (minimum FOV, for a very narrow view) to `130.0f` (maximum FOV, for a very wide view).
     *
     * `SET_CAM_FOV` (0xB13C14F66A00D047)
     */
    set fov(fieldOfView: number);
    /**
     * `GET_GAMEPLAY_CAM_COORD` (0x14D6F5678D8F1B37)
     */
    static get gameplayCoord(): Vector3;
    /**
     * `GET_GAMEPLAY_CAM_FOV` (0x65019750A0324133)
     */
    static get gameplayFov(): number;
    /**
     * `GET_GAMEPLAY_CAM_RELATIVE_HEADING` (0x743607648ADD4587)
     */
    static get gameplayRelativeHeading(): number;
    /**
     * ```
     * Sets the camera position relative to heading in float from -360 to +360.
     * Heading is alwyas 0 in aiming camera.
     * ```
     *
     * `SET_GAMEPLAY_CAM_RELATIVE_HEADING` (0xB4EC2312F4E5B1F1)
     */
    static set gameplayRelativeHeading(heading: number);
    /**
     * `GET_GAMEPLAY_CAM_RELATIVE_PITCH` (0x3A6867B4845BEDA2)
     */
    static get gameplayRelativePitch(): number;
    /**
     * `GET_FINAL_RENDERED_CAM_ROT` (0x5B4E4C817FCC2DFB)
     */
    static getFinalRenderedRot(rotationOrder: RotationOrder | (number & {})): Vector3;
    /**
     * This function takes a rotation order and outputs a `Vector3` in degrees.
     *
     * It first calls a game function to calculate these values given the rotation order and effectively multiplies those values by `180/PI`, hence degrees since the function it calls outputs radians which are then converted to degrees.
     * @param rotationOrder The order of rotation, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9)
     *
     * `GET_GAMEPLAY_CAM_ROT` (0x837765A25378F0BB)
     */
    static getGameplayRot(rotationOrder: RotationOrder | (number & {})): Vector3;
    /**
     * Returns the world matrix of the specified camera. To turn this into a view matrix, calculate the inverse.
     *
     * `GET_CAM_MATRIX` (0x8F57A89D)
     */
    getMatrix(): [rightVector: Vector3, forwardVector: Vector3, upVector: Vector3, position: Vector3];
    /**
     * Gets a camera's rotation by handle (`cam`) lookup, outputs a `Vector3` in degrees.
     * @param rotationOrder The order of rotation, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9)
     *
     * `GET_CAM_ROT` (0x7D304C1C955E3E12)
     */
    getRot(rotationOrder: RotationOrder | (number & {})): Vector3;
    /**
     * See [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A) for the view mode enum.
     * @param context See [`_GET_CAM_ACTIVE_VIEW_MODE_CONTEXT`](#\_0x19CAFA3C87F7C2FF).
     *
     * `GET_CAM_VIEW_MODE_FOR_CONTEXT` (0xEE778F8C7E1142E2)
     */
    static getViewModeForContext(context: number): number;
    /**
     * Attaches a camera to an entity, including full matrix transformations for both rotation and position offsets.
     *
     * ```
     * NativeDB Introduced: v2189
     * ```
     * @param entity The entity handle.
     * @param rot -axis rotation.
     * @param offset -axis offset
     * @param isRelative Whether or not the camera position will be relative to the entity rotation
     *
     * `HARD_ATTACH_CAM_TO_ENTITY` (0x202A5ED9CE01D6E7)
     */
    hardAttachToEntity(entity: Entity | number, rot: Vec3Like, offset: Vec3Like, isRelative: boolean): this;
    /**
     * Attaches a camera to a specific bone of a Ped, including full matrix transformations for both rotation and position offsets.
     * This native works with peds only.
     *
     * ```
     * NativeDB Introduced: v1180
     * ```
     * @param ped The ped handle.
     * @param boneIndex This is different to boneID, use [`GET_PED_BONE_INDEX`](#\_0x3F428D08BE5AAE31) to get the index from the ID. use the index for attaching to specific bones. `cam` will be attached to the center of `ped` if bone index given doesn't correspond to bone indexes for that entity type.
     * @param rot -axis rotation.
     * @param offset -axis offset.
     * @param isRelative Whether or not the camera position will be relative to the bone rotation.
     *
     * `HARD_ATTACH_CAM_TO_PED_BONE` (0x149916F50C34A40D)
     */
    hardAttachToPedBone(ped: Ped | number, boneIndex: number, rot: Vec3Like, offset: Vec3Like, isRelative: boolean): this;
    /**
     * Interpolates the camera to specified parameters over a set duration using various curve types for position, rotation, and fov.
     *
     * ```
     * NativeDB Introduced: v3258
     * ```
     *
     * `INTERPOLATE_CAM_WITH_PARAMS` (0xDDA77EE33C005AAF)
     */
    interpolateWithParams(camPos: Vec3Like, camRot: Vec3Like, fov: number, duration: number, posCurveType: number, rotCurveType: number, rotOrder: number, fovCurveType: number): this;
    /**
     * Resets the idle camera timer. Calling that in a loop once every few seconds is enough to disable the idle cinematic camera.
     *
     * `INVALIDATE_IDLE_CAM` (0xF4F2C0D4EE209E20)
     */
    static invalidateIdle(): void;
    /**
     * Resets the vehicle idle camera timer. Calling this in a loop will disable the idle camera.
     *
     * `INVALIDATE_VEHICLE_IDLE_CAM` (0x9E4CFFF989258472)
     */
    static invalidateVehicleIdle(): void;
    /**
     * ```
     * Returns whether or not the passed camera handle is active.
     * ```
     *
     * `IS_CAM_ACTIVE` (0xDFB2B516207D3534)
     */
    get isActive(): boolean;
    /**
     * `IS_AIM_CAM_ACTIVE` (0x68EDDA28A5976D07)
     */
    static get isAimActive(): boolean;
    /**
     * ```
     * IS_A*
     * ```
     *
     * `IS_AIM_CAM_THIRD_PERSON_ACTIVE` (0x74BD83EA840F6BC9)
     */
    static get isAimThirdPersonActive(): boolean;
    /**
     * `IS_BONNET_CINEMATIC_CAM_RENDERING` (0xD7360051C885628B)
     */
    static get isBonnetCinematicRendering(): boolean;
    /**
     * `IS_CINEMATIC_IDLE_CAM_RENDERING` (0xCA9D2AA3E326D720)
     */
    static get isCinematicIdleRendering(): boolean;
    /**
     * ```
     * NativeDB Introduced: v1493
     * ```
     *
     * `IS_CINEMATIC_CAM_INPUT_ACTIVE` (0xF5F1E89A970B7796)
     */
    static get isCinematicInputActive(): boolean;
    /**
     * `IS_CINEMATIC_CAM_RENDERING` (0xB15162CB5826E9E8)
     */
    static get isCinematicRendering(): boolean;
    /**
     * `IS_CINEMATIC_CAM_SHAKING` (0xBBC08F6B4CB8FF0A)
     */
    static get isCinematicShaking(): boolean;
    /**
     * `IS_CINEMATIC_SHOT_ACTIVE` (0xCC9F3371A7C28BC9)
     */
    static isCinematicShotActive(p0: number): boolean;
    /**
     * `IS_FIRST_PERSON_AIM_CAM_ACTIVE` (0x5E346D934122613F)
     */
    static get isFirstPersonAimActive(): boolean;
    /**
     * `IS_FOLLOW_PED_CAM_ACTIVE` (0xC6D3D26810C8E0F9)
     */
    static get isFollowPedActive(): boolean;
    /**
     * `IS_FOLLOW_VEHICLE_CAM_ACTIVE` (0xCBBDE6D335D6D496)
     */
    static get isFollowVehicleActive(): boolean;
    /**
     * `IS_GAMEPLAY_HINT_ACTIVE` (0xE520FF1AD2785B40)
     */
    static get isGameplayHintActive(): boolean;
    /**
     * `IS_GAMEPLAY_CAM_LOOKING_BEHIND` (0x70FDA869F3317EA9)
     */
    static get isGameplayLookingBehind(): boolean;
    /**
     * ```
     * Examples when this function will return 0 are:
     * - During busted screen.
     * - When player is coming out from a hospital.
     * - When player is coming out from a police station.
     * - When player is buying gun from AmmuNation.
     * ```
     *
     * `IS_GAMEPLAY_CAM_RENDERING` (0x39B5D1B10383F0C8)
     */
    static get isGameplayRendering(): boolean;
    /**
     * `IS_GAMEPLAY_CAM_SHAKING` (0x016C090630DF1F89)
     */
    static get isGameplayShaking(): boolean;
    /**
     * `IS_CAM_INTERPOLATING` (0x036F97C908C2B52C)
     */
    get isInterpolating(): boolean;
    /**
     * `IS_IN_VEHICLE_CAM_DISABLED` (0x4F32C0D5A90A9B40)
     */
    static get isInVehicleDisabled(): boolean;
    /**
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `IS_CAM_PLAYING_ANIM` (0xC90621D8A0CEECF2)
     */
    isPlayingAnim(animName: string, animDictionary: string): boolean;
    /**
     * `IS_CAM_RENDERING` (0x02EC0AF5C5A49B7A)
     */
    get isRendering(): boolean;
    /**
     * `IS_SCREEN_FADED_IN` (0x5A859503B0C08678)
     */
    static get isScreenFadedIn(): boolean;
    /**
     * `IS_SCREEN_FADED_OUT` (0xB16FCE9DDC7BA182)
     */
    static get isScreenFadedOut(): boolean;
    /**
     * `IS_SCREEN_FADING_IN` (0x5C544BC6C57AC575)
     */
    static get isScreenFadingIn(): boolean;
    /**
     * `IS_SCREEN_FADING_OUT` (0x797AC7CB535BA28F)
     */
    static get isScreenFadingOut(): boolean;
    /**
     * Determines if a global camera shake is currently active. You can stop the currently active global camera shake using [STOP_SCRIPT_GLOBAL_SHAKING](#\_0x1C9D7949FA533490).
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     *
     * `IS_SCRIPT_GLOBAL_SHAKING` (0xC912AF078AF19212)
     */
    static get isScriptGlobalShaking(): boolean;
    /**
     * `IS_CAM_SHAKING` (0x6B24BFE83A2BE47B)
     */
    get isShaking(): boolean;
    /**
     * `IS_SPHERE_VISIBLE` (0xE33D59DA70B58FDF)
     */
    static isSphereVisible(coords: Vec3Like, radius: number): boolean;
    /**
     * `IS_CAM_SPLINE_PAUSED` (0x0290F35C0AD97864)
     */
    static isSplinePaused(p0: number): boolean;
    /**
     * `GET_CAM_NEAR_CLIP` (0xC520A34DAFBF24B1)
     */
    get nearClip(): number;
    /**
     * `SET_CAM_NEAR_CLIP` (0xC7848EFCCC545182)
     */
    set nearClip(nearClip: number);
    /**
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `GET_CAM_NEAR_DOF` (0xC2612D223D915A1C)
     */
    get nearDof(): number;
    /**
     * Specifies when the camera should start being in focus. Can be used together with [`SET_USE_HI_DOF`](#\_0xA13B0222F3D94A94), [`SET_CAM_FAR_DOF`](#\_0xEDD91296CD01AEE0), [`SET_CAM_USE_SHALLOW_DOF_MODE`](#\_0x16A96863A17552BB), [`SET_CAM_DOF_STRENGTH`](#\_0x5EE29B4D7D5DF897) and other DoF related natives.
     *
     * ### Usage Example
     *
     * A usage example for this native can be found in the following native documentation: [`SET_CAM_DOF_STRENGTH`](#\_0x5EE29B4D7D5DF897).
     * @param nearDOF Distance in in standard units
     *
     * `SET_CAM_NEAR_DOF` (0x3FA4BF0A7AB7DE2C)
     */
    set nearDof(nearDOF: number);
    /**
     * ```
     * Max value for p1 is 15.
     * ```
     *
     * `OVERRIDE_CAM_SPLINE_MOTION_BLUR` (0x7DCF7C708D292D55)
     */
    overrideSplineMotionBlur(p1: number, p2: number, p3: number): this;
    /**
     * `OVERRIDE_CAM_SPLINE_VELOCITY` (0x40B62FA033EB0346)
     */
    overrideSplineVelocity(p1: number, p2: number, p3: number): this;
    /**
     * ```
     * Atleast one time in a script for the zRot Rockstar uses GET_ENTITY_HEADING to help fill the parameter.
     * p9 is unknown at this time.
     * p10 throughout all the X360 Scripts is always 2.
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `PLAY_CAM_ANIM` (0x9A2D0FB2E7852392)
     */
    playAnim(animName: string, animDictionary: string, coords: Vec3Like, rot: Vec3Like, p9: boolean, p10: number): boolean;
    /**
     * ```
     * Examples:
     * CAM::PLAY_SYNCHRONIZED_CAM_ANIM(l_2734, NETWORK::_02C40BF885C567B6(l_2739), "PLAYER_EXIT_L_CAM", "mp_doorbell");
     * CAM::PLAY_SYNCHRONIZED_CAM_ANIM(l_F0D[7/*1*\/], l_F4D[15/*1*\/], "ah3b_attackheli_cam2", "missheistfbi3b_helicrash");
     * ```
     *
     * [Animations list](https://alexguirre.github.io/animations-list/)
     *
     * `PLAY_SYNCHRONIZED_CAM_ANIM` (0xE32EFE9AB4A9AA0C)
     */
    playSynchronizedAnim(scene: number, animName: string, animDictionary: string): boolean;
    /**
     * `POINT_CAM_AT_COORD` (0xF75497BB865F0803)
     */
    pointAtCoord(coords: Vec3Like): this;
    /**
     * Points the camera at the specified entity.
     *
     * Offset works like [GET_OFFSET_FROM_ENTITY_IN_WORLD_COORDS](#\_0x1899F328B0E12848).
     * @param entity Entity for the camera to point at.
     * @param offset X offset for the camera (left/right). / Y offset for the camera (forward/backward). / Z offset for the camera (up/down).
     * @param p5 Always seems to be 1 (true).
     *
     * `POINT_CAM_AT_ENTITY` (0x5640BFF86B16E8DC)
     */
    pointAtEntity(entity: Entity | number, offset: Vec3Like, p5: boolean): this;
    /**
     * ```
     * Parameters p0-p5 seems correct. The bool p6 is unknown, but through every X360 script it's always 1. Please correct p0-p5 if any prove to be wrong.
     * ```
     *
     * `POINT_CAM_AT_PED_BONE` (0x68B2B5F33BA63C41)
     */
    pointAtPedBone(ped: Ped | number, boneIndex: number, coords: Vec3Like, p6: boolean): this;
    /**
     * `GET_RENDERING_CAM` (0x5234F9F10919EABA)
     */
    static get rendering(): Cam | undefined;
    /**
     * Renders the camera previously created with [CREATE_CAM](#\_0xC3981DCE61D9E13F) or [CREATE_CAMERA](#\_0x5E3CF89C6BCCA67D)
     *
     * ```
     * NativeDB Added Parameter 6: Any p5
     * ```
     * @param render Whether to render the cams or not.
     * @param ease If true it will make a smooth transition between the current camera and the new rendered camera.
     * @param easeTime The in milliseconds for the transition to happen.
     * @param easeCoordsAnim If false it will only do the smooth transition to the rotation and the coords will be set instantly.
     * @param p4 Doesn't seem to change anything.
     *
     * `RENDER_SCRIPT_CAMS` (0x07E5B515DB0636FC)
     */
    static renderScriptCams(render: boolean, ease: boolean, easeTime: number, easeCoordsAnim: boolean, p4: boolean): void;
    /**
     * `REPLAY_FREE_CAM_GET_MAX_RANGE` (0x8BFCEB5EA1B161B6)
     */
    static replayFreeGetMaxRange(): number;
    /**
     * ```
     * Set camera as active/inactive.
     * ```
     *
     * `SET_CAM_ACTIVE` (0x026FB97D0A425F84)
     */
    setActive(active: boolean): this;
    /**
     * ```
     * Previous declaration void SET_CAM_ACTIVE_WITH_INTERP(Cam camTo, Cam camFrom, int duration, BOOL easeLocation, BOOL easeRotation) is completely wrong. The last two params are integers not BOOLs...
     * ```
     *
     * `SET_CAM_ACTIVE_WITH_INTERP` (0x9FBDA379383A52A4)
     */
    setActiveWithInterp(camFrom: Cam | number, duration: number, easeLocation: number, easeRotation: number): this;
    /**
     * ```
     * Allows you to aim and shoot at the direction the camera is facing.
     * ```
     *
     * `SET_CAM_AFFECTS_AIMING` (0x8C1DC7770C51DC8D)
     */
    setAffectsAiming(toggle: boolean): this;
    /**
     * `SET_CINEMATIC_BUTTON_ACTIVE` (0x51669F7D1FB53D9F)
     */
    static setCinematicButtonActive(p0: boolean): void;
    /**
     * ```
     * Toggles the vehicle cinematic cam; requires the player ped to be in a vehicle to work.
     * ```
     *
     * `SET_CINEMATIC_MODE_ACTIVE` (0xDCF0754AC3D6FD4E)
     */
    static setCinematicModeActive(toggle: boolean): void;
    /**
     * `SET_CINEMATIC_NEWS_CHANNEL_ACTIVE_THIS_UPDATE` (0xDC9DA9E8789F5246)
     */
    static setCinematicNewsChannelActiveThisUpdate(): void;
    /**
     * `SET_CINEMATIC_CAM_SHAKE_AMPLITUDE` (0xC724C701C30B2FE7)
     */
    static setCinematicShakeAmplitude(p0: number): void;
    /**
     * Makes the minimap follow a scripted camera's rotation instead of the gameplay cam.
     * @param toggle Whether or not this camera should control the minimap heading.
     *
     * `SET_CAM_CONTROLS_MINI_MAP_HEADING` (0x661B5C8654ADD825)
     */
    setControlsMiniMapHeading(toggle: boolean): this;
    /**
     * ```
     * NOTE: Debugging functions are not present in the retail version of the game.
     * ```
     *
     * `SET_CAM_DEBUG_NAME` (0x1B93E0107865DD40)
     */
    setDebugName(name: string): this;
    /**
     * ```
     * This native has its name defined inside its codE
     * ```
     *
     * `SET_CAM_DOF_FNUMBER_OF_LENS` (0x7DD234D6F3914C5B)
     */
    setDofFnumberOfLens(p1: number): this;
    /**
     * ```
     * Native name labeled within its code
     * ```
     *
     * `SET_CAM_DOF_FOCAL_LENGTH_MULTIPLIER` (0x47B595D60664CFFA)
     */
    setDofFocalLengthMultiplier(multiplier: number): this;
    /**
     * ```
     * This native has a name defined inside its code
     * ```
     *
     * `SET_CAM_DOF_FOCUS_DISTANCE_BIAS` (0xC669EEA5D031B7DE)
     */
    setDofFocusDistanceBias(p1: number): this;
    /**
     * ```
     * This native has a name defined inside its code
     * ```
     *
     * `SET_CAM_DOF_MAX_NEAR_IN_FOCUS_DISTANCE` (0xC3654A441402562D)
     */
    setDofMaxNearInFocusDistance(p1: number): this;
    /**
     * ```
     * This native has a name defined inside its code
     * ```
     *
     * `SET_CAM_DOF_MAX_NEAR_IN_FOCUS_DISTANCE_BLEND_LEVEL` (0x2C654B4943BDDF7C)
     */
    setDofMaxNearInFocusDistanceBlendLevel(p1: number): this;
    /**
     * `SET_CAM_DOF_PLANES` (0x3CF48F6F96E749DC)
     */
    setDofPlanes(p1: number, p2: number, p3: number, p4: number): this;
    /**
     * ```
     * if p0 is 0, effect is cancelled
     * if p0 is 1, effect zooms in, gradually tilts cam clockwise apx 30 degrees, wobbles slowly. Motion blur is active until cancelled.
     * if p0 is 2, effect immediately tilts cam clockwise apx 30 degrees, begins to wobble slowly, then gradually tilts cam back to normal. The wobbling will continue until the effect is cancelled.
     * ```
     *
     * `SET_CAM_EFFECT` (0x80C8B1846639BB19)
     */
    static setEffect(p0: number): void;
    /**
     * `SET_FIRST_PERSON_AIM_CAM_NEAR_CLIP_THIS_UPDATE` (0x0AF7B437918103B3)
     */
    static setFirstPersonAimNearClipThisUpdate(distance: number): void;
    /**
     * `SET_FIRST_PERSON_CAM_PITCH_RANGE` (0xBCFC632DB7673BF0)
     */
    static setFirstPersonPitchRange(minAngle: number, maxAngle: number): void;
    /**
     * `SET_FLY_CAM_COORD_AND_CONSTRAIN` (0xC91C6C55199308CA)
     */
    setFlyCoordAndConstrain(coords: Vec3Like): this;
    /**
     * `SET_FLY_CAM_HORIZONTAL_RESPONSE` (0x503F5920162365B2)
     */
    setFlyHorizontalResponse(p1: number, p2: number, p3: number): this;
    /**
     * `SET_FLY_CAM_MAX_HEIGHT` (0xF9D02130ECDD1D77)
     */
    setFlyMaxHeight(height: number): this;
    /**
     * `SET_FLY_CAM_VERTICAL_SPEED_MULTIPLIER` (0xE827B9382CFB41BA)
     */
    setFlyVerticalSpeedMultiplier(p1: number, p2: number, p3: number): this;
    /**
     * Overrides the ped follow camera (not first person camera) with the specified camera. The game loads all camera metadata from `update/update.rpf/x64/data/metadata/cameras.ymt` and `x64a.rpf/data/metadata/cameras.ymt` with the ped follow cameras being of type `camFollowPedCameraMetadata`.
     *
     * | Follow Camera Names                          |
     * |----------------------------------------------|
     * | DEFAULT_FOLLOW_PED_CAMERA                    |
     * | FOLLOW_PED_ATTACHED_TO_ROPE_CAMERA           |
     * | FOLLOW_PED_ON_EXILE1\_LADDER_CAMERA           |
     * | FOLLOW_PED_SKY_DIVING_CAMERA                 |
     * | FOLLOW_PED_SKY_DIVING_FAMILY5\_CAMERA         |
     * | NIGHTCLUB_FOLLOW_PED_CAMERA                  |
     * | FOLLOW_PED_INTIMIDATION_CAMERA               |
     * | FOLLOW_PED_IN_WATER_CAMERA                   |
     * | FOLLOW_PED_PRONE_CAMERA                      |
     * | FOLLOW_PED_ON_SEAT_CAMERA                    |
     * | FOLLOW_PED_HANGING_UPSIDE_DOWN_CAMERA        |
     * | FOLLOW_PED_ATTACHED_TO_ROPE_CAMERA           |
     * | CUSTOM_TRANSITION_AFTER_WARP_SKY_DIVE_CAMERA |
     * | FOLLOW_PED_ON_HORSE_CAMERA                   |
     * | FOLLOW_PED_ON_LOUNGER_CAMERA                 |
     *
     * Other camera hashes (names not found yet)
     *
     * ```cpp
     * // 0x5DBBFB6E
     * // 0xA38DB056
     * // 0x16B702A3
     * // 0x41D72A2E
     * ```
     * @param camName The name of the camera to use this update
     * @param easeTime The time in milliseconds to ease in the camera
     *
     * `SET_FOLLOW_PED_CAM_THIS_UPDATE` (0x44A113DD6FFC48D1)
     */
    static setFollowPedThisUpdate(camName: string, easeTime: number): boolean;
    /**
     * ```
     * NativeDB Introduced: v1365
     * ```
     * @param seatIndex See [IS_TURRET_SEAT](#\_0xE33FFA906CE74880)
     *
     * `SET_FOLLOW_TURRET_SEAT_CAM` (0x5C90CAB09951A12F)
     */
    static setFollowTurretSeat(seatIndex: number): void;
    /**
     * `SET_GAMEPLAY_COORD_HINT` (0xD51ADCD2D8BC0FB3)
     */
    static setGameplayCoordHint(coords: Vec3Like, duration: number, blendOutDuration: number, blendInDuration: number, unk: number): void;
    /**
     * ```
     * Sets gameplay camera to hash
     * ```
     *
     * ```
     * NativeDB Introduced: v1180
     * ```
     *
     * `SET_GAMEPLAY_CAM_HASH` (0x425A920FDB9A0DDA)
     */
    static setGameplayHash(camName: string): void;
    /**
     * `SET_GAMEPLAY_HINT_ANIM_CLOSEUP` (0xE3433EADAAF7EE40)
     */
    static setGameplayHintAnimCloseup(toggle: boolean): void;
    /**
     * `SET_GAMEPLAY_HINT_ANIM_OFFSETX` (0x5D7B620DAE436138)
     */
    static setGameplayHintAnimOffsetx(xOffset: number): void;
    /**
     * `SET_GAMEPLAY_HINT_ANIM_OFFSETY` (0xC92717EF615B6704)
     */
    static setGameplayHintAnimOffsety(yOffset: number): void;
    /**
     * `SET_GAMEPLAY_HINT_BASE_ORBIT_PITCH_OFFSET` (0xD1F8363DFAD03848)
     */
    static setGameplayHintBaseOrbitPitchOffset(value: number): void;
    /**
     * `SET_GAMEPLAY_HINT_FOLLOW_DISTANCE_SCALAR` (0xF8BDBF3D573049A1)
     */
    static setGameplayHintFollowDistanceScalar(value: number): void;
    /**
     * `SET_GAMEPLAY_HINT_FOV` (0x513403FB9C56211F)
     */
    static setGameplayHintFov(FOV: number): void;
    /**
     * `SET_GAMEPLAY_OBJECT_HINT` (0x83E87508A2CA2AC6)
     */
    static setGameplayObjectHint(p0: number, p1: number, p2: number, p3: number, p4: boolean, p5: number, p6: number, p7: number): void;
    /**
     * `SET_GAMEPLAY_CAM_RAW_PITCH` (0x759E13EBC1C15C5A)
     */
    static setGameplayRawPitch(pitch: number): void;
    /**
     * ```
     * Does nothing
     * ```
     *
     * ```
     * NativeDB Added Parameter 2: Any p1
     * ```
     *
     * `SET_GAMEPLAY_CAM_RAW_YAW` (0x103991D4A307D472)
     */
    static setGameplayRawYaw(yaw: number): void;
    /**
     * This native sets the camera's pitch (rotation on the x-axis).
     * @param angle the angle to rotate the camera by
     * @param scalingFactor always seems to be set to 1.0 in native calls
     *
     * `SET_GAMEPLAY_CAM_RELATIVE_PITCH` (0x6D0858B8EDFD2B7D)
     */
    static setGameplayRelativePitch(angle: number, scalingFactor: number): void;
    /**
     * `SET_GAMEPLAY_CAM_RELATIVE_ROTATION` (0x48608C3464F58AB4)
     */
    static setGameplayRelativeRotation(roll: number, pitch: number, yaw: number): void;
    /**
     * ```
     * Sets the amplitude for the gameplay (i.e. 3rd or 1st) camera to shake. Used in script "drunk_controller.ysc.c4" to simulate making the player drunk.
     * ```
     *
     * `SET_GAMEPLAY_CAM_SHAKE_AMPLITUDE` (0xA87E00932DB4D85D)
     */
    static setGameplayShakeAmplitude(amplitude: number): void;
    /**
     * ```
     * From b617 scripts:
     * CAM::_21E253A7F8DA5DFB("DINGHY");
     * CAM::_21E253A7F8DA5DFB("ISSI2");
     * CAM::_21E253A7F8DA5DFB("SPEEDO");
     * ```
     *
     * `SET_GAMEPLAY_CAM_VEHICLE_CAMERA` (0x21E253A7F8DA5DFB)
     */
    static setGameplayVehicleCamera(vehicleName: string): void;
    /**
     * ```
     * The native seems to only be called once.
     * The native is used as so,
     * CAM::SET_CAM_INHERIT_ROLL_VEHICLE(l_544, getElem(2, &l_525, 4));
     * In the exile1 script.
     * ```
     *
     * `SET_CAM_INHERIT_ROLL_VEHICLE` (0x45F1DE9C34B93AE6)
     */
    setInheritRollVehicle(p1: boolean): this;
    /**
     * `SET_CAM_MOTION_BLUR_STRENGTH` (0x6F0F77FBA9A8F2E6)
     */
    setMotionBlurStrength(strength: number): this;
    /**
     * @param transitionSpeed The speed of transition/interpolation to these new values
     * @param rotationOrder The order of rotation, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9)
     *
     * `SET_CAM_PARAMS` (0xBFD8727AEA3CCEBA)
     */
    setParams(pos: Vec3Like, rot: Vec3Like, fieldOfView: number, transitionSpeed: number, p9: number, p10: number, rotationOrder: RotationOrder | (number & {})): this;
    /**
     * Sets the rotation of the camera.
     * @param rot Rotation on
     * @param rotationOrder The order of rotation, see [`GET_ENTITY_ROTATION`](#\_0xAFBD61CC738D9EB9)
     *
     * `SET_CAM_ROT` (0x85973643155D0B07)
     */
    setRot(rot: Vec3Like, rotationOrder: RotationOrder | (number & {})): this;
    /**
     * `SET_CAM_SHAKE_AMPLITUDE` (0xD93DB43B82BC0D00)
     */
    setShakeAmplitude(amplitude: number): this;
    /**
     * ```
     * I named p1 as timeDuration as it is obvious. I'm assuming tho it is ran in ms(Milliseconds) as usual.
     * ```
     *
     * `SET_CAM_SPLINE_DURATION` (0x1381539FEE034CDA)
     */
    setSplineDuration(timeDuration: number): this;
    /**
     * `SET_CAM_SPLINE_NODE_EASE` (0x83B8201ED82A9A2D)
     */
    setSplineNodeEase(p1: number, p2: number, p3: number): this;
    /**
     * `SET_CAM_SPLINE_NODE_EXTRA_FLAGS` (0x7BF1A54AE67AC070)
     */
    setSplineNodeExtraFlags(p1: number, flags: number): this;
    /**
     * `SET_CAM_SPLINE_NODE_VELOCITY_SCALE` (0xA6385DEB180F319F)
     */
    setSplineNodeVelocityScale(p1: number, scale: number): this;
    /**
     * Sets the smoothing style for a DEFAULT_SPLINE_CAMERA
     * Ranges from 0 to 3 in rockstar scripts although there are actually 26
     *
     * ```
     * 0: No lead-in or lead-out smoothing
     * 1: Smooth lead-in
     * 2: Smooth lead-out
     * 3: Both lead-in and lead-out are smoothed
     * 4-6: Longer speed up, lead-in, lead-out, and both in order as above.
     * 6: see above, but missed a node in testing(?)
     * 7: Smoothed lead-in, longer smoothed lead-out
     * 8: Longer lead-in and lead-out than 6, didn't drop node
     * 9: Constant acceleration
     * 10: Constant deceleration. Dropped 2 nodes in testing.
     * 11: Same as 0
     * 12: 10 but slower lead-in, reaches end node less early
     * 13: Extremely close to 3, slightly longer lead-in/lead-out
     * 14: Constant acceleration, dropped last 2 nodes in testing and halted (?)
     * 15: Very similar to 10, did not drop any nodes.
     * 16: Long lead-in, dropped 2 nodes in testing, very long leadout.
     * 17: Constant acceleration, slower speed-up than 9
     * 18: Same as 17 is to 9, slightly longer lead-out, lingers at end node
     * 19: Very long lead in and out
     * 20: Very long, gradual lead-in acceleration at start, gets extremely fast
     * 21: Same as 20 but for constant deceleration
     * 22: 20 and 21 combined, long linger at end node. Dropped 2 nodes in testing
     * 23: Constant acceleration, doesn't complete path before it stops
     * 24: Same as 23 but with constant deceleration, but completes path
     * 25: 23 and 24 combined, insanely fast at middle.
     * 26: No noticable lead-in, misses last 2 nodes in testing
     * 27+: Alternates between 0 and 26
     * ```
     *
     * The above is documented and graphed at [Spline Cam Interp Graphs](https://docs.google.com/spreadsheets/d/1ejyiMcEYrhhQOL0mLe8664UN-vU4Oh-SBqQnVcKlFIk/edit?usp=sharing)
     *
     * ```
     *
     * Using 1-3 will result in misalignment from the passed durations for the spline nodes, the overall duration will remain but other nodes will be shortened if smoothing anything.
     *
     * Graph below demonstrates interpolation between 0-1000 and back 10 times.
     * [...]
     *
     * `SET_CAM_SPLINE_SMOOTHING_STYLE` (0xD1B0F412F109EA5D)
     */
    setSplineSmoothingStyle(smoothingStyle: number): this;
    /**
     * Override the camera work of the third-person camera to table game for current frame only.
     *
     * |                  HashKey                    |       Hash        |    Game         |
     * | :---------------------------------: | :-----------:| :-------------:  |
     * | `CASINO_LUCKY_WHEEL_CAMERA` |   `5891389`   |  Lucky Wheel    |
     * | `CASINO_SLOT_MACHINE_CAMERA` |  `518572876`  |     Slots       |
     * | `CASINO_ROULETTE_CAMERA` |   `71681063`  |    Roulette     |
     * | `CASINO_BLACKJACK_CAMERA` | `-2124244681` |    Blackjack    |
     * | `CASINO_POKER_CAMERA` | `-1938411241` |   Three Cards   |
     * | `CASINO_INSIDE_TRACK_CAMERA` | `1929822423` |   Inside Track    |
     * | `ARCADE_LOVE_PROFESSOR_P1_CAMERA` | `545868034` |   LoveProfessorP1   |
     * | `ARCADE_LOVE_PROFESSOR_P2_CAMERA` | `935304251` |   LoveProfessorP2   |
     * @param hash Hash for table game
     *
     * `SET_TABLE_GAMES_CAMERA_THIS_UPDATE` (0x79C0E43EB9B944E2)
     */
    static setTableGamesCameraThisUpdate(hash: number | string): boolean;
    /**
     * `SET_THIRD_PERSON_AIM_CAM_NEAR_CLIP_THIS_UPDATE` (0x42156508606DE65E)
     */
    static setThirdPersonAimNearClipThisUpdate(distance: number): void;
    /**
     * Needs to be called every tick to make the active camera use a high depth of field.\
     * The DoF can be customized using [`SET_CAM_NEAR_DOF`](#\_0x3FA4BF0A7AB7DE2C), [`SET_CAM_FAR_DOF`](#\_0xEDD91296CD01AEE0), [`SET_CAM_USE_SHALLOW_DOF_MODE`](#\_0x16A96863A17552BB), [`SET_CAM_DOF_STRENGTH`](#\_0x5EE29B4D7D5DF897) and other DoF related natives.
     *
     * ### Usage Example
     *
     * A usage example for this native can be found in the following native documentation: [`SET_CAM_DOF_STRENGTH`](#\_0x5EE29B4D7D5DF897).
     *
     * `SET_USE_HI_DOF` (0xA13B0222F3D94A94)
     */
    static setUseHiDof(): void;
    /**
     * ```
     * Only used in R* Script fm_mission_controller_2020
     * ```
     *
     * ```
     * NativeDB Introduced: v2699
     * ```
     *
     * `SET_USE_HI_DOF_IN_CUTSCENE` (0x731A880555DA3647)
     */
    static setUseHiDofInCutscene(): void;
    /**
     * Enables or disables the usage of a shallow DOF. Needs to be set to true to use [`SET_CAM_NEAR_DOF`](#\_0x3FA4BF0A7AB7DE2C), [`SET_CAM_FAR_DOF`](#\_0xEDD91296CD01AEE0), etc. Doesn't need to be called every tick.
     *
     * ### Usage Example
     *
     * A usage example for this native can be found in the following native documentation: [`SET_CAM_DOF_STRENGTH`](#\_0x5EE29B4D7D5DF897).
     * @param toggle Boolean if the camera should use a shallow depth of field or not
     *
     * `SET_CAM_USE_SHALLOW_DOF_MODE` (0x16A96863A17552BB)
     */
    setUseShallowDofMode(toggle: boolean): this;
    /**
     * @param context The view context; see [`_GET_CAM_ACTIVE_VIEW_MODE_CONTEXT`](#\_0x19CAFA3C87F7C2FF).
     * @param viewMode The view mode; see [`GET_FOLLOW_PED_CAM_VIEW_MODE`](#\_0x8D4D46230B2C353A).
     *
     * `SET_CAM_VIEW_MODE_FOR_CONTEXT` (0x2A2173E46DAECD12)
     */
    static setViewModeForContext(context: number, viewMode: number): void;
    /**
     * `SET_WIDESCREEN_BORDERS` (0xDCD4EA924F42D01A)
     */
    static setWidescreenBorders(p0: boolean, p1: number): void;
    /**
     * ```
     * Possible shake types (updated b617d):
     * DEATH_FAIL_IN_EFFECT_SHAKE
     * DRUNK_SHAKE
     * FAMILY5_DRUG_TRIP_SHAKE
     * HAND_SHAKE
     * JOLT_SHAKE
     * LARGE_EXPLOSION_SHAKE
     * MEDIUM_EXPLOSION_SHAKE
     * SMALL_EXPLOSION_SHAKE
     * ROAD_VIBRATION_SHAKE
     * SKY_DIVING_SHAKE
     * VIBRATE_SHAKE
     * ```
     *
     * `SHAKE_CAM` (0x6A25241C340D3822)
     */
    shake(type_: string, amplitude: number): this;
    /**
     * ```
     * p0 argument found in the b617d scripts: "DRUNK_SHAKE"
     * ```
     *
     * `SHAKE_CINEMATIC_CAM` (0xDCE214D9ED58F3CF)
     */
    static shakeCinematic(p0: string, p1: number): void;
    /**
     * ```
     * Possible shake types (updated b617d):
     * DEATH_FAIL_IN_EFFECT_SHAKE
     * DRUNK_SHAKE
     * FAMILY5_DRUG_TRIP_SHAKE
     * HAND_SHAKE
     * JOLT_SHAKE
     * LARGE_EXPLOSION_SHAKE
     * MEDIUM_EXPLOSION_SHAKE
     * SMALL_EXPLOSION_SHAKE
     * ROAD_VIBRATION_SHAKE
     * SKY_DIVING_SHAKE
     * VIBRATE_SHAKE
     * ```
     *
     * `SHAKE_GAMEPLAY_CAM` (0xFD55E49555E017CF)
     */
    static shakeGameplay(shakeName: string, intensity: number): void;
    /**
     * ```
     * CAM::SHAKE_SCRIPT_GLOBAL("HAND_SHAKE", 0.2);
     * ```
     *
     * `SHAKE_SCRIPT_GLOBAL` (0xF4C8CF9E353AFECA)
     */
    static shakeScriptGlobal(p0: string, p1: number): void;
    /**
     * `GET_CAM_SPLINE_NODE_INDEX` (0xB22B17DF858716A6)
     */
    get splineNodeIndex(): number;
    /**
     * ```
     * I'm pretty sure the parameter is the camera as usual, but I am not certain so I'm going to leave it as is.
     * ```
     *
     * `GET_CAM_SPLINE_NODE_PHASE` (0xD9D0E694C8282C96)
     */
    get splineNodePhase(): number;
    /**
     * ```
     * Can use this with SET_CAM_SPLINE_PHASE to set the float it this native returns.
     * (returns 1.0f when no nodes has been added, reached end of non existing spline)
     * ```
     *
     * `GET_CAM_SPLINE_PHASE` (0xB5349E36C546509A)
     */
    get splinePhase(): number;
    /**
     * `SET_CAM_SPLINE_PHASE` (0x242B5874F0A4E052)
     */
    set splinePhase(p1: number);
    /**
     * `STOP_CINEMATIC_CAM_SHAKING` (0x2238E588E588A6D7)
     */
    static stopCinematicShaking(p0: boolean): void;
    /**
     * `STOP_CINEMATIC_SHOT` (0x7660C6E75D3A078E)
     */
    static stopCinematicShot(p0: number | string): void;
    /**
     * `STOP_CUTSCENE_CAM_SHAKING` (0xDB629FFD9285FA06)
     */
    static stopCutsceneShaking(): void;
    /**
     * Terminates the current gameplay hint camera, with an option for immediate cessation or a gradual fade out.
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param bStopImmediately Specifies whether the gameplay hint camera should stop instantly `true` or gradually transition out `false`.
     *
     * `STOP_GAMEPLAY_HINT` (0xF46C581C61718916)
     */
    static stopGameplayHint(bStopImmediately: boolean): void;
    /**
     * @param bStopImmediately Should the shake stop this frame.
     *
     * `STOP_GAMEPLAY_CAM_SHAKING` (0x0EF93E9F3D08C178)
     */
    static stopGameplayShaking(bStopImmediately: boolean): void;
    /**
     * `STOP_CAM_POINTING` (0xF33AB75780BA57DE)
     */
    stopPointing(): this;
    /**
     * Instructs the game engine to stop rendering scripted cameras and transition back to the gameplay camera, optionally applying custom blending and rendering options.
     *
     * ```cpp
     * enum eRenderingOptionFlags {
     *     RO_NO_OPTIONS = 0,
     *     RO_STOP_RENDERING_OPTION_WHEN_PLAYER_EXITS_INTO_COVER = 1
     * };
     * ```
     *
     * ```cpp
     * enum eCamSplineSmoothingFlags {
     * 	// No smoothing just moves at a constant rate
     * 	CAM_SPLINE_NO_SMOOTH = 0,
     * 	// Decelerates when approaching a node
     * 	CAM_SPLINE_SLOW_IN_SMOOTH = 1,
     * 	// Accelerates slowly when leaving a node
     * 	CAM_SPLINE_SLOW_OUT_SMOOTH = 2,
     * 	// Decelerates when approaching a node and accelerates slowly when leaving a node
     * 	CAM_SPLINE_SLOW_IN_OUT_SMOOTH = 3,
     * 	CAM_SPLINE_VERY_SLOW_IN = 4,
     * 	CAM_SPLINE_VERY_SLOW_OUT = 5,
     * 	CAM_SPLINE_VERY_SLOW_IN_SLOW_OUT = 6,
     * 	CAM_SPLINE_SLOW_IN_VERY_SLOW_OUT = 7,
     * 	CAM_SPLINE_VERY_SLOW_IN_VERY_SLOW_OUT = 8,
     * 	CAM_SPLINE_EASE_IN = 9,
     * 	CAM_SPLINE_EASE_OUT = 10,
     * 	CAM_SPLINE_QUADRATIC_EASE_IN = 11,
     * 	CAM_SPLINE_QUADRATIC_EASE_OUT = 12,
     * 	CAM_SPLINE_QUADRATIC_EASE_IN_OUT = 13,
     * 	CAM_SPLINE_CUBIC_EASE_IN = 14,
     * 	CAM_SPLINE_CUBIC_EASE_OUT = 15,
     * 	CAM_SPLINE_CUBIC_EASE_IN_OUT = 16,
     * 	CAM_SPLINE_QUARTIC_EASE_IN = 17,
     * 	CAM_SPLINE_QUARTIC_EASE_OUT = 18,
     * 	CAM_SPLINE_QUARTIC_EASE_IN_OUT = 19,
     * 	CAM_SPLINE_QUINTIC_EASE_IN = 20,
     * 	CAM_SPLINE_QUINTIC_EASE_OUT = 21,
     * 	CAM_SPLINE_QUINTIC_EASE_IN_OUT = 22,
     * 	CAM_SPLINE_CIRCULAR_EASE_IN = 23,
     * 	CAM_SPLINE_CIRCULAR_EASE_OUT = 24,
     * [...]
     * @param bShouldApplyAcrossAllThreads If `true`, ensures that the rendering stop request is enforced regardless of other script threads that might still expect rendering to be active. Use with caution to avoid conflicts.
     * @param distanceToBlend Specifies the distance over which the camera should blend from the scripted camera back to the gameplay camera. A value of `0.0` uses the game's default blending distance.
     * @param blendType An integer representing `eCamSplineSmoothingFlags` to determine the smoothness of the camera transition. Common values include `CAM_SPLINE_SLOW_IN_OUT_SMOOTH` among others, defining the easing of the blend.
     *
     * `STOP_RENDERING_SCRIPT_CAMS_USING_CATCH_UP` (0xC819F3CBB62BF692)
     */
    static stopRenderingScriptCamsUsingCatchUp(bShouldApplyAcrossAllThreads: boolean, distanceToBlend: number, blendType: CamSplineSmoothingFlags | (number & {})): void;
    /**
     * Stops the currently active global camera shake that was initiated by a script. You can check if a global camera shake is active using [IS_SCRIPT_GLOBAL_SHAKING](#\_0xC912AF078AF19212).
     *
     * ```
     * NativeDB Introduced: v323
     * ```
     * @param bStopImmediately A boolean indicating whether the camera shake should stop instantly (TRUE) or gradually fade out (FALSE).
     *
     * `STOP_SCRIPT_GLOBAL_SHAKING` (0x1C9D7949FA533490)
     */
    static stopScriptGlobalShaking(bStopImmediately: boolean): void;
    /**
     * `STOP_CAM_SHAKING` (0xBDECF64367884AC3)
     */
    stopShaking(p1: boolean): this;
    /**
     * Sets the ambient ped & vehicle population spawning origin to be based around the active scripted camera for this frame
     * This will prevent vehicles from being created close to the camera and/or on-screen
     *
     * `USE_SCRIPT_CAM_FOR_AMBIENT_POPULATION_ORIGIN_THIS_FRAME` (0x271401846BD26E92)
     */
    static useScriptForAmbientPopulationOriginThisFrame(vehicles: boolean, peds: boolean): void;
    /**
     * Applies a predefined set of vehicle camera settings optimized for capturing stunts, effective for the current game update/frame.
     *
     * ```
     * NativeDB Introduced: v791
     * ```
     *
     * `USE_VEHICLE_CAM_STUNT_SETTINGS_THIS_UPDATE` (0x6493CF69859B116A)
     */
    static useVehicleStuntSettingsThisUpdate(): void;
    /** Creates a scripted camera; it is rendered unless `render` is false. */
    static create(options: CamCreateOptions): Cam | undefined;
    /** A scripted camera shows nothing until RENDER_SCRIPT_CAMS(true): `render()` shows this one, `render(false)` goes back to the gameplay camera. */
    render(on?: boolean, ease?: boolean, easeTime?: number): this;
    /** Blends from this camera to `to` and returns `to`. Defaults: 1000 ms, ease 1, 1. */
    blendTo(to: Cam, duration?: number, easeLocation?: number, easeRotation?: number): Cam;
    /** Destroys the camera; stops rendering first only when this camera is on screen (a blend target, or another resource's camera, keeps rendering). */
    destroy(ease?: boolean, easeTime?: number): void;
    /** Fades the screen to black and resolves once it is. Default 500 ms. */
    static fadeOutAsync(duration?: number): Promise<void>;
    /** Fades the screen back in and resolves once it is. Default 500 ms. */
    static fadeInAsync(duration?: number): Promise<void>;
}
