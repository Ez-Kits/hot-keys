---
title: useGlobalHotKeys
description: Adds hot keys that belong to no scope.
---

```tsx framework=react file=Editor.tsx
import { useGlobalHotKeys } from "@ez-kits/hot-keys-react";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+k": () => openSearch(),
    },
  });
}
```

```vue framework=vue file=Editor.vue
<script setup lang="ts">
import { useGlobalHotKeys } from "@ez-kits/hot-keys-vue";

useGlobalHotKeys({
  hotKeys: {
    "ctrl+k": () => openSearch(),
  },
});
</script>
```

```tsx framework=solid file=Editor.tsx
import { useGlobalHotKeys } from "@ez-kits/hot-keys-solid";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+k": () => openSearch(),
    },
  });
}
```

## Options

| Option | Type | Meaning |
| --- | --- | --- |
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

See also the guide to [global hot keys](../guides/global.md).
