import { Clipboard, showHUD } from "@raycast/api";
import { clean, formatStats } from "./utils/clean";

export default async function Command() {
  const original = await Clipboard.readText();

  if (original === undefined || original === "") {
    await showHUD("Clipboard is empty");
    return;
  }

  const { text, stats } = clean(original);

  if (!stats.changed) {
    await showHUD("Clipboard already clean");
    return;
  }

  await Clipboard.copy(text);
  await showHUD(formatStats(stats));
}
