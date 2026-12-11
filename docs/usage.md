# Add a solved.ac card to your GitHub profile

[한국어](../README.md) · **English** · [简体中文](../README.zh-CN.md) · [日本語](../README.ja.md)

[![Full-width solved.ac profile card](https://boj-badge-studio.vercel.app/api/badge?handle=gamerinl10n&width=full&motion=ranked&progress=1)](https://boj-badge-studio.vercel.app/)

## Get started

1. Open [BOJ Badge Studio](https://boj-badge-studio.vercel.app/) and choose English in the language menu.
2. Look up the handle from your solved.ac profile URL.
3. Choose full width for rating history and difficulty distribution, or half width to pair two cards. Select Auto to follow the viewer's color preference.
4. Copy the generated snippet into the README of your GitHub profile repository. Keep the entire HTML snippet outside code fences. Preview and commit.

## Direct embed

Replace both instances of YOUR_HANDLE.

```md
[![solved.ac tier](https://boj-badge-studio.vercel.app/api/badge?handle=YOUR_HANDLE&width=full&motion=ranked&progress=1)](https://solved.ac/u/YOUR_HANDLE)
```

| Query | Values |
| --- | --- |
| width | full, half |
| layout | card, compact |
| theme | light, dark (Auto uses two URLs in a picture element) |
| icon | crest, gem, blades, tier |
| motion | ranked, sparkle, shine, off |
| color, gradient | Six hex digits without # |
| palette | forest |
| skin | plain, stars, glow, holo, pixel (full cards) |

Set `history=0` or `distribution=0` to hide charts. Rank and history depend on available data. GitHub caches images, so updates can take time. No API credentials are needed for public embeds.

[Back to README](../README.md)
