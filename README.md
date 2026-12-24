# NICHT ZUSTÄNDIG!

**Die Superhelden-Verwaltungs-Simulation.** Zehn Arbeitstage im Amt für Heldenangelegenheiten: Vorgänge mit Frist, Pressestelle, Sockenverkauf, Kleinanzeigen und ein Helfer namens Käpt'n Klammer. Optik: Windows 3.1, mit Absicht.

## Spielen

`index.html` im Browser öffnen. Es gibt keinen Build-Schritt und keine Abhängigkeiten; reines HTML, CSS und JavaScript.

## Aufbau

- `index.html` – Einstieg
- `css/style.css` – Oberfläche
- `js/data.js` – alle Texte und Spielwerte
- `js/art.js` – Grafik, im Code gezeichnet
- `js/game.js` – Spiellogik
- `fonts/` – Pixelschrift
- `trailer/` – Trailer als MP4

## Deployment

Bei jedem Push auf `main` lädt `.github/workflows/deploy.yml` das Spiel per FTP auf den Webspace. Die Zugangsdaten liegen als Secrets im Repository, der Zielordner in der Variable `FTP_DIR`.

## Hinweise

Die Schrift in `fonts/` stammt aus dem Projekt [98.css](https://github.com/jdan/98.css) (MIT-Lizenz). Alle Figuren sind Parodien; Ähnlichkeiten mit echten Behörden sind unvermeidlich.
