# Clean AI Output

A Raycast extension that strips trailing whitespace and other noise from terminal AI output (Claude Code, Codex, Gemini CLI) so paste lands clean in Slack, Notion, Discord, anywhere.

## The problem

When you drag-select an AI response in your terminal and copy it, the terminal pads visual alignment with spaces. Paste it into Slack and every line ends with a wall of trailing whitespace, breaking layout. People end up sharing screenshots instead — which can't be searched, get cut off on mobile, and lose all the original text.

## Commands

- **Clean Clipboard** — Read the clipboard, strip trailing whitespace + ANSI escapes + excess blank lines, write the cleaned text back. Then paste as normal with `Cmd+V`.
- **Clean and Paste** — Same cleaning, then paste the result directly into the active app.

Assign your own hotkeys in Raycast (Settings → Extensions → Clean AI Output). Common choice: `Cmd+Shift+C` for Clean Clipboard.

## What gets cleaned

- Trailing spaces and tabs on each line
- 3+ consecutive blank lines collapsed to 1
- Leading and trailing blank lines trimmed
- ANSI escape sequences (color codes etc.)
- CRLF normalized to LF

## What stays untouched

- Box-drawing characters (`╭ ─ ╮ │ ╰ ╯`) — these carry intent in AI tool output
- Indentation, code blocks, lists, headings, blockquotes
- Line breaks themselves (no heuristic merging)
- Original character content

The cleaner is intentionally conservative: it only removes characters that are visually invisible (trailing whitespace, ANSI codes) or clearly excessive (3+ blank lines). It never decides "this line break wasn't intentional" — that's left to you.

## Development

```bash
npm install
npm run dev      # ray develop (live reload in Raycast)
npm test         # vitest
npm run build    # ray build
npm run lint     # ray lint
```

## License

MIT
