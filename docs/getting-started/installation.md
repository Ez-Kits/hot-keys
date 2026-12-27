---
title: Installation
description: Install Ez Hot Keys and add it to your app.
---

## Install the package

```bash framework=react
npm install @ez-kits/hot-keys-react
```

```bash framework=vue
npm install @ez-kits/hot-keys-vue
```

```bash framework=solid
npm install @ez-kits/hot-keys-solid
```

## Add it to your app

:::only{react,solid}
Wrap your app in `HotKeysManager`. Every hook in this library needs it above the component that calls the hook.
:::

:::only{vue}
Add `hotKeysPlugin` to your app. Every composable in this library needs it.
:::

```tsx framework=react file=main.tsx {7,9}
import { HotKeysManager } from "@ez-kits/hot-keys-react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const root = createRoot(document.getElementById("root")!);
root.render(
  <HotKeysManager>
    <App />
  </HotKeysManager>,
);
```

```ts framework=vue file=main.ts {5}
import { hotKeysPlugin } from "@ez-kits/hot-keys-vue";
import { createApp } from "vue";
import App from "./App.vue";

createApp(App).use(hotKeysPlugin()).mount("#app");
```

```tsx framework=solid file=main.tsx {7,9}
import { HotKeysManager } from "@ez-kits/hot-keys-solid";
import { render } from "solid-js/web";
import { App } from "./App";

render(
  () => (
    <HotKeysManager>
      <App />
    </HotKeysManager>
  ),
  document.getElementById("root")!,
);
```

## Next step

Add your first shortcut with [global hot keys](../guides/global.md).
