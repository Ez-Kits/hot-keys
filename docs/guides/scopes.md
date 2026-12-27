---
title: Scoped hot keys
description: Give each part of the app its own hot keys.
---

Hot keys in a scope run only while that scope is active. An editor and a file list can both use `ctrl+d`, and each gets its own action.

## Add a scope

`useHotKeysScope` adds the hot keys and activates the scope when an element gets focus.

```tsx framework=react file=Editor.tsx {8}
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

```vue framework=vue file=Editor.vue {8}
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

```tsx framework=solid file=Editor.tsx {7}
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

The element needs `tabindex` unless it can already have focus, as a field or button can.

## Choose when the scope is active

Set `triggers` to one or both of these:

- `focus`: the scope is active while the focus is on the element or inside it.
- `hover`: the scope is active while the pointer is over the element.

With `focus`, you can also set `autoFocus` to `true`. The element then gets focus as soon as it appears.

## Add hot keys from another component

Use `useHotKeys` in a component that adds hot keys to a scope but does not decide when it is active. Use the same scope name.

```tsx framework=react file=Editor.tsx {5}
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

```vue framework=vue file=Editor.vue {5}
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

```tsx framework=solid file=Editor.tsx {5}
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

[`useActivateHotKeyScope`](../api/use-activate-hot-key-scope.md) does the other half: it activates a scope and adds no hot keys.

## Activate a scope yourself

Get the manager when no element fits, for example to give an open dialog its own hot keys.

```tsx framework=react file=Editor.tsx {8,12}
import { useHotKeys, useHotKeysManagerContext } from "@ez-kits/hot-keys-react";

function Editor() {
  const hotKeysManager = useHotKeysManagerContext();

  function openDialog() {
    showDialog();
    hotKeysManager.activateScope("dialog");
  }
  function closeDialog() {
    hideDialog();
    hotKeysManager.deactivateScope();
  }

  useHotKeys({
    scopeName: "dialog",
    hotKeys: {
      escape: () => closeDialog(),
    },
  });

  return <button onClick={openDialog}>Open dialog</button>;
}
```

```vue framework=vue file=Editor.vue {8,12}
<script setup lang="ts">
import { useHotKeys, useInjectHotKeysManager } from "@ez-kits/hot-keys-vue";

const hotKeysManager = useInjectHotKeysManager();

function openDialog() {
  showDialog();
  hotKeysManager.activateScope("dialog");
}
function closeDialog() {
  hideDialog();
  hotKeysManager.deactivateScope();
}

useHotKeys({
  scopeName: "dialog",
  hotKeys: {
    escape: () => closeDialog(),
  },
});
</script>

<template>
  <button @click="openDialog">Open dialog</button>
</template>
```

```tsx framework=solid file=Editor.tsx {8,12}
import { useHotKeys, useHotKeysManagerContext } from "@ez-kits/hot-keys-solid";

function Editor() {
  const hotKeysManager = useHotKeysManagerContext();

  function openDialog() {
    showDialog();
    hotKeysManager.activateScope("dialog");
  }
  function closeDialog() {
    hideDialog();
    hotKeysManager.deactivateScope();
  }

  useHotKeys({
    scopeName: "dialog",
    hotKeys: {
      escape: () => closeDialog(),
    },
  });

  return <button onClick={openDialog}>Open dialog</button>;
}
```

`deactivateScope` turns off the active scope, whichever it is. After that, only global hot keys run.
