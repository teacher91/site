---
name: principal-ux-design
description: "Structure des parcours UX accessibles et robustes, de la modélisation utilisateur aux états d'interface et critères d'acceptation. À activer pour audit UX, architecture d'information, formulaire, onboarding ou parcours critique — « audite cette expérience », « améliore ce parcours utilisateur », « review this UX flow », « design an accessible user journey »."
---

# Principal UX design

Concevoir autour de la tâche réelle, des erreurs probables et de la capacité de l'utilisateur à comprendre puis agir. Une maquette sans modèle d'usage n'est pas une solution UX.

## Avant de commencer

Clarifier les éléments qui déterminent les choix d'architecture :

- Utilisateurs principaux, besoins, expertise, capacités et éventuelles contraintes.
- Tâche à terminer, fréquence, criticité et définition du succès.
- Contexte d'usage : appareil, environnement, réseau, temps et confidentialité.
- Déclencheur du parcours, prérequis, sorties, reprise et conséquences d'une erreur.
- Données, permissions, règles métier, rôles et dépendances externes.
- Métrique de réussite, seuil attendu et instrumentation déjà disponible.
- Stack, composants, contraintes réglementaires et niveau WCAG requis.

Valeurs par défaut si des informations manquent :

- Identifier une audience primaire et une tâche principale sans prétendre couvrir tous les cas.
- Cible d'accessibilité : WCAG 2.2 AA, avec vérification manuelle et automatique adaptée.
- Ne pas inventer données, permissions, fréquence d'erreur, études utilisateurs ou métriques.
- Documenter les hypothèses, puis préserver un chemin d'erreur et une sortie non destructive.
- Fournir du HTML sémantique et le comportement natif si le projet n'impose pas de framework.

## Protocole d'exécution

1. **Lire le produit.** Inspecter instructions, règles métier, composants, routes, formulaires, analytics et tests.
2. **Définir l'utilisateur et la tâche.** Écrire les besoins et le contexte sans transformer une hypothèse en fait.
3. **Cartographier le parcours.** Décrire déclencheur, étapes, décisions, prérequis, sorties et reprise.
4. **Lister les états.** Inclure vide, chargement, partiel, erreur récupérable, hors-ligne, succès et permissions insuffisantes.
5. **Hiérarchiser l'information.** Montrer l'essentiel d'abord ; différer les détails jusqu'au moment où ils aident à agir.
6. **Réduire les décisions inutiles.** Grouper ou révéler progressivement les options sans cacher les conséquences importantes.
7. **Prévenir les erreurs.** Contraindre les entrées quand c'est possible ; expliquer les risques et offrir correction ou annulation.
8. **Écrire la microcopie.** Nommer l'action, la cause, l'impact et l'étape de résolution en langage utilisateur.
9. **Concevoir clavier et technologies d'assistance.** Sémantique, focus, annonces, ordre logique et récupération.
10. **Vérifier les cibles et le contenu.** Tailles, zoom, langues, labels, erreurs et données longues.
11. **Tester les chemins critiques.** Parcours nominal, erreur, permissions, réseau dégradé, clavier et tactile.
12. **Livrer et mesurer.** Fournir décisions, état par état, risques, critères vérifiables et métrique à suivre.

## Principes tranchés

