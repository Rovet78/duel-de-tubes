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
- Celui qui a buzzé voit tout son écran en vert avec « À toi ! ». Les autres le voient en rouge avec « Léa a la parole ». Style « Affiche », choisi par le propriétaire : le nom répété en géant qui défile, et une carte noire penchée qui claque dessus (`.affiche`, `.pancarte`). Pareil avec ou sans télé.
- Le maître du jeu joue et buzze aussi. Lui seul donne les points : Le titre, L'artiste, Les deux ou Raté.
- Pour vérifier avant de noter, il touche la pochette pendant que quelqu'un a la parole : elle se retourne chez lui seul, et tous les autres lisent « Alex a retourné la pochette ». S'il a regardé et que la réponse est ratée, il ne peut plus buzzer sur cette chanson.
- Titre seul ou artiste seul trouvé : les points tombent, la musique continue et **la réponse reste cachée partout**. Les écrans disent seulement « Reste l'artiste. Léa a trouvé le titre. » et tout le monde peut rebuzzer, même Léa. Le maître n'a plus que la moitié restante et Raté. S'il avait retourné la pochette, il ne buzze plus sur cette chanson.
- La réponse et la pochette s'affichent en même temps partout quand le titre **et** l'artiste sont trouvés, ou quand le maître révèle. Après « Raté », la main passe aux autres.
- Temps écoulé : rien ne se révèle tout seul. On peut encore buzzer, et le maître a un bouton « Révéler la réponse ».
- Le buzz doit rester instantané : l'appui répond sur `pointerdown`, sans attendre le réseau.
- Pas d'indice sur la pochette avant la réponse dans ce mode.

## Mode télé (décidé, ne pas changer sans demande)
- Dès qu'une télé est reliée, elle joue la musique et montre le jeu. Les téléphones ne gardent que **le buzzer** (ou le champ à remplir, ou la frise) : ni son, ni onde, ni pochette, ni scores (classe `manette`). Le maître garde ses boutons de points. Autour du buzzer, style « Scène » : noir et projecteurs qui bougent (`.phares`), éteints quand le buzzer est bloqué.
- Rien à taper : la télé ouvre le site, « Jouer sur la télé », et affiche un QR code (`#tele-CODE`). Le premier qui le scanne devient le maître du jeu, les suivants rejoignent. Un salon déjà ouvert se relie avec « Relier » et le code de la télé. L'ancien chemin (`#tv` puis code du salon) marche aussi.
- Mise en page : grande pochette et titre centrés, onde sur toute la largeur, scores en bande au pied. Rien de tassé à gauche.

## Règles réglables du blind test entre amis
- Tout se règle dans le salon (`btSet` dans `blind-ui.js`), repliable quand c'est du détail. Seul, défi du jour et partie surprise gardent les règles d'origine, pour que les records restent comparables.
- **Raté au buzzer** : 0, −1 (par défaut) ou −2 points, score négatif possible, jamais multiplié en finale.
- **Bruit du buzz** : douze bruits, chacun choisit le sien dans le salon ; sans choix, le jeu en donne un différent à chacun. On peut le couper.
- **Équipes** : sans (par défaut), 2, 3 ou 4. Chacun rejoint la sienne, l'hôte déplace les joueurs ou mélange. Après un raté, toute l'équipe est bloquée, ou seulement le joueur. À l'écrit, les points de chacun s'additionnent (par défaut) ou seul le meilleur joueur compte. Les scores des équipes se cachent pendant la musique, comme les autres.
- **Manche finale** : 0, 1, 3 (par défaut) ou 5 chansons, extraits de 3, 5 (par défaut), 10 s ou normaux, points ×1, ×2 (par défaut) ou ×3. À l'écrit, il reste dix secondes après l'extrait pour taper. La soirée en manches a sa propre finale, points ×2.

## Design voulu
- Premium, classe et simple. Garder l'identité du site : polices Anybody et Onest, orange `#ff4a1f`.
- Buzzer : gros bouton rond **vu de dessus**, animé, vert à l'appui. Pas de buzzer dessiné de face, pas de « BUZZ » géant.
- Pendant la musique : la musique en plein écran, sans les scores. Les scores et les boutons de points n'apparaissent qu'après un buzz.
- Jamais de fond blanc : partout ailleurs, résultats et podium compris, la « Mosaïque » choisie par le propriétaire (`#mur`, `fond` dans `app.js`) : les formes des pochettes dessinées, sombres, un peu d'orange, qui pivotent doucement. Fond noir neutre, plus de couleur tirée des pochettes ici (elle virait au marron). Pas de bandeau « Jouer seul / Inviter » en bas de l'accueil : les deux boutons du haut suffisent.
- Réglages : tuiles colorées pour le jeu et la façon de répondre, puis un seul panneau.
- Un seul fond pour tout l'écran de jeu, tiré de la pochette. Pas de bande colorée posée sur du blanc.
- Une petite animation montre que la musique joue : petit disque et onde. Pas de gros vinyle au milieu.
- Podium : rayons, couronne, confettis et petite musique de victoire (`hymne` dans `plus.js`), jouée par la télé seule quand il y en a une.
- À la révélation : la **vraie** pochette de l'album, pas un dessin.
- Doit être beau sur téléphone d'abord, et sur une télé quand l'écran du maître du jeu y est affiché.
- Ne pas refaire tout le site quand la demande porte sur un seul écran.
