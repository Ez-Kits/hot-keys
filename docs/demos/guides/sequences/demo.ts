import { defineDemo, pretend } from "ez-demo";
import Everywhere from "./listen-everywhere/Editor";
import InOnePart from "./listen-in-one-part-of-the-page/Editor";
import AddScope from "./scopes/add-a-scope/Editor";

export default defineDemo({
  tabs: [
    {
      title: "Everywhere",
      hint: "Press Ctrl and let go, then press K within a second.",
      run(stage) {
        pretend({ openSearch: () => stage.say("Search opened") });
        stage.keys("ctrl_k");
        stage.mount(Everywhere);
      },
    },
    {
      title: "In one part",
      hint: "Select the editor first. The same keys do nothing outside it.",
      run(stage) {
        pretend({ openSearch: () => stage.say("Search opened"), duplicateLine() {} });
        stage.mount([AddScope, InOnePart]);
        stage.field("Outside the editor");
        stage.keys("ctrl_k");
      },
    },
  ],
});
