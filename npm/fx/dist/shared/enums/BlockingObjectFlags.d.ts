export declare const BlockingObjectFlags: Readonly<{
    /** Default Flag */
    readonly BLOCKING_OBJECT_DEFAULT: 0;
    /** Blocking object will block wander paths */
    readonly BLOCKING_OBJECT_WANDERPATH: 1;
    /** Blocking object will block (regular) shortest-paths */
    readonly BLOCKING_OBJECT_SHORTESTPATH: 2;
    /** Blocking object will block flee paths */
    readonly BLOCKING_OBJECT_FLEEPATH: 4;
    /** Blocking object will block all paths */
    readonly BLOCKING_OBJECT_ALLPATHS: 7;
}>;
export type BlockingObjectFlags = (typeof BlockingObjectFlags)[keyof typeof BlockingObjectFlags];
