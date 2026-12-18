# Meep000 — Nutra creatives

[English](https://meep000-nutra.yellow-hare-1919.chatgpt.site/?lang=en) · [Русский](https://meep000-nutra.yellow-hare-1919.chatgpt.site/?lang=ru)

A bilingual portfolio featuring 18 full-length video ads in English, French, German and Norwegian.

## Viewing

Open `index.html` in a browser. To serve the folder locally, run `python3 -m http.server 8080` and open [localhost](http://localhost:8080/). The site needs no build step. The gallery and hover previews work locally. Full videos stream from the live site and require an internet connection.

## Language selection

The language selector updates the page and video player without reloading. A link ending in `?lang=ru` or `?lang=en` opens that language. The main URL uses the visitor’s saved choice and defaults to English. Video audio and embedded subtitles stay in the original language.

## Editing the gallery

Edit the ordered list in `app.js`. Each item specifies the media ID, language, aspect ratio and displayed duration. Use the same ID for all three assets.

- The player and direct links load the full ad from `https://meep000-nutra.yellow-hare-1919.chatgpt.site/full/ID.mp4`. Upload the full video there as H.264 with AAC audio. Silent countdowns after the ads have been removed.
- The gallery uses `media/ID.mp4` in this repository for a short muted preview on hover.
- The poster image is `media/thumb-ID.jpg`.

Keep the numbered links in the `noscript` block in `index.html` in gallery order and point them to the full videos.

Contact links are in the header and footer of `index.html`. The two self-hosted fonts have their licenses in `fonts/`.

The videos are supplied for portfolio viewing only. Some contain sensitive medical imagery. Their inclusion does not imply medical advice or product endorsement. No rights to reuse the advertising material are granted.
