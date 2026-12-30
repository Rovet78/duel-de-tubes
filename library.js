// Bibliothèque du blind test, par zone et décennie : titre | artiste | identifiant Deezer | pochette | deux couleurs.
// Sélection maison (pas un classement). France = artistes francophones ou français, Monde = le reste. La décennie est celle du succès.
const LIBRARY = {};
for (const [k, raw] of Object.entries({
'fr 1970': `Alexandrie Alexandra|Claude François|793796|3e0f2294ca0604a1cd40e2fcb51905e9|730b4c|b17d68
Allô maman bobo|Alain Souchon|2246521|d7e4efc2991a5ffa61a53c42c82e26dd|1d2c16|8e8a82
Amoureuse|Véronique Sanson|800576|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0
Avec le temps|Léo Ferré|2172214|629005f8ed5f9c83bd8c9e7fae96b620|71573c|c6bf95
Besoin de personne|Véronique Sanson|800582|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0
Born to Be Alive|Patrick Hernandez|4077573|d91935d8fd0fddaeb39d460dc31fe651|19811b|b6951c
Ça plane pour moi|Plastic Bertrand|12216125|00abf5ccea361c45a212e73773f7c309|e3bc17|7d5cb1
Cette année-là|Claude François|743689|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e
Chante|Michel Fugain|2307760985|c1a42b1c4600992942285c009912ea88|d12915|df6e5a
Comme ils disent|Charles Aznavour|89343191|44b3c923f6987cf3f6ee6f880590e77b|e58617|25241d
En chantant|Michel Sardou|908789|958ffeca4c15633a7cb800ca70d20d16|e1aa7d|183028
Et si tu n’existais pas|Joe Dassin|561686|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7
Fais comme l’oiseau|Michel Fugain|3786033532|349d843e5561deb9829ff5a304e74086|457099|b97c5d
Gabrielle|Johnny Hallyday|2254111|58bb270f77a016d052cf2b657317d916|d27f37|653b2a
Gigi l’amoroso|Dalida|1582060|8efed3211cae2c6cab91932fade2d836|bd4a31|ee9954
Il venait d’avoir 18 ans|Dalida|1165845|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328
J’ai dix ans|Alain Souchon|2242551|483eebccb9fe4eaa4a4c7261e6a959f2|dd682e|f3edce
J’attendrai|Dalida|1165851|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328
Je l’aime à mourir|Francis Cabrel|72064735|2218fe277825a78273be07eb26e83b6b|c0936a|e5db19
Je suis malade|Serge Lama|2326603|0ac07129d8b1bf4fea55edc63c039d59|d81d15|490807
Je vais t’aimer|Michel Sardou|774810272|e3c2c946a65b7944a8dd310ce8b96e8c|bb9265|e3c6b2
L’aigle noir|Barbara|125538466|fe65592f7f5d76d6e4a13e43e3422d8d|7e8b8f|e7c8b6
L’Amérique|Joe Dassin|561698|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7
L’été indien|Joe Dassin|561683|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7
La bonne du curé|Annie Cordy|3783354092|1aee135798d78660311190274358bac2|b47e64|35b7db
La déclaration d’amour|France Gall|46275911|5a975b2926cfff0de59c746b428a7a70|bc8856|bcbbb3
La dernière séance|Eddy Mitchell|923186|4337e791013ed725188b46c22de05d79|ede248|c62436
La java de Broadway|Michel Sardou|2294374|6c5dc2b8101a971f5cb1c1a970f767ef|152e28|796c5a
La maladie d’amour|Michel Sardou|1086370|a1902bc0ac20438c8d248ecadda6a018|d69f73|74674a
La musique que j’aime|Johnny Hallyday|424782042|4c7b003542edc8a2712951f03d6e408d|cfd2d6|8e9ea8
Laisse béton|Renaud|2518028|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9
Laisse-moi t’aimer|Mike Brant|936960382|ab5358aa1a74e3e23a3892b62630ec87|072e3b|edab82
Laissez-moi danser|Dalida|7314746|ce50b90bc1fe5009c761076576db9e91|d2eeb6|81b066
Le chanteur|Daniel Balavoine|886301|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc
Le France|Michel Sardou|774810282|e3c2c946a65b7944a8dd310ce8b96e8c|bb9265|e3c6b2
Le Loir-et-Cher|Michel Delpech|1572077|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed
Le lundi au soleil|Claude François|535660|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3
Le Sud|Nino Ferrer|70659551|004d9f96c8f02a024e1fd0e7b011144e|a8c1cc|484c42
Le téléphone pleure|Claude François|535698|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3
Les divorcés|Michel Delpech|3812307132|9b34833912868da2ccd447a2e39eb95e|832c22|d1a47f
Les mots bleus|Christophe|3783163382|b4269c36b32148e17a73fa57cdc9b7b3|af2a24|e0846d
Les p’tites femmes de Pigalle|Serge Lama|2420720|5f37164725ad5474c1d6acdbf22e294c|5c447b|b8805c
Magnolias for Ever|Claude François|743754|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e
Mamy Blue|Nicoletta|1124793|4f5172e0b45f16c4b20f456e18d565eb|32312f|706e68
Message personnel|Françoise Hardy|2534981481|fff0eaa3dfafa1dd5406d6c09953aec5|e6b269|705535
Musique|France Gall|46328881|a4968d8ac96d991e2be32b312ab6a8bc|ece7d5|b5aa94
Paroles, paroles|Dalida et Alain Delon|4051559151|b0398b1963dd8ef39fd4a56286208c47|e67950|174595
Pour un flirt|Michel Delpech|1572095|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed
Prendre un enfant|Yves Duteil|365936121|4ba93c756be4f17372fc072984b7d077|bca474|715444
Quand j’étais chanteur|Michel Delpech|1572075|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed
Qui saura|Mike Brant|3130521|45f50c39ea94b57b43c7c447a6da79e6|212121|a49f7d
Requiem pour un fou|Johnny Hallyday|2254110|58bb270f77a016d052cf2b657317d916|d27f37|653b2a
Rien qu’une larme|Mike Brant|3099777|6fac17c2a96512310926e29ede887ba9|c17767|bee3ee
Rockollection|Laurent Voulzy|2170507|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e
Salut les amoureux|Joe Dassin|561682|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7
San Francisco|Maxime Le Forestier|2439440|9e8e7fe0dd503d78e3eb7ca7ba47aff9|d7c964|ed4e7d
Sea, Sex and Sun|Serge Gainsbourg|508426862|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336
Si, maman si|France Gall|61424388|a8b0189e325557ed0d648b0f1368dcca|b68764|dadad2
Supernature|Cerrone|1013210122|e4df6ef3d87bc1161744c2acfd21f61d|75b0a5|c13e5b
Sur la route de Memphis|Eddy Mitchell|2501182|ea4422f1e9723eebbc3708d754fc5540|7ab56e|e0e0e0
Une belle histoire|Michel Fugain|3786034662|a73eb3fa9e4b8b55b064fc76970ee7a3|782d33|d16e62`,
'fr 1980': `3e sexe|Indochine|1077176|1278aec6174d02bdf5fd75995b81141a|b81e35|c8b0a5
Amoureux solitaires|Lio|122545118|56c84cb9f9a0ce112a06819594b9063a|f7d9aa|d7e924
Andy|Les Rita Mitsouko|355704311|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8d8d8d
Belle-Île-en-Mer, Marie-Galante|Laurent Voulzy|2170521|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e
Besoin de rien, envie de toi|Peter et Sloane|3923721831|bed626c050c9b02ea54e229939bbb5d3|5bb9e6|c93561
Boule de flipper|Corynne Charby|3931656111|36b6146cef3ec1dce8e2947f3b0dd143|eccfb7|393338
C’est la ouate|Caroline Loeb|61578629|920fd35b448771bc0d58fa63521adf97|ee578f|d5194e
Ça (c’est vraiment toi)|Téléphone|3135725|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421
Capitaine abandonné|Gold|3785977732|d01567373bf8d7bae9c29237744ea033|eac767|aa8847
Cargo|Axel Bauer|3145846901|ff39061280ff3b0b468fe2c91ddcf3da|3958a0|bc7769
Casser la voix|Patrick Bruel|600876|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce
Cendrillon|Téléphone|3256397|23f79c9ea318b528cbceb02b5f4f1e4f|8d8a89|4a4846
Chacun fait (c’qui lui plaît)|Chagrin d’amour|565581622|91147be296c0e7db0f4b5229455f3b16|c4717a|604b4b
Cœur de loup|Philippe Lafontaine|17426509|10450d1c605df113c205b6913ea03785|dc672a|4946cd
Confidence pour confidence|Jean Schultheis|82603736|aebd524f0a28a83551fbc7b2a16b88f4|d91f17|4665a8
Dès que le vent soufflera|Renaud|2518038|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9
Destinée|Guy Marchand|1720221|2079b995dc1574371403632d709fc3d8|3269b4|c5d4e7
Duel au soleil|Étienne Daho|3456574|a15555dc417f3a6335dc39550531db5b|2a2824|e5e5dc
Ella, elle l’a|France Gall|46251471|42e4896decb76161c7551096a954f308|cf9f14|e0e0e0
Elle a les yeux revolver|Marc Lavoine|993913|3895cc7a8bce11727a9758d91d5ca15b|bb9d35|954744
En rouge et noir|Jeanne Mas|3099820|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3
Encore et encore|Francis Cabrel|72064788|a382cb24da890f248c9da15ddc717378|d8c25c|806a42
Envole-moi|Jean-Jacques Goldman|730187022|8f86b380b23ed04b40704ae3c64149a0|d39f7c|f0ead0
Étienne|Guesch Patti|2652972922|054bc53c30058b8ca1d91588585a4f93|c0ba1e|4e4d46
Ève lève-toi|Julie Pietri|3923714001|2738ac83d20e112b0e12763041f0e580|d1b24b|d5b0a8
Femme libérée|Cookie Dingler|3423597961|e80a4d8985a98e626b78842d3088912f|ec9b3e|526bac
Femmes… je vous aime|Julien Clerc|68641704|34c46f0f454c708ffda270f6022bdccb|c6e2f0|986239
Il est libre Max|Hervé Cristiani|6427339|ae2718fb001813dc0709e9c613d33947|9a4e0f|1fb92a
Il jouait du piano debout|France Gall|46300831|e66fd76a84fa2b80d972a3ca6c902f2d|c5c8c5|1d2125
Il suffira d’un signe|Jean-Jacques Goldman|596760|606e7f5cd355c70bc5d5ae1d24e8d437|e9cf1d|efc878
Il tape sur des bambous|Philippe Lavil|1132232|43142347b1c68dd574e61864f039ddd0|3794c2|38595d
Je marche seul|Jean-Jacques Goldman|730166832|498b95a47915689feda513c76839a86e|c77e76|ebead5
Je ne suis pas un héros|Daniel Balavoine|886322|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc
Je te promets|Johnny Hallyday|2308590|5e834c0767640de0e4feee00f7c5e82e|1975a9|df7f42
Joe le taxi|Vanessa Paradis|2202840|54f063f0537cdf9243e752814f9a1aef|b57d41|5a5335
L’amour à la plage|Niagara|984876|1f415351af2de3df68d18d6db8765f09|e99126|c53814
L’aventurier|Indochine|1132150|184c410ed1a734d985ae85211f7ab313|e07231|624631
L’Aziza|Daniel Balavoine|886349|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc
L’envie|Johnny Hallyday|2178582|585c7655d5d90916712938f9959a02e2|c28558|3f7579
La groupie du pianiste|Michel Berger|46280411|63f38e23e016e4a83c1bb9c49622be99|be7853|63493b
Là-bas|Jean-Jacques Goldman et Sirima|582157|24a55072848c478137621f3b79fc43db|c8c6bd|231c27
Le bal masqué|La Compagnie Créole|13025821|077f74dfe366c98b402a09a3a414203f|bc7e66|2f2c2c
Les bêtises|Sabine Paturel|769250892|5caec9e0489a8d1d22e446e50be121ea|344476|a2553b
Les brunes comptent pas pour des prunes|Lio|2417396|8d8284d892ea576f7abf43e14becff55|5214c9|e47217
Les démons de minuit|Images|4108057|7db9815f0197eab20328b8ff4c98a8ad|ac563e|e79a5e
Les lacs du Connemara|Michel Sardou|882920|e53e5f3d98300714b72dbe6903292035|d78f5c|30423a
Les sunlights des tropiques|Gilbert Montagné|1142341|5d0ca9d8735b172ee9aba1b4b3ffa7cd|e2a183|5b7189
Libertine|Mylène Farmer|3455046871|cd4984a80c20784866c9b3eb2d81d8be|212121|5c5b5b
Macumba|Jean-Pierre Mader|99095998|83f1ad7c80f4bca1d342ccbd3973846f|ee8151|a54d35
Maldòn|Zouk Machine|62605724|45bed3d63431f54d4bc7d95e5db27016|f3da87|568fca
Marcia Baïla|Les Rita Mitsouko|355774881|2634d7a41d773facd64fca07b84ba5e5|855115|d1b065
Mistral gagnant|Renaud|5151905|83a7a070a8239c8d479fe2eb7ee38408|cdcfc0|a85946
Mon fils ma bataille|Daniel Balavoine|886320|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc
Morgane de toi|Renaud|2518039|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9
Mourir sur scène|Dalida|1165849|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328
New York avec toi|Téléphone|3256016|543a5148793a178584c4797d0a18e3d0|e9dc21|ac452c
Nuit de folie|Début de Soirée|82603808|8d1cb90e271164ee9379fbf5a2d3eb18|e8a419|4d6faa
On va s’aimer|Gilbert Montagné|1142340|5d0ca9d8735b172ee9aba1b4b3ffa7cd|e2a183|5b7189
Ouragan|Stéphanie|745829972|b6e51fb407199d5626f76fdfe799a655|db1636|d56877
Partenaire particulier|Partenaire Particulier|2838140|090ffaf196fdc94fc3dbee3dfb866704|575657|26211c
Place des grands hommes|Patrick Bruel|600886|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce
Plus près des étoiles|Gold|90759887|858364a52c3d004ecf719dd7e63fc787|1372a9|eae930
Pourvu qu’elles soient douces|Mylène Farmer|7313318|b79d15b565205afb8540ab5638f22353|e47120|992d1c
Pull marine|Isabelle Adjani|2112894|ab5123f0631ca9dafda5efd808a3a725|e5c992|958952
Quand la musique est bonne|Jean-Jacques Goldman|7120489|e097e40cc3c1654acfa342db8cee4298|868a89|242923
Quelque chose de Tennessee|Johnny Hallyday|2461757|73e98689958b5e7a381f4f537b432af1|758e9b|b9cddd
Résiste|France Gall|46307001|c8d29ebe164252a86c614c9bf2e9f69d|a52326|c17959
Sans contrefaçon|Mylène Farmer|1989122397|d1ebcdec1b47b64881112bb50cc8c0f4|82694b|d1ac72
Sauver l’amour|Daniel Balavoine|1157007172|e3066fa2c42d4941301be65f0dfef966|b8bbc0|856250
T’en va pas|Elsa|6915000|5e7b70fec36bffee5c6ea4158d84f85f|cf925d|4e4136
Toute première fois|Jeanne Mas|3099813|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3
Un autre monde|Téléphone|3135726|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421
Vertige de l’amour|Alain Bashung|2238913|20a689dbb317417f5808e57a88672051|1f2422|7397a9
Ville de lumière|Gold|3785977722|d01567373bf8d7bae9c29237744ea033|eac767|aa8847
Voyage voyage|Desireless|4298172|3fcbfc72be5ad78fa6277eb5dc5df8d3|953021|965990
Week-end à Rome|Étienne Daho|775737962|dfd539d8ac6f69f865eedd7996058530|a88653|bbc2cb`,
'fr 1990': `À nos actes manqués|Fredericks Goldman Jones|730170052|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323
Aïcha|Khaled|515038092|e28d75ea1f645fe0cc6b69e741ee5756|dbdad6|e0977d
Alane|Wes|867320|8843044d85d73529b0ee180d26b1b652|a24730|cd9f8b
Aller plus haut|Tina Arena|895409|d02b7e08ee7ffe1e246e03d486a429be|d97036|f3c6ab
Allumer le feu|Johnny Hallyday|921379|e2cdcae076cf912ccf8b55eef4bd020f|27576a|b97961
Around the World|Daft Punk|3129775|b870579c8650cd59b1cce656dde2ef17|ce3135|612627
Bouge de là|MC Solaar|1410517042|acbadc3eaf25a56c0cd3427a26f8e7a4|1d7c65|261c1c
Bye bye|Ménélik|955752|0836705d6c692af1e32f9cac2299b6f7|9dbed5|417483
California|Mylène Farmer|2162251|af6887d3a0472a03f894ee72dfa394b4|ececd5|c6b693
Caroline|MC Solaar|1421656882|acbadc3eaf25a56c0cd3427a26f8e7a4|1d7c65|261c1c
Désenchantée|Mylène Farmer|2425807|f905141f169ecf733b9540393778c3f5|d36f34|e9ce8c
Didi|Khaled|515038072|e28d75ea1f645fe0cc6b69e741ee5756|dbdad6|e0977d
Dieu m’a donné la foi|Ophélie Winter|881109182|faab48a87a5cb1d42743f8f57b0b2940|a68751|62502d
Dur dur d’être bébé !|Jordy|3068705921|7337c38e10574e8e7327abdbaee32b32|f6d4a9|ba7d51
Fais-moi une place|Julien Clerc|3516107|e2064c3fcadd713d3bb35d5efa26e1f1|8d8f4d|d8dde0
Foule sentimentale|Alain Souchon|3132726|beca67efc4b98663f08e2a3cf4d5c137|cbc065|2293d0
J’t’emmène au vent|Louise Attaque|983238|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2
Je danse le mia|IAM|91045659|58a21bd1439562f3184442891a11ffe1|321ac7|130852
Je t’aimais, je t’aime, je t’aimerai|Francis Cabrel|72066529|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1
Je t’aime mélancolie|Mylène Farmer|2425812|f905141f169ecf733b9540393778c3f5|d36f34|e9ce8c
Je t’aime|Lara Fabian|80921604|bded046b24ead4903ce5844422fa8962|6b5f58|8ca0b3
Jeune et con|Saez|984398|0456d57d222d16808da3c59d2dad98b2|2e588d|17213c
L’homme pressé|Noir Désir|85986323|feb2b367b05b4701600c50e707b90b0b|0e668d|5591b2
L’hymne de nos campagnes|Tryo|142797438|cf9af673da41ca5f159fc06b46f9d330|a18566|d2af25
La corrida|Francis Cabrel|72066525|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1
La fièvre|Suprême NTM|1037928|f572996349d358208e6e82c07cae08e7|7698a5|304d5a
La nuit je mens|Alain Bashung|921901|7875b83b6760e3fec6d9f6d935fe85c7|355618|e5a361
La tribu de Dana|Manau|2150228|61386ee14b64cf72cde1e98f34764f02|e18b2d|a94326
Le chat|Pow woW|2149985|68c89f5157a2366279c20f5b6aba5568|f0ee69|af9133
Le jerk|Thierry Hazard|3786036262|e938d7f7958b803151ba085aeac34a9b|3c72a3|e1c14e
Le paradis blanc|Michel Berger|46307091|33035f226d5a01b14d6d1de3a8d1f7d3|1176a7|09365a
Le temps des cathédrales|Bruno Pelletier|226712|f6968c5a9ce61c8543c5d68e7c6e44e9|e9a01f|d12a15
Lucie|Pascal Obispo|3471092231|254659894af643a2140a896fecc323ca|f5c79b|c57b5b
Ma Benz|Suprême NTM|870857|529623a3281a7709098859887ddfa467|0f719b|0f334b
Ma petite entreprise|Alain Bashung|2232288|06a3aa274d575be9a665f70e646407d3|16c2d6|ae116b
Mon papa à moi est un gangster|Stomy Bugsy|1041554|4750c4101076cede1da2e3d375b43005|0d1b35|686d55
Music Sounds Better with You|Stardust|695110932|ee56e4b369c91ad8d2c9f7b419d5f600|0f233e|e9cb92
Né en 17 à Leidenstadt|Fredericks Goldman Jones|730170002|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323
Né ici|Doc Gynéco|3134133|d341f51cee249dafd63447c63797c000|86682f|cccdc6
Nirvana|Doc Gynéco|3134131|d341f51cee249dafd63447c63797c000|86682f|cccdc6
On ne change pas|Céline Dion|627432|48661a4a6672225ea9d189892c99044b|cdb099|33201a
Osez Joséphine|Alain Bashung|983903|9aa229d6245db52b6ac599d5641e8aef|ddf0bb|75956c
Paris|Marc Lavoine|771984892|fc9426da01691ef7d057a21fb1325d46|1e3858|963c4d
Partir un jour|2Be3|3099806|7d0b89d62a394076e1333d099a994f2e|a0282d|575c7d
Petit frère|IAM|73956352|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3
Pour l’amour d’un garçon|Hélène|16558913|f9c11af45a9725c6a697664d4a3951b4|936443|cfa07e
Pour que tu m’aimes encore|Céline Dion|13163980|783b08b576d4500ce8ee4f5de08d38b2|212121|95afb9
S’il suffisait d’aimer|Céline Dion|627441|48661a4a6672225ea9d189892c99044b|cdb099|33201a
Saga Africa|Yannick Noah|897928|34813c596fb65ee57bf708d905b30c2c|dde4e2|9fabaa
Savoir aimer|Florent Pagny|984192|43f4378346590f05078f47ed80d5a142|60b8ef|e9aa1d
Sensualité|Axelle Red|811201692|5bf3caa3083242557f0e93c1ced631d6|345a74|a05d42
Simple et funky|Alliance Ethnik|3088069|af5a39f2ffeeb7e3fdf96e068914512f|07234c|606c79
Tomber la chemise|Zebda|2277531|ae8633f4d8b625aa64927c5ca72c2666|4cc3ed|2c7697
Ton invitation|Louise Attaque|983242|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2
Tostaky (le continent)|Noir Désir|1090084|3f9cfbb5bd268b2145b5ad8ab2380db4|adad84|637156
Trop de bla bla|Princess Erika|1375790112|1f9ba4d8e152704c44821c5996b88b8e|dec416|db6754
Tu m’oublieras|Larusso|3528163|1304b43db2412a723e3bb883a00fa084|d56c15|8b3216
Un homme heureux|William Sheller|982917|bae420693f2aea9d59825d5f5fd38445|e2af6a|9f5c3a
Un jour en France|Noir Désir|85986305|feb2b367b05b4701600c50e707b90b0b|0e668d|5591b2
Zen|Zazie|1085731|1f6501c4752bf1155c1231144543fe90|dfc582|e0e0e0`,
'fr 2000': `4 mots sur un piano|Patrick Fiori et Jean-Jacques Goldman|573736|9893d347e05be614936f8f4feeac01fa|c8cad4|3f4b57
Aimer|Roméo et Juliette|4116551731|c7ebb312db8ad02224e3970c60562522|2966c3|ef747b
Angela|Saïan Supa Crew|3135183|5d7e7bb5a37d485cf1783f349d74fdf5|e8c018|184b8f
Au soleil|Jenifer|880664|eb6846c671cac0d276ee7951e631c0ef|5fafce|3d6276
Belle demoiselle|Christophe Maé|790943|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f
Boulbi|Booba|369711451|7fa62027aafd910591ac2ab292fbfbf3|394846|939796
Butterfly|Superbus|3363742391|7d8bef828685cb24471494e1c5a6e6ba|d52520|dee2e3
C’est les vacances|Ilona Mitrecey|1906328547|6219c58156fdf99d315759a0c7da86f2|c0397d|ebc853
Ça fait mal|Christophe Maé|790954|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f
Ça m’énerve|Helmut Fritz|2862281|2e0cf258c7a7a6fdffaed02dcd10bfa7|4a0d14|a34644
Caravane|Raphaël|3129431|368626f3f178b6925c036f0c76dc7335|202123|595d5e
Comme des enfants|Cœur de pirate|65802338|a7dc28ca9cb7dd3f49823d9fe38d52c5|786145|322919
Confessions nocturnes|Diam’s et Vitaa|14597839|07b9bd18c051a2bde54110104938c639|c3b19a|7a6d5a
D.A.N.C.E.|Justice|10284909|d779ba5bc3bb32475a78909d97cf8964|360c36|a8853c
Daddy DJ|Daddy DJ|3477676331|67aa07785540ab0ce4f581f6d68088f2|0f5d9d|5e9ac2
De temps en temps|Grégory Lemarchal|1143610|5bb1a1a95e227e4f557ab2c587ed2190|b1875f|7c4d2e
Dernière danse|Kyo|614693|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2
Dis-moi|BB Brunes|714554|f444edecf14eb653d5b2b0df663ce369|c51325|d46a75
DJ|Diam’s|3437460|fa2a5fe991d3373585a04662d7e3aea4|af8163|664a3c
Double je|Christophe Willem|551700|508a9643ad2b741a5f566b805670d27e|29445c|af9882
En apesanteur|Calogero|132629150|91de997e6603ab936f999414be5412c2|8d6540|352a18
Entre nous|Chimène Badi|908709|68a332a8d0973f60d19ffb651dcdbe70|7aeef2|d38e5d
Et dans 150 ans|Raphaël|3129435|368626f3f178b6925c036f0c76dc7335|202123|595d5e
Face à la mer|Calogero et Passi|132629130|fbecebeb55edda6227dc099e2d1648c2|242625|6f6f6f
Façon Sex|Tribal King|561630982|24fb6537bc68480b18cf54d83138ae07|236689|90643f
Femme Like U|K.Maro|2165492407|4df1dcc7bcc9fc917aa28c0c3d57fe5b|e3b67b|ba813d
Fous ta cagoule|Fatal Bazooka|3498720101|8c2375438b4ffb6567afbfdc2c895d9e|eccd40|7e6c37
Garçon|Koxie|593714432|42a1c5999e0ff33655054ee3e7e21dc9|d81820|f2a9ca
Gravé dans la roche|Sniper|15044236|83bc8101edb3554b2e2a284b87005d57|afa776|212121
Harder, Better, Faster, Stronger|Daft Punk|3138878|91bc52f353e45a3844ddbebfb7d86412|a35d39|d6ba5d
Hey Oh|Tragédie|797462542|19e5938182550b6c814f8c896dcbb7a8|aa8260|4d5865
Il avait les mots|Sheryfa Luna|579936282|f08759a4730061fc0de4290a7ec06e10|cc1816|ba7a5c
J’ai demandé à la lune|Indochine|870090|9675b4e3f8831b8dd027b78d97903727|c8373b|751c21
J’aimerais tellement|Jena Lee|2591053472|1c8ed56269cbc7723093307624df6853|22bee9|7cdaf1
J’attends l’amour|Jenifer|880666|eb6846c671cac0d276ee7951e631c0ef|5fafce|3d6276
J’en ai marre !|Alizée|506307262|1d73d076a4c45a622904778a02aa11a3|1d252e|515865
Jacques a dit|Christophe Willem|551679|508a9643ad2b741a5f566b805670d27e|273e52|a69686
Je fais de toi mon essentiel|Emmanuel Moire|778351|9b7f66deb89d1de1bad1d8f2d6b1458a|bf8e60|c4d3e5
Jeune demoiselle|Diam’s|3437122|9846f37dbbee4fe65ee6bdd3fa6021d9|bd80a7|e2dfdf
L’envie d’aimer|Daniel Lévi|4350416482|75b1aae678e8a3493c240731b1f04a96|1062a7|082b51
La boulette|Diam’s|3437034|05490ffeee00a99568b3189f6ab41e37|292823|898c84
La lettre|Renan Luce|2961345|fc9e3d4b549cd512300576b5c9b094a5|2b3235|858d93
La musique|Star Academy|2186054|cf730021578198686e491e174869301b|d36d4f|c92514
Lady (Hear Me Tonight)|Modjo|70179720|4684369d99d863c5f2c50b881463f1d0|8098c3|944c2b
Laissez-moi danser|Star Academy 4|2036520797|ca1a9e07aa6acef0e3c151e1686c4827|d16f39|cbb095
Le café|Oldelaf et Monsieur D|3078384|0481c315ddeaedf880f3b5d1e6fb48dd|e7b417|1b282a
Le chemin|Kyo|614689|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2
Le dîner|Bénabar|583033|19bb9a2e32f6145ec193026d4967365a|8d8a6c|3a4135
Le mur du son|Willy Denzey|1297914132|a71e824c11e0483d2bcacf4d4662b699|756747|252424
Le papa pingouin|Pigloo|1974886097|e986c1dcbf61fa274a6c273762e8f7f4|dfda75|4392d6
Le vent nous portera|Noir Désir|14352333|5291da37fe7d88caa8f7b80c08a3ee0c|4c4d52|e1e1e0
Les rois du monde|Roméo et Juliette|5104476|23dc1d9b1186c1c3fb9e3745dac7fc76|c9182f|610e1a
Living on Video|Pakito|1365297582|c161404986f6a7623feb9b4ba64e5774|e8e71a|d71561
Love Generation|Bob Sinclar|3420337401|a9af72308cf980e12a565fdb00d1ef7d|1075a4|70b3d4
Love Is Gone|David Guetta|3107315|d543fb2ca45c4049e88b9cfebec93e01|b3232d|4a1013
Ma gueule|Johnny Hallyday|4246272|4514e508e0d435190cc5c82c78ceec93|be8e73|7d5740
Ma philosophie|Amel Bent|565420|6a10abd77e2794541f2ad9836de961fa|dfdad5|94897d
Ma rivale|Dis l’heure 2 zouk|1024528062|fc1f492f68d701f4f3375c71d3898fe8|943d21|bbab90
Mademoiselle Juliette|Alizée|3619797432|1c1f6ed8f3f6037b8e689b2f6749c9f6|12a1b7|71c7cd
Manhattan-Kaboul|Renaud et Axelle Red|624630922|13cfd6d90bd4705e344bf8d4abc87868|883a1d|f3d188
Marie|Johnny Hallyday|7371095|b452acf0c09e317cdefeff45cd1d2e63|ba9d8f|1d3547
Marly-Gomont|Kamini|105966812|f90cf9ecf503d07eb8b09bdbfd12a36b|524946|bab171
Mauvaise foi nocturne|Fatal Bazooka|3498720171|8c2375438b4ffb6567afbfdc2c895d9e|eccd40|7e6c37
Même pas fatigué !!!|Magic System et Khaled|2186378957|27c55bab709ef478413606a0cc6339e8|b82c65|db7937
Moi… Lolita|Alizée|506372122|4e7ac0be67df8ee745ff4a0aedf23d4d|f06478|dfe7da
No Stress|Laurent Wolf|1382734172|d726208d12d4fefa1a38d4d9243a3182|3ee9d3|8fa0f4
On s’attache|Christophe Maé|790933|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f
One More Time|Daft Punk|3135553|5718f7c81c27e0b2417e2a4c45224f8a|353e52|865d1f
Parce qu’on vient de loin|Corneille|138782813|ef6f1a474883ea9d8be2b81a09853073|a15d29|c99e69
Parle à ma main|Fatal Bazooka|3497371931|2860e7169a29fd614c8d8aaf7297112d|e9e61c|e85587
Pas le temps|Faf Larage|3051552221|04a6f61d1387997d5dcc1a5c67b07109|c07658|37709d
Premier Gaou|Magic System|482681822|eb12a715debdf38a92a01b6ed7f5748f|a61a37|ce6f62
Rayon de soleil|William Baldé|6274857|c601da5dd3e4af3c6447a84c7507fff0|bdb36d|926630
Repenti|Renan Luce|2961342|fc9e3d4b549cd512300576b5c9b094a5|2b3235|858d93
Respire|Mickey 3D|3092637|de49b3da171ebccd076fd4befb6f8b80|55665c|a4b6a6
San ou (La rivière)|Dezil’|12322524|8e09cbc1f96204c973ea43e500fdba8d|a85823|bec02a
Seul|Garou|871452|714c238edcb37ccb8c1a002501cddac1|0e658b|d0d9e9
Si demain… (Turn Around)|Kareen Antonn et Bonnie Tyler|2586383092|11e4541a7e868f1c7779667ab621d963|cec7be|353d5c
Sobri (Notre destin)|Leslie et Amine|14896901|42909283f33f7fbd04bf342481ef8202|de8b2c|7c5a3c
Sous le vent|Garou et Céline Dion|871455|714c238edcb37ccb8c1a002501cddac1|0d6487|d0dee9
Stach Stach|Bratisla Boys|1783688757|1a2c2ff244e4f58b19bab9d164c38dc4|9b2325|d1ca3b
Starlight|The Supermen Lovers|3412535111|6dae429c8d53b8a6ab4a0e5f3c592924|d48923|e5cb68
Sur un air latino|Lorie|2522298381|2028125354554244f34d6bcc5ea0b03b|b05532|d19c70
T’es pas cap Pinocchio|Pinocchio|3305436|f92b92fe899ffb9a619efac6899d8537|92ba56|d2cda1
Tatoue-moi|Mikelangelo Loconte|3664980|95909e24bb21a434282a483766ef64b5|23201f|70696b
Tired of Being Sorry|Enrique Iglesias et Nâdiya|765849102|0d279a6951118f211a9248ce49b95751|a19987|685f4a
Toi + moi|Grégoire|14338038|151c574d77a675b2a2911716fd1e3adb|dee1e3|323535
Tonton du bled|113|3217059461|f10f199287e09ec4a23cfc701eb73a35|d52222|ebd230
Tout le bonheur du monde|Sinsemilia|1096654652|baebaca1909e5e9cc85c54c123791c0e|eba93f|b55218
Toutes les femmes de ta vie|L5|2295226|7250bdb241cd05ba9ad5e162515de4e3|a55a4b|e1b3aa
Tu trouveras|Natasha St-Pier|860085|9983cdfc3923c38b428c59525489ce4a|87522f|cea880
Un monde parfait|Ilona Mitrecey|1906328537|6219c58156fdf99d315759a0c7da86f2|c0397d|ebc853
World, Hold On|Bob Sinclar|3420337441|a9af72308cf980e12a565fdb00d1ef7d|1075a4|70b3d4`,
'fr 2010': `À nos actes manqués|M. Pokora|16130829|f9c49f0439780f1e627acdf69c58a298|2f67a5|749fc3
Alors alors|Bigflo et Oli|422283312|488600fe310b0efbd91f6f99fb176032|517286|97afb3
Alors on danse|Stromae|6297555|43bd78a4753df33da9efc2207c4286ee|2b326e|eec3a3
Amour censure|Hoshi|822272982|9707bb55c85601cdabefea70a74ca975|eb7a37|e5c092
Andalouse|Kendji Girac|98356864|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244
Au DD|PNL|653159322|ff5caf314549e1cff1960c5b2acfd384|9db1be|646266
Avant qu’elle parte|Sexion d’Assaut|16186932|0c568e8b0acbf4ff0c805c4ec0ea810a|222021|9a9999
Avenir|Louane|3260573431|990bf2180240180a175ef5a316857aaa|db8296|383d47
Balance ton quoi|Angèle|546875572|4a2360324af313f73b56fd1f7faaac88|8bc1d5|c07857
Basique|Orelsan|414838122|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a
Bella|Maître Gims|72717420|a48a99f7fd9c42d9de770de4543b4b86|cccac6|95918f
Bim bam toi|Carla|770311012|91f0b7621b269c83f6cd27b107cb5bf1|a71122|47110c
Bob Marley|Dadju|429975012|fb8bdd37b846a6249f59f0a9ab1d9b12|537481|b9cdd2
Bruxelles|Boulevard des Airs|136331272|af7a763947a279c5d97a4ffda42d5948|d9d6c9|452b27
Ça va ça va|Claudio Capéo|3074159551|a5382f49a4b6c29498b349858c1de72c|cd9f80|955b49
Celui|Colonel Reyel|2406847515|1777201084544ecf4aa9c357d8226ce2|e0e0e0|f49595
Chérie Coco|Magic System|9997935|dc25cbddfd0dd54306585d43fc8c248b|1593d3|1219bb
Chocolat|Lartiste et Awa Imani|135203382|e2e018ad9df12e80671538b00d836dcb|d19e8a|46332c
Christine|Christine and the Queens|441137172|d9fcaf9ab19436cce27af945d86eea98|0a1438|b9b3a4
Clown|Soprano|576822222|61a126ecfaebe0a924e4c894928e0583|ae533c|e0e0e0
Coco câline|Julien Doré|132479804|a587dce212f2d74edeecbb40a6f4fc32|e0e0e0|645c4f
Color Gitano|Kendji Girac|98356862|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244
Come|Jain|109176400|cc09c2457ce3e1adc3a7a23f93440e59|e7b03b|edc49b
Conmigo|Kendji Girac|98356888|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244
Copines|Aya Nakamura|576851242|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|0d316a
DA|PNL|132123602|3722b6f876813ecf4bdf75443bf02da1|e5aa17|962366
Dernière danse|Indila|74427067|6efb3506ac68e18e23d8f62d8b38ebfb|8f8e95|40373a
Désaccordé|Vald|4336138922|f115d098a9abd5f05770eada41e7afca|e0e0e0|9e9e9e
Désolé|Sexion d’Assaut|5639256|00cb64e8f7241cd51899b88a616eecf2|bf464c|938785
Dingue, dingue, dingue|Christophe Maé|4827988|85a56f6c2fead1a5f265e6abc30571d0|cbc42e|554b31
Djadja|Aya Nakamura|576851222|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|082556
Dommage|Bigflo et Oli|422283402|488600fe310b0efbd91f6f99fb176032|517286|97afb3
Elle me dit|MIKA|60716248|068384192aba5d1bd3f8166f1a965af1|bc9f60|272b2e
En feu|Soprano|576857882|6654fc4964106a5e535f68aa8616f852|14b9cb|0e778e
Formidable|Stromae|67929419|b1d00f9aaf288ee97abda56dc1ecb73f|d7ad93|427493
Fresh Prince|Soprano|576822232|61a126ecfaebe0a924e4c894928e0583|ae533c|e0e0e0
Goodbye|Feder et Lyse|94652218|4db8ee31b439d085aaac3b2fbde76243|bed1e0|8199b2
Homeless|Marina Kaye|1761624217|63f951f6df29f3f78e8b647bbdb57c08|323232|c1beb9
Il est où le bonheur|Christophe Maé|124062456|49b42c78ce1fdb32be9c6f336b4ef3d9|62293f|e1c2a0
J’ai cherché|Amir|123494358|a1bb2f3f739499654a0edc08921d6918|338ed7|e9587c
J’me tire|Maître Gims|72717406|a48a99f7fd9c42d9de770de4543b4b86|cccac6|95918f
Je m’en vais|Vianney|612486382|e70f67ffa70d9def0e65a3af4903b32d|e1d0c3|2b302e
Je veux|Zaz|17199784|e1b8d63c75b2e36eaa5586ca9b8da1dd|36758b|812b28
Jour 1|Louane|3027762121|e40e9b3957b62fe920e2f29a8a460315|e0e0e0|5a718e
La grenade|Clara Luciani|615570352|390969400685823f9cb9b59d1d1182d0|eeb84f|996331
La loi de Murphy|Angèle|546875602|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0
La même|Maître Gims et Vianney|469896122|2961cd96b5b36afbc7916712b525b01d|eae0bc|6c665c
La terre est ronde|Orelsan|13789085|df92a3f9eece374346452bea687278f1|364f66|753a26
Le coach|Soprano|581222452|e66ce58bfb763cfd9848c87caf889778|dc9e64|955e48
Le lac|Julien Doré|132479808|a587dce212f2d74edeecbb40a6f4fc32|e0e0e0|645c4f
Logobitombo|Moussier Tombola|77856796|c1c80942021ed2853f2e53f3938bb0e5|d11522|e55c63
Lonely Lisa|Mylène Farmer|1144396922|35cf996f2d3961c6717450039ad6065c|129d72|b84d28
Ma direction|Sexion d’Assaut|71844509|1b139e4e6f4d325473a3767d74533558|5b131f|716d6e
Macarena|Damso|354918041|79ba3cd515942d1dc62f49f859a374fd|765122|212121
Mafiosa|Lartiste et Caroliina|450365092|dacb97ad83fa7c36a7a2b7a20fc663d2|b03411|3c3c06
Makeba|Jain|109176426|cc09c2457ce3e1adc3a7a23f93440e59|e7b03b|edc49b
Maman ne le sait pas|Ninho et Niska|652380252|ac0ec199892ba83b2f8969a592530a79|1396c5|a39e8c
Maman|Louane|3278611801|2dbdc98ebf112adab4f69b10cff73dfb|a5816f|594654
Médicament|Niska et Booba|658757872|659dd7a23b26fba1c1e8f96ebd5adf5b|761317|d02b54
Midnight City|M83|92213550|c82449a6fb6a40d947b79a2328ae0eb6|2e6787|523242
Mignon Mignon|René la Taupe|3446015581|b5439fb57c41d9a6cb7454bc5da22df8|3b8ddd|976347
Mwaka Moon|Kalash et Damso|416053412|0069382796f9627c85c8c30069b0238c|262827|cecece
Nightcall|Kavinsky|2992806421|c95fdb7a15907c0c2d4e2ee999beeb05|0c4a7a|1ea9db
On écrit sur les murs|Kids United|1114732052|b0e64c9accdd6fb9609309ae0a5507b8|1d9dc4|ddb41c
On verra|Nekfeu|101764813|beb388822ee34e78a0e30c0436c6a299|e8a41c|b94a15
Oui mais… non|Mylène Farmer|1144396892|35cf996f2d3961c6717450039ad6065c|129d72|b84d28
Papaoutai|Stromae|67234288|5bde88b05d8ab5f521952617cd35ead8|da9653|acece0
Pas là|Vianney|605642462|ebdb24a879cc7349db8e04e7071b889b|cfb3c4|84675d
Pookie|Aya Nakamura|576851252|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|082556
Prayer in C|Lilly Wood & The Prick et Robin Schulz|7155162|c289fa9583500b2cbeace7bcb2466acc|0b3359|d9685c
Ramenez la coupe à la maison|Vegedream|529239981|8207722d3dfa1b233edffcf6e6a4da0a|1655df|6296ee
Reine|Dadju|429974992|fb8bdd37b846a6249f59f0a9ab1d9b12|4d6c79|a3bdc3
Réseaux|Niska|408868832|e8d42b1801bee58f6f4ca312667b7d84|c19453|5295a5
S.O.S|Indila|74427070|6efb3506ac68e18e23d8f62d8b38ebfb|919097|4f4447
Saint Claude|Christine and the Queens|441137162|d9fcaf9ab19436cce27af945d86eea98|0a1438|b9b3a4
Sapés comme jamais|Maître Gims et Niska|106095102|a3878ba440ebc7e2d74c9454bfa21405|3b3c3f|948982
Si t’étais là|Louane|416171312|439d4f3aa4b57920ac788853984c83b3|9cd1df|d2a178
Sur ma route|Black M|76395840|b0c4fd4010f56d305bcb5bd65afb90b3|355989|ad8161
Ta fête|Stromae|1616905102|11ba822204e30a50868b0c40cbbfeab0|deae95|483e49
Ta marinière|Hoshi|591160032|367a164219326b9300772d0c0077934f|e6e317|e4dfd9
Tchoin|Kaaris|135949706|74c25c24295c145b2cda08869b100f32|514d42|e0dec7
This Girl|Kungs|142342919|2acd00fea8d601770b066c1becd2b555|54957f|b2b29c
Titanium|David Guetta et Sia|3278397841|f422ad9aa7df4eb55291fcfe09381900|3272ab|081a55
Tourner dans le vide|Indila|74427068|6efb3506ac68e18e23d8f62d8b38ebfb|919097|4f4447
Tous les mêmes|Stromae|1910408597|39c45e0873639780e70a412efcb92fd6|b2945a|a6bece
Tout oublier|Angèle et Roméo Elvis|546875592|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0
Tout va bien|Orelsan|414838132|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a
Un homme debout|Claudio Capéo|3074159531|a5382f49a4b6c29498b349858c1de72c|cd9f80|955b49`,
'fr 2020': `Angela|Hatik|3713170282|6cb47f8b92550a9bd57d48df7bddcd25|171f2c|62646c
Anissa|Wejdene|926691372|0a89327926f848b2249c72b234567a87|d89069|906449
Bande organisée|13 Organisé|2191140397|e2663755a5d742cb9d3e3e6d0b29d368|33b7ea|94d8f0
Beau-papa|Vianney|1086722842|19dfeff26cdeb92e77f315912b42989a|eae341|698ea6
Biberon|Franglish|971398232|c6e88e23a2e6713a6731ff9f273b46ee|d22315|503d1d
Bolide allemand|SDM|2081099277|82e46172fe6ace4c287cde4a8f1c8392|06343c|625e57
Bruxelles je t’aime|Angèle|1573406502|489741df6a97079ffb929c7c7cb9279a|366c8d|d8a87f
Casanova|Soolking|2352206125|1e5e094f83b30af22336998863538268|eb8233|7b411a
Ceux qu’on était|Pierre Garnier|2642921822|baa90f22946e96de73fa5c493dce7b98|cbd6df|8f8884
Ciel|Gims|3045169941|44085ed4a534386f2baef3fac0c4333d|4d6c76|84a1a7
Coco|Wejdene|1050979852|ee514512a708fa0e6daf80b4a287d4dd|93432c|b2b338
Dégaine|Aya Nakamura et Damso|1674442347|03058788e9cde8c0cb1a12b5b4cedbb5|d61518|79211c
Dernier métro|Kendji Girac|1061321452|4f32f0d06cf8200476dd663479d3a926|7a9488|c1d3c2
Die|Gazo|1798370057|2bcbcb5b54085e978f3c7f7f34a80c1f|be9f86|552e1b
Djomb|Bosh|943928002|65668063a49b109fb2e015aab0ab77fd|473b30|928780
Donne-moi ton cœur|Louane|1006856112|f68d38832f70dbcd1aa165df946e14f9|ae806b|8f351c
Évidemment|La Zarra|2157829607|47d54c90cd6df02048c68c9587767f79|8f2d2e|c49a7d
Fever|Dua Lipa et Angèle|1120361182|d2b744e8064d058756d0d84ebdbe2025|b13737|e5ad8d
Filtré|Timal et Gazo|4305090982|e482af854f58f1fa38970fb457073333|2593bd|cc59d8
Imagine|Carbonne|2767945501|fc62d409f817e06e5b2ec4c7b7a4240a|c8b8af|603b23
Jefe|Ninho|1572268722|eb4290d46e35397743bb64d5a5efcfbd|5192a9|ae9786
Jolie nana|Aya Nakamura|1137703342|d3641092e29650cfa26cc53814823a70|d12d19|d09876
Jolie|Gaulois|2097303087|a9c2c1c474f4ab9ee67459f99f504e70|26221f|7b6a54
Jour meilleur|Orelsan|1544258382|974e863966461c44768f0732752695c9|287390|a1201b
L’enfer|Stromae|1674114577|07d285aac432f1d6452da1a7694f6bf3|cae0de|2c262c
L’odeur de l’essence|Orelsan|1544258372|974e863966461c44768f0732752695c9|287390|a1201b
La fièvre|Julien Doré|1533370572|fac448069e26f4b338ef13fc0dd6229c|f9c7d4|ee4e8e
La kiffance|Naps|1253711502|0846f00620ad172c934e89bcad774388|d5b383|7996a5
La quête|Orelsan|1544258312|974e863966461c44768f0732752695c9|287390|a1201b
Le temps|Tayc|1252158952|521f97b86d42229a55e890d2e81183ee|d02c43|22536e
Lettre à une femme|Ninho|898651802|b351f0e935c9c3901f8d893b92ab952a|2f2f2f|6f6f6f
Libre|Angèle|1573406512|489741df6a97079ffb929c7c7cb9279a|366c8d|d8a87f
Ma meilleure ennemie|Stromae et Pomme|3289333861|7848f386b4b919bed2ea4daf49af163c|b12212|420c07
Mauvais garçon|Helena|3098100311|1280be231e0df944158fda9f55de0696|515f8a|25283d
Meuda|Tiakola|1759430967|e760d4c6154c45759ebd2b8c0091c61d|b41523|aac6df
Mon amour|Slimane|2530801451|7260a959ce82f5babbca5061c487ff8c|5f554c|b68165
N’y pense plus|Tayc|986869352|db0890c4977cc7457070b34c12a5f5d0|67594c|a3bfc7
Ne reviens pas|Gradur et Heuss l’Enfoiré|811117432|cb796947a7677ddab4e190084b822653|775645|2e231f
Nous|Julien Doré|1533370612|fac448069e26f4b338ef13fc0dd6229c|f9c7d4|ee4e8e
Parapluie|Tiakola|1759430927|e760d4c6154c45759ebd2b8c0091c61d|b21322|abc6de
Petit génie|Jungeli|2527530731|e29532646a0283b143714e13c22686d2|3e92ea|d9d716
Petrouchka|Soso Maness|1374440512|7e57ff7f3a3a47d9942e675722ef5076|8caed3|998578
Popcorn salé|Santa|1682630947|adce6df9d2ec9c2af18ff613700c4f5e|e0e0e0|a1a1a1
Recommence-moi|Santa|2754899851|6ad5fd037aaa875cfa9d7fddfebc1a20|ce977f|9a5f49
Respire encore|Clara Luciani|1366461822|70bac812a0e9b7cf1d724d95d37ab490|0b4d74|6f8eaa
Saiyan|Heuss l’Enfoiré et Gazo|2298100035|81fbd24d93ea1b074963a7c460c1ae4d|eca741|f7dcab
Santé|Stromae|1522205252|ea32978a486c2716ac00d3473c072ce7|e9dfd7|28221a
Secret|Louane|1953253637|3544f4f79cf555b17afaed45e42d1e4e|a2809e|123012
Sois pas timide|Gims|2892756462|b8aef8cc26ace563628bf41bb7fdcb67|d29a76|855d3f
Spider|Gims et Dystinct|2781673612|846d8e6289dfa92953e7b5bcd22683b6|212121|980f10
Suavemente|Soolking|1662709912|cc8599644826ed15bb892f12bc88b418|e26516|efb959
TDB|OBOY|1400849492|8b29ca8918bd78fe2dc9986bd3d98b20|1395c0|0a385b
Tout va bien|Alonzo, Ninho et Naps|1738308487|444dfc082c5570458c36f0268b5a206e|0a1765|aaaaae
Tu t’en iras|La Zarra|1533431912|0b0569c968742b15b6cc8ebc4e71300f|382a14|324384
Voilà|Barbara Pravi|1125778602|cdf40cf53c8a0a8d9efbfdfe03bc693e|e7ed49|d6e3eb`,
'w 1970': `ABC|The Jackson 5|920082|441713fba5bca16b3731767218c27234|f0f06c|6af0f0
Angie|The Rolling Stones|2124880|8ec39c97a5fd77144962bc6a8c2451d3|c5392c|ead199
Another Brick in the Wall, Pt. 2|Pink Floyd|116914094|2bea643b92a8fc6b19a23756f718cbd4|ea8890|dce1e4
Because the Night|Patti Smith|13438425|4d492a7186984b81607c030df5d7d42a|bdb88d|706649
Black Betty|Ram Jam|550518|34049fbca4684b1e3c69cd2190237a42|70533c|291d20
Blame It on the Boogie|The Jacksons|72208034|214904421d220289b042486d9c5594bc|dfbd8b|a75654
Bohemian Rhapsody|Queen|4091937401|0b56f4eee05fa1ea753c5654b2cdb70c|cfa953|a25539
Boogie Wonderland|Earth, Wind & Fire|27533081|e192f4eaf270f9f36ccc59264fb05c7c|10a064|e1714d
Daddy Cool|Boney M.|364951|c2ecc5f062629f42115e28f9a2b6ccd0|c7a577|6e4d36
Dancing Queen|ABBA|884025|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42
Don’t Stop ’Til You Get Enough|Michael Jackson|15586296|9a1084ee1062fd9cd8dbeb1a8978351d|b2806c|70a9b0
Don’t Stop Me Now|Queen|4092329741|4b8ab9c1f112b63c07e3983b98e98006|766c71|343436
Dreams|Fleetwood Mac|63480987|9732751ce91d786dcf30069853697078|f9f3c7|24262a
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|884041|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42
Good Times|Chic|3616131|761711db45d319790241441e9a8b562d|b47f25|e2d4be
Heart of Glass|Blondie|418231512|040aa7c539264730521db562c24bf414|d18070|962c31
Heroes|David Bowie|461043312|5fb91018679f65199308256be3c584ab|35352b|bdbaa8
Highway to Hell|AC/DC|92719900|de48d988a82fc401f4b9bafc2639f7d0|ccb178|856748
Hold the Line|Toto|1078779|18a61113ea28b3261a97c6ca167f00ba|112737|cd9b5b
Hot Stuff|Donna Summer|1175278|7a12167b523c2e11a650b1582314af82|37262e|7c6a74
Hotel California|Eagles|68097787|ef02459f8e72f33acef71617a97d3999|b08346|4b54ab
How Deep Is Your Love|Bee Gees|350027751|ff58c365559fb6061db49dbdcfdf2287|3d4884|dac494
I Feel Love|Donna Summer|1560033|ea1606754d544698a6a711301e0c7082|cf8266|e9ceb8
I Will Survive|Gloria Gaynor|1421635422|7281e24f40a1323a6f9298d2a1a21143|d2154d|08553f
Imagine|John Lennon|7193834|2675a9277dfabb74c32b7a3b2c9b0170|56736b|a4baaf
In the Navy|Village People|1758527487|01e30328affbf3826a123e7265b438c1|15a5d5|1c6881
Is This Love|Bob Marley|2293791|6367879e2e914efb1a5e546c7492ca0f|c1a427|232421
Isn’t She Lovely|Stevie Wonder|508383742|6fc128ae0d282b1c485f1f12c8693c98|0a4462|109ca6
Jolene|Dolly Parton|114422238|d47fc7a27a0d40cc2a8c119ed2bc53b7|f6efa7|936443
Kung Fu Fighting|Carl Douglas|3803084342|fd43bb2fd8e6b6248bf426affc8b8dfd|a54419|4a1017
Lady Marmalade|Labelle|1080999|39efed0b51451ce214291c34122e5830|c9715e|eec58f
Le Freak|Chic|72060062|9c44d9af981048f20672aaccdc45d489|ead92c|a4883e
Let It Be|The Beatles|116348656|fcf05300b7c17ec77a6d01028a4bef61|db9978|b05041
Life on Mars?|David Bowie|107474522|d10ad234d6a298ef06cb0ed338700918|a49580|795e34
London Calling|The Clash|69924599|1dbb7d7bee08ed2b18deabffd675bd36|0d7b45|d97e85
Love Is in the Air|John Paul Young|3818296301|afcf215b9f9dd995b4b4d79ab514cb00|a62010|ee614f
Mamma Mia|ABBA|884030|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42
Message in a Bottle|The Police|2525861|316afdaed93c4a18cf730389648d03d6|344785|1a2824
Money, Money, Money|ABBA|884036|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42
Money|Pink Floyd|116914026|e635a8510c1a74bc089b3566ebbb9cb8|ec5a3e|d9c616
My Sharona|The Knack|3248376|14c4093d20e4147cb1b07d001239eba5|4d5055|dee3e1
Night Fever|Bee Gees|139138751|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3
No Woman, No Cry|Bob Marley|1583148|5db36bd3cc7b31adae35d856cd66f23e|e06341|edcb94
Porque te vas|Jeanette|10114381|1265eea6e3ffce493b164ede8600d10c|5b544b|aca399
Rasputin|Boney M.|364962|1c8adc5ca978db9e7a07e61de2becd3f|c38363|516679
Ring My Bell|Anita Ward|404691712|e5acb279e6ad3cd1957f8bf41ba948f3|d56f41|804025
Rivers of Babylon|Boney M.|968798|24290d29032e06a3669ab17c5e1b7a2a|165586|8bb6d7
Rocket Man|Elton John|1144863|56121010d25e75058e2cc817037ad19b|e4c994|293125
Roxanne|The Police|2525877|316afdaed93c4a18cf730389648d03d6|344785|1a2824
September|Earth, Wind & Fire|487484142|18f41ecd3781fb96bffa2b0b49955db5|eba938|301d16
Smoke on the Water|Deep Purple|14619515|d596a3cb82b9200b0781a02ba4f086bb|7f89aa|463c54
Somebody to Love|Queen|4091936611|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90
Stairway to Heaven|Led Zeppelin|111628786|2047754dc07232def42ec26a9a854544|b0a8a0|786b62
Stayin’ Alive|Bee Gees|139138743|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3
Sultans of Swing|Dire Straits|85047166|38b20806fe42f44253eccb0cdec2dbc3|e8c51c|131650
Superstition|Stevie Wonder|596034702|dc11aaf0240dbaf1548639e1c5df8db8|e8c51b|4e7194
Take Me Home, Country Roads|John Denver|769749602|6d9901f5f7527a21314513589cd6e569|dabe64|766f58
Video Killed the Radio Star|The Buggles|2449584|439a6dac5585b1d5adfa7af05ae5f205|edd14d|e95d74
Walk on the Wild Side|Lou Reed|97081744|4abefbc7702fcdd12d5312961c0df70b|d4b55e|eae5d7
Waterloo|ABBA|884046|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42
We Are the Champions|Queen|4092339021|3856be3ba91c7009c6e469d9e57c7ea9|6f2f29|a28370
We Will Rock You|Queen|4092312801|7a423dd31a478954f492c560ae90559d|627548|c8b6a3
Wish You Were Here|Pink Floyd|116914042|cb029c785b8d0cd624ddee9d4127ceff|a6bbda|576661
Y.M.C.A.|Village People|436646702|32808bf23ed95a777ed63c8368276214|b28240|698cb6
You’re the One That I Want|John Travolta et Olivia Newton-John|781563062|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20
Your Song|Elton John|880181|dba55570a13a8be5d20e457a75091dd5|c99f49|bbb7b3`,
'w 1980': `(I’ve Had) The Time of My Life|Bill Medley et Jennifer Warnes|93592720|79ea902acd3fe51180952ac897f22bd8|e45f58|ece3c3
99 Luftballons|Nena|3786206112|568fa4197d547efe4c6aec1c087ab57b|29b8e9|c53d50
Africa|Toto|1079668|153332e88a14255a8c3d5959a5a21882|c62a37|644437
Another One Bites the Dust|Queen|4092324041|156c197582a4d4b40e17d72b79d3df62|908e8f|272626
Back in Black|AC/DC|92720046|41041b14873956eff0459c8ea2c296a8|1d2623|464b4a
Beat It|Michael Jackson|4763165|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752
Big in Japan|Alphaville|698260|3cba7135b09c8e54f36a85ab857c5dff|b25123|dfc5a8
Billie Jean|Michael Jackson|4603408|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752
Blue Monday|New Order|131744046|197e425f52b7841c402437f34594a7bb|e0e0e0|f9c7f9
Boys Don’t Cry|The Cure|409670252|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d
Careless Whisper|George Michael|14525086|bb61a054494a99eba6467d8364e3380c|ddca28|aa3e3a
Celebration|Kool & The Gang|95873824|9953aecd3b6bad65f5b0acf711316fdd|e16257|536495
Cheri Cheri Lady|Modern Talking|74249000|e087110af2549642da54098a5c14b7ab|be7960|e4bcba
Danger Zone|Kenny Loggins|91018591|f5aa0ac48002e806cfe587b83bbfb3f1|a7941f|9fa1a0
Don’t Worry, Be Happy|Bobby McFerrin|3127387|121ed33882c127248831b9aacfe5220b|dc655d|222122
Don’t You (Forget About Me)|Simple Minds|5079647|bb130f715d3039274d0526424f00b693|d39981|eed5cc
Every Breath You Take|The Police|2525864|316afdaed93c4a18cf730389648d03d6|344785|1a2824
Eye of the Tiger|Survivor|576431|e66b5d3a40f69690c1633afb73cc590c|923235|d7c8b1
Faith|George Michael|8146779|f24a4351040ae09175cbd775607aafe6|966348|261f1c
Flashdance… What a Feeling|Irene Cara|3413905571|4f48976de8ccc51e2906ee4c6ac61b8d|8a445d|bf9ba6
Footloose|Kenny Loggins|134012978|fda8e610d5c116c28c0351355fc67208|3ea2bf|bc4650
Forever Young|Alphaville|698274|3cba7135b09c8e54f36a85ab857c5dff|b25123|dfc5a8
Ghostbusters|Ray Parker Jr.|969252|4201e26250029b62d4dfa76ad503a01b|e3c9c5|4a3a65
Girls Just Want to Have Fun|Cyndi Lauper|72194071|48bcf7415317ec8dc1181ee55b4b0aeb|33688b|ae544b
Gloria|Laura Branigan|675801|ef2c07f1af2953220cc53d03da9238a7|d4b49d|683e38
Heaven Is a Place on Earth|Belinda Carlisle|24968371|b9915150ff94468290db98896977bbf2|304c98|6c98cd
Hungry Eyes|Eric Carmen|13128242|f24ac40f8c7a0dbe438399788763a042|c99281|ebdad5
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|4945407|982ca08031f33ab45fb4208e422f7786|ebe04a|2d365e
I Want to Break Free|Queen|4092335521|e292eacc66bc3c9cd174a20db4c36531|615145|a38b83
Just Can’t Get Enough|Depeche Mode|68513610|55972109f7c4049deb78402a94ee3b7b|d1d1d0|4e4f65
Karma Chameleon|Culture Club|3152791|d81a729eef520198f77d3de7e0fb6458|ebab33|2694c8
Kiss|Prince|664178|6488e3e2ba3121f6e5c0b06a82c4effe|2b2c26|f1f9c7
La Isla Bonita|Madonna|678372|43a8e2b1b035391f58b0927cf1040bc4|3c3861|d7d3df
Lambada|Kaoma|309174|fd4d708dc127726804135ff1b80b7a73|d4cd15|ea5d2a
Last Christmas|Wham!|1036586|02a714c827c267c60b3d3d99ab4499a4|b01a25|68983d
Let’s Dance|David Bowie|565656032|52b8eed0b5526f871c384b6ff591813a|1d2325|575f5f
Like a Prayer|Madonna|664507|cb3560d83ededa230d78f7bf047c583a|cc977f|784c40
Like a Virgin|Madonna|678336|3836708e2d450cdaa61341112b972228|decfbb|7e6c5d
Livin’ on a Prayer|Bon Jovi|538660022|1f0365311a9d03c267f175e0ef79f40c|df8691|515558
Maniac|Michael Sembello|540168502|bfa5c96e4b7da2e78247ed2ee56d6d1a|a89878|27241b
Material Girl|Madonna|723861|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d
Money for Nothing|Dire Straits|84885581|158d2c0837812bc9c6c41b31b7565c5e|9fbfe6|553a3c
Never Gonna Give You Up|Rick Astley|3786363472|1fcfca61ca4e05027612a1af865b2e03|326583|edc59a
Personal Jesus|Depeche Mode|68513563|55972109f7c4049deb78402a94ee3b7b|d1d1d0|4e4f65
Pump Up the Jam|Technotronic|2961498|8ddb94a0ba17254188a54d18b6173f7f|b094a3|ebd6e7
Purple Rain|Prince|2806039702|526d2d27a16da94b6f46fa4e786a34c9|e7af60|723f2d
Radio Ga Ga|Queen|4092326601|9a3d400b9397879df564df1d0a66c69a|062e41|b39443
Relax|Frankie Goes to Hollywood|479307582|7db8029ac6dc501d020192940bd06832|c5c8d9|888ea1
Running Up That Hill (A Deal with God)|Kate Bush|2173954687|22fedaf5d2b0ac8977b93bc1db7a4a2a|a07eb3|5c354d
Sarà perché ti amo|Ricchi e Poveri|636405|9f173ad75f8deb47cc739208fac80e08|1a497e|b64d41
Self Control|Laura Branigan|4288159|e8d7d2bb9f156110a5be3734c246c99a|ae7f65|d3cac3
Should I Stay or Should I Go|The Clash|69962764|dcb57e195538467662fbce4492f89c20|eaead1|8d8d51
Smooth Criminal|Michael Jackson|59509511|cad261eafd0c6c15811200d5039b5b50|c2353f|c98674
Sunday Bloody Sunday|U2|1579265|c66b126bb3afe75c7fedd62f9df4956b|d22b1b|d77870
Sweet Child O’ Mine|Guns N’ Roses|518457332|75c0f08e23dca1c8e25b298ee67a41d1|a81935|212121
Sweet Dreams (Are Made of This)|Eurythmics|561836|364f0d4ea4b5452b59e6664b9e5480f0|a7a7a7|e7e1cc
Tainted Love|Soft Cell|4255662|660486f6e1608ec943634fdfece3cd9e|efdb61|9f9378
Take On Me|a-ha|664107|e0ce8977ab98d73bcea00fc838ece034|988d8f|cfc6c3
Tarzan Boy|Baltimora|3389903|ee8a88e9c4d227a32819f3b1a4fa6100|be2739|5b0e13
The Best|Tina Turner|3142379|837d79a1e17f7bc27f3884b7d7e3f4fa|dab896|a48362
The Final Countdown|Europe|5404529|65689ec5162126a39cf7bff42a28ba50|5ea744|a0cd86
Thriller|Michael Jackson|831319|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1
Time After Time|Cyndi Lauper|72194073|48bcf7415317ec8dc1181ee55b4b0aeb|33688b|ae544b
Under Pressure|Queen et David Bowie|4091936751|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90
Vamos a la playa|Righeira|383445301|852ec740a8e97c2386da53c6c21c7ee6|e2ec50|e35fa8
Wake Me Up Before You Go-Go|Wham!|15194531|3c1858a4aa5d732a60c8cfcf424f24ef|cc9d7f|202c2f
Walk Like an Egyptian|The Bangles|610231|938d17e5a07d6178bcabbe2349a79ba0|9d9d9d|686969
Welcome to the Jungle|Guns N’ Roses|518457252|75c0f08e23dca1c8e25b298ee67a41d1|a81935|212121
What’s Love Got to Do with It|Tina Turner|3120266|7b5022390f35e035d14edd5e0d6cfb92|9d876a|ccc1af
With or Without You|U2|347363311|76c4322b0ea4ab5ed1e3a9f7d3208e28|b1ab7f|7c6d53
You Spin Me Round (Like a Record)|Dead or Alive|1270621792|2f9a0f7acbb8726a784a0b14d8ad7c49|422c38|c58f92
You’re My Heart, You’re My Soul|Modern Talking|548507|f5ab7814eda8bdbab33e9bb6941655f3|b19468|162c2c`,
'w 1990': `…Baby One More Time|Britney Spears|1282290462|2d521eaa47dbea4d29ba2d5e8a5d7e59|eec954|3d438c
All I Want for Christmas Is You|Mariah Carey|62710442|60d8f7635ead9b3c5e571aec47a8c73e|a61e2c|b57c77
All That She Wants|Ace of Base|93851020|cbd01c1f0b97725e2e069f579a0020f8|73c623|f2e5ad
All the Small Things|blink-182|127354207|50627ad1a5ce0215359f0e8b2e37a01f|1f2321|b0b2b0
Bailamos|Enrique Iglesias|2279352|283dbe1ebd46cc2892f75238aac2db71|d48f67|804e39
Bailando|Paradisio|6737110|3d336bb0861a41d6260eae8dcbb484cb|ce236e|9acaec
Barbie Girl|Aqua|1115044|89c2dae2b498dc9ca9151324d02eca2d|43bbec|db1c16
Basket Case|Green Day|678044|1e17054b7bfa6576f64ea867b71ef479|ac824c|5e312a
Be My Lover|La Bouche|4096754|02f880e927fe2d0ea5c5c234ef0bd050|be7d51|5f2b1c
Believe|Cher|786717|af263778ad6ef2f3f5be381292ed02a8|c0ccd0|859d9a
Bitter Sweet Symphony|The Verve|398570642|ecc7727e897198892b98e7c019fba45f|5d6038|bcb286
Black or White|Michael Jackson|15593566|d61de6d2173124f6cc53328a4668a3de|936243|3c312c
Blue (Da Ba Dee)|Eiffel 65|89629717|4413792d4e41060db54f7570dba9b8b8|251d26|d0d0ef
California Love|2Pac|87960517|924830874f01bb19bfa6153f0e428e15|f1b96d|875343
Californication|Red Hot Chili Peppers|774278|5e61e8290a4d1d64ca58920656c9602d|1594d0|c83f22
Children|Robert Miles|13190016|cd3eb7eb28a5750faf5f32ffa5888d04|2f2a53|6a6583
Come as You Are|Nirvana|1543592132|10e6b28ed3ec7c157844b3187d0ac2f4|1460a7|6db1ca
Creep|Radiohead|138547415|1dd56fd8824492e1a5106c99a00a85ec|e6a917|9b621e
Don’t Look Back in Anger|Oasis|985722002|c4368c79bbe5c88b38b5c2a2527c51e5|894b2c|e2b554
Don’t Speak|No Doubt|24246391|97b81fddd1fa280adb7ebc41c5a255e6|b0b3b4|252726
Enjoy the Silence|Depeche Mode|68515055|e73716d037ee24f1331a8c0332526590|2b9ed0|17627c
Enter Sandman|Metallica|136408134|c67cda92f863a089d7dfeedf48be191e|212121|063c3c
Everybody (Backstreet’s Back)|Backstreet Boys|15608663|4f5bf0b5232ddc0f8453c3014c83a592|885845|e0dfe2
Everybody Hurts|R.E.M.|121921372|8f9e1252bb3ee900f342a2c83a378922|716c6c|202824
Freed from Desire|Gala|6907156|479a6495cefe8a34acc064788f715337|bd7c45|6d350c
Friday I’m in Love|The Cure|409670382|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d
Frozen|Madonna|778758|b75d884b15db9c2b3376f93caa059a93|4994a0|8f642d
Gangsta’s Paradise|Coolio|1584416372|a123b2c32996a8c8664a82cb4219ce0c|968a3c|412a49
Genie in a Bottle|Christina Aguilera|13131681|92905e4be8c6f1c49a4796c96f3b1c26|c52a2c|e5bfad
I Want It That Way|Backstreet Boys|13141170|d61eaad8f321ea876a5f5c7219aae892|b2d1dc|6a90a0
I Will Always Love You|Whitney Houston|7675403|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d
Ice Ice Baby|Vanilla Ice|2397026|177bec5553a37b3ecf7d548ca8f6d370|d26f37|683013
Insomnia|Faithless|15641322|05aa765b9affd7331529d5e7e4824c62|b79540|646263
Iris|Goo Goo Dolls|4290138|fb8ad0c24c1a3fef50c7ec20f157923b|a8ced6|788c9e
Ironic|Alanis Morissette|109843304|ced5038290198230816f80f576819e2f|ad553b|e6e6db
Jump Around|House of Pain|1584589772|1ce36b34e34715e1b513f89651b868a5|38a33e|664b44
Killing Me Softly with His Song|Fugees|7634934|656b0151591571e7cf97859250181d30|0c7954|986246
Livin’ la Vida Loca|Ricky Martin|13704591|f8e6944a9665236019347784149ce7c9|cc8c64|302623
Losing My Religion|R.E.M.|136334560|a968ed3814acb2ef8f3929b1bebcb42d|e9dc25|9b5f34
Macarena|Los del Río|990761|472a63e73ad7e23165f6945be2b0eee2|eee458|de6351
Mambo No. 5 (A Little Bit of…)|Lou Bega|434625962|83254823ee7c07af437ab0db991c798a|bd7e35|dab47f
Men in Black|Will Smith|626417|e06e37cd6c0b10dde07ff71b4a95fc2a|db663b|0f6a9b
Mr. Vain|Culture Beat|29794781|a652433c79217dc6e885cfa28428f174|c97b2b|332d4d
My Heart Will Go On|Céline Dion|14552280|177346106112348e15ec4f9add0c1ef4|865735|d4a770
My Name Is|Eminem|1109729|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d
No Limit|2 Unlimited|134706074|37e6834a65f160a58c3b58dc8a76d240|dc6816|8d3c1f
No Scrubs|TLC|1075781|6dd5f40e7688ba155a5ef557977e95d3|2b312d|bfcacf
Nothing Compares 2 U|Sinéad O’Connor|1787569267|a68ab9a9117ac3cdb5fa7bff758f935f|b98971|eeddd3
Nothing Else Matters|Metallica|136408148|c67cda92f863a089d7dfeedf48be191e|212121|063c3c
November Rain|Guns N’ Roses|1169683|546fe1eca5d3bf48c6a48fb3c0ddac63|dabd16|c1132a
Pretty Fly (for a White Guy)|The Offspring|137233982|f7d8a61b8c4b118e642acfb3db0a45a1|0d4880|c3c639
Rhythm Is a Dancer|Snap!|3785942552|cd6f76ab5186a962a3c6e16980a8db3b|eae230|ac231a
Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John|99360002|0fc1a267e695932c7d85b9223e6cc1d0|567477|2b2f34
Smells Like Teen Spirit|Nirvana|529900471|753428fbca4850a4a63ce9e59a73a21c|212121|9a9b9e
Smooth|Santana et Rob Thomas|71650135|cbd297fb36f3d4dfc5acfa33594973ef|a33331|33417a
Song 2|Blur|3102130|1e6f6130ca0ccbdd0cde4dc2b05e6df9|e9ba1e|1173ad
The Cup of Life|Ricky Martin|80627608|c275ea6d610b1ff689dbc109408c260e|23211f|b6b5b8
The Rhythm of the Night|Corona|3685508042|6b5cf267b24b6bceed2179226cef1d0d|18e847|d42b1a
The Sign|Ace of Base|93851026|cbd01c1f0b97725e2e069f579a0020f8|73c623|f2e5ad
They Don’t Care About Us|Michael Jackson|8164642|fbed9a8cfcdd8a5e48cebbea8d8078ea|4f141c|9e5d51
Thunderstruck|AC/DC|92720102|e715766b21a8db6076f6a9a89e25cf82|d13036|9ba9c3
Torn|Natalie Imbruglia|992131|62f49979daf12319e406af9389e9c487|da8a6a|6b9390
U Can’t Touch This|MC Hammer|3136389|18bc1a407224067b1a400be8e86aec89|ce6d62|23201f
Under the Bridge|Red Hot Chili Peppers|785176|e3f1bee87b1d5d1313641762f375a3fb|493e23|a22e31
Vogue|Madonna|723903|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d
Wannabe|Spice Girls|3133738|18c4f2d9608910a2b8eb1835052e895b|c3352b|e0e0e0
What Is Love|Haddaway|3786149242|3fb1136475de9b9159ab8ab9a3773ed4|8c0e12|172b22
What’s Up?|4 Non Blondes|2184743|22ab04ebf46e75a8c2c83a774c8831a8|90532f|f1eed0
Wind of Change|Scorpions|927900|98b6e4c7ed01378305cc9b1946705c1f|b1b6bc|697072
Wonderwall|Oasis|985745702|ddb062c517401ee74d8a4df6f895d75e|585049|d8e7e8
You Get What You Give|New Radicals|2441438|57293301a3a7573a3b7dab693fcb51d9|e6b517|f2da7b
Zombie|The Cranberries|980117|4435d836a439cada70b6e968ca498320|a8886c|1a2821`,
'w 2000': `4 Minutes|Madonna et Justin Timberlake|794020|e6f20f5a022403e93a94e5b9e7c1b81d|c13b78|cb95a7
All the Things She Said|t.A.T.u.|884756|8841b5913fc52e3868f0ca4a7cb4342b|bf8559|e0c4ae
American Idiot|Green Day|773367|9e17c202b5ab081171f31c81eb32dc5d|be3033|56161b
Apologize|Timbaland et OneRepublic|646330622|9a7a05d1be89befc56f81d0c6401bd4f|ab9575|645040
Axel F|Crazy Frog|484231112|cdbd8be9ac3821d99acb4b160b9c254c|e9811e|5f8dba
Back to Black|Amy Winehouse|2176856|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d
Bad Day|Daniel Powter|6685848|90db17ba5563a51136265536d1d70e43|bba022|725a1b
Bad Romance|Lady Gaga|4601933|113b8636fb6571bd9d6a50a5fe9b37ff|932a29|c27b76
Beautiful|Christina Aguilera|967334|ddfba44fe751639d7d8606cbdbec47dc|e0e0e0|aba8a5
Beggin’|Madcon|1051903762|fbec3674fd7e29f1bc11994bb89d922a|4855a2|e95d24
Big Girls Don’t Cry|Fergie|882296|0285dad64dcaaf6ff3652fbc8e3f58d6|c5222e|e3a892
Bleeding Love|Leona Lewis|365067|884deb9902213e00195d3d696965b080|825c43|382822
Boom Boom Pow|Black Eyed Peas|7706034|98dea136cba839ae2591094eafb92778|eaab26|1569a6
Boulevard of Broken Dreams|Green Day|427638182|82473dde6be27d6b576d5a4a8dfb5c83|ab4136|3ebcd2
Bring Me to Life|Evanescence|80274512|56c02d3764f5a078ceecd27b64b7d789|0c4879|5691b7
Bubbly|Colbie Caillat|924937|165bd79e0ba4acc2f06ed33949063ca7|794a2c|c48d71
Bye Bye Bye|*NSYNC|71183268|837cf68ff30caee15c9f2b9083229588|cf7a43|77402a
Call on Me|Eric Prydz|144203048|ce80c534bdbeee331434c60ad6c5cad3|ebe335|b58041
Can’t Get You Out of My Head|Kylie Minogue|3138703|b9c59c53c8b8a65c7bb5f44ba1e52e93|deb29b|796769
Can’t Stop|Red Hot Chili Peppers|782060|49b073f55550d41055e02c493f9a7d39|4d5f94|92b3d2
Candy Shop|50 Cent|145429544|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76
Chihuahua|DJ BoBo|918084902|bc4f2f755b476d4f60f938d67fb48924|f1d1b5|a8826e
Clint Eastwood|Gorillaz|77528562|16ce0c2cbbcd939bdba26484e72f654f|731f2d|ce8d77
Clocks|Coldplay|3098841|5ba1787e1ec36dbbca38ff01fea8fb21|e0e0e0|a7a6a2
Complicated|Avril Lavigne|15587465|1130d6301d5e87976279ea2f706fcc26|2f2228|8a6556
Crazy in Love|Beyoncé et Jay-Z|609244|1ea1a631aa5235bbd0063643beb96fa8|8b644f|92a1b0
Crazy|Gnarls Barkley|2752209141|c01d623e7189b170cf5d7af2643105cb|daccb0|c6a549
Die Another Day|Madonna|783963|af94cdc12a0efb407953badd264ef5a8|981516|2f2627
Dilemma|Nelly et Kelly Rowland|2447443|632fa55096ecab62a0c2556fa9e958c1|ddcb97|978774
Disturbia|Rihanna|925118|91276466fbc876d96be9e6926060af60|309a9d|b3292e
Don’t Phunk with My Heart|Black Eyed Peas|7375557|595ae492a34647054ea30d805096d5b5|700b0b|b5873e
Don’t Stop the Music|Rihanna|925108|91276466fbc876d96be9e6926060af60|309a9d|b3292e
Dragostea din tei|O-Zone|1411240392|75a7a0c9d2afaad5aaa4d67249eaea29|56a5e3|4d3d7e
Drop It Like It’s Hot|Snoop Dogg|1761305797|a0017427fdd2991b01fbfa92d101caa1|4b6061|939ba1
Empire State of Mind|Jay-Z et Alicia Keys|90533119|e0edb930ad843bb002c04956a81ce7de|7d1e21|d2d1d5
Everytime We Touch|Cascada|79976878|51515b40c93a2ac8b4aebb2505684802|dbd260|876742
Family Affair|Mary J. Blige|1161679|a3939a5b62df412e83d898dfd85035c9|7d5534|d5eed2
Feel Good Inc.|Gorillaz|77528566|16ce0c2cbbcd939bdba26484e72f654f|731f2d|ce8d77
Gasolina|Daddy Yankee|3165861391|ba319a245e70f9cbeba4aadf04142e68|ed5748|812e15
Girlfriend|Avril Lavigne|5495885|00a46b9642435935f18df29c937eb0e2|3f6280|aaa19e
Grace Kelly|MIKA|646870592|59267b908a7882fcd3cca3601536c316|638fb9|295184
Halo|Beyoncé|2485108|1f0450a010b5a825194d7ca00b3067ab|e3dfde|adaaa8
Hero|Enrique Iglesias|2279378|963423c32ff4a0f83e2bca01365d9080|be844d|eaca96
Hey There Delilah|Plain White T’s|4173643822|7a83573cb86eb70c8903db13b5fdd2c3|182239|6f8ab7
Hey Ya!|OutKast|628266|f81783b6cc6030733cd475f820855562|d71f25|734335
Hips Don’t Lie|Shakira et Wyclef Jean|3389132901|a7595d632688b0441f35a84e78eb039f|c09682|ece6be
Hot n Cold|Katy Perry|3160142|3f11940dbfa3d4c9a93f12e6e2171422|e9baa8|ac3731
Hot Summer Night|David Tavaré|1389304272|45710cde95ce5bd4cdbc072e1507136e|b3def4|84899e
How You Remind Me|Nickelback|71828723|bc844f574c47ba2f0db583115916472f|4d4b4c|93908a
Hung Up|Madonna|679217|8e499d7b0e9be5b77eb6c2697e179fe3|b34a28|af4b85
I Gotta Feeling|Black Eyed Peas|7706035|98dea136cba839ae2591094eafb92778|eaab26|1569a6
I Kissed a Girl|Katy Perry|3169173|db87ff70ee9b6a04b2623ff660dfcd60|f5cab5|24aac9
I’m Outta Love|Anastacia|574984|adcc3162f6abf31d2ddcffe5f0887694|e2c8a7|a6825f
I’m Real|Jennifer Lopez|42187681|7c8715d003f293bbf8937fda0ef35b16|d49b54|96582c
I’m Yours|Jason Mraz|2686140|14afa8e767482283a4bd57ceae31eb80|e0e0e0|8a8a8a
In da Club|50 Cent|145429536|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76
In the End|Linkin Park|5896849|033a271b5ec10842c287827c39244fb5|a09b94|541818
It Wasn’t Me|Shaggy|620264642|2b15725d7e8a0afa0ac641b676962eae|cf6f51|f2e6cf
It’s My Life|Bon Jovi|577487252|58ca1d20e8d19c1e5f8e821d07412c74|dcb34d|8a672f
It’s Raining Men|Geri Halliwell|3472539|bce39735e49fc51c31627537284ca2e1|be8a65|294250
Just Dance|Lady Gaga|734508732|fad7de079aa103d60ec1e2d1582c2281|30302e|d0d1d0
Kids|MGMT|536485|751372bcbd63a38e6ec6ef8bd448d687|b61d32|a293b2
Lady Marmalade|Christina Aguilera, Lil’ Kim, Mýa et Pink|885588282|2f0cf5fd3c27669300a3227721aad4b7|611f31|ba4826
Last Resort|Papa Roach|549313992|0048e9f3296c9249bd6247e9fd92e107|6e6e56|e0e0e0
Lose Yourself|Eminem|1109731|e2b36a9fda865cb2e9ed1476b6291a7d|102741|90a17d
Low|Flo Rida et T-Pain|786826|ee8a5b0e6d8429ee34627ef9ba35678c|91897f|423b34
Makes Me Wonder|Maroon 5|130688208|87777ae63f52cc19713e7b22c1169a79|e0e0e0|a8a8aa
Maria Maria|Santana|82241406|929132f50492c7acfab23b32722f4537|b23736|31417e
Me Against the Music|Britney Spears et Madonna|15392959|8a2b95cda407d004d829831d20e2e20b|0f7698|68a4c1
Mercy|Duffy|2606173|e5e9ef4482d4615992f2972ccd9f6e96|21272b|9baeb1
Mr. Brightside|The Killers|71955234|727528cdf2e2a99d397e872fe2bd856e|2e2e2e|595959
Murder on the Dancefloor|Sophie Ellis-Bextor|2565732242|85cf9a07699998c3fe7e231016c2cfb7|e1d2bb|af7f70
Music|Madonna|3824997311|4d2889b2f34142eef8fc1056dfda8ce9|d7b476|856c25
New Soul|Yael Naim|67626827|2bf84612b70c1ee31887ab398a6da925|958772|4e4a3d
No One|Alicia Keys|2466262|b9f3ff7c0514902ec94751360154f25b|af4a52|bdc2c0
Numb|Linkin Park|14629005|882448ab63952aa16e502c82db2df160|a59374|5a5342
Obsesión|Aventura|64848628|84f4f4e7477c433f449107b671ffab5f|aa8263|d03325
Oops!… I Did It Again|Britney Spears|13142617|2ee378abaa92e28306850b4b0efe2f03|91672c|caa477
Paparazzi|Lady Gaga|1123758752|1e4ca5ac591983099d2c00d7167dd442|ceccd7|8a898e
Poker Face|Lady Gaga|734508762|fad7de079aa103d60ec1e2d1582c2281|30302e|d0d1d0
Popcorn|Crazy Frog|130042774|f17ff60c8d136590f4080c4545c4ff00|386dbd|9ac0e9
Pump It|Black Eyed Peas|7375556|595ae492a34647054ea30d805096d5b5|6e0d0b|de833f
Rehab|Amy Winehouse|2176852|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d
Relax, Take It Easy|MIKA|2333803305|7cf3e707512783482e1303662e2da9ea|eb593a|edc149
Right Round|Flo Rida et Kesha|4162078|5b3f74432c67d166d5d69139a651c97f|a78553|5f4737
Sandstorm|Darude|11390027|4813de733c6fb05c90187ab5cf3e13c7|0c6647|5ccc83
Say It Right|Nelly Furtado|2430344|55a124e01e46d0aa494fc59afe53c639|c71424|cc853a
Seven Nation Army|The White Stripes|1153182282|ed0929a4c44d77c4dc524a10748fc2f6|862227|e0e0e0
Sex on Fire|Kings of Leon|15531170|a4d41f829fac22196b44e97824ee9180|a82929|462526
SexyBack|Justin Timberlake|565127|9d629455f0bfad0de744182df2549b5b|e4e1da|2a2522
Shape of My Heart|Backstreet Boys|71179778|63a5523dbf5e1cdc67ad13cab3744f87|3c518a|0d1b35
Shut Up|Black Eyed Peas|1697351887|0e4b70f9985801a0acbcef1782bd18eb|5693a1|1d4d5b
Single Ladies (Put a Ring on It)|Beyoncé|2485118|1f0450a010b5a825194d7ca00b3067ab|e3dfde|adaaa8
Sk8er Boi|Avril Lavigne|15587466|1130d6301d5e87976279ea2f706fcc26|302329|9194a0
So What|Pink|15597825|822dd8968617b2da70dcaa5804556512|d31869|c86d96
SOS|Rihanna|1574802|bb37c39961b77543b0bbc96770f8e444|8e6049|3c2d2c
Stan|Eminem|1109730|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d
Supermassive Black Hole|Muse|3590186|fc457d27a8c0b7fc6f9b56fb94e22a0d|b14b26|2d4582
Sweet About Me|Gabriella Cilmi|2574588|3524dd49c19d1f8b64007e1c78187e8e|e6e0aa|bcae6c
Take Me Out|Franz Ferdinand|4315684|f274cdbda80d97a785e001848378dd29|d89215|f9f1c7
Takin’ Back My Love|Enrique Iglesias|2604911|d5909ac32e17d6f7c12cc1443aa88428|505a6d|8e93a3
The Game of Love|Santana et Michelle Branch|13174252|62c72e82c6a37ab7f620537d3c41bdd9|c4784a|44416a
The Ketchup Song|Las Ketchup|476739472|be45674dc35c8f974a934dc3779c7b59|c73a32|2f9e53
The Reason|Hoobastank|634445372|95919aacfffbd4727a2d468f46cff72d|e4e0dd|736e63
The Sweet Escape|Gwen Stefani et Akon|7553575|4c017b094ca59f87b0215fdc3dd706b9|bc9b76|3e5765
The Way I Are|Timbaland et Keri Hilson|4685514|016ad07cfa4af4432d766abc25c9ee8c|bf2e1d|cce1d5
This Love|Maroon 5|1165301|39fe38574c7af3181d1e56ad7c03fce3|9b141c|e88c72
Toxic|Britney Spears|15391618|8a2b95cda407d004d829831d20e2e20b|0f7698|68a4c1
Umbrella|Rihanna et Jay-Z|925106|91276466fbc876d96be9e6926060af60|309a9d|b3292e
Underneath Your Clothes|Shakira|15210161|3c50690401eed099df05e72f5080af1b|e0ae73|8c653e
Use Somebody|Kings of Leon|2924841|34c0ff08b56fbc210b81f4163173ab51|8c8a8b|3c3c3d
Viva la Vida|Coldplay|3157972|eede3cd0dc3a5a87c7a5b1085b022e2d|736556|bab0a2
Whenever, Wherever|Shakira|15211178|3c50690401eed099df05e72f5080af1b|e0ae73|8c653e
Where Is the Love?|Black Eyed Peas|1697351967|0e4b70f9985801a0acbcef1782bd18eb|5693a1|1d4d5b
White Flag|Dido|10307838|06811e80e48fdeacee5ffa4621e12488|d81c2f|838b80
Without Me|Eminem|916424|ec3c8ed67427064c70f67e5815b74cef|6c0d10|a85021
Yeah!|Usher|13783449|b89c20012cccb051c8a4e04d98386f95|765340|c6a587
Yellow|Coldplay|3128096|970dce98eeea6729244c0ae71707a83d|cc7c14|212121
You’re Beautiful|James Blunt|2659940|46785350b6f2a9daafacff35af8e055c|1494ca|63b8e4`,
'w 2010': `7 Rings|Ariana Grande|629899842|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26
7 Years|Lukas Graham|121239412|f6cd3eb9df8634eb5cd2ca4ff0458a65|6c89c1|b57e4d
Ai Se Eu Te Pego|Michel Teló|2266742737|e3c19cb3334ee3ecf382a524de21b8d1|da161b|1298b5
All of Me|John Legend|70079770|e9a170ca0ae06918f9baa6cb109fb321|932324|c3b2b2
Animals|Martin Garrix|2102633427|97c1918368d8ed3b0bea34d0785d4db0|939594|292b2a
Attention|Charlie Puth|349385251|da7eb4c99604b2fda5f123aba3897850|ed5646|96241b
Baby|Justin Bieber|5606967|39aa26b45fa69cd89b8ef1a46f106c43|959495|514857
Bad Guy|Billie Eilish|655095912|6630083f454d48eadb6a9b53f035d734|c1b7aa|212121
Bailando|Enrique Iglesias|765849012|0d279a6951118f211a9248ce49b95751|9f9883|675f49
Bang Bang|Jessie J, Ariana Grande et Nicki Minaj|81609384|e436fcd3350dc5fe2adbf59516f6cbe7|b38e77|eadfd2
Believer|Imagine Dragons|528330441|247b228179aea3b083eef43522b78b45|dbbb32|1b3743
Blank Space|Taylor Swift|602092412|6fe02cbee254ce7e9f06ae864c09cdba|cdbfa4|373737
Blurred Lines|Robin Thicke|70335406|3479d5d0a070eae22f7b67ddb715f49e|0c767d|182640
Budapest|George Ezra|71220746|8cb7398a61585a1b3ded2557b029e8a6|187341|5f9778
California Gurls|Katy Perry et Snoop Dogg|17135110|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e
Call Me Maybe|Carly Rae Jepsen|16670786|386093ede89915e89ef3f836440d5fe6|ded8d5|c69d8c
Can’t Feel My Face|The Weeknd|106506516|eea9f7fc913300e40307a0ff70dc73cf|202321|c9c6c2
Can’t Stop the Feeling!|Justin Timberlake|132635814|7c1ef971128c0e68a4922dae481ac0e4|cc332e|d3c335
Chandelier|Sia|99625792|8dd70cbed260cb5a4feabdcd6726756d|1c1f2e|e0ddbd
Cheap Thrills|Sia et Sean Paul|115671688|6f3185ebe59880b4b84ce4701913e462|928888|5c5454
Cheerleader|OMI|96529792|19465692d9cc6800f92b6552e4b349dc|d26c45|e0e0e0
Closer|The Chainsmokers et Halsey|129310248|0a7b86a0e2f2bd3e41515adb83e3322b|d6d6ca|7f685e
Counting Stars|OneRepublic|65759979|75cbabada297707bac115ea3a1d50bb5|aa5241|5393b1
Danza Kuduro|Don Omar et Lucenzo|7600267|f3471043a09592cd5ce090a4fd68f282|a2876c|564234
Dark Horse|Katy Perry|71645436|fe781ecd9879a82beed80f6d3e80745b|dfb68a|985f4a
Demons|Imagine Dragons|58071451|7e8314f4280cffde363547a495a260bc|181c2a|ae8a86
Despacito|Luis Fonsi et Daddy Yankee|623698142|7985ef4ccd9e66af2fc3c18d629689aa|dddfda|cfa17d
Diamonds|Rihanna|60978718|a1b2457fcd12bb9ed5488e4bbd01ec25|6d6d6d|2b2b2b
Do I Wanna Know?|Arctic Monkeys|70322130|64e54e307bd5e2bdb27ffeb662fd910d|16282c|a1a5a6
Don’t You Worry Child|Swedish House Mafia|60842360|a6e59fada64940a751de6eaa01229e8b|e0e0e0|404040
Faded|Alan Walker|140295501|e50540d7f752c93e0695ebae272be0c3|cbdfe0|8a9e8d
Firework|Katy Perry|17135111|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e
Gangnam Style|PSY|60726278|45e4493fcc15997085491debddcf049e|dccd16|baaf91
Get Lucky|Daft Punk et Pharrell Williams|67238735|311bba0fc112d15f72c8b5a65f0456c1|e6c86f|192629
Girls Like You|Maroon 5 et Cardi B|511045842|32e94f2fc473eeaeaad88149074c534d|56e3ee|b6b9ba
Give Me Everything|Pitbull et Ne-Yo|12270340|507351fd7b00a3bafb8b1a9d64793b4c|2a4a7a|6b9dc5
God’s Plan|Drake|533609232|b69d3bcbd130ad4cc9259de543889e30|333333|6e6e6e
Happier|Marshmello et Bastille|2441318935|28d79ed4bdb8a267f6eb83b18414043a|c79614|e3cd76
Happy|Pharrell Williams|701326562|a1939a9a40dc97ed404cc4597c6a32bc|e2b436|572f27
Havana|Camila Cabello et Young Thug|447098092|824145a71e397185d8a1abe57842430c|a25a39|e0ad7b
Hello|Adele|1174604652|55a45989edf6f4ed46793986d5a0b190|2b2a28|716f6a
Hey, Soul Sister|Train|563683852|90989ab8998af9d5957b43bae748788d|c3d6db|76917d
Ho Hey|The Lumineers|2864019852|2632099766207a691c593b8adf7ba7b4|e7ddda|402d34
Hotline Bling|Drake|124603286|56bdb7a86a27fadb96332c0c8f1b8e81|414d54|8f989d
Humble|Kendrick Lamar|350171311|7ce6b8452fae425557067db6e6a1cad5|dc1618|6e3b48
Hymn for the Weekend|Coldplay|114811546|5df065fdcbaffd0f83d09789bad9d2db|2664ca|d6667f
I Don’t Care|Ed Sheeran et Justin Bieber|678017492|45a1c033dabe1e25689db3f8c9624042|e0e0e0|6d6d6d
I Follow Rivers|Lykke Li|9909711|28edc0ffea09cace9b2ee91aa7fddce8|8a8a8a|2a2a2a
Jealous|Labrinth|1130640722|0c6b3af7f03fea43549c39ac0e957b5e|90602e|c5c09c
Just Give Me a Reason|Pink et Nate Ruess|60200391|a43e104f2ff2872df2e1bf4207b6b5e6|7ab185|eed2a5
Just the Way You Are|Bruno Mars|7216935|5b59dc18e109515420f8237719bd2186|eab72f|f9f1c3
Lean On|Major Lazer, DJ Snake et MØ|657813082|ea67c81a9d8dfe544c9ec050a4c899e0|e92eea|820d44
Let Her Go|Passenger|1744567567|7c7736144d7e741d16c9a7f21c285cc6|d8bd15|121ab7
Let It Go|Idina Menzel|72371930|f669aa7623ad8af5fbeb5a196346013a|1493cf|0d4d7e
Levels|Avicii|26614701|923abcb155f364027c96b7ae9ad201a2|d9151e|e0e0e0
Little Talks|Of Monsters and Men|17615568|fd269461cb1125e4d74abfc21ba39e6e|6c6f59|bbc0c4
Locked Out of Heaven|Bruno Mars|62724015|2ae8e9f1714cc6cc9393f7873008f45c|dad0bd|403326
Lost on You|LP|3785938712|1820858941ca95542f36c3dac0f134f9|edead3|8d897b
Love Me Like You Do|Ellie Goulding|111780476|a4f27af1979fea932093403aa14e549c|c1d9dd|7a644d
Love the Way You Lie|Eminem et Rihanna|6461440|be682506145061814eddee648edb7c59|a8b9c9|4f4f53
Love Yourself|Justin Bieber|112662368|340283aafac320864b207c420124ee46|706e6c|222120
Mi Gente|J Balvin et Willy William|376989861|aad5dfbfd03587d830cb7dec810d92e0|762f75|b32f2f
Moves Like Jagger|Maroon 5 et Christina Aguilera|83389202|86fb42ca017f0266d0885c1bede988bf|c29f8a|73463a
New Rules|Dua Lipa|366297921|0ce25be244d0f09009da83b66b080bc4|a98d9d|f7d0ca
Old Town Road|Lil Nas X|699056262|3cfd6900fd2b342ec0e478faf300f6a2|112632|2694b6
On the Floor|Jennifer Lopez et Pitbull|10496671|91a0ad607c0ed67831326f055f66afdf|0e3c5e|80a7bd
One Dance|Drake|124603270|56bdb7a86a27fadb96332c0c8f1b8e81|3e4a51|909a9e
One Day / Reckoning Song|Asaf Avidan|705022722|758c53b7f72dbfbed8c5ffc882bf6a7c|a18753|e4d93f
Only Girl (In the World)|Rihanna|13529563|3a12c64bb52a167944783878ffe41f02|b42271|e37a83
Party Rock Anthem|LMFAO|12660659|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f
Payphone|Maroon 5 et Wiz Khalifa|84124185|24dfd43026f70e260f13c05bf86bb20a|a8264b|d17729
Perfect|Ed Sheeran|142986206|000a9228cecfcc7c2093d9cd7bb66447|4abfdf|1175af
Price Tag|Jessie J|1116822242|887f5a609bafc8cf2983953a16428a56|c8231f|6a0b15
Problem|Ariana Grande|83837258|8c754191d3fb33491c5673a3bec98e4f|21232c|cdcdcd
Pumped Up Kicks|Foster the People|15546830|fc73624907c40d356ca26152754cef43|ac954f|bfbeb8
Radioactive|Imagine Dragons|74506420|5a9b455a74efc743c79e1b50030f0440|990f11|3e302f
Rather Be|Clean Bandit et Jess Glynne|73982869|3193132d50c74a62d1cd419fa170139a|1c6668|85b7c2
Riptide|Vance Joy|83841464|d3f67e81d134e4036fd2e68a062210c4|afa69b|eeebd3
Roar|Katy Perry|71645431|fe781ecd9879a82beed80f6d3e80745b|ddae81|f4e1cd
Rockabye|Clean Bandit|134527024|c168fe238cb18692aa566791c7c6618b|569bcd|3c5989
Rockstar|Post Malone et 21 Savage|491446942|c000a4d39f31f3716bf3f11aa5fab080|c4bb13|4e4c30
Rolling in the Deep|Adele|1174602992|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f
Royals|Lorde|70403437|7bb0b356418fbb275c0c3db7259128d7|222220|9e9e9c
See You Again|Wiz Khalifa et Charlie Puth|95813354|9411ab46dfc749311f7bbfd7398b7251|ddded3|272827
Señorita|Shawn Mendes et Camila Cabello|698905582|4426e8a06d8d0cd96263094c6178bbf9|d96838|891826
Set Fire to the Rain|Adele|1174603032|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f
Sexy and I Know It|LMFAO|12660660|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f
Shake It Off|Taylor Swift|602092492|6fe02cbee254ce7e9f06ae864c09cdba|cdbfa4|373737
Shallow|Lady Gaga et Bradley Cooper|561856742|88a8288e14f61ffa39c14ac2ef9210d8|d0b66c|d1ceca
Shape of You|Ed Sheeran|139470659|107c2b43f10c249077c1f7618563bb63|15a6d9|126789
Sicko Mode|Travis Scott|536421002|0b08015216f975dc7fb5be3d5dcc4d88|e1ab4b|8e643b
Skyfall|Adele|82715364|81e6d7baa7f47b804704922412e7a014|095958|1d2025
Sofia|Álvaro Soler|1096588622|d0702155624c6f35c749889fec298eac|b59f8e|826b58
Somebody That I Used to Know|Gotye|119615552|99447608a95fbc873fcd69c553e88e10|f5e8cc|d3751e
Someone Like You|Adele|1174603092|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f
Someone You Loved|Lewis Capaldi|582143242|9a49265adb09ef5c1ae4920f8420e5ae|16162c|b7c4c3
Something Just Like This|The Chainsmokers et Coldplay|142706538|2ae6c01a51296a7ec6d89c96a4fac32c|1b3848|6c706e
Sorry|Justin Bieber|112662366|340283aafac320864b207c420124ee46|706e6c|222120
Starboy|The Weeknd|136889400|134778e4c4f19ea71c82408300925a9a|d5153a|dbb316
Stolen Dance|Milky Chance|1762958607|9979233dfcfef66fa0abd635112b7816|0c7b56|d12d28
Stressed Out|Twenty One Pilots|99976952|dbbde1014cda9b101412a8e27add0ad2|573c39|989898
Sugar|Maroon 5|100052800|f0a1d4442389bcd7919a7054f8c0b785|d22547|74a9e2
Summer|Calvin Harris|88936747|a72e5db10e9168cd6f5065fbe750cdbb|79a7be|30353d
Sunflower|Post Malone et Swae Lee|602456552|1aa3dfe91b3e5d3bc71eca6b6e9c8d39|d81529|c7cff9
Super Bass|Nicki Minaj|589730832|89f4347a47338cecb4ebd849d4d3ce9c|d4b1a7|7d5b5b
Take Me to Church|Hozier|72690686|cb0765162a497d07e13a22dfa22f1dfa|77563d|d2cbc4
Taki Taki|DJ Snake|716383912|8d55951e5b20dbb211998d29be970be2|105da7|6eb4d4
Thank U, Next|Ariana Grande|629899852|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26
The Hills|The Weeknd|106506512|eea9f7fc913300e40307a0ff70dc73cf|202321|c9c6c2
Thinking Out Loud|Ed Sheeran|79875064|b1d763da698c38bde6a526c8220ca0ea|1ccb56|157534
This Is What You Came For|Calvin Harris et Rihanna|123883254|b8af7ff13a47e2775307299843da9b36|1431cb|0c1a6f
Thrift Shop|Macklemore & Ryan Lewis|61424045|238f1c36e8445fd162d1d53b8181ecb5|7e6b3f|222320
Thunder|Imagine Dragons|528330501|247b228179aea3b083eef43522b78b45|dbbb32|1b3743
Tik Tok|Kesha|15595929|251c4a99e0b9091072011236780b4ae2|7a6a5c|b4aaa3
Uptown Funk|Mark Ronson et Bruno Mars|92734438|3734366a73152d0367a83a4b09fd163f|ded644|6e6e57
Video Games|Lana Del Rey|16149853|4c2c6143c3e83a01ea73517c57d1d138|728cbd|e2d7d4
Waka Waka|Shakira|6048762|eb6a2fdc40eb499344d0c16ddaaa61cf|b48f64|595246
Wake Me Up|Avicii|70266756|ec97306735b46ec334e0ce562290775b|d5d3d4|272727
Waves|Mr. Probz|1084862662|c2c3a6443f29e456a2151d3c77f1a363|6c6c6c|b2b2b2
We Are Young|fun.|16501728|5f7bd91e2d91ce2d308ee754d6821ff7|34282d|e6e6db
We Found Love|Rihanna et Calvin Harris|14525574|5199f89d5113a83b5086463d5d0c9415|e4e3dd|24211e
What Makes You Beautiful|One Direction|16667911|95f254f5a4b63ed50250e64386343ec8|bf7b60|d2baa5
Work|Rihanna et Drake|118190298|4fc5f387624c25de0ec96b4719e3a36d|d51f25|75181a
Wrecking Ball|Miley Cyrus|71137166|0e43d6341c659c4cd71e676fb13282e6|e7baa9|6a6195`,
'w 2020': `A Bar Song (Tipsy)|Shaboozey|2729273551|d4f0d9289d6f68204dee8a22fe777c70|7a5d39|2e2d27
About Damn Time|Lizzo|1714545037|6381eb2d23c30ba8929eb31d3448e286|94644c|41281c
Abracadabra|Lady Gaga|3214169391|2a769f6f0cce0ca9e129ce4b61f83973|b5a190|232221
Another Love|Tom Odell|65723649|23d34526dc6ef2073bb854fc91a25112|113e4e|a9a39e
Anti-Hero|Taylor Swift|1976903157|f571cb780b339ec087201b1cea53c3d9|b97e67|733d3e
APT.|Rosé et Bruno Mars|3050380851|258e6042338ce64bb4157c0c94b232ac|f06b8b|894554
As It Was|Harry Styles|1703487577|b0e936124f59e669ddba02ebe5893f95|bc9969|e0d0b2
Bad Habits|Ed Sheeran|1409072752|63af28b4e046c59293eaf313be13f8f7|da1816|790c0d
Bad Memories|Meduza|1826426337|255d2dd3235a5ed41eaa6cb09a84edc9|7a4b1a|bf9e45
Beautiful Things|Benson Boone|2704682202|71ca8c4c88fdb45381c4291bd4233ff6|be8046|212c31
Beggin’|Måneskin|437046332|355a389b0f2d8766e66fb17e0f9dee01|d56776|7e8c91
Birds of a Feather|Billie Eilish|2801558052|5d284b31cb9ddeb1a0c79aede5a94e1c|0f2c44|666962
Blinding Lights|The Weeknd|908604612|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d
Break My Soul|Beyoncé|1842063507|2242a8d11b770d4d617afc02553510a8|212121|ad826b
Butter|BTS|1576169062|77d3f033b5b032233eff774c9f29c4c8|e7cc17|a08c14
Calm Down|Rema|1873297197|07d4291391724a969f243406cc92be66|eca541|8f5c29
Cold Heart|Elton John et Dua Lipa|1457025872|dd4e748c3b0ae1a553832908fee96c15|d81525|c4e694
Cruel Summer|Taylor Swift|737967292|6111c5ab9729c8eac47883e4e50e9cf8|f8b6cf|6eafd8
Dákiti|Bad Bunny|1122450992|aa6aa7ac356ad9d6c578cccd1a62c394|ef8461|5c4236
Dance Monkey|Tones and I|739870792|5636a569737f8dad9a928f3d907c493a|f1a1b8|742244
Die for You|The Weeknd|136889432|134778e4c4f19ea71c82408300925a9a|d4153b|d9b216
Die with a Smile|Lady Gaga et Bruno Mars|2947516331|4bd5903f4ce8f2601916bfadb44efe8a|1493c6|072f45
Don’t Start Now|Dua Lipa|1124841652|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1
Drivers License|Olivia Rodrigo|1378342592|e68da86fd7976135c2d2d1715afaef7c|8883c0|dab7a3
Dynamite|BTS|1564465082|a4cd18eed9833c7d10fc7a830573bf23|58312b|1c2226
Easy on Me|Adele|1522223672|a87ee7c212c7b0f9ae687c378f260324|26454c|786e60
Espresso|Sabrina Carpenter|2743578151|e3221287a77eb262944e6528766eeba4|adc7d5|e4a87c
Flowers|Miley Cyrus|2105158337|98610629a40996b61b3d24bd5ab8c2e1|0d5d82|8ba9ca
Gata Only|FloyyMenor|2638201552|2b637eeb2dadc47f968313f017d2546c|c31d1f|5f1413
Golden|Huntr/x|3412534581|e54bda0628749119f7a9a05b71b40283|a6abd9|962351
Good 4 U|Olivia Rodrigo|1378342622|e68da86fd7976135c2d2d1715afaef7c|8883c0|dab7a3
Good Luck, Babe!|Chappell Roan|2728070371|377470fb0413c43587769a7dea37f691|853626|d2bfac
Greedy|Tate McRae|2444176345|ef25b6bec265332a059879f45d33cd7e|dedcdf|292929
Heat Waves|Glass Animals|1040154662|04ea51c6eb90a6208f2e47da861cf1a5|eb45ba|d3c2f9
Houdini|Dua Lipa|2525537871|12c05200e9097af48e0ad4fc259cee25|b88056|e6e6db
Houdini|Eminem|2825782592|bcb2a6548c1dadd89d0e94e6fce6a754|88262f|76cdda
I Wanna Be Your Slave|Måneskin|1279728532|c597e4485f992fd3fdb43deba021e1cb|9b5636|4a2512
I’m Good (Blue)|David Guetta et Bebe Rexha|2107937657|912373ffb502e9997ddf3c2e435ac1b2|1271bb|092c5d
Industry Baby|Lil Nas X et Jack Harlow|1439691952|a65e86966cfd34b2aa292856136ef9ac|6fb5eb|cad2ec
Kill Bill|SZA|2055292027|328d68300e654b21831b261e413780e0|365d7d|08203c
Kiss Me More|Doja Cat|1410738172|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833
Levitating|Dua Lipa|1124841682|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1
Lose Control|Teddy Swims|2319265555|fb2f549900acdfaefeee8c718e42037b|bf4613|672c13
Montero (Call Me by Your Name)|Lil Nas X|1283264142|fc939e4030254f80bd90b616f2a1d0a6|3b6196|85684f
Mood|24kGoldn et Iann Dior|1283264632|2bc3ee63eaf3e5515a100a4a13a64d1d|c89753|7c5732
Not Like Us|Kendrick Lamar|2783963122|84345d29bc2ed8e713112425f8417e97|4d5a69|be4745
Ordinary|Alex Warren|3210709941|f4246416b5e3e71a35adf1e2cbe98bfb|f7ddb9|b7805d
Paint the Town Red|Doja Cat|2387373015|ad4bfc2a374741218dd6498d04e323cc|9a1521|2e1414
Physical|Dua Lipa|862051992|2e908f6f4b873056daa652253750aadf|ad8a68|103037
Please Please Please|Sabrina Carpenter|2831602002|0fd6e3b346b959a8781ccfa89b63607a|24509c|d38853
Rain on Me|Lady Gaga et Ariana Grande|973317062|81572deeede9e5f691e4b1889b828197|99404d|cc8293
Roses (Imanbek Remix)|Saint Jhn|2503237821|a55e0ed85d09c0f1e89bcd11356d1f3e|e0e0e0|4f2e2e
Save Your Tears|The Weeknd|908604632|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d
Say So|Doja Cat|797228462|1e0d4359a328f8b0ea3563e8623a09aa|f386b9|c14345
Shakira: Bzrp Music Sessions, Vol. 53|Bizarrap et Shakira|2103405097|f9ed244c2c1f20374e15eb27be63ee57|6f6c6c|353132
Shivers|Ed Sheeran|1529509452|82f1bc61739e54407f05674256747ae4|d81724|e8be1c
Si Antes Te Hubiera Conocido|Karol G|2846442802|8d2d13e0170f7eccc31f6b1038a870d5|98613b|352316
Snap|Rosa Linn|2800395192|a53a4c589e37c6f1b94f7cc52a102920|e4ddd5|ac8765
Snooze|SZA|2055292087|328d68300e654b21831b261e413780e0|365d7d|08203c
Stay|The Kid Laroi et Justin Bieber|1425844092|dd6fe7fa9267185c4b835bd4f155d1d2|1d99aa|164f5a
Stick Season|Noah Kahan|2310201655|1cf9edd5673e4f9a070054fbd6166134|908a7e|4a443c
Tattoo|Loreen|2166864777|d84129b2da7661300fb9db545b0b7df6|5f5f5f|ccbeca
Texas Hold ’Em|Beyoncé|2658723742|e50407841497a26457036110eab49f1b|845638|322318
Therefore I Am|Billie Eilish|1449740582|bb2880548dd3bc71fb97def2eedec130|89684b|c3a589
Tití Me Preguntó|Bad Bunny|1741494317|b29d1070377b784384c2456093f96a66|d32115|e8aa18
Too Sweet|Hozier|2710032012|709d3b19ad6de1f8017c4b6999c3a953|cfa755|816b38
Unholy|Sam Smith et Kim Petras|1905751117|bd454eaa5398663a32af7fca8633b245|504e49|bbb5af
Vampire|Olivia Rodrigo|2440763155|4bb79214365c0049e031f5e2caae4752|443e72|c4a088
Watermelon Sugar|Harry Styles|830336922|346c524c15ecccbc4a8a78e8972a352c|d28186|2cb3d0
We Can’t Be Friends (Wait for Your Love)|Ariana Grande|2690050002|9349b2fcb4bd060060a33f054a619e83|c4a275|91643c
What Was I Made For?|Billie Eilish|2373296565|bf65337238582a19ee63f35de819ac78|d5186b|7dbee3
Where Are You Now|Lost Frequencies et Calum Scott|1432930542|a7fb466d3186650ced59307edcf0306f|984a25|f0b08b
Who|Jimin|2893833601|7c653cf9471ae173c46a704d7433bd68|6dbfb1|42776f
Woman|Doja Cat|1410738042|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833`
})) {
  LIBRARY[k] = raw.split('\n').map(l => {
    const [t, a, id, md5, c1, c2] = l.split('|');
    if (typeof DEEZER !== 'undefined') DEEZER[(t + '|' + a).toLowerCase()] ||= [+id, md5, c1, c2];
    return [t, a, +id];
  });
}
if (typeof module !== 'undefined') module.exports = LIBRARY;
