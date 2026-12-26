import { defineDemo, pretend } from "ez-demo";
import OwnScope from "./activate-a-scope-yourself/Editor";
import AddHotKeys from "./add-hot-keys-from-another-component/Editor";
import AddScope from "./add-a-scope/Editor";

export default defineDemo({
  tabs: [
    {
      title: "A scope with focus",
      hint: "Select the editor, then press the keys. Select the field, and they do nothing.",
      run(stage) {
        let lines = 1;
        pretend({ duplicateLine: () => stage.say(`${++lines} lines`) });
        stage.mount(AddScope);
        stage.field("Outside the editor");
        stage.keys("ctrl+d");
      },
    },
    {
      title: "From another component",
      hint: "Another component adds Ctrl+B to the editor's scope. Select the editor first.",
      run(stage) {
        let lines = 1;
        pretend({
          duplicateLine: () => stage.say(`${++lines} lines`),
          makeBold: () => stage.say("Made bold"),
        });
        stage.mount([AddScope, AddHotKeys]);
        stage.keys("ctrl+b");
        stage.keys("ctrl+d");
      },
    },
    {
      title: "Activate it yourself",
      hint: "Esc closes the dialog, but only while it is open.",
      run(stage) {
        pretend({
          showDialog: () => stage.say("Dialog opened"),
          hideDialog: () => stage.say("Dialog closed"),
        });
        stage.mount(OwnScope);
        stage.keys("escape");
      },
    },
  ],
});
