# Linie F – Konferenzplattform für FrontendNow 2026

Teamprojekt im Kurs „NextGen Web Frontends“ (2026).
Team: Christian Fally, Jakob Pronebner

Linie F stellt das Programm der Konferenz FrontendNow als Liniennetz dar: Jeder Track ist eine Linie, jede Session eine Station, „Mein Programm“ die persönliche Route.

## Voraussetzungen

- Node.js `^22.18.0` oder `>=24.12.0`
- npm
- Git

## Setup

```bash
git clone https://github.com/Fallian123/frontendNow.git
cd frontendnow
npm install
npm run dev
```

Die Anwendung läuft danach unter der Adresse, die Vite im Terminal ausgibt (standardmäßig http://localhost:5173).

## Projektstruktur

```text
docs/schritt1/          Planungs- und Architekturdokumente (01–04)
tokens/tokens.css       Design Tokens (primitiv + semantisch)
src/
├── components/
│   ├── base/           generische UI-Primitives
│   ├── features/       Komponenten mit Konferenzlogik
│   └── layout/         Header, Footer
├── composables/        useConferenceData, useSchedule
├── data/               conference-data.json
├── types/              Typen des Datensatzes
├── utils               Format Helper
├── views/              eine Komponente je Route
└── router/             Routendefinitionen
```

## Dokumentation (Schritt 1)

1. [Branding & Design Tokens](docs/schritt1/01-branding-design-tokens.md)
2. [ADR Komponenten- und Ordnerarchitektur](docs/schritt1/02-architektur-adr.md)
3. [State-Management-Konzept](docs/schritt1/03-state-management-konzept.md)
4. [ADR Projekt-Setup](docs/schritt1/04-technologie-adr.md)

## Rendering-Strategie (Schritt 2)

Begründete Zuordnung je Anwendungsteil: [ADR Rendering-Strategie](docs/schritt2/01-rendering-strategie-adr.md)

| Teil | Ziel-Strategie | Stand in Schritt 2 |
| :--- | :--- | :--- |
| Speaker-Profile `/speaker/:id` | SSG | CSR-Route je ID (simuliert) |
| Session-Detail `/session/:id` | SSG | CSR-Route je ID (simuliert) |
| Übersicht `/` | SSG + clientseitiger Filter (Szenario: SSR/ISR) | CSR |
| Mein Programm `/mein-programm` | CSR | CSR |

Start- und Build-Befehle sind unverändert (`npm run dev`, `npm run build`).

## Arbeitsweise

- `main` enthält nur reviewte Stände.
- Jede Änderung erfolgt auf einem eigenen Branch (`feat/…`, `docs/…`) und wird per Pull Request gemerged.

## Qualitäts-Gate (Schritt 4)

Bei jedem Pull Request auf `main` führt GitHub Actions ([lint.yml](.github/workflows/lint.yml)) ESLint und den TypeScript-Type-Check aus. Schlägt einer davon fehl, verhindert ein Branch-Ruleset den Merge. Die Regeln stehen in [eslint.config.js](eslint.config.js), u. a. gegen `any`, ungenutzte Variablen und Magic Numbers.

Lokal vor dem Push prüfen:
```bash
npm run lint         # ESLint, bricht auch bei Warnungen ab
npm run type-check   # vue-tsc
npm run build        # Produktions-Build (läuft nicht in der CI)
```

AI-Protokoll zu diesem Schritt: [AI-LOG Fally](docs/schritt4/AI-LOG-fally.md)

## AI-Reflexion

### Was hat euch beim AI-Einsatz in diesem Schritt am meisten überrascht — positiv oder negativ — und warum?
Positiv überrascht hat mich, wie gut der AI generierte Code funktioniert hat. Der Filter hat auf Anhieb richtig und zuverlässig funktioniert. Es gab keine Fehlermeldungen, welche nachträglich noch mühsam nachkontrolliert werden müssen. Dies wurde auch durch die im AI-Log dokumentierten Tests bewiesen. Alle drei Filteroptionen des neuen DropDowns haben sofort richtig gefiltert.

Negativ überrascht hat mich, dass die Hilfe für GitHub Einstellungen ungenau beschrieben war. Der Weg, wie man zu den richtigen Einstellungen für die Rulesets kommt, war nicht gut beschrieben und hat mich eher zu den Account-Einstellungen geführt als zu den Repository-Einstellungen. Das kann im Ernstfall ein Problem sein, wenn man in falschen Menüpunkten Einstellungen ändert.

### Eine konkrete Stelle, an der ihr einen AI-Vorschlag bewusst abgelehnt oder starkverändert habt — was war der Auslöser?
Durch die geringe Komplexität unseres Projekts, kommt man bei aktuellen KI Modellen (Claude Opus 5.5) schwer an dessen Grenzen. Daher muss man nur sehr wenige Punkte wirklich stark Verändern oder Ablehnen, da die Modelle eher an großen Code-Basen scheitern oder durch überfüllten Kontext den Überblick verlieren. Dies ist beides bei uns nicht der Fall.

Bei Schritt 4 habe ich jedoch die erste Empfehlung hinterfragt, das AI-Log als Tabelle zu führen. Meine Bedenken lagen zum einen bei der Übersichtlichkeit der Tabelle im Markdown-Dokument und zum anderen an dem veränderten Format. Davor haben wir das AI-Log immer als Liste geführt. Nachträglich habe ich es doch übernommen, da es die übersichtlichste Variante war.

### Wo würdet ihr AI künftig bewusst nicht einsetzen — und warum nicht?
Es darf auf keinen Fall die menschliche Komponente fehlen. Sobald man zu viel Arbeit durch die AI übernehmen lässt, übersieht man selber Punkte, die sonst nicht übersehen worden wären. Gesehen habe ich das beim übernehmen vom AI-Diff fürs Quality-Gate und bei dem Erstellen der Commit-Message zum AI-Code.

Daher würde ich, bei AI-generierten Code immer noch die Tests selber machen und die Features manuell kontrollieren, ob diese auch so funktionieren, wie man sich das selber vorstellt. Konkret bei frontendNow habe ich z.B. die drei Filtereinstellungen im Dev-Modus getestet, damit ich kontrollieren kann, ob dieser auch funktioniert. AI-Tools wie Claude Code können solche Tests grundsätzlich automatisiert ausführen, trotzdem würde ich die fachliche Kontrolle selbst machen.

Weiters sollten Menschen die Design-Entscheidungen selber treffen und AI höchstens zur Ausformulierung dieser ADRs verwenden.

> Schritt 4 wurde nach Absprache mit Prof. Lammer allein bearbeitet. Die gemeinsame Schlussbemerkung entfällt daher, da es keine zweite Perspektive zum Abgleich gibt.