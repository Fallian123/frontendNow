# AI-LOG – Fally (Schritt 4)

> Schritt 4 wurde nach Absprache mit Prof. Lammer allein bearbeitet.

## Einträge

| # | Datum | Tool | Prompt | Zweck | Übernommen | Korrigiert/Abgelehnt | Prüfmethode |
|---|---|---|---|---|---|---|---|
| 1 | 2026-12-13 | Claude (Projekt-Chat) | [P1](#p1) | Aufgabe analysieren, Scope und Reihenfolge festlegen | Reihenfolge B vor A, Format-Filter als Scope | … | Abgleich mit Angabe-PDF und Repo-Stand `e1930d2` |
| 2 | 2026-12-13 | Claude (Projekt-Chat) | [P2](#p2) | ESLint-Config + CI-Workflow entwerfen | Grundgerüst übernommen | … | `npm run lint` lokal, CI-Run, Block-Test (Screenshot) |
| 3 | 2026-12-13 | Claude (Projekt-Chat) | [P3](#p3) | Generieren des Features: Format Filter | Code übernommen | … | `npm run lint`, `npm run type-check`, `npm run build`, manuelles Testen mit `npm run dev` lokal, CI-Run, Block-Test |

## Prompt-Wortlaut

### P1
> Erstelle mir folgende Aufgabe einen Projektplan + Zeiteinschätzungen.

### P2
> Erstelle mir ein Grundgerüst für einen LINT Check und erstelle einen Plan, welche Dateien mitgeändert werden müssen, damit dieser Funktioniert 

### P3
> Erstelle mir den Code für einen Format-Filter im FrontendNow Projekt. Der Filter soll durch ein DropDown Menü auswählbar sein und die Filter-Optionen: Vortrag, Podium und Workshop enthalten

## Bewusst nicht mit AI erzeugt

**Stelle:** …
**Begründung:** …