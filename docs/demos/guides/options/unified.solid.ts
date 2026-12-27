import { HotKeysManager } from "@ez-kits/hot-keys-solid";
import { pretend, type Stage } from "ez-demo";
import type { Component } from "solid-js";

export function inMode(stage: Stage, unified: Component, App: Component) {
  pretend({ HotKeysManager, App });
  stage.mount(unified);
}
