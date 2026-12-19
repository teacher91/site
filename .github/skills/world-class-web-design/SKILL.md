---
name: world-class-web-design
description: "Conçoit des interfaces web singulières, éditoriales et cohérentes avec un système visuel vérifiable. À activer pour une direction artistique, une refonte UI, une landing page ou un design system — « conçois une interface haut de gamme », « direction artistique web », « make this website feel premium », « create a distinctive web design »."
---

# World-class web design

Transformer une intention produit en une direction artistique reconnaissable, puis en une interface précise, accessible et implémentable. La singularité vient d'un choix cohérent, pas d'une accumulation d'effets.

## Avant de commencer

Établir les faits connus avant de proposer une solution.

- Produit, secteur, proposition de valeur et action principale.
- Audience, niveau d'expertise, contexte et appareils prioritaires.
- Ton de marque, références à suivre et références à éviter.
- Contenu réel disponible : titres, textes, médias, données et logo.
- Stack, composants et contraintes de livraison déjà présents dans le dépôt.
- Pages concernées, état initial et critères de réussite mesurables.
- Contraintes légales, d'accessibilité, de performance ou de marque.

Si une information est absente, continuer avec ces hypothèses explicites :

- Une page responsive, mobile-first, avec une action principale.
- Pas de marque préexistante : choisir un parti pris éditorial approprié au secteur.
- Pas d'assets fournis : employer des formes CSS ou des espaces réservés honnêtes.
- Pas de stack détectée : HTML et CSS standards, sans dépendance ajoutée.
- Ne jamais inventer témoignages, statistiques, logos clients ou résultats.

## Protocole d'exécution

1. **Lire le contexte.** Inspecter les instructions, l'application, les styles, les composants et les assets existants avant de toucher au code.
2. **Formuler le problème.** Écrire en une phrase l'audience, le besoin et l'action à faciliter.
3. **Choisir une idée directrice.** Définir une métaphore visuelle, une tension éditoriale ou un matériau lié au produit. La vérifier sur au moins trois zones de la page.
4. **Écarter les automatismes.** Rejeter une palette, une grille ou une typographie générique si elle n'a pas de raison liée à la marque.
5. **Établir la hiérarchie.** Ordonner les contenus par importance et donner à chaque section un rôle distinct.
6. **Définir les tokens.** Nommer surfaces, encre, bordures, accent, typographie et espacements avant les valeurs locales.
7. **Composer la page.** Utiliser une grille intentionnelle, des largeurs de lecture maîtrisées et un rythme vertical cohérent.
8. **Construire le responsive.** Faire évoluer composition et priorité du contenu, pas seulement réduire les colonnes.
9. **Implémenter dans la stack détectée.** Réutiliser les conventions, composants et outils du dépôt. Ne pas ajouter de dépendance sans exigence.
10. **Vérifier le rendu.** Contrôler les breakpoints, contrastes, débordements, contenu réel et cohérence entre sections.
11. **Critiquer et corriger.** Retirer chaque élément décoratif qui n'appuie ni la compréhension, ni la marque, ni l'action.
12. **Livrer avec preuves.** Résumer les décisions, fichiers touchés, limites et vérifications faites.

## Règles de direction artistique

- L'interface doit avoir une idée visuelle dominante et au plus deux idées secondaires.
- L'accent coloré est rare : réserver la couleur la plus expressive aux actions et repères importants.
- Utiliser un système sémantique de couleurs en `oklch()` lorsque le navigateur cible le permet.
- Garder une palette fonctionnelle séparant surfaces, encre, bordures, accent et états.
- Vérifier le contraste des textes et composants interactifs selon WCAG 2.2 AA.
- Tester les couleurs sur les états hover, focus, disabled, erreur et sélection.
- Ajouter grain, ombre ou transparence seulement si la matière renforce le concept.
- Le grain ne doit jamais réduire la lisibilité ou devenir un substitut à la profondeur.
- Ne jamais employer un dégradé violet/bleu simplement parce qu'il « fait IA ».
- Ne pas empiler des cartes identiques quand la hiérarchie exige une composition éditoriale.
- Ne pas choisir une grille parfaitement symétrique sans intention ni contenu qui la justifie.
- Ne pas employer Inter partout par défaut ; choisir une voix typographique et vérifier sa disponibilité.
- Utiliser au moins deux rôles typographiques distincts, avec un contraste maîtrisé.
- Réserver une police monospace aux données, codes ou annotations qui en bénéficient.
- Faire varier les tailles fluidement avec `clamp()` plutôt que multiplier les breakpoints arbitraires.
- Pour les titres display, ajuster la graisse, la casse et un `letter-spacing` négatif avec retenue.
- Maintenir les paragraphes entre `55ch` et `68ch` quand la langue et la mise en page le permettent.
- Appliquer `font-variant-numeric: tabular-nums` aux nombres alignés ou comparables.
- Fonder l'espacement sur une échelle courte et stricte ; éviter les marges choisies au hasard.
- Préserver des zones de vide autour des éléments importants ; ne pas remplir l'espace par défaut.
- Adapter la grille au contenu : asymétrie voulue, alignements constants, ordre de lecture évident.
- Au-delà de 1440 px, contrôler la largeur du contenu plutôt que d'étirer les lignes.
- Sur mobile, préserver l'ordre sémantique, la lisibilité et la priorité de l'action principale.
- Contrôler au minimum 320, 375, 768, 1024 et 1440 px, plus la très grande largeur pertinente.

## Limites d'implémentation

