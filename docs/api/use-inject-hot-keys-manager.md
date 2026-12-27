---
title: useInjectHotKeysManager
description: Returns the manager, to control scopes and listen to events.
frameworks: [vue]
---

```ts framework=vue
const hotKeysManager = useInjectHotKeysManager();
```

It throws an error when the app does not use [`hotKeysPlugin`](hot-keys-plugin.md).

## Methods

| Method | What it does |
| --- | --- |
| `activateScope(name)` | Makes a scope active, in place of the current one |
| `deactivateScope()` | Turns off the active scope |
| `getActiveScope()` | Returns the active scope, or the global one if none is active |
| `disable()` | Turns off every hot key |
| `enable()` | Turns them back on |
| `updateOptions(options)` | Changes the manager's options |
| `on(event, listener)` | Listens to [an event](../guides/events.md). Returns a function that stops listening |
| `off(event, listener)` | Stops listening |

`activeScope` holds the name of the active scope, and is `undefined` when there is none.
