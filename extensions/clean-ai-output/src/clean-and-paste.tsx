import { Clipboard, showHUD } from "@raycast/api";
import { clean } from "./utils/clean";

export default async function Command() {
  const original = await Clipboard.readText();

  if (original === undefined || original === "") {
    await showHUD("Clipboard is empty");
    return;
  }

  const { text } = clean(original);
  await Clipboard.paste(text);
}
