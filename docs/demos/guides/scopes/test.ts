import type { Check } from "ez-demo/test";

const check: Check = async ({ open, press, sees, never, frame, page }) => {
  await open("A scope with focus");
  await frame.getByLabel("Outside the editor").focus();
  await page.keyboard.press("Control+d");
  await never("2 lines");
  await frame.getByText("Editor", { exact: true }).focus();
  await page.keyboard.press("Control+d");
  await sees("2 lines");

  await open("From another component");
  await press("Control+b");
  await never("Made bold");
  await frame.getByText("Editor", { exact: true }).focus();
  await page.keyboard.press("Control+b");
  await sees("Made bold");
  await page.keyboard.press("Control+d");
  await sees("2 lines");

  await open("Activate it yourself");
  await press("Escape");
  await never("Dialog closed");
  await frame.getByRole("button", { name: "Open dialog" }).click();
  await sees("Dialog opened");
  await page.keyboard.press("Escape");
  await sees("Dialog closed");
};
export default check;
