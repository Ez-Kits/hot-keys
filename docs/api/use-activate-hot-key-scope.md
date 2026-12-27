---
title: useActivateHotKeyScope
description: Activates a scope from an element, without adding hot keys.
---

```tsx framework=react file=Editor.tsx
import { useActivateHotKeyScope } from "@ez-kits/hot-keys-react";
import { useRef } from "react";

function Editor() {
  const panel = useRef<HTMLDivElement>(null);

  useActivateHotKeyScope({
    scopeName: "editor",
    triggers: ["focus", "hover"],
    getActivatorElement: () => panel.current,
  });

  return <div ref={panel} tabIndex={0}>Editor</div>;
}
```

```vue framework=vue file=Editor.vue
<script setup lang="ts">
import { useActivateHotKeyScope } from "@ez-kits/hot-keys-vue";
import { useTemplateRef } from "vue";

const panel = useTemplateRef("panel");

useActivateHotKeyScope({
  scopeName: "editor",
  triggers: ["focus", "hover"],
  getActivatorElement: () => panel.value,
});
</script>

<template>
  <div ref="panel" tabindex="0">Editor</div>
</template>
```

```tsx framework=solid file=Editor.tsx
import { useActivateHotKeyScope } from "@ez-kits/hot-keys-solid";

function Editor() {
  let panel!: HTMLDivElement;

  useActivateHotKeyScope({
    scopeName: "editor",
    triggers: ["focus", "hover"],
    getActivatorElement: () => panel,
  });

  return <div ref={panel} tabIndex={0}>Editor</div>;
}
```

## Options

| Option | Type | Meaning |
| --- | --- | --- |
| `scopeName` | `string` | The scope to activate. Required. |
| `triggers` | `("focus" \| "hover")[]` | What makes the scope active. Required. |
| `getActivatorElement` | `() => HTMLElement \| null \| undefined` | Returns the element to watch. Required. |
| `autoFocus` | `boolean` | Gives the element focus when it appears. Needs the `focus` trigger. Default: `false` |

:::only{vue}
Every option except `getActivatorElement` can also be a ref.
:::

:::only{solid}
Every option except `getActivatorElement` can also be a signal.
:::

See also [when a scope is active](../guides/scopes.md#choose-when-the-scope-is-active).
