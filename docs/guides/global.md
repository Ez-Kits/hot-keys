---
title: Global hot keys
description: Run an action from anywhere in the app.
---

## Add a global hot key

Pass `useGlobalHotKeys` an object. Each name is the keys to press, and each value is the handler.

```tsx framework=react file=Editor.tsx {6}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-react";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+k": () => openSearch(),
    },
  });
}
```

```vue framework=vue file=Editor.vue {6}
<script setup lang="ts">
import { useGlobalHotKeys } from "@ez-kits/hot-keys-vue";

useGlobalHotKeys({
  hotKeys: {
    "ctrl+k": () => openSearch(),
  },
});
</script>
```

```tsx framework=solid file=Editor.tsx {6}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-solid";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+k": () => openSearch(),
    },
  });
}
```

The hot key is removed when the component is.

## Use several keys for one action

Put a comma between the keys. This is how to support both Windows and Mac:

```tsx framework=react file=Editor.tsx {6}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-react";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+k, cmd+k": () => openSearch(),
    },
  });
}
```

```vue framework=vue file=Editor.vue {6}
<script setup lang="ts">
import { useGlobalHotKeys } from "@ez-kits/hot-keys-vue";

useGlobalHotKeys({
  hotKeys: {
    "ctrl+k, cmd+k": () => openSearch(),
  },
});
</script>
```

```tsx framework=solid file=Editor.tsx {6}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-solid";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+k, cmd+k": () => openSearch(),
    },
  });
}
```

To use the comma itself as a key, set `hotKeysSeparator` to another character.

## Replace a browser shortcut

The handler gets the keys and the keyboard event. Call `preventDefault` on the event to stop the browser from acting on the same keys.

```tsx framework=react file=Editor.tsx {7}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-react";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+s": (hotKey, event) => {
        event.preventDefault();
        save();
      },
    },
  });
}
```

```vue framework=vue file=Editor.vue {7}
<script setup lang="ts">
import { useGlobalHotKeys } from "@ez-kits/hot-keys-vue";

useGlobalHotKeys({
  hotKeys: {
    "ctrl+s": (hotKey, event) => {
      event.preventDefault();
      save();
    },
  },
});
</script>
```

```tsx framework=solid file=Editor.tsx {7}
import { useGlobalHotKeys } from "@ez-kits/hot-keys-solid";

function Editor() {
  useGlobalHotKeys({
    hotKeys: {
      "ctrl+s": (hotKey, event) => {
        event.preventDefault();
        save();
      },
    },
  });
}
```

> [!NOTE]
> Hot keys do not run while someone is typing in a field. [You can change this](options.md#run-while-typing) for each hot key.

## Names for keys

Letters can be upper or lower case. These keys have short names:

| Key                    | Names                              |
| ---------------------- | ---------------------------------- |
| Control                | `ctrl`, `control`                  |
| Command or Windows key | `cmd`, `command`, `win`, `meta`    |
| Option or Alt          | `alt`, `option`                    |
| Escape                 | `esc`, `escape`                    |
| Enter                  | `enter`, `return`                  |
| Space bar              | `space`                            |

For any other key, use the browser's [`event.key`](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values) name, such as `arrowdown`.
