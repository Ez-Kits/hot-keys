---
title: hotKeysPlugin
description: The plugin that listens for keys. Add it to your app.
frameworks: [vue]
---

```ts framework=vue file=main.ts
import { hotKeysPlugin } from "@ez-kits/hot-keys-vue";
import { createApp } from "vue";
import App from "./App.vue";

createApp(App).use(hotKeysPlugin()).mount("#app");
```

## Options

Pass an object with any of these options to `hotKeysPlugin`:

| Option | Type | Meaning |
| --- | --- | --- |
| `mode` | `"separate" \| "unified"` | How strictly [combinations and sequences](../guides/options.md#change-the-mode) are kept apart. Default: `"separate"` |
| `enabled` | `boolean` | Turns every hot key on or off. Default: `true` |
| `preventDefault` | `boolean` | Stops the browser from acting on keys that ran a hot key. Default: `false` |
| `stopPropagation` | `boolean` | Stops the event from reaching other elements after a hot key runs. Default: `false` |
| `getElement` | `() => HTMLElement \| null \| undefined` | Returns the element to listen on. Default: `document` |
| `debug` | `boolean` | Writes what happens on each key press to the console. Default: `false` |
