---
title: useHotKeysScope
description: Adds hot keys to a scope, and activates the scope from an element.
---

It does the work of [`useHotKeys`](use-hot-keys.md) and [`useActivateHotKeyScope`](use-activate-hot-key-scope.md) in one call.

```tsx framework=react file=Editor.tsx
import { useHotKeysScope } from "@ez-kits/hot-keys-react";
import { useRef } from "react";

function Editor() {
  const panel = useRef<HTMLDivElement>(null);

  useHotKeysScope({
    scopeName: "editor",
    hotKeys: {
      "ctrl+d": () => duplicateLine(),
    },
    triggers: ["focus"],
    getActivatorElement: () => panel.current,
  });

  return <div ref={panel} tabIndex={0}>Editor</div>;
}
```

```vue framework=vue file=Editor.vue
<script setup lang="ts">
import { useHotKeysScope } from "@ez-kits/hot-keys-vue";
import { useTemplateRef } from "vue";

const panel = useTemplateRef("panel");

useHotKeysScope({
  scopeName: "editor",
  hotKeys: {
    "ctrl+d": () => duplicateLine(),
  },
  triggers: ["focus"],
  getActivatorElement: () => panel.value,
});
</script>

<template>
  <div ref="panel" tabindex="0">Editor</div>
</template>
```

```tsx framework=solid file=Editor.tsx
import { useHotKeysScope } from "@ez-kits/hot-keys-solid";

function Editor() {
  let panel!: HTMLDivElement;

  useHotKeysScope({
    scopeName: "editor",
    hotKeys: {
      "ctrl+d": () => duplicateLine(),
    },
    triggers: ["focus"],
    getActivatorElement: () => panel,
  });

  return <div ref={panel} tabIndex={0}>Editor</div>;
}
```

## Options

| Option | Type | Meaning |
| --- | --- | --- |
| `scopeName` | `string` | The scope to add the hot keys to. Required. |
| `hotKeys` | `Record<string, IHotKeyInput>` | The keys, and a handler or [options](#hot-key-options) for each. Required. |
| `hotKeysSeparator` | `string` | The character between keys that share a handler. Default: `","` |
| `triggers` | `("focus" \| "hover")[]` | What makes the scope active. Required. |
| `getActivatorElement` | `() => HTMLElement \| null \| undefined` | Returns the element to watch. Required. |
| `autoFocus` | `boolean` | Gives the element focus when it appears. Needs the `focus` trigger. Default: `false` |

:::only{vue}
Every option except `getActivatorElement` can also be a ref.
:::

:::only{solid}
Every option except `getActivatorElement` can also be a signal.
:::

## Hot key options

Each value in `hotKeys` is a handler, or an object with these options:

| Option | Type | Meaning |
| --- | --- | --- |
| `handler` | `(hotKey: string, event: KeyboardEvent) => void` | Runs when the keys are pressed. |
| `enabled` | `boolean` | Turns the hot key on or off. Default: `true` |
| `ignoreInput` | `boolean` | Does nothing while someone is typing in a field. Default: `true` |
| `repeatable` | `boolean` | Runs again while the keys are held down. Default: `false` |

See also the guide to [scoped hot keys](../guides/scopes.md).
