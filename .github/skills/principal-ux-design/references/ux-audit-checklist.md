# UX audit checklist

Classer chaque constat par gravité, preuve, impact et correction. Une interface n'est pas déclarée conforme uniquement parce qu'une liste a été cochée.

## Bloquant

Un utilisateur ne peut pas terminer une tâche critique, perd ses données, ou un obstacle exclut un groupe d'utilisateurs.

- [ ] Le but de la page et la prochaine action utile sont compréhensibles.
- [ ] Les actions essentielles fonctionnent au clavier et ont un focus visible.
- [ ] Une action destructrice ou irréversible expose sa conséquence avant exécution.
- [ ] L'échec conserve les saisies ou explique précisément pourquoi elles ne peuvent l'être.
- [ ] Les erreurs critiques sont reliées au contrôle concerné et disposent d'une voie de correction.
- [ ] Le contenu et les contrôles restent disponibles à 200 % de zoom et en reflow applicable.
- [ ] Aucun blocage, piège clavier, focus perdu ou dialogue impossible à fermer.
- [ ] Les permissions insuffisantes expliquent le besoin et comment agir ou continuer.
- [ ] L'état hors-ligne ou l'échec réseau n'induit pas l'utilisateur en erreur sur une réussite.
- [ ] L'action principale n'est pas invisible pour lecteur d'écran ou dépendante d'un geste unique.

## Majeur

Le parcours reste possible, mais les erreurs, retards ou incompréhensions sont probables et significatifs.

- [ ] Utilisateur cible, tâche, contexte et critère de succès sont explicités.
- [ ] Les états vide, chargement, partiel, erreur récupérable, hors-ligne, succès et accès refusé sont conçus.
- [ ] Les libellés de boutons nomment l'action réelle et son résultat.
- [ ] Les labels sont persistants ; les instructions de format ne reposent pas sur un placeholder.
- [ ] Les erreurs indiquent cause connue, impact et prochaine action faisable.
- [ ] Les champs invalides sont repérables sans se fier à la couleur seule.
- [ ] La saisie est validée au bon moment et les erreurs n'effacent pas la progression.
- [ ] Les options importantes sont visibles avant la décision qui les rend irréversibles.
- [ ] Les étapes indiquent progression, prérequis et moyen de corriger les choix précédents.
- [ ] Les cibles interactives font au moins 24×24 CSS px lorsque la règle s'applique ; 44×44 px est visé sur mobile.
- [ ] Les contrastes sont vérifiés : 4.5:1 pour texte normal, 3:1 pour grand texte et éléments concernés.
- [ ] Les titres, landmarks, labels et noms accessibles décrivent correctement la structure.
- [ ] Les annonces dynamiques sont limitées aux changements utiles et ne répètent pas toute la page.
- [ ] L'ordre de lecture et l'ordre du focus suivent la logique de la tâche.
- [ ] La tâche peut être accomplie sur viewport étroit, orientation différente et réseau lent.
- [ ] L'action de fermeture, annulation et retour ne perd pas d'information sans avertissement.

## Mineur

Une friction localisée ou une incohérence qui n'empêche pas la tâche, mais nuit à la clarté ou à la confiance.

- [ ] La terminologie est cohérente entre navigation, contenu, actions et messages d'erreur.
- [ ] Les nombres, unités, dates et devises utilisent le format adapté à la locale.
- [ ] Les raccourcis et aides ne contredisent pas le modèle mental courant.
- [ ] La divulgation progressive réduit le bruit sans cacher une décision importante.
- [ ] Les états disabled expliquent la condition ou offrent une alternative utile.
- [ ] Les liens décrivent leur destination hors contexte quand elle est ambiguë.
- [ ] La densité visuelle aide à comparer les données au lieu de la rendre uniforme.
- [ ] Les messages de succès confirment l'effet, la persistance et la suite éventuelle.
- [ ] Les retours tactiles et visuels ne sont pas redondants ou excessivement fréquents.
- [ ] Les options secondaires restent accessibles sans devenir l'action la plus saillante.
- [ ] L'interface explique les valeurs par défaut et leur impact quand ils ne sont pas évidents.
- [ ] Les préférences précédentes sont conservées si le modèle produit le permet.

## Fiche de constat

Pour chaque problème, enregistrer :

```text
Gravité : Bloquant | Majeur | Mineur
Écran / étape :
Utilisateur et tâche affectés :
Preuve observable :
Impact probable :
Correction minimale :
Critère de vérification :
Confiance : élevée | moyenne | faible
```

## Scénarios de revue

- Parcours nominal avec contenu réaliste, pas seulement un compte de démonstration.
- Recherche ou liste sans résultat et avec filtre actif.
- Réseau perdu avant, pendant et après une soumission.
- Permission refusée, expirée ou insuffisante.
- Erreur serveur récupérable et erreur non récupérable.
- Clavier seul : tab, shift-tab, entrée, espace, escape et navigation propre au composant.
- Zoom texte, viewport mobile, orientation paysage et libellés longs.
- Répétition rapide de l'action, annulation, retour arrière et reprise après fermeture.
- Lecteur d'écran : noms, rôles, états, annonces d'erreur et changements dynamiques.

## Règle de conclusion

- Bloquant ouvert : ne pas approuver le parcours critique.
- Majeur ouvert : documenter le risque et le propriétaire de la correction.
- Mineur : regrouper les améliorations sans les confondre avec des défauts d'accessibilité.
- Séparer les constats observés des hypothèses et des recommandations.
- Mentionner les outils, navigateurs, technologies d'assistance et scénarios réellement testés.
- Une checklist ne remplace ni des tests utilisateurs ni une évaluation WCAG complète.
