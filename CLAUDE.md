# Duel de tubes

Jeu musical en ligne : tournoi de chansons et blind test, seul ou entre amis. Site public : https://rovet78.github.io/duel-de-tubes/

Réponds en français, avec des mots simples et sans jargon. Le propriétaire modifie souvent le jeu depuis son téléphone : va droit au but et montre des captures d'écran quand l'apparence change.

## Publier
- GitHub Pages publie la branche `main` : tout ce qui y arrive est en ligne une ou deux minutes plus tard, au même lien.
- Ne fusionne et ne publie que si on te le demande. Dans le cloud, travaille sur une branche et propose une pull request.
- On travaille uniquement sur ce site. Une ancienne version existe en artifact claude.ai : ne pas y toucher.
- Le dépôt alimente un site public : aucun nom de personne, mot de passe ni information privée dans les fichiers.

## Travailler
- JavaScript sans compilation ni paquet. Tout le style est dans `index.html`.
- Après chaque changement d'un fichier `.js`, lance `node essais/versions.js`. Sinon les téléphones gardent l'ancien fichier.
- Avant de livrer, lance les trois :
  - `node test.js` : règles du jeu et bibliothèque (15 s)
  - `node essais/versions.js verifier`
  - `node essais/partie.js` : vraies parties à plusieurs dans Chrome (1 min, Node 22 ou plus ; un seul scénario : `node essais/partie.js frise`). Il faut Chrome ou Chromium ; sinon `CHROME=/chemin/chrome`. Extraits et pochettes y sont simulés.
- Après un changement visible, regarde les images de `essais/captures/` (téléphone, petit téléphone, télé).

| Fichier | Rôle |
| --- | --- |
| `blind-ui.js` | Écrans et déroulé du blind test, buzzer, points |
| `blind.js` | Règles du blind test, de l'intro éclair, de la frise, des manches et des équipes ; réponses acceptées |
| `onde.js` | Onde sonore calée sur la vraie musique |
| `app.js`, `engine.js` | Tournoi, top 10, choix des thèmes, écran de télé et navigation |
| `room.js` | Parties à distance : relais chiffrés et liaison directe |
| `covers.js` | Pochettes, couleurs tirées des pochettes, mosaïque |
| `library.js`, `data.js`, `deezer.js` | Chansons, classements, identifiants Deezer |
| `plus.js` | Sons, réactions, partage |
| `sw.js` | Ouverture rapide et hors ligne |

## Idées gardées
`IDEES.md` liste ce qui a été proposé et mis de côté. À relire quand on demande des améliorations.

## Règles du mode « Avec buzzers » (décidées, ne pas changer sans demande)
- Buzzer le premier donne seulement **la parole**, jamais un point. Écrire « a la parole », pas « a gagné ».
- Celui qui a buzzé voit tout son écran en vert avec « À toi ! ». Les autres le voient en rouge avec « Léa a la parole ».
- Le maître du jeu joue et buzze aussi. Lui seul donne les points : Le titre, L'artiste, Les deux ou Raté.
- Pour vérifier avant de noter, il touche la pochette pendant que quelqu'un a la parole : elle se retourne chez lui seul, et tous les autres lisent « Alex a retourné la pochette ». S'il a regardé et que la réponse est ratée, il ne peut plus buzzer sur cette chanson.
- Dès qu'il donne des points, la réponse et la pochette s'affichent en même temps sur tous les écrans. Après « Raté », la main passe aux autres.
- Temps écoulé : rien ne se révèle tout seul. On peut encore buzzer, et le maître a un bouton « Révéler la réponse ».
- Le buzz doit rester instantané : l'appui répond sur `pointerdown`, sans attendre le réseau.
- Pas d'indice sur la pochette avant la réponse dans ce mode.

## Design voulu
- Premium, classe et simple. Garder l'identité du site : polices Anybody et Onest, orange `#ff4a1f`.
- Buzzer : gros bouton rond **vu de dessus**, animé, vert à l'appui. Pas de buzzer dessiné de face, pas de « BUZZ » géant.
- Pendant la musique : la musique en plein écran, sans les scores. Les scores et les boutons de points n'apparaissent qu'après un buzz.
- Un seul fond pour tout l'écran de jeu, tiré de la pochette. Pas de bande colorée posée sur du blanc.
- Une petite animation montre que la musique joue : petit disque et onde. Pas de gros vinyle au milieu.
- À la révélation : la **vraie** pochette de l'album, pas un dessin.
- Doit être beau sur téléphone d'abord, et sur une télé quand l'écran du maître du jeu y est affiché.
- Ne pas refaire tout le site quand la demande porte sur un seul écran.