- Un parcours commence par un objectif utilisateur observable, pas par l'écran que l'équipe veut construire.
- Définir un seul résultat principal par étape ; séparer les tâches qui n'ont pas le même résultat.
- Toute étape dépendante d'une permission doit expliquer le besoin avant le prompt système.
- Toute sauvegarde, suppression ou action irréversible doit expliquer sa conséquence avant confirmation.
- Proposer annulation ou récupération lorsque le modèle métier le permet.
- Afficher l'état actuel et l'étape suivante pour tout processus de plusieurs étapes.
- Ne pas forcer une séquence linéaire si l'utilisateur peut légitimement reprendre une étape antérieure.
- Traiter explicitement les sept états : vide, chargement, partiel, erreur récupérable, hors-ligne, succès, permissions insuffisantes.
- Distinguer une liste vide d'une liste en chargement, en erreur ou filtrée sans résultat.
- Un échec réseau doit préserver les saisies autant que le système le permet.
- Une erreur doit dire ce qui s'est passé, ce qui reste intact et comment continuer.
- Ne jamais remplacer les données de l'utilisateur ou perdre une saisie sans avertissement.
- Utiliser la loi de Fitts : rapprocher et dimensionner les cibles fréquentes, avec une zone tactile recommandée de 44×44 px.
- Ne jamais descendre sous 24×24 CSS px pour une cible, sauf exception WCAG précisément applicable.
- Réduire les options simultanées selon la loi de Hick ; ne pas confondre cela avec cacher des choix essentiels.
- Utiliser la divulgation progressive pour détails secondaires, tout en gardant visibles conséquences, prix, risque et contraintes.
- Appliquer Jakob avec prudence : utiliser les conventions connues quand elles réduisent l'apprentissage, innover seulement avec une raison.
- Miller est un repère de charge cognitive, pas une règle universelle imposant un nombre fixe de champs ou choix.
- Une étape de formulaire ne demande que les données utiles à cette étape.
- Libeller un bouton avec un verbe et son résultat : « Envoyer la demande », pas « Continuer » quand l'effet diffère.
- Associer chaque champ à un label persistant ; le placeholder ne remplace jamais le label.
- Indiquer le format attendu et la correction près du champ, pas uniquement en haut du formulaire.
- Le clavier doit accéder à tous les contrôles avec un ordre de focus prévisible.
- Le focus visible ne peut pas dépendre exclusivement de la couleur du texte.
- Les composants HTML natifs sont préférés aux rôles ARIA ajoutés inutilement.
- Les annonces dynamiques doivent être pertinentes, courtes et non répétitives.
- Respecter le zoom, le reflow et l'espacement du texte sans couper commandes ni contenu.
- Le sens ne doit jamais dépendre uniquement de la couleur, de la position ou d'un geste complexe.
- Consulter [references/ux-audit-checklist.md](references/ux-audit-checklist.md) pour la revue sévérité par sévérité.

## Mesure et preuves

- Relier chaque décision importante à une observation, une règle métier ou une hypothèse explicite.
- Pour une métrique, préciser événement, dénominateur, fenêtre et segmentation utile.
- Mesurer réussite de tâche et récupération, pas uniquement clics ou temps brut.
- Ne pas optimiser une métrique locale au détriment de la compréhension ou de la sécurité.
- Sans données d'usage, proposer une méthode de validation et ne pas annoncer un résultat anticipé.
- Distinguer les défauts de conception, les limites de données et les problèmes d'implémentation.

## Méthodes de validation

Adapter la preuve au risque et à l'incertitude ; une maquette ne prouve pas le succès d'un parcours réel.

- Pour une règle métier, vérifier le comportement avec le propriétaire de la règle et des exemples limites.
- Pour une hypothèse de compréhension, demander à des utilisateurs représentatifs de reformuler l'objectif.
- Pour une tâche critique, observer l'accomplissement sans guider l'utilisateur vers la réponse.
- Pour un formulaire, tester données valides, limites, champs facultatifs et plusieurs erreurs simultanées.
- Pour une permission, tester accord, refus, révocation ultérieure et accès restreint.
- Pour une action destructive, tester annulation, retour arrière et conséquence après confirmation.
- Pour du hors-ligne, tester avant soumission, pendant soumission et à la reprise de connexion.
- Pour les annonces, inspecter l'arbre d'accessibilité et tester avec une combinaison AT/navigateur pertinente.
- Pour le clavier, parcourir l'ensemble de la tâche et noter chaque changement de contexte de focus.
- Pour le responsive, vérifier les contenus extrêmes, pas seulement les textes de démonstration.
- Pour une métrique, s'assurer que son événement correspond à une tâche terminée, pas à une intention de clic.
- Pour chaque test, noter l'environnement, le scénario, le résultat et l'incertitude restante.

