# Lernlandkarten

Hier liegen die Lernlandkarten der Lehrerin als Text, eine Datei je Thema:
`<fach>-<thema>.md`, zum Beispiel `mathe-prozente.md`.

Aufbau einer Datei:

```
# <Fach>: <Thema>
Probe am: <Datum>

## Lernziele
- …
- …

## Begriffe und Beispiele (wie auf der Karte)
- …
```

Die Karten sind die Grundlage für neue Inhalte. Siehe `CLAUDE.md`. Der Subagent
`lehrplan-pruefer` gleicht die Inhalte der Tools mit diesen Dateien ab.
