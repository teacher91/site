---
name: pro-motion-design
description: "Conçoit et implémente des animations web utiles, précises, accessibles et fluides, avec chorégraphie et physique d'interface. À activer pour transitions, micro-interactions, motion system ou animation de page — « anime cette interface », « motion design web », « add polished UI motion », « design an interface transition »."
---

# Pro motion design

Le mouvement explique une relation spatiale, un changement d'état ou une priorité. Si l'animation ne clarifie rien, ne pas l'ajouter.

## Avant de commencer

Identifier avant de proposer une courbe ou un effet :

- Action, état de départ, état d'arrivée et information qui change.
- Élément qui doit attirer l'attention et éléments qui doivent rester stables.
- Distance, direction, taille, fréquence et criticité de l'interaction.
- Framework, moteur de motion, conventions CSS et transitions déjà utilisés.
- Cibles navigateur, appareils, budget de performance et préférences d'accessibilité.
- Références de marque, temporalité et comportements qui ne doivent pas bouger.

Valeurs par défaut si le cadrage manque :

- Animations courtes, déclenchées par une action réelle, jamais décoratives en boucle.
- CSS natif pour un cas simple ; réutiliser Motion, GSAP ou l'outil déjà installé.
- Aucune nouvelle dépendance avant d'avoir prouvé que la stack existante ne suffit pas.
- Alternative réduite : état final immédiat ou fondu bref, sans déplacement important.
- Ne pas animer un chargement si cela retarde ou masque l'accès au contenu.

## Protocole d'exécution

1. **Lire le contexte.** Repérer moteur, styles, états UI, conventions, tests et navigateurs visés.
2. **Nommer l'intention.** Écrire la relation ou l'état que le mouvement rend plus compréhensible.
3. **Tracer les états.** Décrire état initial, intermédiaire éventuel, état final, interruption et annulation.
4. **Choisir la propriété.** Privilégier `transform` et `opacity`, puis `clip-path` avec vérification.
5. **Choisir le timing.** Adapter durée, distance et masse perçue à la taille et à l'importance de l'élément.
6. **Composer la chorégraphie.** Établir un élément directeur, puis des décalages courts et non nécessaires à la compréhension.
7. **Implémenter avec l'outil présent.** Ne mélanger CSS, Web Animations, Motion et GSAP que si leur responsabilité est claire.
8. **Traiter l'accessibilité.** Implémenter `prefers-reduced-motion` avant de considérer le mouvement fini.
9. **Traiter les interruptions.** Empêcher doubles déclenchements, états fantômes et animations qui se poursuivent après fermeture.
10. **Mesurer.** Vérifier les frames, le layout, le coût des propriétés et les performances sur un appareil modeste.
11. **Tester les scénarios.** Clavier, tactile, répétition rapide, retour arrière, réduction du mouvement et chargement lent.
12. **Livrer.** Décrire intention, paramètres, fallback, fichiers modifiés et preuve de vérification.

## Règles de mouvement

- Chaque animation doit justifier sa fonction : spatialisation, état système, hiérarchie ou feedback.
- Ne jamais employer `ease` ou `linear` par défaut sur une transition d'interface.
- Définir une courbe `cubic-bezier()` motivée ou un ressort amorti avec `stiffness`, `damping` et `mass`.
- Calibrer une micro-interaction entre 120 et 220 ms en général.
- Calibrer un changement de vue entre 280 et 520 ms en général.
- Les plages sont des repères ; tester la perception réelle, la distance et la latence.
- Un élément plus grand ou se déplaçant plus loin peut nécessiter plus de temps, sans devenir lent.
- Réserver les délais à une séquence narrative ; le retour d'une action utilisateur ne doit pas attendre.
- Limiter les cascades d'entrée : décalages faibles, groupe court, contenu exploitable immédiatement.
- Animer en priorité `transform` et `opacity`, qui évitent généralement une mise en page répétée.
- N'animer `clip-path` qu'après vérification du coût sur les navigateurs cibles.
- Ne jamais animer continuellement `width`, `height`, `top`, `left` ou `box-shadow`.
- Pour une taille variable, préférer une stratégie qui ne force pas de layout à chaque frame.
- N'ajouter `will-change` qu'en cas de mesure, sur un nombre limité d'éléments et pour une durée courte.
- Retirer ou neutraliser un mouvement qui fait clignoter, trembler ou provoquer une fatigue visuelle.
- Respecter `prefers-reduced-motion: reduce` dans CSS et dans tout moteur JavaScript utilisé.
- En réduction, supprimer parallaxe, grands déplacements, zooms et mouvement répétitif.
- Laisser le changement d'état, le focus et le feedback visibles sans animation.
- Ne pas bloquer le focus, le clic ou la mise à jour des données jusqu'à la fin d'une transition.
- Pour une navigation, préserver le comportement natif si la View Transitions API n'est pas disponible.
- Toute amélioration via View Transitions ou Scroll-Driven Animations doit avoir un fallback fonctionnel.
- Détecter la stack avant d'utiliser Motion ou GSAP ; ne pas les imposer pour un simple fondu.
- Consulter [references/motion-presets.md](references/motion-presets.md) pour courbes, ressorts et exemples.

## Gestion de l'état et du cycle de vie

