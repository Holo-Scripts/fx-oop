export declare const FollowPointRouteMode: Readonly<{
    readonly TICKET_SINGLE: 0;
    readonly TICKET_RETURN: 1;
    readonly TICKET_SEASON: 2;
    readonly TICKET_LOOP: 3;
}>;
export type FollowPointRouteMode = (typeof FollowPointRouteMode)[keyof typeof FollowPointRouteMode];
