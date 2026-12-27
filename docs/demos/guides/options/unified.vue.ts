import { hotKeysPlugin } from "@ez-kits/hot-keys-vue";
import { make, pretend, type Stage } from "ez-demo";
import { type Component, createApp } from "vue";

export async function inMode(stage: Stage, unified: () => unknown, App: Component) {
  const app = createApp(App);
  pretend({ hotKeysPlugin, app });
  await unified();
  app.mount(stage.add(make("div", "mounted")));
  return () => app.unmount();
}
