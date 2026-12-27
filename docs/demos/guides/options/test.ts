import type { Check } from "ez-demo/test";

const check: Check = async ({ open, press, sees, never, frame, page }) => {
  await open("While typing");
  await press("Escape");
  await sees("Search closed");

  await open("Held down");
  await frame.locator("body").click({ position: { x: 5, y: 5 } });
  await page.keyboard.down("ArrowDown");
  await page.keyboard.down("ArrowDown");
  await page.keyboard.down("ArrowDown");
  await page.keyboard.up("ArrowDown");
  await sees("Nebula is chosen");

  await open("Turned off");
  await press("ArrowDown");
  await sees("1 pressed, 0 handled");
  await never("Moved down");

  await open("Unified mode");
  await press("Control");
  await press("s");
  await sees("Saved");
  await open("Unified mode");
  await press("Control+s");
  await sees("Saved");

  await open("All of them");
  await press("Control+k");
  await sees("Search opened");
  await frame.getByRole("button", { name: "Turn off" }).click();
  await press("Control+k");
  await never("Search opened again");
  await frame.getByRole("button", { name: "Turn on" }).click();
  await press("Control+k");
  await sees("Search opened again");
};
export default check;
