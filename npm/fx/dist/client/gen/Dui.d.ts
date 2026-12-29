import { Handle } from "../../shared/handle.js";
export declare class Dui extends Handle {
    static of(h: number): Dui | undefined;
    static is(v: unknown): v is Dui;
    toString(): string;
    /**
     * Creates a DUI browser. This can be used to draw on a runtime texture using CREATE_RUNTIME_TEXTURE_FROM_DUI_HANDLE.
     * @param url The initial URL to load in the browser.
     * @param width The width of the backing surface.
     * @param height The height of the backing surface.
     *
     * `CREATE_DUI` (0x23EAF899)
     */
    static createNative(url: string, width: number, height: number): Dui | undefined;
    /**
     * Destroys a DUI browser.
     *
     * `DESTROY_DUI` (0xA085CB10)
     */
    destroy(): void;
    /**
     * Returns the NUI window handle for a specified DUI browser object.
     *
     * `GET_DUI_HANDLE` (0x1655D41D)
     */
    get duiHandle(): string;
    /**
     * Returns whether or not a browser is created for a specified DUI browser object.
     *
     * `IS_DUI_AVAILABLE` (0x7AAC3B4C)
     */
    get isAvailable(): boolean;
    /**
     * Sends a message to the specific DUI root page. This is similar to SEND_NUI_MESSAGE.
     * @param jsonString The message, encoded as JSON.
     *
     * `SEND_DUI_MESSAGE` (0xCD380DA9)
     */
    sendMessage(jsonString: string): this;
    /**
     * Injects a 'mouse down' event for a DUI object. Coordinates are expected to be set using SEND_DUI_MOUSE_MOVE.
     * @param button Either `'left'`, `'middle'` or `'right'`.
     *
     * `SEND_DUI_MOUSE_DOWN` (0x5D01F191)
     */
    sendMouseDown(button: string): this;
    /**
     * Injects a 'mouse move' event for a DUI object. Coordinates are in browser space.
     * @param x The mouse X position.
     * @param y The mouse Y position.
     *
     * `SEND_DUI_MOUSE_MOVE` (0xD9D7A0AA)
     */
    sendMouseMove(x: number, y: number): this;
    /**
     * Injects a 'mouse up' event for a DUI object. Coordinates are expected to be set using SEND_DUI_MOUSE_MOVE.
     * @param button Either `'left'`, `'middle'` or `'right'`.
     *
     * `SEND_DUI_MOUSE_UP` (0x1D735B93)
     */
    sendMouseUp(button: string): this;
    /**
     * Injects a 'mouse wheel' event for a DUI object.
     * @param deltaY The wheel Y delta.
     * @param deltaX The wheel X delta.
     *
     * `SEND_DUI_MOUSE_WHEEL` (0x2D62133A)
     */
    sendMouseWheel(deltaY: number, deltaX: number): this;
    /**
     * Navigates the specified DUI browser to a different URL.
     * @param url The new URL.
     *
     * `SET_DUI_URL` (0xF761D9F3)
     */
    setUrl(url: string): this;
    /** Creates a DUI browser (width / height > 0; file:// URLs are rejected). Destroy it with `destroy()` (DUIs are also destroyed when the resource stops). */
    static create(url: string, width: number, height: number): Dui | undefined;
    /** Runtime texture showing the DUI (created once; the TXD is shared by the resource, texture names are unique). */
    texture(): [txdName: string, textureName: string];
    /** Resolves with the Dui once its browser host exists (IS_DUI_AVAILABLE). */
    whenAvailableAsync(timeoutMs?: number): Promise<this>;
}
