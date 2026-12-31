# Île Mimosa

Jeu de vie en 3D dans le navigateur, en français, avec un univers original. On parle français avec l'utilisateur.

## Façon de travailler
- Décider seul des étapes courantes : réglages, corrections, tests, envoi sur `main` une fois vérifié, mise à jour de la page Claude. Prévenir après coup, en bref.
- Demander seulement avant de dépenser (crédits ElevenLabs, argent), de créer un compte, d'effacer une partie ou de rendre quelque chose public.

## Mise en ligne
- Site : https://ile-mimosa.pages.dev (Cloudflare Pages, projet `ile-mimosa`), mis à jour tout seul à chaque envoi sur `main`, sans construction. Vérifier l'adresse après l'envoi.
- La page Claude reste une copie à mettre à jour aussi, sans les îles en ligne. GitHub Pages n'a jamais démarré, ne plus s'en occuper.

## Fichiers
- `index.html` : tout le jeu (styles, page, moteur). Three.js r128 vient de cdnjs, sans étape de construction.
- `histoires.js` : chapitres, scènes entre voisins, bavardages de l'île principale.
- `personnage.js` : peaux, yeux, nez, bouches, barbes, coiffures et voiles du joueur. Pour ajouter une coiffure : une ligne dans `COIFFURES` avec sa famille.
- `arrivee.js` : musiques d'arrivée calculées, une par île (`THEMES`, notes MIDI et temps). Aucun crédit ElevenLabs.
- `vehicules.js` : véhicules (formes, prix, vitesse) et cadeaux à code. Dépôt public : n'écrire que l'empreinte d'un code (`GARAGE.empreinte('CODE')`), jamais le code, ni ici, ni dans un commit.
- `enligne.js` : îles en ligne (Firebase, projet `ile-mimosa`, en REST, connexion anonyme). Code court pour visiter, clé personnelle (secrète, jamais dans `S` ni dans l'île partagée) pour retrouver son île ailleurs. Bloqué sur la page Claude.
- `firestore.rules` : règles de sécurité. L'utilisateur les colle lui-même dans la console Firebase : le prévenir si elles changent.
- `voix.js` : petites voix des habitants (syllabes françaises, formants), hauteur selon `ton`.
- `archipel.js` : les trois îlots, leurs habitants, la quête, les rêves, les vacanciers.

- `appli.webmanifest`, `icones/` : jeu installable sur l'écran d'accueil, en plein écran. Les marges d'encoche passent par `--sl --sr --sh --sb`, le téléphone couché par la règle `max-height:500px`, debout par `max-width:600px`. `HE()` donne la hauteur, prise sur l'écran dans l'appli iPhone (classe `appli`, `--H`, `body` sert de repère aux éléments fixes). Ne jamais lire `innerHeight` directement ni corriger la mise en page d'après une mesure de la page : iOS la change en retour et tout se met à trembler.
- `audio/` : musiques et ambiances par île, listées dans `PISTES`. Il manque celles de Braise, Givre et Canopée. ElevenLabs doit rester cité (menu et README).

## Repères dans index.html
- Les objets 3D sont des listes de formes : `[forme, couleur, x, y, z, lx, ly, lz, rx, ry, rz, motif]`, fusionnées par `geo()`.
- `zone` : 0 île principale, 1 Braise, 2 Givre, 3 Canopée. `S.arbres`, `S.fleurs`… sont ceux de la zone courante, le reste est dans `S.iles`.
- `S` est la partie en cours, gardée dans localStorage sous `ile-mimosa-1`.
- `window.ileMimosa` expose de quoi tester dans la console.

- `menuPause()` : liste d'options à la Pokémon (Y, Menu ou Échap, bouton Menu au doigt). Une nouvelle page s'ajoute dans `OPTIONS`. `quitte()` ferme une page et revient à la liste, `fermer()` ferme tout.
- `grandeArrivee()` : traversée, portrait et fête d'une nouvelle partie. `filme(f, ms)` pilote la caméra, `annonceIle()` affiche le nom d'une île avec sa musique, `creerPerso()` ouvre la création du personnage.
- Les traits du visage sont dans `S.tenue` (`yx`, `cY`, `sc`, `nz`, `bc`, `bb`, `ms`), valeurs par défaut dans `tenueDe()`, contrôle dans `nettoie()` par `TRAITS`.

- Île principale : rayon `RIVE(a)`, grande route `ROUTE(a)` tout autour avec deux ponts, garage de Boulon au sud. `TAILLE` couvre toutes les zones.
- En ligne : `pageAmis()`, `actionAmi()`, `envoieIle()` (toutes les deux minutes et en quittant), `verifieLigne()` (partie jouée sur un autre appareil).
- Conseils : liste `CONSEILS` (`q` quand le montrer, `fait` si le joueur sait déjà, `a` bouton), vus dans `S.tuto`. Missions du jour : `MISSIONS`, `S.mj`, comptées sur `S.st`. Page `guide`.
- Messagerie : `pageMessages()`, `pageConv()`, `releve()` toutes les 40 s ; conversations `convs/{codeA_codeB}/msgs`, annonces `iles/{code}/sonnette`. Cadeau joint `cle*nombre`, pris une fois (`S.cadm`). Texte d'un ami : toujours `esc()`.
- Herbe : maillage `herbe` qui suit la caméra, permis de pousser dans le canal vert de `texH` (`relief()`), couleurs dans `semer()`.
- Mini-carte : `majMini()` et `dessineMini()` (à l'arrêt, réglage `S.mc`), lieux dans `reperes()`. `guider(cle)` trace le chemin de lumière avec `trajet()`.
- Véhicules : `monter()`, `descendre()`, `rouler()`, `poseVeh()` ; bouton `#bVeh`, touche V, B à la manette. Toute action fait descendre. État dans `S.veh`, codes reçus dans `S.codes`.
- Pad tactile flottant : `#manche` se place sous le doigt (60 % gauche de l'écran, sur `#vue`) et le suit ; il remplit `st`.
- Son sur iPad : `sessionSon()` contourne le mode silencieux, `reveilleSon()` relance le son à chaque geste (`touchend`, `click`). Ne pas démarrer le son hors d'un geste.

## Règles à respecter
- Les traits sont offerts à tous et décrits par leur forme ou leur couleur, jamais par une origine. Le tirage au hasard mélange tout.
- Les anciennes parties doivent toujours se charger : toute nouvelle donnée passe par `neuf()`, `migre()` (monter `S.v`) et `nettoie()`.
- Un code d'île vient de quelqu'un d'autre : `nettoie()` ne garde que ce que le jeu connaît.
- Insérer un objectif au milieu de `BUTS` décale les parties en cours : ajouter à la fin.
- Clavier, manette (avec rappels de boutons) et tactile doivent marcher tous les trois.
- Tous les habitants sont des animaux, seul le personnage du joueur est humain.

## Tester
Servir le dossier en local (`python3 -m http.server`) et ouvrir la page. Vérifier l'absence d'erreur dans la console, une ancienne sauvegarde et une taille de tablette.

Pour l'en ligne : émulateurs Firebase (auth 9099, firestore 8080), puis ouvrir `localhost` avec `?emu`.

## Idées prévues
- Logiciel Windows (.exe) avec sauvegarde dans un fichier.
- Se voir en direct à deux sur la même île (demande un service en ligne).
- Équilibrer les prix et la difficulté de la pêche selon les retours.
