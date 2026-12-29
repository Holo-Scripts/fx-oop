export interface DiscordButton {
    label: string;
    /** `fivem://connect/...` or `https://...`. */
    url: string;
}
/** Rich presence of the player on Discord. The images are assets of the Discord application `appId`. */
export interface DiscordPresence {
    /** Discord application id. */
    appId?: string;
    /** Line under the game name. */
    text?: string;
    largeImage?: string;
    /** Hover text of the large image. */
    largeText?: string;
    smallImage?: string;
    /** Hover text of the small image. */
    smallText?: string;
    /** At most 2. */
    buttons?: DiscordButton[];
}
export declare class Discord {
    private constructor();
    /** What this resource set, undefined before. Assign an object to show it (missing fields are cleared), undefined to clear it. */
    static get presence(): DiscordPresence | undefined;
    static set presence(p: DiscordPresence | undefined);
}
