# Claude tab for Lagrangian

`claude-lg.js` adds a **Claude** tab to Lagrangian. The page needs only one line:

```html
<script type="module" src="claude-lg.js"></script>
```

- **Chat:** talk to Claude, with photos, Fast/Deep depth, maths (KaTeX) and code blocks. It runs on the visitor's own Claude account through the page's built-in `sample` capability, so the page holds no API key. The chat is saved in this browser's localStorage (`lg-claude-v1`).
- **Use it in your own code:** turns the current chat into a Claude API request in Python, TypeScript or cURL (model `claude-opus-5-5`, effort from the Fast/Deep switch, server-side refusal fallback). The key goes in `ANTHROPIC_API_KEY` on your own computer or server, never in a page.
- **Models:** Opus 5.5, Sonnet 5.5 and Haiku 5.5 with prices (checked November 2026).

The tab installs itself: it adds its own `.tab` (right after Overview) and `section.view#v-claude`, and shows the view when the address is `#claude`. Lagrangian's router doesn't know the view, so Hamilton's `open_section` tool can't open it.
