import { HotKeysManager } from "@ez-kits/hot-keys-react";
import { pretend, type Stage } from "ez-demo";
import type { ComponentType } from "react";

export function inMode(stage: Stage, unified: ComponentType, App: ComponentType) {
  pretend({ HotKeysManager, App });
  stage.mount(unified);
}
