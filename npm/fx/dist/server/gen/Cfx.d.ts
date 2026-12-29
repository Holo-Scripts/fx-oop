import type { Vec3Like } from "../../shared/vector3.js";
export declare class Cfx {
    private constructor();
    /**
     * Adds a listener for Console Variable changes.
     *
     * The function called expects to match the following signature:
     *
     * ```ts
     * function ConVarChangeListener(conVarName: string, reserved: any);
     * ```
     *
     * *   **conVarName**: The ConVar that changed.
     * *   **reserved**: Currently unused.
     * @param conVarFilter The Console Variable to listen for, this can be a pattern like "test:\*", or null for any
     * @param handler The handler function.
     *
     * `ADD_CONVAR_CHANGE_LISTENER` (0xAB7F7241)
     */
    static addConvarChangeListener(conVarFilter: string, handler: (...args: never[]) => unknown): number;
    /**
     * Adds a handler for changes to a state bag.
     *
     * The function called expects to match the following signature:
     *
     * ```ts
     * function StateBagChangeHandler(bagName: string, key: string, value: any, reserved: number, replicated: boolean);
     * ```
     *
     * *   **bagName**: The internal bag ID for the state bag which changed. This is usually `player:Source`, `entity:NetID`
     *     or `localEntity:Handle`.
     * *   **key**: The changed key.
     * *   **value**: The new value stored at key. The old value is still stored in the state bag at the time this callback executes.
     * *   **reserved**: Currently unused.
     * *   **replicated**: Whether the set is meant to be replicated.
     *
     * At this time, the change handler can't opt to reject changes.
     *
     * If bagName refers to an entity, use [GET_ENTITY_FROM_STATE_BAG_NAME](#\_0x4BDF1867) to get the entity handle
     * If bagName refers to a player, use [GET_PLAYER_FROM_STATE_BAG_NAME](#\_0xA56135E0) to get the player handle
     * @param keyFilter The key to check for, or null for no filter.
     * @param bagFilter The bag ID to check for such as `entity:65535`, or null for no filter.
     * @param handler The handler function.
     *
     * `ADD_STATE_BAG_CHANGE_HANDLER` (0x5BA35AAF)
     */
    static addStateBagChangeHandler(keyFilter: string, bagFilter: string, handler: (...args: never[]) => unknown): number;
    /**
     * Returns all object handles known to the server.
     * The data returned adheres to the following layout:
     *
     * ```
     * [127, 42, 13, 37]
     * ```
     *
     * `GET_ALL_OBJECTS` (0x6886C3FE)
     */
    static get allObjects(): unknown;
    /**
     * Returns all peds handles known to the server.
     * The data returned adheres to the following layout:
     *
     * ```
     * [127, 42, 13, 37]
     * ```
     *
     * `GET_ALL_PEDS` (0xB8584FEF)
     */
    static get allPeds(): unknown;
    /**
     * Returns all vehicle handles known to the server.
     * The data returned adheres to the following layout:
     *
     * ```
     * [127, 42, 13, 37]
     * ```
     *
     * `GET_ALL_VEHICLES` (0x332169F5)
     */
    static get allVehicles(): unknown;
    /**
     * Cancels the currently executing event.
     *
     * `CANCEL_EVENT` (0xFA29D35D)
     */
    static cancelEvent(): void;
    /**
     * Returns the current console output buffer.
     *
     * `GET_CONSOLE_BUFFER` (0xE57429FA)
     */
    static get consoleBuffer(): string;
    /**
     * Returns the name of the currently executing resource.
     *
     * `GET_CURRENT_RESOURCE_NAME` (0xE5E9EBBB)
     */
    static get currentResourceName(): string;
    /**
     * `DELETE_FUNCTION_REFERENCE` (0x1E86F206)
     */
    static deleteFunctionReference(referenceIdentity: string): void;
    /**
     * @param key The key to delete
     *
     * `DELETE_RESOURCE_KVP` (0x7389B5DF)
     */
    static deleteResourceKvp(key: string): void;
    /**
     * Nonsynchronous [DELETE_RESOURCE_KVP](#\_0x7389B5DF) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to delete
     *
     * `DELETE_RESOURCE_KVP_NO_SYNC` (0x4152C90)
     */
    static deleteResourceKvpNoSync(key: string): void;
    /**
     * `DUPLICATE_FUNCTION_REFERENCE` (0xF4E2079D)
     */
    static duplicateFunctionReference(referenceIdentity: string): string;
    /**
     * `ENABLE_ENHANCED_HOST_SUPPORT` (0xF97B1C93)
     */
    static enableEnhancedHostSupport(enabled: boolean): void;
    /**
     * @param handle The KVP find handle returned from [START_FIND_KVP](#\_0xDD379006)
     *
     * `END_FIND_KVP` (0xB3210203)
     */
    static endFindKvp(handle: number): void;
    /**
     * Depending on your use case you may need to use `add_acl resource.<your_resource_name> command.<command_name> allow` to use this native in your resource.
     *
     * `EXECUTE_COMMAND` (0x561C060B)
     */
    static executeCommand(commandString: string): void;
    /**
     * @param handle The KVP find handle returned from [START_FIND_KVP](#\_0xDD379006)
     *
     * `FIND_KVP` (0xBD7BEBC5)
     */
    static findKvp(handle: number): string;
    /**
     * `FLAG_SERVER_AS_PRIVATE` (0x13B6855D)
     */
    static flagServerAsPrivate(private_: boolean): void;
    /**
     * Nonsynchronous operations will not wait for a disk/filesystem flush before returning from a write or delete call. They will be much faster than their synchronous counterparts (e.g., bulk operations), however, a system crash may lose the data to some recent operations.
     *
     * This native ensures all `_NO_SYNC` operations are synchronized with the disk/filesystem.
     *
     * `FLUSH_RESOURCE_KVP` (0xE27C97A0)
     */
    static flushResourceKvp(): void;
    /**
     * An internal function for converting a stack trace object to a string.
     *
     * `FORMAT_STACK_TRACE` (0xD70C3BCA)
     */
    static formatStackTrace(traceData: unknown): string;
    /**
     * Returns the internal build number of the current game being executed.
     *
     * Possible values:
     *
     * *   FiveM
     *     *   1604
     *     *   2060
     *     *   2189
     *     *   2372
     *     *   2545
     *     *   2612
     *     *   2699
     *     *   2802
     *     *   2944
     *     *   3095
     *     *   3258
     *     *   3323
     *     *   3407
     *     *   3570
     *     *   3751
     *     *   3788
     * *   RedM
     *     *   1311
     *     *   1355
     *     *   1436
     *     *   1491
     * *   LibertyM
     *     *   43
     * *   FXServer
     *     *   0
     *
     * `GET_GAME_BUILD_NUMBER` (0x804B9F7B)
     */
    static get gameBuildNumber(): number;
    /**
     * Returns the current game being executed.
     *
     * Possible values:
     *
     * | Return value | Meaning                        |
     * | ------------ | ------------------------------ |
     * | `fxserver`   | Server-side code ('Duplicity') |
     * | `fivem`      | FiveM for GTA V                |
     * | `libertym`   | LibertyM for GTA IV            |
     * | `redm`       | RedM for Red Dead Redemption 2 |
     *
     * `GET_GAME_NAME` (0xE8EAA18B)
     */
    static get gameName(): string;
    /**
     * Gets the current game timer in milliseconds.
     *
     * `GET_GAME_TIMER` (0xA4EA0691)
     */
    static get gameTimer(): number;
    /**
     * Can be used to get a console variable of type `char*`, for example a string.
     * @param varName The console variable to look up.
     * @param default_ The default value to set if none is found.
     *
     * `GET_CONVAR` (0x6CCD2564)
     */
    static getConvar(varName: string, default_: string): string;
    /**
     * Can be used to get a console variable casted back to `bool`.
     * @param varName The console variable to look up.
     * @param defaultValue The default value to set if none is found.
     *
     * `GET_CONVAR_BOOL` (0x7E8EBFE5)
     */
    static getConvarBool(varName: string, defaultValue: boolean): boolean;
    /**
     * This will have floating point inaccuracy.
     * @param varName The console variable to get
     * @param defaultValue The default value to set, if none are found.
     *
     * `GET_CONVAR_FLOAT` (0x9E666D)
     */
    static getConvarFloat(varName: string, defaultValue: number): number;
    /**
     * Can be used to get a console variable casted back to `int` (an integer value).
     * @param varName The console variable to look up.
     * @param default_ The default value to set if none is found (variable not set using [SET_CONVAR](#\_0x341B16D2), or not accessible).
     *
     * `GET_CONVAR_INT` (0x935C0AB2)
     */
    static getConvarInt(varName: string, default_: number): number;
    /**
     * ### Supported types
     *
     * *   \[1] : Peds (including animals) and players.
     * *   \[2] : Vehicles.
     * *   \[3] : Objects (props), doors, and projectiles.
     *
     * ### Coordinates need to be send unpacked (x,y,z)
     *
     * ```lua
     *
     * -- Define the allowed model hashes
     * local allowedModelHashes = { GetHashKey("p_crate03x"), GetHashKey("p_crate22x") }
     *
     * -- Get the player's current coordinates
     * local playerCoords = GetEntityCoords(PlayerPedId())
     *
     * -- Retrieve all entities of type Object (type 3) within a radius of 10.0 units
     * -- that match the allowed model hashes
     * -- and sort output entities by distance
     * local entities = GetEntitiesInRadius(playerCoords.x, playerCoords.y, playerCoords.z, 10.0, 3, true, allowedModelHashes)
     *
     * -- Iterate through the list of entities and print their ids
     * for i = 1, #entities do
     *     local entity = entities[i]
     *     print(entity)
     * end
     *
     * ```
     * @param coords The coordinate.
     * @param radius Max distance from coordinate to entity
     * @param entityType Entity types see list below
     * @param sortByDistance Sort output entites by distance from nearest to farthest
     * @param models List of allowed models its also optional
     *
     * `GET_ENTITIES_IN_RADIUS` (0xDFFBA12F)
     */
    static getEntitiesInRadius(coords: Vec3Like, radius: number, entityType: number, sortByDistance: boolean, models: unknown): unknown;
    /**
     * Returns a list of entity handles (script GUID) for all entities in the specified pool - the data returned is an array as
     * follows:
     *
     * ```json
     * [ 770, 1026, 1282, 1538, 1794, 2050, 2306, 2562, 2818, 3074, 3330, 3586, 3842, 4098, 4354, 4610, ...]
     * ```
     *
     * ### Supported pools
     *
     * *   `CPed`: Peds (including animals) and players.
     * *   `CObject`: Objects (props), doors, and projectiles.
     * *   `CNetObject`: Networked objects
     * *   `CVehicle`: Vehicles.
     * *   `CPickup`: Pickups.
     * @param poolName The pool name to get a list of entities from.
     *
     * `GET_GAME_POOL` (0x2B9D4F50)
     */
    static getGamePool(poolName: string): unknown;
    /**
     * This native converts the passed string to a hash.
     *
     * `GET_HASH_KEY` (0x98EFF6F1)
     */
    static getHashKey(model: string): number;
    /**
     * Gets the amount of metadata values with the specified key existing in the specified resource's manifest.
     * See also: [Resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/)
     * @param resourceName The resource name.
     * @param metadataKey The key to look up in the resource manifest.
     *
     * `GET_NUM_RESOURCE_METADATA` (0x776E864)
     */
    static getNumResourceMetadata(resourceName: string, metadataKey: string): number;
    /**
     * `GET_PASSWORD_HASH` (0x23473EA4)
     */
    static getPasswordHash(password: string): string;
    /**
     * `GET_PLAYER_FROM_INDEX` (0xC8A9CE08)
     */
    static getPlayerFromIndex(index: number): string;
    /**
     * On the server this will return the players source, on the client it will return the player handle.
     * @param bagName An internal state bag ID from the argument to a state bag change handler.
     *
     * `GET_PLAYER_FROM_STATE_BAG_NAME` (0xA56135E0)
     */
    static getPlayerFromStateBagName(bagName: string): number;
    /**
     * @param findIndex The index of the resource (starting at 0)
     *
     * `GET_RESOURCE_BY_FIND_INDEX` (0x387246B7)
     */
    static getResourceByFindIndex(findIndex: number): string;
    /**
     * Returns all commands registered by the specified resource.
     * The data returned adheres to the following layout:
     *
     * ```
     * [
     * {
     * "name": "cmdlist",
     * "resource": "example_resource",
     * "arity" = -1,
     * },
     * {
     * "name": "command1"
     * "resource": "example_resource2",
     * "arity" = -1,
     * }
     * ]
     * ```
     *
     * `GET_RESOURCE_COMMANDS` (0x97628584)
     */
    static getResourceCommands(resource: string): unknown;
    /**
     * A getter for [SET_RESOURCE_KVP_FLOAT](#\_0x9ADD2938).
     * @param key The key to fetch
     *
     * `GET_RESOURCE_KVP_FLOAT` (0x35BDCEEA)
     */
    static getResourceKvpFloat(key: string): number;
    /**
     * A getter for [SET_RESOURCE_KVP_INT](#\_0x6A2B1E8).
     * @param key The key to fetch
     *
     * `GET_RESOURCE_KVP_INT` (0x557B586A)
     */
    static getResourceKvpInt(key: string): number;
    /**
     * A getter for [SET_RESOURCE_KVP](#\_0x21C7A35B).
     * @param key The key to fetch
     *
     * `GET_RESOURCE_KVP_STRING` (0x5240DA5A)
     */
    static getResourceKvpString(key: string): string;
    /**
     * Gets the metadata value at a specified key/index from a resource's manifest.
     * See also: [Resource manifest](https://docs.fivem.net/docs/scripting-reference/resource-manifest/)
     * @param resourceName The resource name.
     * @param metadataKey The key in the resource manifest.
     * @param index The value index, in a range from \[0..GET_NUM_RESOURCE_METDATA-1].
     *
     * `GET_RESOURCE_METADATA` (0x964BAB1D)
     */
    static getResourceMetadata(resourceName: string, metadataKey: string, index: number): string;
    /**
     * Returns the physical on-disk path of the specified resource.
     * @param resourceName The name of the resource.
     *
     * `GET_RESOURCE_PATH` (0x61DCF017)
     */
    static getResourcePath(resourceName: string): string;
    /**
     * Returns the current state of the specified resource.
     * @param resourceName The name of the resource.
     *
     * `GET_RESOURCE_STATE` (0x4039B485)
     */
    static getResourceState(resourceName: string): string;
    /**
     * @param bagName The name of the bag.
     *
     * `GET_STATE_BAG_KEYS` (0x78D864C7)
     */
    static getStateBagKeys(bagName: string): unknown;
    /**
     * Returns the value of a state bag key.
     *
     * `GET_STATE_BAG_VALUE` (0x637F4C75)
     */
    static getStateBagValue(bagName: string, key: string): unknown;
    /**
     * `GET_HOST_ID` (0x5F70F5A3)
     */
    static get hostId(): string;
    /**
     * `GET_INSTANCE_ID` (0x9F1C4383)
     */
    static get instanceId(): number;
    /**
     * `GET_INVOKING_RESOURCE` (0x4D52FE5B)
     */
    static get invokingResource(): string | undefined;
    /**
     * `IS_ACE_ALLOWED` (0x7EBB9929)
     */
    static isAceAllowed(object: string): boolean;
    /**
     * Gets whether or not this is the CitizenFX server.
     *
     * `IS_DUPLICITY_VERSION` (0xCF24C52E)
     */
    static get isDuplicityVersion(): boolean;
    /**
     * `IS_PRINCIPAL_ACE_ALLOWED` (0x37CF52CE)
     */
    static isPrincipalAceAllowed(principal: string, object: string): boolean;
    /**
     * Reads the contents of a text file in a specified resource.
     * If executed on the client, this file has to be included in `files` in the resource manifest.
     * Example: `local data = LoadResourceFile("devtools", "data.json")`
     * @param resourceName The resource name.
     * @param fileName The file in the resource.
     *
     * `LOAD_RESOURCE_FILE` (0x76A9EE1F)
     */
    static loadResourceFile(resourceName: string, fileName: string): string;
    /**
     * `GET_NUM_PLAYER_INDICES` (0x63D13184)
     */
    static get numPlayerIndices(): number;
    /**
     * `GET_NUM_RESOURCES` (0x863F27B)
     */
    static get numResources(): number;
    /**
     * `PERFORM_HTTP_REQUEST_INTERNAL` (0x8E8CC653)
     */
    static performHttpRequestInternal(requestData: string, requestDataLength: number): number;
    /**
     * `PERFORM_HTTP_REQUEST_INTERNAL_EX` (0x6B171E87)
     */
    static performHttpRequestInternalEx(requestData: unknown): number;
    /**
     * Prints 'structured trace' data to the server `file descriptor 3` channel. This is not generally useful outside of
     * server monitoring utilities.
     * @param jsonString JSON data to submit as `payload` in the `script_structured_trace` event.
     *
     * `PRINT_STRUCTURED_TRACE` (0x90892DED)
     */
    static printStructuredTrace(jsonString: string): void;
    /**
     * Scope entry for profiler.
     * @param scopeName Scope name.
     *
     * `PROFILER_ENTER_SCOPE` (0xC795A4A9)
     */
    static profilerEnterScope(scopeName: string): void;
    /**
     * Scope exit for profiler.
     *
     * `PROFILER_EXIT_SCOPE` (0xB39CA35C)
     */
    static profilerExitScope(): void;
    /**
     * Returns true if the profiler is active.
     *
     * `PROFILER_IS_RECORDING` (0xF8B7D7BB)
     */
    static profilerIsRecording(): boolean;
    /**
     * Registered commands can be executed by entering them in the client console (this works for client side and server side registered commands). Or by entering them in the server console/through an RCON client (only works for server side registered commands). Or if you use a supported chat resource, like the default one provided in the cfx-server-data repository, then you can enter the command in chat by prefixing it with a `/`.
     *
     * Commands registered using this function can also be executed by resources, using the [`ExecuteCommand` native](#\_0x561C060B).
     *
     * The restricted bool is not used on the client side. Permissions can only be checked on the server side, so if you want to limit your command with an ace permission automatically, make it a server command (by registering it in a server script).
     *
     * **Example result**:
     *
     * ![](https://i.imgur.com/TaCnG09.png)
     * @param commandName The command you want to register.
     * @param handler A handler function that gets called whenever the command is executed.
     * @param restricted If this is a server command and you set this to true, then players will need the command.yourCommandName ace permission to execute this command.
     *
     * `REGISTER_COMMAND` (0x5FA79B0F)
     */
    static registerCommand(commandName: string, handler: (...args: never[]) => unknown, restricted: boolean): void;
    /**
     * Registers a listener for console output messages.
     * @param listener A function of `(channel: string, message: string) => void`. The message might contain `\n`.
     *
     * `REGISTER_CONSOLE_LISTENER` (0x281B5448)
     */
    static registerConsoleListener(listener: (...args: never[]) => unknown): void;
    /**
     * Returns all commands that are registered in the command system.
     * The data returned adheres to the following layout:
     *
     * ```
     * [
     * {
     * "name": "cmdlist",
     * "resource": "resource",
     * "arity" = -1,
     * },
     * {
     * "name": "command1"
     * "resource": "resource_2",
     * "arity" = -1,
     * }
     * ]
     * ```
     *
     * `GET_REGISTERED_COMMANDS` (0xD4BEF069)
     */
    static get registeredCommands(): unknown;
    /**
     * An internal function which allows the current resource's HLL script runtimes to receive state for the specified event.
     * @param eventName An event name, or "\*" to disable HLL event filtering for this resource.
     *
     * `REGISTER_RESOURCE_AS_EVENT_HANDLER` (0xD233A168)
     */
    static registerResourceAsEventHandler(eventName: string): void;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Registers a cached resource asset with the resource system, similar to the automatic scanning of the `stream/` folder.
     * @param resourceName The resource to add the asset to.
     * @param fileName A file name in the resource.
     *
     * `REGISTER_RESOURCE_ASSET` (0x9862B266)
     */
    static registerResourceAsset(resourceName: string, fileName: string): string;
    /**
     * Registers a build task factory for resources.
     * The function should return an object (msgpack map) with the following fields:
     *
     * ```
     * {
     * // returns whether the specific resource should be built
     * shouldBuild = func(resourceName: string): bool,
     *
     * // asynchronously start building the specific resource.
     * // call cb when completed
     * build = func(resourceName: string, cb: func(success: bool, status: string): void): void
     * }
     * ```
     * @param factoryId The identifier for the build task.
     * @param factoryFn The factory function.
     *
     * `REGISTER_RESOURCE_BUILD_TASK_FACTORY` (0x285B43CA)
     */
    static registerResourceBuildTaskFactory(factoryId: string, factoryFn: (...args: never[]) => unknown): void;
    /**
     * @param cookie The cookie returned from [ADD_CONVAR_CHANGE_LISTENER](#\_0xAB7F7241)
     *
     * `REMOVE_CONVAR_CHANGE_LISTENER` (0xEAC49841)
     */
    static removeConvarChangeListener(cookie: number): void;
    /**
     * **Experimental**: This native may be altered or removed in future versions of CitizenFX without warning.
     *
     * Removes a handler for changes to a state bag.
     * @param cookie The cookie.
     *
     * `REMOVE_STATE_BAG_CHANGE_HANDLER` (0xD36BE661)
     */
    static removeStateBagChangeHandler(cookie: number): void;
    /**
     * Writes the specified data to a file in the specified resource.
     * Using a length of `-1` will automatically detect the length assuming the data is a C string.
     * @param resourceName The name of the resource.
     * @param fileName The name of the file.
     * @param data The data to write to the file.
     * @param dataLength The length of the written data.
     *
     * `SAVE_RESOURCE_FILE` (0xA09E7E7B)
     */
    static saveResourceFile(resourceName: string, fileName: string, data: string, dataLength: number): boolean;
    /**
     * Scans the resources in the specified resource root. This function is only available in the 'monitor mode' process and is
     * not available for user resources.
     * @param rootPath The resource directory to scan.
     * @param callback A callback that will receive an object with results.
     *
     * `SCAN_RESOURCE_ROOT` (0x636F097F)
     */
    static scanResourceRoot(rootPath: string, callback: (...args: never[]) => unknown): void;
    /**
     * Schedules the specified resource to run a tick as soon as possible, bypassing the server's fixed tick rate.
     * @param resourceName The resource to tick.
     *
     * `SCHEDULE_RESOURCE_TICK` (0xB88A73AD)
     */
    static scheduleResourceTick(resourceName: string): void;
    /**
     * `SET_CONVAR` (0x341B16D2)
     */
    static setConvar(varName: string, value: string): void;
    /**
     * Used to replicate a server variable onto clients.
     * @param varName The console variable name.
     * @param value The value to set for the given console variable.
     *
     * `SET_CONVAR_REPLICATED` (0xF292858C)
     */
    static setConvarReplicated(varName: string, value: string): void;
    /**
     * `SET_CONVAR_SERVER_INFO` (0x9338D547)
     */
    static setConvarServerInfo(varName: string, value: string): void;
    /**
     * `SET_GAME_TYPE` (0xF90B7469)
     */
    static setGameType(gametypeName: string): void;
    /**
     * Sets the handler for HTTP requests made to the executing resource.
     *
     * Example request URL: `http://localhost:30120/http-test/ping` - this request will be sent to the `http-test` resource with the `/ping` path.
     *
     * The handler function assumes the following signature:
     *
     * ```ts
     * function HttpHandler(
     *   request: {
     *     address: string;
     *     headers: Record<string, string>;
     *     method: string;
     *     path: string;
     *     setDataHandler(handler: (data: string) => void): void;
     *     setDataHandler(handler: (data: ArrayBuffer) => void, binary: 'binary'): void;
     *     setCancelHandler(handler: () => void): void;
     *   },
     *   response: {
     *     writeHead(code: number, headers?: Record<string, string | string[]>): void;
     *     write(data: string): void;
     *     send(data?: string): void;
     *   }
     * ): void;
     * ```
     *
     * *   **request**: The request object.
     *     *   **address**: The IP address of the request sender.
     *     *   **path**: The path to where the request was sent.
     *     *   **headers**: The headers sent with the request.
     *     *   **method**: The request method.
     *     *   **setDataHandler**: Sets the handler for when a data body is passed with the request. Additionally you can pass the `'binary'` argument to receive a `BufferArray` in JavaScript or `System.Byte[]` in C# (has no effect in Lua).
     *     *   **setCancelHandler**: Sets the handler for when the request is cancelled.
     * *   **response**: An object to control the response.
     *     *   **writeHead**: Sets the status code & headers of the response. Can be only called once and won't work if called after running other response functions.
     *     *   **write**: Writes to the response body without sending it. Can be called multiple times.
     *     *   **send**: Writes to the response body and then sends it along with the status code & headers, finishing the request.
     * @param handler The handler function.
     *
     * `SET_HTTP_HANDLER` (0xF5C6330C)
     */
    static setHttpHandler(handler: (...args: never[]) => unknown): void;
    /**
     * `SET_MAP_NAME` (0xB7BA82DC)
     */
    static setMapName(mapName: string): void;
    /**
     * A setter for [GET_RESOURCE_KVP_STRING](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP` (0x21C7A35B)
     */
    static setResourceKvp(key: string, value: string): void;
    /**
     * A setter for [GET_RESOURCE_KVP_FLOAT](#\_0x35BDCEEA).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_FLOAT` (0x9ADD2938)
     */
    static setResourceKvpFloat(key: string, value: number): void;
    /**
     * Nonsynchronous [SET_RESOURCE_KVP_FLOAT](#\_0x9ADD2938) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_FLOAT_NO_SYNC` (0x3517BFBE)
     */
    static setResourceKvpFloatNoSync(key: string, value: number): void;
    /**
     * A setter for [GET_RESOURCE_KVP_INT](#\_0x557B586A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_INT` (0x6A2B1E8)
     */
    static setResourceKvpInt(key: string, value: number): void;
    /**
     * Nonsynchronous [SET_RESOURCE_KVP_INT](#\_0x6A2B1E8) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_INT_NO_SYNC` (0x26AEB707)
     */
    static setResourceKvpIntNoSync(key: string, value: number): void;
    /**
     * Nonsynchronous [SET_RESOURCE_KVP](#\_0x21C7A35B) operation; see [FLUSH_RESOURCE_KVP](#\_0x5240DA5A).
     * @param key The key to set
     * @param value The value to write
     *
     * `SET_RESOURCE_KVP_NO_SYNC` (0xCF9A2FF)
     */
    static setResourceKvpNoSync(key: string, value: string): void;
    /**
     * Sets the entity lockdown mode for a specific routing bucket.
     *
     * Lockdown modes are:
     *
     * | Mode       | Meaning                                                    |
     * | ---------- | ---------------------------------------------------------- |
     * | `strict`   | No entities can be created by clients at all.              |
     * | `relaxed`  | Only script-owned entities created by clients are blocked. |
     * | `inactive` | Clients can create any entity they want.                   |
     * @param bucketId The routing bucket ID to adjust.
     * @param mode One of aforementioned modes.
     *
     * `SET_ROUTING_BUCKET_ENTITY_LOCKDOWN_MODE` (0xA0F2201F)
     */
    static setRoutingBucketEntityLockdownMode(bucketId: number, mode: string): void;
    /**
     * Sets whether or not the specified routing bucket has automatically-created population enabled.
     * @param bucketId The routing bucket ID to adjust.
     * @param mode `true` to enable population, `false` to disable population.
     *
     * `SET_ROUTING_BUCKET_POPULATION_ENABLED` (0xCE51AC2C)
     */
    static setRoutingBucketPopulationEnabled(bucketId: number, mode: boolean): void;
    /**
     * Internal function for setting a state bag value.
     *
     * `SET_STATE_BAG_VALUE` (0x8D50E33A)
     */
    static setStateBagValue(bagName: string, keyName: string, valueData: string, valueLength: number, replicated: boolean): void;
    /**
     * @param prefix A prefix match
     *
     * `START_FIND_KVP` (0xDD379006)
     */
    static startFindKvp(prefix: string): number;
    /**
     * `START_RESOURCE` (0x29B440DC)
     */
    static startResource(resourceName: string): boolean;
    /**
     * @param bagName The name of the bag.
     * @param key The key used to check data existence.
     *
     * `STATE_BAG_HAS_KEY` (0x12A330)
     */
    static stateBagHasKey(bagName: string, key: string): boolean;
    /**
     * `STOP_RESOURCE` (0x21783161)
     */
    static stopResource(resourceName: string): boolean;
    /**
     * The backing function for TriggerClientEvent.
     *
     * `TRIGGER_CLIENT_EVENT_INTERNAL` (0x2F7A49E6)
     */
    static triggerClientEventInternal(eventName: string, eventTarget: string, eventPayload: string, payloadLength: number): void;
    /**
     * The backing function for TriggerEvent.
     *
     * `TRIGGER_EVENT_INTERNAL` (0x91310870)
     */
    static triggerEventInternal(eventName: string, eventPayload: string, payloadLength: number): void;
    /**
     * The backing function for TriggerLatentClientEvent.
     *
     * `TRIGGER_LATENT_CLIENT_EVENT_INTERNAL` (0x70B35890)
     */
    static triggerLatentClientEventInternal(eventName: string, eventTarget: string, eventPayload: string, payloadLength: number, bps: number): void;
    /**
     * `VERIFY_PASSWORD_HASH` (0x2E310ACD)
     */
    static verifyPasswordHash(password: string, hash: string): boolean;
    /**
     * Returns whether or not the currently executing event was canceled.
     *
     * `WAS_EVENT_CANCELED` (0x58382A19)
     */
    static get wasEventCanceled(): boolean;
}