- Un changement d'état doit être possible sans dépendre de l'événement `animationend`.
- Quand l'utilisateur agit de nouveau, interrompre ou remplacer proprement l'animation précédente.
- Désabonner observateurs, timers et écouteurs lors du démontage du composant.
- Éviter les boucles qui continuent quand l'élément est hors écran ou la page en arrière-plan.
- `visibility`, `inert`, focus et ordre de lecture doivent rester cohérents pendant une transition.
- Les animations d'entrée ne doivent pas empêcher les technologies d'assistance d'atteindre le contenu.
- Ne pas interpréter le changement de route comme une raison d'animer tout l'écran.
- Préserver les styles d'impression et l'état final si l'animation ne se joue pas.

## Matrice de décision pour une animation

Avant d'écrire le code, consigner au minimum :

| Question | Décision attendue |
|---|---|
| Quel changement devient plus clair ? | Un seul but prioritaire, formulé sans adjectif esthétique |
| Quel événement déclenche le mouvement ? | Action ou transition système reproductible |
| Quels éléments bougent ? | Cible limitée, avec les éléments importants qui restent stables |
| Quelle propriété varie ? | `transform` ou `opacity`, sinon justification et mesure |
| Quand le mouvement se termine ? | Durée, easing ou paramètres de ressort explicites |
| Que voit une préférence réduite ? | État immédiatement lisible et accès identique aux commandes |
| Que se passe-t-il à la répétition ? | Interruption, remplacement ou coalescence déterminée |
| Comment prouver la fluidité ? | Trace ou scénario représentatif sur la cible raisonnable |

### Choisir le type de mouvement

- **Feedback local** : faire évoluer le contrôle activé, pas toute la page.
- **Entrée de panneau** : relier visuellement le panneau à son déclencheur quand cela aide à le situer.
- **Sortie** : réduire brièvement l'élément seulement si sa disparition confirme une action.
- **Changement de vue** : préserver les repères et le contenu stable ; ne pas créer un faux déplacement.
- **Réorganisation de liste** : préserver l'identité des items et l'ordre final accessible.
- **Chargement** : animer uniquement si l'attente est réelle et que l'état n'est pas déjà connu.
- **Décor** : supprimer si le mouvement détourne de la tâche ou n'a pas d'état d'arrêt explicite.

### Revue des interactions

- Déclencher tous les états avec clavier, pointeur et tactile là où ils sont pris en charge.
- Tester une activation rapide répétée et une activation pendant une animation en cours.
- Vérifier que `Escape`, le retour et la fermeture terminent également le cycle de vie du mouvement.
- Vérifier que le focus ne suit pas une position visuelle si l'ordre logique n'a pas changé.
- Tester la réduction du mouvement avant le premier affichage et lors d'un changement de préférence.
- Sur animation liée au scroll, vérifier l'état du contenu sans scroll ni timeline prise en charge.
- Inspecter l'animation après mise en arrière-plan, retour d'onglet et préférence système modifiée.
- Confirmer que le contenu reste imprimable et exploitable si les animations sont désactivées.

## Pièges à éviter (Gotchas)

- Des éléments qui apparaissent tous avec le même fade et le même retard.
- Une animation spectaculaire qui masque une navigation, une erreur ou une action prioritaire.
- L'animation de propriétés de layout, provoquant saccades et recalculs à chaque frame.
- Un `will-change` global qui augmente la mémoire GPU et dégrade les appareils modestes.
- Un ressort qui oscille sans limite ou dépasse une valeur significative de l'interface.
- Un décalage d'entrée qui fait attendre l'utilisateur avant de pouvoir agir.
- Une animation attachée à un événement hover, inaccessible au clavier ou au tactile.
- Une transition réduite qui laisse pourtant le scroll, la parallaxe ou le zoom actifs.
- Un doublon d'animation déclenché simultanément en CSS et JavaScript.
- Une View Transition utilisée sans fallback ni vérification du focus et de l'historique.
- Une animation de `box-shadow` ou de filtre en boucle, choisie uniquement pour l'esthétique.
- Des marqueurs de chargement animés alors que l'information est disponible.
- Un état intermédiaire qui devient le seul état lisible en cas d'interruption.
- Une courbe appelée « spring » sans paramètres, durée ni résultat perceptible définis.
- Des tests limités au bureau rapide, sans throttling, mobile ou préférence réduite.

## Format de sortie imposé

Fournir dans cet ordre :

1. **Intention narrative** : relation, état ou attention clarifiée.
2. **Spécification** : déclencheur, états, propriété, durée, courbe ou paramètres de ressort.
3. **Chorégraphie** : ordre, éléments stables et décalage éventuel.
4. **Accessibilité et résilience** : alternative réduite, interruption et fallback.
5. **Implémentation et vérification** : fichiers, stack réutilisée et mesures ou scénarios testés.
6. **Auto-critique sévère** : trois risques résiduels ou « aucun identifié » avec preuve.
7. **Critères d'acceptation** : effets concrets observables et contrôlables.

### Critères d'acceptation

- L'animation clarifie une relation ou un état sans retarder l'action.
- Les propriétés animées et le coût de rendu sont explicités.
- Les durées et courbes sont adaptées et cohérentes, non laissées aux valeurs implicites.
- L'état reste correct si l'animation est interrompue, réduite ou non prise en charge.
- `prefers-reduced-motion` conserve une interface lisible et utilisable.
- Aucun mouvement essentiel n'est réservé à la souris ou à une boucle automatique.
- Aucun travail de layout continu ni `will-change` permanent non mesuré.
- Les scénarios clavier, tactile, répétition et appareil modeste sont vérifiés ou signalés.
