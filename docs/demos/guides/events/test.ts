import type { Check } from "ez-demo/test";

const check: Check = async ({ press, frame, sees }) => {
  await press("Control+k");
  await sees("Search opened");
  // The console gets the hot key as the guide wrote it.
  await frame.locator("li", { hasText: /^ctrl\+k$/ }).waitFor();
};
export default check;
