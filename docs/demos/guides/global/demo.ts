import { defineDemo, pretend } from "ez-demo";
import OneKey from "./add-a-global-hot-key/Editor";
import BrowserShortcut from "./replace-a-browser-shortcut/Editor";
import SeveralKeys from "./use-several-keys-for-one-action/Editor";

export default defineDemo({
  tabs: [
    {
      title: "One hot key",
      hint: "Tap the keys. To use your keyboard, click the demo first.",
      run(stage) {
        pretend({ openSearch: () => stage.say("Search opened") });
        stage.keys("ctrl+k");
        stage.mount(OneKey);
      },
    },
    {
      title: "Several keys",
      hint: "Either pair opens search.",
      run(stage) {
        pretend({ openSearch: () => stage.say("Search opened") });
        stage.keys("ctrl+k");
        stage.keys("cmd+k");
        stage.mount(SeveralKeys);
      },
    },
    {
      title: "Browser shortcut",
      hint: "The browser would save this page. The demo gets the keys instead.",
      run(stage) {
        pretend({ save: () => stage.say("Saved") });
        stage.keys("ctrl+s");
        stage.mount(BrowserShortcut);
      },
    },
  ],
});
