import { hotKeysPlugin } from "@ez-kits/hot-keys-vue";
import type { App } from "vue";

export default (app: App) => app.use(hotKeysPlugin());
