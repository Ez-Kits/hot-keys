import { defineDemo, pretend } from "ez-demo";
import OpenSearch from "./global/add-a-global-hot-key/Editor";
import ListenToEvents from "./listen-to-an-event/Editor";

export default defineDemo({
  tabs: [
    {
      title: "Listen to an event",
      hint: "Each time a hot key runs, the guide's code writes it to the console.",
      run(stage) {
        pretend({ openSearch: () => stage.say("Search opened") });
        stage.keys("ctrl+k");
        stage.console();
        stage.mount([OpenSearch, ListenToEvents]);
      },
    },
  ],
});
