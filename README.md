# omega-picks — Nara's Best Pick

The models Nara recommends in each shop. **Omega Console** reads `bestpick.json` when a member opens SillyTavern's Connection page and
shows a ★ beside these models in the member's own model list, plus a small card with the reason. Change the file here and members see it
**within about a minute** — no update of the Console needed.

> This repo is **public**: members' Consoles read it without a token. Never put a key, a password, a private address or anything secret in it.

## How to change the picks

1. Open `bestpick.json` → the pencil (Edit) → change it → **Commit changes**.
2. Set `"updated"` to today's date (it shows as "อัปเดต 6 ธ.ค." on the card).
3. The check (Actions tab) turns green when the Console can read everything; a red ✗ lists what it would skip.
   A broken file never breaks the Console: members keep the last good list.

## The format

```json
{
  "v": 1,
  "updated": "2026-12-06",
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

- **A shop** is found by the bracket tag in front of its model ids (`[FAH]-gemini-4-neon-high-[1.20]` → `"tags": ["[FAH]"]`), or, for a shop
  without one, by its address (`"hosts": ["api.shop.example"]`). The Console matches them on the member's device and sends nothing.
- **A pick's `id`** is the model id without the shop tag and the price in brackets at the end: `[FAH]-gemini-4-neon-high-[1.20]` →
  `gemini-4-neon-high`. A price change never breaks it.
- Up to 5 picks per shop, in your order; the small green "Best Pick" block at the top of the member's model picker shows the first 3
  that the member's list really has.
- `name` ≤ 60 characters · `why` ≤ 160 · up to 3 `tags`. Everything shows as plain text. The picker shows `name` and the **first tag** as a
  small label (keep it to a word or two); `why` shows when the member points at the row on a computer.
- `generic`: picks for a shop that is not listed (empty = no Best Pick block there; the search box still works).
