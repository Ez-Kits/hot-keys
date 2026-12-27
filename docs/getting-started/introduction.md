---
title: Introduction
description: What Ez Hot Keys does, and which page to read first.
---

Ez Hot Keys adds keyboard shortcuts to a web app. You list the keys and what each one does, and the library listens for them. It is about 3 kB when compressed and has no dependencies.

## What it can do

- **Combinations**, such as `ctrl+s`: keys held down together.
- **Sequences**, such as `ctrl_k`: keys pressed one after another.
- **Scopes**: two parts of an app can use the same keys without getting in each other's way.
- **Global hot keys**: shortcuts that work everywhere, as long as the active scope does not use the same keys.
- **Events**: find out when a hot key runs, and why one did not.

## Where to start

1. [Install the library](installation.md) and add it to your app.
2. Add a first shortcut with [global hot keys](../guides/global.md).
3. Read [Concepts](concepts.md) when your app needs more than a few shortcuts.
