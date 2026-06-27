# Portfolio 3D

Portfolio interactif avec scènes 3D, animations de scroll et effets visuels immersifs. Construit avec React, TypeScript et Spline.

## Fonctionnalités

- **Scène 3D interactive** — Intégration Spline avec éclairage dynamique
- **Scroll expansion** — Animation d'expansion au scroll
- **Text morphing** — Animation de texte avec effet gooey
- **Spotlight** — Éclairage directionnel dynamique
- **Gallery** — Galerie d'images avec transitions fluides
- **Responsive** — Design adaptatif mobile/desktop

## Stack technique

| Composant | Technologie |
|-----------|-------------|
| Framework | React 18 + TypeScript |
| Build | Vite |
| 3D | Spline Runtime |
| Styles | Tailwind CSS |
| Animations | CSS + JS |

## Installation

```bash
npm install
npm run dev
```

L'application démarre sur `http://localhost:5173`.

## Structure

```
src/
├── components/
│   ├── blocks/    # Composants de blocs (hero, gallery, spline)
│   └── ui/        # Composants UI (spotlight, gooey text)
├── App.tsx        # Point d'entrée
└── main.tsx       # Rendu React
```

## Composants

| Composant | Description |
|-----------|-------------|
| `scroll-expansion-hero` | Hero avec animation d'expansion au scroll |
| `gallery4` | Galerie d'images avec transitions |
| `splite` | Scène 3D Spline avec éclairage |
| `spotlight` | Effet spotlight directionnel |
| `gooey-text-morphing` | Animation de texte gooey |

## Auteur

**Mahmoudou Diallo** — [LinkedIn](https://linkedin.com/in/mahmoudou-diallo-qhse/)
