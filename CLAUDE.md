# Schule – Projektregeln

Lern-Tools für David (Schüler). Alle Tools liegen in diesem Repo, werden per GitHub Pages
ausgeliefert und laufen am iPad/iPhone. Markus (Entwickler) arbeitet nur am iPhone, also
nur Dinge tun, die sich dort bedienen lassen (Merge über GitHub-Link, kein Terminal).

## Stack
- Reines HTML, CSS und JavaScript. Kein Build-Schritt, kein npm, keine Frameworks.
- Je Tool eine `index.html` (Daten und Logik oft in derselben Datei oder einer `.js`).
- Hosting: GitHub Pages, `https://g07d1.github.io/Schule/`. Alle Tools teilen sich diesen
  Ursprung, also auch localStorage und Login.
- Backend: ein Supabase-Projekt (Ref `reithvwizkydktydpwni`), nur per REST-RPC
  (`/rest/v1/rpc/<funktion>`) mit dem öffentlichen publishable Key im Client.
  Keine Service-Keys, keine Secrets im Repo.

## Ordnerstruktur
```
index.html            Startseite mit Kacheln (Web-App fürs iPad)
manifest.webmanifest  apple-touch-icon.png  icon-512.png
englisch/             Zwischenseite Englisch: Kacheln Vokabeln und Language Lessons (Units)
vokabeln/             Vokabeltrainer: index.html, konzept.html, theme-wortwind.js
mathe/                index.html (Menü), gleichungen.html, garage.html, kurzprobe.html
nt/                   NT-Probe-Trainer (Strom, Magnetfeld, Bewegung): index.html
deutsch/              Sachtexte: index.html, texte.js
lernlandkarten/       Vorlagen der Lehrerin (siehe unten)
.claude/agents/       Subagenten: tester, lehrplan-pruefer
```
Neue Tools (z. B. WiB) bekommen einen eigenen Unterordner und eine Kachel auf der
Startseite.
Fächer mit mehreren Tools bekommen eine Zwischenseite (Beispiel `englisch/`) mit eigenen
Kacheln und einem Zurück-Link `../`. Die Tool-Ordner bleiben auf oberster Ebene
(`vokabeln/` nicht verschieben, sonst brechen die Weiterleitungen aus den alten Repos).

## Regeln
- Links und Skripte **relativ** (`texte.js`, `../`), nie mit `/Schule/…` oder
  `/Vokabeltrainer/…` als Wurzelpfad. Jedes Tool muss in seinem Ordner eigenständig laufen.
- Tools beim Umzug oder Umbau in ihrer Funktion nicht verändern. Änderungen nur auf Auftrag.
- Das iPad ist das Hauptgerät. Große Tippflächen, kein Hover, kein Rechtsklick,
  `viewport-fit=cover` und Safe-Area beachten.
- Texte für David auf Deutsch, einfach und ermutigend.
- Kein Tool darf Daten an fremde Dienste senden. Erlaubt sind nur Supabase und Google Fonts.
- Die alten Repos (Vokabeltrainer, Mathe, NT--Probe, Deutsch-Sachtexte) enthalten nur
  noch eine Weiterleitung in `index.html`. Dort nichts Neues bauen.

## Login und Fortschritt (zwei Verfahren, nicht vermischen)
- **`vt_login`** (Vokabeln und Mathe/Garage): localStorage-Schlüssel mit den Zugangsdaten.
  Vokabeln nutzt `vt_load`, `vt_save`, `vt_log`, `vt_badge_add`, `vt_set_save`,
  `vt_set_delete`, `vt_report`, `vt_pin_change`. Mathe/Garage nutzt `mathe_log` und
  `mathe_report`. Wer sich in einem der beiden anmeldet, ist im anderen schon angemeldet.
- **Name + PIN** (NT): localStorage-Schlüssel `acct` (Name, PIN) und `p:<hash>`
  (lokaler Fortschritt). Hash = SHA-256 von `name.toLowerCase() + ":" + pin`.
  Sync über die RPCs `load_progress` und `save_progress`.
- Deutsch-Sachtexte hat keinen Login und keinen Server.
- Bekannt und unkritisch: Schlüssel `garage-v1` (lokaler Garage-Fortschritt) wurde beim Umzug
  bewusst aufgegeben.
- Neue localStorage-Schlüssel immer mit Tool-Präfix (`wib_…`), damit sich nichts überschreibt.
  Kein neuer allgemeiner Schlüssel wie `acct`.
- Supabase-Änderungen (Tabellen, Funktionen) nie ohne Rückfrage bei Markus, auch nicht
  über den Supabase-Zugang.

## Lernlandkarten (Grundlage für Inhalte)
Die Lernlandkarten sind Karten der Lehrerin, die ein Thema und die Lernziele der Klasse
festlegen. Neue Aufgaben, Vokabeln, Texte oder Fragen werden **aus der Lernlandkarte**
abgeleitet, nicht aus dem Gedächtnis erfunden.
- Die Themen Mathe, Englisch und Deutsch der bisherigen Proben sind abgeschlossen.
  Die Karten dazu sind nicht mehr dringend, wichtig werden sie für **neue Themen**.
- Ablage: `lernlandkarten/<fach>-<thema>.md`. Markus liefert den Text der Karte (bei
  Fotos: abtippen lassen und gegenlesen). Ohne vorliegende Karte keine neuen Inhalte
  erfinden, sondern bei Markus nachfragen.
- Jede Datei nennt oben Fach, Thema, Datum der Probe und die Lernziele als Liste.
- Inhalte im Tool bleiben beim Wortlaut und Niveau der Karte (Fachbegriffe, Schreibweise).
- Karten und Schulbuchseiten kommen oft als Screenshot. Sie werden abgetippt und von Markus
  gegengelesen. **Das Repo ist öffentlich:** Screenshots und längere Originaltexte aus
  Schulbuch oder Karte nicht ins Repo legen, nur Lernziele und eigene Zusammenfassungen.

## Arbeitsweise
- Schrittweise, vor größeren Änderungen kurz ankündigen, was geplant ist.
- Änderungen auf einem Branch `claude/<thema>-…`. Markus merged über den GitHub-Link
  am iPhone. Nicht direkt auf `main`.
- Vor dem Übergeben `tester` (Links, Pfade, Konsole, Login) laufen lassen. Bei neuen
  Inhalten zusätzlich `lehrplan-pruefer`.
- Der Stop-Hook meldet "unpushed commit(s)" auch dann, wenn schon gepusht ist
  (flacher Klon). Mit `git ls-remote origin <branch>` gegen `git rev-parse HEAD` prüfen.

## Brain
Markus' gemeinsames Gedächtnis liegt im Repo G07d1/Brain.
- Zu Beginn jeder Session: Brain einbinden, dann
  profil.md, regeln.md und projekte/schule.md lesen.
  Die Regeln dort gelten auch hier.
- Ist das Brain nicht erreichbar: Markus sofort
  Bescheid geben, nicht ohne weitermachen.
- Am Ende der Session: Änderungen für
  projekte/schule.md im Brain vorschlagen (Stand,
  Entscheidungen, nächste Schritte) und erst nach
  Markus' Go committen.
