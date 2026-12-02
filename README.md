# Adventskalender 2026

Eine leichtgewichtige, smartphone-optimierte Adventskalender-App in **Tannenbaum-Form** als HTML-Datei mit separater Konfigurationsdatei (`messages.js`). Sie funktioniert sowohl direkt lokal im Browser (`file://`) als auch online über GitHub Pages.

## Dateien

- **`index.html`** – Vollständige App (Tannenbaum-Oberfläche mit 24 gemischten Türen, Design, Animationen, Datumslogik und Briefkarten-Ansicht).
- **`messages.js`** – Separate Konfigurationsdatei für Titel, Jahr, Reihenfolge und alle 24 Guten-Morgen-Nachrichten.
- **`music.mp3`** – Hintergrundmusik, die bei jedem geöffneten Türchen abgespielt wird.

## Nachrichten anpassen

Öffne `messages.js` in einem beliebigen Texteditor und passe `window.ADVENT_CONFIG` an:

```js
window.ADVENT_CONFIG = {
  year: 2026,
  title: "Für dich im Advent",
  subtitle: "24 Guten-Morgen-Grüße voller Liebe",
  shuffleDoors: true, // true = durchmischt zum Suchen, false = 1 bis 24 sortiert
  doors: {
    1: {
      title: "Guten Morgen, mein Schatz", // optional
      message: "Deine Guten-Morgen-Nachricht für den 1. Dezember.",
      icon: "🎄", // optional: Weihnachts-Unicode-Icon in der Popup-Kopfzeile
      fact: "En Colombia la Navidad empieza con el Día de las Velitas." // optional: "Dato del día" am Ende des Popups
    }
    // ... 2 bis 24
  }
};
```

### Tages-Icon und „Dato del día“

- `icon` ist ein optionales Weihnachts-Unicode-Zeichen (z. B. `🎄`, `❄️`, `🔔`). Es erscheint im geöffneten Brief direkt vor dem Datum in der Kopfzeile.
- `fact` ist ein optionaler spanischer Text mit 2–3 Sätzen zu Weihnachtsbräuchen in Lateinamerika (Schwerpunkt Kolumbien). Er wird im Brief ganz unten unter der Überschrift „Dato del día“ angezeigt.
- Fehlt eines der Felder, wird einfach kein Icon bzw. kein Fakt angezeigt. Bestehende Nachrichten im String-Format funktionieren weiterhin.

## Hintergrundmusik

Beim Öffnen eines Türchens startet automatisch `music.mp3` im Hintergrund – bei jedem weiteren Türchen wieder von vorn. Die Musik läuft in Schleife und nur so lange, wie das Popup geöffnet ist; beim Schließen wird sie gestoppt. Die Datei muss im selben Ordner wie `index.html` liegen und kann jederzeit durch eine andere MP3 ersetzt werden.

## Datums-Sperre & Speicherung

- Jedes Türchen `N` (1–24) lässt sich ab dem **`N`. Dezember** des konfigurierten Jahres öffnen (z. B. am 5.12.2026 die Türchen 1 bis 5).
- Vor dem 1. Dezember zeigt der Kalender einen Countdown bis zum ersten Türchen an.
- Geöffnete Türchen werden lokal im Browser (`localStorage`) gespeichert und können jederzeit erneut gelesen werden.

## Vor dem 1. Dezember testen (Vorschaumodus)

Um beliebige Tage vorab zu testen, hänge einfach `?previewDate=YYYY-MM-DD` an die URL an:

- `index.html?previewDate=2026-11-26` (alle Türchen noch verschlossen + Countdown)
- `index.html?previewDate=2026-12-01` (nur Türchen 1 verfügbar)
- `index.html?previewDate=2026-12-06` (Türchen 1–6 verfügbar, Türchen 6 als „Heute“ markiert)
- `index.html?previewDate=2026-12-24` (alle 24 Türchen verfügbar)

Im Vorschaumodus erscheint oben eine kleine Test-Leiste zum schnellen Wechseln des Datums und zum Zurücksetzen der geöffneten Test-Türchen. Der reguläre Nutzer-Speicher bleibt davon unberührt.

## Auf dem Smartphone nutzen (GitHub Pages)

1. Öffne im GitHub-Repository **Settings → Pages**.
2. Wähle unter **Build and deployment → Source** die Option **Deploy from a branch**.
3. Wähle den Branch **`main`** und den Ordner **`/ (root)`** und klicke auf **Save**.
4. Nach etwa einer Minute ist der Kalender erreichbar unter:
   `https://branding93.github.io/advent/`

Tipp: Auf iOS (*Teilen → Zum Home-Bildschirm*) und Android (*Menü → Zum Startbildschirm hinzufügen*) lässt sich der Kalender wie eine eigene App auf dem Smartphone ablegen.
