import type { Check } from "ez-demo/test";

const check: Check = async ({ open, press, sees, never, frame, page }) => {
  await open("Everywhere");
  await press("Control+k");
  await never("Search opened");
  await page.waitForTimeout(1100);
  await press("Control");
  await press("k");
  await sees("Search opened");

  await open("In one part");
  await press("Control");
  await press("k");
  await never("Search opened");
  await page.waitForTimeout(1100);
  await frame.getByText("Editor", { exact: true }).focus();
  await page.keyboard.press("Control");
  await page.keyboard.press("k");
  await sees("Search opened");
};
export default check;
