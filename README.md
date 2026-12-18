# Meep000 — Nutra creatives

[English](https://meep000-nutra.yellow-hare-1919.chatgpt.site/?lang=en) · [Русский](https://meep000-nutra.yellow-hare-1919.chatgpt.site/?lang=ru)

A bilingual portfolio featuring a 24-second showreel and nineteen video excerpts in English, French, German and Norwegian.

## Viewing

Open `index.html` in a browser. To serve the folder locally, run `python3 -m http.server 8080` and open [localhost](http://localhost:8080/). The site uses relative paths and has no build step or external runtime dependencies.

## Language selection

The language selector updates the page and video player without reloading. A link ending in `?lang=ru` or `?lang=en` opens that language. The main URL uses the visitor’s saved choice and defaults to English. Video audio and embedded subtitles stay in the original language.

## Editing the gallery

Edit the ordered list in `app.js`. Each item specifies the media ID, language, aspect ratio and displayed duration. Add a matching `media/ID.mp4` (H.264 with AAC audio) and `media/thumb-ID.jpg` poster. Keep the fallback links in `index.html` in sync. The showreel uses `media/showreel.mp4` and `media/reel.jpg`.

Contact links are in the header and footer of `index.html`. The two self-hosted fonts have their licenses in `fonts/`.

The video excerpts are supplied for portfolio viewing only. No rights to reuse the advertising material are granted.
