# Design tokens — base de départ

Adapter les valeurs à la marque après vérification sur les écrans réels. Ces tokens sont une base sémantique, pas une palette universelle.

## Tokens CSS

```css
:root {
  color-scheme: light;

  /* Surfaces et encre : modifier les valeurs ensemble pour préserver la hiérarchie. */
  --surface-canvas: oklch(98.5% 0.008 250);
  --surface-raised: oklch(100% 0 0);
  --surface-sunken: oklch(95% 0.012 250);
  --ink-primary: oklch(22% 0.025 255);
  --ink-secondary: oklch(43% 0.025 255);
  --ink-muted: oklch(55% 0.02 255);
  --border-subtle: oklch(88% 0.012 250);
  --border-strong: oklch(70% 0.02 250);

  /* Un accent de marque, décliné en rôles d'interaction. */
  --accent: oklch(53% 0.17 250);
  --accent-hover: oklch(46% 0.17 250);
  --accent-soft: oklch(93% 0.035 250);
  --on-accent: oklch(99% 0.005 250);
  --state-success: oklch(52% 0.14 150);
  --state-warning: oklch(68% 0.14 75);
  --state-danger: oklch(53% 0.19 25);

  --font-display: "A chosen display face", Georgia, serif;
  --font-body: "A chosen text face", system-ui, sans-serif;
  --font-mono: ui-monospace, "SFMono-Regular", Consolas, monospace;

  /* Base 16 px. Multiplicative scale with a fluid display range. */
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-md: 1rem;
  --text-lg: 1.25rem;
  --text-xl: clamp(1.5rem, 1.2rem + 1vw, 2rem);
  --text-2xl: clamp(2rem, 1.25rem + 2.5vw, 3.5rem);
  --text-display: clamp(2.75rem, 1.2rem + 5.2vw, 6.5rem);

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;
  --space-section: clamp(4rem, 9vw, 9rem);

  --measure-copy: 65ch;
  --content-max: 80rem;
  --radius-control: 0.5rem;
  --radius-panel: 1rem;
  --focus-ring: 0 0 0 3px var(--surface-canvas), 0 0 0 6px var(--accent);
}

@media (prefers-color-scheme: dark) {
  :root[data-theme="system"] {
    color-scheme: dark;
    --surface-canvas: oklch(17% 0.018 255);
    --surface-raised: oklch(21% 0.02 255);
    --surface-sunken: oklch(14% 0.016 255);
    --ink-primary: oklch(94% 0.01 250);
    --ink-secondary: oklch(77% 0.018 250);
    --ink-muted: oklch(67% 0.02 250);
    --border-subtle: oklch(31% 0.02 255);
    --border-strong: oklch(43% 0.02 255);
    --accent: oklch(72% 0.13 245);
    --accent-hover: oklch(79% 0.12 245);
    --accent-soft: oklch(28% 0.05 245);
    --on-accent: oklch(18% 0.03 245);
  }
}
```

## Typographic roles

```css
body {
  background: var(--surface-canvas);
  color: var(--ink-primary);
  font: 400 var(--text-md) / 1.6 var(--font-body);
}

.display {
  max-width: 14ch;
  font: 600 var(--text-display) / 0.98 var(--font-display);
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.prose {
  max-width: var(--measure-copy);
}

.data,
.price,
.timestamp {
  font-variant-numeric: tabular-nums;
}
```

## Règles de composition

- Utiliser un conteneur centré avec une largeur maximale ; ne pas étirer les lignes au-delà de la mesure de lecture.
- Garder l'échelle d'espacement courte. Ajouter un token uniquement si le même besoin se répète.
- Définir les colonnes au niveau de la composition, pas par des largeurs ponctuelles sur chaque enfant.
- Réserver les espacements de section aux transitions de chapitre ou de priorité.
- À moins de 40rem, réduire les colonnes, mais aussi reconsidérer l'ordre et les alignements.
- Au-dessus de 90rem, augmenter le vide ou la taille des médias, pas la longueur des paragraphes.

## Vérification couleur

- Contrôler la luminance de chaque paire effectivement rendue avec un outil WCAG.
- Niveau AA : contraste minimum 4.5:1 pour texte normal, 3:1 pour grand texte et composants graphiques concernés.
- Viser 7:1 pour du texte dense ou central lorsque la palette le permet.
- Ne pas supposer que deux valeurs `oklch()` proches ont le contraste requis : le chroma et le fond comptent.
- Contrôler les combinaisons dans les thèmes clair et sombre, y compris les états de focus.
- Ajouter texte, icône ou forme quand une couleur seule porte une signification.
- Consulter la cible navigateur avant d'utiliser `oklch()` sans fallback ; ne pas convertir à l'aveugle.
