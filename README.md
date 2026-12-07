# omega-picks — Gaiglom Best Pick

The models Gaiglom recommends in each shop. **Omega Console** reads `bestpick.json` when a member opens SillyTavern's Connection page and
shows a ★ beside these models in the member's own model list, plus a small card with the reason. Change the file here and members see it
**within about a minute** — no update of the Console needed.

> This repo is **public**: members' Consoles read it without a token. Never put a key, a password, a private address or anything secret in it.

## How to change the picks

1. Open `bestpick.json` → the pencil (Edit) → change it → **Commit changes**.
2. Set `"updated"` to today's date (it shows as "อัปเดต 6 ธ.ค." on the card). A second edit on the same day: add 1 to `"rev"`.
   (Consoles keep the newest copy they have seen: a cache that still serves an older file — raw ~5 min, jsDelivr up to 12 h — is not used.)
3. The check (Actions tab) turns green when the Console can read everything; a red ✗ lists what it would skip.
   A broken file never breaks the Console: members keep the last good list.

## The format

```json
{
  "v": 1,
  "updated": "2026-12-06",
  "rev": 0,
  "shops": [
    {
      "id": "fah",
      "name": "FAH",
      "tags": ["[FAH]"],
      "hosts": [],
      "picks": [
        {
          "id": "gemini-4-neon-high",
          "name": "Gemini 4 Neon · High",
          "why": { "th": "เขียนไทยลื่นสุด คิดครบทุกสเตจกับ Omega 4.0", "en": "Smoothest Thai, every stage with Omega 4.0" },
          "tags": [ { "th": "เล่นยาว", "en": "Long play" } ]
        }
      ]
    }
  ],
  "generic": []
}
```

- **A shop** is found, on the member's device (nothing is sent), by:
  1. **its endpoint** — the address the member connects to, host + path: `"endpoints": ["https://dahlia.popkoproxyhub.com/v1"]`. The longest
     one that the member's address starts with wins (`api.rvl.example/fah` beats `api.rvl.example`); a host alone (`cactus.popkoproxyhub.com`)
     matches any path on it. *(Console r4 — after 2.0.191 / 1.0.108 / 1.0.86.)*
  2. the bracket tag in front of its model ids (`[FAH]-gemini-4-neon-high-[1.20]` → `"tags": ["[FAH]"]`),
  3. its host (`"hosts": ["dahlia.popkoproxyhub.com"]`, subdomains too). Keep `hosts` next to `endpoints`: older Consoles read only tags / hosts.
- **A pick's `id`** is the model id **as the member sees it** in Available Models: `[ONE][as逆]gemini-4-hydrogen-high`. A price at the end
  (`[1.38]` · `0.85/1.34` · `(0.85/1.34)`) is ignored, so a price change never breaks it; the tags in front are kept (`[ONE]…` is not `[TWO]…`).
  A model the shop removed simply does not show. The member's row shows the shop's own current name (models are never renamed).
- Up to 5 picks per shop, in your order; the small green "Best Pick" block at the top of the member's model picker shows the first 3
  that the member's list really has.
- `name`: put the model id again (Consoles before r4 show it and skip a pick without it) · `why` ≤ 160 · up to 3 `tags`. Everything shows as
  plain text. The picker shows the model and the **first tag** as a small label (keep it to a word or two); `why` shows only when the member
  points at the row on a computer — phones never show it, so give every pick one short tag (like `คิดสูง·ไว`).
- `generic`: picks for a shop that is not listed (empty = no Best Pick block there; the search box still works).
