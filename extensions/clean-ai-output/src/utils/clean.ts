export type CleanStats = {
  trailingSpacesRemoved: number;
  blankLinesCollapsed: number;
  ansiEscapesStripped: number;
  originalLength: number;
  cleanedLength: number;
  changed: boolean;
};

export type CleanResult = {
  text: string;
  stats: CleanStats;
};

// eslint-disable-next-line no-control-regex
const ANSI_ESCAPE_RE = /\x1B\[[0-?]*[ -/]*[@-~]/g;

export function clean(input: string): CleanResult {
  const originalLength = input.length;

  let ansiEscapesStripped = 0;
  const noAnsi = input.replace(ANSI_ESCAPE_RE, (m) => {
    ansiEscapesStripped += m.length;
    return "";
  });

  const normalized = noAnsi.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  let trailingSpacesRemoved = 0;
  const trimmedLines = normalized.split("\n").map((line) => {
    const trimmed = line.replace(/[ \t]+$/u, "");
    trailingSpacesRemoved += line.length - trimmed.length;
    return trimmed;
  });

  const collapsedLines: string[] = [];
  let blankRun = 0;
  let blankLinesCollapsed = 0;
  for (const line of trimmedLines) {
    if (line === "") {
      blankRun++;
      if (blankRun <= 1) {
        collapsedLines.push(line);
      } else {
        blankLinesCollapsed++;
      }
    } else {
      blankRun = 0;
      collapsedLines.push(line);
    }
  }

  while (collapsedLines.length > 0 && collapsedLines[collapsedLines.length - 1] === "") {
    collapsedLines.pop();
    blankLinesCollapsed++;
  }
  while (collapsedLines.length > 0 && collapsedLines[0] === "") {
    collapsedLines.shift();
    blankLinesCollapsed++;
  }

  const cleaned = collapsedLines.join("\n");

  return {
    text: cleaned,
    stats: {
      trailingSpacesRemoved,
      blankLinesCollapsed,
      ansiEscapesStripped,
      originalLength,
      cleanedLength: cleaned.length,
      changed: cleaned !== input,
    },
  };
}

export function formatStats(stats: CleanStats): string {
  const parts: string[] = [];
  if (stats.trailingSpacesRemoved > 0) {
    parts.push(`${stats.trailingSpacesRemoved} trailing space${stats.trailingSpacesRemoved === 1 ? "" : "s"}`);
  }
  if (stats.blankLinesCollapsed > 0) {
    parts.push(`${stats.blankLinesCollapsed} blank line${stats.blankLinesCollapsed === 1 ? "" : "s"}`);
  }
  if (stats.ansiEscapesStripped > 0) {
    parts.push(`${stats.ansiEscapesStripped} ANSI char${stats.ansiEscapesStripped === 1 ? "" : "s"}`);
  }
  if (parts.length === 0) return "Already clean";
  return `Cleaned: ${parts.join(", ")}`;
}
