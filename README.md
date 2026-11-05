# Frontend Assessment — Landing page interactive

Intégration d'une landing page à partir d'une maquette, réalisée pour un **test technique frontend**. Elle est construite avec **React**, **Tailwind CSS** et **Framer Motion**, avec des animations SVG liées au scroll et un thème clair / sombre.

## Fonctionnalités

- **Faisceau lumineux animé** : effet de rayon lié au scroll (`useScroll`, `useTransform`), avec particules et halos en SVG
- **Thème clair / sombre** : bouton dans la barre de navigation
- **Rendu fidèle à la maquette** : effets de verre dépoli (glassmorphism), dégradés, micro-animations
- **Responsive** du mobile aux écrans haute définition, avec menu mobile

## Sections

| Composant | Contenu |
|---|---|
| `Navbar` | Navigation, menu mobile, bouton contact, changement de thème |
| `Hero` | Section d'accroche avec le faisceau lumineux animé |
| `PainPoint` | Présentation du problème adressé |
| `HowItWorks` | Étapes de fonctionnement |

## Stack technique

| Élément | Technologie |
|---|---|
| Framework | React 19 (Vite) |
| Style | Tailwind CSS, PostCSS, Autoprefixer |
| Animations | Framer Motion |
| Visuels | SVG sur mesure (faisceau, rayons, particules) |
| Qualité | ESLint |

## Structure

```
src/
├── assets/       # SVG et images (faisceau, particules, rayons…)
├── components/   # Navbar, Hero, PainPoint, HowItWorks
├── App.jsx       # Composition des sections
└── index.css     # Styles globaux, variables de thème, Tailwind
```

## Lancer en local

Prérequis : Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
```

Build de production :

```bash
npm run build
npm run preview
```

## Auteur

**Yosra Dab** — Ingénieure logiciel Full Stack · [Portfolio](https://yosradab.vercel.app) · [GitHub](https://github.com/yosradab) · [LinkedIn](https://linkedin.com/in/yosradab)
