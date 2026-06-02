# Clean AI Output Changelog

## [Initial Version] - {PR_MERGE_DATE}

Two commands for cleaning terminal AI output (Claude Code, Codex, Gemini CLI) before pasting elsewhere.

- **Clean Clipboard**: Strip trailing whitespace, ANSI escapes, and excess blank lines from the clipboard. Box-drawing characters and indentation are preserved. Line breaks are never merged — what you copied is what you get, just without the invisible noise.
- **Clean and Paste**: Same cleaning, then paste directly into the active app.
