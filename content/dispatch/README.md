# Haven Dispatch issues

Each folder here is one issue. Its folder name is the issue's web address: `content/dispatch/what-is-a-clb-level/` becomes `/en/dispatch/what-is-a-clb-level`.

## Add an issue

1. Put the photo in `public/images/dispatch/`. Use a greyscale photo and a lowercase file name with hyphens, like `parliament-hill.jpg`.
2. Create a folder here named after the issue's address, using lowercase words joined by hyphens.
3. Add `meta.json` and `en.json` to it. The easiest way is to copy them from another issue and change the values.
4. Commit. The hub card, the Latest issue section, the topic filter and the page link all update on their own. The issue with the newest `date` becomes the Latest issue.

To keep an issue off the live site while you work on it, set `"draft": true`. Drafts show on preview links but never on the live site.

## meta.json: facts shared by every language

| Field | What to put |
| --- | --- |
| `date` | Year and month, like `"2026-11"`. Newest first on the hub. |
| `topic` | `"in-canada"`, `"around-the-world"` or `"haven-updates"` |
| `readingMinutes` | A whole number, like `4` |
| `photo` | The photo's file name in `public/images/dispatch/` |
| `photoCredit` | Who took it, like `"Benoit Debaix on Unsplash"`. The page adds "Photo:". |
| `photoPosition` | Which part of the photo to keep when it's cropped. `desktop` and `phone` are the issue page; `card` and `cardPhone` are the hub card. Optional `related` is the small card at the end of other issues (uses `card` if left out). Use CSS positions like `"center 30%"`. |
| `shareImage` | Optional. A 1200×630 image for social sharing. Uses the photo if left out. |
| `related` | Exactly three other issue folder names, in order |
| `draft` | `true` or `false` |

## en.json: the English text

| Field | What to put |
| --- | --- |
| `title` | The headline |
| `summary` | The line under the headline on the issue page |
| `excerpt` | The text on the hub card. The page description uses it too. |
| `photoAlt` | A short description of the photo for people who can't see it |
| `byline` | Optional. Leave it out for "By the Haven Team". |
| `intro` | The blocks before the first heading |
| `sections` | Each section has a `heading` and its `blocks` |
| `sources` | Optional. A list of `{ "label": "...", "url": "https://..." }` |

Blocks can be in any order, in the intro or in a section:

```json
{ "type": "paragraph", "text": "..." }
{ "type": "why", "text": "..." }
{ "type": "quote", "text": "“...”", "attribution": "Name, Organisation" }
{ "type": "list", "items": ["...", "..."] }
```

Write links as `[link text](https://example.com)`. To link to another issue, use its folder name: `[CLB 4](dispatch:what-is-a-clb-level)`. Use `dispatch:hub` for the Dispatch hub.

The Join Haven box after the intro and the panels at the end of the page are added automatically.

While an issue is a draft, a `{ "type": "placeholder", "text": "[What goes here]" }` block shows a dashed box for missing material.

## Translations

Add one file per language next to `en.json`: `fr.json`, `ar.json`, `uk.json`, `es.json` or `fa.json`, with the same fields. Nothing else needs to change. Until a translation exists, that language shows the English text with a note saying it's in English.

## What the build checks

The build stops with a message naming the folder and field if:

- a required field is missing or in the wrong format
- the photo or share image isn't in `public/images/dispatch/`
- a related issue or a `dispatch:` link points to a folder that doesn't exist
- an issue that isn't a draft still has a placeholder box, a bracketed note like `[add link]`, or "go here"
- the five files in `messages/dispatch/` don't have the same keys
