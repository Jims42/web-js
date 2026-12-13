# PROJET 1
Pour ce fil rouge, nous allons créer une Application de Gestion de Bibliothèque Personnelle (Book Tracker). Ce projet se prête parfaitement à une évolution pas à pas, du simple texte HTML jusqu'à la manipulation d'un catalogue de livres en JavaScript.
Estimation de temps totale : Environ `10 à 15 heures` de travail (réparties sur `1 à 2 semaines` selon ton rythme).

## Étape 1 : Le squelette (100% HTML)

Objectif : Structurer le contenu de base sans se soucier du design.
Exercice :
1. Crée un fichier index.html.
2. Ajoute un titre principal `<h1>` pour ton application.
3. Crée une section avec un formulaire (`<form>`) contenant :
	• Un champ de texte pour le titre du livre.
	• Un champ de texte pour l'auteur.
	• Un menu déroulant (`<select>`) pour le statut ("À lire", "En cours", "Terminé").
	• Un bouton de soumission.
4. Crée une autre section en dessous avec une liste non ordonnée (`<ul>`) contenant 2 ou 3 livres écrits "en dur" sous forme de puces (`<li>`). Chaque puce doit afficher le titre, l'auteur et un `bouton "Supprimer"`.
 
⏳ Estimation : 1h à 1h30.

## Étape 2 : L'habillage (HTML + CSS)

Objectif : Rendre l'application visuellement attrayante en utilisant Flexbox et Grid.
Exercice :
1. Crée un fichier `style.css`  et lie-le à ton `HTML`.
2. Utilise CSS Grid pour diviser ta page en deux colonnes sur grand écran : à gauche le formulaire d'ajout, à droite la liste des livres.
3. Utilise Flexbox à l'intérieur de ta liste de livres pour aligner proprement le texte du livre et son bouton "Supprimer" sur la même ligne.
4. Ajoute des styles basiques : une police moderne, des marges (padding/margin), arrondis les boutons, et change la couleur de fond des livres selon leur statut (ex: `vert pour "Terminé", orange pour "En cours"`).

⏳ Estimation : 2h à 3h (pour bien caler le Grid et le Flexbox).

## Étape 3 : Le dynamisme (Intégration du JavaScript de base)

Objectif : Rendre le formulaire fonctionnel (ajouter et modifier graphiquement).
Exercice :
1. Crée un fichier script.js et connecte-le.
2. Écoute l'événement submit de ton formulaire.
3. Lorsque l'utilisateur valide le formulaire, récupère les valeurs des champs (titre, auteur, statut).
4. Création et insertion : Utilise document.createElement() pour générer un nouvel élément `<li>` contenant ces infos et le bouton "Supprimer". Insère-le dans ta liste `<ul>` avec app`endChild()`.
5. Fais en sorte que le bouton "Supprimer" retire le livre de la page lorsqu'on clique dessus (en utilisant `.remove()`).
   
⏳ Estimation : 2h à 3h.

## Étape 4 : La structure de données (Tableaux d'objets & JSON local)

Objectif : Ne plus stocker les livres directement dans le HTML, mais dans une "base de données" en JavaScript.
Puisque tu as mentionné avoir du mal avec fetch, nous allons utiliser le LocalStorage de ton navigateur. Cela simule parfaitement une base de données locale sans avoir besoin de faire des requêtes réseau complexes.
Exercice :
1. Au début de ton script, crée un tableau vide nommé bibliotheque.
2. Modifie ton code de l'Étape 3 : quand on valide le formulaire, au lieu de créer directement du HTML, crée un objet JavaScript :javascript
```JS
let nouveauLivre = {
    id: Date.now(), // Un identifiant unique
    titre: valeurTitre,
    auteur: valeurAuteur,
    statut: valeurStatut
};
```
Utilisez le code avec précaution.
3. Ajoute cet objet dans ton tableau bibliotheque avec `.push()`.
4. Crée une fonction `afficherLivres()` qui vide la liste HTML, parcourt ton tableau bibliotheque (avec `une boucle ou .forEach()`), et génère le HTML à partir des objets du tableau.
5. JSON & LocalStorage :
	• Pour sauvegarder : transforme ton tableau en chaîne JSON avec JSON.stringify(bibliotheque) et stocke-le dans le LocalStorage.
	• Au chargement de la page : récupère la chaîne, re-transforme-la en tableau d'objets avec JSON.parse(), et appelle `afficherLivres()`.

⏳ Estimation : 4h à 5h (c'est l'étape cruciale pour la logique).