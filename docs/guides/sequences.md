---
title: Key sequences
description: Run an action when keys are pressed one after another.
buildsOn: [guides/scopes]
---

## Write a sequence

Join the keys with an underscore, in the order people press them. `ctrl_k` means Ctrl first, then K.

> [!TIP]
> Use `ctrl_k` for keys pressed in turn, and `ctrl+k` for keys held together.

Each key has to be let go before the next one, and the next one has to follow within a second.

## Listen everywhere

A global hot key works wherever the focus is on the page.

```tsx framework=react file=Editor.tsx {6}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-react";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      ctrl_k: () => openSearch(),
    },
  });
}
```

```vue framework=vue file=Editor.vue {6}
<script setup lang="ts">
import { useGlobalHotKeys } from "@ez-kits/hot-keys-vue";

useGlobalHotKeys({
  hotKeys: {
    ctrl_k: () => openSearch(),
  },
});
</script>
```

```tsx framework=solid file=Editor.tsx {6}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-solid";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      ctrl_k: () => openSearch(),
    },
  });
}
```

## Listen in one part of the page

Give the hot key a scope name. It runs only while [that scope is active](scopes.md#choose-when-the-scope-is-active), so two parts of the app can use the same keys.

```tsx framework=react file=Editor.tsx {5}
import { useHotKeys } from "@ez-kits/hot-keys-react";

function Editor() {
  useHotKeys({
    scopeName: "editor",
    hotKeys: {
      ctrl_k: () => openSearch(),
    },
  });
}
```

```vue framework=vue file=Editor.vue {5}
<script setup lang="ts">
import { useHotKeys } from "@ez-kits/hot-keys-vue";

useHotKeys({
  scopeName: "editor",
  hotKeys: {
    ctrl_k: () => openSearch(),
  },
});
</script>
```

```tsx framework=solid file=Editor.tsx {5}
import { useHotKeys } from "@ez-kits/hot-keys-solid";

function Editor() {
  useHotKeys({
    scopeName: "editor",
    hotKeys: {
      ctrl_k: () => openSearch(),
    },
  });
}
```
