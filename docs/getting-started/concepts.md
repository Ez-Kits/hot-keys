---
title: Concepts
description: The ideas behind Ez Hot Keys, and how they fit together.
---

## Manager

The manager listens for key presses and decides which hot key runs. An app usually has one, which you set up during [installation](installation.md).

## Hot key

A hot key joins one or more keys to a handler. There are two kinds:

| Kind        | Written as | Runs when                          |
| ----------- | ---------- | ---------------------------------- |
| Combination | `ctrl+k`   | The keys are held down together    |
| Sequence    | `ctrl_k`   | The keys are pressed one by one    |

## Scope

A scope is a named group of hot keys, usually one for each part of an app. Only one scope is active at a time, and only its hot keys run. Your app decides [when a scope is active](../guides/scopes.md).

## Global hot keys

[Global hot keys](../guides/global.md) belong to no scope. When you press a key, the manager looks in the active scope first. It looks at global hot keys only if the active scope does not use those keys.

## Mode

The mode sets how strictly combinations and sequences are kept apart:

- **separate** is the default. `ctrl+s` runs only when the keys are held together, and `ctrl_s` only when they are pressed in turn.
- **unified** accepts both ways for either one.

See [Change the mode](../guides/options.md#change-the-mode).
