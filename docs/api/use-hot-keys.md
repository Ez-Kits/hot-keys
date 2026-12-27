---
title: useHotKeys
description: Adds hot keys to a scope, without activating it.
---

```tsx framework=react file=Editor.tsx
import { useHotKeys } from "@ez-kits/hot-keys-react";

function Editor() {
  useHotKeys({
    scopeName: "editor",
    hotKeys: {
      "ctrl+b": () => makeBold(),
    },
  });
}
```

```vue framework=vue file=Editor.vue
<script setup lang="ts">
import { useHotKeys } from "@ez-kits/hot-keys-vue";

useHotKeys({
  scopeName: "editor",
  hotKeys: {
    "ctrl+b": () => makeBold(),
  },
});
</script>
```

```tsx framework=solid file=Editor.tsx
import { useHotKeys } from "@ez-kits/hot-keys-solid";

function Editor() {
  useHotKeys({
    scopeName: "editor",
    hotKeys: {
      "ctrl+b": () => makeBold(),
    },
  });
}
```

## Options

| Option | Type | Meaning |
| --- | --- | --- |
| `scopeName` | `string` | The scope to add the hot keys to. Required. |
| `hotKeys` | `Record<string, IHotKeyInput>` | The keys, and a handler or [options](#hot-key-options) for each. Required. |
| `hotKeysSeparator` | `string` | The character between keys that share a handler. Default: `","` |

:::only{vue}
Every option can also be a ref.
:::

:::only{solid}
Every option can also be a signal.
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
