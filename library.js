// Bibliothèque commune au tournoi et au blind test : uniquement de très gros tubes.
// Une ligne par chanson, de la plus à la moins connue :
// titre | artiste | identifiant Deezer | pochette | deux couleurs | année du succès | f (France) ou w (monde) | styles.
// Choix (31/12/2026) : présence dans 4 500 playlists publiques Deezer (blind tests, soirées, karaoké, décennies), une par personne,
// certifications « single de diamant » du SNEP (France) et titres les plus écoutés de Spotify (Wikipédia). Scripts hors dépôt.
// Styles : r rap français, u rap américain, k rock, g rock français, d disco et funk, s soul et R&B, e électro, l latino, b slow, t été, c cinéma, a dessins animés, p soirée.
const SONGS = `L’aventurier|Indochine|1132150|184c410ed1a734d985ae85211f7ab313|e07231|624631|1985|f|gp
Wannabe|Spice Girls|3133738|18c4f2d9608910a2b8eb1835052e895b|c3352b|e0e0e0|1996|w|p
Billie Jean|Michael Jackson|4603408|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752|1983|w|dp
Elle a les yeux revolver|Marc Lavoine|993913|3895cc7a8bce11727a9758d91d5ca15b|bb9d35|954744|1985|f|p
J’t’emmène au vent|Louise Attaque|983238|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2|1995|f|g
Alors on danse|Stromae|6297555|43bd78a4753df33da9efc2207c4286ee|2b326e|eec3a3|2010|f|ep
La tribu de Dana|Manau|2150228|61386ee14b64cf72cde1e98f34764f02|e18b2d|a94326|1998|f|pr
Ma philosophie|Amel Bent|565420|6a10abd77e2794541f2ad9836de961fa|dfdad5|94897d|2005|f|t
I Gotta Feeling|Black Eyed Peas|7706035|98dea136cba839ae2591094eafb92778|eaab26|1569a6|2009|w|p
Je danse le mia|IAM|91045659|58a21bd1439562f3184442891a11ffe1|321ac7|130852|1994|f|pr
Get Lucky|Daft Punk et Pharrell Williams|67238735|311bba0fc112d15f72c8b5a65f0456c1|e6c86f|192629|2013|w|dept
Freed from Desire|Gala|6907156|479a6495cefe8a34acc064788f715337|bd7c45|6d350c|1996|w|cept
Sweet Dreams (Are Made of This)|Eurythmics|561836|364f0d4ea4b5452b59e6664b9e5480f0|a7a7a7|e7e1cc|1983|w|p
Wonderwall|Oasis|985745702|ddb062c517401ee74d8a4df6f895d75e|585049|d8e7e8|1996|w|k
Waka Waka|Shakira|6048762|eb6a2fdc40eb499344d0c16ddaaa61cf|b48f64|595246|2010|w|lt
Highway to Hell|AC/DC|92719900|de48d988a82fc401f4b9bafc2639f7d0|ccb178|856748|1979|w|k
Les démons de minuit|Images|4108057|7db9815f0197eab20328b8ff4c98a8ad|ac563e|e79a5e|1986|f|gp
Crazy in Love|Beyoncé et Jay-Z|609244|1ea1a631aa5235bbd0063643beb96fa8|8b644f|92a1b0|2003|w|cps
Eye of the Tiger|Survivor|576431|e66b5d3a40f69690c1633afb73cc590c|923235|d7c8b1|1982|w|c
J’irai où tu iras|Céline Dion et Jean-Jacques Goldman|13163988|783b08b576d4500ce8ee4f5de08d38b2|212121|95afb9|1995|f|
Femme Like U|K.Maro|2165492407|4df1dcc7bcc9fc917aa28c0c3d57fe5b|e3b67b|ba813d|2004|f|
Tu m’oublieras|Larusso|3528163|1304b43db2412a723e3bb883a00fa084|d56c15|8b3216|1998|f|
Partenaire particulier|Partenaire Particulier|2838140|090ffaf196fdc94fc3dbee3dfb866704|575657|26211c|1985|f|gp
Africa|Toto|1079668|153332e88a14255a8c3d5959a5a21882|c62a37|644437|1983|w|
Quand la musique est bonne|Jean-Jacques Goldman|7120489|e097e40cc3c1654acfa342db8cee4298|868a89|242923|1982|f|p
Girls Just Want to Have Fun|Cyndi Lauper|72194071|48bcf7415317ec8dc1181ee55b4b0aeb|33688b|ae544b|1984|w|p
Take On Me|a-ha|664107|e0ce8977ab98d73bcea00fc838ece034|988d8f|cfc6c3|1985|w|p
Uptown Funk|Mark Ronson et Bruno Mars|92734438|3734366a73152d0367a83a4b09fd163f|ded644|6e6e57|2014|w|dp
Despacito|Luis Fonsi et Daddy Yankee|623698142|7985ef4ccd9e66af2fc3c18d629689aa|dddfda|cfa17d|2017|w|lt
Dernière danse|Kyo|614693|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2|2003|f|g
September|Earth, Wind & Fire|487484142|18f41ecd3781fb96bffa2b0b49955db5|eba938|301d16|1979|w|dps
Smells Like Teen Spirit|Nirvana|529900471|753428fbca4850a4a63ce9e59a73a21c|212121|9a9b9e|1992|w|kp
Can’t Hold Us|Macklemore et Ryan Lewis|61424044|238f1c36e8445fd162d1d53b8181ecb5|7b6c3f|363428|2011|w|u
Shape of You|Ed Sheeran|139470659|107c2b43f10c249077c1f7618563bb63|15a6d9|126789|2017|w|t
Mambo No. 5 (A Little Bit of…)|Lou Bega|434625962|83254823ee7c07af437ab0db991c798a|bd7e35|dab47f|1999|w|elpt
Hotel California|Eagles|68097787|ef02459f8e72f33acef71617a97d3999|b08346|4b54ab|1977|w|b
Le Sud|Nino Ferrer|70659551|004d9f96c8f02a024e1fd0e7b011144e|a8c1cc|484c42|1975|f|t
Sarà perché ti amo|Ricchi e Poveri|636405|9f173ad75f8deb47cc739208fac80e08|1a497e|b64d41|1981|w|t
Happy|Pharrell Williams|701326562|a1939a9a40dc97ed404cc4597c6a32bc|e2b436|572f27|2013|w|cpt
Flowers|Miley Cyrus|2105158337|98610629a40996b61b3d24bd5ab8c2e1|0d5d82|8ba9ca|2023|w|
Macarena|Los del Río|990761|472a63e73ad7e23165f6945be2b0eee2|eee458|de6351|1996|w|lpt
Sapés comme jamais|Maître Gims et Niska|106095102|a3878ba440ebc7e2d74c9454bfa21405|3b3c3f|948982|2015|f|prt
Les sunlights des tropiques|Gilbert Montagné|1142341|5d0ca9d8735b172ee9aba1b4b3ffa7cd|e2a183|5b7189|1984|f|pt
Shallow|Lady Gaga et Bradley Cooper|561856742|88a8288e14f61ffa39c14ac2ef9210d8|d0b66c|d1ceca|2018|w|c
Les lacs du Connemara|Michel Sardou|882920|e53e5f3d98300714b72dbe6903292035|d78f5c|30423a|1981|f|p
Le jerk|Thierry Hazard|3786036262|e938d7f7958b803151ba085aeac34a9b|3c72a3|e1c14e|1990|f|
Pour que tu m’aimes encore|Céline Dion|13163980|783b08b576d4500ce8ee4f5de08d38b2|212121|95afb9|1995|f|b
…Baby One More Time|Britney Spears|1282290462|2d521eaa47dbea4d29ba2d5e8a5d7e59|eec954|3d438c|1999|w|p
Nuit de folie|Début de Soirée|82603808|8d1cb90e271164ee9379fbf5a2d3eb18|e8a419|4d6faa|1988|f|p
Place des grands hommes|Patrick Bruel|600886|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1989|f|
Aïcha|Khaled|515038092|e28d75ea1f645fe0cc6b69e741ee5756|dbdad6|e0977d|1996|f|
Sur ma route|Black M|76395840|b0c4fd4010f56d305bcb5bd65afb90b3|355989|ad8161|2014|f|r
Il jouait du piano debout|France Gall|46300831|e66fd76a84fa2b80d972a3ca6c902f2d|c5c8c5|1d2125|1980|f|p
Ève lève-toi|Julie Pietri|3923714001|2738ac83d20e112b0e12763041f0e580|d1b24b|d5b0a8|1986|f|
Poker Face|Lady Gaga|734508762|fad7de079aa103d60ec1e2d1582c2281|30302e|d0d1d0|2009|w|p
Hey Ya!|OutKast|628266|f81783b6cc6030733cd475f820855562|d71f25|734335|2004|w|pu
Sexual Healing|Marvin Gaye|851867|295fc7b07a69b60e4b95315940d4336b|d59e40|6b4729|1982|w|s
Bohemian Rhapsody|Queen|4091937401|0b56f4eee05fa1ea753c5654b2cdb70c|cfa953|a25539|1975|w|ck
J’ai demandé à la lune|Indochine|870090|9675b4e3f8831b8dd027b78d97903727|c8373b|751c21|2002|f|gp
Chandelier|Sia|99625792|8dd70cbed260cb5a4feabdcd6726756d|1c1f2e|e0ddbd|2014|w|ck
Call Me Maybe|Carly Rae Jepsen|16670786|386093ede89915e89ef3f836440d5fe6|ded8d5|c69d8c|2012|w|p
Can’t Stop the Feeling!|Justin Timberlake|132635814|7c1ef971128c0e68a4922dae481ac0e4|cc332e|d3c335|2016|w|cpt
Hips Don’t Lie|Shakira et Wyclef Jean|3389132901|a7595d632688b0441f35a84e78eb039f|c09682|ece6be|2006|w|lt
Tomber la chemise|Zebda|2277531|ae8633f4d8b625aa64927c5ca72c2666|4cc3ed|2c7697|1999|f|gp
Barbie Girl|Aqua|1115044|89c2dae2b498dc9ca9151324d02eca2d|43bbec|db1c16|1997|w|p
Besoin de rien, envie de toi|Peter et Sloane|3923721831|bed626c050c9b02ea54e229939bbb5d3|5bb9e6|c93561|1984|f|
Should I Stay or Should I Go|The Clash|69962764|dcb57e195538467662fbce4492f89c20|eaead1|8d8d51|1989|w|kp
Voyage voyage|Desireless|4298172|3fcbfc72be5ad78fa6277eb5dc5df8d3|953021|965990|1986|f|p
En rouge et noir|Jeanne Mas|3099820|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3|1986|f|
On va s’aimer|Gilbert Montagné|1142340|5d0ca9d8735b172ee9aba1b4b3ffa7cd|e2a183|5b7189|1984|f|
Blinding Lights|The Weeknd|908604612|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d|2020|w|pst
Dance Monkey|Tones and I|739870792|5636a569737f8dad9a928f3d907c493a|f1a1b8|742244|2020|w|t
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|884041|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1979|w|dp
Je te donne|Jean-Jacques Goldman et Michael Jones|730166752|498b95a47915689feda513c76839a86e|c77e76|ebead5|1985|f|
La boulette|Diam’s|3437034|05490ffeee00a99568b3189f6ab41e37|292823|898c84|2006|f|pr
Another Brick in the Wall, Pt. 2|Pink Floyd|116914094|2bea643b92a8fc6b19a23756f718cbd4|ea8890|dce1e4|1979|w|k
The Final Countdown|Europe|5404529|65689ec5162126a39cf7bff42a28ba50|5ea744|a0cd86|1986|w|p
Stayin’ Alive|Bee Gees|139138743|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3|1978|w|cdp
Emmenez-moi|Charles Aznavour|89572411|fe30e29fd9cf285df42d9c32ab18df26|da8916|93634c|1967|f|
Old Town Road|Lil Nas X|699056262|3cfd6900fd2b342ec0e478faf300f6a2|112632|2694b6|2019|w|
Il avait les mots|Sheryfa Luna|579936282|f08759a4730061fc0de4290a7ec06e10|cc1816|ba7a5c|2008|f|
Papaoutai|Stromae|67234288|5bde88b05d8ab5f521952617cd35ead8|da9653|acece0|2013|f|ep
Libérée, délivrée|La Reine des neiges|72427143|a81e4dda1a1a75f0e742247760e66f79|0f609c|5ab4db|2013|f|ac
Losing My Religion|R.E.M.|136334560|a968ed3814acb2ef8f3929b1bebcb42d|e9dc25|9b5f34|1991|w|k
Don’t Stop Me Now|Queen|4092329741|4b8ab9c1f112b63c07e3983b98e98006|766c71|343436|1975|w|ck
Say My Name|Destiny’s Child|580936|73da200f9335f752d2f7cb5ed8933cef|98867b|c4c3c0|2000|w|
Dancing Queen|ABBA|884025|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1976|w|cdp
Another Love|Tom Odell|65723649|23d34526dc6ef2073bb854fc91a25112|113e4e|a9a39e|2025|w|k
Tik Tok|Kesha|15595929|251c4a99e0b9091072011236780b4ae2|7a6a5c|b4aaa3|2010|w|p
Yeah!|Usher|13783449|b89c20012cccb051c8a4e04d98386f95|765340|c6a587|2004|w|ps
En feu|Soprano|576857882|6654fc4964106a5e535f68aa8616f852|14b9cb|0e778e|2016|f|r
(I’ve Had) The Time of My Life|Bill Medley et Jennifer Warnes|93592720|79ea902acd3fe51180952ac897f22bd8|e45f58|ece3c3|1987|w|c
One Kiss|Calvin Harris et Dua Lipa|482990352|0397baea24f861db7ee63fb1c70391f9|163edd|2eacd9|2018|w|e
La kiffance|Naps|1253711502|0846f00620ad172c934e89bcad774388|d5b383|7996a5|2021|f|pr
Dommage|Bigflo et Oli|422283402|488600fe310b0efbd91f6f99fb176032|517286|97afb3|2017|f|r
Les Champs-Élysées|Joe Dassin|561685|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1969|f|
Makeba|Jain|109176426|cc09c2457ce3e1adc3a7a23f93440e59|e7b03b|edc49b|2016|f|
Ça m’énerve|Helmut Fritz|2862281|2e0cf258c7a7a6fdffaed02dcd10bfa7|4a0d14|a34644|2009|f|p
Wati by Night|Sexion d’Assaut|5639255|00cb64e8f7241cd51899b88a616eecf2|b8494e|928885|2010|f|r
Ella, elle l’a|France Gall|46251471|42e4896decb76161c7551096a954f308|cf9f14|e0e0e0|1987|f|p
Wake Me Up Before You Go-Go|Wham!|15194531|3c1858a4aa5d732a60c8cfcf424f24ef|cc9d7f|202c2f|1984|w|cp
Mon fils ma bataille|Daniel Balavoine|886320|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1980|f|
Rockollection|Laurent Voulzy|2170507|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e|1977|f|
Zombie|The Cranberries|980117|4435d836a439cada70b6e968ca498320|a8886c|1a2821|1995|w|p
Alexandrie Alexandra|Claude François|793796|3e0f2294ca0604a1cd40e2fcb51905e9|730b4c|b17d68|1978|f|dp
Still Loving You|Scorpions|14299463|948018bb2183e9b6b26cbf7e6a3d3c9a|222223|6d6f70|1984|w|bk
Andalouse|Kendji Girac|98356864|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244|2014|f|
Daddy Cool|Boney M.|364951|c2ecc5f062629f42115e28f9a2b6ccd0|c7a577|6e4d36|1976|w|dp
Le chant des sirènes|Fréro Delavega|81263834|bf5cd7b628d80f2f58e41f31ce7bd119|331736|935b53|2015|f|
Hey Oh|Tragédie|797462542|19e5938182550b6c814f8c896dcbb7a8|aa8260|4d5865|2003|f|
Dieu m’a donné la foi|Ophélie Winter|881109182|faab48a87a5cb1d42743f8f57b0b2940|a68751|62502d|1996|f|
La Isla Bonita|Madonna|678372|43a8e2b1b035391f58b0927cf1040bc4|3c3861|d7d3df|1987|w|t
Cheerleader|OMI|96529792|19465692d9cc6800f92b6552e4b349dc|d26c45|e0e0e0|2015|w|e
As It Was|Harry Styles|1703487577|b0e936124f59e669ddba02ebe5893f95|bc9969|e0d0b2|2022|w|
Dans les yeux d’Émilie|Joe Dassin|596537|94c6a1a266ad1ffaa4ee94937760a8e2|cf9c3a|e2c18a|1977|f|
Lose Yourself|Eminem|1109731|e2b36a9fda865cb2e9ed1476b6291a7d|102741|90a17d|2002|w|cu
Cheap Thrills|Sia et Sean Paul|115671688|6f3185ebe59880b4b84ce4701913e462|928888|5c5454|2016|w|ekt
I’m So Excited|The Pointer Sisters|346967941|3744e9fc5f2d34c051d0c01bf4ff0d9c|534538|a08f77|1984|w|dp
Whenever, Wherever|Shakira|15211178|3c50690401eed099df05e72f5080af1b|e0ae73|8c653e|2002|w|lt
Les copains d’abord|Georges Brassens|2420855|99f17a2e27a41416591fb38e3794c825|bd9144|dfdfde|1964|f|
Gangsta’s Paradise|Coolio|1584416372|a123b2c32996a8c8664a82cb4219ce0c|968a3c|412a49|1995|w|csu
Au soleil|Jenifer|880664|eb6846c671cac0d276ee7951e631c0ef|5fafce|3d6276|2002|f|
Cendrillon|Téléphone|3256397|23f79c9ea318b528cbceb02b5f4f1e4f|8d8a89|4a4846|1982|f|gp
Y.M.C.A.|Village People|436646702|32808bf23ed95a777ed63c8368276214|b28240|698cb6|1978|w|dp
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|4945407|982ca08031f33ab45fb4208e422f7786|ebe04a|2d365e|1987|w|p
Toxic|Britney Spears|15391618|8a2b95cda407d004d829831d20e2e20b|0f7698|68a4c1|2004|w|
Confessions nocturnes|Diam’s et Vitaa|14597839|07b9bd18c051a2bde54110104938c639|c3b19a|7a6d5a|2006|f|pr
Mistral gagnant|Renaud|5151905|83a7a070a8239c8d479fe2eb7ee38408|cdcfc0|a85946|1985|f|b
Rasputin|Boney M.|364962|1c8adc5ca978db9e7a07e61de2becd3f|c38363|516679|1975|w|dp
Umbrella|Rihanna et Jay-Z|925106|91276466fbc876d96be9e6926060af60|309a9d|b3292e|2007|w|p
My Heart Will Go On|Céline Dion|14552280|177346106112348e15ec4f9add0c1ef4|865735|d4a770|1998|w|bck
Obsesión|Aventura|64848628|84f4f4e7477c433f449107b671ffab5f|aa8263|d03325|2004|w|lt
Sunday Bloody Sunday|U2|1579265|c66b126bb3afe75c7fedd62f9df4956b|d22b1b|d77870|1983|w|k
Every Breath You Take|The Police|2525864|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1983|w|b
Désenchantée|Mylène Farmer|2425807|f905141f169ecf733b9540393778c3f5|d36f34|e9ce8c|1991|f|p
I Will Survive|Gloria Gaynor|1421635422|7281e24f40a1323a6f9298d2a1a21143|d2154d|08553f|1979|w|dp
Viva la Vida|Coldplay|3157972|eede3cd0dc3a5a87c7a5b1085b022e2d|736556|bab0a2|2008|w|k
Wake Me Up|Avicii|70266756|ec97306735b46ec334e0ce562290775b|d5d3d4|272727|2013|w|ept
Memories|David Guetta et Kid Cudi|5594020|cadee1e42f92abf85b07dff16f7fc195|c81670|dfc616|2009|w|ep
Marcia Baïla|Les Rita Mitsouko|355774881|2634d7a41d773facd64fca07b84ba5e5|855115|d1b065|1984|f|gpt
L’histoire de la vie|Le Roi lion|3117858|800bb546d0f86e60bccdb093b8664f6c|e66a33|b91225|1995|f|ac
Calm Down|Rema|1873297197|07d4291391724a969f243406cc92be66|eca541|8f5c29|2022|w|t
Born to Be Alive|Patrick Hernandez|4077573|d91935d8fd0fddaeb39d460dc31fe651|19811b|b6951c|1979|f|dp
Dis-moi|BB Brunes|714554|f444edecf14eb653d5b2b0df663ce369|c51325|d46a75|2007|f|g
Blue (Da Ba Dee)|Eiffel 65|89629717|4413792d4e41060db54f7570dba9b8b8|251d26|d0d0ef|1999|w|p
L’Aziza|Daniel Balavoine|886349|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1985|f|
Sous le vent|Garou et Céline Dion|871455|714c238edcb37ccb8c1a002501cddac1|0d6487|d0dee9|2001|f|
Lean On|Major Lazer, DJ Snake et MØ|657813082|ea67c81a9d8dfe544c9ec050a4c899e0|e92eea|820d44|2015|w|pt
Bande organisée|13 Organisé|2191140397|e2663755a5d742cb9d3e3e6d0b29d368|33b7ea|94d8f0|2020|f|prt
I’m Outta Love|Anastacia|574984|adcc3162f6abf31d2ddcffe5f0887694|e2c8a7|a6825f|2000|w|
Thriller|Michael Jackson|831319|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1|1984|w|p
Stressed Out|Twenty One Pilots|99976952|dbbde1014cda9b101412a8e27add0ad2|573c39|989898|2016|w|
Seven Nation Army|The White Stripes|1153182282|ed0929a4c44d77c4dc524a10748fc2f6|862227|e0e0e0|2003|w|kp
Timber|Pitbull|71403230|c70750fc7943ae13d3e6ccad60c3c0af|ba2f2b|d4bb48|2013|w|pu
Beat It|Michael Jackson|4763165|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752|1983|w|kp
La bohème|Charles Aznavour|3413187|4a745ed02e6678ab0e1f85ad45f3d701|e1c2a9|2f2b72|1965|f|b
La grenade|Clara Luciani|615570352|390969400685823f9cb9b59d1d1182d0|eeb84f|996331|2019|f|b
I Will Always Love You|Whitney Houston|7675403|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d|1992|w|bc
The Next Episode|Dr. Dre et Snoop Dogg|128743595|0d9a24d054cbc5ab11843beed9f1422b|212121|9d9d9d|1999|w|u
Señorita|Shawn Mendes et Camila Cabello|698905582|4426e8a06d8d0cd96263094c6178bbf9|d96838|891826|2019|w|lt
It’s Raining Men|The Weather Girls|1954253467|b34cd72aabec39a446518dff8230bd49|d51569|e48b30|1983|w|dp
Heavy Cross|Gossip|3732049|99a9cddb0f66dc74ecc5ec603a8f7bcf|e7ddda|382931|2009|w|kp
Jailhouse Rock|Elvis Presley|1045565|722ee3cc72df684797d360c96aebd873|bbb9b8|8b888a|1957|w|k
Dilemma|Nelly et Kelly Rowland|2447443|632fa55096ecab62a0c2556fa9e958c1|ddcb97|978774|2002|w|u
Human|Rag’n’Bone Man|140869461|44037061fb79c73d1039c400662434a5|6a665b|2d2823|2016|w|
Wind of Change|Scorpions|927900|98b6e4c7ed01378305cc9b1946705c1f|b1b6bc|697072|1991|w|bk
Balance ton quoi|Angèle|546875572|4a2360324af313f73b56fd1f7faaac88|8bc1d5|c07857|2019|f|p
Havana|Camila Cabello et Young Thug|447098092|824145a71e397185d8a1abe57842430c|a25a39|e0ad7b|2017|w|lt
Jerusalema|Master KG et Nomcebo Zikode|1015793062|a25a261bbf9aa8eef230d9e3a7c0ccc6|730b13|7e6961|2019|w|et
Total Eclipse of the Heart|Bonnie Tyler|911445762|a1a60473e51bb722cb8b2de751b3808d|675f4d|231f20|1983|w|b
Chocolat|Lartiste et Awa Imani|135203382|e2e018ad9df12e80671538b00d836dcb|d19e8a|46332c|2017|f|r
Je l’aime à mourir|Francis Cabrel|72064735|2218fe277825a78273be07eb26e83b6b|c0936a|e5db19|1979|f|b
God’s Plan|Drake|533609232|b69d3bcbd130ad4cc9259de543889e30|333333|6e6e6e|2018|w|u
Dragostea din tei|O-Zone|1411240392|75a7a0c9d2afaad5aaa4d67249eaea29|56a5e3|4d3d7e|2003|w|pt
Hey, Soul Sister|Train|563683852|90989ab8998af9d5957b43bae748788d|c3d6db|76917d|2010|w|
Allumer le feu|Johnny Hallyday|921379|e2cdcae076cf912ccf8b55eef4bd020f|27576a|b97961|1998|f|p
No Scrubs|TLC|1075781|6dd5f40e7688ba155a5ef557977e95d3|2b312d|bfcacf|1999|w|s
La terre est ronde|Orelsan|13789085|df92a3f9eece374346452bea687278f1|364f66|753a26|2012|f|r
I Was Made for Lovin’ You|KISS|2267042|22abb990857654105f908a558ea78bc1|dc6c52|d5d4cb|1979|w|k
American Boy|Estelle|1855507607|fe5574a48d2d32c98484bd42e8406c7c|16a7dc|d12c37|2008|w|s
I Follow Rivers|Lykke Li|9909711|28edc0ffea09cace9b2ee91aa7fddce8|8a8a8a|2a2a2a|2012|w|k
Paroles, paroles|Dalida et Alain Delon|4051559151|b0398b1963dd8ef39fd4a56286208c47|e67950|174595|1973|f|
Alane|Wes|867320|8843044d85d73529b0ee180d26b1b652|a24730|cd9f8b|1997|f|t
Let’s Groove|Earth, Wind & Fire|27533911|7fb42454a4875274e1e30a5a185a985c|dd6649|894129|1981|w|dp
On verra|Nekfeu|101764813|beb388822ee34e78a0e30c0436c6a299|e8a41c|b94a15|2015|f|r
One More Time|Daft Punk|3135553|5718f7c81c27e0b2417e2a4c45224f8a|353e52|865d1f|2000|f|ep
Single Ladies (Put a Ring on It)|Beyoncé|2485118|1f0450a010b5a825194d7ca00b3067ab|e3dfde|adaaa8|2009|w|p
Killing Me Softly with His Song|Fugees|7634934|656b0151591571e7cf97859250181d30|0c7954|986246|1996|w|bu
María|Ricky Martin|13704581|f8e6944a9665236019347784149ce7c9|cc8c64|302623|1995|w|klt
Tout oublier|Angèle et Roméo Elvis|546875592|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0|2018|f|p
What Is Love|Haddaway|3786149242|3fb1136475de9b9159ab8ab9a3773ed4|8c0e12|172b22|1993|w|p
This Girl|Kungs|142342919|2acd00fea8d601770b066c1becd2b555|54957f|b2b29c|2016|f|e
Macumba|Jean-Pierre Mader|99095998|83f1ad7c80f4bca1d342ccbd3973846f|ee8151|a54d35|1984|f|p
Ma Benz|Suprême NTM|870857|529623a3281a7709098859887ddfa467|0f719b|0f334b|1998|f|r
Je te promets|Johnny Hallyday|2308590|5e834c0767640de0e4feee00f7c5e82e|1975a9|df7f42|1985|f|b
Ça (c’est vraiment toi)|Téléphone|3135725|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421|1982|f|gp
Désolé pour hier soir|Tryo|142796992|71e453ec2278a5bdc98694fcd51943e3|cea259|92642e|2003|f|g
Don’t Stop the Music|Rihanna|925108|91276466fbc876d96be9e6926060af60|309a9d|b3292e|2007|w|p
Maldòn|Zouk Machine|62605724|45bed3d63431f54d4bc7d95e5db27016|f3da87|568fca|1989|f|t
SexyBack|Justin Timberlake|565127|9d629455f0bfad0de744182df2549b5b|e4e1da|2a2522|2006|w|
Boogie Wonderland|Earth, Wind & Fire|27533081|e192f4eaf270f9f36ccc59264fb05c7c|10a064|e1714d|1979|w|dps
Skyfall|Adele|82715364|81e6d7baa7f47b804704922412e7a014|095958|1d2025|2012|w|cks
Beggin’|Madcon|1051903762|fbec3674fd7e29f1bc11994bb89d922a|4855a2|e95d24|2008|w|su
Bella|Maître Gims|72717420|a48a99f7fd9c42d9de770de4543b4b86|cccac6|95918f|2013|f|prt
Boys (Summertime Love)|Sabrina|127364653|6a6d775450aa8688f9564d0765de1e4d|ebb763|1ce3e4|1987|w|elt
Ma direction|Sexion d’Assaut|71844509|1b139e4e6f4d325473a3767d74533558|5b131f|716d6e|2012|f|pr
7 Seconds|Youssou N’Dour et Neneh Cherry|1015065|91c012b0428759c3851245691d458431|ca7347|eed755|1994|w|
Cold Heart|Elton John et Dua Lipa|1457025872|dd4e748c3b0ae1a553832908fee96c15|d81525|c4e694|2021|w|
Virtual Insanity|Jamiroquai|1884719637|9591ccd45408a86dfa6e753733bb55e5|e1ddd0|6d6966|1996|w|
Come as You Are|Nirvana|1543592132|10e6b28ed3ec7c157844b3187d0ac2f4|1460a7|6db1ca|1991|w|k
Magic in the Air|Magic System|77698470|9a71de78221c8c2d4225865ede8b49eb|841721|d3dc33|2014|f|pt
Djadja|Aya Nakamura|576851222|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|082556|2018|f|pt
Ghostbusters|Ray Parker Jr.|969252|4201e26250029b62d4dfa76ad503a01b|e3c9c5|4a3a65|1984|w|cs
Savoir aimer|Florent Pagny|984192|43f4378346590f05078f47ed80d5a142|60b8ef|e9aa1d|1997|f|b
Halo|Beyoncé|2485108|1f0450a010b5a825194d7ca00b3067ab|e3dfde|adaaa8|2009|w|b
Enjoy the Silence|Depeche Mode|68515055|e73716d037ee24f1331a8c0332526590|2b9ed0|17627c|1990|w|
Insane in the Brain|Cypress Hill|1015862|ff3a4fbb250a131f8cf3f413814eb29a|655647|a89d8e|1993|w|u
Footloose|Kenny Loggins|134012978|fda8e610d5c116c28c0351355fc67208|3ea2bf|bc4650|1984|w|cp
La groupie du pianiste|Michel Berger|46280411|63f38e23e016e4a83c1bb9c49622be99|be7853|63493b|1980|f|p
I Kissed a Girl|Katy Perry|3169173|db87ff70ee9b6a04b2623ff660dfcd60|f5cab5|24aac9|2008|w|k
Roxanne|The Police|2525877|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1978|w|
Le chanteur|Daniel Balavoine|886301|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1978|f|
Reggae Night|Jimmy Cliff|831295|a44cfa1bba8393056c6c61b853ecbd68|d79136|895030|1983|w|pt
Ce rêve bleu|Aladdin|668944982|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1992|f|ac
Bad Guy|Billie Eilish|655095912|6630083f454d48eadb6a9b53f035d734|c1b7aa|212121|2019|w|
Treasure|Bruno Mars|62724017|2ae8e9f1714cc6cc9393f7873008f45c|dbd2bf|a73335|2013|w|dp
San Francisco|Maxime Le Forestier|2439440|9e8e7fe0dd503d78e3eb7ca7ba47aff9|d7c964|ed4e7d|1972|f|
Relax, Take It Easy|MIKA|2333803305|7cf3e707512783482e1303662e2da9ea|eb593a|edc149|2007|w|
Coco câline|Julien Doré|132479804|a587dce212f2d74edeecbb40a6f4fc32|e0e0e0|645c4f|2016|f|
One Dance|Drake|124603270|56bdb7a86a27fadb96332c0c8f1b8e81|3e4a51|909a9e|2016|w|tu
Shake It Off|Taylor Swift|602092492|6fe02cbee254ce7e9f06ae864c09cdba|cdbfa4|373737|2014|w|p
Un autre monde|Téléphone|3135726|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421|1984|f|gp
L’été indien|Joe Dassin|561683|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1975|f|bt
Diamonds|Rihanna|60978718|a1b2457fcd12bb9ed5488e4bbd01ec25|6d6d6d|2b2b2b|2012|w|b
Careless Whisper|George Michael|14525086|bb61a054494a99eba6467d8364e3380c|ddca28|aa3e3a|1984|w|b
Believe|Cher|786717|af263778ad6ef2f3f5be381292ed02a8|c0ccd0|859d9a|1998|w|
Riptide|Vance Joy|83841464|d3f67e81d134e4036fd2e68a062210c4|afa69b|eeebd3|2014|w|k
La quête|Orelsan|1544258312|974e863966461c44768f0732752695c9|287390|a1201b|2022|f|r
The Rhythm of the Night|Corona|3685508042|6b5cf267b24b6bceed2179226cef1d0d|18e847|d42b1a|1994|w|ep
Pump It|Black Eyed Peas|7375556|595ae492a34647054ea30d805096d5b5|6e0d0b|de833f|2005|w|ptu
Maria Maria|Santana|82241406|929132f50492c7acfab23b32722f4537|b23736|31417e|2000|w|l
Livin’ on a Prayer|Bon Jovi|538660022|1f0365311a9d03c267f175e0ef79f40c|df8691|515558|1987|w|kp
You’re the One That I Want|John Travolta et Olivia Newton-John|781563062|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|c
Joe le taxi|Vanessa Paradis|2202840|54f063f0537cdf9243e752814f9a1aef|b57d41|5a5335|1987|f|p
Pour un flirt|Michel Delpech|1572095|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed|1971|f|p
Another One Bites the Dust|Queen|4092324041|156c197582a4d4b40e17d72b79d3df62|908e8f|272626|1981|w|dk
(I Can’t Get No) Satisfaction|The Rolling Stones|7677778|0d3be6936cd5a5e81db72f04ed75e4fb|4d7296|28423f|1965|w|kp
This Is What You Came For|Calvin Harris et Rihanna|123883254|b8af7ff13a47e2775307299843da9b36|1431cb|0c1a6f|2016|w|e
Les mots bleus|Christophe|3783163382|b4269c36b32148e17a73fa57cdc9b7b3|af2a24|e0846d|1975|f|b
Tainted Love|Soft Cell|4255662|660486f6e1608ec943634fdfece3cd9e|efdb61|9f9378|1981|w|
Manhattan-Kaboul|Renaud et Axelle Red|624630922|13cfd6d90bd4705e344bf8d4abc87868|883a1d|f3d188|2002|f|
Ramenez la coupe à la maison|Vegedream|529239981|8207722d3dfa1b233edffcf6e6a4da0a|1655df|6296ee|2018|f|p
Gangnam Style|PSY|60726278|45e4493fcc15997085491debddcf049e|dccd16|baaf91|2012|w|p
On se connaît|Youssoupha et Ayna|62766452|d9130e55513f5f4bf08e0cab748e819e|e0e0e0|303030|2012|f|r
Fever|Dua Lipa et Angèle|1120361182|d2b744e8064d058756d0d84ebdbe2025|b13737|e5ad8d|2020|f|e
Can’t Get You Out of My Head|Kylie Minogue|3138703|b9c59c53c8b8a65c7bb5f44ba1e52e93|deb29b|796769|2001|w|p
Angela|Saïan Supa Crew|3135183|5d7e7bb5a37d485cf1783f349d74fdf5|e8c018|184b8f|2000|f|r
Temperature|Sean Paul|662729|b752ca9e808105c3455a95ef13583dcc|232726|6c695e|2006|w|t
Lush Life|Zara Larsson|144389048|e455cf3385d0cbff0259bf37392fe590|557282|c79876|2016|w|t
Elle te rend dingue (Poom Poom Short)|Nuttea|80722278|af449ceacf5f38973c53a5f39b7fee86|774e35|a79683|2001|f|
Party Rock Anthem|LMFAO|12660659|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f|2011|w|p
En apesanteur|Calogero|132629150|91de997e6603ab936f999414be5412c2|8d6540|352a18|2002|f|bg
Blurred Lines|Robin Thicke|70335406|3479d5d0a070eae22f7b67ddb715f49e|0c767d|182640|2013|w|t
Sous l’océan|La Petite Sirène|84363855|b1b6f5405c01e9da693b2163b541e0b5|ca3820|1173ab|1990|f|a
Le chasseur (Les oies sauvages)|Michel Delpech|1572082|02157047ccf4fe68b5ffb08cdf590789|89b6c4|d4eaed|1974|f|
Miami|Will Smith|626419|e06e37cd6c0b10dde07ff71b4a95fc2a|de6438|0f6b9c|1998|w|u
Family Affair|Mary J. Blige|1161679|a3939a5b62df412e83d898dfd85035c9|7d5534|d5eed2|2001|w|s
Here Comes the Hotstepper|Ini Kamoze|13211888|1a194bb4bb562b6be0b8224edbfb5620|c88662|825040|1995|w|p
Where Is the Love?|Black Eyed Peas|1697351967|0e4b70f9985801a0acbcef1782bd18eb|5693a1|1d4d5b|2003|w|s
Me gustas tú|Manu Chao|71608366|8453da83592b1ce09febf8af0e7751b8|e8d919|64bbde|2001|w|l
Oops!… I Did It Again|Britney Spears|13142617|2ee378abaa92e28306850b4b0efe2f03|91672c|caa477|2000|w|
Jeune et con|Saez|984398|0456d57d222d16808da3c59d2dad98b2|2e588d|17213c|1999|f|g
Gravé dans la roche|Sniper|15044236|83bc8101edb3554b2e2a284b87005d57|afa776|212121|2003|f|r
Petit génie|Jungeli|2527530731|e29532646a0283b143714e13c22686d2|3e92ea|d9d716|2023|f|
Cosmo|Soprano|576822202|61a126ecfaebe0a924e4c894928e0583|e0e0e0|564c19|2014|f|r
La goffa Lolita|Vincè la petite culotte|1619126272|6e3214fd0a8e8dbbf1062cb0084fe5bd|2496d3|f4bb93|2022|f|
Without Me|Eminem|916424|ec3c8ed67427064c70f67e5815b74cef|6c0d10|a85021|2002|w|bu
Con calma|Daddy Yankee et Snow|619949882|25a6edea15aa8e093b90773ac06ceeaa|da1635|ed4f7f|2019|w|lt
All of Me|John Legend|70079770|e9a170ca0ae06918f9baa6cb109fb321|932324|c3b2b2|2014|w|bs
C’est beau la bourgeoisie|Discobitch|1136200|0d2931097f2d7fb3296700cdabcaa4a5|cf2f30|6c0f1a|2008|f|e
Watermelon Sugar|Harry Styles|830336922|346c524c15ecccbc4a8a78e8972a352c|d28186|2cb3d0|2020|w|t
Genie in a Bottle|Christina Aguilera|13131681|92905e4be8c6f1c49a4796c96f3b1c26|c52a2c|e5bfad|1999|w|
Cette année-là|Claude François|743689|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e|1976|f|dp
Plus près des étoiles|Gold|90759887|858364a52c3d004ecf719dd7e63fc787|1372a9|eae930|1984|f|g
Moi… Lolita|Alizée|506372122|4e7ac0be67df8ee745ff4a0aedf23d4d|f06478|dfe7da|2000|f|
We Found Love|Rihanna et Calvin Harris|14525574|5199f89d5113a83b5086463d5d0c9415|e4e3dd|24211e|2011|w|
Titanium|David Guetta et Sia|3278397841|f422ad9aa7df4eb55291fcfe09381900|3272ab|081a55|2012|f|p
Dynamite|Taio Cruz|7063920|093915a9a544193d2bcaa78287cee34d|e8be50|7a5833|2010|w|
Belle|Garou, Daniel Lavoie et Patrick Fiori|226758|f6968c5a9ce61c8543c5d68e7c6e44e9|e9ae1e|d02615|1998|f|b
Fallin’|Alicia Keys|959183|d83318951e3899a096ed96c6fd422032|3b3139|b37c62|2001|w|s
We Will Rock You|Queen|4092312801|7a423dd31a478954f492c560ae90559d|627548|c8b6a3|1977|w|k
Anissa|Wejdene|926691372|0a89327926f848b2249c72b234567a87|d89069|906449|2020|f|
Torn|Natalie Imbruglia|992131|62f49979daf12319e406af9389e9c487|da8a6a|6b9390|1997|w|
À nos souvenirs|Trois Cafés Gourmands|4184553182|e7e334d62076d6f9f9d59b8341b61660|e4de32|d11a70|2018|f|
Maniac|Michael Sembello|540168502|bfa5c96e4b7da2e78247ed2ee56d6d1a|a89878|27241b|1983|w|cp
Sultans of Swing|Dire Straits|85047166|38b20806fe42f44253eccb0cdec2dbc3|e8c51c|131650|1979|w|k
Beggin’|Måneskin|437046332|355a389b0f2d8766e66fb17e0f9dee01|d56776|7e8c91|2021|w|
melodrama|Disiz|3558373981|f2d340d41d5612ed3d875e64c300c732|3e4a91|b5cbf3|2025|f|r
Faded|Alan Walker|140295501|e50540d7f752c93e0695ebae272be0c3|cbdfe0|8a9e8d|2016|w|e
Murder on the Dancefloor|Sophie Ellis-Bextor|2565732242|85cf9a07699998c3fe7e231016c2cfb7|e1d2bb|af7f70|2002|w|cdp
Just Can’t Get Enough|Depeche Mode|68513610|55972109f7c4049deb78402a94ee3b7b|d1d1d0|4e4f65|1981|w|k
Sunset Lover|Petit Biscuit|124262674|e3390ef01b24150b70763cd1d1f7c628|d6e8e9|be4546|2016|w|e
La lettre|Renan Luce|2961345|fc9e3d4b549cd512300576b5c9b094a5|2b3235|858d93|2006|f|
Lemon Tree|Fools Garden|3750996632|31e10efa1be6cda1f97a17b94175f79b|f0ebaa|998953|1996|w|t
Come|Jain|109176400|cc09c2457ce3e1adc3a7a23f93440e59|e7b03b|edc49b|2016|f|
Come and Get Your Love|Redbone|392284592|1a4229718dd780601754c5d79f612bc4|b2231d|ca7166|1974|w|k
Siffler sur la colline|Joe Dassin|561690|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1968|f|t
Bye Bye Bye|*NSYNC|71183268|837cf68ff30caee15c9f2b9083229588|cf7a43|77402a|2000|w|
On s’attache|Christophe Maé|790933|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f|2007|f|
Men in Black|Will Smith|626417|e06e37cd6c0b10dde07ff71b4a95fc2a|db663b|0f6a9b|1997|w|c
Aline|Christophe|3783107532|a568ba9fe33f078e2633000c55ba2965|9b4d2c|ddb28c|1965|f|b
Price Tag|Jessie J|1116822242|887f5a609bafc8cf2983953a16428a56|c8231f|6a0b15|2011|w|
La camisa negra|Juanes|2445182|bc18d0485a31275ee268f85b655b4e5b|db692a|f1b172|2005|w|lt
Hey Sexy Lady|Shaggy|502768092|9c18477c3e9664358dd01144038d35f6|55aadc|d06e4c|2003|w|
Le pénitencier|Johnny Hallyday|2329884|4e0da18c2c62b11ca5eb58db536158a0|eb8c38|9a3b26|1964|f|
I’m Yours|Jason Mraz|2686140|14afa8e767482283a4bd57ceae31eb80|e0e0e0|8a8a8a|2008|w|
Les corons|Pierre Bachelet|100936224|fb7911f824834b22a80205bf2c63f5a5|52728e|d4cb50|1982|f|p
Toi + moi|Grégoire|14338038|151c574d77a675b2a2911716fd1e3adb|dee1e3|323535|2008|f|
Le vent nous portera|Noir Désir|14352333|5291da37fe7d88caa8f7b80c08a3ee0c|4c4d52|e1e1e0|2001|f|g
Pookie|Aya Nakamura|576851252|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|082556|2019|f|t
DtMF|Bad Bunny|3171003131|d98eaccfbb945bdf68241d6de7fe6a49|73704b|172c1d|2025|w|l
All That She Wants|Ace of Base|93851020|cbd01c1f0b97725e2e069f579a0020f8|73c623|f2e5ad|1993|w|
Still D.R.E.|Dr. Dre et Snoop Dogg|128743581|0d9a24d054cbc5ab11843beed9f1422b|212121|9d9d9d|1999|w|u
In da Club|50 Cent|145429536|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76|2003|w|u
Unforgettable|French Montana|382428781|b9b0f5d741397596eefe0c1db4c5aea1|e3874a|92572e|2017|w|u
Livin’ la Vida Loca|Ricky Martin|13704591|f8e6944a9665236019347784149ce7c9|cc8c64|302623|1999|w|klt
Foule sentimentale|Alain Souchon|3132726|beca67efc4b98663f08e2a3cf4d5c137|cbc065|2293d0|1994|f|
Cry Me a River|Justin Timberlake|969494|7cba368fa8466d72d149264577cb19d7|676d85|3f362d|2003|w|
It Wasn’t Me|Shaggy|620264642|2b15725d7e8a0afa0ac641b676962eae|cf6f51|f2e6cf|2001|w|t
Sorry|Justin Bieber|112662366|340283aafac320864b207c420124ee46|706e6c|222120|2015|w|
Pepas|Farruko|1411181832|1b88acc901e3beff139b5b4eea025802|e8d618|e78975|2021|w|l
With or Without You|U2|347363311|76c4322b0ea4ab5ed1e3a9f7d3208e28|b1ab7f|7c6d53|1987|w|k
Believer|Imagine Dragons|528330441|247b228179aea3b083eef43522b78b45|dbbb32|1b3743|2017|w|
Sunny|Boney M.|3409416781|2f9d308bc7fe29c52a370c4c402b6bfd|5bc29d|f6c7a6|1976|w|t
LA FAMA|Rosalía|1685337397|c9f9dbb45882f60cdcd4d66953aeaed7|d22b2d|d5907b|2022|w|
Le bilan|Nèg’ Marrons|895161|8598a87be127cb19e4f22d2ed97532d2|863140|2b1929|1999|f|r
Ça plane pour moi|Plastic Bertrand|12216125|00abf5ccea361c45a212e73773f7c309|e3bc17|7d5cb1|1977|f|gp
Garçon|Koxie|593714432|42a1c5999e0ff33655054ee3e7e21dc9|d81820|f2a9ca|2007|f|
I Love Rock ’N Roll|Joan Jett and the Blackhearts|3795205892|3d45a67137b3e6e76b4234471a7ff0b6|af4070|678eb1|1982|w|k
Danza Kuduro|Don Omar et Lucenzo|7600267|f3471043a09592cd5ce090a4fd68f282|a2876c|564234|2015|w|lt
Bye bye|Ménélik|955752|0836705d6c692af1e32f9cac2299b6f7|9dbed5|417483|1998|f|r
Soleil Bleu|Bleu Soleil|3278913111|816c68eb4c2eb99b5fd5a15843d57c19|81cbf2|f9c7eb|2025|f|
Ciel|Gims|3045169941|44085ed4a534386f2baef3fac0c4333d|4d6c76|84a1a7|2025|f|r
Hot Stuff|Donna Summer|1175278|7a12167b523c2e11a650b1582314af82|37262e|7c6a74|1979|w|dps
On the Floor|Jennifer Lopez et Pitbull|10496671|91a0ad607c0ed67831326f055f66afdf|0e3c5e|80a7bd|2011|w|p
La maladie d’amour|Michel Sardou|1086370|a1902bc0ac20438c8d248ecadda6a018|d69f73|74674a|1973|f|b
Blame It on the Boogie|The Jacksons|72208034|214904421d220289b042486d9c5594bc|dfbd8b|a75654|1978|w|dps
Oh, Pretty Woman|Roy Orbison|78033230|057141cf6b44141b44cbda46b2d38a10|6e403a|29636f|1964|w|c
Santiano|Hugues Aufray|2235136|06ddd13c5a7e1be4f9168b66e4e7b01a|496b82|bbb6ac|1961|f|
Le temps est bon|Bon Entendeur et Isabelle Pierre|532589062|91a0814b55c7d9d89dcf20840cf0fda2|e0e0e0|3e3f3c|2017|f|
Saga Africa|Yannick Noah|897928|34813c596fb65ee57bf708d905b30c2c|dde4e2|9fabaa|1991|f|t
Rolling in the Deep|Adele|1174602992|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2011|w|
Face à la mer|Calogero et Passi|132629130|fbecebeb55edda6227dc099e2d1648c2|242625|6f6f6f|2004|f|g
Et c’est parti…|Nadiya|605895|1abd96d64e781e4d74fbc4f9138abc8c|e28f64|e7d3be|2004|f|
All I Want for Christmas Is You|Mariah Carey|62710442|60d8f7635ead9b3c5e571aec47a8c73e|a61e2c|b57c77|1995|w|
L’hymne de nos campagnes|Tryo|142797438|cf9af673da41ca5f159fc06b46f9d330|a18566|d2af25|1995|f|g
Bad Romance|Lady Gaga|4601933|113b8636fb6571bd9d6a50a5fe9b37ff|932a29|c27b76|2009|w|p
Façon Sex|Tribal King|561630982|24fb6537bc68480b18cf54d83138ae07|236689|90643f|2006|f|e
Creep|Radiohead|138547415|1dd56fd8824492e1a5106c99a00a85ec|e6a917|9b621e|1996|w|bk
Party in the U.S.A.|Miley Cyrus|24957851|c37ba489136a1db731c47d7603a11e14|7b6690|6b4331|2009|w|
Paris-Seychelles|Julien Doré|70785260|b4b1caef7426c5f7c240c5dc8976cb8a|9c8a73|5f4e43|2013|f|
Qui est l’exemple ?|Rohff et Kayliah|3097549|43fe968a6110a9cdd11c880ad2be42f3|301e12|bd8466|2001|f|r
I Want to Break Free|Queen|4092335521|e292eacc66bc3c9cd174a20db4c36531|615145|a38b83|1984|w|k
P.I.M.P.|50 Cent|790492162|1b616426753ee11fc371e288074bdfbc|4e4e4e|e2e2df|2003|w|u
Confidence pour confidence|Jean Schultheis|82603736|aebd524f0a28a83551fbc7b2a16b88f4|d91f17|4665a8|1981|f|
Starships|Nicki Minaj|28852751|3de7484240aaf23e129662c5914707df|cc713f|e5b489|2012|w|u
abcdefu|GAYLE|1437070342|137883cc0d312240318d61a1b005846f|ccc8be|8d8b81|2022|w|
The Passenger|Iggy Pop|3121463|2a84ce055806af659cafc43e1913f08d|d5cbbf|7f6c5a|1977|w|k
Sans contrefaçon|Mylène Farmer|1989122397|d1ebcdec1b47b64881112bb50cc8c0f4|82694b|d1ac72|1987|f|
99 Luftballons|Nena|3786206112|568fa4197d547efe4c6aec1c087ab57b|29b8e9|c53d50|1984|w|
Ouragan|Stéphanie|745829972|b6e51fb407199d5626f76fdfe799a655|db1636|d56877|1986|f|
Streets of Philadelphia|Bruce Springsteen|552942362|400cd2df4bc4d7019b3d6e0e24ef9087|bc4838|e48675|1994|w|ck
Nightcall|Kavinsky|2992806421|c95fdb7a15907c0c2d4e2ee999beeb05|0c4a7a|1ea9db|2012|f|ce
Angela|Hatik|3713170282|6cb47f8b92550a9bd57d48df7bddcd25|171f2c|62646c|2020|f|r
Die|Gazo|1798370057|2bcbcb5b54085e978f3c7f7f34a80c1f|be9f86|552e1b|2022|f|r
Hakuna Matata|Le Roi lion|3117861|800bb546d0f86e60bccdb093b8664f6c|e56931|ba1228|1994|f|am
Double je|Christophe Willem|551700|508a9643ad2b741a5f566b805670d27e|29445c|af9882|2007|f|
Tu ne m’as pas laissé le temps|David Hallyday|922236|50f9fb61c4c1e7648d5185b02a13dbd7|caa956|8f6730|1999|f|
Il est cinq heures, Paris s’éveille|Jacques Dutronc|540432|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1968|f|
Heart of Glass|Blondie|418231512|040aa7c539264730521db562c24bf414|d18070|962c31|1979|w|d
Dernière danse|Indila|74427067|6efb3506ac68e18e23d8f62d8b38ebfb|8f8e95|40373a|2014|f|
Formidable|Stromae|67929419|b1d00f9aaf288ee97abda56dc1ecb73f|d7ad93|427493|2013|f|
Elle préfère l’amour en mer|Philippe Lavil|1132240|43142347b1c68dd574e61864f039ddd0|3592bf|39595d|1985|f|
Be My Lover|La Bouche|4096754|02f880e927fe2d0ea5c5c234ef0bd050|be7d51|5f2b1c|1996|w|
Around the World|Daft Punk|3129775|b870579c8650cd59b1cce656dde2ef17|ce3135|612627|1997|f|ep
Du côté de chez Swann|Dave|3923695591|86dc9f84c1216e8454a83662d1f4009e|cbae63|e0dcce|1975|f|
Stay|The Kid Laroi et Justin Bieber|1425844092|dd6fe7fa9267185c4b835bd4f155d1d2|1d99aa|164f5a|2021|w|
Casanova|Soolking|2352206125|1e5e094f83b30af22336998863538268|eb8233|7b411a|2023|f|r
Femme que j’aime|Jean-Luc Lahaye|1207950292|44f8cd55ef988d5e4380571057146914|c27813|6a2f0b|1982|f|
Marly-Gomont|Kamini|105966812|f90cf9ecf503d07eb8b09bdbfd12a36b|524946|bab171|2006|f|r
Le bleu lumière|Vaiana|136864432|bbfc55c19870c019149e51710843196e|479acb|0f5b97|2016|f|a
Beautiful Girls|Sean Kingston|13705276|36694a91ac30b4e08d09bb2d505cf49f|a48369|634c3b|2007|w|u
Je suis ton ami|Toy Story|3697445112|d4b484cdb01f8d54b545a021c3b9af21|1169a8|aa4e31|1996|f|am
Pon de Replay|Rihanna|2953166|7324007a556009d008075eeb32157c16|cb8650|703e23|2005|w|s
Three Little Birds|Bob Marley|530300641|c43e3b1d83e0107dfff7e4238096fe5b|ca884f|674839|1977|w|t
Sensualité|Axelle Red|811201692|5bf3caa3083242557f0e93c1ced631d6|345a74|a05d42|1993|f|t
Boys Don’t Cry|The Cure|409670252|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1980|w|k
Bazardée|KeBlack|136127850|03c547efd8e24dbaf45eaa0ee38f45bd|c0b4a4|72685b|2016|f|
New York avec toi|Téléphone|3256016|543a5148793a178584c4797d0a18e3d0|e9dc21|ac452c|1984|f|gp
Counting Stars|OneRepublic|65759979|75cbabada297707bac115ea3a1d50bb5|aa5241|5393b1|2013|w|
Crank That (Soulja Boy)|Soulja Boy|909969|f2b7c4addb7cb436493db455db8e8fb3|2566e7|c0cceb|2007|w|u
Never Gonna Give You Up|Rick Astley|3786363472|1fcfca61ca4e05027612a1af865b2e03|326583|edc59a|1987|w|p
Houdini|Dua Lipa|2525537871|12c05200e9097af48e0ad4fc259cee25|b88056|e6e6db|2024|w|p
Smooth Operator|Sade|10686127|e2fd836cedf9336dc5c725dc3c4df5e0|d2aea3|7c595a|1985|w|s
Résiste|France Gall|46307001|c8d29ebe164252a86c614c9bf2e9f69d|a52326|c17959|1981|f|p
Lady Marmalade|Christina Aguilera, Lil’ Kim, Mýa et Pink|885588282|2f0cf5fd3c27669300a3227721aad4b7|611f31|ba4826|2001|w|cd
Couleur menthe à l’eau|Eddy Mitchell|502755302|1b46412159d5c036a730c0974b00604f|9c462a|db8c71|1980|f|g
Summer|Calvin Harris|88936747|a72e5db10e9168cd6f5065fbe750cdbb|79a7be|30353d|2014|w|et
Sweet Home Alabama|Lynyrd Skynyrd|24949681|cb4c2efc2d1f2877ae6457d1feddc31b|debe2e|f4e0a0|1974|w|
Vogue|Madonna|723903|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d|1990|w|p
Uptown Girl|Billy Joel|1025659|fa5a6fc95f4adfb8784dcd719422c26e|a1883e|252927|1983|w|
Hold the Line|Toto|1078779|18a61113ea28b3261a97c6ca167f00ba|112737|cd9b5b|1979|w|
Hélène|Roch Voisine|602705|c3d7a8465d519c8a6335eb7061d7f552|d26e4f|7d4b3e|1989|f|
1er Gaou|Magic System|431338152|188af5855866170c4f393a5cb375356a|883218|be7849|2002|w|
Celebration|Kool & The Gang|95873824|9953aecd3b6bad65f5b0acf711316fdd|e16257|536495|1981|w|dps
Superstition|Stevie Wonder|596034702|dc11aaf0240dbaf1548639e1c5df8db8|e8c51b|4e7194|1973|w|dps
Fade Up|Zeg P, Hamza et SCH|1797023467|93f0bdda9bbdc9e89e68ae8272e43dfe|d0dded|8a96b2|2023|f|r
Let Me Love You|DJ Snake et Justin Bieber|129632340|6a52e1bbddc750c996a66b0ccfa4370c|dfb776|add1db|2016|w|e
Encore et encore|Francis Cabrel|72064788|a382cb24da890f248c9da15ddc717378|d8c25c|806a42|1985|f|
I Want You Back|The Jackson 5|4188287|6097a6304e58084181a2419595d88945|90634f|db956c|1969|w|s
Take My Breath Away|Berlin|7675055|021a1143e9f19493379b8cf01fa1c7c5|501322|ce8d74|1986|w|bc
Hung Up|Madonna|679217|8e499d7b0e9be5b77eb6c2697e179fe3|b34a28|af4b85|2005|w|p
Bailando|Enrique Iglesias|765849012|0d279a6951118f211a9248ce49b95751|9f9883|675f49|2014|w|lt
Pumped Up Kicks|Foster the People|15546830|fc73624907c40d356ca26152754cef43|ac954f|bfbeb8|2011|w|k
Dégaine|Aya Nakamura et Damso|1674442347|03058788e9cde8c0cb1a12b5b4cedbb5|d61518|79211c|2022|f|
Tonton du bled|113|3217059461|f10f199287e09ec4a23cfc701eb73a35|d52222|ebd230|2000|f|r
Bruxelles je t’aime|Angèle|1573406502|489741df6a97079ffb929c7c7cb9279a|366c8d|d8a87f|2021|f|
PARISIENNE|Gims|3484365861|27172f7b9fc3dfaf4e875cec800d31ef|4c0a07|cbaf3d|2025|f|r
Back in Black|AC/DC|92720046|41041b14873956eff0459c8ea2c296a8|1d2623|464b4a|1980|w|k
Tout va bien|Alonzo, Ninho et Naps|1738308487|444dfc082c5570458c36f0268b5a206e|0a1765|aaaaae|2022|f|r
Take Me to Church|Hozier|72690686|cb0765162a497d07e13a22dfa22f1dfa|77563d|d2cbc4|2014|w|bk
Femme libérée|Cookie Dingler|3423597961|e80a4d8985a98e626b78842d3088912f|ec9b3e|526bac|1984|f|pt
Elle est bonne sa mère|Vegedream|687546992|89bf1da5f9e10e29cca2ddcf5cbf6ad6|e16816|101d49|2018|f|r
Bitter Sweet Symphony|The Verve|398570642|ecc7727e897198892b98e7c019fba45f|5d6038|bcb286|1997|w|ck
Killing in the Name|Rage Against the Machine|62082829|73a4d0cb2f3ec27583b9e0bc724b50c7|606060|212121|1992|w|k
Djomb|Bosh|943928002|65668063a49b109fb2e015aab0ab77fd|473b30|928780|2020|f|r
Ma liberté de penser|Florent Pagny|983377|e57bf51ca7376640301a5e1b391f3e2b|eacc2d|104775|2003|f|
Don’t Stop ’Til You Get Enough|Michael Jackson|15586296|9a1084ee1062fd9cd8dbeb1a8978351d|b2806c|70a9b0|1979|w|dps
Despechá|Rosalía|1841999507|b805ed7967bdc65386883cc3790459e7|2c9ddc|d58b77|2022|w|
Imagine|Carbonne|2767945501|fc62d409f817e06e5b2ec4c7b7a4240a|c8b8af|603b23|2024|f|b
Surfin’ U.S.A.|The Beach Boys|3091966|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1963|w|kt
I’m Still Standing|Elton John|1171163|3f099560bed3f4813a8bf71e203cd3f0|e0e0e0|9c856b|1983|w|
La même|Maître Gims et Vianney|469896122|2961cd96b5b36afbc7916712b525b01d|eae0bc|6c665c|2018|f|r
L’aigle noir|Barbara|125538466|fe65592f7f5d76d6e4a13e43e3422d8d|7e8b8f|e7c8b6|1970|f|
Déjeuner en paix|Stephan Eicher|1137595|08a0a3532b40ddbe82104c80133910b2|262824|e5e4dc|1991|f|
Call on Me|Eric Prydz|144203048|ce80c534bdbeee331434c60ad6c5cad3|ebe335|b58041|2004|w|ep
Toutes les femmes de ta vie|L5|2295226|7250bdb241cd05ba9ad5e162515de4e3|a55a4b|e1b3aa|2001|f|
Jump|Van Halen|97098410|0649448bcdeeeb48c25edc0e83653711|dab198|b5d6e4|1983|w|kp
L’envie|Johnny Hallyday|2178582|585c7655d5d90916712938f9959a02e2|c28558|3f7579|1986|f|p
Give Me Everything|Pitbull et Ne-Yo|12270340|507351fd7b00a3bafb8b1a9d64793b4c|2a4a7a|6b9dc5|2011|w|p
Two Princes|Spin Doctors|831294|31be78823ba1adb26ed8012f4ad2db77|755053|ab898e|1993|w|
Solaar pleure|MC Solaar|15003613|5f83ebaa565fbdf064debe4dd484fbab|836a52|322e24|2001|f|r
Angie|The Rolling Stones|2124880|8ec39c97a5fd77144962bc6a8c2451d3|c5392c|ead199|1973|w|k
Sexy Bitch|David Guetta et Akon|41594361|40545fd9de924057fb34cc5d3fbb49f3|bf397f|612445|2009|w|ep
If I Ain’t Got You|Alicia Keys|629466|cef30c1c2a5a63c773d26d56049c81e5|845a38|c2a086|2004|w|bs
Ma préférence|Julien Clerc|3105622|b1784ced82acbd6956f69239e2836f6f|dcbb90|bb7b4e|1978|f|
Flashdance… What a Feeling|Irene Cara|3413905571|4f48976de8ccc51e2906ee4c6ac61b8d|8a445d|bf9ba6|1983|w|c
Something Just Like This|The Chainsmokers et Coldplay|142706538|2ae6c01a51296a7ec6d89c96a4fac32c|1b3848|6c706e|2017|w|ek
Call Me|Blondie|3121749|12dffbecbedd1c532b9b27049bb44d35|f4959f|2a224d|1980|w|ck
Est-ce que tu m’aimes ?|Maître Gims|106095086|a3878ba440ebc7e2d74c9454bfa21405|6a6063|221f23|2015|f|r
Californication|Red Hot Chili Peppers|774278|5e61e8290a4d1d64ca58920656c9602d|1594d0|c83f22|1999|w|k
Ain’t No Sunshine|Bill Withers|2312047|0a582ace7dda823714f8eaaa74ab9505|8f6445|bca281|1971|w|s
You’re The First, The Last, My Everything|Barry White|537995772|04006fbbc4dda9cb6990b24a7f0428f8|8e8f93|313133|1974|w|d
Levels|Avicii|26614701|923abcb155f364027c96b7ae9ad201a2|d9151e|e0e0e0|2012|w|p
Trois nuits par semaine|Indochine|1132215|edb5390d290e09baafdd6efba6173b6e|ae5450|385882|1985|f|gp
Don’t Speak|No Doubt|24246391|97b81fddd1fa280adb7ebc41c5a255e6|b0b3b4|252726|1997|w|
Un homme debout|Claudio Capéo|3074159531|a5382f49a4b6c29498b349858c1de72c|cd9f80|955b49|2016|f|b
Gettin’ Jiggy wit It|Will Smith|626418|e06e37cd6c0b10dde07ff71b4a95fc2a|dd6539|0f6a9b|1998|w|u
Fallait pas|Marwa Loud|453659122|7414b26f341bc07c860c9d05f39d6850|892828|ae8d86|2018|f|
Lambada|Kaoma|309174|fd4d708dc127726804135ff1b80b7a73|d4cd15|ea5d2a|1989|w|lt
Cotton Eye Joe|Rednex|674051382|1597ecd663188fcd67306b3c6440a55b|841518|aa807f|1995|w|ep
Who’s That Girl?|Eve|1089860|e6fbd16f5088fc0d10f88b4bcd498002|db1617|6b0b0b|2001|f|
Stairway to Heaven|Led Zeppelin|111628786|2047754dc07232def42ec26a9a854544|b0a8a0|786b62|1971|w|k
Le Freak|Chic|72060062|9c44d9af981048f20672aaccdc45d489|ead92c|a4883e|1979|w|dps
Back to Black|Amy Winehouse|2176856|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d|2007|w|s
Antisocial|Trust|606908|6c818613f96c9eac7fb562e4c7070580|bb7d32|423111|1980|f|gp
Tout le bonheur du monde|Sinsemilia|1096654652|baebaca1909e5e9cc85c54c123791c0e|eba93f|b55218|2005|f|g
Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John|99360002|0fc1a267e695932c7d85b9223e6cc1d0|567477|2b2f34|1995|w|
Hey Joe|Jimi Hendrix|4969003|b83888148da4c3978b9c3870d8cb3166|d9ce1b|7e324d|1966|w|
Somebody That I Used to Know|Gotye|119615552|99447608a95fbc873fcd69c553e88e10|f5e8cc|d3751e|2012|w|k
The Ketchup Song|Las Ketchup|476739472|be45674dc35c8f974a934dc3779c7b59|c73a32|2f9e53|2002|w|lt
Du ferme|La Fouine|2905439|0d14d0ab4d0c45032a98f19acbd5c822|be1a2f|600918|2009|f|r
The Logical Song|Supertramp|2503274|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1979|w|k
Crazy|Gnarls Barkley|2752209141|c01d623e7189b170cf5d7af2643105cb|daccb0|c6a549|2006|w|k
J’ai encore rêvé d’elle|Il était une fois|17099424|55011014574cff680bc81b73c04c9de1|6d8cba|6e5756|1975|f|
I Know What You Want|Busta Rhymes|13202000|ccd5b32450399ff834c7064397c242da|ecb03d|8a5c40|2003|w|u
Duele el corazón|Enrique Iglesias et Wisin|123103236|da52a3f89aee0c921f2e4a8316c8567f|e0e0e0|393939|2016|w|kl
7 Days|Craig David|143169102|2ea24270d49242d3a3f7edaf30d9989e|a75a31|d89a64|2000|w|
Don’t Stop Believin’|Journey|625643|b4ec4a1a920d792dd7d8d15dc29f0a39|1f538d|292142|1982|w|k
Jour meilleur|Orelsan|1544258382|974e863966461c44768f0732752695c9|287390|a1201b|2021|f|r
Let’s Get Loud|Jennifer Lopez|15475937|e9e59d8b00661ff2971cf7e62e1d780c|9f442c|dfcdb4|2000|w|lp
Je suis malade|Serge Lama|2326603|0ac07129d8b1bf4fea55edc63c039d59|d81d15|490807|1973|f|b
Prince Ali|Aladdin|668944972|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1993|f|am
Live Is Life|Opus|15379465|1527e77042961337a5861ad9d82e27a2|cc2442|c6777e|1984|w|k
Born in the U.S.A.|Bruce Springsteen|15586213|106f651bf559796879b90e83c50b3e96|9d1f30|e5d2c6|1984|w|k
Toutes les nuits|Colonel Reyel|14490158|de6406412627b1ff40aedbb893d9aa25|d6b993|56717e|2011|f|
Let It Be|The Beatles|116348656|fcf05300b7c17ec77a6d01028a4bef61|db9978|b05041|1970|w|bk
Comme un homme|Mulan|85268734|8ad5a3b9a3d847b7e40d6b76b17076a4|ce1822|5c2215|1998|f|ac
Le banana split|Lio|2417394|8d8284d892ea576f7abf43e14becff55|5214c9|e47217|1980|f|
Man! I Feel Like A Woman!|Shania Twain|731732392|f8d3b60f0f8bd40daa41935b21896d96|c89771|5e3c1d|1999|w|
Don’t Cha|The Pussycat Dolls|646310912|a9577860796c972d60ff5c5840c93272|b28262|ebacc4|2005|w|
Starboy|The Weeknd|136889400|134778e4c4f19ea71c82408300925a9a|d5153a|dbb316|2016|w|s
U Can’t Touch This|MC Hammer|3136389|18bc1a407224067b1a400be8e86aec89|ce6d62|23201f|1990|w|u
Calma|Pedro Capó|562886212|c7fff2082621c6f4c6a183f3955d617b|f0f27c|ea5b2b|2019|w|l
We Are Family|Sister Sledge|846327|b384580ff1e772c40db28546a9811d32|b65031|e9b31d|1979|w|dp
Day ’N’ Nite|Kid Cudi|929199652|a396be85f19dce1c8dcbfd373e478c8d|ab2a3e|e9dcd7|2009|w|
Clic clic pan pan|Yanns|1570993672|6e32bc1132c8e4ce6d5d125ddb83a9f9|c81423|282525|2020|f|rp
Tous les cris les S.O.S.|Daniel Balavoine|886347|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1985|f|
The Real Slim Shady|Eminem|1109737|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2000|w|u
Ta marinière|Hoshi|591160032|367a164219326b9300772d0c0077934f|e6e317|e4dfd9|2018|f|
Moves Like Jagger|Maroon 5 et Christina Aguilera|83389202|86fb42ca017f0266d0885c1bede988bf|c29f8a|73463a|2011|w|p
Everybody (Backstreet’s Back)|Backstreet Boys|15608663|4f5bf0b5232ddc0f8453c3014c83a592|885845|e0dfe2|1997|w|p
Elle me dit|MIKA|60716248|068384192aba5d1bd3f8166f1a965af1|bc9f60|272b2e|2011|f|
Chihuahua|DJ BoBo|918084902|bc4f2f755b476d4f60f938d67fb48924|f1d1b5|a8826e|2003|w|e
Say So|Doja Cat|797228462|1e0d4359a328f8b0ea3563e8623a09aa|f386b9|c14345|2020|w|s
Chanson sur ma drôle de vie|Véronique Sanson|800613|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1972|f|
Jenny from the Block|Jennifer Lopez|42187651|7c8715d003f293bbf8937fda0ef35b16|c07a3c|edbc7a|2002|w|s
La vie en rose|Édith Piaf|3129926|87afc8224345f31fd3d367d77fb4d8b4|870d0e|c5762d|1947|f|b
Tous les mêmes|Stromae|1910408597|39c45e0873639780e70a412efcb92fd6|b2945a|a6bece|2013|f|
I Feel It Coming|The Weeknd et Daft Punk|136889434|134778e4c4f19ea71c82408300925a9a|d5153a|dbb316|2016|w|s
Sweet Child O’ Mine|Guns N’ Roses|518457332|75c0f08e23dca1c8e25b298ee67a41d1|a81935|212121|1988|w|k
À fleur de toi|Vitaa|1118206|9ee1ba6eb7de985e790e7271c6224b6f|ece5d5|c08461|2007|f|
Closer|The Chainsmokers et Halsey|129310248|0a7b86a0e2f2bd3e41515adb83e3322b|d6d6ca|7f685e|2016|w|e
Suavemente|Soolking|1662709912|cc8599644826ed15bb892f12bc88b418|e26516|efb959|2022|f|lrt
Stole the Show|Kygo|96818170|5a96a24fce83fe1533ea01ecd5e68598|101232|774f6d|2015|w|e
Royals|Lorde|70403437|7bb0b356418fbb275c0c3db7259128d7|222220|9e9e9c|2013|w|k
Taki Taki|DJ Snake|716383912|8d55951e5b20dbb211998d29be970be2|105da7|6eb4d4|2018|w|elt
Les sardines|Patrick Sébastien|3080638061|4331a75c7e10c95ec641a6067575fc4f|592379|e7c81b|2006|f|p
Vanina|Dave|3923715151|92c1195baffefa2609947cd47d4e1162|aa8d65|ebe6d6|1974|f|
Chantaje|Shakira et Maluma|364957401|c27b4d011105cd0b3c4aeb286671cbc4|e2d2b9|b09574|2016|w|l
Señorita|Amine|98980466|65bb79ec542ebd1645761f2aba188c3b|c93d2f|e19669|2006|f|s
Mamma Mia|ABBA|884030|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1976|w|cp
Vesoul|Jacques Brel|2266776|bf99e1c8aa808d1d913cfdac9781c9fa|e77e50|7a3f39|1968|f|
Rhythm Is a Dancer|Snap!|3785942552|cd6f76ab5186a962a3c6e16980a8db3b|eae230|ac231a|1992|w|ep
Upside Down|Diana Ross|4677572|b7694952d41739a995da2e56eec6ee46|8c8c8c|e4e3dd|1980|w|dps
L’amour à la plage|Niagara|984876|1f415351af2de3df68d18d6db8765f09|e99126|c53814|1986|f|gt
Toute première fois|Jeanne Mas|3099813|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3|1984|f|
Tricheur|Nekfeu et Damso|698747332|853d2682fcb082898db6e114baea0309|b64669|4b585f|2019|f|r
Knockin’ on Heaven’s Door|Bob Dylan|75768727|83f505835a6525c9754d6f1f0ab7479d|22231f|969795|1973|w|bk
Súbeme la radio|Enrique Iglesias, Descemer Bueno et Zion & Lennox|142748736|da52a3f89aee0c921f2e4a8316c8567f|e0e0e0|393939|2017|w|el
Lady (Hear Me Tonight)|Modjo|70179720|4684369d99d863c5f2c50b881463f1d0|8098c3|944c2b|2000|f|ep
Seul|Garou|871452|714c238edcb37ccb8c1a002501cddac1|0e658b|d0d9e9|2001|f|
Tout le monde veut devenir un cat|Les Aristochats|3697445192|d4b484cdb01f8d54b545a021c3b9af21|1169aa|c67548|1970|f|a
It Ain’t Me|Kygo et Selena Gomez|1762906517|bbfb4d16e27f80109db7cd3d1d18572d|451a28|905d50|2017|w|e
Don’t You (Forget About Me)|Simple Minds|5079647|bb130f715d3039274d0526424f00b693|d39981|eed5cc|1985|w|c
Perfect|Ed Sheeran|142986206|000a9228cecfcc7c2093d9cd7bb66447|4abfdf|1175af|2017|w|b
Je voudrais déjà être roi|Le Roi lion|3117859|800bb546d0f86e60bccdb093b8664f6c|e56931|ba1228|1994|f|am
The Fate of Ophelia|Taylor Swift|3579685431|d0bed55a0efb3c5c3ddb3dacda67d9b3|978a49|56a788|2025|w|
No One|Alicia Keys|2466262|b9f3ff7c0514902ec94751360154f25b|af4a52|bdc2c0|2007|w|s
Animals|Martin Garrix|2102633427|97c1918368d8ed3b0bea34d0785d4db0|939594|292b2a|2013|w|e
American Idiot|Green Day|773367|9e17c202b5ab081171f31c81eb32dc5d|be3033|56161b|2004|w|k
Scream & Shout|will.i.am et Britney Spears|72787794|c3582800100d5f00cbc8b3f0c3eabcf4|e85c37|8a4e33|2013|w|ep
Hé oh|Gambi|727056322|f0e2f8a28e5a35365c5483dbe3f9a303|80b1d6|7d5037|2020|f|r
Firework|Katy Perry|17135111|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e|2011|w|p
Dreams|Fleetwood Mac|63480987|9732751ce91d786dcf30069853697078|f9f3c7|24262a|1977|w|k
El perdón|Nicky Jam et Enrique Iglesias|140421809|68b6ebdd0514f16c57a87552a33d26d3|dfe1e0|202221|2015|w|l
Une autre histoire|Gérard Blanc|1009243502|167824f92728a3625f5d988eec87a658|d9e1e8|1f2f14|1987|f|
Où est la vraie vie ?|Raiponce|595453762|1a2c9c25e5a8e8a236b1735d13c8a130|aa835c|66452c|2010|f|am
Espresso|Sabrina Carpenter|2743578151|e3221287a77eb262944e6528766eeba4|adc7d5|e4a87c|2024|w|pt
7 Rings|Ariana Grande|629899842|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26|2019|w|
Otherside|Red Hot Chili Peppers|725261|5e61e8290a4d1d64ca58920656c9602d|1593d0|c83f22|1999|w|k
Someone You Loved|Lewis Capaldi|582143242|9a49265adb09ef5c1ae4920f8420e5ae|16162c|b7c4c3|2019|w|b
Rude|Magic!|79845486|a393ea2d5dafca17cb80c3258a47a9ee|ede445|757226|2014|w|t
Louxor j’adore|Philippe Katerine|2459887|b7ad58cdd7964b5ab0311adf43954b3b|879bba|d8b6f8|2005|f|p
Wild Thoughts|DJ Khaled et Rihanna|375660341|7889d07266f873721f613b847323c326|639ca4|b37c61|2017|w|s
Sign of the Times|Harry Styles|360301951|a41167cfcc7e840821fad5f5f5f91da2|d3af88|78442d|2017|w|
Caravane|Raphaël|3129431|368626f3f178b6925c036f0c76dc7335|202123|595d5e|2005|f|g
You’re My Heart, You’re My Soul|Modern Talking|548507|f5ab7814eda8bdbab33e9bb6941655f3|b19468|162c2c|1985|w|
La ballade des gens heureux|Gérard Lenorman|513829202|c078cf7c85e630b539d4a35b23860044|30a2d4|e59336|1975|f|
Locked Out of Heaven|Bruno Mars|62724015|2ae8e9f1714cc6cc9393f7873008f45c|dad0bd|403326|2012|w|
Basique|Orelsan|414838122|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a|2017|f|r
Night Fever|Bee Gees|139138751|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3|1978|w|cdp
Sexy pour moi|Tragédie|797462522|19e5938182550b6c814f8c896dcbb7a8|aa8260|4d5865|2004|f|s
Sing Hallelujah!|Dr. Alban|3801341602|332e1a5c1b0c81b38032fd50e355e00f|8b4a3a|ab8b79|1993|w|t
L’air du vent|Pocahontas|714372202|087a7368f6a6c8877ed58ce3c2b6da04|09525b|18adba|1995|f|am
Les rois du monde|Roméo et Juliette|5104476|23dc1d9b1186c1c3fb9e3745dac7fc76|c9182f|610e1a|2000|f|p
Like a Virgin|Madonna|678336|3836708e2d450cdaa61341112b972228|decfbb|7e6c5d|1985|w|
Hot n Cold|Katy Perry|3160142|3f11940dbfa3d4c9a93f12e6e2171422|e9baa8|ac3731|2008|w|
Creepin’|Metro Boomin|2047662477|862ab860ff69c30deeb5979db6e46b62|e3e1de|e7c376|2023|w|u
Poupée de cire, poupée de son|France Gall|639971642|3708157a81e9e8190ed550523d6b4567|e8cc19|703312|1965|f|
Et si tu n’existais pas|Joe Dassin|561686|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1975|f|b
Une belle histoire|Michel Fugain|3786034662|a73eb3fa9e4b8b55b064fc76970ee7a3|782d33|d16e62|1972|f|
C’est trop|Singuila|905240492|9ef0c0df925c5d62426a0d9782c4e0ae|ee5657|862926|2003|f|s
Turn Down for What|DJ Snake et Lil Jon|73707710|82c139e154a40073542914dfed468474|4d70a5|d12c34|2013|w|psu
Thunderstruck|AC/DC|92720102|e715766b21a8db6076f6a9a89e25cf82|d13036|9ba9c3|1990|w|k
Pas de boogie woogie|Eddy Mitchell|2269602|b2e2e60af19d1074f4daa8f92d9f7c59|4f98ea|2250b3|1976|f|g
La foule|Édith Piaf|3129949|87afc8224345f31fd3d367d77fb4d8b4|870d0e|c5762d|1957|f|
Rencontre|Disiz et Damso|4305092072|8a282bc611251a5955ce043b748dc4d0|df7d16|dae1e7|2022|f|r
L’homme pressé|Noir Désir|85986323|feb2b367b05b4701600c50e707b90b0b|0e668d|5591b2|1997|f|g
It’s Raining Men|Geri Halliwell|3472539|bce39735e49fc51c31627537284ca2e1|be8a65|294250|2001|w|p
Treat You Better|Shawn Mendes|351594981|13257668a9231947a74dcbd41c6e3933|789f84|4e4d3e|2016|w|
Mon papa à moi est un gangster|Stomy Bugsy|1041554|4750c4101076cede1da2e3d375b43005|0d1b35|686d55|1996|f|r
Wish You Were Here|Pink Floyd|116914042|cb029c785b8d0cd624ddee9d4127ceff|a6bbda|576661|1975|w|k
Down Under|Men At Work|1030221|968a09e7739dfeee3448a1a79555504a|163d48|a5c5d6|1983|w|k
Inspecteur Gadget|Jacques Cardona|81670580|b37028c7c7e259dd69b3b46f05a29eb6|c9763c|40a1ad|1983|f|a
Instant Crush|Daft Punk et Julian Casablancas|67238732|311bba0fc112d15f72c8b5a65f0456c1|edd67b|192629|2013|w|e
Être une femme|Michel Sardou|882931|e53e5f3d98300714b72dbe6903292035|d78f5c|30423a|1981|f|
All Star|Smash Mouth|917717|34a4542cb4e8a54639674ed6aab1bd65|5893ee|e8a780|1999|w|kc
Feels|Calvin Harris|374051471|fd3f599db05db84cf1392021daaf3a61|9b3c35|3e432d|2017|w|e
Hallelujah|Jeff Buckley|108733464|57dd4754a69acaaf3a8a82f7fd1b8ad3|8e5252|cf9d9c|1994|w|bck
Si No Estás|Iñigo Quintero|2201123807|0b410d9b64e2e55a2f24fe3364cb5e01|0b0b72|e0e0e0|2023|w|l
Au summum|113|2166598|c038ded04297c6a8a3305a72a4512fce|9e8666|dbd628|2003|f|r
Stand by Me|Ben E. King|136710424|efe117f19e86acfddfb8d047f2d1ab06|dbcf20|9d8d77|1961|w|bc
Lovely Day|Bill Withers|70016835|a21685522410a1b07d544a79ca4e4b7a|302b2a|8b5b35|1978|w|s
No Diggity|Blackstreet et Dr. Dre|916496|dae7a265b79fb71278cde2504849d6f7|a55948|f9f9c7|1996|w|s
House of the Rising Sun|The Animals|93103494|bce7feb2d6316d3ad14fe67e97b4ee64|cbecf6|2f7592|1964|w|k
What’s Up?|4 Non Blondes|2184743|22ab04ebf46e75a8c2c83a774c8831a8|90532f|f1eed0|1993|w|
Let’s Dance|David Bowie|565656032|52b8eed0b5526f871c384b6ff591813a|1d2325|575f5f|1983|w|kp
Summer Nights|John Travolta et Olivia Newton-John|781563042|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|ct
Smalltown Boy|Bronski Beat|428735732|5656707f92ecf4d061614498b9d926e8|af1126|cf1439|1984|w|
Mrs. Robinson|Simon and Garfunkel|624783|4b502a02be1695a9fd3bfcd1e0509412|5294a8|212121|1968|w|c
Fous ta cagoule|Fatal Bazooka|3498720101|8c2375438b4ffb6567afbfdc2c895d9e|eccd40|7e6c37|2006|f|
Dákiti|Bad Bunny|1122450992|aa6aa7ac356ad9d6c578cccd1a62c394|ef8461|5c4236|2021|w|l
Love Don’t Let Me Go|David Guetta|3544008|38b341f53dde2a6d9f96b1994df9e295|78615c|362d2b|2002|f|e
Paint It Black|The Rolling Stones|7818900|3aed94e2a791cd0f1a3ec5c306f65e9e|63c898|efe4a9|1966|w|k
Le temps de l’amour|Françoise Hardy|540006|33648513083cd54fb3813f5b0a818722|7d5837|d7a059|1962|f|
Morgane de toi|Renaud|2518039|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1983|f|
Africa|Rose Laurens|99056370|926fa9004bb38496d6a3322f3cb1b4be|ee6c58|914430|1983|f|
Ne me quitte pas|Jacques Brel|2296855|d415b2d0462a550ef192995fc124e9d6|149fc6|ea644c|1959|f|b
3 nuits par semaine|Indochine|1048898|2e93649109f0e03efa75c91b995114b7|9ea3a6|221f24|1985|f|g
Walk on the Wild Side|Lou Reed|97081744|4abefbc7702fcdd12d5312961c0df70b|d4b55e|eae5d7|1972|w|k
Évidemment|Orelsan|1969452677|b4778d5331ca7153fd911766d4fa0912|c6c6c6|515150|2022|f|r
Si, maman si|France Gall|61424388|a8b0189e325557ed0d648b0f1368dcca|b68764|dadad2|1977|f|
Je suis un homme|Zazie|1820870177|196c1b1192fedfe4513f4af2349c305a|78c5eb|164554|2007|f|
Survivor|Destiny’s Child|5817089|6569bbc2ccd786c051555084ebc9b355|a15a47|441c1b|2001|w|
Le lundi au soleil|Claude François|535660|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3|1973|f|
Fruit de la passion|Francky Vincent|915362462|179cc64a2374468a844fe99da4668238|1650ae|906247|1995|f|
Les cactus|Jacques Dutronc|540428|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1966|f|t
Children|Robert Miles|13190016|cd3eb7eb28a5750faf5f32ffa5888d04|2f2a53|6a6583|1996|w|ep
Nothing Else Matters|Metallica|136408148|c67cda92f863a089d7dfeedf48be191e|212121|063c3c|1991|w|bk
Wrecking Ball|Miley Cyrus|71137166|0e43d6341c659c4cd71e676fb13282e6|e7baa9|6a6195|2013|w|
Je ne suis pas un héros|Daniel Balavoine|886322|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1980|f|
La Grange|ZZ Top|694980152|dc1bbf42966fcc6dcc1b019572f42458|e9c626|6b5b11|1973|w|k
Wavin’ Flag|K’naan|6717372|c979b9ab1217672ac8603320a9f48095|c77740|1d7794|2010|w|t
J’ai dix ans|Alain Souchon|2242551|483eebccb9fe4eaa4a4c7261e6a959f2|dd682e|f3edce|1974|f|
Walk Like an Egyptian|The Bangles|610231|938d17e5a07d6178bcabbe2349a79ba0|9d9d9d|686969|1987|w|p
Le bal masqué|La Compagnie Créole|13025821|077f74dfe366c98b402a09a3a414203f|bc7e66|2f2c2c|1984|f|p
Girl on Fire|Alicia Keys|61542462|36c185941d3fd043ff9861d89040ba46|c27867|f4eccd|2012|w|s
Song 2|Blur|3102130|1e6f6130ca0ccbdd0cde4dc2b05e6df9|e9ba1e|1173ad|1997|w|kp
I Know You Want Me (Calle Ocho)|Pitbull|4216277|396c6fa64e1da93881b2b5f65c2e0afc|25392a|e0e0e0|2009|w|u
Purple Rain|Prince|2806039702|526d2d27a16da94b6f46fa4e786a34c9|e7af60|723f2d|1985|w|bc
Just the Way You Are|Bruno Mars|7216935|5b59dc18e109515420f8237719bd2186|eab72f|f9f1c3|2010|w|b
Rockstar|Post Malone et 21 Savage|491446942|c000a4d39f31f3716bf3f11aa5fab080|c4bb13|4e4c30|2017|w|u
Écris l’histoire|Grégory Lemarchal|598449072|740c4d8c36bf7a7de9b5fc050d548586|a18661|cde0f4|2005|f|
Je m’en vais|Vianney|612486382|e70f67ffa70d9def0e65a3af4903b32d|e1d0c3|2b302e|2017|f|
Imagine|John Lennon|7193834|2675a9277dfabb74c32b7a3b2c9b0170|56736b|a4baaf|1979|w|bk
Let Me Love You|Mario|597166|4b0c634703838fa3e7caac51fcf1940d|c9c3bc|6b5043|2005|w|s
Pour le plaisir|Herbert Leonard|142785622|32efe7039ad95404780744d31b86f157|b9a28c|33356f|1981|f|b
In the End|Linkin Park|5896849|033a271b5ec10842c287827c39244fb5|a09b94|541818|2002|w|k
Demain, c’est loin|IAM|73956365|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
La montagne|Jean Ferrat|1820871617|876899b899f8e7f1c62621622f4d7cd1|a88352|f2cc9d|1964|f|
NUEVAYoL|Bad Bunny|3171002981|d98eaccfbb945bdf68241d6de7fe6a49|73704b|172c1d|2025|w|l
Où sont les femmes ?|Patrick Juvet|2554648|8bf493d0d12c75f8c40b64d43e383129|d7a61d|d22816|1977|f|dp
Baianá|Bakermat|810130612|66573fa7d2623f99d0cda22313ca1009|7fc9be|f2ce9f|2020|w|e
X|Nicky Jam|517799952|9a3364528159f8377d3b1b5310f40dae|1a2528|187b50|2018|w|el
Bleeding Love|Leona Lewis|365067|884deb9902213e00195d3d696965b080|825c43|382822|2007|w|
Mourir sur scène|Dalida|1165849|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328|1983|f|
Money|Pink Floyd|116914026|e635a8510c1a74bc089b3566ebbb9cb8|ec5a3e|d9c616|1973|w|k
Histoire éternelle|La Belle et la Bête|84363781|bf7e7da153ff2df26072eb9aed761efc|e8b138|102a4e|1991|f|a
Mr. Blue Sky|Electric Light Orchestra|112662184|d15748b1fc7a32baae595e4c9748a393|eab92d|c31a2e|1978|w|k
Shut Up and Let Me Go|The Ting Tings|901074|70d0964416469ddfd58d7092168d5198|cd172d|2073a9|2008|w|k
Respect|Aretha Franklin|904732|9e9ba9115d0fb62879d1bb672ee67c07|c1b4c3|5b372b|1967|w|p
Melrose Place|KeBlack et Guy2Bezbar|3301821051|5911b693cfb4adda3e3944b9f7bddd3b|241e20|715046|2024|f|
Rehab|Amy Winehouse|2176852|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d|2007|w|s
Let Her Go|Passenger|1744567567|7c7736144d7e741d16c9a7f21c285cc6|d8bd15|121ab7|2013|w|b
Promiscuous|Nelly Furtado|2430338|55a124e01e46d0aa494fc59afe53c639|c61424|d4954b|2006|w|
Goosebumps|Travis Scott|132201196|a2f66f08468fb9897019e82ffb7a5fcb|b67d74|713d36|2016|w|u
Love Nwantiti|CKay|752155092|ed3944c139089af1359c26d78843d435|5a58ee|27b683|2019|w|
On écrit sur les murs|Kids United|1114732052|b0e64c9accdd6fb9609309ae0a5507b8|1d9dc4|ddb41c|2016|f|
Numb|Linkin Park|14629005|882448ab63952aa16e502c82db2df160|a59374|5a5342|2004|w|k
Dream On|Aerosmith|2431707315|394ba7ecd87e1fc148ceba031a806e8f|cf3024|732b24|1976|w|k
Black or White|Michael Jackson|15593566|d61de6d2173124f6cc53328a4668a3de|936243|3c312c|1991|w|
Enola Gay|Orchestral Manoeuvres in the Dark|3153778|b988b4b7013f5131f45445d34ca09f37|212121|c3cbc9|1980|w|k
No Limit|2 Unlimited|134706074|37e6834a65f160a58c3b58dc8a76d240|dc6816|8d3c1f|1993|w|p
California Dreamin’|The Mamas & the Papas|2321278|dfa9363d1ff6372e0e321dbc9da46ec9|e2a559|b0533e|1965|w|
Kiss|Prince|664178|6488e3e2ba3121f6e5c0b06a82c4effe|2b2c26|f1f9c7|1986|w|cdps
Le dîner|Bénabar|583033|19bb9a2e32f6145ec193026d4967365a|8d8a6c|3a4135|2005|f|
All the Things She Said|t.A.T.u.|884756|8841b5913fc52e3868f0ca4a7cb4342b|bf8559|e0c4ae|2002|w|
Don’t Go Breaking My Heart|Elton John|1162676|5d26879f1c0ceb4fe8f7a6ae44e6af75|c1ae5e|397c4e|1976|w|
Amsterdam|Jacques Brel|121672886|d61b65b271612da7fd80712411eba49a|784c35|bd8c54|1964|f|
MAMI WATA|Gazo|2561982012|30cdf18c4b9f0f76094dc4bbe8d2e45c|0f2697|2465e9|2024|f|r
New Rules|Dua Lipa|366297921|0ce25be244d0f09009da83b66b080bc4|a98d9d|f7d0ca|2017|w|
Talk Dirty|Jason Derulo|129314012|87c2e1a5f1a3c2d1a35c26b3a1581ced|212121|6e6e6e|2013|w|p
Work from Home|Fifth Harmony|125513414|4529a3c8ec16c3e21de17a6294a6b3e1|1073a6|c03442|2016|w|
Unstoppable|Sia|117708444|5a86a131864e4bfdda6c45c31fdbee3d|dfcec2|a18b7e|2016|w|
Lonely|Akon|78869181|edcd5cfc4d0f6da3e7389e3507780348|710b0b|be7860|2005|w|s
Capitaine abandonné|Gold|3785977732|d01567373bf8d7bae9c29237744ea033|eac767|aa8847|1986|f|g
Le paradis blanc|Michel Berger|46307091|33035f226d5a01b14d6d1de3a8d1f7d3|1176a7|09365a|1990|f|
Je veux|Zaz|17199784|e1b8d63c75b2e36eaa5586ca9b8da1dd|36758b|812b28|2010|f|p
Mon vieux|Daniel Guichard|1126298|6acba02e45d57ff9dddab82a85c7736a|0a4550|2da885|1974|f|
Charger|Triangle des Bermudes|3230517051|ba75497d52afccf0980a94e12783748b|bf1813|510d0c|2025|f|rp
La corrida|Francis Cabrel|72066525|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1|1994|f|
Madness|Muse|60946207|dffef0ec67705fdca2b1dd9f55a5abb3|45508d|8a6748|2012|w|k
Die with a Smile|Lady Gaga et Bruno Mars|2947516331|4bd5903f4ce8f2601916bfadb44efe8a|1493c6|072f45|2024|w|b
The Sweet Escape|Gwen Stefani et Akon|7553575|4c017b094ca59f87b0215fdc3dd706b9|bc9b76|3e5765|2007|w|
La Bamba|Los Lobos|3819736|875dc42ec4e9fe432cc7b3f4047a43ac|a3553d|1e2225|1987|w|klt
Relax|Frankie Goes to Hollywood|479307582|7db8029ac6dc501d020192940bd06832|c5c8d9|888ea1|1984|w|k
When The Rain Begins To Fall|Jermaine Jackson et Pia Zadora|583502892|63ab44a629b784348de0e6173372204a|e9ec42|e1c8ab|1983|w|
Zoo|Shakira|3589406821|9f4b5ebb20806c3fbf45bc17a83035f4|86608c|e7d4ec|2025|w|c
Whine Up|Kat Deluna|581375|b4ae1cfac4d980d1366e8677eb6a80db|91654a|c99f7c|2007|w|
Le chemin|Kyo|614689|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2|2002|f|g
The Bitter End|Placebo|1892440847|2eed7f87482c120dafa45ddc78b91a36|6f908f|e3c8ae|2003|w|k
Tous les garçons et les filles|Françoise Hardy|540002|33648513083cd54fb3813f5b0a818722|7d5837|d7a059|1962|f|b
Marie|Johnny Hallyday|7371095|b452acf0c09e317cdefeff45cd1d2e63|ba9d8f|1d3547|2002|f|
Ms. Jackson|OutKast|963042|646d6414a24faaccf67c1d7e01f7d095|9a5840|e6dedb|2000|w|u
Reality|Richard Sanderson|93114370|31d0d6098c5906ab08f0d6c64c5e4527|d36f50|346399|1980|w|bc
Belinda|Claude François|535666|73ca3dfde145cc850326ef1de8960384|c67464|d3c9c1|1973|f|p
I Took a Pill in Ibiza|Mike Posner|124550860|0c33e334175aa036276374ebe76de8f9|e0e0e0|978c78|2016|w|e
Empire State of Mind|Jay-Z et Alicia Keys|90533119|e0edb930ad843bb002c04956a81ce7de|7d1e21|d2d1d5|2009|w|u
Tic, tic, tac|Carrapicho|3030263841|9f595247b592603b9f466172123dfbc0|daac79|527727|1996|w|lt
Black Betty|Ram Jam|550518|34049fbca4684b1e3c69cd2190237a42|70533c|291d20|1975|w|
24K Magic|Bruno Mars|136336110|012b27906b430a37ec1d8f793d5c4fa6|8e1c1f|b77a65|2016|w|p
Thank You|Dido|962173|3eaae15d23993db3cd9c69ae113c4333|aa2731|181e2a|2001|w|
Désolé|Sexion d’Assaut|5639256|00cb64e8f7241cd51899b88a616eecf2|bf464c|938785|2010|f|pr
See You Again|Wiz Khalifa et Charlie Puth|95813354|9411ab46dfc749311f7bbfd7398b7251|ddded3|272827|2015|w|cu
Just Dance|Lady Gaga|734508732|fad7de079aa103d60ec1e2d1582c2281|30302e|d0d1d0|2008|w|p
I’m Good (Blue)|David Guetta et Bebe Rexha|2107937657|912373ffb502e9997ddf3c2e435ac1b2|1271bb|092c5d|2022|w|e
Là-bas|Jean-Jacques Goldman et Sirima|582157|24a55072848c478137621f3b79fc43db|c8c6bd|231c27|1987|f|b
Paris Latino|Bandolero|14750330|57bfed37f22ecfdb1189e2fe0390e471|eee751|dd6c44|1983|f|
Tu trouveras|Natasha St-Pier|860085|9983cdfc3923c38b428c59525489ce4a|87522f|cea880|2002|f|
Satisfaction|Benny Benassi|3412442321|fd01fdc912f7bfc27b1387827262cac7|a72e48|da637f|2002|w|ep
Elle est d’ailleurs|Pierre Bachelet|1060044|ab8680d0de0e2587475d2ffeedf440db|c1423f|3a3239|1980|f|
À bicyclette|Yves Montand|2296224|ab7a066bc97ed50e57d4c6669a426ba0|abcc86|d9151b|1968|f|
Reality|Lost Frequencies|100654376|014b026ec7695f33f008c64d06673ac3|f1d375|d22c4a|2015|w|et
Million Eyes|Loïc Nottet|134862996|3b8e2171f6cdc29cde42053e2ef0f743|1e2421|686969|2016|f|
Rock This Party|Bob Sinclar|2634178712|f0bf426d9b1b203b5b63c32e306ed5e0|d01529|e8a119|2006|w|ep
Mafiosa|Lartiste et Caroliina|450365092|dacb97ad83fa7c36a7a2b7a20fc663d2|b03411|3c3c06|2018|f|r
Bring Me to Life|Evanescence|80274512|56c02d3764f5a078ceecd27b64b7d789|0c4879|5691b7|2003|w|k
Belles ! Belles ! Belles !|Claude François|5702259|42081678ef2e95cfd4a92f895b8516b3|225688|efa76f|1962|f|
Just an Illusion|Imagination|133238776|ad7c31bb1f47d45e790b487dd967f995|e98d25|d42016|1982|w|d
You’re Beautiful|James Blunt|2659940|46785350b6f2a9daafacff35af8e055c|1494ca|63b8e4|2005|w|b
Payphone|Maroon 5 et Wiz Khalifa|84124185|24dfd43026f70e260f13c05bf86bb20a|a8264b|d17729|2012|w|
Le métèque|Georges Moustaki|2430025|c5972b1ec321d50f2cfef1d734d6cd78|162c2c|816632|1969|f|
Bam Bam|Camila Cabello|1666673152|28cb1aaa68fe58feccb15f023ef2e5d1|362826|948775|2022|w|
TDB|OBOY|1400849492|8b29ca8918bd78fe2dc9986bd3d98b20|1395c0|0a385b|2021|f|r
Everytime We Touch|Cascada|79976878|51515b40c93a2ac8b4aebb2505684802|dbd260|876742|2006|w|e
Butterfly|Superbus|3363742391|7d8bef828685cb24471494e1c5a6e6ba|d52520|dee2e3|2007|f|g
Laisse pas traîner ton fils|Suprême NTM|870853|529623a3281a7709098859887ddfa467|0f6e9a|10314b|1998|f|r
Mon bébé|RnBoi|3602108062|d97090fc2375a517eaefa2134d8eb58b|115a89|8a443b|2025|f|r
Ferme les yeux et imagine-toi|Soprano et Blacko|576891442|068e22b2f7fcec6fddaa78ef09161580|c8a233|634124|2007|f|r
Pitbull|Booba|369711491|7fa62027aafd910591ac2ab292fbfbf3|3e4c4b|868c8a|2006|f|r
Like a Prayer|Madonna|664507|cb3560d83ededa230d78f7bf047c583a|cc977f|784c40|1989|w|p
Don’t Start Now|Dua Lipa|1124841652|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1|2020|w|p
Pump Up the Jam|Technotronic|2961498|8ddb94a0ba17254188a54d18b6173f7f|b094a3|ebd6e7|1989|w|ep
Petit frère|IAM|73956352|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Funkytown|Lipps Inc.|1241609712|22c3b83d9c00899886508e1dffcf93ef|1169ac|d2698e|1980|w|dp
APT.|Rosé et Bruno Mars|3050380851|258e6042338ce64bb4157c0c94b232ac|f06b8b|894554|2025|w|p
Candy Shop|50 Cent|145429544|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76|2005|w|u
Cœur de loup|Philippe Lafontaine|17426509|10450d1c605df113c205b6913ea03785|dc672a|4946cd|1989|f|p
Jubel|Klingande|75859597|5ad5b17604938b8682b1ee7a600c9b48|e2ac85|2e727d|2013|f|et
Réseaux|Niska|408868832|e8d42b1801bee58f6f4ca312667b7d84|c19453|5295a5|2017|f|r
Comme des enfants|Cœur de pirate|65802338|a7dc28ca9cb7dd3f49823d9fe38d52c5|786145|322919|2009|f|
Show Me Love|Robin S|6628158|95e8fd5910548808417046907299f9df|e9ab23|cf3614|1993|w|p
London Calling|The Clash|69924599|1dbb7d7bee08ed2b18deabffd675bd36|0d7b45|d97e85|1979|w|k
Suavemente|Elvis Crespo|13211608|632802924d9d92f2fa04d823cf613776|985033|e6dddb|1998|w|lt
Gasolina|Daddy Yankee|3165861391|ba319a245e70f9cbeba4aadf04142e68|ed5748|812e15|2004|w|lt
Say You Won’t Let Go|James Arthur|131742260|c80a5faa09d5e77071217ad3fcfd699e|585d70|1f1e40|2016|w|k
I Don’t Want to Miss a Thing|Aerosmith|70631608|6d73270bcdfaabc63f461f9f07c0495d|c82b2a|5c100b|1998|w|bck
Jour 1|Louane|3027762121|e40e9b3957b62fe920e2f29a8a460315|e0e0e0|5a718e|2015|f|
Demons|Imagine Dragons|58071451|7e8314f4280cffde363547a495a260bc|181c2a|ae8a86|2013|w|k
Distant|Maes et Ninho|834605542|b0122ae8efd3951902e1f01673a4f219|485e67|c1b4a7|2020|f|r
I Love To Love|Tina Charles|1178376572|4c99b4e561de734acaa1bf8a77e28d78|7e6b68|bdbbbc|1976|w|k
Sexy and I Know It|LMFAO|12660660|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f|2011|w|p
J’ai cherché|Amir|123494358|a1bb2f3f739499654a0edc08921d6918|338ed7|e9587c|2016|f|
Wonderful World|Sam Cooke|119940688|81c28a9811f118f7574f3507fb8c45ad|eccd40|ed6147|1960|w|s
Dile|Don Omar|15515244|c2671dbf906c83e7cf2b9597a5c0560c|cca487|59514a|2004|w|l
Thunder|Imagine Dragons|528330501|247b228179aea3b083eef43522b78b45|dbbb32|1b3743|2017|w|
Me and Mrs. Jones|Billy Paul|82321678|ada0e9ed5f3e01c4fde4cbefd8c71c8c|583d34|a59c9c|1973|w|bs
When Love Takes Over|David Guetta et Kelly Rowland|2531104141|7c374acf98dc3a46ad38e8212350a05a|cfad4e|efdd9e|2009|w|ep
Personal Jesus|Depeche Mode|68513563|55972109f7c4049deb78402a94ee3b7b|d1d1d0|4e4f65|1989|w|k
Beautiful Things|Benson Boone|2704682202|71ca8c4c88fdb45381c4291bd4233ff6|be8046|212c31|2024|w|
Chacun fait (c’qui lui plaît)|Chagrin d’amour|565581622|91147be296c0e7db0f4b5229455f3b16|c4717a|604b4b|1982|f|d
Thrift Shop|Macklemore & Ryan Lewis|61424045|238f1c36e8445fd162d1d53b8181ecb5|7e6b3f|222320|2013|w|u
Partir un jour|2Be3|3099806|7d0b89d62a394076e1333d099a994f2e|a0282d|575c7d|1996|f|t
La poupée qui fait non|Michel Polnareff|1150885|40c841e93cdf64f89a4a6d8eb8aa107c|f2c57f|c67454|1966|f|
Envole-moi|Jean-Jacques Goldman|730187022|8f86b380b23ed04b40704ae3c64149a0|d39f7c|f0ead0|1984|f|p
Armstrong|Claude Nougaro|1101590|d4a34113a8b04da499926e25c13a9322|caa082|8c644b|1965|f|
Je serai (ta meilleure amie)|Lorie|2522298451|b1faca1320854c74f1ba9ad2d6eab87c|9b517f|b2af78|2002|f|
Je dois m’en aller|Niagara|2275913|d721ebc0576dfe3c21d8b1c3235ce35e|6ab4af|e3a370|1986|f|g
Saiyan|Heuss l’Enfoiré et Gazo|2298100035|81fbd24d93ea1b074963a7c460c1ae4d|eca741|f7dcab|2023|f|r
Unwritten|Natasha Bedingfield|1240000812|2e3da2513ce2bae9a66a3d4bb8e76bcc|e7b69e|b37e58|2006|w|
Give It Up|KC and the Sunshine Band|120731036|58d96113cbc1f5e73c56aee492b8949d|eda848|e9cbbb|1983|w|
The Scientist|Coldplay|3098840|5ba1787e1ec36dbbca38ff01fea8fb21|e0e0e0|a7a6a2|2002|w|bk
Loco Contigo|DJ Snake|716383902|8d55951e5b20dbb211998d29be970be2|12509c|70b5d7|2019|w|e
Copines|Aya Nakamura|576851242|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|0d316a|2018|f|t
Low|Flo Rida et T-Pain|786826|ee8a5b0e6d8429ee34627ef9ba35678c|91897f|423b34|2008|w|u
Feel Good Inc.|Gorillaz|77528566|16ce0c2cbbcd939bdba26484e72f654f|731f2d|ce8d77|2005|w|
Tarzan Boy|Baltimora|3389903|ee8a88e9c4d227a32819f3b1a4fa6100|be2739|5b0e13|1985|w|
Rivers of Babylon|Boney M.|968798|24290d29032e06a3669ab17c5e1b7a2a|165586|8bb6d7|1978|w|dp
Petite Marie|Francis Cabrel|551991|fec7b3911430fde79d3de8fdc9a7c4c4|ebaf36|e6cf96|1977|f|
Paname|Slimane|137202010|31d8b62d88a24d51df0b8dad6158207a|e28a9a|75becd|2016|f|
Né quelque part|Maxime Le Forestier|2270444|ea32abf6a7988bc1d27eb95ef706f1ac|c4232a|c3aa3e|1988|f|
Bette Davis Eyes|Kim Carnes|3153065|a49a8fa4ba167dcb8227edfdab793b91|e79346|231f20|1981|w|
Capri c’est fini|Hervé Vilard|2150209|281cc16e4cd72c38e39efbd91cbdb00f|44c99f|d06d69|1965|f|bt
Budapest|George Ezra|71220746|8cb7398a61585a1b3ded2557b029e8a6|187341|5f9778|2014|w|
C’est la ouate|Caroline Loeb|61578629|920fd35b448771bc0d58fa63521adf97|ee578f|d5194e|1986|f|p
Doo Wop (That Thing)|Lauryn Hill|15586242|1322b9d5248a55034f098802072cfac4|c47756|833c33|1998|w|
J’en rêve encore|Gérald de Palmas|71080023|bdcb33498fbad1b7e15c18c700c42fd8|da8c3e|77302b|2000|f|
Video Killed the Radio Star|The Buggles|2449584|439a6dac5585b1d5adfa7af05ae5f205|edd14d|e95d74|1979|w|
Under Pressure|Queen et David Bowie|4091936751|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90|1981|w|k
Time After Time|Cyndi Lauper|72194073|48bcf7415317ec8dc1181ee55b4b0aeb|33688b|ae544b|1984|w|b
Savage Love (Laxed - Siren Beat)|Jawsh 685|986939372|28d40bc883db4866c43f06fd82ab5153|212121|c8c8c8|2020|w|
Joue pas|François Feldman|2185802|48f56deebcebdf8d15d88780be01c0f6|182a26|ede8d3|1989|f|
Black Beatles|Rae Sremmurd|130105294|d9c957b88855e088940f96e955cf26be|c1795d|603529|2016|w|u
Radioactive|Imagine Dragons|74506420|5a9b455a74efc743c79e1b50030f0440|990f11|3e302f|2013|w|k
There’s Nothing Holdin’ Me Back|Shawn Mendes|351595631|35d5f7dd0b398bb37287b3454f0b05b9|77a185|474334|2017|w|
Simple et funky|Alliance Ethnik|3088069|af5a39f2ffeeb7e3fdf96e068914512f|07234c|606c79|1995|f|r
A Horse with No Name|America|727720|aafd3a938117117f116976ab36adca56|c58e4b|16254d|1972|w|k
Someone Like You|Adele|1174603092|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2011|w|b
Dai Dai|Shakira|4015341011|a7f9bae0243c512059298a68d09f45a1|89b9df|3393db|2026|w|lt
Je voudrais un bonhomme de neige|La Reine des neiges|72427140|a81e4dda1a1a75f0e742247760e66f79|0f609b|091f56|2013|f|am
T’as le look coco|Laroche Valmont|1056341702|9efd2fbf10f62cc0c608d356973618be|e9a022|985e25|1984|f|p
Bruxelles|Boulevard des Airs|136331272|af7a763947a279c5d97a4ffda42d5948|d9d6c9|452b27|2016|f|g
Position|Franglish|2651394872|4547d803cd1b0ea1a291749d720877cb|d81d29|d38080|2024|f|
Qui de nous deux|-M-|3130099|1e2faae14c7a7d6f0c2b0e35a41bce2f|b27999|292824|2003|f|g
Sugar|Maroon 5|100052800|f0a1d4442389bcd7919a7054f8c0b785|d22547|74a9e2|2015|w|
How Deep Is Your Love|Bee Gees|350027751|ff58c365559fb6061db49dbdcfdf2287|3d4884|dac494|1978|w|b
The Boy Is Mine|Brandy|662355|d32a8ad1829763937eb9a4c05b37a88e|c5bcb4|696868|1998|w|
Comme d’habitude|Claude François|1090312|832c2b7f55cbf8f563734e52df8aaf33|e85b40|f1d072|1967|f|
Samba de Janeiro|Bellini|1822997377|c7f9d5dc4aa235c3d02bfbea3539152e|e66a17|edd744|1997|w|elpt
Kids|MGMT|536485|751372bcbd63a38e6ec6ef8bd448d687|b61d32|a293b2|2007|w|
Les brunes comptent pas pour des prunes|Lio|2417396|8d8284d892ea576f7abf43e14becff55|5214c9|e47217|1986|f|
Start Me Up|The Rolling Stones|4125592|b30759c8c8163d3f25aa10e27d873607|da163b|62706f|1981|w|k
It’s My Life|Bon Jovi|577487252|58ca1d20e8d19c1e5f8e821d07412c74|dcb34d|8a672f|2000|w|k
Can’t Feel My Face|The Weeknd|106506516|eea9f7fc913300e40307a0ff70dc73cf|202321|c9c6c2|2015|w|s
Toosie Slide|Drake|919708552|d2216c368d2223ebf839fa09cd90c150|8fb8d3|4c7198|2020|w|u
Bamboleo|Gipsy Kings|14613554|cc974fa694e4ee6357f7b055a789768d|d57315|59392b|1987|w|lt
Because the Night|Patti Smith|13438425|4d492a7186984b81607c030df5d7d42a|bdb88d|706649|1978|w|k
Flashback|Favé|2441974865|224c7bfd0cb98732ea7c40331455e805|d7e4ea|2b4250|2023|f|r
Love Yourself|Justin Bieber|112662368|340283aafac320864b207c420124ee46|706e6c|222120|2015|w|
Say It Right|Nelly Furtado|2430344|55a124e01e46d0aa494fc59afe53c639|c71424|cc853a|2007|w|
ROCKSTAR|DaBaby|932661672|945d96da8abf5a9457974d83298ee384|1047a0|492423|2020|w|u
Humble|Kendrick Lamar|350171311|7ce6b8452fae425557067db6e6a1cad5|dc1618|6e3b48|2017|w|u
Love the Way You Lie|Eminem et Rihanna|6461440|be682506145061814eddee648edb7c59|a8b9c9|4f4f53|2010|w|u
Are You Gonna Go My Way|Lenny Kravitz|3107395|92fc3b56541e6af90105452f8e3cf510|2c2219|5e556c|1993|w|k
Mon mec à moi|Patricia Kaas|831730962|28ba799f09708c721713bd62044e906a|8d3f35|121b36|1988|f|
I Want to Know What Love Is|Foreigner|675818|e9ff017e261498ee3b7fd3707763b211|c93a1b|ebc439|1985|w|bk
Lambé An Dro|Matmatah|17143858|5471f44044e20d9f59d98c411892f09a|76210c|efc464|1998|f|g
Axel F|Crazy Frog|484231112|cdbd8be9ac3821d99acb4b160b9c254c|e9811e|5f8dba|2005|w|ce
Parce qu’on vient de loin|Corneille|138782813|ef6f1a474883ea9d8be2b81a09853073|a15d29|c99e69|2004|f|
Cartier santos|SDM|3015707071|640220bd3d80561118391eef3a24fb53|788e95|36393c|2024|f|r
7 Years|Lukas Graham|121239412|f6cd3eb9df8634eb5cd2ca4ff0458a65|6c89c1|b57e4d|2016|w|
Hit Sale|Therapie Taxi et Roméo Elvis|426047942|0bb30d5a22e0fa69e169f8bdaa448dcd|a61025|dbc246|2018|f|
Best Life|Naps et Gims|1503613682|3c7989ff6f272985ef3369e1ea8c5d60|63d0ec|d3ebee|2021|f|r
Avant toi|Vitaa et Slimane|1094348762|99e5c31f06fbd0c1ac28256e68c59c9f|cddee4|e3b298|2019|f|b
Attention|Charlie Puth|349385251|da7eb4c99604b2fda5f123aba3897850|ed5646|96241b|2017|w|
Vertige de l’amour|Alain Bashung|2238913|20a689dbb317417f5808e57a88672051|1f2422|7397a9|1981|f|g
Ready or Not|Fugees|15528003|cbc404543f45cf93465906b61ec85687|976345|1c2724|1996|w|u
Iko Iko (My Bestie)|Justin Wellington|1324559462|96b834af0523df5abf19dd40f59923c5|359f9f|89c9c8|2019|w|
Brown-Eyed Girl|Van Morrison|71647249|701ba85d824873a26adda00cdf330dc0|242a21|d2cfcc|1967|w|k
Run the World (Girls)|Beyoncé|66190265|bc927a6b67e8a16351a3de87ba94328c|dbe2cd|2d1e43|2011|w|s
Cargo|Axel Bauer|3145846901|ff39061280ff3b0b468fe2c91ddcf3da|3958a0|bc7769|1983|f|g
U Remind Me|Usher|969347|b1243a7f89bec5d034b82fec489f7221|71161d|d67f36|2001|w|su
R&B 2 Rue|Matt|4708087|49bd50a72f342f40a089bfc049c84528|e8e3d0|8f9683|2001|f|
All Along the Watchtower|Jimi Hendrix|4952889|021ddfb48a222859aa12da805116ca8d|d1a86b|4d1a23|1968|w|
Le coup de folie|Thierry Pastor|137092518|116359eb9a0fd55dcba197986a998677|f4e38f|5290ca|1982|f|
Ne reviens pas|Gradur et Heuss l’Enfoiré|811117432|cb796947a7677ddab4e190084b822653|775645|2e231f|2020|f|r
In the Name of Love|Martin Garrix|129313094|eed47f7aa8765df6c4e8891a4a70d298|139ac4|75bbe0|2016|w|e
Prière païenne|Céline Dion|1028568|1f9dcdb88445866995301e6f31a8ea2c|8fadc5|44637b|1995|f|
How to Save a Life|The Fray|7674865|a61a4b61f98acf37faaf35554d706b1b|794d33|341a0f|2006|w|k
Sugar|Robin Schulz|107471416|62cda7f414795d5cfb9fdb1201d9bed0|e1951d|8a4918|2015|w|e
Everybody Wants to Rule the World|Tears for Fears|88845911|5413c924601f881a7209bab7b1909880|dfdfdf|9a9b9b|1985|w|k
Quand on arrive en ville|Daniel Balavoine|789203012|5d55824e52e5173826f7e586e3b585e8|5f9dc9|255c84|1978|f|
NANANI NANANA|Gazo|3102004051|8baae1e2fffa2620a352c211692db837|c63f17|630d11|2024|f|r
Fresh|Kool & The Gang|541622012|ce8a9c1ef60532284757467acbdad821|3b508a|5398c8|1984|w|ds
Prayer in C|Lilly Wood & The Prick et Robin Schulz|7155162|c289fa9583500b2cbeace7bcb2466acc|0b3359|d9685c|2014|f|t
Hit the Road Jack|Ray Charles|4194411372|990aa44ba4492b98fff7e3c42bb61abe|be4329|a98077|1961|w|
Life|Des’ree|866829|798a04eb129a85e09ce654b336a44e9e|b3d0cb|212121|1998|w|
Ton invitation|Louise Attaque|983242|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2|1997|f|g
Self Control|Laura Branigan|4288159|e8d7d2bb9f156110a5be3734c246c99a|ae7f65|d3cac3|1984|w|kt
Hot in Herre|Nelly|2447436|632fa55096ecab62a0c2556fa9e958c1|dcca97|7c6c5a|2002|w|u
Whistle|Flo Rida|18232117|e92a46b7e2132f83a0416b0e4606c131|930f0e|7cbab9|2012|w|pt
DJ|Diam’s|3437460|fa2a5fe991d3373585a04662d7e3aea4|af8163|664a3c|2003|f|r
Demain|PLK|2222984647|52449c0fc4c0bfe15fea9f0936085cfe|c1886b|343328|2023|f|r
La Javanaise|Serge Gainsbourg|508426542|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336|1963|f|
This Love|Maroon 5|1165301|39fe38574c7af3181d1e56ad7c03fce3|9b141c|e88c72|2004|w|
Rocket Man|Elton John|1144863|56121010d25e75058e2cc817037ad19b|e4c994|293125|1972|w|
I Ain’t Worried|OneRepublic|1764283667|c86f870a3ea8782da239a9dd10315cdc|ecd685|b89856|2022|w|c
Material Girl|Madonna|723861|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d|1985|w|
Rayon de soleil|William Baldé|6274857|c601da5dd3e4af3c6447a84c7507fff0|bdb36d|926630|2008|f|
My Boo|Usher|601626|4c81883cd6884abb66cee03c49d8bbba|607080|3a302e|2004|w|
A Thousand Miles|Vanessa Carlton|983832|990e08407e928abdbb14db86e5563ed0|ebd9ae|802e25|2002|w|
Je suis ton meilleur ami|Aladdin|668944952|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1992|f|a
Last Christmas|Wham!|1036586|02a714c827c267c60b3d3d99ab4499a4|b01a25|68983d|1985|w|b
Get Down on It|Kool & The Gang|94556154|432ebc60ba4d20887d67ef6b3cece11e|dc655a|7e322e|1981|w|dps
All About That Bass|Meghan Trainor|113420702|14f6b5d6ab06d3bc46b15c67c15305f1|c37279|d7c89e|2014|w|
Je réalise|Sinik et James Blunt|15015565|be31f798437378da45c330bd1fffe25f|b4933e|5b4724|2007|f|r
Forever Young|Alphaville|698274|3cba7135b09c8e54f36a85ab857c5dff|b25123|dfc5a8|1984|w|b
Your Song|Elton John|880181|dba55570a13a8be5d20e457a75091dd5|c99f49|bbb7b3|1970|w|b
Is This Love|Bob Marley|2293791|6367879e2e914efb1a5e546c7492ca0f|c1a427|232421|1978|w|t
Paradise|Coldplay|14299589|e0dd8263dfed37c50a868abbf65fd7da|b7454a|aaaaaa|2011|w|k
Reine|Dadju|429974992|fb8bdd37b846a6249f59f0a9ab1d9b12|4d6c79|a3bdc3|2017|f|
Lettre à France|Michel Polnareff|1117105|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1977|f|
Le dernier jour du disco|Juliette Armanet|1490343272|8a5e52d2583e2a2c5c7d3d23d13f68d5|a93726|c9a463|2021|f|d
Feel It Still|Portugal. The Man|371593461|c088a8e43543bd7995f40cde3c174ab3|e9ac26|9a3c1b|2017|w|
Ai Se Eu Te Pego|Michel Teló|2266742737|e3c19cb3334ee3ecf382a524de21b8d1|da161b|1298b5|2012|w|lt
Magnolias for Ever|Claude François|743754|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e|1977|f|dp
Where Are You Now|Lost Frequencies et Calum Scott|1432930542|a7fb466d3186650ced59307edcf0306f|984a25|f0b08b|2021|w|e
Il est libre Max|Hervé Cristiani|6427339|ae2718fb001813dc0709e9c613d33947|9a4e0f|1fb92a|1981|f|
On ira tous au paradis|Michel Polnareff|1117125|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1972|f|
Sunflower|Post Malone et Swae Lee|602456552|1aa3dfe91b3e5d3bc71eca6b6e9c8d39|d81529|c7cff9|2019|w|c
J’aime les filles|Jacques Dutronc|540429|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1967|f|
Rockabye|Clean Bandit|134527024|c168fe238cb18692aa566791c7c6618b|569bcd|3c5989|2016|w|e
Week-end à Rome|Étienne Daho|775737962|dfd539d8ac6f69f865eedd7996058530|a88653|bbc2cb|1984|f|
Levitating|Dua Lipa|1124841682|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1|2021|w|pt
Hello|Adele|1174604652|55a45989edf6f4ed46793986d5a0b190|2b2a28|716f6a|2015|w|b
Pour les hommes|Vaiana|136864438|bbfc55c19870c019149e51710843196e|489acc|0f5a98|2016|f|am
Salió el sol|Don Omar|881482|f8966a58be5772f7fc92c3ad1de8d61b|685c4a|dcdad0|2006|w|l
Save Tonight|Eagle-Eye Cherry|15598892|a3a274790a8b242ec71692fc06cf2e4e|4e595b|bac1c2|1998|w|k
Un poco loco|Coco|430264232|e3c199427009ef0e293e164c7d4774e7|24266d|dc6e29|2017|f|am
Best of My Love|The Emotions|1026366|83f35e2f26cc3a3a9f75e727806cd92f|e9b023|734716|1977|w|ds
Nocif|Hamza|2150767297|2a429207ef802151317eee49a23a8bd8|b97c3d|59382f|2023|f|r
Without You|Mariah Carey|2442239035|b2a19bdb85ae451374e43b57cdf723f6|dfdbd9|a8968f|1994|f|b
Osez Joséphine|Alain Bashung|983903|9aa229d6245db52b6ac599d5641e8aef|ddf0bb|75956c|1991|f|g
Un monde parfait|Ilona Mitrecey|1906328537|6219c58156fdf99d315759a0c7da86f2|c0397d|ebc853|2005|f|a
C’est carré le S|Naps|2252173537|b7b84694589f0192ee6f1f24e7421f00|ae8265|2b3633|2022|f|r
She Will Be Loved|Maroon 5|1165303|39fe38574c7af3181d1e56ad7c03fce3|86151c|e88c73|2004|w|
Tchikita|Jul|132434634|50c3fbf871362f2fe45c9c1c4f25ce5c|152e2e|9c6041|2016|f|prt
Good Feeling|Flo Rida|65232772|7833d3bd55cd66c11528908dd7fe96a1|602c2a|9a8987|2012|w|u
Les valses de Vienne|François Feldman|2112726|fc9b7f0a547d5bd687c427ae7acf91d8|d8a25b|d0c6ba|1990|f|
Dark Horse|Katy Perry|71645436|fe781ecd9879a82beed80f6d3e80745b|dfb68a|985f4a|2014|w|
Under the Bridge|Red Hot Chili Peppers|785176|e3f1bee87b1d5d1313641762f375a3fb|493e23|a22e31|1992|w|k
Right Round|Flo Rida et Kesha|4162078|5b3f74432c67d166d5d69139a651c97f|a78553|5f4737|2009|w|u
Spider|Gims et Dystinct|2781673612|846d8e6289dfa92953e7b5bcd22683b6|212121|980f10|2024|f|r
Dust in the Wind|Kansas|855863|244d3ccecdf95e7117d26e2c7f3d37e0|ba7c4e|863631|1977|w|k
You Can Call Me Al|Paul Simon|6599483|058edc4c7cf3f0beddb66abc15444bbf|e2e0de|8d8b87|1986|w|
You Spin Me Round (Like a Record)|Dead or Alive|1270621792|2f9a0f7acbb8726a784a0b14d8ad7c49|422c38|c58f92|1985|w|p
Ride|Twenty One Pilots|99976954|dbbde1014cda9b101412a8e27add0ad2|4e2e2b|8c8b8b|2016|w|
Milord|Édith Piaf|3156607|027a79885c0c4ce70cb058c35128634b|cd3226|212121|1959|f|
Olha a explosão|MC Kevinho|909701872|344baf007c03586736c7e7f2e66083d4|e9ba25|e8b09a|2017|w|lp
À la faveur de l’automne|Tété|614534|38deb9a862359171981ec70717b58ad1|98857b|594940|2003|f|
Hymne à l’amour|Édith Piaf|29190691|10f0b233da7b74200375759a65c3247c|b2974d|39331d|1950|f|b
Le pouvoir des fleurs|Laurent Voulzy|1082083|058ac7ef74e6499c05fba9b4dfd05fc0|f9efc7|5c4e4e|1992|f|
Firestone|Kygo|90726629|28a8beab24b92bcbbd1e80df83c4bd24|101232|6b3225|2015|w|e
La plus belle pour aller danser|Sylvie Vartan|3819673981|b0f2dc95991ab300b343f5b87c9c0057|3f95b3|de9673|1964|f|
Sobri (Notre destin)|Leslie et Amine|14896901|42909283f33f7fbd04bf342481ef8202|de8b2c|7c5a3c|2004|f|
Could You Be Loved|Bob Marley|2542703|8d66bb5d623fed6a464415dbc744df21|f4e08f|c34139|1980|w|t
Un-Break My Heart|Toni Braxton|67163992|cb185c2e379f6539745512a323622ff9|e28848|572e26|1996|w|bs
La dernière séance|Eddy Mitchell|923186|4337e791013ed725188b46c22de05d79|ede248|c62436|1977|f|g
Need You Tonight|INXS|428612492|7c9b16786333cc2ef4cd1b8984766600|b97e58|514035|1988|w|k
Caroline|MC Solaar|1421656882|acbadc3eaf25a56c0cd3427a26f8e7a4|1d7c65|261c1c|1992|f|r
No Stress|Laurent Wolf|1382734172|d726208d12d4fefa1a38d4d9243a3182|3ee9d3|8fa0f4|2008|f|e
Stay With Me|Sam Smith|111780376|231c66c0ed260c708163eff3bb8458da|232322|6c6d68|2014|w|
Le Sens de la vie|TAL|62033176|b1688f2f67dc1885aab36079aaa0d73d|c61f1e|0d3a45|2012|f|
Dur dur d’être bébé !|Jordy|3068705921|7337c38e10574e8e7327abdbaee32b32|f6d4a9|ba7d51|1992|f|e
I Don’t Care|Ed Sheeran et Justin Bieber|678017492|45a1c033dabe1e25689db3f8c9624042|e0e0e0|6d6d6d|2019|w|
Fortunate Son|Creedence Clearwater Revival|96466138|7ada3abad33c88c4cb2354623b4f4700|322e21|d9d4c6|1969|w|k
Ain’t Your Mama|Jennifer Lopez|122450802|ad148abf988309facb40399ba4a54cec|ede4d4|eb5c4e|2016|w|es
Je suis venu te dire que je m’en vais|Serge Gainsbourg|89077407|bf404f557b3b833e25367e26bb7248c7|d51570|2e3133|1973|f|
Je t’aimais, je t’aime, je t’aimerai|Francis Cabrel|72066529|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1|1994|f|b
The Way I Are|Timbaland et Keri Hilson|4685514|016ad07cfa4af4432d766abc25c9ee8c|bf2e1d|cce1d5|2007|w|u
Encore un soir|Céline Dion|130855172|cf58cd38712048fcb112c6d56d8452bb|e4e2dc|343330|2016|f|
Stronger|Kanye West|630827242|8c6578a2099561992fb7544e6826f767|8c347d|c97668|2007|w|u
Ça c’est vraiment toi|Téléphone|3256027|aac2d20da0a381b6f3ad4289da140fbd|689bcc|dbcc16|1982|f|g
Sur la route de Memphis|Eddy Mitchell|2501182|ea4422f1e9723eebbc3708d754fc5540|7ab56e|e0e0e0|1976|f|g
Trop beau|Lomepal|583177742|a3fe9416859bed917f91aaa720aab1a5|7dd9ca|1fa2bb|2018|f|r
Knockin’ on Heaven’s Door|Guns N’ Roses|505510232|c32f893b8670d5a3d9b1e70078bbc8fa|1494cf|2a3392|1991|w|bk
Qui saura|Mike Brant|3130521|45f50c39ea94b57b43c7c447a6da79e6|212121|a49f7d|1972|f|
Pony|Ginuwine|82524066|38c0c017547d988dd1caa76250927641|282e2e|616265|1996|w|s
Beds Are Burning|Midnight Oil|13158212|b3c13f6fddafdab5e9325888ba565e02|d4873d|532b23|1988|w|k
A Sky Full of Stars|Coldplay|78129603|b8caede4e53ed433a2566d9fec29d638|28292c|8d8e90|2014|w|k
Bad Habits|Ed Sheeran|1409072752|63af28b4e046c59293eaf313be13f8f7|da1816|790c0d|2021|w|
Red Red Wine|UB40|3125744|67649d26b73794c3f2ad26be81a7b343|186bb0|d22734|1983|w|t
Ain’t No Mountain High Enough|Marvin Gaye et Tammi Terrell|646327092|7beb28379235585e5c8376d11776479f|e9b921|253b8a|1967|w|
These Boots Are Made for Walkin’|Nancy Sinatra|71323824|5c3242cc98cf23a2f434d229c29a4fc6|632e27|d8924a|1966|w|
Chez Laurette|Michel Delpech|2232685|383a087d7e5812cd69ec0b503b75a48c|cddf3b|a5872b|1965|f|
Boombastic|Shaggy|73323486|71828a0418fca038185f4bc6d20b3f2c|ebac37|8e6640|1995|w|t
A Little Less Conversation|Elvis Presley|404045132|d967cd9b193020c408dd9edf45bd3acb|c2c8c9|5a5e5f|1968|w|k
Locked Away|R. City|102671422|78cd793d988ab34cfaac4ba5220bad9e|1c2724|99875d|2015|w|eks
Le rital|Claude Barzotti|3750797642|0346d545b6f25c5071f294fc9914f649|0e3e3a|d1a471|1983|f|d
Thunderclouds|LSD|539082112|cff4b1cb06e265b6a075cd7c5966dfc2|bdbe13|3eadec|2018|w|
Mr. Brightside|The Killers|71955234|727528cdf2e2a99d397e872fe2bd856e|2e2e2e|595959|2005|w|kp
Thinking Out Loud|Ed Sheeran|79875064|b1d763da698c38bde6a526c8220ca0ea|1ccb56|157534|2014|w|b
Save Your Tears|The Weeknd|908604632|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d|2021|w|s
Manureva|Alain Chamfort|3567948341|a566b48e6c2e184260a6489afcfdfc73|869387|e26d86|1979|f|d
Promises|Calvin Harris|542335432|0462e8724b04151a5d347b0b06579272|d58c7f|81564f|2018|w|e
Ceux qu’on était|Pierre Garnier|2642921822|baa90f22946e96de73fa5c493dce7b98|cbd6df|8f8884|2024|f|
More Than a Feeling|Boston|84340025|7e09ecb0a9944d65cc3902d60c0677f6|c4412b|45a8b8|1976|w|k
Have You Ever Seen the Rain|Creedence Clearwater Revival|86391911|2662bc3d67ae7c0b2c737a881683b55e|402213|e7bc94|1971|w|k
I Can See Clearly Now|Jimmy Cliff|830196|a44cfa1bba8393056c6c61b853ecbd68|d79136|895030|1994|w|c
Elle me contrôle|M. Pokora|3140433441|6e25e34232d2eabf138dd09ba4bee997|1165ab|bf7f13|2004|f|s
Douce France|Charles Trenet|413669852|a9cf041400807e0d65a2ecb9c292c209|e0e0e0|8f8a8a|1947|f|
Part-Time Lover|Stevie Wonder|24967291|df498fc2f67f2ea6411e5429e2dcce5f|434290|d6649a|1985|w|s
Mamy Blue|Nicoletta|1124793|4f5172e0b45f16c4b20f456e18d565eb|32312f|706e68|1971|f|
Le chat|Pow woW|2149985|68c89f5157a2366279c20f5b6aba5568|f0ee69|af9133|1992|f|
Ordinary|Alex Warren|3210709941|f4246416b5e3e71a35adf1e2cbe98bfb|f7ddb9|b7805d|2025|w|
Golden|Huntr/x|3412534581|e54bda0628749119f7a9a05b71b40283|a6abd9|962351|2025|w|c
Heat Waves|Glass Animals|1040154662|04ea51c6eb90a6208f2e47da861cf1a5|eb45ba|d3c2f9|2021|w|
Unholy|Sam Smith et Kim Petras|1905751117|bd454eaa5398663a32af7fca8633b245|504e49|bbb5af|2022|w|
Set Fire to the Rain|Adele|1174603032|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2012|w|
Moi j’ai pas|Soprano|576891362|068e22b2f7fcec6fddaa78ef09161580|cba731|6e4929|2007|f|r
Sweater Weather|The Neighbourhood|66506871|6f55ff3cc5c478510c948024e95cf8d6|b5b5b5|6f6f6f|2013|w|k
We Don’t Talk Anymore|Charlie Puth et Selena Gomez|135971346|bde6236807d97b6980d1660ea85a0872|7d6d47|eeb480|2016|w|
Meet Me Halfway|The Black Eyed Peas|4284028|d024eaf6914249ee8a16acc002352b4b|9d9f27|1f1f24|2009|w|
Moulaga|Heuss l’Enfoiré et Jul|828076942|bab40e9924a7f59b61adc32aca991562|bb9bb6|b1e9d7|2020|f|r
The Show Must Go On|Queen|4092326741|9a3d400b9397879df564df1d0a66c69a|062e41|b39443|1991|w|k
Sweet but Psycho|Ava Max|539562302|27b9039fed11398a5a3034129656f8fa|961724|db647c|2019|w|
Christine|Christine and the Queens|441137172|d9fcaf9ab19436cce27af945d86eea98|0a1438|b9b3a4|2014|f|
Smoke on the Water|Deep Purple|14619515|d596a3cb82b9200b0781a02ba4f086bb|7f89aa|463c54|1973|w|
D.A.N.C.E.|Justice|10284909|d779ba5bc3bb32475a78909d97cf8964|360c36|a8853c|2007|f|e
Take Me Out|Franz Ferdinand|4315684|f274cdbda80d97a785e001848378dd29|d89215|f9f1c7|2004|w|
Pilé|Mauvais Djo|4020979891|b6364dcbe3436b723aa844aff15768f3|843220|244183|2025|f|rp
Pocahontas|PLK|3862146511|da047273c9d96904ebb7d2585fcb5021|b6946d|cbe3e2|2024|f|r
I Like It|Cardi B, Bad Bunny et J Balvin|482986842|9617334140532d2a13584042f38e67fa|126c89|c3b71d|2018|w|l
Jeune demoiselle|Diam’s|3437122|9846f37dbbee4fe65ee6bdd3fa6021d9|bd80a7|e2dfdf|2006|f|r
Montero (Call Me by Your Name)|Lil Nas X|1283264142|fc939e4030254f80bd90b616f2a1d0a6|3b6196|85684f|2021|w|
Give Me the Night|George Benson|5094396|f5ba2db8882ce303eccd3407620a82f1|c7b02c|4d756c|1980|w|dp
Bella ciao|Naestro, Maître Gims, Vitaa, Dadju et Slimane|571858272|e548f37effabe86ee07ac27594bf3a18|786d0f|939170|2018|f|ct
Le petit pain au chocolat|Joe Dassin|561696|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1969|f|
Message in a Bottle|The Police|2525861|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1979|w|
The Magic Key|One-T|3026450|9cfb5cd0988bea84e0d30782865e48c7|e0e0e0|8a898e|2003|f|e
Holiday|Madonna|723836|329c772be6103678d4c53c43d293cd51|8bb8d5|86580d|1984|w|dp
Lola|Superbus|3198384621|7b12f5b587d554e76efffe770b19aeae|8a6845|e95c89|2006|f|g
Bailando|Paradisio|6737110|3d336bb0861a41d6260eae8dcbb484cb|ce236e|9acaec|1996|w|elt
Get Ur Freak On|Missy Elliott|671140|d506a6d8b28483240daee6f379fd866c|5197b0|375564|2001|w|s
Womanizer|Britney Spears|82199332|16d60157d51a9e21ffac61b50a7d02d0|b12f26|bca376|2008|w|
California Gurls|Katy Perry et Snoop Dogg|17135110|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e|2010|w|t
Work|Rihanna et Drake|118190298|4fc5f387624c25de0ec96b4719e3a36d|d51f25|75181a|2016|w|
Laisse béton|Renaud|2518028|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1977|f|
Mood|24kGoldn et Iann Dior|1283264632|2bc3ee63eaf3e5515a100a4a13a64d1d|c89753|7c5732|2020|w|
If You Leave Me Now|Chicago|3616306|9fb83435f0d9bfee9397100320c59cfc|765b3f|a8a57c|1976|w|bk
Lost on You|LP|3785938712|1820858941ca95542f36c3dac0f134f9|edead3|8d897b|2016|w|
Whoopty|CJ|1133171992|4c342fe09156a670a01d3e30d5d95f03|d9bf16|a61110|2020|w|u
J’entends siffler le train|Richard Anthony|2052657|7e75ade4324a800368af512db97fd561|db161e|670c0e|1962|f|
J’oublie tout|Jul|75867418|4b706cb4bc491163765f1daf29ce74ac|b3ad9b|4f4c44|2014|f|r
Nothing Breaks Like a Heart|Mark Ronson|595074062|910c324a41631bfd1a6e126d6646e2c7|be787d|695859|2019|w|e
Yellow|Coldplay|3128096|970dce98eeea6729244c0ae71707a83d|cc7c14|212121|2000|w|k
Smack That|Akon|979041|bc4d98904d61661cc6d7dd53745340d0|f1d476|91653c|2006|w|u
Respire encore|Clara Luciani|1366461822|70bac812a0e9b7cf1d724d95d37ab490|0b4d74|6f8eaa|2022|f|
L’autre Finistère|Les Innocents|355615171|c535ea2856f5dc47030c9ef4c8e2fff9|ebbb39|b55128|1992|f|g
À la folie|Juliette Armanet|455225312|62ebdf5e733890c90025df6e6b37efe1|bad4eb|351f16|2017|f|
Mon coeur, mon amour|Anaïs|1087766|45ab288416fab6e4b958560372de3970|f6eacb|bf7964|2006|f|
Only Girl (In the World)|Rihanna|13529563|3a12c64bb52a167944783878ffe41f02|b42271|e37a83|2010|w|
Liberta|Pep’s|1066626492|48425b73f6b7ebdfe22ef1e77839fff1|387690|82e965|2009|f|
Whole Lotta Love|Led Zeppelin|78671026|a5fdd04471cb7d6ec8a663621bdd9bee|91a4c3|466b94|1969|w|k
Ma Baker|Boney M.|1049893|5b95e4fc13571a55f02478665f3e2ec9|d67959|d9a8b7|1977|w|dp
Tusa|Karol G et Nicki Minaj|796342592|7f4412829dda081518fcad597601c778|b888aa|8a4e66|2019|w|l
Uprising|Muse|4195713|79845461299661387ade37f8e34d643c|d88529|9d3d27|2009|w|k
DJ Got Us Fallin’ In Love|Usher|15597245|b5df072f3a995bb40c2f78f6c3e0fac7|b83a66|d5acb9|2010|w|s
Non, je ne regrette rien|Édith Piaf|3156614|027a79885c0c4ce70cb058c35128634b|832e27|212121|1960|f|
In the Air Tonight|Phil Collins|134036212|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1981|w|k
Soirée disco|Boris|2702363|34da7b43e70eaba610a0200963eb9b44|212178|e0d416|1996|f|e
Girls Like You|Maroon 5 et Cardi B|511045842|32e94f2fc473eeaeaad88149074c534d|56e3ee|b6b9ba|2018|w|
Mr. Vain|Culture Beat|29794781|a652433c79217dc6e885cfa28428f174|c97b2b|332d4d|1993|w|ep
MMMBop|Hanson|88685889|394c44c400a9786a9582a7fed308622e|d9c516|df6421|1997|w|
Complicated|Avril Lavigne|15587465|1130d6301d5e87976279ea2f706fcc26|2f2228|8a6556|2002|w|
L’horloge tourne|Mickaël Miro|1355390072|359dfa3b6363a639808e3952e3104877|911050|155d97|2011|f|
T’en va pas|Elsa|6915000|5e7b70fec36bffee5c6ea4158d84f85f|cf925d|4e4136|1987|f|
Chante|Les Forbans|3155637511|1bff20b2b5d707b476eaa63a1ea5b863|5193c5|ad113b|1982|f|
À ma place|Axel Bauer|922213|4bb05d1f18c71b5feef63fa43be02098|da1d21|dcc531|2001|f|g
(Sittin’ On) The Dock of the Bay|Otis Redding|495824392|539e2e0041a338e69e2aa4b3469470f7|1492cb|23292d|1968|w|s
Go Your Own Way|Fleetwood Mac|63480990|9732751ce91d786dcf30069853697078|f9f3c7|212526|1976|w|k
Good Vibrations|The Beach Boys|3091992|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1966|w|kt
Una storia importante|Eros Ramazzotti|1046670|537cda30c72562aa62c815982e62f7ea|c33f34|3f3335|1985|w|b
Roule|Soprano|576857922|6654fc4964106a5e535f68aa8616f852|14bacf|78e0e9|2017|f|r
Long Train Runnin’|The Doobie Brothers|3616544|74b91372c66dbd964477b92cacca31f4|7aaae0|4f719c|1973|w|k
Woman|Doja Cat|1410738042|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833|2021|w|
Walk This Way|Run-DMC et Aerosmith|994702|6d818c116450680a05bf66d5cc146e6f|7c6e46|3e2e28|1986|w|u
Stan|Eminem|1109730|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2000|w|u
Hey Jude|The Beatles|116348632|c65b3bd84e81056e060be144381c06c8|d91e16|e8ce19|1968|w|bk
I Want It That Way|Backstreet Boys|13141170|d61eaad8f321ea876a5f5c7219aae892|b2d1dc|6a90a0|1999|w|
L’assasymphonie|Mozart, l’opéra rock|3664988|95909e24bb21a434282a483766ef64b5|23201f|70696b|2009|f|g
Wanna Be Startin’ Somethin’|Michael Jackson|831216|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1|1982|w|p
C’est chelou|Zaho|2243981367|b22c8631c2c39d4d3b7f70ef90ebafae|998b5f|5a4d39|2008|f|
Replay|Iyaz|6276158|6b093d7c306d5b0b7dec96167f490b1a|b38143|e3bf98|2009|w|
Hier encore|Charles Aznavour|89311277|5a5023b673b3ae0517ead79dbd648753|b77c53|e4d3a7|1964|f|b
Ça va ça vient|Vitaa et Slimane|698843302|947abdfad4ac5a9cd671e8c2057fcd00|1a2229|69564c|2019|f|
Let Me Blow Ya Mind|Eve|1089861|e6fbd16f5088fc0d10f88b4bcd498002|db1617|6b0b0b|2001|f|
Iris|Goo Goo Dolls|4290138|fb8ad0c24c1a3fef50c7ec20f157923b|a8ced6|788c9e|1999|w|bc
Nathalie|Gilbert Bécaud|3105016|99636bd2b30ad42b4a71194b2efb95e3|a59d7e|212121|1964|f|
Les Rois mages|Sheila|739619|7e07c593ffb04f217a95f6de0e11d94f|15d9d9|1a5959|1971|f|
Jolene|Dolly Parton|114422238|d47fc7a27a0d40cc2a8c119ed2bc53b7|f6efa7|936443|1973|w|
Que je t’aime|Johnny Hallyday|14113667|d2981a54a1c573fc1f3e393da9a7e511|8b8a86|454f52|1969|f|b
The Sound of Silence|Simon and Garfunkel|612001|ab429b034494ab630e9af6a8f5ac395c|271b2f|d98c76|1965|w|c
Daddy DJ|Daddy DJ|3477676331|67aa07785540ab0ce4f581f6d68088f2|0f5d9d|5e9ac2|2000|f|e
Freedom! ’90|George Michael|10392088|4c9fd7e1257024bff5be2a795fc7e5ca|d9b091|7d5043|1991|w|
Shotgun|George Ezra|472898512|34b2fe66c53c7d4fc1b79a8dcb5eb797|604227|b18175|2018|w|
Mr. Saxobeat|Alexandra Stan|1077700822|db4742f0de5cb533a9041cdbbfd69d56|c9997f|d22d2d|2011|w|t
Lose Control|Teddy Swims|2319265555|fb2f549900acdfaefeee8c718e42037b|bf4613|672c13|2024|w|
Cruel Summer|Taylor Swift|737967292|6111c5ab9729c8eac47883e4e50e9cf8|f8b6cf|6eafd8|2023|w|t
Anti-Hero|Taylor Swift|1976903157|f571cb780b339ec087201b1cea53c3d9|b97e67|733d3e|2022|w|
La femme chocolat|Olivia Ruiz|2174845|1c58a6b22f56c7ae9400ad11112cb3cb|dde4e2|212322|2006|f|
Hollaback Girl|Gwen Stefani|2426753|c133e6ca154037e1de95fb82475d206b|dedcd8|8d8983|2005|w|
Get the Party Started|Pink|655356162|f76b7f5766941d1ed591ebab07ac459d|e9bb9f|a1528b|2001|w|p
Katchi|Ofenbach et Nick Waterhouse|395273652|eff7e053c46be60de5aae20daac7ce1a|d91623|6c111a|2017|f|e
Échame la culpa|Luis Fonsi et Demi Lovato|427935102|3e8b9d9d878db36bd594c0347b61791d|7d3849|cc7978|2017|w|l
Mais je t’aime|Grand Corps Malade et Camille Lellouche|991348192|229104f78f9aa6d82fc6b9cc256d680c|252525|d1d1d1|2020|f|b
Bling Bling|Kaaris, Kalash Criminel et Sofiane|423222682|3c760d285b29feccc23b7f5f6c5328d7|a08c64|5f482d|2017|f|r
Au nom de la rose|Moos|2424143|e7070fcffac96372fb5d713fa751b4e5|1d5b6d|699ebd|1999|f|b
Bailar|Deorro et Elvis Crespo|123342984|9a94c366a34d1d11dbc3144aabc712f1|b84b12|eec68b|2016|w|elp
Côte Ouest|47Ter|700174772|ed05487af51597f1659355870e13a266|f29a93|815866|2019|f|
Never Going Home|Kungs|1372169352|552d4b14030ff623aa13567f27705b68|bd452a|cba88f|2021|f|e
What About Us|Pink|415238442|a0ca592cf963bdab9f8da72ff7bbec38|b51235|a1a18c|2017|w|
Derrière le brouillard|Grand Corps Malade et Louane|1483940232|cb9d3e9131f763943239cc0258f502f4|1f2326|b4b8bb|2020|f|
Été 90|Therapie Taxi|1174144532|4864326bb55c52bb97ba34fa03a2b084|2b2f32|6c6e71|2019|f|t
Fade Out Lines|The Avener|93477518|72a02f7727eaaa38c6faa2ed3eec9d4f|10213f|1e6d9a|2014|f|e
Tuesday|Burak Yeter et Danelle Sandoval|131343028|69dde5927562f215641440d70e5e4032|bb74a4|521f2d|2016|w|e
Un jour, je marierai un ange|Pierre de Maere|1586442032|4d960f2e5427308cef3d0dce02f00179|b0531f|2a408d|2022|f|
Cold Water|Major Lazer, Justin Bieber et MØ|129011638|87c01ce636cf8990615f0e554db40615|1f4598|0f1d3e|2016|w|e
Tombé|M. Pokora|662914662|0a02dce93d3c2e9100a204a3cf246213|090c57|bc138d|2018|f|
You Never Can Tell|Chuck Berry|646290952|f3d66e855e15ac75c9e3a085aa6697b6|ee8150|994138|1964|w|c
Andy|Les Rita Mitsouko|355704311|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8d8d8d|1986|f|gp
We Are the Champions|Queen|4092339021|3856be3ba91c7009c6e469d9e57c7ea9|6f2f29|a28370|1975|w|k
Game Over|Vitaa et Maître Gims|72544835|11744a714666d225845be42d004a7c93|eec8b0|6f6682|2013|f|
Rue de la paix|Zazie|65707467|f490d6c5ffde99ac9d96d3648bf6bbf9|e9e4d8|9d988c|2001|f|
Le monde est…|Psy 4 de la Rime|15557208|b733e96c925ec2b9884f278d872ac208|497478|1c352f|2005|f|r
À toutes les filles…|Didier Barbelivien et Félix Gray|16943485|7ebe88c2d431ce5707d724cc0c754dfd|383987|c1774d|1990|f|b
La valse à mille temps|Jacques Brel|70780721|a7ba2afc06460877b154f134d5ee2b44|22a4b0|e2dfd6|1959|f|
J’ai un rêve|Raiponce|595453792|1a2c9c25e5a8e8a236b1735d13c8a130|aa835c|66452c|2010|f|am
You Rock My World|Michael Jackson|13129211|d602fda192ef89e16da0768448dfe4a3|b03847|e0e0e0|2001|w|
Ironic|Alanis Morissette|109843304|ced5038290198230816f80f576819e2f|ad553b|e6e6db|1996|w|
Eternal Flame|The Bangles|608748|938d17e5a07d6178bcabbe2349a79ba0|9e9e9f|6a6a6b|1989|w|b
If I Ruled the World (Imagine That)|Nas et Lauryn Hill|1015332|dc3d7abec463b08a0586c4e5680e2c22|92614b|442a26|1996|w|u
Un homme heureux|William Sheller|982917|bae420693f2aea9d59825d5f5fd38445|e2af6a|9f5c3a|1991|f|
I Just Called to Say I Love You|Stevie Wonder|538709362|36aaf615fe6f66a6778bad4b501be11f|b97b49|6a4b3a|1984|w|bc
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|1065728|e706cc2268f59e8555a82c6a0dc999e2|1395bb|d89349|1991|w|p
Starlight|The Supermen Lovers|3412535111|6dae429c8d53b8a6ab4a0e5f3c592924|d48923|e5cb68|2001|f|e
J’te l’dis quand même|Patrick Bruel|600884|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1989|f|
C’est la fête|La Belle et la Bête|84363773|bf7e7da153ff2df26072eb9aed761efc|e8b238|a25e1f|1992|f|am
Soyez prêtes|Le Roi lion|3117860|800bb546d0f86e60bccdb093b8664f6c|e56932|b9122a|1994|f|am
Elle|Sniper|15555039|40da4bb4dc511f56ac5fb42009bb48b0|7b6c53|b6aa8a|2006|f|r
Get Right|Jennifer Lopez|611716572|67dfac3d3c48b6d2006c040129767492|bc978b|e0e0e0|2005|w|s
C’est comme ça|Les Rita Mitsouko|355704321|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8e8e8e|1986|f|g
À nos actes manqués|Fredericks Goldman Jones|730170052|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323|1990|f|
Birds of a Feather|Billie Eilish|2801558052|5d284b31cb9ddeb1a0c79aede5a94e1c|0f2c44|666962|2024|w|
Wuthering Heights|Kate Bush|2173947547|4cf15986426e5e453e38edf60bc1b6ba|eaad2d|b23428|1978|w|bk
Nuits d’Arabie|Aladdin|668944902|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1993|f|am
Gold Digger|Kanye West et Jamie Foxx|1184309|7cbfc94084895e59b5a313a98ab1bd9a|583115|716d64|2005|w|u
Stuck In The Middle With You|Stealers Wheel|1577612|b65a1c01d946c85c3ea488704f05202e|e0ae39|67351a|1973|w|ck
L’encre de tes yeux|Francis Cabrel|72064755|bf5e9636fded60faa8624487de80bb30|2c3834|8b8f8c|1980|f|b
Ride It|Regard|708907602|c7abf65b190c825054f29b55372619b3|f7b2b4|2e678c|2019|w|e
Aller plus haut|Tina Arena|895409|d02b7e08ee7ffe1e246e03d486a429be|d97036|f3c6ab|1999|f|
Last Nite|The Strokes|15615270|99bfc862c81431e2b794f45b8d627ab0|edbe4a|3b99ab|2001|w|k
Money for Nothing|Dire Straits|84885581|158d2c0837812bc9c6c41b31b7565c5e|9fbfe6|553a3c|1985|w|
Respire|Mickey 3D|3092637|de49b3da171ebccd076fd4befb6f8b80|55665c|a4b6a6|2003|f|g
JCVD|Jul|701987322|b8472fc37fca9e1fbbbb38499075eb0b|604faf|1d194a|2019|f|r
Shower|Becky G|77861338|3c646208f455371fc46c45078a414fc7|cd3029|cb866b|2014|w|
I’ll Be There for You|The Rembrandts|769477|fb6f0ec1ddb0dcc34df95fa186b668a3|bb7e13|cfb78a|1995|w|kc
Roar|Katy Perry|71645431|fe781ecd9879a82beed80f6d3e80745b|ddae81|f4e1cd|2013|w|
Hey Brother|Avicii|70266758|ec97306735b46ec334e0ce562290775b|dddcdd|262626|2013|w|e
Petrouchka|Soso Maness|1374440512|7e57ff7f3a3a47d9942e675722ef5076|8caed3|998578|2021|f|r
La seine|Vanessa Paradis et Matthieu Chedid|794969812|8b781a3225c951c26f8c19c886609bbc|557568|da9a92|2011|f|
Roses (Imanbek Remix)|Saint Jhn|2503237821|a55e0ed85d09c0f1e89bcd11356d1f3e|e0e0e0|4f2e2e|2020|w|e
Meleğim|Soolking et Dadju|869941882|6eea66d94faa268fc4e4997e08949139|6a4b1f|aa8557|2020|f|r
Wild Ones|Flo Rida|15269141|1d2540f454fad844251105b78ec4ea7b|c43c13|dbb018|2012|w|u
Dusk Till Dawn|ZAYN|403074632|a16b3974bb938cf6fdd290ea8c60baf0|0f1735|dac8b7|2017|w|es
Everybody Needs Somebody to Love|The Blues Brothers|13100386|42d3434de68154d0e493d7a069cb934a|3a4d93|c2bb41|1980|w|cs
Cocaine|Eric Clapton|62497875|31f940feb1f69f667bced50a01cbd730|a98a4c|66481c|1977|w|k
Telephone|Lady Gaga|734508702|fad7de079aa103d60ec1e2d1582c2281|323230|cecfce|2010|w|
Je fais de toi mon essentiel|Emmanuel Moire|778351|9b7f66deb89d1de1bad1d8f2d6b1458a|bf8e60|c4d3e5|2005|f|
Les bêtises|Sabine Paturel|769250892|5caec9e0489a8d1d22e446e50be121ea|344476|a2553b|1986|f|p
I Have Nothing|Whitney Houston|7675404|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d|1992|w|bc
Boulevard of Broken Dreams|Green Day|427638182|82473dde6be27d6b576d5a4a8dfb5c83|ab4136|3ebcd2|2005|w|k
Comportement|Aya Nakamura|357548311|a17b25872bc98b8c266a42d45f268d33|38393f|cdc0d0|2017|f|
No Lie|Sean Paul|136341512|035cf1c66c42388959a3cdf0465018c4|0c5776|7c2237|2017|w|
Another Day in Paradise|Phil Collins|134036248|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1989|w|k
Boom, Boom, Boom, Boom!!|Vengaboys|1802253167|41e71f8047038de8d35f1e378c518cf7|313981|cd8439|1999|w|
Walk This Way|Aerosmith|2061077777|0452f403863e9c216eff7e975da2c765|d3a255|935f40|1977|w|k
Shout|Tears for Fears|88845907|5413c924601f881a7209bab7b1909880|dfdfdf|9a9b9b|1984|w|k
Vous les femmes|Julio Iglesias|372618481|55919aa8d0afa02ff2cfa84d3215a5be|ae8065|5d5441|1979|f|b
J’traîne des pieds|Olivia Ruiz|2174844|1c58a6b22f56c7ae9400ad11112cb3cb|dde3e1|99a29f|2006|f|
Somewhere Only We Know|Keane|71967077|2fdd940748ac6ebd97defa13014953f7|45979a|e37916|2004|w|k
Faith|George Michael|8146779|f24a4351040ae09175cbd775607aafe6|966348|261f1c|1988|w|
Gabrielle|Johnny Hallyday|2254111|58bb270f77a016d052cf2b657317d916|d27f37|653b2a|1976|f|p
Kung Fu Fighting|Carl Douglas|3803084342|fd43bb2fd8e6b6248bf426affc8b8dfd|a54419|4a1017|1974|w|dp
Love Me Like You Do|Ellie Goulding|111780476|a4f27af1979fea932093403aa14e549c|c1d9dd|7a644d|2015|w|c
Play That Funky Music|Wild Cherry|1067076|e6f5bc9660b61f7e99c8eb3a108a74f8|ba162c|d56a57|1976|w|dkp
Mwaka Moon|Kalash et Damso|416053412|0069382796f9627c85c8c30069b0238c|262827|cecece|2017|f|r
Laisse-moi t’aimer|Mike Brant|936960382|ab5358aa1a74e3e23a3892b62630ec87|072e3b|edab82|1970|f|b
Love Me, Please Love Me|Michel Polnareff|1150880|40c841e93cdf64f89a4a6d8eb8aa107c|f2c57f|c67454|1966|f|
Le Loir-et-Cher|Michel Delpech|1572077|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed|1977|f|
Don’t Go|Yazoo|14619290|cfb481d66afa57b04fd66086b1e8c1b5|58494c|9892a5|1982|w|e
I Try|Macy Gray|15175385|c68c524bca29e48dff44d2eacb719e43|2d4a5d|728f98|2000|w|s
Come Together|The Beatles|116348452|aa94ab293730bb7845d2aa8c672b2c29|a3d9ef|495a54|1969|w|k
Bootylicious|Destiny’s Child|4006939|6569bbc2ccd786c051555084ebc9b355|a15a47|441c1b|2001|w|
Waterfalls|TLC|1043894|3134fd3fba883b4e6c8df8dc1487dbef|bf4319|502d1d|1995|w|s
Be My Baby|The Ronettes|12809317|7d657744d18b2ad5bf18302f4aa39c5a|f3c59e|803554|1963|w|k
Saturday Night|Whigfield|1768115937|4bbcbb8857a7d87fac65b5978696af3c|e79635|efd8a1|1994|w|e
Englishman in New York|Sting|2525863|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1987|w|
Starman|David Bowie|107471926|23bdeda0503dec55e7ba6a9f56d0c3c2|b67d45|59422e|1972|w|
My Sharona|The Knack|3248376|14c4093d20e4147cb1b07d001239eba5|4d5055|dee3e1|1979|w|k
The Power of Love|Huey Lewis and the News|3116046|947835de11de3edaf23440d0078b0a92|dbb836|826938|1985|w|bck
Stereo Love|Edward Maya|15543069|8e8556627cc542e882ee0b76cc04651f|c99a79|825237|2009|w|et
La boîte de jazz|Michel Jonasz|1964120097|ad90e6bf779d81f4fdbc354d78282eef|2b2f54|d36d27|1985|f|
Ma sœur|Vitaa|1118207|9ee1ba6eb7de985e790e7271c6224b6f|efe6d2|c48762|2007|f|s
Sexbomb|Tom Jones|2459527|be7a8eaf564cca20a4e76a72cb39aa74|d21b3b|d06a7e|2000|w|
J’aimerais tellement|Jena Lee|2591053472|1c8ed56269cbc7723093307624df6853|22bee9|7cdaf1|2009|f|
Paranoid|Black Sabbath|74062292|2e4dbd533ee46c7a712c5fabfe284fb3|212121|8a8a8a|1970|w|k
J’me tire|Maître Gims|72717406|a48a99f7fd9c42d9de770de4543b4b86|cccac6|95918f|2013|f|r
Close to Me|The Cure|409670312|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1985|w|k
On se retrouvera|Francis Lalanne|2781933|4bffef5a12f0aad8a24ad9cb4c065fc1|8fb6d5|9b6055|1987|f|
What Makes You Beautiful|One Direction|16667911|95f254f5a4b63ed50250e64386343ec8|bf7b60|d2baa5|2011|w|
The Best|Tina Turner|3142379|837d79a1e17f7bc27f3884b7d7e3f4fa|dab896|a48362|1989|w|
Meuda|Tiakola|1759430967|e760d4c6154c45759ebd2b8c0091c61d|b41523|aac6df|2022|f|r
Parle-moi|Isabelle Boulay|130973072|b4bb1859f7c95ac5a4e843c1e5fbf722|c9a889|696155|2000|f|
L’apologie|Matmatah|17143862|5471f44044e20d9f59d98c411892f09a|6b1c0b|efc363|1998|f|g
Dans un autre monde|La Reine des neiges 2|804009232|3c43438ce9ba1949b06e5f74ad7c3792|8aa7c6|783834|2019|f|a
How You Remind Me|Nickelback|71828723|bc844f574c47ba2f0db583115916472f|4d4b4c|93908a|2002|w|k
Thank U, Next|Ariana Grande|629899852|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26|2018|w|
Music|Madonna|3824997311|4d2889b2f34142eef8fc1056dfda8ce9|d7b476|856c25|2000|w|p
Greedy|Tate McRae|2444176345|ef25b6bec265332a059879f45d33cd7e|dedcdf|292929|2023|w|
Die for You|The Weeknd|136889432|134778e4c4f19ea71c82408300925a9a|d4153b|d9b216|2023|w|s
Le coach|Soprano|581222452|e66ce58bfb763cfd9848c87caf889778|dc9e64|955e48|2019|f|r
Such a Shame|Talk Talk|3257505|b2dc7b1e677b06f29f8087a1fc9c102d|be3f76|e69e91|1984|w|
Cruel Summer|Bananarama|421388782|be55cf2c332627c5f32c943ae62f5396|ddb580|a25d45|1983|w|t
Mamacita|Black Eyed Peas, Ozuna et J. Rey Soul|921104532|2566ae2d9c10e756d6a0e307fd44fbb2|be4547|8ba798|2020|w|kl
Popcorn salé|Santa|1682630947|adce6df9d2ec9c2af18ff613700c4f5e|e0e0e0|a1a1a1|2023|f|
J’pète les plombs|Disiz La Peste|2423948|723788ae21fbe107390b55c728f58b5d|d71f3b|67e4b2|2000|f|r
Enemy|Imagine Dragons et JID|1535046792|59e97030824a55b87304485e549a2451|d91e15|271640|2021|w|
Shivers|Ed Sheeran|1529509452|82f1bc61739e54407f05674256747ae4|d81724|e8be1c|2021|w|
La symphonie des éclairs|Zaho de Sagazan|2206500507|2c7ce4b94a6f8472baf2f88597e84dbd|1493c9|bf1720|2024|f|
Le temps|Tayc|1252158952|521f97b86d42229a55e890d2e81183ee|d02c43|22536e|2021|f|
Easy on Me|Adele|1522223672|a87ee7c212c7b0f9ae687c378f260324|26454c|786e60|2021|w|bk
Kiss Me More|Doja Cat|1410738172|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833|2021|w|
L’enfer|Stromae|1674114577|07d285aac432f1d6452da1a7694f6bf3|cae0de|2c262c|2022|f|
Kings & Queens|Ava Max|899198132|996c48926ead8a54c1d90db4e9b109fe|6a9ef0|c5d6f9|2020|w|
Breaking Me|Topic|831917182|bb227e15bc9947de08a5ae26e62bb3b7|ad1137|ab8687|2020|w|e
Lettre à une femme|Ninho|898651802|b351f0e935c9c3901f8d893b92ab952a|2f2f2f|6f6f6f|2020|f|r
Respect|Alliance Ethnik|881064042|35335039d0f92b35e8142831323d353b|c73325|3c4889|1995|f|pr
Feel Good|Charlotte Cardin|2424911405|1a5c8c467cac68309af1539dbba8b7a1|28475d|d4d4ce|2023|f|
Physical|Dua Lipa|862051992|2e908f6f4b873056daa652253750aadf|ad8a68|103037|2020|w|p
Santé|Stromae|1522205252|ea32978a486c2716ac00d3473c072ce7|e9dfd7|28221a|2022|f|
Si Antes Te Hubiera Conocido|Karol G|2846442802|8d2d13e0170f7eccc31f6b1038a870d5|98613b|352316|2024|w|l
Training Season|Dua Lipa|2661514912|d2d717350a1f2fcc7ef9fb01eb84163f|b89279|e2e4dd|2024|f|
Ne parlons pas de Bruno|Encanto|1550795112|ac1d01024e0f9f9a482f15b75cf3421b|136583|bb7965|2021|f|am
Le reste|Clara Luciani|1366461792|70bac812a0e9b7cf1d724d95d37ab490|0b4d74|6f8eaa|2021|f|
Tahiti|Keen’V|949897382|55b70e40039ccfd743189fbf23f1986a|dead47|2fb5b4|2020|f|t
La fièvre|Suprême NTM|1037928|f572996349d358208e6e82c07cae08e7|7698a5|304d5a|1995|f|r
Nés sous la même étoile|IAM|73956350|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Seine-Saint-Denis Style|Suprême NTM|870855|529623a3281a7709098859887ddfa467|0f6e9a|10314b|1998|f|r
Samuraï|Shurik’n|3276708|68a5bb593d590d1bfc5eac1b52b2b8ff|b7a548|f1f27d|1998|f|r`.split('\n').map(l => {
  const [t, a, id, md5, c1, c2, y, z, tags] = l.split('|');
  if (typeof DEEZER !== 'undefined') DEEZER[(t + '|' + a).toLowerCase()] ||= [+id, md5, c1, c2];
  return [t, a, +id, +y, z, tags || ''];
});
const YEAR = Object.fromEntries(SONGS.map(s => [(s[0] + '|' + s[1]).toLowerCase(), s[3]]));
const yearOf = s => YEAR[(s[0] + '|' + s[1]).toLowerCase()] || 0;

