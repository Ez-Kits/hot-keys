---
title: useHotKeysManagerContext
description: Returns the manager, to control scopes and listen to events.
frameworks: [react, solid]
---

```tsx framework=react
const hotKeysManager = useHotKeysManagerContext();
```

```tsx framework=solid
const hotKeysManager = useHotKeysManagerContext();
```

It throws an error when there is no [`HotKeysManager`](hot-keys-manager.md) above the component.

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