- Préserver le comportement, la sémantique et les conventions déjà présentes.
- Détecter le framework CSS et les polices existantes avant d'ajouter un système concurrent.
- Préférer les variables CSS et les composants déjà disponibles à une refonte transversale.
- Ne pas charger une police distante, une image ou un script sans justification et contrôle de licence.
- Ne pas masquer du contenu essentiel derrière une animation ou une interaction non évidente.
- Respecter les préférences système et le mode de contraste pris en charge par le projet.
- Si un asset de marque manque, signaler le besoin plutôt que d'en fabriquer un faux.
- Pour des exemples de tokens, d'échelle fluide et de rythme, consulter [references/design-tokens.md](references/design-tokens.md).

## Grille de revue avant intégration

Passer ces contrôles sur le rendu réel, pas seulement sur les déclarations CSS.

- Vérifier qu'un titre, un visuel et une action établissent immédiatement le sujet de la page.
- Contrôler que les niveaux de titres racontent une hiérarchie, et non une suite de tailles.
- Parcourir la page en ne lisant que les titres : la progression doit rester compréhensible.
- Parcourir la page sans images : ne pas perdre de contenu ou de contexte essentiel.
- Parcourir la page sans couleur : la hiérarchie et les états restent discernables.
- Tester un titre deux fois plus long et un libellé de bouton en français.
- Tester un paragraphe long, une valeur numérique importante et une chaîne sans espaces.
- Vérifier que les motifs graphiques ne nuisent pas au contraste à leur emplacement réel.
- Vérifier que les images ont un cadrage utile et un texte alternatif correspondant à leur rôle.
- Confirmer que les couleurs d'état sont cohérentes entre formulaire, notification et résumé.
- Contrôler que les composants d'une même famille partagent dimensions et comportement.
- Vérifier les états hover, focus-visible, active, disabled et validation sans souris.
- S'assurer que la largeur de lecture ne varie pas arbitrairement entre des sections comparables.
- Comparer les captures mobile et bureau pour repérer les priorités qui ont changé par accident.
- Simuler une fenêtre très étroite et un zoom navigateur plutôt qu'un seul téléphone nominal.
- Vérifier les lignes de navigation avec un label long et un libellé traduit.
- Vérifier les préférences de contraste et de thème si ces modes existent dans le produit.
- Contrôler que les polices ont un fallback métriquement acceptable et évitent le saut excessif.
- Examiner le chargement : contenu et structure doivent rester utiles avant les médias décoratifs.
- Vérifier que les animations et images ne provoquent pas de déplacement de mise en page.
- Comparer les tokens utilisés au système existant et éliminer les doublons créés par la page.
- Écarter toute valeur ajoutée uniquement pour reproduire une maquette, sans rôle réutilisable.
- Pour chaque exception au système, noter pourquoi elle est nécessaire et où elle s'applique.

## Pièges à éviter (Gotchas)

- Un hero centré, un gros dégradé et trois cartes égales sans lien avec le produit.
- Des titres séduisants mais vagues qui cachent la proposition de valeur.
- Une image décorative qui occupe l'espace sans apporter d'information ni d'émotion utile.
- Du texte factice, des boutons qui ne mènent nulle part ou des preuves sociales inventées.
- Une palette conçue en HEX puis convertie arbitrairement en `oklch()` sans contrôle visuel.
- Un contraste vérifié uniquement sur le texte principal, jamais sur les états et petits labels.
- Des paragraphes trop larges, des titres qui débordent ou une mesure différente à chaque section.
- Une typographie chargée depuis le réseau sans fallback, licence ou stratégie de performance.
- Une grille bureau compressée sur mobile au lieu d'une composition repensée.
- Des espacements locaux qui dérivent du rythme commun et rendent les sections inégales.
- Des ombres, effets de verre ou textures qui réduisent le contraste et multiplient le bruit.
- Un design qui repose sur la couleur seule pour indiquer l'état ou la priorité.
- Des contrôles interactifs visuellement confondus avec du contenu statique.
- Une mise en page testée seulement dans un viewport idéal et avec du contenu court.
- Des valeurs de tokens renommées localement sans nécessité, créant plusieurs sources de vérité.
- Une proposition « premium » obtenue par excès d'effets plutôt que par précision et retenue.

## Format de sortie imposé

Fournir, dans cet ordre :

1. **Intention** : audience, tâche principale et parti pris en une phrase chacun.
2. **Système visuel** : typographie, palette sémantique, grille, rythme et matière.
3. **Implémentation** : fichiers modifiés et décisions compatibles avec la stack.
4. **Responsive et accessibilité** : comportements vérifiés, contrastes et limites.
5. **Auto-critique sévère** : trois faiblesses restantes ou « aucune identifiée » avec preuve.
6. **Critères d'acceptation** : chaque point est vérifiable, pas une appréciation vague.

### Critères d'acceptation

- L'action principale est identifiable sans lire chaque paragraphe.
- La direction artistique est liée au produit et cohérente dans au moins trois zones.
- Les tokens couvrent les rôles visuels communs sans palette parallèle inutile.
- Les titres sont fluides, les paragraphes restent lisibles et les nombres s'alignent.
- Aucun débordement horizontal ou perte de contenu aux largeurs testées.
- Contrastes WCAG AA vérifiés pour texte, composants et états concernés.
- Aucun cliché visuel automatique, contenu inventé ou dépendance non justifiée.
- Les fichiers, vérifications et risques résiduels sont nommés explicitement.
