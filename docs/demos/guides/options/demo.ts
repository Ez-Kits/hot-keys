import { defineDemo, make, pretend } from "ez-demo";
import CtrlS from "./global/replace-a-browser-shortcut/Editor";
import OneKey from "./global/add-a-global-hot-key/Editor";
import unified from "./change-the-mode/src/example";
import RunAgain from "./run-again-while-held-down/Editor";
import WhileTyping from "./run-while-typing/Editor";
import TurnedOff from "./turn-off-a-hot-key/Editor";
import TurnOffAll from "./turn-off-every-hot-key/Editor";
import { inMode } from "./unified";

const songs = ["Aurora", "Comet", "Eclipse", "Nebula", "Pulsar", "Quasar"];

export default defineDemo({
  tabs: [
    {
      title: "While typing",
      hint: "Type something, then press Esc without leaving the field.",
      run(stage) {
        const field = stage.field("Search", "gal");
        pretend({
          closeSearch() {
            field.value = "";
            stage.say("Search closed");
          },
        });
        stage.keys("escape");
        stage.mount(WhileTyping);
        field.focus({ preventScroll: true });
      },
    },
    {
      title: "Held down",
      hint: "Hold the key to move through the list.",
      run(stage) {
        let at = 0;
        const list = stage.list("Songs");
        const show = () =>
          list.show(
            songs.map((song, index) => make("span", index === at ? "chosen" : "empty", index === at ? `${song} is chosen` : song)),
          );
        pretend({
          moveDown() {
            at = (at + 1) % songs.length;
            show();
          },
        });
        show();
        stage.keys("arrowdown", { hold: true });
        stage.mount(RunAgain);
      },
    },
    {
      title: "Turned off",
      hint: "This hot key is registered, but pressing it does nothing.",
      run(stage) {
        pretend({ moveDown: () => stage.say("Moved down") });
        stage.keys("arrowdown");
        const count = stage.list("Presses");
        let presses = 0;
        const heard = (event: KeyboardEvent) => {
          if (event.key === "ArrowDown") count.show([`${++presses} pressed, 0 handled`]);
        };
        addEventListener("keydown", heard);
        stage.mount(TurnedOff);
        return () => removeEventListener("keydown", heard);
      },
    },
    {
      title: "Unified mode",
      hint: "The hot key is written as ctrl+s. In this mode it also runs when you press the keys in turn.",
      run(stage) {
        pretend({ save: () => stage.say("Saved") });
        stage.keys("ctrl+s");
        stage.keys("ctrl_s");
        return inMode(stage, unified, CtrlS);
      },
    },
    {
      title: "All of them",
      hint: "Turn every hot key off, then try the keys.",
      run(stage) {
        let times = 0;
        pretend({ openSearch: () => stage.say(times++ ? "Search opened again" : "Search opened") });
        stage.mount([TurnOffAll, OneKey]);
        stage.keys("ctrl+k");
      },
    },
  ],
});
