# Motion presets — référence adaptable

Les valeurs sont des points de départ. Le rôle, la distance, le contenu et la vitesse réelle de l'appareil déterminent le résultat final.

## Durées indicatives

| Rôle | Plage de départ | Utilisation |
|---|---:|---|
| Feedback de contrôle | 120–180 ms | Pression, sélection, validation légère |
| Micro-interaction | 120–220 ms | Bouton, icône, changement d'état local |
| Petit panneau | 180–300 ms | Menu, tooltip, accordéon |
| Transition de vue | 280–520 ms | Navigation ou panneau majeur |
| Sortie non prioritaire | 100–180 ms | Retrait visuel après action |

Un feedback direct ne devrait pas attendre une animation longue. Les animations d'entrée décalées ne changent jamais l'ordre logique du contenu.

## Courbes CSS

```css
:root {
  --ease-enter: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-exit: cubic-bezier(0.7, 0, 0.84, 0);
  --ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);
  --duration-micro: 160ms;
  --duration-panel: 260ms;
  --duration-view: 380ms;
}

.control {
  transition:
    transform var(--duration-micro) var(--ease-standard),
    background-color var(--duration-micro) var(--ease-standard);
}

.panel[data-state="open"] {
  animation: panel-enter var(--duration-panel) var(--ease-enter) both;
}

@keyframes panel-enter {
  from { opacity: 0; transform: translateY(0.5rem) scale(0.99); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
}
```

L'override global est une sécurité de dernier recours, pas un remplacement de l'analyse des animations continues ou des effets pilotés par JavaScript.

## Paramètres de ressort

| Sensation | Stiffness | Damping | Mass | Usage |
|---|---:|---:|---:|---|
| Contrôle précis | 500 | 40 | 1 | Composant petit, retour rapide |
| Interface standard | 320 | 32 | 1 | Panneau ou menu |
| Mouvement ample | 220 | 28 | 1.2 | Élément grand, arrivée douce |

Dans une API prenant ces paramètres, fournir les trois explicitement et inspecter le dépassement. Un ressenti « spring » ne justifie pas un rebond visible sur un état critique.

## Web Animations API sans dépendance

```js
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function reveal(element) {
  if (reducedMotion.matches) {
    element.style.opacity = "1";
    return null;
  }

  return element.animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    {
      duration: 220,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      fill: "both",
    },
  );
}
```

Pour une application persistante, écouter aussi `change` sur la MediaQuery et annuler une animation active si la préférence change pendant son exécution.

## Chorégraphie

- Définir un élément principal et garder les éléments de soutien sobres.
- Démarrer les éléments secondaires avec un décalage court, idéalement 20–50 ms.
- Limiter une séquence à quelques éléments ou à un seul groupe.
- Ne pas utiliser de décalage pour du contenu déjà présent et disponible au chargement.
- À l'arrivée de l'utilisateur, prioriser l'interaction sur le spectacle.

## Performance et fallback

- Vérifier une trace avec outils navigateur : style, layout, paint et compositing.
- Le coût de `clip-path` dépend de la forme et du moteur ; mesurer les cas réels.
- Ne pas laisser de `will-change` statique sur tous les éléments d'une liste.
- View Transitions : garder la navigation fonctionnelle sans l'API et respecter le focus.
- Scroll-Driven Animations : fournir un état final lisible si les animations liées au scroll sont ignorées.
- Dans Motion ou GSAP, utiliser les APIs et patterns déjà installés dans le dépôt.
