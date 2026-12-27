---
title: HotKeysManager
description: The component that listens for keys. Wrap your app in it.
frameworks: [react, solid]
---

```tsx framework=react file=main.tsx
<HotKeysManager>
  <App />
</HotKeysManager>
```

```tsx framework=solid file=main.tsx
<HotKeysManager>
  <App />
</HotKeysManager>
```

See [Installation](../getting-started/installation.md) for the full file.

## Props

| Option | Type | Meaning |
| --- | --- | --- |
| `mode` | `"separate" \| "unified"` | How strictly [combinations and sequences](../guides/options.md#change-the-mode) are kept apart. Default: `"separate"` |
| `enabled` | `boolean` | Turns every hot key on or off. Default: `true` |
| `preventDefault` | `boolean` | Stops the browser from acting on keys that ran a hot key. Default: `false` |
| `stopPropagation` | `boolean` | Stops the event from reaching other elements after a hot key runs. Default: `false` |
| `getElement` | `() => HTMLElement \| null \| undefined` | Returns the element to listen on. Default: `document` |
| `debug` | `boolean` | Writes what happens on each key press to the console. Default: `false` |