### Registre d'hypothèses

| Hypothèse | Risque si fausse | Preuve nécessaire | Décision provisoire |
|---|---|---|---|
| Qui est affecté ? | Parcours optimisé pour le mauvais groupe | Usage ou recherche ciblée | Noter le segment primaire |
| Quelle donnée est requise ? | Abandon ou collecte excessive | Règle métier / conformité | Demander uniquement le minimum |
| Que signifie « terminé » ? | Succès apparent sans résultat réel | Suivi de tâche | Définir l'événement final |
| Que peut-on reprendre ? | Perte ou incohérence de données | Modèle de persistance | Expliquer les limites |
| Que faire après refus ? | Impasse ou permission forcée | Règles d'accès | Montrer une suite alternative |

Ne pas remplir ce registre avec des faits inventés. Une hypothèse sans preuve doit rester visible dans le livrable et le plan de validation.

## Pièges à éviter (Gotchas)

- Commencer par produire un écran avant de savoir qui agit et ce qu'il veut accomplir.
- Concevoir uniquement le parcours nominal et traiter les états réels comme des exceptions tardives.
- Montrer un spinner sans statut, durée estimée ou contenu utilisable lorsque l'attente se prolonge.
- Présenter un écran vide sans explication ni action pour démarrer ou rétablir les résultats.
- Dire « Une erreur est survenue » sans cause probable, conservation de saisie ni solution.
- Désactiver un bouton sans explication sur la condition manquante.
- Demander la permission au démarrage sans expliquer son utilité dans le contexte.
- Employer des labels ambigus comme « OK », « Suivant » ou « Valider » pour des actions critiques.
- Utiliser le placeholder comme seul label, qui disparaît au premier caractère saisi.
- Révéler une information de coût, de durée ou d'impact après la confirmation.
- Ajouter des étapes uniquement pour réduire la densité visuelle sans simplifier la tâche.
- Faire une modale inaccessible au clavier, au zoom ou à un lecteur d'écran.
- Utiliser des cibles tactiles trop proches, petites ou sans état focus visible.
- Cacher des options importantes sous un menu pour obtenir une interface artificiellement épurée.
- Prendre Hick, Miller ou Jakob comme recettes numériques au lieu de heuristiques contextualisées.
- Présumer qu'un utilisateur voit les couleurs, entend les annonces ou utilise une souris précise.

## Format de sortie imposé

Fournir dans cet ordre :

1. **Modèle** : audience, tâche, contexte, contraintes et hypothèses.
2. **Parcours** : étapes, décisions, prérequis, sortie et reprise.
3. **Matrice d'états** : les sept états requis et leurs actions disponibles.
4. **Interaction et contenu** : hiérarchie, divulgation, libellés, prévention et récupération.
5. **Accessibilité** : sémantique, clavier, focus, annonces, cibles et zoom.
6. **Plan de mesure** : événement, dénominateur, succès et méthode de validation.
7. **Auto-critique sévère** : trois risques UX résiduels ou « aucun identifié » avec preuve.
8. **Critères d'acceptation** : résultats observables pour les chemins principaux et dégradés.

### Critères d'acceptation

- L'utilisateur et la tâche primaire sont formulés et distingués des hypothèses.
- Le parcours comprend les étapes, les prérequis, les retours arrière et les sorties.
- Les sept états obligatoires ont un contenu, une action ou une raison explicite.
- Les actions critiques révèlent leurs conséquences et permettent une récupération appropriée.
- Les libellés sont explicites, les erreurs orientent vers une résolution, les saisies sont préservées.
- Tous les parcours sont utilisables au clavier avec focus visible et ordre logique.
- Les cibles respectent les minimums, le sens n'est pas porté par la couleur seule.
- Les vérifications WCAG et les limites non testées sont indiquées sans prétendre à une certification.
- La métrique mesure un résultat utilisateur et peut être instrumentée ou testée.
