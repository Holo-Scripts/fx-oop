# @holoscripts/fx

An object-oriented, fully typed layer over every FiveM native, for TypeScript and JavaScript resources. It is the
JavaScript counterpart of the [fx](https://github.com/Holo-Scripts/fx-oop) Lua resource and does not need it: the
package is bundled into your own resource.

## Install

```
npm install @holoscripts/fx
npm install -D @citizenfx/client @citizenfx/server esbuild typescript
```

The package is ESM only. Server entity creation needs OneSync.

## Imports

| Import | Use it in |
| --- | --- |
| `@holoscripts/fx/client` | client scripts |
| `@holoscripts/fx/server` | server scripts |
| `@holoscripts/fx/shared` | code bundled into both sides: vectors, enums, `Channel`, `Rpc`, `Schema`, `Logger` |

```ts
// src/shared.ts
import { Rpc } from "@holoscripts/fx/shared";

export const getMoney = new Rpc("bank:get", { from: "client", args: ["string:8"], returns: ["integer"] });
```

```ts
// src/client.ts
import { Command, Player, Vehicle } from "@holoscripts/fx/client";
import { getMoney } from "./shared";

Command.register("car", async () => {
  const ped = Player.ped;
  if (!ped) return;
  const veh = await Vehicle.createAsync("adder", ped.position, ped.heading);
  ped.setIntoVehicle(veh, -1);
});

Command.register("money", async () => console.log(await getMoney.callAsync("cash")));
```

```ts
// src/server.ts
import { Events } from "@holoscripts/fx/server";
import { getMoney } from "./shared";

getMoney.handle((_ctx, _account) => 100);
Events.Cfx.onPlayerDropped((e) => console.log(e.player, e.reason));
```

Each side that uses `Channel` or `Rpc` must import something from `@holoscripts/fx/client` or
`@holoscripts/fx/server`: that import binds the shared code to its side.

## Bundling

FiveM loads one script file per side. Bundle each side as an `iife`:

```js
// build.mjs
import { build } from "esbuild";

for (const [side, platform] of [["client", "browser"], ["server", "node"]]) {
  await build({
    entryPoints: [`src/${side}.ts`],
    outfile: `dist/${side}.js`,
    bundle: true,
    format: "iife",
    target: "es2022",
    platform,
    minify: true,
  });
}
```

```lua
-- fxmanifest.lua
fx_version 'cerulean'
game 'gta5'

client_script 'dist/client.js'
server_script 'dist/server.js'
```

Importing a few classes from `client` pulls in most of the client API: expect a minified client file of about
350 KB, and about 80 KB on the server.

## TypeScript setup

Give each side its own `tsconfig.json`, with `"moduleResolution": "bundler"` and only its natives in `types`
(`@citizenfx/client` or `@citizenfx/server`), so that a server native cannot be called from a client file.

Plain JavaScript works the same way: the typings give completion in your editor.

## License

MIT
