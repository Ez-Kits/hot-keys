---
title: Events
description: Find out when hot keys run, and why one did not.
buildsOn: [guides/global]
---

## Listen to an event

Call `on` on the manager. It returns a function that stops listening.

```tsx framework=react file=Editor.tsx {8-10}
import { useHotKeysManagerContext } from "@ez-kits/hot-keys-react";
import { useEffect } from "react";

function Editor() {
  const hotKeysManager = useHotKeysManagerContext();

  useEffect(() => {
    return hotKeysManager.on("hot-keys:trigger", (info) => {
      console.log(info.hotKey);
    });
  }, [hotKeysManager]);
}
```

```vue framework=vue file=Editor.vue {6-8}
<script setup lang="ts">
import { useInjectHotKeysManager } from "@ez-kits/hot-keys-vue";
import { onUnmounted } from "vue";

const hotKeysManager = useInjectHotKeysManager();
const stop = hotKeysManager.on("hot-keys:trigger", (info) => {
  console.log(info.hotKey);
});

onUnmounted(stop);
</script>
```

```tsx framework=solid file=Editor.tsx {6-8}
import { useHotKeysManagerContext } from "@ez-kits/hot-keys-solid";
import { onCleanup } from "solid-js";

function Editor() {
  const hotKeysManager = useHotKeysManagerContext();
  const stop = hotKeysManager.on("hot-keys:trigger", (info) => {
    console.log(info.hotKey);
  });

  onCleanup(stop);
}
```

## When a hot key runs {#trigger}

`hot-keys:trigger` passes the hot key's details, then the keyboard event. The details are:

| Value | Type | Meaning |
| --- | --- | --- |
| `hotKey` | `string` | The keys, as you wrote them |
| `scopeName` | `string` | The scope it belongs to |
| `enabled` | `boolean` | `false` if it is turned off |
| `ignoreInput` | `boolean` | `true` if it does not run while typing |
| `repeatable` | `boolean` | `true` if it runs again while held down |

## When a hot key does not run {#trigger-error}

`hot-keys:trigger-error` means that the keys matched a hot key, but it was not allowed to run. It passes the same details, the keyboard event, and a reason. One of the reason's values is `true`:

| Value | Type | Meaning |
| --- | --- | --- |
| `disabled` | `boolean` | The hot key is turned off |
| `ignoreInput` | `boolean` | Someone was typing in a field |
| `repeat` | `boolean` | The keys are held down, and the hot key is not repeatable |

## All events

| Event                    | Runs when                      | Passes                        |
| ------------------------ | ------------------------------ | ----------------------------- |
| `hot-keys:trigger`       | A hot key runs                 | details, event                |
| `hot-keys:trigger-error` | A hot key is not allowed to run | details, event, reason       |
| `hot-keys:register`      | A hot key is added             | keys, options, scope          |
| `hot-keys:unregister`    | A hot key is removed           | keys, scope                   |
| `scopes:register`        | A scope is added               | scope                         |
| `scopes:unregister`      | A scope is removed             | scope                         |
| `scopes:activate`        | A scope becomes active         | scope                         |
| `scopes:deactivate`      | A scope stops being active     | scope                         |
| `enabled`                | The manager is turned on       | nothing                       |
| `disabled`               | The manager is turned off      | nothing                       |
