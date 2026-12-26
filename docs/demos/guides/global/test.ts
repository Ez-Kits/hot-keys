import type { Check } from "ez-demo/test";

const check: Check = async ({ open, press, sees, prevented }) => {
  await open("One hot key");
  await press("Control+k");
  await sees("Search opened");
  await open("Several keys");
  await press("Meta+k");
  await sees("Search opened");
  await open("Browser shortcut");
  await press("Control+s");
  await sees("Saved");
  await prevented("s");
};
export default check;
