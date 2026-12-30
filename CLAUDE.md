# Île Mimosa

Jeu de vie en 3D dans le navigateur, en français, avec un univers original. On parle français avec l'utilisateur.

## Fichiers
- `index.html` : tout le jeu (styles, page, moteur). Three.js r128 vient de cdnjs, sans étape de construction.
- `histoires.js` : chapitres, scènes entre voisins, bavardages de l'île principale.
- `archipel.js` : les trois îlots, leurs habitants, la quête, les rêves, les vacanciers.

- `audio/` : musiques et ambiances par île, listées dans `PISTES`. Il manque celles de Braise, Givre et Canopée. ElevenLabs doit rester cité (menu et README).

## Repères dans index.html
- Les objets 3D sont des listes de formes : `[forme, couleur, x, y, z, lx, ly, lz, rx, ry, rz, motif]`, fusionnées par `geo()`.
- `zone` : 0 île principale, 1 Braise, 2 Givre, 3 Canopée. `S.arbres`, `S.fleurs`… sont ceux de la zone courante, le reste est dans `S.iles`.
- `S` est la partie en cours, gardée dans localStorage sous `ile-mimosa-1`.
- `window.ileMimosa` expose de quoi tester dans la console.

## Règles à respecter
- Les anciennes parties doivent toujours se charger : toute nouvelle donnée passe par `neuf()`, `migre()` (monter `S.v`) et `nettoie()`.
- Un code d'île vient de quelqu'un d'autre : `nettoie()` ne garde que ce que le jeu connaît.
- Insérer un objectif au milieu de `BUTS` décale les parties en cours : ajouter à la fin.
- Clavier, manette (avec rappels de boutons) et tactile doivent marcher tous les trois.
- Tous les habitants sont des animaux, seul le personnage du joueur est humain.

## Tester
Servir le dossier en local (`python3 -m http.server`) et ouvrir la page. Vérifier l'absence d'erreur dans la console, une ancienne sauvegarde et une taille de tablette.

## Idées prévues
- Logiciel Windows (.exe) avec sauvegarde dans un fichier.
- Se voir en direct à deux sur la même île (demande un service en ligne).
- Équilibrer les prix et la difficulté de la pêche selon les retours.