// Thèmes. k : clé gardée dans les sauvegardes, g : rayon, name : nom sur la carte, full : nom complet.
const THEMES = [], LIBRARY = {};
{
  const add = (k, g, name, full, test) => { const l = SONGS.filter(test); if (l.length > 15) { LIBRARY[k] = l; THEMES.push({ k, g, name, full }); } };
  const deca = y => Math.floor(y / 10) * 10, tag = x => s => s[5].includes(x), rap = tag('r');
  for (const [z, l] of [['fr', 'France'], ['w', 'Monde']]) for (const d of [1960, 1970, 1980, 1990, 2000, 2010, 2020]) { const n = 'années ' + (d < 2000 ? d % 100 : d); add(z + ' ' + d, z, 'A' + n.slice(1), l + ', ' + n, s => s[4] === z[0] && deca(s[3]) === d); }
  add('rap', 'rap', 'Tout le rap français', 'Rap français', rap);
  add('rap 1990', 'rap', 'Les pionniers', 'Rap français, années 90', s => rap(s) && s[3] < 2000);
  for (const d of [2000, 2010, 2020]) add('rap ' + d, 'rap', 'Années ' + d, 'Rap français, années ' + d, s => rap(s) && deca(s[3]) === d);
  add('variete', 'st', 'Variété française', 'Variété française', s => s[4] === 'f' && s[3] < 1990 && !rap(s) && !tag('a')(s));
  add('top50', 'st', 'L’époque Top 50', 'L’époque Top 50', s => s[3] > 1983 && s[3] < 1994);
  for (const [k, x, n] of [['fete', 'p', 'Soirée dansante'], ['rock', 'k', 'Rock'], ['rockfr', 'g', 'Rock français'], ['disco', 'd', 'Disco et funk'], ['soul', 's', 'Soul et R&B'], ['rapus', 'u', 'Rap américain'], ['electro', 'e', 'Électro et dance'], ['latino', 'l', 'Latino'], ['ete', 't', 'Tubes de l’été'], ['slow', 'b', 'Slows'], ['cinema', 'c', 'Cinéma'], ['dessin', 'a', 'Dessins animés']]) add(k, 'st', n, n, tag(x));
  add('popfr', 'st', 'Pop française', 'Pop française depuis 2000', s => s[4] === 'f' && s[3] > 1999 && !rap(s) && !tag('a')(s));
  // Une année a rarement plus de quelques énormes tubes : si besoin, la carte prend aussi les années voisines (span).
  for (let y = 1960; y < 2026; y++) { let d = 0; while (SONGS.filter(s => Math.abs(s[3] - y) <= d).length < 16) d++; add('y ' + y, 'y', String(y), d ? 'Autour de ' + y : 'Année ' + y, s => Math.abs(s[3] - y) <= d); THEMES[THEMES.length - 1].span = d; }
}
if (typeof module !== 'undefined') module.exports = { SONGS, THEMES, LIBRARY, YEAR };
