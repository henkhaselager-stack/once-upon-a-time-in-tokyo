# Once Upon A Time in Tokio

Een mini web-app: een Sinterklaasgedicht dat paneel voor paneel (comic-stijl) tevoorschijn komt.
Deelbaar via één link — ideaal om te versturen via WhatsApp.

## Snel starten

Open `index.html` in een browser, of serveer de map lokaal:

```
cd once-upon-a-time-in-tokio
python3 -m http.server 8000
```

Ga naar `http://localhost:8000`.

## Hoe het werkt

- **Splash screen**: Sinterklaas (in het rood) op de 3D-maan (Watcher/Watchmen-stijl) met een gele tekstbalk onderin. Tik op **BEGIN** of swipe naar rechts.
- **Lezer**: 12 panelen — één per stad (Tokio → Amsterdam → Accra → Parijs → Dubai → Londen → Milaan → Barcelona → Berlijn → Lissabon → Los Angeles → Osaka). Elke pagina heeft een eigen neon nacht-achtergrond (`assets/cities/*.svg`), een stadstitel "ONCE UPON A TIME IN …" en 4 regels tekst. Swipe (touch/muis), pijltjestoetsen, pijlen, stippen. Deep-link: `…/#5` opent direct paneel 5.
- **Muziek**: zet je Suno-track neer als `music.mp3` in deze map. De muziek start automatisch bij de eerste tik (autoplay-regels) en kan met de ronde knop rechtsboven aan/uit.
- **Delen**: op het laatste paneel zit een knop **DEEL VIA WHATSAPP** (wa.me) en **KOPIEER LINK**.

## Het gedicht aanpassen

Bewerk de regels in `script.js`: het `POEM`-array wordt automatisch gevuld met 12 stanza's (één per stad in `CITIES`) van elk 4 regels — vervang de placeholders `(regel 2 — jouw gedicht)` etc. door je eigen tekst. Pas evt. de stadsnamen/vlaggen aan in `CITIES`.

## Afbeeldingen

- `assets/og-image.png` is de preview die WhatsApp toont bij de link (1200×630).
- `assets/moon.svg` is het favicon; `assets/icon-*.png` de app-iconen.
- Wil je de previewafbeelding opnieuw maken? Run `python3 tools/make_images.py` (vereist Pillow).

## Publiceren (zodat je een link hebt)

- **GitHub Pages**: push deze map naar een GitHub-repo → Settings → Pages → Deploy from branch → root. De link is dan `https://<user>.github.io/<repo>/`.
- **Netlify Drop**: sleep de map naar [app.netlify.com/drop](https://app.netlify.com/drop) — je krijgt direct een `*.netlify.app`-link.
- **Vercel**: importeer de repo op [vercel.com](https://vercel.com), kies "static site", geen build nodig.

Zet in de repo-instellingen bij Pages de HTTPS-link in je WhatsApp-bericht, dan Verschijnt de og-preview automatisch.

## Bestanden

```
index.html          splash + lezer
style.css           comic-styling (halftone, gele panelen, Bangers/Comic Neue)
script.js           steden (CITIES) + gedicht (POEM) + swipe-logica + muziek + delen
manifest.json       PWA manifest
music.mp3           ← jouw Suno-track hier neerzetten
assets/             iconen + og-image + moon.png (3D maan)
assets/cities/      12 neon nacht-achtergronden (één per stad, SVG)
tools/              generator voor previewafbeeldingen
```
