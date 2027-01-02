// Bibliothèque commune au tournoi et au blind test : uniquement de très gros tubes.
// Une ligne par chanson, de la plus à la moins connue :
// titre | artiste | identifiant Deezer | pochette | deux couleurs | année du succès | f (France) ou w (monde) | styles.
// Choix (31/12/2026) : présence dans 4 500 playlists publiques Deezer (blind tests, soirées, karaoké, décennies), une par personne,
// certifications « single de diamant » du SNEP (France) et titres les plus écoutés de Spotify (Wikipédia). Scripts hors dépôt.
// Styles : r rap français, u rap américain, k rock, g rock français, d disco et funk, s soul et R&B, e électro, l latino, b slow, t été, c cinéma, a dessins animés, p soirée.
const SONGS = `L’aventurier|Indochine|1132150|184c410ed1a734d985ae85211f7ab313|e07231|624631|1985|f|gp
Wannabe|Spice Girls|3133738|18c4f2d9608910a2b8eb1835052e895b|c3352b|e0e0e0|1996|w|pB
Billie Jean|Michael Jackson|4603408|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752|1983|w|dp
Elle a les yeux revolver|Marc Lavoine|993913|3895cc7a8bce11727a9758d91d5ca15b|bb9d35|954744|1985|f|p
J’t’emmène au vent|Louise Attaque|983238|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2|1995|f|g
Alors on danse|Stromae|6297555|43bd78a4753df33da9efc2207c4286ee|2b326e|eec3a3|2010|f|ep
La tribu de Dana|Manau|2150228|61386ee14b64cf72cde1e98f34764f02|e18b2d|a94326|1998|f|pr
Ma philosophie|Amel Bent|565420|6a10abd77e2794541f2ad9836de961fa|dfdad5|94897d|2005|f|t
I Gotta Feeling|Black Eyed Peas|7706035|98dea136cba839ae2591094eafb92778|eaab26|1569a6|2009|w|p
Je danse le mia|IAM|91045659|58a21bd1439562f3184442891a11ffe1|321ac7|130852|1994|f|pr
Get Lucky|Daft Punk et Pharrell Williams|67238735|311bba0fc112d15f72c8b5a65f0456c1|e6c86f|192629|2013|w|dept
Freed from Desire|Gala|6907156|479a6495cefe8a34acc064788f715337|bd7c45|6d350c|1996|w|cepth
Sweet Dreams (Are Made of This)|Eurythmics|561836|364f0d4ea4b5452b59e6664b9e5480f0|a7a7a7|e7e1cc|1983|w|p
Wonderwall|Oasis|985745702|ddb062c517401ee74d8a4df6f895d75e|585049|d8e7e8|1996|w|ki
Waka Waka|Shakira|6048762|eb6a2fdc40eb499344d0c16ddaaa61cf|b48f64|595246|2010|w|lt
Highway to Hell|AC/DC|92719900|de48d988a82fc401f4b9bafc2639f7d0|ccb178|856748|1979|w|km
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
Smells Like Teen Spirit|Nirvana|529900471|753428fbca4850a4a63ce9e59a73a21c|212121|9a9b9e|1992|w|kpi
Can’t Hold Us|Macklemore et Ryan Lewis|61424044|238f1c36e8445fd162d1d53b8181ecb5|7b6c3f|363428|2011|w|u
Shape of You|Ed Sheeran|139470659|107c2b43f10c249077c1f7618563bb63|15a6d9|126789|2017|w|t
Mambo No. 5 (A Little Bit of…)|Lou Bega|434625962|83254823ee7c07af437ab0db991c798a|bd7e35|dab47f|1999|w|elpt
Hotel California|Eagles|68097787|ef02459f8e72f33acef71617a97d3999|b08346|4b54ab|1977|w|b
Le Sud|Nino Ferrer|70659551|004d9f96c8f02a024e1fd0e7b011144e|a8c1cc|484c42|1975|f|t
Sarà perché ti amo|Ricchi e Poveri|636405|9f173ad75f8deb47cc739208fac80e08|1a497e|b64d41|1981|w|t
Happy|Pharrell Williams|701326562|a1939a9a40dc97ed404cc4597c6a32bc|e2b436|572f27|2013|w|cpta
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
Aïcha|Khaled|515038092|e28d75ea1f645fe0cc6b69e741ee5756|dbdad6|e0977d|1996|f|q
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
Can’t Stop the Feeling!|Justin Timberlake|132635814|7c1ef971128c0e68a4922dae481ac0e4|cc332e|d3c335|2016|w|cpta
Hips Don’t Lie|Shakira et Wyclef Jean|3389132901|a7595d632688b0441f35a84e78eb039f|c09682|ece6be|2006|w|lt
Tomber la chemise|Zebda|2277531|ae8633f4d8b625aa64927c5ca72c2666|4cc3ed|2c7697|1999|f|gp
Barbie Girl|Aqua|1115044|89c2dae2b498dc9ca9151324d02eca2d|43bbec|db1c16|1997|w|p
Besoin de rien, envie de toi|Peter et Sloane|3923721831|bed626c050c9b02ea54e229939bbb5d3|5bb9e6|c93561|1984|f|
Should I Stay or Should I Go|The Clash|69962764|dcb57e195538467662fbce4492f89c20|eaead1|8d8d51|1989|w|kpn
Voyage voyage|Desireless|4298172|3fcbfc72be5ad78fa6277eb5dc5df8d3|953021|965990|1986|f|p
En rouge et noir|Jeanne Mas|3099820|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3|1986|f|
On va s’aimer|Gilbert Montagné|1142340|5d0ca9d8735b172ee9aba1b4b3ffa7cd|e2a183|5b7189|1984|f|
Blinding Lights|The Weeknd|908604612|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d|2020|w|pst
Dance Monkey|Tones and I|739870792|5636a569737f8dad9a928f3d907c493a|f1a1b8|742244|2020|w|t
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|884041|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1979|w|dp
Je te donne|Jean-Jacques Goldman et Michael Jones|730166752|498b95a47915689feda513c76839a86e|c77e76|ebead5|1985|f|
La boulette|Diam’s|3437034|05490ffeee00a99568b3189f6ab41e37|292823|898c84|2006|f|pr
Another Brick in the Wall, Pt. 2|Pink Floyd|116914094|2bea643b92a8fc6b19a23756f718cbd4|ea8890|dce1e4|1979|w|k
The Final Countdown|Europe|5404529|65689ec5162126a39cf7bff42a28ba50|5ea744|a0cd86|1986|w|pm
Stayin’ Alive|Bee Gees|139138743|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3|1978|w|cdp
Emmenez-moi|Charles Aznavour|89572411|fe30e29fd9cf285df42d9c32ab18df26|da8916|93634c|1967|f|v
Old Town Road|Lil Nas X|699056262|3cfd6900fd2b342ec0e478faf300f6a2|112632|2694b6|2019|w|wu
Il avait les mots|Sheryfa Luna|579936282|f08759a4730061fc0de4290a7ec06e10|cc1816|ba7a5c|2008|f|
Papaoutai|Stromae|67234288|5bde88b05d8ab5f521952617cd35ead8|da9653|acece0|2013|f|ep
Libérée, délivrée|La Reine des neiges|72427143|a81e4dda1a1a75f0e742247760e66f79|0f609c|5ab4db|2013|f|ac
Losing My Religion|R.E.M.|136334560|a968ed3814acb2ef8f3929b1bebcb42d|e9dc25|9b5f34|1991|w|ki
Don’t Stop Me Now|Queen|4092329741|4b8ab9c1f112b63c07e3983b98e98006|766c71|343436|1975|w|ck
Say My Name|Destiny’s Child|580936|73da200f9335f752d2f7cb5ed8933cef|98867b|c4c3c0|2000|w|Bs
Dancing Queen|ABBA|884025|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1976|w|cdp
Another Love|Tom Odell|65723649|23d34526dc6ef2073bb854fc91a25112|113e4e|a9a39e|2013|w|ki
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
Zombie|The Cranberries|980117|4435d836a439cada70b6e968ca498320|a8886c|1a2821|1995|w|pi
Alexandrie Alexandra|Claude François|793796|3e0f2294ca0604a1cd40e2fcb51905e9|730b4c|b17d68|1978|f|dp
Still Loving You|Scorpions|14299463|948018bb2183e9b6b26cbf7e6a3d3c9a|222223|6d6f70|1984|w|bkm
Andalouse|Kendji Girac|98356864|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244|2014|f|
Daddy Cool|Boney M.|364951|c2ecc5f062629f42115e28f9a2b6ccd0|c7a577|6e4d36|1976|w|dp
Le chant des sirènes|Fréro Delavega|81263834|bf5cd7b628d80f2f58e41f31ce7bd119|331736|935b53|2015|f|
Hey Oh|Tragédie|797462542|19e5938182550b6c814f8c896dcbb7a8|aa8260|4d5865|2003|f|
Dieu m’a donné la foi|Ophélie Winter|881109182|faab48a87a5cb1d42743f8f57b0b2940|a68751|62502d|1996|f|
La Isla Bonita|Madonna|678372|43a8e2b1b035391f58b0927cf1040bc4|3c3861|d7d3df|1987|w|t
Cheerleader|OMI|96529792|19465692d9cc6800f92b6552e4b349dc|d26c45|e0e0e0|2015|w|ey
As It Was|Harry Styles|1703487577|b0e936124f59e669ddba02ebe5893f95|bc9969|e0d0b2|2022|w|
Dans les yeux d’Émilie|Joe Dassin|596537|94c6a1a266ad1ffaa4ee94937760a8e2|cf9c3a|e2c18a|1977|f|
Lose Yourself|Eminem|1109731|e2b36a9fda865cb2e9ed1476b6291a7d|102741|90a17d|2002|w|cu
Cheap Thrills|Sia et Sean Paul|115671688|6f3185ebe59880b4b84ce4701913e462|928888|5c5454|2016|w|ekt
I’m So Excited|The Pointer Sisters|346967941|3744e9fc5f2d34c051d0c01bf4ff0d9c|534538|a08f77|1984|w|dpB
Whenever, Wherever|Shakira|15211178|3c50690401eed099df05e72f5080af1b|e0ae73|8c653e|2002|w|lt
Les copains d’abord|Georges Brassens|2420855|99f17a2e27a41416591fb38e3794c825|bd9144|dfdfde|1964|f|v
Gangsta’s Paradise|Coolio|1584416372|a123b2c32996a8c8664a82cb4219ce0c|968a3c|412a49|1995|w|csu
Au soleil|Jenifer|880664|eb6846c671cac0d276ee7951e631c0ef|5fafce|3d6276|2002|f|
Cendrillon|Téléphone|3256397|23f79c9ea318b528cbceb02b5f4f1e4f|8d8a89|4a4846|1982|f|gp
Y.M.C.A.|Village People|436646702|32808bf23ed95a777ed63c8368276214|b28240|698cb6|1978|w|dp
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|4945407|982ca08031f33ab45fb4208e422f7786|ebe04a|2d365e|1987|w|p
Toxic|Britney Spears|15391618|8a2b95cda407d004d829831d20e2e20b|0f7698|68a4c1|2004|w|
Confessions nocturnes|Diam’s et Vitaa|14597839|07b9bd18c051a2bde54110104938c639|c3b19a|7a6d5a|2006|f|pr
Mistral gagnant|Renaud|5151905|83a7a070a8239c8d479fe2eb7ee38408|cdcfc0|a85946|1985|f|bv
Rasputin|Boney M.|364962|1c8adc5ca978db9e7a07e61de2becd3f|c38363|516679|1975|w|dp
Umbrella|Rihanna et Jay-Z|925106|91276466fbc876d96be9e6926060af60|309a9d|b3292e|2007|w|p
My Heart Will Go On|Céline Dion|14552280|177346106112348e15ec4f9add0c1ef4|865735|d4a770|1998|w|bck
Obsesión|Aventura|64848628|84f4f4e7477c433f449107b671ffab5f|aa8263|d03325|2004|w|lt
Sunday Bloody Sunday|U2|1579265|c66b126bb3afe75c7fedd62f9df4956b|d22b1b|d77870|1983|w|k
Every Breath You Take|The Police|2525864|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1983|w|b
Désenchantée|Mylène Farmer|2425807|f905141f169ecf733b9540393778c3f5|d36f34|e9ce8c|1991|f|p
I Will Survive|Gloria Gaynor|1421635422|7281e24f40a1323a6f9298d2a1a21143|d2154d|08553f|1979|w|dp
Viva la Vida|Coldplay|3157972|eede3cd0dc3a5a87c7a5b1085b022e2d|736556|bab0a2|2008|w|ki
Wake Me Up|Avicii|70266756|ec97306735b46ec334e0ce562290775b|d5d3d4|272727|2013|w|ept
Memories|David Guetta et Kid Cudi|5594020|cadee1e42f92abf85b07dff16f7fc195|c81670|dfc616|2009|w|eph
Marcia Baïla|Les Rita Mitsouko|355774881|2634d7a41d773facd64fca07b84ba5e5|855115|d1b065|1984|f|gpt
L’histoire de la vie|Le Roi lion|3117858|800bb546d0f86e60bccdb093b8664f6c|e66a33|b91225|1995|f|ac
Calm Down|Rema|1873297197|07d4291391724a969f243406cc92be66|eca541|8f5c29|2022|w|to
Born to Be Alive|Patrick Hernandez|4077573|d91935d8fd0fddaeb39d460dc31fe651|19811b|b6951c|1979|f|dp
Dis-moi|BB Brunes|714554|f444edecf14eb653d5b2b0df663ce369|c51325|d46a75|2007|f|g
Blue (Da Ba Dee)|Eiffel 65|89629717|4413792d4e41060db54f7570dba9b8b8|251d26|d0d0ef|1999|w|ph
L’Aziza|Daniel Balavoine|886349|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1985|f|
Sous le vent|Garou et Céline Dion|871455|714c238edcb37ccb8c1a002501cddac1|0d6487|d0dee9|2001|f|
Lean On|Major Lazer, DJ Snake et MØ|657813082|ea67c81a9d8dfe544c9ec050a4c899e0|e92eea|820d44|2015|w|pt
Bande organisée|13 Organisé|2191140397|e2663755a5d742cb9d3e3e6d0b29d368|33b7ea|94d8f0|2020|f|prt
I’m Outta Love|Anastacia|574984|adcc3162f6abf31d2ddcffe5f0887694|e2c8a7|a6825f|2000|w|
Thriller|Michael Jackson|831319|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1|1984|w|p
Stressed Out|Twenty One Pilots|99976952|dbbde1014cda9b101412a8e27add0ad2|573c39|989898|2016|w|
Seven Nation Army|The White Stripes|1153182282|ed0929a4c44d77c4dc524a10748fc2f6|862227|e0e0e0|2003|w|kpi
Timber|Pitbull|71403230|c70750fc7943ae13d3e6ccad60c3c0af|ba2f2b|d4bb48|2013|w|pu
Beat It|Michael Jackson|4763165|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752|1983|w|kp
La bohème|Charles Aznavour|3413187|4a745ed02e6678ab0e1f85ad45f3d701|e1c2a9|2f2b72|1965|f|bv
La grenade|Clara Luciani|615570352|390969400685823f9cb9b59d1d1182d0|eeb84f|996331|2019|f|b
I Will Always Love You|Whitney Houston|7675403|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d|1992|w|bc
The Next Episode|Dr. Dre et Snoop Dogg|128743595|0d9a24d054cbc5ab11843beed9f1422b|212121|9d9d9d|1999|w|u
Señorita|Shawn Mendes et Camila Cabello|698905582|4426e8a06d8d0cd96263094c6178bbf9|d96838|891826|2019|w|lt
It’s Raining Men|The Weather Girls|1954253467|b34cd72aabec39a446518dff8230bd49|d51569|e48b30|1983|w|dp
Heavy Cross|Gossip|3732049|99a9cddb0f66dc74ecc5ec603a8f7bcf|e7ddda|382931|2009|w|kpi
Jailhouse Rock|Elvis Presley|1045565|722ee3cc72df684797d360c96aebd873|bbb9b8|8b888a|1957|w|k
Dilemma|Nelly et Kelly Rowland|2447443|632fa55096ecab62a0c2556fa9e958c1|ddcb97|978774|2002|w|u
Human|Rag’n’Bone Man|140869461|44037061fb79c73d1039c400662434a5|6a665b|2d2823|2016|w|
Wind of Change|Scorpions|927900|98b6e4c7ed01378305cc9b1946705c1f|b1b6bc|697072|1991|w|bkm
Balance ton quoi|Angèle|546875572|4a2360324af313f73b56fd1f7faaac88|8bc1d5|c07857|2019|f|p
Havana|Camila Cabello et Young Thug|447098092|824145a71e397185d8a1abe57842430c|a25a39|e0ad7b|2017|w|lt
Jerusalema|Master KG et Nomcebo Zikode|1015793062|a25a261bbf9aa8eef230d9e3a7c0ccc6|730b13|7e6961|2019|w|eto
Total Eclipse of the Heart|Bonnie Tyler|911445762|a1a60473e51bb722cb8b2de751b3808d|675f4d|231f20|1983|w|b
Chocolat|Lartiste et Awa Imani|135203382|e2e018ad9df12e80671538b00d836dcb|d19e8a|46332c|2017|f|r
Je l’aime à mourir|Francis Cabrel|72064735|2218fe277825a78273be07eb26e83b6b|c0936a|e5db19|1979|f|b
God’s Plan|Drake|533609232|b69d3bcbd130ad4cc9259de543889e30|333333|6e6e6e|2018|w|u
Dragostea din tei|O-Zone|1411240392|75a7a0c9d2afaad5aaa4d67249eaea29|56a5e3|4d3d7e|2003|w|pt
Hey, Soul Sister|Train|563683852|90989ab8998af9d5957b43bae748788d|c3d6db|76917d|2010|w|
Allumer le feu|Johnny Hallyday|921379|e2cdcae076cf912ccf8b55eef4bd020f|27576a|b97961|1998|f|p
No Scrubs|TLC|1075781|6dd5f40e7688ba155a5ef557977e95d3|2b312d|bfcacf|1999|w|sB
La terre est ronde|Orelsan|13789085|df92a3f9eece374346452bea687278f1|364f66|753a26|2012|f|r
I Was Made for Lovin’ You|KISS|2267042|22abb990857654105f908a558ea78bc1|dc6c52|d5d4cb|1979|w|km
American Boy|Estelle|1855507607|fe5574a48d2d32c98484bd42e8406c7c|16a7dc|d12c37|2008|w|s
I Follow Rivers|Lykke Li|9909711|28edc0ffea09cace9b2ee91aa7fddce8|8a8a8a|2a2a2a|2012|w|ki
Paroles, paroles|Dalida et Alain Delon|4051559151|b0398b1963dd8ef39fd4a56286208c47|e67950|174595|1973|f|
Alane|Wes|867320|8843044d85d73529b0ee180d26b1b652|a24730|cd9f8b|1997|f|th
Let’s Groove|Earth, Wind & Fire|27533911|7fb42454a4875274e1e30a5a185a985c|dd6649|894129|1981|w|dp
On verra|Nekfeu|101764813|beb388822ee34e78a0e30c0436c6a299|e8a41c|b94a15|2015|f|r
One More Time|Daft Punk|3135553|5718f7c81c27e0b2417e2a4c45224f8a|353e52|865d1f|2000|f|eph
Single Ladies (Put a Ring on It)|Beyoncé|2485118|1f0450a010b5a825194d7ca00b3067ab|e3dfde|adaaa8|2009|w|p
Killing Me Softly with His Song|Fugees|7634934|656b0151591571e7cf97859250181d30|0c7954|986246|1996|w|bus
María|Ricky Martin|13704581|f8e6944a9665236019347784149ce7c9|cc8c64|302623|1995|w|klt
Tout oublier|Angèle et Roméo Elvis|546875592|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0|2018|f|p
What Is Love|Haddaway|3786149242|3fb1136475de9b9159ab8ab9a3773ed4|8c0e12|172b22|1993|w|ph
This Girl|Kungs|142342919|2acd00fea8d601770b066c1becd2b555|54957f|b2b29c|2016|f|e
Macumba|Jean-Pierre Mader|99095998|83f1ad7c80f4bca1d342ccbd3973846f|ee8151|a54d35|1984|f|p
Ma Benz|Suprême NTM|870857|529623a3281a7709098859887ddfa467|0f719b|0f334b|1998|f|r
Je te promets|Johnny Hallyday|2308590|5e834c0767640de0e4feee00f7c5e82e|1975a9|df7f42|1985|f|b
Ça (c’est vraiment toi)|Téléphone|3135725|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421|1982|f|gp
Désolé pour hier soir|Tryo|142796992|71e453ec2278a5bdc98694fcd51943e3|cea259|92642e|2003|f|gy
Don’t Stop the Music|Rihanna|925108|91276466fbc876d96be9e6926060af60|309a9d|b3292e|2007|w|p
Maldòn|Zouk Machine|62605724|45bed3d63431f54d4bc7d95e5db27016|f3da87|568fca|1989|f|tz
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
Come as You Are|Nirvana|1543592132|10e6b28ed3ec7c157844b3187d0ac2f4|1460a7|6db1ca|1991|w|ki
Magic in the Air|Magic System|77698470|9a71de78221c8c2d4225865ede8b49eb|841721|d3dc33|2014|f|pto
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
Reggae Night|Jimmy Cliff|831295|a44cfa1bba8393056c6c61b853ecbd68|d79136|895030|1983|w|pty
Ce rêve bleu|Aladdin|668944982|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1992|f|ac
Bad Guy|Billie Eilish|655095912|6630083f454d48eadb6a9b53f035d734|c1b7aa|212121|2019|w|
Treasure|Bruno Mars|62724017|2ae8e9f1714cc6cc9393f7873008f45c|dbd2bf|a73335|2013|w|dp
San Francisco|Maxime Le Forestier|2439440|9e8e7fe0dd503d78e3eb7ca7ba47aff9|d7c964|ed4e7d|1972|f|vw
Relax, Take It Easy|MIKA|2333803305|7cf3e707512783482e1303662e2da9ea|eb593a|edc149|2007|w|
Coco câline|Julien Doré|132479804|a587dce212f2d74edeecbb40a6f4fc32|e0e0e0|645c4f|2016|f|
One Dance|Drake|124603270|56bdb7a86a27fadb96332c0c8f1b8e81|3e4a51|909a9e|2016|w|tu
Shake It Off|Taylor Swift|602092492|6fe02cbee254ce7e9f06ae864c09cdba|cdbfa4|373737|2014|w|p
Un autre monde|Téléphone|3135726|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421|1984|f|gp
L’été indien|Joe Dassin|561683|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1975|f|bt
Diamonds|Rihanna|60978718|a1b2457fcd12bb9ed5488e4bbd01ec25|6d6d6d|2b2b2b|2012|w|b
Careless Whisper|George Michael|14525086|bb61a054494a99eba6467d8364e3380c|ddca28|aa3e3a|1984|w|b
Believe|Cher|786717|af263778ad6ef2f3f5be381292ed02a8|c0ccd0|859d9a|1998|w|h
Riptide|Vance Joy|83841464|d3f67e81d134e4036fd2e68a062210c4|afa69b|eeebd3|2014|w|kw
La quête|Orelsan|1544258312|974e863966461c44768f0732752695c9|287390|a1201b|2022|f|r
The Rhythm of the Night|Corona|3685508042|6b5cf267b24b6bceed2179226cef1d0d|18e847|d42b1a|1994|w|eph
Pump It|Black Eyed Peas|7375556|595ae492a34647054ea30d805096d5b5|6e0d0b|de833f|2005|w|ptu
Maria Maria|Santana|82241406|929132f50492c7acfab23b32722f4537|b23736|31417e|2000|w|l
Livin’ on a Prayer|Bon Jovi|538660022|1f0365311a9d03c267f175e0ef79f40c|df8691|515558|1987|w|kpm
You’re the One That I Want|John Travolta et Olivia Newton-John|781563062|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|c
Joe le taxi|Vanessa Paradis|2202840|54f063f0537cdf9243e752814f9a1aef|b57d41|5a5335|1987|f|p
Pour un flirt|Michel Delpech|1572095|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed|1971|f|p
Another One Bites the Dust|Queen|4092324041|156c197582a4d4b40e17d72b79d3df62|908e8f|272626|1981|w|dk
(I Can’t Get No) Satisfaction|The Rolling Stones|7677778|0d3be6936cd5a5e81db72f04ed75e4fb|4d7296|28423f|1965|w|kp
This Is What You Came For|Calvin Harris et Rihanna|123883254|b8af7ff13a47e2775307299843da9b36|1431cb|0c1a6f|2016|w|e
Les mots bleus|Christophe|3783163382|b4269c36b32148e17a73fa57cdc9b7b3|af2a24|e0846d|1975|f|b
Tainted Love|Soft Cell|4255662|660486f6e1608ec943634fdfece3cd9e|efdb61|9f9378|1981|w|
Manhattan-Kaboul|Renaud et Axelle Red|624630922|13cfd6d90bd4705e344bf8d4abc87868|883a1d|f3d188|2002|f|v
Ramenez la coupe à la maison|Vegedream|529239981|8207722d3dfa1b233edffcf6e6a4da0a|1655df|6296ee|2018|f|p
Gangnam Style|PSY|60726278|45e4493fcc15997085491debddcf049e|dccd16|baaf91|2012|w|px
On se connaît|Youssoupha et Ayna|62766452|d9130e55513f5f4bf08e0cab748e819e|e0e0e0|303030|2012|f|r
Fever|Dua Lipa et Angèle|1120361182|d2b744e8064d058756d0d84ebdbe2025|b13737|e5ad8d|2020|f|e
Can’t Get You Out of My Head|Kylie Minogue|3138703|b9c59c53c8b8a65c7bb5f44ba1e52e93|deb29b|796769|2001|w|p
Angela|Saïan Supa Crew|3135183|5d7e7bb5a37d485cf1783f349d74fdf5|e8c018|184b8f|2000|f|ry
Temperature|Sean Paul|662729|b752ca9e808105c3455a95ef13583dcc|232726|6c695e|2006|w|ty
Lush Life|Zara Larsson|144389048|e455cf3385d0cbff0259bf37392fe590|557282|c79876|2016|w|t
Elle te rend dingue (Poom Poom Short)|Nuttea|80722278|af449ceacf5f38973c53a5f39b7fee86|774e35|a79683|2001|f|y
Party Rock Anthem|LMFAO|12660659|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f|2011|w|p
En apesanteur|Calogero|132629150|91de997e6603ab936f999414be5412c2|8d6540|352a18|2002|f|bg
Blurred Lines|Robin Thicke|70335406|3479d5d0a070eae22f7b67ddb715f49e|0c767d|182640|2013|w|t
Sous l’océan|La Petite Sirène|84363855|b1b6f5405c01e9da693b2163b541e0b5|ca3820|1173ab|1990|f|ac
Le chasseur (Les oies sauvages)|Michel Delpech|1572082|02157047ccf4fe68b5ffb08cdf590789|89b6c4|d4eaed|1974|f|
Miami|Will Smith|626419|e06e37cd6c0b10dde07ff71b4a95fc2a|de6438|0f6b9c|1998|w|u
Family Affair|Mary J. Blige|1161679|a3939a5b62df412e83d898dfd85035c9|7d5534|d5eed2|2001|w|s
Here Comes the Hotstepper|Ini Kamoze|13211888|1a194bb4bb562b6be0b8224edbfb5620|c88662|825040|1995|w|py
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
Belle|Garou, Daniel Lavoie et Patrick Fiori|226758|f6968c5a9ce61c8543c5d68e7c6e44e9|e9ae1e|d02615|1998|f|bC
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
Bye Bye Bye|*NSYNC|71183268|837cf68ff30caee15c9f2b9083229588|cf7a43|77402a|2000|w|B
Snowman|Sia|576178932|41213c7f0cc443663830556afdfda846|720810|113528|2020|w|N
On s’attache|Christophe Maé|790933|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f|2007|f|
Underneath the Tree|Kelly Clarkson|71675345|bb7a5cc154e136a304e4cee7b40e04ca|cc956a|080504|2013|w|N
Men in Black|Will Smith|626417|e06e37cd6c0b10dde07ff71b4a95fc2a|db663b|0f6a9b|1997|w|cu
Mauvais garçon|Héléna|3098100311|1280be231e0df944158fda9f55de0696|030304|2c314e|2024|f|p
Aline|Christophe|3783107532|a568ba9fe33f078e2633000c55ba2965|9b4d2c|ddb28c|1965|f|b
Messy|Lola Young|2815968782|41b98b2c9cf64689c4c77569610e3cf1|d0948a|915250|2025|w|i
Price Tag|Jessie J|1116822242|887f5a609bafc8cf2983953a16428a56|c8231f|6a0b15|2011|w|
End of Beginning|Djo|1899060227|48703808be05c3bb3c5deff2efd2ec9e|140e0e|2e3b67|2024|w|i
La camisa negra|Juanes|2445182|bc18d0485a31275ee268f85b655b4e5b|db692a|f1b172|2005|w|lt
Hey Sexy Lady|Shaggy|502768092|9c18477c3e9664358dd01144038d35f6|55aadc|d06e4c|2003|w|y
Do I Wanna Know?|Arctic Monkeys|70322130|64e54e307bd5e2bdb27ffeb662fd910d|0a1114|6d7374|2013|w|i
Le pénitencier|Johnny Hallyday|2329884|4e0da18c2c62b11ca5eb58db536158a0|eb8c38|9a3b26|1964|f|
Santa Tell Me|Ariana Grande|90728983|5ef0b72019ee21e0cd3b7d021d5c7a37|f3e9f3|d3baaa|2014|w|N
I’m Yours|Jason Mraz|2686140|14afa8e767482283a4bd57ceae31eb80|e0e0e0|8a8a8a|2008|w|
Good Luck, Babe!|Chappell Roan|2728070371|377470fb0413c43587769a7dea37f691|d9c5b3|8d362a|2024|w|i
Les corons|Pierre Bachelet|100936224|fb7911f824834b22a80205bf2c63f5a5|52728e|d4cb50|1982|f|pv
Man I Need|Olivia Dean|3503857201|73eb46e655061c72096b67f70a8dc609|b0b0b0|2f2f2f|2025|w|s
Toi + moi|Grégoire|14338038|151c574d77a675b2a2911716fd1e3adb|dee1e3|323535|2008|f|
Macarena|Damso|354918041|79ba3cd515942d1dc62f49f859a374fd|050402|6e532e|2017|f|r
Le vent nous portera|Noir Désir|14352333|5291da37fe7d88caa8f7b80c08a3ee0c|4c4d52|e1e1e0|2001|f|g
KONGOLESE SOUS BBL|Theodora|3005445881|da1fb5547a8611b3d258d1dd3efee3f2|fdc7ee|c994b7|2024|f|p
Pookie|Aya Nakamura|576851252|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|082556|2019|f|t
Tití me preguntó|Bad Bunny|1741494317|b29d1070377b784384c2456093f96a66|f8b107|e81309|2022|w|l
DtMF|Bad Bunny|3171003131|d98eaccfbb945bdf68241d6de7fe6a49|73704b|172c1d|2025|w|l
The Less I Know the Better|Tame Impala|103052662|de5b9b704cd4ec36f8bf49beb3e17ba2|66526b|261c33|2015|w|i
All That She Wants|Ace of Base|93851020|cbd01c1f0b97725e2e069f579a0020f8|73c623|f2e5ad|1993|w|h
Where Is My Mind?|Pixies|936899|fa4a3bb8ef29a683940f740a6ef85601|b4b5ab|525254|1988|w|i
Still D.R.E.|Dr. Dre et Snoop Dogg|128743581|0d9a24d054cbc5ab11843beed9f1422b|212121|9d9d9d|1999|w|u
Faint|Linkin Park|14628999|882448ab63952aa16e502c82db2df160|030302|a69173|2003|w|m
In da Club|50 Cent|145429536|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76|2003|w|u
Anxiety|Doechii|3262675101|a86cc99df85173d25b3b8a5e52b10a1f|292d37|c3baa9|2025|w|u
Unforgettable|French Montana|382428781|b9b0f5d741397596eefe0c1db4c5aea1|e3874a|92572e|2017|w|u
Mockingbird|Eminem|1109739|e2b36a9fda865cb2e9ed1476b6291a7d|08172b|52534c|2005|w|u
Livin’ la Vida Loca|Ricky Martin|13704591|f8e6944a9665236019347784149ce7c9|cc8c64|302623|1999|w|klt
Feliz Navidad|José Feliciano|991049|0eb398ac6e1195c3812f45f45aae178c|faf9f8|4a362d|1970|w|N
Foule sentimentale|Alain Souchon|3132726|beca67efc4b98663f08e2a3cf4d5c137|cbc065|2293d0|1994|f|v
The Kids Aren’t Alright|The Offspring|137233986|f7d8a61b8c4b118e642acfb3db0a45a1|094c8e|f4b594|1999|w|n
Cry Me a River|Justin Timberlake|969494|7cba368fa8466d72d149264577cb19d7|676d85|3f362d|2003|w|
Rockin’ Around the Christmas Tree|Brenda Lee|24136731|43fc7653ad99c1cc86334fa48b9532f1|f6f9f9|ec092d|1958|w|N
It Wasn’t Me|Shaggy|620264642|2b15725d7e8a0afa0ac641b676962eae|cf6f51|f2e6cf|2001|w|ty
Azizam|Ed Sheeran|3303979891|5cead25b9f21b10393427a0c463ae170|3d69a9|8aabc7|2025|w|p
Sorry|Justin Bieber|112662366|340283aafac320864b207c420124ee46|706e6c|222120|2015|w|
NINAO|Gims|3242688291|2cd8dd5a5c11af547204abae0da5be24|2c150e|f3ce8f|2025|f|rt
Pepas|Farruko|1411181832|1b88acc901e3beff139b5b4eea025802|e8d618|e78975|2021|w|l
With or Without You|U2|347363311|76c4322b0ea4ab5ed1e3a9f7d3208e28|b1ab7f|7c6d53|1987|w|k
Bolide allemand|SDM|2081099277|82e46172fe6ace4c287cde4a8f1c8392|041c25|4c4e51|2023|f|r
Believer|Imagine Dragons|528330441|247b228179aea3b083eef43522b78b45|dbbb32|1b3743|2017|w|
Abracadabra|Lady Gaga|3214169391|2a769f6f0cce0ca9e129ce4b61f83973|252424|d7d1ca|2025|w|p
Sunny|Boney M.|3409416781|2f9d308bc7fe29c52a370c4c402b6bfd|5bc29d|f6c7a6|1976|w|t
Stolen Dance|Milky Chance|1645426722|f9d654c8dfbb4420827b542b9a7c1425|0e8d66|d34539|2014|w|i
LA FAMA|Rosalía|1685337397|c9f9dbb45882f60cdcd4d66953aeaed7|d22b2d|d5907b|2022|w|l
Too Sweet|Hozier|2704610682|7a7c512b717a4aa7452f3c3e46675322|312f2e|717070|2024|w|i
Le bilan|Nèg’ Marrons|895161|8598a87be127cb19e4f22d2ed97532d2|863140|2b1929|1999|f|ry
What I’ve Done|Linkin Park|676847|2dd699adcd68089f49f3ab558a2bd296|fcfcfa|0b080b|2007|w|m
Ça plane pour moi|Plastic Bertrand|12216125|00abf5ccea361c45a212e73773f7c309|e3bc17|7d5cb1|1977|f|gpn
November Rain|Guns N’ Roses|1169683|546fe1eca5d3bf48c6a48fb3c0ddac63|edcb06|ca0c2e|1992|w|mkb
Garçon|Koxie|593714432|42a1c5999e0ff33655054ee3e7e21dc9|d81820|f2a9ca|2007|f|
Scar Tissue|Red Hot Chili Peppers|725254|5e61e8290a4d1d64ca58920656c9602d|1170b1|d64c26|1999|w|ik
I Love Rock ’N Roll|Joan Jett and the Blackhearts|3795205892|3d45a67137b3e6e76b4234471a7ff0b6|af4070|678eb1|1982|w|km
Toxicity|System of a Down|15523793|6baa3ad626e859f67bbddae6528fd949|724f2c|b39d8d|2002|w|m
Danza Kuduro|Don Omar et Lucenzo|7600267|f3471043a09592cd5ce090a4fd68f282|a2876c|564234|2015|w|lt
Stargazing|Myles Smith|2758844701|eaf89238495473e9d78eb75e7a181322|0b0c2f|facb50|2024|w|w
Bye bye|Ménélik|955752|0836705d6c692af1e32f9cac2299b6f7|9dbed5|417483|1998|f|r
I love you|Dadju et Tayc|2570360062|0f5942f9c44d149a0213ca04f640d0a7|ab1515|510b0a|2024|f|b
Soleil Bleu|Bleu Soleil|3278913111|816c68eb4c2eb99b5fd5a15843d57c19|81cbf2|f9c7eb|2025|f|
Le monde ou rien|PNL|110805984|3c0d34f7576d81c8f269570d9806fb88|05090d|90074e|2015|f|r
Ciel|Gims|3045169941|44085ed4a534386f2baef3fac0c4333d|4d6c76|84a1a7|2025|f|r
Petit papa Noël|Tino Rossi|3104809|4a70369888c170f7f5fc737fd4d6e276|faf8f1|92908c|1946|f|N
Hot Stuff|Donna Summer|1175278|7a12167b523c2e11a650b1582314af82|37262e|7c6a74|1979|w|dps
Get Busy|Sean Paul|364292561|19fca01d43b061d56ba1013220a77de5|13082b|f5b46a|2003|w|y
On the Floor|Jennifer Lopez et Pitbull|10496671|91a0ad607c0ed67831326f055f66afdf|0e3c5e|80a7bd|2011|w|p
Don’t Look Back in Anger|Oasis|985722002|c4368c79bbe5c88b38b5c2a2527c51e5|2b150f|6f4f31|1996|w|ik
La maladie d’amour|Michel Sardou|1086370|a1902bc0ac20438c8d248ecadda6a018|d69f73|74674a|1973|f|b
Chop Suey!|System of a Down|859699|9a26018a2c9bf0eed86e6c5ae6b3decb|030305|4f4e4f|2001|w|m
Blame It on the Boogie|The Jacksons|72208034|214904421d220289b042486d9c5594bc|dfbd8b|a75654|1978|w|dpsB
It’s Beginning to Look a Lot Like Christmas|Michael Bublé|1934770197|47f69f524f4560d5c843dfef4d70c8cd|e8031b|f0536b|2011|w|Nj
Oh, Pretty Woman|Roy Orbison|78033230|057141cf6b44141b44cbda46b2d38a10|6e403a|29636f|1964|w|c
Heroes|David Bowie|461043312|5fb91018679f65199308256be3c584ab|332f2a|cdc8b7|1977|w|k
Santiano|Hugues Aufray|2235136|06ddd13c5a7e1be4f9168b66e4e7b01a|496b82|bbb6ac|1961|f|w
Le temps est bon|Bon Entendeur et Isabelle Pierre|532589062|91a0814b55c7d9d89dcf20840cf0fda2|e0e0e0|3e3f3c|2017|f|
What Was I Made For?|Billie Eilish|2366043655|2562b8d68b75635bb2d4b92dc7ed9ab5|889358|c2d887|2023|w|bc
Saga Africa|Yannick Noah|897928|34813c596fb65ee57bf708d905b30c2c|dde4e2|9fabaa|1991|f|to
World, Hold On|Bob Sinclar|2633768592|813c878e4aaea92589178cf5b66457eb|131413|f7ce6d|2006|f|ehpt
Rolling in the Deep|Adele|1174602992|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2011|w|s
It’s the Most Wonderful Time of the Year|Andy Williams|585967|0f5666d1d64c5bfc3511d4967ebe6914|b72533|ec904c|1963|w|Nj
Face à la mer|Calogero et Passi|132629130|fbecebeb55edda6227dc099e2d1648c2|242625|6f6f6f|2004|f|g
Ancrée à ton port|Fanny J|97850736|9e7ff3e8ed29619b04f7456f73d8392d|cf922c|2f2618|2008|f|zb
Et c’est parti…|Nadiya|605895|1abd96d64e781e4d74fbc4f9138abc8c|e28f64|e7d3be|2004|f|
Walk of Life|Dire Straits|2514683|0aeeab7a9ef9dcc03e3c6490f9bf822d|4e7090|902829|1985|w|k
All I Want for Christmas Is You|Mariah Carey|62710442|60d8f7635ead9b3c5e571aec47a8c73e|a61e2c|b57c77|1995|w|N
SOIS PAS TIMIDE|Gims|2892756462|b8aef8cc26ace563628bf41bb7fdcb67|738d8e|724d32|2025|f|rt
L’hymne de nos campagnes|Tryo|142797438|cf9af673da41ca5f159fc06b46f9d330|a18566|d2af25|1995|f|gy
No Surprises|Radiohead|138539157|7a378976d3ff1b1fd7b21ee0c7f95fa5|f9faf8|0b74af|1998|w|i
Bad Romance|Lady Gaga|4601933|113b8636fb6571bd9d6a50a5fe9b37ff|932a29|c27b76|2009|w|p
Karma Police|Radiohead|138539981|05a186e0a859a36f9cd51cdae2158fe1|fafcfd|aecad6|1997|w|i
Façon Sex|Tribal King|561630982|24fb6537bc68480b18cf54d83138ae07|236689|90643f|2006|f|e
Enter Sandman|Metallica|1483825212|4f2093c9d25852c8f1937ae5a47b99a6|050b0b|3f4342|1991|w|mk
Creep|Radiohead|138547415|1dd56fd8824492e1a5106c99a00a85ec|e6a917|9b621e|1996|w|bki
Tattoo|Loreen|2166864777|d84129b2da7661300fb9db545b0b7df6|525253|cdced2|2023|w|E
Party in the U.S.A.|Miley Cyrus|24957851|c37ba489136a1db731c47d7603a11e14|7b6690|6b4331|2009|w|
Supermassive Black Hole|Muse|3590186|fc457d27a8c0b7fc6f9b56fb94e22a0d|b34e29|566ca9|2006|w|i
Paris-Seychelles|Julien Doré|70785260|b4b1caef7426c5f7c240c5dc8976cb8a|9c8a73|5f4e43|2013|f|
Dog Days Are Over|Florence + The Machine|7561772|e4975860d7e182195ec9fb1464676b94|111114|4d4b4d|2010|w|i
Qui est l’exemple ?|Rohff et Kayliah|3097549|43fe968a6110a9cdd11c880ad2be42f3|301e12|bd8466|2001|f|r
Recommence-moi|Santa|2754899851|6ad5fd037aaa875cfa9d7fddfebc1a20|edc8b3|c99073|2024|f|p
I Want to Break Free|Queen|4092335521|e292eacc66bc3c9cd174a20db4c36531|615145|a38b83|1984|w|k
i like the way you kiss me|Artemas|2706736172|2562796f05053f0470c464d127707f7b|6b5227|0164fa|2024|w|e
P.I.M.P.|50 Cent|790492162|1b616426753ee11fc371e288074bdfbc|4e4e4e|e2e2df|2003|w|u
Music Sounds Better with You|Stardust|695110942|ee56e4b369c91ad8d2c9f7b419d5f600|10233d|576575|1998|f|ehp
Confidence pour confidence|Jean Schultheis|82603736|aebd524f0a28a83551fbc7b2a16b88f4|d91f17|4665a8|1981|f|
Soda Pop|Saja Boys|3531066331|c49c4a0fbd767f61633206ef9a3dbe51|f18ab5|fcf2f7|2025|w|xc
Starships|Nicki Minaj|28852751|3de7484240aaf23e129662c5914707df|cc713f|e5b489|2012|w|u
Starlight|Muse|3590185|fc457d27a8c0b7fc6f9b56fb94e22a0d|b34e29|566ca9|2006|w|i
abcdefu|GAYLE|1437070342|137883cc0d312240318d61a1b005846f|ccc8be|8d8b81|2022|w|
The Passenger|Iggy Pop|3121463|2a84ce055806af659cafc43e1913f08d|d5cbbf|7f6c5a|1977|w|k
Clint Eastwood|Gorillaz|3100444|f4d581f4b86c869547704d7db9aa2c43|fefefe|344d2e|2001|w|i
Sans contrefaçon|Mylène Farmer|1989122397|d1ebcdec1b47b64881112bb50cc8c0f4|82694b|d1ac72|1987|f|
Welcome to the Jungle|Guns N’ Roses|518458092|8bfe7b3b0985d9ff0751090fb2b6f73f|362e2c|ae3430|1987|w|mk
99 Luftballons|Nena|3786206112|568fa4197d547efe4c6aec1c087ab57b|29b8e9|c53d50|1984|w|
Teenage Dirtbag|Wheatus|870041|d49aa5d2e2917a46f6d1ad1fb7c2584b|f7ec6f|8acad2|2000|w|n
Ouragan|Stéphanie|745829972|b6e51fb407199d5626f76fdfe799a655|db1636|d56877|1986|f|
So Sick|Ne-Yo|1575269|ad97c751643e185a348fb13199c49944|512709|d1c5b8|2006|w|sb
Streets of Philadelphia|Bruce Springsteen|552942362|400cd2df4bc4d7019b3d6e0e24ef9087|bc4838|e48675|1994|w|ck
The Nights|Avicii|90632837|6e58a99f59a150e9b4aefbeb2d6fc856|2f2f30|f2f2f2|2014|w|e
Nightcall|Kavinsky|2992806421|c95fdb7a15907c0c2d4e2ee999beeb05|0c4a7a|1ea9db|2012|f|ce
Laisse moi|KeBlack|2440390415|cea0a3c9d80c5c6286ca023a612b4742|093347|ea0a0a|2023|f|p
Angela|Hatik|3713170282|6cb47f8b92550a9bd57d48df7bddcd25|171f2c|62646c|2020|f|r
Don’t Let Me Down|The Chainsmokers|119302924|900c088fb241de8000b5ed849eba8536|141b1d|d6cbcc|2016|w|e
Die|Gazo|1798370057|2bcbcb5b54085e978f3c7f7f34a80c1f|be9f86|552e1b|2022|f|r
Fast Car|Tracy Chapman|2271563|32069557a9c4a451638263eeb69df2b4|cf944f|2e2924|1988|w|w
Hakuna Matata|Le Roi lion|3117861|800bb546d0f86e60bccdb093b8664f6c|e56931|ba1228|1994|f|ac
Happy Xmas (War Is Over)|John Lennon|7163389|7c89db5249da1843f557174df2df1006|feffff|b4cdeb|1971|w|N
Double je|Christophe Willem|551700|508a9643ad2b741a5f566b805670d27e|29445c|af9882|2007|f|
Waterloo|ABBA|76376889|36133053035ca8f184eb469901965ac0|8a774f|2d2f2e|1974|w|E
Tu ne m’as pas laissé le temps|David Hallyday|922236|50f9fb61c4c1e7648d5185b02a13dbd7|caa956|8f6730|1999|f|
Basket Case|Green Day|678044|1e17054b7bfa6576f64ea867b71ef479|f3f4f3|b1b0af|1994|w|n
Il est cinq heures, Paris s’éveille|Jacques Dutronc|540432|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1968|f|v
SNAP|Rosa Linn|2800395192|a53a4c589e37c6f1b94f7cc52a102920|2c2e2c|e4ddd5|2022|w|E
Heart of Glass|Blondie|418231512|040aa7c539264730521db562c24bf414|d18070|962c31|1979|w|d
Shut Up|Black Eyed Peas|1697351887|0e4b70f9985801a0acbcef1782bd18eb|154854|538c95|2003|w|u
Dernière danse|Indila|74427067|6efb3506ac68e18e23d8f62d8b38ebfb|8f8e95|40373a|2014|f|
Voilà|Barbara Pravi|1125778602|cdf40cf53c8a0a8d9efbfdfe03bc693e|e7edf2|2f2a33|2021|f|Ev
Formidable|Stromae|67929419|b1d00f9aaf288ee97abda56dc1ecb73f|d7ad93|427493|2013|f|
That’s What I Like|Bruno Mars|136336116|012b27906b430a37ec1d8f793d5c4fa6|f2efec|8b1115|2017|w|s
Elle préfère l’amour en mer|Philippe Lavil|1132240|43142347b1c68dd574e61864f039ddd0|3592bf|39595d|1985|f|
Sex on Fire|Kings of Leon|15531170|a4d41f829fac22196b44e97824ee9180|fdfdfd|b12c2d|2008|w|i
Be My Lover|La Bouche|4096754|02f880e927fe2d0ea5c5c234ef0bd050|be7d51|5f2b1c|1996|w|h
Last Resort|Papa Roach|6435662|70328b4823ca8bd1975a04c2c21327d7|2b3234|abb6b6|2000|w|m
Around the World|Daft Punk|3129775|b870579c8650cd59b1cce656dde2ef17|ce3135|612627|1997|f|eph
Du côté de chez Swann|Dave|3923695591|86dc9f84c1216e8454a83662d1f4009e|cbae63|e0dcce|1975|f|
Midnight City|M83|92198180|17116bb5bc20e30d915e569ec750f78d|0a0713|6f2831|2011|f|e
Stay|The Kid Laroi et Justin Bieber|1425844092|dd6fe7fa9267185c4b835bd4f155d1d2|1d99aa|164f5a|2021|w|
Airplanes|B.o.B et Hayley Williams|5979887|b9bc22abc42702fc1b1833f0c0b997a2|302f2e|706658|2010|w|u
Casanova|Soolking|2352206125|1e5e094f83b30af22336998863538268|eb8233|7b411a|2023|f|r
Sir Duke|Stevie Wonder|538709322|36aaf615fe6f66a6778bad4b501be11f|322f2b|ae7547|1977|w|sd
Femme que j’aime|Jean-Luc Lahaye|1207950292|44f8cd55ef988d5e4380571057146914|c27813|6a2f0b|1982|f|
Chasing Cars|Snow Patrol|1184425|fce2bbf1625b343693fd80627c4cfbb4|f1f2f2|333329|2006|w|i
Marly-Gomont|Kamini|105966812|f90cf9ecf503d07eb8b09bdbfd12a36b|524946|bab171|2006|f|r
You Shook Me All Night Long|AC/DC|92720048|41041b14873956eff0459c8ea2c296a8|101115|47484c|1980|w|mk
Le bleu lumière|Vaiana|136864432|bbfc55c19870c019149e51710843196e|479acb|0f5b97|2016|f|ac
Hells Bells|AC/DC|92720036|41041b14873956eff0459c8ea2c296a8|101115|47484c|1980|w|mk
Beautiful Girls|Sean Kingston|13705276|36694a91ac30b4e08d09bb2d505cf49f|a48369|634c3b|2007|w|u
On ira|Zaz|65220769|8bf49268da905d01a2f8c50b20090e41|fbf3e8|cfb3ae|2013|f|p
Je suis ton ami|Toy Story|3697445112|d4b484cdb01f8d54b545a021c3b9af21|1169a8|aa4e31|1996|f|ac
Au DD|PNL|653159322|ff5caf314549e1cff1960c5b2acfd384|b1b4ba|6f6c70|2019|f|r
Pon de Replay|Rihanna|2953166|7324007a556009d008075eeb32157c16|cb8650|703e23|2005|w|sy
One Love / People Get Ready|Bob Marley|530300691|c43e3b1d83e0107dfff7e4238096fe5b|2b2b2b|cf8e54|1984|w|y
Three Little Birds|Bob Marley|530300641|c43e3b1d83e0107dfff7e4238096fe5b|ca884f|674839|1977|w|ty
Arcade|Duncan Laurence|1144025002|3b040d5bce0e0d1bf80619c5a54a22bc|0b162a|2f496d|2019|w|Eb
Sensualité|Axelle Red|811201692|5bf3caa3083242557f0e93c1ced631d6|345a74|a05d42|1993|f|t
Black Hole Sun|Soundgarden|78631539|94248b664be0890be31cabf62a068293|282423|f0670d|1994|w|ik
Boys Don’t Cry|The Cure|409670252|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1980|w|ki
Texas Hold ’Em|Beyoncé|2658723742|e50407841497a26457036110eab49f1b|271a10|714a31|2024|w|w
Bazardée|KeBlack|136127850|03c547efd8e24dbaf45eaa0ee38f45bd|c0b4a4|72685b|2016|f|
Comme ils disent|Charles Aznavour|3148132|d79435cdc5d0ffca0fbaa4be620fbf9d|140f10|6b5331|1972|f|v
New York avec toi|Téléphone|3256016|543a5148793a178584c4797d0a18e3d0|e9dc21|ac452c|1984|f|gp
Hello|Martin Solveig et Dragonette|3803035232|151961ba56a7bd75e4c26a2254e28ba0|f5f5f4|b0aeb3|2010|f|ep
Counting Stars|OneRepublic|65759979|75cbabada297707bac115ea3a1d50bb5|aa5241|5393b1|2013|w|
The Christmas Song|Nat King Cole|4228126|ad4d23c0dfec21890ad50cceb913dcb6|eaedf6|97aac8|1961|w|Nj
Crank That (Soulja Boy)|Soulja Boy|909969|f2b7c4addb7cb436493db455db8e8fb3|2566e7|c0cceb|2007|w|u
Et bam|Mentissa|1534970092|ca2fc5fabe74ad13ceb10d8018022c4f|2f292b|9088a5|2022|f|t
Never Gonna Give You Up|Rick Astley|3786363472|1fcfca61ca4e05027612a1af865b2e03|326583|edc59a|1987|w|p
Loca|Shakira|79589178|e5f3faf34a31ae0a4552e7f86c819170|cf968b|8b5968|2010|w|lt
Houdini|Dua Lipa|2525537871|12c05200e9097af48e0ad4fc259cee25|b88056|e6e6db|2024|w|p
Smooth Operator|Sade|10686127|e2fd836cedf9336dc5c725dc3c4df5e0|d2aea3|7c595a|1985|w|s
One Step Closer|Linkin Park|676162|033a271b5ec10842c287827c39244fb5|96938c|2d0909|2001|w|m
Résiste|France Gall|46307001|c8d29ebe164252a86c614c9bf2e9f69d|a52326|c17959|1981|f|p
D.I.S.C.O.|Ottawan|1431802532|b4a177863b72601ba3a2f7bce2e6a07e|ebe771|d03875|1979|f|dp
Lady Marmalade|Christina Aguilera, Lil’ Kim, Mýa et Pink|885588282|2f0cf5fd3c27669300a3227721aad4b7|611f31|ba4826|2001|w|cd
No Time to Die|Billie Eilish|877873612|5c8b9fe62c67cb0257ea76bcdf4ee06f|878787|0c0c0c|2020|w|cb
Couleur menthe à l’eau|Eddy Mitchell|502755302|1b46412159d5c036a730c0974b00604f|9c462a|db8c71|1980|f|g
Da Ya Think I’m Sexy?|Rod Stewart|2550736|7e9f37495fa32452374d6ff6b8cfa60c|162857|8c5232|1978|w|d
Summer|Calvin Harris|88936747|a72e5db10e9168cd6f5065fbe750cdbb|79a7be|30353d|2014|w|et
A Bar Song (Tipsy)|Shaboozey|2729273551|d4f0d9289d6f68204dee8a22fe777c70|171615|6e6c52|2024|w|w
Sweet Home Alabama|Lynyrd Skynyrd|24949681|cb4c2efc2d1f2877ae6457d1feddc31b|debe2e|f4e0a0|1974|w|w
Au bout de mes rêves|Jean-Jacques Goldman|7120484|e097e40cc3c1654acfa342db8cee4298|898c8e|edf0f6|1982|f|p
Vogue|Madonna|723903|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d|1990|w|p
L’amour brille sous les étoiles|Le Roi lion|13277560|2df2f72d3f89d95b2629b7bdb538c934|922817|320d0c|1994|f|ac
Uptown Girl|Billy Joel|1025659|fa5a6fc95f4adfb8784dcd719422c26e|a1883e|252927|1983|w|
Jingle Bells|Frank Sinatra|110148086|e98892c9e0ecf929aecfbeb11b6e2931|f2f6f9|0e1c2d|1957|w|Nj
Hold the Line|Toto|1078779|18a61113ea28b3261a97c6ca167f00ba|112737|cd9b5b|1979|w|
Don’t Cry|Guns N’ Roses|1169677|546fe1eca5d3bf48c6a48fb3c0ddac63|edcb06|ca0c2e|1991|w|mkb
Hélène|Roch Voisine|602705|c3d7a8465d519c8a6335eb7061d7f552|d26e4f|7d4b3e|1989|f|
Here Comes the Sun|The Beatles|116348464|aa94ab293730bb7845d2aa8c672b2c29|17272c|a8daf5|1969|w|k
1er Gaou|Magic System|431338152|188af5855866170c4f393a5cb375356a|883218|be7849|2002|w|o
Born to Be Wild|Steppenwolf|540202122|164e4c358a1984b300a62de87cbd2948|2c2915|8c7551|1968|w|mkc
Celebration|Kool & The Gang|95873824|9953aecd3b6bad65f5b0acf711316fdd|e16257|536495|1981|w|dps
Crawling|Linkin Park|676171|033a271b5ec10842c287827c39244fb5|96938c|2d0909|2001|w|m
Superstition|Stevie Wonder|596034702|dc11aaf0240dbaf1548639e1c5df8db8|e8c51b|4e7194|1973|w|dps
Tchoin|Kaaris|135949706|74c25c24295c145b2cda08869b100f32|30312c|6e6855|2017|f|r
Fade Up|Zeg P, Hamza et SCH|1797023467|93f0bdda9bbdc9e89e68ae8272e43dfe|d0dded|8a96b2|2023|f|r
Leave the Door Open|Bruno Mars et Anderson .Paak|1666877272|faada8a8c545b2e3d454267b55c82e14|c39c68|694837|2021|w|sb
Let Me Love You|DJ Snake et Justin Bieber|129632340|6a52e1bbddc750c996a66b0ccfa4370c|dfb776|add1db|2016|w|e
Everlong|Foo Fighters|4762041|266f01f1c7a04843d11cd08f9c07d11f|cec5b9|d3162f|1997|w|ik
Encore et encore|Francis Cabrel|72064788|a382cb24da890f248c9da15ddc717378|d8c25c|806a42|1985|f|
Waiting for Love|Avicii|107346368|6fe420c62b5696019b9359b689785086|303131|d0d0d0|2015|w|e
I Want You Back|The Jackson 5|4188287|6097a6304e58084181a2419595d88945|90634f|db956c|1969|w|sB
You Give Love a Bad Name|Bon Jovi|577487242|58ca1d20e8d19c1e5f8e821d07412c74|060404|d5b34e|1986|w|mk
Take My Breath Away|Berlin|7675055|021a1143e9f19493379b8cf01fa1c7c5|501322|ce8d74|1986|w|bc
Hung Up|Madonna|679217|8e499d7b0e9be5b77eb6c2697e179fe3|b34a28|af4b85|2005|w|p
Sicko Mode|Travis Scott|536421002|0b08015216f975dc7fb5be3d5dcc4d88|90b2ca|ae9270|2018|w|u
Bailando|Enrique Iglesias|765849012|0d279a6951118f211a9248ce49b95751|9f9883|675f49|2014|w|lt
Rush|Ayra Starr|1881003417|a73bed954d61b52564118ac926925d76|32294a|acab95|2022|w|o
Pumped Up Kicks|Foster the People|15546830|fc73624907c40d356ca26152754cef43|ac954f|bfbeb8|2011|w|ki
Parle à ma main|Fatal Bazooka|3497371931|2860e7169a29fd614c8d8aaf7297112d|f5f5f7|f4f709|2007|f|r
Dégaine|Aya Nakamura et Damso|1674442347|03058788e9cde8c0cb1a12b5b4cedbb5|d61518|79211c|2022|f|
Heart of Gold|Neil Young|3826694|8faf47b1704c3351a48b392e29ec80a4|e2bc85|94724d|1972|w|w
Tonton du bled|113|3217059461|f10f199287e09ec4a23cfc701eb73a35|d52222|ebd230|2000|f|r
Young Folks|Peter Bjorn and John|4194903|0e8384d91e7571a71ef580a2a293b13f|ccd3d4|93928e|2006|w|i
Bruxelles je t’aime|Angèle|1573406502|489741df6a97079ffb929c7c7cb9279a|366c8d|d8a87f|2021|f|
Da Funk|Daft Punk|3129772|b870579c8650cd59b1cce656dde2ef17|0b0b0d|4c4a53|1997|f|eh
PARISIENNE|Gims|3484365861|27172f7b9fc3dfaf4e875cec800d31ef|4c0a07|cbaf3d|2025|f|r
T.N.T.|AC/DC|92720006|ba5eaf2f3a49768164d0728b7ba64372|d8d5c9|e7b44b|1975|w|mk
Back in Black|AC/DC|92720046|41041b14873956eff0459c8ea2c296a8|1d2623|464b4a|1980|w|km
Take Me Home, Country Roads|John Denver|82697686|31383f3d2c444ca382c19c1def301e95|302929|8e7469|1971|w|w
Tout va bien|Alonzo, Ninho et Naps|1738308487|444dfc082c5570458c36f0268b5a206e|0a1765|aaaaae|2022|f|r
Stick Season|Noah Kahan|2310201655|1cf9edd5673e4f9a070054fbd6166134|554e47|8d867a|2024|w|w
Take Me to Church|Hozier|72690686|cb0765162a497d07e13a22dfa22f1dfa|77563d|d2cbc4|2014|w|bki
The Unforgiven|Metallica|1483825242|4f2093c9d25852c8f1937ae5a47b99a6|050b0b|3f4342|1991|w|mb
Femme libérée|Cookie Dingler|3423597961|e80a4d8985a98e626b78842d3088912f|ec9b3e|526bac|1984|f|pt
Dance the Night|Dua Lipa|2299840635|67bbf9fc8e49fc8d373c91963061572b|e92279|8fcded|2023|w|cd
Elle est bonne sa mère|Vegedream|687546992|89bf1da5f9e10e29cca2ddcf5cbf6ad6|e16816|101d49|2018|f|r
Feeling Good|Michael Bublé|4368116|3b435a48abb90ea245c450d13e6b828a|f9f9f7|0d040d|2005|w|j
Bitter Sweet Symphony|The Verve|398570642|ecc7727e897198892b98e7c019fba45f|5d6038|bcb286|1997|w|cki
Linger|The Cranberries|910534|9628e1cad0709c01a9ea4b0a0d583722|040c0c|4c4e52|1993|w|i
Killing in the Name|Rage Against the Machine|62082829|73a4d0cb2f3ec27583b9e0bc724b50c7|606060|212121|1992|w|km
Come Out and Play|The Offspring|378299591|7199697566542a1b1d7918e3cb381899|674c12|cd952e|1994|w|n
Djomb|Bosh|943928002|65668063a49b109fb2e015aab0ab77fd|473b30|928780|2020|f|r
Jamming|Bob Marley|530300751|c43e3b1d83e0107dfff7e4238096fe5b|2b2b2b|cf8e54|1977|w|y
Ma liberté de penser|Florent Pagny|983377|e57bf51ca7376640301a5e1b391f3e2b|eacc2d|104775|2003|f|
Brothers in Arms|Dire Straits|2514682|0aeeab7a9ef9dcc03e3c6490f9bf822d|4e7090|902829|1985|w|k
Don’t Stop ’Til You Get Enough|Michael Jackson|15586296|9a1084ee1062fd9cd8dbeb1a8978351d|b2806c|70a9b0|1979|w|dps
Changes|2Pac|910693|49856d92a31e284c7fe34b7971dba0b0|241b18|968876|1999|w|u
Despechá|Rosalía|1841999507|b805ed7967bdc65386883cc3790459e7|2c9ddc|d58b77|2022|w|l
Imagine|Carbonne|2767945501|fc62d409f817e06e5b2ec4c7b7a4240a|c8b8af|603b23|2024|f|b
Sympathy for the Devil|The Rolling Stones|9956063|007ca308040f3efeff845f2fb4e87a2a|d4ce30|918d2d|1968|w|k
Surfin’ U.S.A.|The Beach Boys|3091966|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1963|w|kt
Let’s Stay Together|Al Green|97095572|636b12f33731e3c4415c5e02a149237b|ab9574|ce5030|1972|w|sb
I’m Still Standing|Elton John|1171163|3f099560bed3f4813a8bf71e203cd3f0|e0e0e0|9c856b|1983|w|
Rock with You|Michael Jackson|15586286|9a1084ee1062fd9cd8dbeb1a8978351d|b08975|292923|1979|w|ds
La même|Maître Gims et Vianney|469896122|2961cd96b5b36afbc7916712b525b01d|eae0bc|6c665c|2018|f|r
Radio Ga Ga|Queen|4092326601|9a3d400b9397879df564df1d0a66c69a|062e44|aa8e4a|1984|w|k
L’aigle noir|Barbara|125538466|fe65592f7f5d76d6e4a13e43e3422d8d|7e8b8f|e7c8b6|1970|f|v
Dancing in the Dark|Bruce Springsteen|15586246|106f651bf559796879b90e83c50b3e96|9a1a2d|ead6ca|1984|w|k
Déjeuner en paix|Stephan Eicher|1137595|08a0a3532b40ddbe82104c80133910b2|262824|e5e4dc|1991|f|
Mi gente|J Balvin et Willy William|373362011|91030a07f2dba2b2b86421243c55cead|6e2971|303130|2017|w|lpt
Call on Me|Eric Prydz|144203048|ce80c534bdbeee331434c60ad6c5cad3|ebe335|b58041|2004|w|eph
Water|Tyla|2381294455|b246276eba02e22c9e08605924395480|e6d6cf|cc9470|2023|w|o
Toutes les femmes de ta vie|L5|2295226|7250bdb241cd05ba9ad5e162515de4e3|a55a4b|e1b3aa|2001|f|B
Hypnotize|The Notorious B.I.G.|3616651|78af18fc11e9d880befd78777baffd9e|fdfdfd|070709|1997|w|u
Jump|Van Halen|97098410|0649448bcdeeeb48c25edc0e83653711|dab198|b5d6e4|1983|w|kpm
Teardrop|Massive Attack|3129748|85abbdc3ed4a7b94ace97f868fe70f63|f6f7f3|2b292a|1998|w|Si
L’envie|Johnny Hallyday|2178582|585c7655d5d90916712938f9959a02e2|c28558|3f7579|1986|f|p
Psycho Killer|Talking Heads|747527|8c00dcb9a1eae464bc5e5336fd86608f|faf9f8|b2b0ad|1977|w|k
Give Me Everything|Pitbull et Ne-Yo|12270340|507351fd7b00a3bafb8b1a9d64793b4c|2a4a7a|6b9dc5|2011|w|p
Boom Boom Pow|Black Eyed Peas|4619462|ea30377840f4ef9ac62406c5e16e9c4b|166a36|070b08|2009|w|uep
Two Princes|Spin Doctors|831294|31be78823ba1adb26ed8012f4ad2db77|755053|ab898e|1993|w|
Redemption Song|Bob Marley|2542705|8d66bb5d623fed6a464415dbc744df21|fdfdfb|fce98f|1980|w|y
Solaar pleure|MC Solaar|15003613|5f83ebaa565fbdf064debe4dd484fbab|836a52|322e24|2001|f|r
California Love|2Pac et Dr. Dre|87960517|924830874f01bb19bfa6153f0e428e15|070505|f8d48b|1996|w|u
Angie|The Rolling Stones|2124880|8ec39c97a5fd77144962bc6a8c2451d3|c5392c|ead199|1973|w|k
L’Amour toujours|Gigi D’Agostino|121665394|20ece63b81a9ede7f9ef67453279c966|cb5011|f1b60a|2000|w|ehp
Sexy Bitch|David Guetta et Akon|41594361|40545fd9de924057fb34cc5d3fbb49f3|bf397f|612445|2009|w|eph
Better Off Alone|Alice DJ|1802291377|758b1915fa74ad3cc01fc60362086e49|aab0b6|292929|1999|w|eh
If I Ain’t Got You|Alicia Keys|629466|cef30c1c2a5a63c773d26d56049c81e5|845a38|c2a086|2004|w|bs
Buffalo Soldier|Bob Marley|2237439|d8e8f73a61e6cdb06cd35efa19fd640b|fcfbf9|f6e830|1983|w|y
Ma préférence|Julien Clerc|3105622|b1784ced82acbd6956f69239e2836f6f|dcbb90|bb7b4e|1978|f|
Evacuate the Dancefloor|Cascada|3976674|6ba9168d2a4344d27829f4a58b939663|ebc8b3|b08d73|2009|w|eh
Flashdance… What a Feeling|Irene Cara|3413905571|4f48976de8ccc51e2906ee4c6ac61b8d|8a445d|bf9ba6|1983|w|c
Something Just Like This|The Chainsmokers et Coldplay|142706538|2ae6c01a51296a7ec6d89c96a4fac32c|1b3848|6c706e|2017|w|ek
My Sweet Lord|George Harrison|84791527|3ea1097e2b15aa767969b69fb73ad9b0|eae8da|343430|1971|w|k
Call Me|Blondie|3121749|12dffbecbedd1c532b9b27049bb44d35|f4959f|2a224d|1980|w|ck
Wake Me Up When September Ends|Green Day|773430|9e17c202b5ab081171f31c81eb32dc5d|03020e|f9f9f9|2005|w|nb
Est-ce que tu m’aimes ?|Maître Gims|106095086|a3878ba440ebc7e2d74c9454bfa21405|6a6063|221f23|2015|f|r
Holiday|Green Day|715954|cee32dee76dea2c67a13764457fbac48|2e2f28|728484|2005|w|n
Californication|Red Hot Chili Peppers|774278|5e61e8290a4d1d64ca58920656c9602d|1594d0|c83f22|1999|w|ki
Afro Trap, Pt. 3 (Champions League)|MHD|122927588|373bf35cf9fda4c0c3a10ed81ce8ccc9|030303|4f4f4f|2016|f|or
Ain’t No Sunshine|Bill Withers|2312047|0a582ace7dda823714f8eaaa74ab9505|8f6445|bca281|1971|w|s
Paradise City|Guns N’ Roses|518458142|8bfe7b3b0985d9ff0751090fb2b6f73f|362e2c|ae3430|1989|w|mk
You’re The First, The Last, My Everything|Barry White|537995772|04006fbbc4dda9cb6990b24a7f0428f8|8e8f93|313133|1974|w|d
Merry Christmas Everyone|Shakin’ Stevens|1132604282|bed37dbeb7b9abb00d6971f92ce0ff23|09070a|f9faf9|1985|w|N
Levels|Avicii|26614701|923abcb155f364027c96b7ae9ad201a2|d9151e|e0e0e0|2012|w|p
Don’t Know Why|Norah Jones|3155839|d4cb6f8663af84d1db08a41a019065a0|30344c|d2d5e5|2002|w|jb
Trois nuits par semaine|Indochine|1132215|edb5390d290e09baafdd6efba6173b6e|ae5450|385882|1985|f|gp
Lithium|Nirvana|13791934|f0282817b697279e56df13909962a54a|015da8|324e51|1992|w|ik
Don’t Speak|No Doubt|24246391|97b81fddd1fa280adb7ebc41c5a255e6|b0b3b4|252726|1997|w|
What a Wonderful World|Louis Armstrong|906625|a7a471ea9f14193811d0af5ece533585|0f4f4a|effb04|1968|w|jb
Un homme debout|Claudio Capéo|3074159531|a5382f49a4b6c29498b349858c1de72c|cd9f80|955b49|2016|f|b
Duality|Slipknot|3819908|35b093d22fe1539003d5d18dd8f309eb|080707|af142c|2004|w|m
Gettin’ Jiggy wit It|Will Smith|626418|e06e37cd6c0b10dde07ff71b4a95fc2a|dd6539|0f6a9b|1998|w|u
Rollin’ (Air Raid Vehicle)|Limp Bizkit|104011168|070e00c8dbd21dc735bc27eb6fef9ae1|0b0c10|4f5051|2000|w|m
Fallait pas|Marwa Loud|453659122|7414b26f341bc07c860c9d05f39d6850|892828|ae8d86|2018|f|
One|U2|14343282|64b797ea83d52f3869593a448c790a4d|040405|50504d|1992|w|kb
Lambada|Kaoma|309174|fd4d708dc127726804135ff1b80b7a73|d4cd15|ea5d2a|1989|w|lt
Send Me an Angel|Scorpions|927907|98b6e4c7ed01378305cc9b1946705c1f|b1b6bb|6a7173|1991|w|mb
Cotton Eye Joe|Rednex|674051382|1597ecd663188fcd67306b3c6440a55b|841518|aa807f|1995|w|epwh
Sandstorm|Darude|11390027|4813de733c6fb05c90187ab5cf3e13c7|fbfdfd|074f30|2000|w|eh
Who’s That Girl?|Eve|1089860|e6fbd16f5088fc0d10f88b4bcd498002|db1617|6b0b0b|2001|f|u
Pretty Fly (for a White Guy)|The Offspring|137233982|f7d8a61b8c4b118e642acfb3db0a45a1|094c8e|f4b594|1998|w|n
Stairway to Heaven|Led Zeppelin|111628786|2047754dc07232def42ec26a9a854544|b0a8a0|786b62|1971|w|km
Self Esteem|The Offspring|378299601|7199697566542a1b1d7918e3cb381899|674c12|cd952e|1994|w|n
Le Freak|Chic|72060062|9c44d9af981048f20672aaccdc45d489|ead92c|a4883e|1979|w|dps
Industry Baby|Lil Nas X et Jack Harlow|1439691952|a65e86966cfd34b2aa292856136ef9ac|cbd2ee|6fb5ed|2021|w|u
Back to Black|Amy Winehouse|2176856|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d|2007|w|s
Antisocial|Trust|606908|6c818613f96c9eac7fb562e4c7070580|bb7d32|423111|1980|f|gpm
Don’t You Worry Child|Swedish House Mafia|60842359|a6e59fada64940a751de6eaa01229e8b|fcfcfc|b0b0b0|2012|w|e
Tout le bonheur du monde|Sinsemilia|1096654652|baebaca1909e5e9cc85c54c123791c0e|eba93f|b55218|2005|f|gy
Jingle Bell Rock|Bobby Helms|7810995|17b9240692c640d0b796ff980f10e1ce|d8d7d4|36332c|1957|w|N
Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John|99360002|0fc1a267e695932c7d85b9223e6cc1d0|567477|2b2f34|1995|w|h
Lucid Dreams|Juice WRLD|601837422|f8c4db1b0f346d6e4b1558f734ad4523|f5f5f3|525054|2018|w|u
Hey Joe|Jimi Hendrix|4969003|b83888148da4c3978b9c3870d8cb3166|d9ce1b|7e324d|1966|w|
Fly Me to the Moon|Frank Sinatra|71483067|621c706e3416c6c52671ab7fe11878f6|1983c3|13292e|1964|w|j
Somebody That I Used to Know|Gotye|119615552|99447608a95fbc873fcd69c553e88e10|f5e8cc|d3751e|2012|w|ki
Léa|Louise Attaque|983258|0b2be6637d8afd3dfc1bc77d5585054f|eab26d|0a0a09|1998|f|g
The Ketchup Song|Las Ketchup|476739472|be45674dc35c8f974a934dc3779c7b59|c73a32|2f9e53|2002|w|lt
Use Somebody|Kings of Leon|2924841|34c0ff08b56fbc210b81f4163173ab51|f7f7f6|919090|2008|w|i
Du ferme|La Fouine|2905439|0d14d0ab4d0c45032a98f19acbd5c822|be1a2f|600918|2009|f|r
Destination Calabria|Alex Gaudino|5406699|3cd44e7420b88ced60beb8daea52b11a|fcfdfc|070805|2007|w|eh
The Logical Song|Supertramp|2503274|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1979|w|k
My Way|Frank Sinatra|70835066|ae5e2905c3e2236b19480b96c7b93bc8|151711|8e4e2e|1969|w|j
Crazy|Gnarls Barkley|2752209141|c01d623e7189b170cf5d7af2643105cb|daccb0|c6a549|2006|w|ks
Feeling Good|Nina Simone|62375102|5c2d372a2fcd4a37eeb2ab2509755c12|082d4b|4f6673|1965|w|js
J’ai encore rêvé d’elle|Il était une fois|17099424|55011014574cff680bc81b73c04c9de1|6d8cba|6e5756|1975|f|
L’odeur de l’essence|Orelsan|1544258372|974e863966461c44768f0732752695c9|2e7297|2c302f|2021|f|r
I Know What You Want|Busta Rhymes|13202000|ccd5b32450399ff834c7064397c242da|ecb03d|8a5c40|2003|w|u
maman|Louane|3278611801|2dbdc98ebf112adab4f69b10cff73dfb|594756|0b090b|2025|f|E
Duele el corazón|Enrique Iglesias et Wisin|123103236|da52a3f89aee0c921f2e4a8316c8567f|e0e0e0|393939|2016|w|kl
Talkin’ ’bout a Revolution|Tracy Chapman|2271562|32069557a9c4a451638263eeb69df2b4|cf944f|2e2924|1988|w|w
7 Days|Craig David|143169102|2ea24270d49242d3a3f7edaf30d9989e|a75a31|d89a64|2000|w|s
Baba O’Riley|The Who|2121805|077c3e89663134e653f97a6e85be7662|6f6b70|b1aead|1971|w|k
Don’t Stop Believin’|Journey|625643|b4ec4a1a920d792dd7d8d15dc29f0a39|1f538d|292142|1982|w|k
Owner of a Lonely Heart|Yes|3613215|dfa52b10ccabc192ee2e21b1c06a765e|8b9191|fc3ab2|1983|w|k
Jour meilleur|Orelsan|1544258382|974e863966461c44768f0732752695c9|287390|a1201b|2021|f|r
Dynamite|BTS|1564465082|a4cd18eed9833c7d10fc7a830573bf23|050405|4b2930|2020|w|Bxd
Let’s Get Loud|Jennifer Lopez|15475937|e9e59d8b00661ff2971cf7e62e1d780c|9f442c|dfcdb4|2000|w|lp
In Too Deep|Sum 41|1125083|4980c272257aa0c38dc2d22972b72dfe|f5ecef|0b1625|2001|w|n
Je suis malade|Serge Lama|2326603|0ac07129d8b1bf4fea55edc63c039d59|d81d15|490807|1973|f|bv
Driving Home for Christmas|Chris Rea|425956912|0f18b56651fa7db368a069745e6ff69b|fdfdfc|312816|1988|w|N
Prince Ali|Aladdin|668944972|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1993|f|ac
Live Is Life|Opus|15379465|1527e77042961337a5861ad9d82e27a2|cc2442|c6777e|1984|w|k
Just the Two of Us|Grover Washington Jr. et Bill Withers|3821992|9be53537daa3438de064453af16a2974|fcfcfc|0f0f11|1981|w|s
Born in the U.S.A.|Bruce Springsteen|15586213|106f651bf559796879b90e83c50b3e96|9d1f30|e5d2c6|1984|w|k
Just Like Heaven|The Cure|1143636|21d780d99cbe7eb5e1d8b5d31fce28c8|494993|0c0b0d|1987|w|ik
Toutes les nuits|Colonel Reyel|14490158|de6406412627b1ff40aedbb893d9aa25|d6b993|56717e|2011|f|
Vive le vent|Dalida|62507814|9782fd172ba11750182d03e2891d4ffe|924930|2b2d17|1960|f|N
Let It Be|The Beatles|116348656|fcf05300b7c17ec77a6d01028a4bef61|db9978|b05041|1970|w|bk
Ho Hey|The Lumineers|2864019852|2632099766207a691c593b8adf7ba7b4|020202|f4f0ef|2012|w|wi
Comme un homme|Mulan|85268734|8ad5a3b9a3d847b7e40d6b76b17076a4|ce1822|5c2215|1998|f|ac
Cryin’|Aerosmith|2246520677|04cfb163fee3a6dcf025525eb6b57f44|ead7d0|303728|1993|w|mk
Le banana split|Lio|2417394|8d8284d892ea576f7abf43e14becff55|5214c9|e47217|1980|f|
Always|Bon Jovi|538586982|f513327c13908b0def56f1fa0ca79789|060505|f2efea|1994|w|mkb
Man! I Feel Like A Woman!|Shania Twain|731732392|f8d3b60f0f8bd40daa41935b21896d96|c89771|5e3c1d|1999|w|w
Laissez-moi danser|Dalida|7314746|ce50b90bc1fe5009c761076576db9e91|f9fae5|add491|1979|f|dp
Don’t Cha|The Pussycat Dolls|646310912|a9577860796c972d60ff5c5840c93272|b28262|ebacc4|2005|w|B
Yes Sir, I Can Boogie|Baccara|16235816|2ded5f7a9039ddece6fdceba4251fd53|141628|ce6754|1977|w|dp
Starboy|The Weeknd|136889400|134778e4c4f19ea71c82408300925a9a|d5153a|dbb316|2016|w|s
I’ll Be Missing You|Puff Daddy et Faith Evans|82487070|6036a3aa435eadd0849a9caaf6323d1a|fdfbf9|d3c9af|1997|w|u
U Can’t Touch This|MC Hammer|3136389|18bc1a407224067b1a400be8e86aec89|ce6d62|23201f|1990|w|u
Money, Money, Money|ABBA|884036|b8b70d474b7a8f27799e0d665e9b737e|021726|4f4f35|1976|w|p
Calma|Pedro Capó|562886212|c7fff2082621c6f4c6a183f3955d617b|f0f27c|ea5b2b|2019|w|l
All the Small Things|Blink-182|127354207|50627ad1a5ce0215359f0e8b2e37a01f|121413|505150|2000|w|n
We Are Family|Sister Sledge|846327|b384580ff1e772c40db28546a9811d32|b65031|e9b31d|1979|w|dpB
Bongo Bong|Manu Chao|71590747|d8799322e229f514cc543874e7726517|f7f7f0|b2b48c|1999|w|l
Day ’N’ Nite|Kid Cudi|929199652|a396be85f19dce1c8dcbfd373e478c8d|ab2a3e|e9dcd7|2009|w|
Do They Know It’s Christmas?|Band Aid|2261793|61e05d00b562d5e0059ea0299da33fbc|344f4c|728e8a|1984|w|N
Clic clic pan pan|Yanns|1570993672|6e32bc1132c8e4ce6d5d125ddb83a9f9|c81423|282525|2020|f|rp
Friday I’m in Love|The Cure|1123014|f0f19ba90f7cde0d35cc1dfdad7949c8|90100f|090fad|1992|w|ik
Tous les cris les S.O.S.|Daniel Balavoine|886347|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1985|f|
Quelque chose de Tennessee|Johnny Hallyday|2461757|73e98689958b5e7a381f4f537b432af1|f8f9f5|030606|1985|f|b
The Real Slim Shady|Eminem|1109737|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2000|w|u
Nothing’s Gonna Stop Us Now|Starship|602137932|b23cca2bd9985e39cb1909c3cc90cc9d|6e91ca|0f1117|1987|w|cb
Ta marinière|Hoshi|591160032|367a164219326b9300772d0c0077934f|e6e317|e4dfd9|2018|f|
Mon amour|Slimane|2530801451|7260a959ce82f5babbca5061c487ff8c|594f47|0c0806|2024|f|Eb
Moves Like Jagger|Maroon 5 et Christina Aguilera|83389202|86fb42ca017f0266d0885c1bede988bf|c29f8a|73463a|2011|w|p
Everybody (Backstreet’s Back)|Backstreet Boys|15608663|4f5bf0b5232ddc0f8453c3014c83a592|885845|e0dfe2|1997|w|pB
Wonderful Christmastime|Paul McCartney|640963102|a420a5311995b71b133cbf66d37f1efb|b18b4a|316b96|1979|w|N
Elle me dit|MIKA|60716248|068384192aba5d1bd3f8166f1a965af1|bc9f60|272b2e|2011|f|
How It’s Done|Huntr/x|3412534551|e54bda0628749119f7a9a05b71b40283|cecdf4|9195cd|2025|w|xc
Chihuahua|DJ BoBo|918084902|bc4f2f755b476d4f60f938d67fb48924|f1d1b5|a8826e|2003|w|e
Riders on the Storm|The Doors|65445466|03f8ae4438cbf73c1e1cc435123deb72|863930|f1d605|1971|w|k
Say So|Doja Cat|797228462|1e0d4359a328f8b0ea3563e8623a09aa|f386b9|c14345|2020|w|s
L-O-V-E|Nat King Cole|3158377|ffc91b767ba0cbf718bdbfa37d2b510c|eca771|6d2918|1965|w|j
Chanson sur ma drôle de vie|Véronique Sanson|800613|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1972|f|
Clandestino|Manu Chao|71590745|d8799322e229f514cc543874e7726517|f7f7f0|b2b48c|1998|w|l
Jenny from the Block|Jennifer Lopez|42187651|7c8715d003f293bbf8937fda0ef35b16|c07a3c|edbc7a|2002|w|s
Je vais t’aimer|Michel Sardou|774810272|e3c2c946a65b7944a8dd310ce8b96e8c|b08959|0b090e|1976|f|b
La vie en rose|Édith Piaf|3129926|87afc8224345f31fd3d367d77fb4d8b4|870d0e|c5762d|1947|f|bv
The Pretender|Foo Fighters|4311597|266f01f1c7a04843d11cd08f9c07d11f|cec5b9|d3162f|2007|w|ik
Tous les mêmes|Stromae|1910408597|39c45e0873639780e70a412efcb92fd6|b2945a|a6bece|2013|f|
Du hast|Rammstein|630595142|e24ae59ad933185bd6689d388eb0f256|0c0f08|b0acb3|1997|w|m
I Feel It Coming|The Weeknd et Daft Punk|136889434|134778e4c4f19ea71c82408300925a9a|d5153a|dbb316|2016|w|s
Hurt|Johnny Cash|128846783|3ee70b0cf1729759dbe18934ea34c8c1|050504|f9f9f7|2003|w|w
Sweet Child O’ Mine|Guns N’ Roses|518457332|75c0f08e23dca1c8e25b298ee67a41d1|a81935|212121|1988|w|km
Dès que le vent soufflera|Renaud|128093325|03f5e9b65faa1af03c1056af4b91a7e1|a8cad6|090f0e|1983|f|v
À fleur de toi|Vitaa|1118206|9ee1ba6eb7de985e790e7271c6224b6f|ece5d5|c08461|2007|f|
S.O.S. d’un terrien en détresse|Daniel Balavoine|789203172|5d55824e52e5173826f7e586e3b585e8|5296c8|b0d2e9|1978|f|C
Closer|The Chainsmokers et Halsey|129310248|0a7b86a0e2f2bd3e41515adb83e3322b|d6d6ca|7f685e|2016|w|e
Sk8er Boi|Avril Lavigne|15587466|1130d6301d5e87976279ea2f706fcc26|312830|8c8b94|2002|w|n
Suavemente|Soolking|1662709912|cc8599644826ed15bb892f12bc88b418|e26516|efb959|2022|f|lrt
La nuit je mens|Alain Bashung|921901|7875b83b6760e3fec6d9f6d935fe85c7|314e15|f6ae6d|1998|f|g
Stole the Show|Kygo|96818170|5a96a24fce83fe1533ea01ecd5e68598|101232|774f6d|2015|w|e
Pride (In the Name of Love)|U2|4587261|6895509ae173331d8bf4bc7508a2c015|8a1936|787166|1984|w|k
Royals|Lorde|70403437|7bb0b356418fbb275c0c3db7259128d7|222220|9e9e9c|2013|w|ki
Balada|Gusttavo Lima|767383202|466fa2df1ff64328baa8ef4d7ac6a74f|d06c97|130e0f|2012|w|lt
Taki Taki|DJ Snake|716383912|8d55951e5b20dbb211998d29be970be2|105da7|6eb4d4|2018|w|elt
Happier|Marshmello et Bastille|2441318935|28d79ed4bdb8a267f6eb83b18414043a|ebaf08|eec96d|2018|w|e
Les sardines|Patrick Sébastien|3080638061|4331a75c7e10c95ec641a6067575fc4f|592379|e7c81b|2006|f|p
Time Is Running Out|Muse|3590214|3a2d055d82de71b1d370d01cf2ca33d9|090605|534e4f|2003|w|i
Vanina|Dave|3923715151|92c1195baffefa2609947cd47d4e1162|aa8d65|ebe6d6|1974|f|
Chantaje|Shakira et Maluma|364957401|c27b4d011105cd0b3c4aeb286671cbc4|e2d2b9|b09574|2016|w|l
Help!|The Beatles|116348610|c65b3bd84e81056e060be144381c06c8|e31b13|fdda05|1965|w|k
Señorita|Amine|98980466|65bb79ec542ebd1645761f2aba188c3b|c93d2f|e19669|2006|f|s
Clown|Soprano|576822222|61a126ecfaebe0a924e4c894928e0583|fefefd|342c0d|2015|f|r
Mamma Mia|ABBA|884030|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1976|w|cp
Ride on Time|Black Box|70051871|ad31d939346f5770e86af0622c595d32|931c27|0e0e0f|1989|w|ehp
Vesoul|Jacques Brel|2266776|bf99e1c8aa808d1d913cfdac9781c9fa|e77e50|7a3f39|1968|f|v
La tortura|Shakira et Alejandro Sanz|484274992|5908097a9257e92f79a253665ecf664b|143536|926951|2005|w|l
Rhythm Is a Dancer|Snap!|3785942552|cd6f76ab5186a962a3c6e16980a8db3b|eae230|ac231a|1992|w|eph
Kill Bill|SZA|2055292027|328d68300e654b21831b261e413780e0|10304e|496f90|2023|w|s
Upside Down|Diana Ross|4677572|b7694952d41739a995da2e56eec6ee46|8c8c8c|e4e3dd|1980|w|dps
Fairytale|Alexander Rybak|578980732|fc7dc6de60526fe05dc35d16fcf31f8d|8d2d55|290c1a|2009|w|E
L’amour à la plage|Niagara|984876|1f415351af2de3df68d18d6db8765f09|e99126|c53814|1986|f|gt
If I Were a Boy|Beyoncé|2455091|2a5cc391d209d80a3e3146772c41665c|b3afac|746f6c|2008|w|sb
Toute première fois|Jeanne Mas|3099813|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3|1984|f|
Theme from New York, New York|Frank Sinatra|71483080|621c706e3416c6c52671ab7fe11878f6|1983c3|13292e|1980|w|jc
Tricheur|Nekfeu et Damso|698747332|853d2682fcb082898db6e114baea0309|b64669|4b585f|2019|f|r
Lonely Boy|The Black Keys|14932098|f1e189eb93b8508d102931bcd9293ce8|948773|d6d2c7|2011|w|i
Knockin’ on Heaven’s Door|Bob Dylan|75768727|83f505835a6525c9754d6f1f0ab7479d|22231f|969795|1973|w|bkw
Rock the Casbah|The Clash|69962765|dcb57e195538467662fbce4492f89c20|eaebd3|b2ab95|1982|w|nk
Súbeme la radio|Enrique Iglesias, Descemer Bueno et Zion & Lennox|142748736|da52a3f89aee0c921f2e4a8316c8567f|e0e0e0|393939|2017|w|el
L’empire du côté obscur|IAM|73956354|564dd3853a925bcd433b4e9846e78d09|8d1a16|0e0d09|1997|f|r
Lady (Hear Me Tonight)|Modjo|70179720|4684369d99d863c5f2c50b881463f1d0|8098c3|944c2b|2000|f|eph
Mercy|Duffy|2606173|e5e9ef4482d4615992f2972ccd9f6e96|262c31|96a8af|2008|w|s
Seul|Garou|871452|714c238edcb37ccb8c1a002501cddac1|0e658b|d0d9e9|2001|f|
Il venait d’avoir 18 ans|Dalida|1165845|a26538b9c73da431a6e5a46e9dc23d66|f2f2f2|edd091|1973|f|b
Tout le monde veut devenir un cat|Les Aristochats|3697445192|d4b484cdb01f8d54b545a021c3b9af21|1169aa|c67548|1970|f|ac
On the Low|Burna Boy|585584062|a1e6cb98c676109a0aa413718ad9d57d|0f1011|745bb4|2019|w|o
It Ain’t Me|Kygo et Selena Gomez|1762906517|bbfb4d16e27f80109db7cd3d1d18572d|451a28|905d50|2017|w|e
Intoxicated|Martin Solveig|3808859012|fc49e75b16ee4317d8216c106417b7e5|075195|318ec9|2015|f|e
Don’t You (Forget About Me)|Simple Minds|5079647|bb130f715d3039274d0526424f00b693|d39981|eed5cc|1985|w|c
Love Is Gone|David Guetta|7949127|09fad4abeda977564fa1a230c2a17cff|eff5f0|374e4a|2007|f|ehp
Perfect|Ed Sheeran|142986206|000a9228cecfcc7c2093d9cd7bb66447|4abfdf|1175af|2017|w|b
Reptilia|The Strokes|14880812|3d1246b483aefa9bd0bcd07dfc926be8|080a09|6d352e|2003|w|i
Je voudrais déjà être roi|Le Roi lion|3117859|800bb546d0f86e60bccdb093b8664f6c|e56931|ba1228|1994|f|ac
The Fate of Ophelia|Taylor Swift|3579685431|d0bed55a0efb3c5c3ddb3dacda67d9b3|978a49|56a788|2025|w|
Pass the Dutchie|Musical Youth|2234298|586d7267038476352b759c0a36415d67|2d2e2d|445a91|1982|w|y
No One|Alicia Keys|2466262|b9f3ff7c0514902ec94751360154f25b|af4a52|bdc2c0|2007|w|s
Kingston Town|UB40|3167612|a7700a7cc51ad1fd8bbd6464b183f469|f6f5f3|726c6f|1989|w|y
Animals|Martin Garrix|2102633427|97c1918368d8ed3b0bea34d0785d4db0|939594|292b2a|2013|w|e
DKR|Booba|133165774|d3126db67a135412c4a3a4f1350a8f86|354d6f|77848d|2016|f|r
American Idiot|Green Day|773367|9e17c202b5ab081171f31c81eb32dc5d|be3033|56161b|2004|w|kn
Twist and Shout|The Beatles|116348340|03a4debd84fd2769cf1beb7c2e7c40a4|f1f5f7|6b574a|1963|w|k
Scream & Shout|will.i.am et Britney Spears|72787794|c3582800100d5f00cbc8b3f0c3eabcf4|e85c37|8a4e33|2013|w|ep
Irreplaceable|Beyoncé|13131048|a3afedf4800754b8c87eda2bf5cbd06b|add2d6|6e9271|2006|w|s
Hé oh|Gambi|727056322|f0e2f8a28e5a35365c5483dbe3f9a303|80b1d6|7d5037|2020|f|r
Immigrant Song|Led Zeppelin|78652582|37788af586af4ab83c7cfdc6fe4ad3bc|08070c|4d4c52|1970|w|mk
Firework|Katy Perry|17135111|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e|2011|w|p
For me formidable|Charles Aznavour|89572149|37720c5a1898ebb6da1423f6a2fb056e|edeae5|503126|1964|f|vj
Dreams|Fleetwood Mac|63480987|9732751ce91d786dcf30069853697078|f9f3c7|24262a|1977|w|k
Iron Man|Black Sabbath|3788156072|bb3b4d0378c91d2fca5204bac48f5e71|0a0405|ef7271|1970|w|m
El perdón|Nicky Jam et Enrique Iglesias|140421809|68b6ebdd0514f16c57a87552a33d26d3|dfe1e0|202221|2015|w|l
Buttons|The Pussycat Dolls|1161009|b8d29ee7cf1683a32358f9bab783df15|0a0908|50352b|2006|w|B
Une autre histoire|Gérard Blanc|1009243502|167824f92728a3625f5d988eec87a658|d9e1e8|1f2f14|1987|f|
Bons baisers de Fort-de-France|La Compagnie Créole|13025824|077f74dfe366c98b402a09a3a414203f|f8f6f7|302d2d|1984|f|zp
Où est la vraie vie ?|Raiponce|595453762|1a2c9c25e5a8e8a236b1735d13c8a130|aa835c|66452c|2010|f|ac
Gigi l’amoroso|Dalida|1149282|4cfc8bcd5bc2582ab7d993f4f393e53e|f1f4f2|a9b1b6|1974|f|p
Espresso|Sabrina Carpenter|2743578151|e3221287a77eb262944e6528766eeba4|adc7d5|e4a87c|2024|w|pt
Butter|BTS|1576169062|77d3f033b5b032233eff774c9f29c4c8|fcda04|ab920d|2021|w|Bxt
7 Rings|Ariana Grande|629899842|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26|2019|w|
Color Gitano|Kendji Girac|98356862|2d12f5b9d7d01aa4e96046e3b2317450|b8c5bb|f9f9f8|2014|f|t
Otherside|Red Hot Chili Peppers|725261|5e61e8290a4d1d64ca58920656c9602d|1593d0|c83f22|1999|w|ki
Kiss from a Rose|Seal|730428|42dba4c83a7432571d932f3cbf2e69f5|8a7551|332c2a|1995|w|cbs
Someone You Loved|Lewis Capaldi|582143242|9a49265adb09ef5c1ae4920f8420e5ae|16162c|b7c4c3|2019|w|b
Summer of ’69|Bryan Adams|88902741|f5c062034dbbf74f9c158c51ba783871|080b0a|50514c|1985|w|k
Rude|Magic!|79845486|a393ea2d5dafca17cb80c3258a47a9ee|ede445|757226|2014|w|ty
En chantant|Michel Sardou|908789|958ffeca4c15633a7cb800ca70d20d16|182d2a|ce936f|1978|f|p
Louxor j’adore|Philippe Katerine|2459887|b7ad58cdd7964b5ab0311adf43954b3b|879bba|d8b6f8|2005|f|p
I Shot the Sheriff|Bob Marley|530300701|c43e3b1d83e0107dfff7e4238096fe5b|2b2b2b|cf8e54|1973|w|y
Wild Thoughts|DJ Khaled et Rihanna|375660341|7889d07266f873721f613b847323c326|639ca4|b37c61|2017|w|s
Sign of the Times|Harry Styles|360301951|a41167cfcc7e840821fad5f5f5f91da2|d3af88|78442d|2017|w|
Don’t Worry, Be Happy|Bobby McFerrin|3127387|121ed33882c127248831b9aacfe5220b|f4f4ef|292628|1988|w|jt
Caravane|Raphaël|3129431|368626f3f178b6925c036f0c76dc7335|202123|595d5e|2005|f|g
Yesterday|The Beatles|116348612|c65b3bd84e81056e060be144381c06c8|e31b13|fdda05|1965|w|kb
You’re My Heart, You’re My Soul|Modern Talking|548507|f5ab7814eda8bdbab33e9bb6941655f3|b19468|162c2c|1985|w|
Can’t Take My Eyes Off You|Boys Town Gang|3894199721|27d36f05628cc04edbbf429062d0d5f0|5cb4f5|2e342c|1982|w|dp
La ballade des gens heureux|Gérard Lenorman|513829202|c078cf7c85e630b539d4a35b23860044|30a2d4|e59336|1975|f|
Head & Heart|Joel Corry et MNEK|1006845912|6c30daf87841ac1c27a67b7ab4ba255d|0cfdfc|fd05a7|2020|w|e
Locked Out of Heaven|Bruno Mars|62724015|2ae8e9f1714cc6cc9393f7873008f45c|dad0bd|403326|2012|w|
Black and Yellow|Wiz Khalifa|11272651|9cdc2fb0118ecd5b02e8cef180ad2c50|020f07|526a32|2011|w|u
Basique|Orelsan|414838122|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a|2017|f|r
I’m Coming Out|Diana Ross|4677575|b7694952d41739a995da2e56eec6ee46|929292|ededea|1980|w|ds
Night Fever|Bee Gees|139138751|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3|1978|w|cdp
Thong Song|Sisqó|2548870|83d86caacbc5a95f1638048252c01b85|f1f8f8|920a13|2000|w|s
Sexy pour moi|Tragédie|797462522|19e5938182550b6c814f8c896dcbb7a8|aa8260|4d5865|2004|f|s
La clé|Tiakola|1759430937|e760d4c6154c45759ebd2b8c0091c61d|2c2c2d|adb2b1|2022|f|r
Sing Hallelujah!|Dr. Alban|3801341602|332e1a5c1b0c81b38032fd50e355e00f|8b4a3a|ab8b79|1993|w|th
Bad Boys|Inner Circle|2557399732|be2f17b7e41a148c0bd161491d6f2279|eeaf12|0a0707|1993|w|y
L’air du vent|Pocahontas|714372202|087a7368f6a6c8877ed58ce3c2b6da04|09525b|18adba|1995|f|ac
Please Please Please|Sabrina Carpenter|2831602002|0fd6e3b346b959a8781ccfa89b63607a|2b5097|351508|2024|w|p
Les rois du monde|Roméo et Juliette|5104476|23dc1d9b1186c1c3fb9e3745dac7fc76|c9182f|610e1a|2000|f|pC
You’re Still the One|Shania Twain|731732292|f8d3b60f0f8bd40daa41935b21896d96|2a1a12|7b8496|1998|w|wb
Like a Virgin|Madonna|678336|3836708e2d450cdaa61341112b972228|decfbb|7e6c5d|1985|w|
Flamme|Slaï|604505|f17ffb9424c70143a737f94ba8158b00|f1f5f8|8c522f|2002|f|zb
Hot n Cold|Katy Perry|3160142|3f11940dbfa3d4c9a93f12e6e2171422|e9baa8|ac3731|2008|w|
Je marche seul|Jean-Jacques Goldman|730166832|498b95a47915689feda513c76839a86e|2d2e2a|f4f3e5|1985|f|p
Creepin’|Metro Boomin|2047662477|862ab860ff69c30deeb5979db6e46b62|e3e1de|e7c376|2023|w|u
One|Metallica|575867572|ce293de53f905a3ce444062ec5242d53|d5d4cc|919490|1989|w|m
Poupée de cire, poupée de son|France Gall|639971642|3708157a81e9e8190ed550523d6b4567|e8cc19|703312|1965|f|E
Bécane|Yamê|2289446395|31d3c37b5f8aba1ef04261c1572cd384|74260b|f4f3f2|2023|f|r
Et si tu n’existais pas|Joe Dassin|561686|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1975|f|b
Master of Puppets|Metallica|424562692|291e2af9295ca885b154eee75dfa0432|513326|d1cfcd|1986|w|m
Une belle histoire|Michel Fugain|3786034662|a73eb3fa9e4b8b55b064fc76970ee7a3|782d33|d16e62|1972|f|
Quand on n’a que l’amour|Jacques Brel|931797|f7a8da7c41704ed8fc8e251593438e44|193627|567468|1957|f|vb
C’est trop|Singuila|905240492|9ef0c0df925c5d62426a0d9782c4e0ae|ee5657|862926|2003|f|s
Turn Down for What|DJ Snake et Lil Jon|73707710|82c139e154a40073542914dfed468474|4d70a5|d12c34|2013|w|psu
Love Will Tear Us Apart|Joy Division|797434|0a27f24db62a35ed17ffac3e65c4dd10|fcfcf8|91928c|1980|w|ik
Thunderstruck|AC/DC|92720102|e715766b21a8db6076f6a9a89e25cf82|d13036|9ba9c3|1990|w|km
Fear of the Dark|Iron Maiden|585608872|f0a2bbd32cdc42b5bf13f3344797bf94|070607|0b90ce|1992|w|m
Pas de boogie woogie|Eddy Mitchell|2269602|b2e2e60af19d1074f4daa8f92d9f7c59|4f98ea|2250b3|1976|f|g
Mala vida|Mano Negra|370304431|e37fbc7fad8352359d367a0f34a8ed5c|4f2d13|af702e|1988|f|g
La foule|Édith Piaf|3129949|87afc8224345f31fd3d367d77fb4d8b4|870d0e|c5762d|1957|f|v
Baby, I Love Your Way|Big Mountain|846215|bd1a6798645fb5cc63fd866668e8faa1|f7edb6|2a752a|1994|w|y
Rencontre|Disiz et Damso|4305092072|8a282bc611251a5955ce043b748dc4d0|df7d16|dae1e7|2022|f|r
Love Story|Taylor Swift|2917264|c3924fb721c024dfebc8e4b137440fde|13110e|4b504b|2008|w|w
L’homme pressé|Noir Désir|85986323|feb2b367b05b4701600c50e707b90b0b|0e668d|5591b2|1997|f|g
Lollipop|Lil Wayne|884266|6f1644ea3f18ee2ff5673bcd03a5cca0|080c0b|4c4f4e|2008|w|u
It’s Raining Men|Geri Halliwell|3472539|bce39735e49fc51c31627537284ca2e1|be8a65|294250|2001|w|p
Ça fait rire les oiseaux|La Compagnie Créole|13025820|077f74dfe366c98b402a09a3a414203f|f8f6f7|302d2d|1986|f|zp
Treat You Better|Shawn Mendes|351594981|13257668a9231947a74dcbd41c6e3933|789f84|4e4d3e|2016|w|
Afro Trap, Pt. 7 (La puissance)|MHD|138791745|8146ee6deaf8ddfca13daa284cf276dc|2e2e2e|8e8f8e|2016|f|or
Mon papa à moi est un gangster|Stomy Bugsy|1041554|4750c4101076cede1da2e3d375b43005|0d1b35|686d55|1996|f|r
Little Talks|Of Monsters and Men|17615568|fd269461cb1125e4d74abfc21ba39e6e|6b7058|cdcece|2012|w|i
Wish You Were Here|Pink Floyd|116914042|cb029c785b8d0cd624ddee9d4127ceff|a6bbda|576661|1975|w|k
I Heard It Through the Grapevine|Marvin Gaye|1101731|e39846da054aa03832a68641edddc7af|2e3539|d88c8d|1968|w|s
Down Under|Men At Work|1030221|968a09e7739dfeee3448a1a79555504a|163d48|a5c5d6|1983|w|k
Welcome to the Black Parade|My Chemical Romance|676573|0f23ab7de2b53c5298044ef1de148c50|d4d3d3|515050|2006|w|n
Inspecteur Gadget|Jacques Cardona|81670580|b37028c7c7e259dd69b3b46f05a29eb6|c9763c|40a1ad|1983|f|aS
Les yeux de la mama|Kendji Girac|136806228|4d689fdac3e73963f88452463f3b5211|8c6e4d|4c372a|2015|f|t
Instant Crush|Daft Punk et Julian Casablancas|67238732|311bba0fc112d15f72c8b5a65f0456c1|edd67b|192629|2013|w|e
What’s Love Got to Do with It|Tina Turner|3120266|7b5022390f35e035d14edd5e0d6cfb92|b7a892|786753|1984|w|s
Être une femme|Michel Sardou|882931|e53e5f3d98300714b72dbe6903292035|d78f5c|30423a|1981|f|
Strangers|Kenya Grace|2427437035|6e3e7d38cb73367bce8531754ded643d|050912|70504f|2023|w|e
All Star|Smash Mouth|917717|34a4542cb4e8a54639674ed6aab1bd65|5893ee|e8a780|1999|w|kca
Like a Rolling Stone|Bob Dylan|14477354|96193f14db0501c035bd43ab93960317|fdfdfc|322a2d|1965|w|wk
Feels|Calvin Harris|374051471|fd3f599db05db84cf1392021daaf3a61|9b3c35|3e432d|2017|w|e
Limbo|Daddy Yankee|58786641|04a95dd06db9a2941a47b3c730b34a7d|e990ee|cf33f4|2013|w|l
Hallelujah|Jeff Buckley|108733464|57dd4754a69acaaf3a8a82f7fd1b8ad3|8e5252|cf9d9c|1994|w|bck
Syé bwa|Kassav’|141665481|f4c6219675ffa31678749cf94e56955e|cecfcf|909090|1987|f|z
Si No Estás|Iñigo Quintero|2201123807|0b410d9b64e2e55a2f24fe3364cb5e01|0b0b72|e0e0e0|2023|w|l
Au summum|113|2166598|c038ded04297c6a8a3305a72a4512fce|9e8666|dbd628|2003|f|r
Every You Every Me|Placebo|1895560297|704fc1d3226cbe373dfd6c00345f16f9|fcd00a|af752f|1998|w|i
Stand by Me|Ben E. King|136710424|efe117f19e86acfddfb8d047f2d1ab06|dbcf20|9d8d77|1961|w|bcs
Crazy|Aerosmith|1761381467|3d85340a9bc5ee58b530220222a27c37|c6c7c8|0e1311|1994|w|mkb
Lovely Day|Bill Withers|70016835|a21685522410a1b07d544a79ca4e4b7a|302b2a|8b5b35|1978|w|s
Youngblood|5 Seconds of Summer|483399272|3bbfddbac4bcfc7e2b19fb86619d7ee5|060507|ad77af|2018|w|B
No Diggity|Blackstreet et Dr. Dre|916496|dae7a265b79fb71278cde2504849d6f7|a55948|f9f9c7|1996|w|s
I Bet You Look Good on the Dancefloor|Arctic Monkeys|4315310|f7a0a1ca91431861989efe5a22aad557|172a2a|cad7d8|2005|w|i
House of the Rising Sun|The Animals|93103494|bce7feb2d6316d3ad14fe67e97b4ee64|cbecf6|2f7592|1964|w|k
Milkshake|Kelis|2279314797|67a5745ba45c22ac7c8063108b55e33c|ae6836|502a11|2004|w|s
What’s Up?|4 Non Blondes|2184743|22ab04ebf46e75a8c2c83a774c8831a8|90532f|f1eed0|1993|w|i
Good Riddance (Time of Your Life)|Green Day|778429|8cd4171fbf80c3b8df26b0690b11eb86|0b0b08|d5d00d|1997|w|n
Let’s Dance|David Bowie|565656032|52b8eed0b5526f871c384b6ff591813a|1d2325|575f5f|1983|w|kp
ABC|The Jackson 5|920082|441713fba5bca16b3731767218c27234|fcfd59|fb58fa|1970|w|Bs
Summer Nights|John Travolta et Olivia Newton-John|781563042|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|ct
We Belong Together|Mariah Carey|2511970|dbd77fe2d938b191c990db84008edbff|050507|6c4e31|2005|w|sb
Smalltown Boy|Bronski Beat|428735732|5656707f92ecf4d061614498b9d926e8|af1126|cf1439|1984|w|
Tennessee Whiskey|Chris Stapleton|98975170|1dd028fd513eefb5993cf8fb5c46d576|b1b1b1|707070|2015|w|w
Mrs. Robinson|Simon and Garfunkel|624783|4b502a02be1695a9fd3bfcd1e0509412|5294a8|212121|1968|w|cw
Rock You Like a Hurricane|Scorpions|14299460|948018bb2183e9b6b26cbf7e6a3d3c9a|090a0a|4e5050|1984|w|mk
Fous ta cagoule|Fatal Bazooka|3498720101|8c2375438b4ffb6567afbfdc2c895d9e|eccd40|7e6c37|2006|f|
Still Waiting|Sum 41|1104656|45871031fababe9d8554f6926a16a920|08090a|89c64a|2002|w|n
Dákiti|Bad Bunny|1122450992|aa6aa7ac356ad9d6c578cccd1a62c394|ef8461|5c4236|2021|w|l
People|Libianca|2056963067|0dda3f7dc6c530814d51c9cb6eca57be|0f0e0c|4f4f4a|2023|w|o
Love Don’t Let Me Go|David Guetta|3544008|38b341f53dde2a6d9f96b1994df9e295|78615c|362d2b|2002|f|eh
Can You Feel the Love Tonight|Elton John|3117869|800bb546d0f86e60bccdb093b8664f6c|e96d31|4a0419|1994|w|acb
Paint It Black|The Rolling Stones|7818900|3aed94e2a791cd0f1a3ec5c306f65e9e|63c898|efe4a9|1966|w|k
BOOMBAYAH|BLACKPINK|2516649591|5ee196ca055678707b6ed90475c2162a|f6c2cf|b68c96|2016|w|x
Le temps de l’amour|Françoise Hardy|540006|33648513083cd54fb3813f5b0a818722|7d5837|d7a059|1962|f|
Boulbi|Booba|369711451|7fa62027aafd910591ac2ab292fbfbf3|06090a|4b5654|2006|f|r
Morgane de toi|Renaud|2518039|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1983|f|v
Try Again|Aaliyah|3380594501|f707e996384b62fd3f8f2318ca972375|c5302a|300c07|2000|w|s
Africa|Rose Laurens|99056370|926fa9004bb38496d6a3322f3cb1b4be|ee6c58|914430|1983|f|
Message personnel|Françoise Hardy|2534981481|fff0eaa3dfafa1dd5406d6c09953aec5|e7b36a|120902|1973|f|b
Ne me quitte pas|Jacques Brel|2296855|d415b2d0462a550ef192995fc124e9d6|149fc6|ea644c|1959|f|bv
3 nuits par semaine|Indochine|1048898|2e93649109f0e03efa75c91b995114b7|9ea3a6|221f24|1985|f|g
Stach Stach|Bratisla Boys|1783688757|1a2c2ff244e4f58b19bab9d164c38dc4|faf8f7|928d2e|2002|f|rp
Walk on the Wild Side|Lou Reed|97081744|4abefbc7702fcdd12d5312961c0df70b|d4b55e|eae5d7|1972|w|k
Last Last|Burna Boy|1748190317|7e70d7e82d5d1fd0e219d65eb1bc6025|f0efed|b0b1af|2022|w|o
Évidemment|Orelsan|1969452677|b4778d5331ca7153fd911766d4fa0912|c6c6c6|515150|2022|f|r
Vois sur ton chemin|Les Choristes|2170355777|1d6470292e2a644794b4655fecb432a2|2b2b2e|8e5534|2004|f|c
Si, maman si|France Gall|61424388|a8b0189e325557ed0d648b0f1368dcca|b68764|dadad2|1977|f|
My Life Is Going On|Cecilia Krull|3260668671|f03cd332dded0a2cdcaf68663bc7549b|070302|b0534f|2018|w|S
Je suis un homme|Zazie|1820870177|196c1b1192fedfe4513f4af2349c305a|78c5eb|164554|2007|f|
Zina|Babylone|428765222|0a6f0c9f457fcfea740368ac83692db5|eed9a9|ec8f6f|2013|w|q
Survivor|Destiny’s Child|5817089|6569bbc2ccd786c051555084ebc9b355|a15a47|441c1b|2001|w|Bs
X Gon’ Give It to Ya|DMX|1142460|2738ddc7f2fa7d869438caf6a3d25a7b|b1916c|4f362d|2003|w|u
Le lundi au soleil|Claude François|535660|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3|1973|f|
White Christmas|Bing Crosby|788295|a2e07ccc38df189b4d90857dcdb2f419|6f0b18|2f3353|1942|w|Nj
Fruit de la passion|Francky Vincent|915362462|179cc64a2374468a844fe99da4668238|1650ae|906247|1995|f|z
Rebel Yell|Billy Idol|353398301|eb0d342c982a77d5e1c106112dcd01c1|2b1516|d40619|1984|w|k
Les cactus|Jacques Dutronc|540428|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1966|f|t
Writing’s on the Wall|Sam Smith|107900036|75e56110a5cef30a4518a075d10ad05e|f4f4f4|0e0e0e|2015|w|cb
Children|Robert Miles|13190016|cd3eb7eb28a5750faf5f32ffa5888d04|2f2a53|6a6583|1996|w|eph
Misery Business|Paramore|3829140|1a48b36fe9dd29b2bef2f5058cbe0c25|f7f6f6|b1b0af|2007|w|n
Nothing Else Matters|Metallica|136408148|c67cda92f863a089d7dfeedf48be191e|212121|063c3c|1991|w|bkm
Give It Away|Red Hot Chili Peppers|725837|5d7af03204d679ef877b9033d279d8bd|f4f4f5|303031|1991|w|ik
Wrecking Ball|Miley Cyrus|71137166|0e43d6341c659c4cd71e676fb13282e6|e7baa9|6a6195|2013|w|
Bad Moon Rising|Creedence Clearwater Revival|883640|236aacbb246ef0f6ff6a9e494a7fe9ac|2e1210|c85832|1969|w|k
Je ne suis pas un héros|Daniel Balavoine|886322|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1980|f|
Hexagone|Renaud|128093263|03f5e9b65faa1af03c1056af4b91a7e1|a8cad6|090f0e|1975|f|v
La Grange|ZZ Top|694980152|dc1bbf42966fcc6dcc1b019572f42458|e9c626|6b5b11|1973|w|km
Super Freak|Rick James|543150512|04ed0232c2d1fce855b28fe75ba9b306|0f120f|6c5330|1981|w|d
Wavin’ Flag|K’naan|6717372|c979b9ab1217672ac8603320a9f48095|c77740|1d7794|2010|w|t
Happy Together|The Turtles|2043943|f4c9d49cd251dd538e9f38ff83e3f46c|060504|704d33|1967|w|k
J’ai dix ans|Alain Souchon|2242551|483eebccb9fe4eaa4a4c7261e6a959f2|dd682e|f3edce|1974|f|v
Welcome to My Life|Simple Plan|3658126|2cbb404447884a04d378046ebb8c90cc|1a2a31|f4f7f8|2004|w|n
Walk Like an Egyptian|The Bangles|610231|938d17e5a07d6178bcabbe2349a79ba0|9d9d9d|686969|1987|w|p
What’s My Age Again?|Blink-182|552496552|c25db71db5267c6919391c5f6d8b0d37|14292f|eff7fa|1999|w|n
Le bal masqué|La Compagnie Créole|13025821|077f74dfe366c98b402a09a3a414203f|bc7e66|2f2c2c|1984|f|pz
Girl on Fire|Alicia Keys|61542462|36c185941d3fd043ff9861d89040ba46|c27867|f4eccd|2012|w|s
C’est la vie|Khaled|54790571|98cbfc20b96d9376de1d8af10d2bfb8a|076992|e7994d|2012|f|qp
Song 2|Blur|3102130|1e6f6130ca0ccbdd0cde4dc2b05e6df9|e9ba1e|1173ad|1997|w|kpi
Kids in America|Kim Wilde|2891799832|757e61221dd279212b585eb0745453cb|040304|f4f5f3|1981|w|k
I Know You Want Me (Calle Ocho)|Pitbull|4216277|396c6fa64e1da93881b2b5f65c2e0afc|25392a|e0e0e0|2009|w|u
Unchained Melody|The Righteous Brothers|885544|341d2ff6e18789314303cb2073b8f9fb|fdfdfd|070707|1990|w|cb
Purple Rain|Prince|2806039702|526d2d27a16da94b6f46fa4e786a34c9|e7af60|723f2d|1985|w|bc
Closer|Ne-Yo|914493|8269710a3cb181a3dc6e280927d47403|07080a|909090|2008|w|sp
Just the Way You Are|Bruno Mars|7216935|5b59dc18e109515420f8237719bd2186|eab72f|f9f1c3|2010|w|b
Your Idol|Saja Boys|3412534611|e54bda0628749119f7a9a05b71b40283|cecdf4|9195cd|2025|w|xc
Rockstar|Post Malone et 21 Savage|491446942|c000a4d39f31f3716bf3f11aa5fab080|c4bb13|4e4c30|2017|w|u
Valerie|Mark Ronson et Amy Winehouse|7923756|aa17bc2f15022dd727fd21922e90c9c9|302b2b|913335|2007|w|s
Écris l’histoire|Grégory Lemarchal|598449072|740c4d8c36bf7a7de9b5fc050d548586|a18661|cde0f4|2005|f|
L’oiseau et l’enfant|Marie Myriam|346035241|d312243fe5aad4739bfd8e373e25a9e2|b06b3a|ddca64|1977|f|E
Je m’en vais|Vianney|612486382|e70f67ffa70d9def0e65a3af4903b32d|e1d0c3|2b302e|2017|f|
Father and Son|Cat Stevens|1157032882|b37ec10aa9e5d77eaf64613cbdf8e707|fceaca|0366ae|1970|w|w
Imagine|John Lennon|7193834|2675a9277dfabb74c32b7a3b2c9b0170|56736b|a4baaf|1979|w|bk
The Trooper|Iron Maiden|3155089|f4df1d0cc2d586cefd98dde8da717acd|080706|d02d2e|1983|w|m
Let Me Love You|Mario|597166|4b0c634703838fa3e7caac51fcf1940d|c9c3bc|6b5043|2005|w|s
9 to 5|Dolly Parton|992937|62438de920e4943c653d545999cd120e|fdfcfc|300d0d|1980|w|w
Pour le plaisir|Herbert Leonard|142785622|32efe7039ad95404780744d31b86f157|b9a28c|33356f|1981|f|b
Jump Around|House of Pain|1584589772|1ce36b34e34715e1b513f89651b868a5|33a738|b8b3a7|1992|w|up
In the End|Linkin Park|5896849|033a271b5ec10842c287827c39244fb5|a09b94|541818|2002|w|km
Welcome to Jamrock|Damian Marley|1575375|cad9b6f6bd1fe7b7d82d87f117d7db56|2e3031|6c706f|2005|w|y
Demain, c’est loin|IAM|73956365|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Nothin’ on You|B.o.B et Bruno Mars|72933079|1ce8db422fa047cc47340f576d1bdbde|b2afac|f4f3ee|2010|w|u
La montagne|Jean Ferrat|1820871617|876899b899f8e7f1c62621622f4d7cd1|a88352|f2cc9d|1964|f|v
A Whiter Shade of Pale|Procol Harum|109300764|4a8707ca6dc83a19abe3e7a4a622ec5f|835948|08090a|1967|w|bk
NUEVAYoL|Bad Bunny|3171002981|d98eaccfbb945bdf68241d6de7fe6a49|73704b|172c1d|2025|w|l
Piece of Your Heart|Meduza|623723282|2aa3a5de3aef945681ee002d3dbde756|060506|6c6f72|2019|w|e
Où sont les femmes ?|Patrick Juvet|2554648|8bf493d0d12c75f8c40b64d43e383129|d7a61d|d22816|1977|f|dp
Zitti e buoni|Måneskin|1262536082|73ccbda9c7cf13e45cec4e8bf6cecd4f|2d2628|8f2e36|2021|w|Ek
Baianá|Bakermat|810130612|66573fa7d2623f99d0cda22313ca1009|7fc9be|f2ce9f|2020|w|e
Kill This Love|BLACKPINK|657797522|46c199d0998f340c38c31f40e11478df|d8a7b1|946b73|2019|w|Bx
X|Nicky Jam|517799952|9a3364528159f8377d3b1b5310f40dae|1a2528|187b50|2018|w|el
Bleeding Love|Leona Lewis|365067|884deb9902213e00195d3d696965b080|825c43|382822|2007|w|
Un été français|Indochine|402757482|d03ca91189bf1a61c19cb01a084249f4|776e6c|4e3432|2017|f|g
Mourir sur scène|Dalida|1165849|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328|1983|f|
La dame de Haute-Savoie|Francis Cabrel|433389392|08156278c43e52f0dae8899be2079abe|04080a|314a56|1980|f|b
Money|Pink Floyd|116914026|e635a8510c1a74bc089b3566ebbb9cb8|ec5a3e|d9c616|1973|w|k
Je m’voyais déjà|Charles Aznavour|89559581|004e64c1ea13cf95ed5327f72618a00d|2d2926|f19008|1961|f|v
Histoire éternelle|La Belle et la Bête|84363781|bf7e7da153ff2df26072eb9aed761efc|e8b138|102a4e|1991|f|ac
La gozadera|Gente de Zona et Marc Anthony|123345682|b9f1bde0a2dcd416294ddc3736279739|191c1c|f3f7f4|2015|w|lt
Mr. Blue Sky|Electric Light Orchestra|112662184|d15748b1fc7a32baae595e4c9748a393|eab92d|c31a2e|1978|w|k
1901|Phoenix|3026048721|c3bb90a6b2f333c1510a876236bacf0c|fcb9cd|ee0c31|2009|w|i
Shut Up and Let Me Go|The Ting Tings|901074|70d0964416469ddfd58d7092168d5198|cd172d|2073a9|2008|w|ki
Girlfriend|Avril Lavigne|5495885|00a46b9642435935f18df29c937eb0e2|f7f5f4|b3afac|2007|w|n
Respect|Aretha Franklin|904732|9e9ba9115d0fb62879d1bb672ee67c07|c1b4c3|5b372b|1967|w|p
Mon beau sapin|Tino Rossi|553016112|29a06671c35a9407da568667c33f5bf8|917d53|adcdcc|1960|f|N
Melrose Place|KeBlack et Guy2Bezbar|3301821051|5911b693cfb4adda3e3944b9f7bddd3b|241e20|715046|2024|f|
Scared to Be Lonely|Martin Garrix et Dua Lipa|140856305|8e6e0c8973442986572a2e8a5492fdd9|e4d5ce|4e504f|2017|w|e
Rehab|Amy Winehouse|2176852|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d|2007|w|s
My Name Is|Eminem|1109729|e2b36a9fda865cb2e9ed1476b6291a7d|08172b|52534c|1999|w|u
Let Her Go|Passenger|1744567567|7c7736144d7e741d16c9a7f21c285cc6|d8bd15|121ab7|2013|w|bw
Poison|Alice Cooper|1015071|566585bce714c1c1bc5bb91d68476d36|483238|d1b092|1989|w|mk
Promiscuous|Nelly Furtado|2430338|55a124e01e46d0aa494fc59afe53c639|c61424|d4954b|2006|w|
Let’s All Chant|Michael Zager Band|129771348|776fef612ca3694d6d72db08229733e3|e77104|0b0a08|1978|w|d
Goosebumps|Travis Scott|132201196|a2f66f08468fb9897019e82ffb7a5fcb|b67d74|713d36|2016|w|u
City of Stars|Ryan Gosling et Emma Stone|137727927|6693e6ad39c44db8a408375aded07d5d|090c4c|4a2ab0|2017|w|cj
Love Nwantiti|CKay|752155092|ed3944c139089af1359c26d78843d435|5a58ee|27b683|2019|w|o
Crazy Train|Ozzy Osbourne|83919189|556c8cec95f9b26ba9e90b13a2956144|2e2619|8d7132|1980|w|m
On écrit sur les murs|Kids United|1114732052|b0e64c9accdd6fb9609309ae0a5507b8|1d9dc4|ddb41c|2016|f|
Fever|Peggy Lee|3124340|0ce6e5bf897b634444c40ebba9e98c59|f24f4a|eab270|1958|w|j
Numb|Linkin Park|14629005|882448ab63952aa16e502c82db2df160|a59374|5a5342|2004|w|km
Sofia|Álvaro Soler|1096588622|d0702155624c6f35c749889fec298eac|ecf2fa|ad9988|2016|w|lt
Dream On|Aerosmith|2431707315|394ba7ecd87e1fc148ceba031a806e8f|cf3024|732b24|1976|w|km
Comment te dire adieu|Françoise Hardy|4328867092|132a4816d59553689a1d50d72c5ae3d1|b7a797|797066|1968|f|b
Black or White|Michael Jackson|15593566|d61de6d2173124f6cc53328a4668a3de|936243|3c312c|1991|w|
Jerusalem|Alpha Blondy|2432265755|d1bc6677b54e47a1f6d1940a63c6bdcc|ebc729|cd4f2e|1986|f|y
Enola Gay|Orchestral Manoeuvres in the Dark|3153778|b988b4b7013f5131f45445d34ca09f37|212121|c3cbc9|1980|w|k
No Limit|2 Unlimited|134706074|37e6834a65f160a58c3b58dc8a76d240|dc6816|8d3c1f|1993|w|ph
Strangers in the Night|Frank Sinatra|71483069|621c706e3416c6c52671ab7fe11878f6|1983c3|13292e|1966|w|jb
California Dreamin’|The Mamas & the Papas|2321278|dfa9363d1ff6372e0e321dbc9da46ec9|e2a559|b0533e|1965|w|
J’ai vu|Niagara|2270687|9f1e85e47ec16bcd7c616fea77ee1c43|f9ed70|13aed0|1990|f|g
Kiss|Prince|664178|6488e3e2ba3121f6e5c0b06a82c4effe|2b2c26|f1f9c7|1986|w|cdps
Clarity|Zedd|60904700|6b8a51cd4d5e2a277c8a1c4f88d59489|50ad6f|cdd1ce|2013|w|e
Le dîner|Bénabar|583033|19bb9a2e32f6145ec193026d4967365a|8d8a6c|3a4135|2005|f|
It’s My Life|Dr. Alban|3801448032|fb14c5fc2f70dd658f5035aeaaa6f39a|112b4b|c9d0d3|1992|w|eh
All the Things She Said|t.A.T.u.|884756|8841b5913fc52e3868f0ca4a7cb4342b|bf8559|e0c4ae|2002|w|
Proud Mary|Creedence Clearwater Revival|883642|236aacbb246ef0f6ff6a9e494a7fe9ac|2e1210|c85832|1969|w|k
Don’t Go Breaking My Heart|Elton John|1162676|5d26879f1c0ceb4fe8f7a6ae44e6af75|c1ae5e|397c4e|1976|w|
Seven|Jung Kook|2364618815|d1ddbc901bf7d7b43187fac1b1e6714e|fefefe|303030|2023|w|x
Amsterdam|Jacques Brel|121672886|d61b65b271612da7fd80712411eba49a|784c35|bd8c54|1964|f|v
Je vole|Louane|3260573441|990bf2180240180a175ef5a316857aaa|fbfafb|2c3035|2014|f|cb
MAMI WATA|Gazo|2561982012|30cdf18c4b9f0f76094dc4bbe8d2e45c|0f2697|2465e9|2024|f|r
Aimer|Roméo et Juliette|5104489|23dc1d9b1186c1c3fb9e3745dac7fc76|6e0a1a|cb1731|2000|f|Cb
New Rules|Dua Lipa|366297921|0ce25be244d0f09009da83b66b080bc4|a98d9d|f7d0ca|2017|w|
Smooth|Santana et Rob Thomas|82241402|929132f50492c7acfab23b32722f4537|e8d7d4|4f3670|1999|w|lk
Talk Dirty|Jason Derulo|129314012|87c2e1a5f1a3c2d1a35c26b3a1581ced|212121|6e6e6e|2013|w|p
Il suffira d’un signe|Jean-Jacques Goldman|596760|606e7f5cd355c70bc5d5ae1d24e8d437|fada0b|f5cc72|1981|f|p
Work from Home|Fifth Harmony|125513414|4529a3c8ec16c3e21de17a6294a6b3e1|1073a6|c03442|2016|w|B
Tragedy|Bee Gees|350027801|ff58c365559fb6061db49dbdcfdf2287|f7f7f8|2d3670|1979|w|d
Unstoppable|Sia|117708444|5a86a131864e4bfdda6c45c31fdbee3d|dfcec2|a18b7e|2016|w|
Electric Feel|MGMT|536484|751372bcbd63a38e6ec6ef8bd448d687|978daf|0b0607|2008|w|i
Lonely|Akon|78869181|edcd5cfc4d0f6da3e7389e3507780348|710b0b|be7860|2005|w|s
Lo que pasó, pasó|Daddy Yankee|3165861471|d386e42d5c4dfb603e958371b79869f5|0a0a0a|505050|2005|w|l
Capitaine abandonné|Gold|3785977732|d01567373bf8d7bae9c29237744ea033|eac767|aa8847|1986|f|g
Spacer|Sheila and B. Devotion|740773|1d03314a211cfe672ce5b887226d23f3|b06e4c|2f352c|1979|f|d
Le paradis blanc|Michel Berger|46307091|33035f226d5a01b14d6d1de3a8d1f7d3|1176a7|09365a|1990|f|
Le blues du businessman|Claude Dubois|789203032|5d55824e52e5173826f7e586e3b585e8|5296c8|b0d2e9|1978|f|C
Je veux|Zaz|17199784|e1b8d63c75b2e36eaa5586ca9b8da1dd|36758b|812b28|2010|f|pj
Ne partez pas sans moi|Céline Dion|2465156|cc47dade90c39ad3439cc20c48062ebe|aeb5ae|6b766c|1988|f|E
Mon vieux|Daniel Guichard|1126298|6acba02e45d57ff9dddab82a85c7736a|0a4550|2da885|1974|f|v
Think|Aretha Franklin|904784|2de9f9db75478828f0baf710c7b2fdf2|b07150|2e2927|1968|w|s
Charger|Triangle des Bermudes|3230517051|ba75497d52afccf0980a94e12783748b|bf1813|510d0c|2025|f|rp
La corrida|Francis Cabrel|72066525|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1|1994|f|v
San Francisco (Be Sure to Wear Flowers in Your Hair)|Scott McKenzie|869731|efe150aa29c8bbd90056be12e004277c|32302e|f8f6f2|1967|w|w
Madness|Muse|60946207|dffef0ec67705fdca2b1dd9f55a5abb3|45508d|8a6748|2012|w|ki
Gaby oh Gaby|Alain Bashung|122894442|7a82aed5c81a2143c1adb4be8c6a8b91|fbfbfa|09090a|1980|f|g
Die with a Smile|Lady Gaga et Bruno Mars|2947516331|4bd5903f4ce8f2601916bfadb44efe8a|1493c6|072f45|2024|w|b
Magnetic|ILLIT|2714845022|0e165cdc21de750706d96b643a452ee6|4b544d|adb4ad|2024|w|x
The Sweet Escape|Gwen Stefani et Akon|7553575|4c017b094ca59f87b0215fdc3dd706b9|bc9b76|3e5765|2007|w|
Sway|Michael Bublé|782937|a5dd92ae1b53ad19f39e3036dd510541|f0f7fc|042b33|2004|w|j
La Bamba|Los Lobos|3819736|875dc42ec4e9fe432cc7b3f4047a43ac|a3553d|1e2225|1987|w|klt
Hasta la vista|MC Solaar|15003617|5f83ebaa565fbdf064debe4dd484fbab|322e28|8e6d56|2001|f|r
Relax|Frankie Goes to Hollywood|479307582|7db8029ac6dc501d020192940bd06832|c5c8d9|888ea1|1984|w|k
Soweto|Victony|3279575181|a21fb655cf3e2fc8b05db68fc6eb34b1|fa8c97|2e1712|2023|w|o
When The Rain Begins To Fall|Jermaine Jackson et Pia Zadora|583502892|63ab44a629b784348de0e6173372204a|e9ec42|e1c8ab|1983|w|
Regulate|Warren G et Nate Dogg|2463406|e21fd3908bf0265eab0a162702483ed2|10352c|e9f8f5|1994|w|u
Zoo|Shakira|3589406821|9f4b5ebb20806c3fbf45bc17a83035f4|86608c|e7d4ec|2025|w|ca
Nougayork|Claude Nougaro|74971698|1c7aa45059f56d7aee85d43a781325be|f4db08|2d2f91|1987|f|v
Whine Up|Kat Deluna|581375|b4ae1cfac4d980d1366e8677eb6a80db|91654a|c99f7c|2007|w|
Love Generation|Bob Sinclar|2635211862|7983c1296ee365cc3012eb69b321ab18|fdfdfc|f1ec73|2005|f|ehpt
Le chemin|Kyo|614689|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2|2002|f|g
Guerilla|Soolking|463794542|fa32dfdfb95afa11f5616d70b0e913a6|110f0b|8e5132|2018|f|qr
The Bitter End|Placebo|1892440847|2eed7f87482c120dafa45ddc78b91a36|6f908f|e3c8ae|2003|w|ki
Rebel Rebel|David Bowie|3155590|141c9639bd95e780ac26e4a0a527e768|0f2c50|0870aa|1974|w|k
Tous les garçons et les filles|Françoise Hardy|540002|33648513083cd54fb3813f5b0a818722|7d5837|d7a059|1962|f|b
I Got You (I Feel Good)|James Brown|598055772|c2973815468d00266af1252d5c137b22|ccd2d0|303534|1965|w|spd
Marie|Johnny Hallyday|7371095|b452acf0c09e317cdefeff45cd1d2e63|ba9d8f|1d3547|2002|f|
Partir là-bas|La Petite Sirène|2287174247|0a74949b5c6ad1a049accdb0fcb717ff|0e1330|4d91cd|1990|f|ac
Ms. Jackson|OutKast|963042|646d6414a24faaccf67c1d7e01f7d095|9a5840|e6dedb|2000|w|u
Somethin’ Stupid|Frank Sinatra et Nancy Sinatra|71483071|621c706e3416c6c52671ab7fe11878f6|1983c3|13292e|1967|w|j
Reality|Richard Sanderson|93114370|31d0d6098c5906ab08f0d6c64c5e4527|d36f50|346399|1980|w|bc
Insomnia|Faithless|7035328|fa2aaac3c9182ce203abc4319107d143|2f316d|f3b431|1996|w|eh
Belinda|Claude François|535666|73ca3dfde145cc850326ef1de8960384|c67464|d3c9c1|1973|f|p
With You|Chris Brown|5430413|9cff41a700b73b0a81a0bb9b871cbf7d|f8f7f9|2c1313|2008|w|sb
I Took a Pill in Ibiza|Mike Posner|124550860|0c33e334175aa036276374ebe76de8f9|e0e0e0|978c78|2016|w|e
In the Army Now|Status Quo|2319606|4bcf01a2b02902800460f6a1d6e9f718|374d96|adb3d4|1986|w|k
Empire State of Mind|Jay-Z et Alicia Keys|90533119|e0edb930ad843bb002c04956a81ce7de|7d1e21|d2d1d5|2009|w|u
Tic, tic, tac|Carrapicho|3030263841|9f595247b592603b9f466172123dfbc0|daac79|527727|1996|w|lt
You Make Me Feel (Mighty Real)|Sylvester|891619|1d3d16d45dd9f8d5af1a56d33f967992|1d1417|edb6b1|1978|w|d
Black Betty|Ram Jam|550518|34049fbca4684b1e3c69cd2190237a42|70533c|291d20|1975|w|m
Angel|Shaggy|2122528|2db7115ada8037b73dfa057f3c045085|adafb6|717987|2001|w|y
24K Magic|Bruno Mars|136336110|012b27906b430a37ec1d8f793d5c4fa6|8e1c1f|b77a65|2016|w|p
Bouger bouger|Magic System|4052840701|c3cf0a7278071e2c6c03eb2128d7b4c4|f19328|f7f7f1|2005|f|opt
Thank You|Dido|962173|3eaae15d23993db3cd9c69ae113c4333|aa2731|181e2a|2001|w|
Mauvaise foi nocturne|Fatal Bazooka|870821262|0d8bd12adcfeeebcb9f04baabeb701a0|6f5131|f9f6ef|2007|f|r
Désolé|Sexion d’Assaut|5639256|00cb64e8f7241cd51899b88a616eecf2|bf464c|938785|2010|f|pr
1, 2 Step|Ciara|569213|6617b0742476083a5d507097b1f15534|8d4e50|2d1514|2005|w|s
See You Again|Wiz Khalifa et Charlie Puth|95813354|9411ab46dfc749311f7bbfd7398b7251|ddded3|272827|2015|w|cu
Push the Feeling On|Nightcrawlers|105353316|48bed431be72f9e0e68830f13051254b|161b35|f8f3f3|1995|w|eh
Just Dance|Lady Gaga|734508732|fad7de079aa103d60ec1e2d1582c2281|30302e|d0d1d0|2008|w|p
Fame|Irene Cara|647797132|b4d8e0d6647791cd8b1b8f80a12749c4|030303|f8172c|1980|w|cd
I’m Good (Blue)|David Guetta et Bebe Rexha|2107937657|912373ffb502e9997ddf3c2e435ac1b2|1271bb|092c5d|2022|w|e
Whiskey in the Jar|Metallica|2114570|d6b738c64650ac1d5b73ca476b9198d3|0c0b0a|b1c5d6|1999|w|m
Là-bas|Jean-Jacques Goldman et Sirima|582157|24a55072848c478137621f3b79fc43db|c8c6bd|231c27|1987|f|b
De zéro en héros|Hercule|3118334|4147fb32f9079d01ef14abf939896c72|0684a8|eeb151|1997|f|ac
Paris Latino|Bandolero|14750330|57bfed37f22ecfdb1189e2fe0390e471|eee751|dd6c44|1983|f|ld
Black Magic|Little Mix|1540130952|b9a40dd83b9458409a6eb047a5b6cc55|2a2f51|b8a7a6|2015|w|B
Tu trouveras|Natasha St-Pier|860085|9983cdfc3923c38b428c59525489ce4a|87522f|cea880|2002|f|
Ma France à moi|Diam’s|14597831|07b9bd18c051a2bde54110104938c639|cdc9b5|312f2b|2006|f|r
Satisfaction|Benny Benassi|3412442321|fd01fdc912f7bfc27b1387827262cac7|a72e48|da637f|2002|w|eph
My Baby Just Cares for Me|Nina Simone|2789439|0352ab9d0381f916ac8c4629133a22fd|705448|281810|1987|w|j
Elle est d’ailleurs|Pierre Bachelet|1060044|ab8680d0de0e2587475d2ffeedf440db|c1423f|3a3239|1980|f|
School’s Out|Alice Cooper|730866|dc4ed42702c446012d724249c5901743|704c2f|c89835|1972|w|mk
À bicyclette|Yves Montand|2296224|ab7a066bc97ed50e57d4c6669a426ba0|abcc86|d9151b|1968|f|v
Fake Love|BTS|1576170092|dcc8935a93fc007454aa0715328b9d94|1b1e27|555865|2018|w|x
Reality|Lost Frequencies|100654376|014b026ec7695f33f008c64d06673ac3|f1d375|d22c4a|2015|w|et
Miss Maggie|Renaud|5151902|83a7a070a8239c8d479fe2eb7ee38408|d2cfc5|151612|1985|f|v
Million Eyes|Loïc Nottet|134862996|3b8e2171f6cdc29cde42053e2ef0f743|1e2421|686969|2016|f|
Sweat (A La La La La Long)|Inner Circle|2557399742|be2f17b7e41a148c0bd161491d6f2279|eeaf12|0a0707|1992|w|yt
Rock This Party|Bob Sinclar|2634178712|f0bf426d9b1b203b5b63c32e306ed5e0|d01529|e8a119|2006|w|eph
Tuyo|Rodrigo Amarante|585426702|c8afb405ad19a50d2672b930778f42e3|f4cbb3|ee9057|2015|w|Sl
Mafiosa|Lartiste et Caroliina|450365092|dacb97ad83fa7c36a7a2b7a20fc663d2|b03411|3c3c06|2018|f|r
Bring Me to Life|Evanescence|80274512|56c02d3764f5a078ceecd27b64b7d789|0c4879|5691b7|2003|w|km
Venus|Shocking Blue|60703394|f3d0cd54f0da59095a6b5efa61884850|2a190d|cfd5cc|1969|w|kp
Belles ! Belles ! Belles !|Claude François|5702259|42081678ef2e95cfd4a92f895b8516b3|225688|efa76f|1962|f|
Pink Venom|BLACKPINK|1873466547|0ab284fba32a84e93210bff24b9236d5|010100|4e3037|2022|w|x
Just an Illusion|Imagination|133238776|ad7c31bb1f47d45e790b487dd967f995|e98d25|d42016|1982|w|d
Can You Feel It|The Jacksons|611499|cb6b771b07a76b38707452e4f19a8d6f|514c4c|0a0a0a|1981|w|dp
You’re Beautiful|James Blunt|2659940|46785350b6f2a9daafacff35af8e055c|1494ca|63b8e4|2005|w|b
En cloque|Renaud|69125495|87d0dca8554707fa4b05ce0777bd6e91|383329|d1c9b2|1983|f|v
Payphone|Maroon 5 et Wiz Khalifa|84124185|24dfd43026f70e260f13c05bf86bb20a|a8264b|d17729|2012|w|
Ring My Bell|Anita Ward|404691712|e5acb279e6ad3cd1957f8bf41ba948f3|131510|af532c|1979|w|d
Le métèque|Georges Moustaki|2430025|c5972b1ec321d50f2cfef1d734d6cd78|162c2c|816632|1969|f|v
Naïve|The Kooks|3158004|cc60dc84f76f498600c0c871eb9a0abf|110c0b|fbf7f4|2006|w|i
Bam Bam|Camila Cabello|1666673152|28cb1aaa68fe58feccb15f023ef2e5d1|362826|948775|2022|w|
Supernature|Cerrone|1013210122|e4df6ef3d87bc1161744c2acfd21f61d|b1c5b6|52534d|1977|f|de
TDB|OBOY|1400849492|8b29ca8918bd78fe2dc9986bd3d98b20|1395c0|0a385b|2021|f|r
Canary Bay|Indochine|1132016|edb5390d290e09baafdd6efba6173b6e|375274|d3adb2|1985|f|g
Everytime We Touch|Cascada|79976878|51515b40c93a2ac8b4aebb2505684802|dbd260|876742|2006|w|eh
Standing Next to You|Jung Kook|2523324931|5d316d47d96b7c8f5a029dffe1f38981|063219|6b702f|2023|w|x
Butterfly|Superbus|3363742391|7d8bef828685cb24471494e1c5a6e6ba|d52520|dee2e3|2007|f|g
Up Where We Belong|Joe Cocker et Jennifer Warnes|3156388|7a08b835985da11c3333c3a3c170c017|fcfdfd|0d0e10|1982|w|cb
Laisse pas traîner ton fils|Suprême NTM|870853|529623a3281a7709098859887ddfa467|0f6e9a|10314b|1998|f|r
Isn’t She Lovely|Stevie Wonder|538709352|36aaf615fe6f66a6778bad4b501be11f|322f2b|ae7547|1976|w|s
Mon bébé|RnBoi|3602108062|d97090fc2375a517eaefa2134d8eb58b|115a89|8a443b|2025|f|r
Marche à l’ombre|Renaud|69125456|90fc458f177adc4a44a70e0fd28b33b7|2e312d|eff1f4|1980|f|v
Ferme les yeux et imagine-toi|Soprano et Blacko|576891442|068e22b2f7fcec6fddaa78ef09161580|c8a233|634124|2007|f|r
Fairytale of New York|The Pogues|674162|09ae606d4dfea844f23c49c948938bb9|f9f7f4|291116|1987|w|N
Pitbull|Booba|369711491|7fa62027aafd910591ac2ab292fbfbf3|3e4c4b|868c8a|2006|f|r
Drop It Like It’s Hot|Snoop Dogg et Pharrell Williams|1761305797|a0017427fdd2991b01fbfa92d101caa1|090d0d|354c4e|2004|w|u
Like a Prayer|Madonna|664507|cb3560d83ededa230d78f7bf047c583a|cc977f|784c40|1989|w|p
Jardin d’hiver|Henri Salvador|3129603|e17859591b1d58dbed6d4ff94d8e8d31|f7faf7|b2d1cc|2000|f|j
Don’t Start Now|Dua Lipa|1124841652|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1|2020|w|p
Ruby|Kaiser Chiefs|26608051|20d08d2d341364bebb9296f5d12a6004|037272|cc0b35|2007|w|i
Pump Up the Jam|Technotronic|2961498|8ddb94a0ba17254188a54d18b6173f7f|b094a3|ebd6e7|1989|w|ep
Felices los 4|Maluma|493108632|8f7f531b2bcebeffef064d973dedb24a|2f2f2f|6d6d6d|2017|w|l
Petit frère|IAM|73956352|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Funkytown|Lipps Inc.|1241609712|22c3b83d9c00899886508e1dffcf93ef|1169ac|d2698e|1980|w|dp
Barbra Streisand|Duck Sauce|3157769181|36d393f2b34b414463af573e57ad0a5b|fafbfb|aeb0b2|2010|w|ep
APT.|Rosé et Bruno Mars|3050380851|258e6042338ce64bb4157c0c94b232ac|f06b8b|894554|2025|w|px
Blitzkrieg Bop|Ramones|131744724|5e4fa09fd2de120d601098123f43e328|909090|4f4f4f|1976|w|n
Candy Shop|50 Cent|145429544|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76|2005|w|u
Don’t Leave Me This Way|Thelma Houston|3067260|4d13da7245b275c0de4ae1d1e73c0600|090807|d4c991|1977|w|ds
Cœur de loup|Philippe Lafontaine|17426509|10450d1c605df113c205b6913ea03785|dc672a|4946cd|1989|f|p
You Can’t Hurry Love|The Supremes|79621446|af9410d65a44f5b2dce2f8ddf843582a|f090b8|576fad|1966|w|Bs
Jubel|Klingande|75859597|5ad5b17604938b8682b1ee7a600c9b48|e2ac85|2e727d|2013|f|et
Shut Down|BLACKPINK|1915471137|b1d3e09da20c39a3132269f5a52a4a1d|e8e8e8|d295a9|2022|w|x
Réseaux|Niska|408868832|e8d42b1801bee58f6f4ca312667b7d84|c19453|5295a5|2017|f|r
Pour ceux|Mafia K’1 Fry|614058|590d240a4d196d87c67d86bc6b4ae3c2|2b1812|6c4c34|2003|f|r
Comme des enfants|Cœur de pirate|65802338|a7dc28ca9cb7dd3f49823d9fe38d52c5|786145|322919|2009|f|
I See Fire|Ed Sheeran|647297732|9c820c446ce09f461ec99f34aef7c8a2|2d1830|6e524d|2013|w|cw
Show Me Love|Robin S|6628158|95e8fd5910548808417046907299f9df|e9ab23|cf3614|1993|w|ph
21 Guns|Green Day|3788287|91668baae7994648d531c37b72b0f272|b0072c|516b6f|2009|w|n
London Calling|The Clash|69924599|1dbb7d7bee08ed2b18deabffd675bd36|0d7b45|d97e85|1979|w|kn
Plus rien ne m’étonne|Tiken Jah Fakoly|125534414|8472d38f37e7af5baeeb2a17f00c6595|eff0d6|8fc8cf|2004|f|y
Suavemente|Elvis Crespo|13211608|632802924d9d92f2fa04d823cf613776|985033|e6dddb|1998|w|lt
Blowin’ in the Wind|Bob Dylan|75768709|83f505835a6525c9754d6f1f0ab7479d|2c2c2b|90908f|1963|w|w
Gasolina|Daddy Yankee|3165861391|ba319a245e70f9cbeba4aadf04142e68|ed5748|812e15|2004|w|lt
Pump It Up|Danzel|375141931|9136b8df6ae2daae8f00ba1f5dd39daf|e3001c|f8f7f4|2004|w|ehp
Say You Won’t Let Go|James Arthur|131742260|c80a5faa09d5e77071217ad3fcfd699e|585d70|1f1e40|2016|w|k
Santa Claus Is Coming to Town|The Jackson 5|4601779|ee01931d513231c8a69aabf1966c6db1|f7f4ec|890d1b|1970|w|N
I Don’t Want to Miss a Thing|Aerosmith|70631608|6d73270bcdfaabc63f461f9f07c0495d|c82b2a|5c100b|1998|w|bck
Zouk la sé sèl médikaman nou ni|Kassav’|135944332|a4e940f46e02866fb68f0f2e3b4ed5b4|ebcd08|faf7f4|1984|f|zp
Jour 1|Louane|3027762121|e40e9b3957b62fe920e2f29a8a460315|e0e0e0|5a718e|2015|f|
Run to the Hills|Iron Maiden|3158433|ca87a7fc5b10f79866925db083d99ef0|cbb591|8b7455|1982|w|m
Demons|Imagine Dragons|58071451|7e8314f4280cffde363547a495a260bc|181c2a|ae8a86|2013|w|k
That’s Life|Frank Sinatra|71483074|621c706e3416c6c52671ab7fe11878f6|1983c3|13292e|1966|w|j
Distant|Maes et Ninho|834605542|b0122ae8efd3951902e1f01673a4f219|485e67|c1b4a7|2020|f|r
Independent Women, Pt. 1|Destiny’s Child|5817088|6569bbc2ccd786c051555084ebc9b355|f9f9f6|b16b53|2000|w|Bsc
I Love To Love|Tina Charles|1178376572|4c99b4e561de734acaa1bf8a77e28d78|7e6b68|bdbbbc|1976|w|kd
Highway Star|Deep Purple|60840053|dc8cb2cafee167b6dfec80763407c78b|041625|8d8e91|1972|w|mk
Sexy and I Know It|LMFAO|12660660|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f|2011|w|p
J’ai cherché|Amir|123494358|a1bb2f3f739499654a0edc08921d6918|338ed7|e9587c|2016|f|E
What’s Going On|Marvin Gaye|1133408852|dd5e37f720256949a07a7e1a91754550|182926|526f6c|1971|w|s
Wonderful World|Sam Cooke|119940688|81c28a9811f118f7574f3507fb8c45ad|eccd40|ed6147|1960|w|s
Wild World|Cat Stevens|1157032812|b37ec10aa9e5d77eaf64613cbdf8e707|fceaca|0366ae|1970|w|w
Dile|Don Omar|15515244|c2671dbf906c83e7cf2b9597a5c0560c|cca487|59514a|2004|w|l
DDU-DU DDU-DU|BLACKPINK|623470292|023a060134d8e8896a3d9dd298e1e07c|ee99a9|fbf5f5|2018|w|x
Thunder|Imagine Dragons|528330501|247b228179aea3b083eef43522b78b45|dbbb32|1b3743|2017|w|
Save Me|Remy Zero|3664135|5a57ff1a9102ba3133b4def5c5dd13a8|2e2e2c|928f76|2002|w|Sk
Me and Mrs. Jones|Billy Paul|82321678|ada0e9ed5f3e01c4fde4cbefd8c71c8c|583d34|a59c9c|1973|w|bs
Ya Rayah|Rachid Taha|2120967|1c045ffc8544d6cef89ea58978cba076|528cc7|2c2f2f|1998|f|q
When Love Takes Over|David Guetta et Kelly Rowland|2531104141|7c374acf98dc3a46ad38e8212350a05a|cfad4e|efdd9e|2009|w|eph
Praise You|Fatboy Slim|3801561902|527c4f5574b669d29116b83a646b9557|4b6b94|acabae|1999|w|eh
Personal Jesus|Depeche Mode|68513563|55972109f7c4049deb78402a94ee3b7b|d1d1d0|4e4f65|1989|w|k
End of the Road|Boyz II Men|2426056|5b0ff3a0b5738c0c163758e2829f9f54|030302|505050|1992|w|Bsb
Beautiful Things|Benson Boone|2704682202|71ca8c4c88fdb45381c4291bd4233ff6|be8046|212c31|2024|w|
Dalida|Soolking|552660162|567f554adf0ee304e2d08526803df2d6|73706e|151512|2018|f|qr
Chacun fait (c’qui lui plaît)|Chagrin d’amour|565581622|91147be296c0e7db0f4b5229455f3b16|c4717a|604b4b|1982|f|d
Céline|Hugues Aufray|2150021|986e50239076b1adce7328523bd6e891|96b0d3|8a7054|1966|f|w
Thrift Shop|Macklemore & Ryan Lewis|61424045|238f1c36e8445fd162d1d53b8181ecb5|7e6b3f|222320|2013|w|u
La tendresse|Bourvil|410213492|2b3b20f4a047c64e35b2743be5dbf24d|9abd7b|f7efce|1963|f|v
Partir un jour|2Be3|3099806|7d0b89d62a394076e1333d099a994f2e|a0282d|575c7d|1996|f|tB
En été|La Reine des neiges|72427145|a81e4dda1a1a75f0e742247760e66f79|066eb0|0b2e70|2013|f|ac
La poupée qui fait non|Michel Polnareff|1150885|40c841e93cdf64f89a4a6d8eb8aa107c|f2c57f|c67454|1966|f|
White Wedding|Billy Idol|355108531|dd56e697dda18672018f6f54207361e5|191a18|d00530|1982|w|k
Envole-moi|Jean-Jacques Goldman|730187022|8f86b380b23ed04b40704ae3c64149a0|d39f7c|f0ead0|1984|f|p
When I Come Around|Green Day|678053|1e17054b7bfa6576f64ea867b71ef479|f3f4f3|b1b0af|1995|w|n
Armstrong|Claude Nougaro|1101590|d4a34113a8b04da499926e25c13a9322|caa082|8c644b|1965|f|vj
MIC Drop|BTS|1576171002|94ea7378f26372a445a76b3b33d558d5|cfb5d7|edb0cb|2017|w|x
Je serai (ta meilleure amie)|Lorie|2522298451|b1faca1320854c74f1ba9ad2d6eab87c|9b517f|b2af78|2002|f|
Ice Ice Baby|Vanilla Ice|2397026|177bec5553a37b3ecf7d548ca8f6d370|060404|8e4908|1990|w|u
Je dois m’en aller|Niagara|2275913|d721ebc0576dfe3c21d8b1c3235ce35e|6ab4af|e3a370|1986|f|g
Mon soleil|Princess Lover|97877154|efd0c4a60f4c665b87e21538c091b30e|0b070a|fdec30|2007|f|z
Saiyan|Heuss l’Enfoiré et Gazo|2298100035|81fbd24d93ea1b074963a7c460c1ae4d|eca741|f7dcab|2023|f|r
Provenza|Karol G|1721634237|6468d5adca0eb6d157f42a309b6e6b2e|d1ac70|d0c9c7|2022|w|l
Unwritten|Natasha Bedingfield|1240000812|2e3da2513ce2bae9a66a3d4bb8e76bcc|e7b69e|b37e58|2006|w|
Give It Up|KC and the Sunshine Band|120731036|58d96113cbc1f5e73c56aee492b8949d|eda848|e9cbbb|1983|w|d
Ça marche|Christophe Maé|747491452|4540f53500c941728d5d1f75ea8ac1f7|0a6bb1|f7ce0f|2005|f|C
The Scientist|Coldplay|3098840|5ba1787e1ec36dbbca38ff01fea8fb21|e0e0e0|a7a6a2|2002|w|bki
Let It Go|Idina Menzel|72371930|f669aa7623ad8af5fbeb5a196346013a|0972af|4caed6|2014|w|ac
Loco Contigo|DJ Snake|716383902|8d55951e5b20dbb211998d29be970be2|12509c|70b5d7|2019|w|el
Stir It Up|Bob Marley|4677851|ecb4d6c2406ad010d9e2dae3ae33c594|080806|6e2f0b|1973|w|y
Copines|Aya Nakamura|576851242|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|0d316a|2018|f|t
Dis, quand reviendras-tu ?|Barbara|550324|c0aed46a4c96cd7a72d7cba05eb7f95e|d65888|cde7ec|1962|f|v
Low|Flo Rida et T-Pain|786826|ee8a5b0e6d8429ee34627ef9ba35678c|91897f|423b34|2008|w|u
Little Lion Man|Mumford & Sons|4307640|9f351a90c45659fdf42680277be51b5c|fbf6f4|b6b3ad|2009|w|wi
Feel Good Inc.|Gorillaz|77528566|16ce0c2cbbcd939bdba26484e72f654f|731f2d|ce8d77|2005|w|i
Belle-Île-en-Mer, Marie-Galante|Laurent Voulzy|2170521|07aef1b810308fa46eec0ba9e9becfa7|cde7f7|ac7765|1986|f|b
Tarzan Boy|Baltimora|3389903|ee8a88e9c4d227a32819f3b1a4fa6100|be2739|5b0e13|1985|w|
Nouveau western|MC Solaar|1490805692|61bfb3f396bf4c008e8384eee6988348|11424c|d25811|1994|f|r
Rivers of Babylon|Boney M.|968798|24290d29032e06a3669ab17c5e1b7a2a|165586|8bb6d7|1978|w|dp
The Boxer|Simon et Garfunkel|13174769|6f7036f2c3632d9e1df142f1078cb5c1|8b9792|555547|1969|w|w
Petite Marie|Francis Cabrel|551991|fec7b3911430fde79d3de8fdc9a7c4c4|ebaf36|e6cf96|1977|f|
Story of My Life|One Direction|72544949|620bcd9a3310b1bfaba639b060b54abf|0f110f|b0b0af|2013|w|B
Paname|Slimane|137202010|31d8b62d88a24d51df0b8dad6158207a|e28a9a|75becd|2016|f|
Right Here, Right Now|Fatboy Slim|3801561962|527c4f5574b669d29116b83a646b9557|4b6b94|acabae|1999|w|eh
Né quelque part|Maxime Le Forestier|2270444|ea32abf6a7988bc1d27eb95ef706f1ac|c4232a|c3aa3e|1988|f|v
Libertine|Mylène Farmer|2230592|6c40747bcd4b2aab6c10181fd994f3f3|090f0d|f3f9f7|1986|f|p
Bette Davis Eyes|Kim Carnes|3153065|a49a8fa4ba167dcb8227edfdab793b91|e79346|231f20|1981|w|
Ne m’oublie pas|Coco|430264202|e3c199427009ef0e293e164c7d4774e7|2d2b70|07050c|2017|f|ac
Capri c’est fini|Hervé Vilard|2150209|281cc16e4cd72c38e39efbd91cbdb00f|44c99f|d06d69|1965|f|bt
He’s the Greatest Dancer|Sister Sledge|691615|e434c70603ed162faec3e65b326dd833|fbfafc|948bb0|1979|w|d
Budapest|George Ezra|71220746|8cb7398a61585a1b3ded2557b029e8a6|187341|5f9778|2014|w|w
Back for Good|Take That|848836952|6d6f6f1f78d0dea393db47a641402419|503029|aa6a33|1995|w|Bb
C’est la ouate|Caroline Loeb|61578629|920fd35b448771bc0d58fa63521adf97|ee578f|d5194e|1986|f|p
Light My Fire|The Doors|3614129|a58f4c70b9c51b8902be3f2e875155fe|141b19|faf9f1|1967|w|k
Doo Wop (That Thing)|Lauryn Hill|15586242|1322b9d5248a55034f098802072cfac4|c47756|833c33|1998|w|su
Super Shy|NewJeans|2354707745|37e446fe36cee17b6215e5d506d18354|afd1e6|55b0d1|2023|w|x
J’en rêve encore|Gérald de Palmas|71080023|bdcb33498fbad1b7e15c18c700c42fd8|da8c3e|77302b|2000|f|
Banlieusards|Kery James|365936531|d102406ff7e881c55e0cbb5b8afdc6b0|080605|f8f5f4|2008|f|r
Video Killed the Radio Star|The Buggles|2449584|439a6dac5585b1d5adfa7af05ae5f205|edd14d|e95d74|1979|w|
Under Pressure|Queen et David Bowie|4091936751|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90|1981|w|k
Pure Shores|All Saints|706840|857d5a6a2e578552e35d3a02b8e8a1e0|f5f8f8|050708|2000|w|Bc
Time After Time|Cyndi Lauper|72194073|48bcf7415317ec8dc1181ee55b4b0aeb|33688b|ae544b|1984|w|b
City Boys|Burna Boy|2424008615|1120c9c53e59dcbaffb9d7f77908db16|0babcd|f3f7f6|2023|w|o
Savage Love (Laxed - Siren Beat)|Jawsh 685|986939372|28d40bc883db4866c43f06fd82ab5153|212121|c8c8c8|2020|w|
Seras-tu là ?|Michel Berger|46299441|e107826430e4e673b9182061a28094c5|030707|b28d89|1975|f|b
Joue pas|François Feldman|2185802|48f56deebcebdf8d15d88780be01c0f6|182a26|ede8d3|1989|f|
Leave (Get Out)|JoJo|3380596181|a6bd4adaa0b410c8f6ea6f61a8b749db|29272b|ab6f54|2004|w|s
Black Beatles|Rae Sremmurd|130105294|d9c957b88855e088940f96e955cf26be|c1795d|603529|2016|w|u
Lust for Life|Iggy Pop|366455951|124180120beef77fc4949e6b68b64fae|d6d5d2|0e0c08|1977|w|nk
Radioactive|Imagine Dragons|74506420|5a9b455a74efc743c79e1b50030f0440|990f11|3e302f|2013|w|k
Abdel Kader|Rachid Taha, Khaled et Faudel|1584476|96abd3c99fc9d8f9fc0ae20c8f6525fe|151c05|8d4c0c|1998|f|qp
There’s Nothing Holdin’ Me Back|Shawn Mendes|351595631|35d5f7dd0b398bb37287b3454f0b05b9|77a185|474334|2017|w|
Peru|Fireboy DML|1592733101|8aad871a69151cfd7c45139cb7215831|f18e52|2c7867|2022|w|o
Simple et funky|Alliance Ethnik|3088069|af5a39f2ffeeb7e3fdf96e068914512f|07234c|606c79|1995|f|r
All Right Now|Free|929222|e5e0668f3e3620d4983f018083678bc6|b6a86d|352b25|1970|w|k
A Horse with No Name|America|727720|aafd3a938117117f116976ab36adca56|c58e4b|16254d|1972|w|kw
Yeux disent|Lomepal|431467462|22e619b06df70ddc64a5946c17bd353b|efd2cf|ce9292|2018|f|r
Someone Like You|Adele|1174603092|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2011|w|b
Le temps des cathédrales|Bruno Pelletier|72311684|cb4291e192c0be77792a381727fde82f|040403|f9f8f8|1998|f|C
Dai Dai|Shakira|4015341011|a7f9bae0243c512059298a68d09f45a1|89b9df|3393db|2026|w|lt
La chanson des vieux amants|Jacques Brel|2297147|41b524b975619ccfafb089abc887e25f|323027|6c6a56|1967|f|vb
Je voudrais un bonhomme de neige|La Reine des neiges|72427140|a81e4dda1a1a75f0e742247760e66f79|0f609b|091f56|2013|f|ac
Dumebi|Rema|752760792|e01c854fc22ac6a5c685a89bd686d36d|face0c|b16913|2019|w|o
T’as le look coco|Laroche Valmont|1056341702|9efd2fbf10f62cc0c608d356973618be|e9a022|985e25|1984|f|p
Art de rue|Fonky Family|75212311|3631c8cdbead3d34e48d3e41c551bb5f|342e29|746f6c|2001|f|r
Bruxelles|Boulevard des Airs|136331272|af7a763947a279c5d97a4ffda42d5948|d9d6c9|452b27|2016|f|g
As Long as You Love Me|Backstreet Boys|15608664|4f5bf0b5232ddc0f8453c3014c83a592|f2f1f3|130b12|1997|w|B
Position|Franglish|2651394872|4547d803cd1b0ea1a291749d720877cb|d81d29|d38080|2024|f|
Fat Lip|Sum 41|1125079|4980c272257aa0c38dc2d22972b72dfe|f5ecef|0b1625|2001|w|n
Qui de nous deux|-M-|3130099|1e2faae14c7a7d6f0c2b0e35a41bce2f|b27999|292824|2003|f|g
La bombe humaine|Téléphone|3256040|ccce447fcc5535ecdb97c0addf9edd59|efefef|101010|1979|f|g
Sugar|Maroon 5|100052800|f0a1d4442389bcd7919a7054f8c0b785|d22547|74a9e2|2015|w|
I’m Just a Kid|Simple Plan|477008492|a7d40c947c9e12707967aacf6822e75b|90756a|cead92|2002|w|n
How Deep Is Your Love|Bee Gees|350027751|ff58c365559fb6061db49dbdcfdf2287|3d4884|dac494|1978|w|b
The Boy Is Mine|Brandy|662355|d32a8ad1829763937eb9a4c05b37a88e|c5bcb4|696868|1998|w|s
In the Navy|Village People|3809085952|d673ddffc69947d36040567426d07858|b1cdee|2a160f|1979|w|dp
Comme d’habitude|Claude François|1090312|832c2b7f55cbf8f563734e52df8aaf33|e85b40|f1d072|1967|f|
I Feel Love|Donna Summer|1560033|ea1606754d544698a6a711301e0c7082|0a0909|d38a6e|1977|w|de
Samba de Janeiro|Bellini|1822997377|c7f9d5dc4aa235c3d02bfbea3539152e|e66a17|edd744|1997|w|elpth
Docteur Renaud, Mister Renard|Renaud|624630882|13cfd6d90bd4705e344bf8d4abc87868|4d2b16|aa4f2c|2002|f|v
Kids|MGMT|536485|751372bcbd63a38e6ec6ef8bd448d687|b61d32|a293b2|2007|w|i
Firestarter|The Prodigy|62126191|566d28d32080a6d82a2d4d145ea5ea7e|6f7769|0f73a3|1996|w|eh
Les brunes comptent pas pour des prunes|Lio|2417396|8d8284d892ea576f7abf43e14becff55|5214c9|e47217|1986|f|
Ecuador|Sash!|133204794|0f129de47fc2e4e3f9ec9ba385459e32|020609|064e6c|1997|w|eh
Start Me Up|The Rolling Stones|4125592|b30759c8c8163d3f25aa10e27d873607|da163b|62706f|1981|w|k
Sugar, We’re Goin Down|Fall Out Boy|1138247|c11ee620979e5e6f99bfd08470876ecd|080506|8d9194|2005|w|n
It’s My Life|Bon Jovi|577487252|58ca1d20e8d19c1e5f8e821d07412c74|dcb34d|8a672f|2000|w|km
How You Like That|BLACKPINK|1097366392|08b26a84be2b1030aef7c13a1720cf50|130b0b|6c4b52|2020|w|Bx
Can’t Feel My Face|The Weeknd|106506516|eea9f7fc913300e40307a0ff70dc73cf|202321|c9c6c2|2015|w|s
Rapper’s Delight|The Sugarhill Gang|8081935|feaf69ca97342d72e1dac8f56ff09485|fefefd|f7a113|1979|w|ud
Toosie Slide|Drake|919708552|d2216c368d2223ebf839fa09cd90c150|8fb8d3|4c7198|2020|w|u
2 Become 1|Spice Girls|3133740|18c4f2d9608910a2b8eb1835052e895b|fefefe|cfb2af|1997|w|Bb
Bamboleo|Gipsy Kings|14613554|cc974fa694e4ee6357f7b055a789768d|d57315|59392b|1987|w|lt
Get Up, Stand Up|Bob Marley|530300661|c43e3b1d83e0107dfff7e4238096fe5b|2b2b2b|cf8e54|1973|w|y
Because the Night|Patti Smith|13438425|4d492a7186984b81607c030df5d7d42a|bdb88d|706649|1978|w|k
I Got You Babe|Sonny & Cher|735788|eacdc13e03cfc6acd7086d0529a60de3|4a6c86|171a27|1965|w|b
Flashback|Favé|2441974865|224c7bfd0cb98732ea7c40331455e805|d7e4ea|2b4250|2023|f|r
God’s Menu|Stray Kids|1642053412|f39fb259021146914a153c7ecb280f1b|f83b10|f9faf9|2020|w|x
Love Yourself|Justin Bieber|112662368|340283aafac320864b207c420124ee46|706e6c|222120|2015|w|
Danger Zone|Kenny Loggins|7675051|021a1143e9f19493379b8cf01fa1c7c5|07060a|6f6e73|1986|w|ck
Say It Right|Nelly Furtado|2430344|55a124e01e46d0aa494fc59afe53c639|c71424|cc853a|2007|w|
3e sexe|Indochine|1077176|1278aec6174d02bdf5fd75995b81141a|280505|cbb1a8|1985|f|g
ROCKSTAR|DaBaby|932661672|945d96da8abf5a9457974d83298ee384|1047a0|492423|2020|w|u
Le monde est stone|Fabienne Thibeault|789203152|5d55824e52e5173826f7e586e3b585e8|5296c8|b0d2e9|1978|f|C
Humble|Kendrick Lamar|350171311|7ce6b8452fae425557067db6e6a1cad5|dc1618|6e3b48|2017|w|u
I Like to Move It|Reel 2 Real|3808592632|65d5933f5920a4618b4e18fb7130c55b|90e8fc|30b6f7|1994|w|caehp
Love the Way You Lie|Eminem et Rihanna|6461440|be682506145061814eddee648edb7c59|a8b9c9|4f4f53|2010|w|u
IDOL|BTS|1783253617|ff2321f46527178fcbe09b5164450c39|020202|d2d2d2|2018|w|x
Are You Gonna Go My Way|Lenny Kravitz|3107395|92fc3b56541e6af90105452f8e3cf510|2c2219|5e556c|1993|w|km
Mon mec à moi|Patricia Kaas|831730962|28ba799f09708c721713bd62044e906a|8d3f35|121b36|1988|f|
Elle a fait un bébé toute seule|Jean-Jacques Goldman|582170|24a55072848c478137621f3b79fc43db|151117|cbc8c3|1987|f|p
I Want to Know What Love Is|Foreigner|675818|e9ff017e261498ee3b7fd3707763b211|c93a1b|ebc439|1985|w|bk
Ladies’ Night|Kool & The Gang|541624322|f5ba3fb1a744ce3f4ae72e087882eef0|0b1111|cb714d|1979|w|dp
Lambé An Dro|Matmatah|17143858|5471f44044e20d9f59d98c411892f09a|76210c|efc464|1998|f|g
Baby Love|The Supremes|1182497|2b54e7c2501c16d2c6cbe34e9d2c55ff|13331b|506952|1964|w|Bs
Axel F|Crazy Frog|484231112|cdbd8be9ac3821d99acb4b160b9c254c|e9811e|5f8dba|2005|w|ceh
Tacata’|Tacabro|2512495531|22d516efad8d2ee48128e6ba9290f05c|f9f7f1|0a0706|2012|w|lpt
Parce qu’on vient de loin|Corneille|138782813|ef6f1a474883ea9d8be2b81a09853073|a15d29|c99e69|2004|f|
Je cours|Kyo|2527592691|28936f150b0e3ead6aa909cdb4327021|36948a|afd6cf|2004|f|g
Cartier santos|SDM|3015707071|640220bd3d80561118391eef3a24fb53|788e95|36393c|2024|f|r
Je sais pas jouer|Pierpoljak|2295357|42004cdbb38e28a508d3c060d6989fbe|080907|f9f9e9|1998|f|y
7 Years|Lukas Graham|121239412|f6cd3eb9df8634eb5cd2ca4ff0458a65|6c89c1|b57e4d|2016|w|
Un jour en France|Noir Désir|85986305|feb2b367b05b4701600c50e707b90b0b|096996|8db3cd|1996|f|g
Hit Sale|Therapie Taxi et Roméo Elvis|426047942|0bb30d5a22e0fa69e169f8bdaa448dcd|a61025|dbc246|2018|f|
Played-A-Live (The Bongo Song)|Safri Duo|1399345572|17ca418cde02c60bb4967c6e39aca66f|142730|0a6993|2001|w|eh
Best Life|Naps et Gims|1503613682|3c7989ff6f272985ef3369e1ea8c5d60|63d0ec|d3ebee|2021|f|r
My Girl|The Temptations|538643262|cf1e8f2557ef4c71da1e3203e841891b|080709|f4eef3|1965|w|s
Avant toi|Vitaa et Slimane|1094348762|99e5c31f06fbd0c1ac28256e68c59c9f|cddee4|e3b298|2019|f|b
Aimer à perdre la raison|Jean Ferrat|96459142|5e560fa30aa2a9342b67a410e8bb204e|4f504d|90948a|1971|f|vb
Attention|Charlie Puth|349385251|da7eb4c99604b2fda5f123aba3897850|ed5646|96241b|2017|w|
Ye|Burna Boy|452794492|1aff79d341e5a5dda8195be3b48f1356|010101|74d5f0|2018|w|o
Vertige de l’amour|Alain Bashung|2238913|20a689dbb317417f5808e57a88672051|1f2422|7397a9|1981|f|g
Never Ever|All Saints|706847|857d5a6a2e578552e35d3a02b8e8a1e0|f5f8f8|050708|1998|w|Bs
Ready or Not|Fugees|15528003|cbc404543f45cf93465906b61ec85687|976345|1c2724|1996|w|u
Ice Cream|BLACKPINK|1097366402|08b26a84be2b1030aef7c13a1720cf50|130b0b|6c4b52|2020|w|x
Iko Iko (My Bestie)|Justin Wellington|1324559462|96b834af0523df5abf19dd40f59923c5|359f9f|89c9c8|2019|w|
Run It!|Chris Brown|13140203|2ab54c7e1839b47f3d2361776a20b2f0|f0eceb|0b0808|2005|w|s
Brown-Eyed Girl|Van Morrison|71647249|701ba85d824873a26adda00cdf330dc0|242a21|d2cfcc|1967|w|k
Tatoue-moi|Mozart l’Opéra Rock|3664980|95909e24bb21a434282a483766ef64b5|121110|f6f6f5|2009|f|C
Run the World (Girls)|Beyoncé|66190265|bc927a6b67e8a16351a3de87ba94328c|dbe2cd|2d1e43|2011|w|s
Sucker|Jonas Brothers|692002952|89834d35dd6320600b90f044e9bbf467|b2d1d2|2f362f|2019|w|B
Cargo|Axel Bauer|3145846901|ff39061280ff3b0b468fe2c91ddcf3da|3958a0|bc7769|1983|f|g
I’m a Believer|The Monkees|764920|6e6a035031deac68c0d498fe311ac145|c1b549|776d4d|1967|w|k
U Remind Me|Usher|969347|b1243a7f89bec5d034b82fec489f7221|71161d|d67f36|2001|w|su
R&B 2 Rue|Matt|4708087|49bd50a72f342f40a089bfc049c84528|e8e3d0|8f9683|2001|f|
Good Times|Chic|6614292|868b1a467d78ebe197444b293b52b10d|2e1008|6d4a36|1979|w|dp
All Along the Watchtower|Jimi Hendrix|4952889|021ddfb48a222859aa12da805116ca8d|d1a86b|4d1a23|1968|w|
Toulouse|Claude Nougaro|74245835|ef4835cf0d1f97444f6474c129b4f100|2f3548|f9f7ef|1967|f|v
Le coup de folie|Thierry Pastor|137092518|116359eb9a0fd55dcba197986a998677|f4e38f|5290ca|1982|f|
C’est extra|Léo Ferré|69959542|7febc6b1eff8dcb9c842745481756bd7|fdfdfd|737271|1969|f|vb
Ne reviens pas|Gradur et Heuss l’Enfoiré|811117432|cb796947a7677ddab4e190084b822653|775645|2e231f|2020|f|r
Hey Boy Hey Girl|The Chemical Brothers|3135034|269d141e05d38d3bad414f16b8f047fe|eea568|7cbbe5|1999|w|eh
In the Name of Love|Martin Garrix|129313094|eed47f7aa8765df6c4e8891a4a70d298|139ac4|75bbe0|2016|w|e
Car Wash|Rose Royce|8081939|feaf69ca97342d72e1dac8f56ff09485|fefefd|f7a113|1977|w|dc
Prière païenne|Céline Dion|1028568|1f9dcdb88445866995301e6f31a8ea2c|8fadc5|44637b|1995|f|
Sin pijama|Becky G et Natti Natasha|488242202|a15a7915a0d81e6a9dd07897f60c7157|292d31|b08c71|2018|w|l
How to Save a Life|The Fray|7674865|a61a4b61f98acf37faaf35554d706b1b|794d33|341a0f|2006|w|k
Best Song Ever|One Direction|72544948|620bcd9a3310b1bfaba639b060b54abf|0f110f|b0b0af|2013|w|B
Sugar|Robin Schulz|107471416|62cda7f414795d5cfb9fdb1201d9bed0|e1951d|8a4918|2015|w|e
Live and Let Die|Paul McCartney & Wings|126368823|77cdc86fc3903aca79d84825e9e36b4b|06090a|ae6c4e|1973|w|ck
Everybody Wants to Rule the World|Tears for Fears|88845911|5413c924601f881a7209bab7b1909880|dfdfdf|9a9b9b|1985|w|k
Red Right Hand|Nick Cave & The Bad Seeds|3782900242|d68213dbca5205d0320c366ff7f4d300|541725|c78d95|1994|w|Si
Quand on arrive en ville|Daniel Balavoine|789203012|5d55824e52e5173826f7e586e3b585e8|5f9dc9|255c84|1978|f|C
La sentinelle|Luke|2312106|44e8ba2f3ae83c048793d7ea1350cce1|f7f7f0|ee6d32|2004|f|g
NANANI NANANA|Gazo|3102004051|8baae1e2fffa2620a352c211692db837|c63f17|630d11|2024|f|r
My Generation|The Who|136341550|23c805dcd2a98dd04131fcb5d89c1480|f3f6f2|302e33|1965|w|k
Fresh|Kool & The Gang|541622012|ce8a9c1ef60532284757467acbdad821|3b508a|5398c8|1984|w|ds
Tes yeux noirs|Indochine|1048928|2e93649109f0e03efa75c91b995114b7|2d2b2d|8c8f92|1986|f|g
Prayer in C|Lilly Wood & The Prick et Robin Schulz|7155162|c289fa9583500b2cbeace7bcb2466acc|0b3359|d9685c|2014|f|t
MONEY|LISA|1490386732|f36f5bc21311eb4844f301e36b4cfb3b|2f2f2e|909090|2021|w|x
Hit the Road Jack|Ray Charles|4194411372|990aa44ba4492b98fff7e3c42bb61abe|be4329|a98077|1961|w|js
Haven’t Met You Yet|Michael Bublé|4311272|1edee2e3ba556c6771a354fd397c6381|f9f030|edd8ca|2009|w|j
Life|Des’ree|866829|798a04eb129a85e09ce654b336a44e9e|b3d0cb|212121|1998|w|
Boy with Luv|BTS|1580983462|ba01e3de4d64a272543c427914c49e8b|fdfdfd|3173b4|2019|w|x
Ton invitation|Louise Attaque|983242|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2|1997|f|g
Mantra|JENNIE|3038395741|b963b3d8c2ebea4c0aac4c78fa465da6|b2cee9|50362b|2024|w|x
Self Control|Laura Branigan|4288159|e8d7d2bb9f156110a5be3734c246c99a|ae7f65|d3cac3|1984|w|kt
Reggaetón lento|CNCO|130850550|eff0e0e2fdd26ab5bd8a3d1529a12f3a|111923|0b91ad|2017|w|l
Hot in Herre|Nelly|2447436|632fa55096ecab62a0c2556fa9e958c1|dcca97|7c6c5a|2002|w|u
Whistle|Flo Rida|18232117|e92a46b7e2132f83a0416b0e4606c131|930f0e|7cbab9|2012|w|ptu
Pure Morning|Placebo|1895560227|704fc1d3226cbe373dfd6c00345f16f9|fcd00a|af752f|1998|w|i
DJ|Diam’s|3437460|fa2a5fe991d3373585a04662d7e3aea4|af8163|664a3c|2003|f|r
La mauvaise réputation|Georges Brassens|14396298|a30603d4d82aa5228aca7c107a2aeba7|71502f|d0ab74|1952|f|v
Demain|PLK|2222984647|52449c0fc4c0bfe15fea9f0936085cfe|c1886b|343328|2023|f|r
Ring of Fire|Johnny Cash|856630|77f80bcc424dd22e4c9242c1c392f9c9|505754|1d231d|1963|w|w
La Javanaise|Serge Gainsbourg|508426542|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336|1963|f|v
Lovin On Me|Jack Harlow|2535000521|6d4d4cbd4990a644a184b5f64ee01ebf|6f6e72|acaeb0|2023|w|u
This Love|Maroon 5|1165301|39fe38574c7af3181d1e56ad7c03fce3|9b141c|e88c72|2004|w|
Larger Than Life|Backstreet Boys|13141169|d61eaad8f321ea876a5f5c7219aae892|b1cdd3|748fb3|1999|w|Bp
Rocket Man|Elton John|1144863|56121010d25e75058e2cc817037ad19b|e4c994|293125|1972|w|
The Riddle|Gigi D’Agostino|61419158|994e964d837047a3fdafe9e7d38ef088|f9f9f9|b1b4b3|2000|w|eh
I Ain’t Worried|OneRepublic|1764283667|c86f870a3ea8782da239a9dd10315cdc|ecd685|b89856|2022|w|c
You Really Got Me|The Kinks|2319655705|1b596a84c146718d2848c43af4bf7a18|f2f56b|1c244f|1964|w|k
Material Girl|Madonna|723861|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d|1985|w|
We’re Not Gonna Take It|Twisted Sister|3803466302|321fb7cf825b4b4bebb3650d8537bc76|6f6e6e|0d0f0d|1984|w|mk
Rayon de soleil|William Baldé|6274857|c601da5dd3e4af3c6447a84c7507fff0|bdb36d|926630|2008|f|
When a Man Loves a Woman|Percy Sledge|727540|6c500348f898ca93711d8d854492d0d2|f4f3f4|070304|1966|w|bs
My Boo|Usher|601626|4c81883cd6884abb66cee03c49d8bbba|607080|3a302e|2004|w|s
You Can Leave Your Hat On|Joe Cocker|3104719|57e4c3c461961e77fab66662fecee013|faf9f9|22181b|1986|w|c
A Thousand Miles|Vanessa Carlton|983832|990e08407e928abdbb14db86e5563ed0|ebd9ae|802e25|2002|w|
Sway|Dean Martin|3434225|98262469896ee49a48ca9bc92a31b123|faeecc|332d29|1954|w|j
Je suis ton meilleur ami|Aladdin|668944952|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1992|f|ac
ANTIFRAGILE|LE SSERAFIM|1962896187|0f35a77d455830f16223be43a19263d8|fefefd|d1b170|2022|w|x
Last Christmas|Wham!|1036586|02a714c827c267c60b3d3d99ab4499a4|b01a25|68983d|1985|w|bN
Elles demandent|Medhy Custos|3826330551|b2e8a5e4515dde1d35b37db411e20f89|312e2d|6d768d|2006|f|z
Get Down on It|Kool & The Gang|94556154|432ebc60ba4d20887d67ef6b3cece11e|dc655a|7e322e|1981|w|dps
It Feels So Good|Sonique|3439503611|e9f7742063c48b97e42d751fc0af942e|518dd8|b0cdec|2000|w|eh
All About That Bass|Meghan Trainor|113420702|14f6b5d6ab06d3bc46b15c67c15305f1|c37279|d7c89e|2014|w|
Laisse parler les gens|Jocelyne Labylle, Cheela, Jacob Desvarieux et Passi|65004123|1822f07a585758473f8574a6a3bf35b5|4f2f11|568eca|2003|f|ztp
Je réalise|Sinik et James Blunt|15015565|be31f798437378da45c330bd1fffe25f|b4933e|5b4724|2007|f|r
La rage|Keny Arkana|615784812|5b1d9d8f0841e890a562114dfefc992f|0b0805|ae6f2a|2006|f|r
Forever Young|Alphaville|698274|3cba7135b09c8e54f36a85ab857c5dff|b25123|dfc5a8|1984|w|b
3 Daqat|Abu|417538992|415e739f966f036a9295a8450e84a08e|27192c|6d514e|2017|w|q
Your Song|Elton John|880181|dba55570a13a8be5d20e457a75091dd5|c99f49|bbb7b3|1970|w|b
Is This Love|Bob Marley|2293791|6367879e2e914efb1a5e546c7492ca0f|c1a427|232421|1978|w|ty
El mismo sol|Álvaro Soler|1096588662|d0702155624c6f35c749889fec298eac|ecf2fa|ad9988|2015|w|lt
Paradise|Coldplay|14299589|e0dd8263dfed37c50a868abbf65fd7da|b7454a|aaaaaa|2011|w|ki
Viva Forever|Spice Girls|3134163|b6f00b7fbad1047dd4fddbf00bf173ee|fefefd|ad958a|1998|w|Bb
Reine|Dadju|429974992|fb8bdd37b846a6249f59f0a9ab1d9b12|4d6c79|a3bdc3|2017|f|
The Code|Nemo|2673518242|33f3582f00f9cb421a8584da66c49730|f1f0f0|b4b0cc|2024|w|E
Lettre à France|Michel Polnareff|1117105|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1977|f|
Disco Maghreb|DJ Snake|1773107437|9f2e5bd484a4b879fe1ccdcdd57ff745|f7f64f|f6f3ec|2022|f|qe
Le dernier jour du disco|Juliette Armanet|1490343272|8a5e52d2583e2a2c5c7d3d23d13f68d5|a93726|c9a463|2021|f|d
Ces gens-là|Jacques Brel|1523343152|65c6b29ff41f64f243fe95cdffb0fd55|934a15|2e0f04|1966|f|v
Feel It Still|Portugal. The Man|371593461|c088a8e43543bd7995f40cde3c174ab3|e9ac26|9a3c1b|2017|w|i
Love Me JeJe|Tems|2762250081|4bfd7acfa6aaa14c1497f19aeb5a0536|fcfbfb|f20712|2024|w|o
Ai Se Eu Te Pego|Michel Teló|2266742737|e3c19cb3334ee3ecf382a524de21b8d1|da161b|1298b5|2012|w|lt
Être à la hauteur|Emmanuel Moire|747491442|4540f53500c941728d5d1f75ea8ac1f7|0a6bb1|f7ce0f|2005|f|C
Magnolias for Ever|Claude François|743754|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e|1977|f|dp
À la bien|Soprano|576891412|068e22b2f7fcec6fddaa78ef09161580|0a0705|6c4c31|2007|f|r
Where Are You Now|Lost Frequencies et Calum Scott|1432930542|a7fb466d3186650ced59307edcf0306f|984a25|f0b08b|2021|w|e
Jumpin’ Jack Flash|The Rolling Stones|16702522|eae6c5d63a8bb21228925ae8fbd9d1e0|07090b|ce8d6d|1968|w|k
Il est libre Max|Hervé Cristiani|6427339|ae2718fb001813dc0709e9c613d33947|9a4e0f|1fb92a|1981|f|
Let It Snow! Let It Snow! Let It Snow!|Dean Martin|4304510|60a9af08e7c9e975eed1191499526fe1|4987cd|ecedcd|1959|w|Nj
On ira tous au paradis|Michel Polnareff|1117125|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1972|f|
Cecilia|Simon et Garfunkel|13174766|6f7036f2c3632d9e1df142f1078cb5c1|8b9792|555547|1970|w|w
Sunflower|Post Malone et Swae Lee|602456552|1aa3dfe91b3e5d3bc71eca6b6e9c8d39|d81529|c7cff9|2019|w|cu
Viens voir le docteur|Doc Gynéco|3134129|d341f51cee249dafd63447c63797c000|d2d2ce|906f2f|1996|f|r
J’aime les filles|Jacques Dutronc|540429|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1967|f|
Sweet Dreams|La Bouche|13166572|c8fdde82cddf77b7a209ad5706bc02f2|040304|f9ee8f|1995|w|eh
Rockabye|Clean Bandit|134527024|c168fe238cb18692aa566791c7c6618b|569bcd|3c5989|2016|w|e
Santa Baby|Eartha Kitt|960351|aadcea1d8b154c8ea4e7d5b0bd7ccdc4|f7ecd7|af906f|1953|w|Nj
Week-end à Rome|Étienne Daho|775737962|dfd539d8ac6f69f865eedd7996058530|a88653|bbc2cb|1984|f|
Garde la pêche|Booba|369711421|7fa62027aafd910591ac2ab292fbfbf3|06090a|4b5654|2006|f|r
Levitating|Dua Lipa|1124841682|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1|2021|w|pt
The Number of the Beast|Iron Maiden|585704632|7ed7d6130119c3a0afa60499ae8e9599|2e312e|6e716e|1982|w|m
Hello|Adele|1174604652|55a45989edf6f4ed46793986d5a0b190|2b2a28|716f6a|2015|w|b
Hey Mama|Black Eyed Peas|1697351877|0e4b70f9985801a0acbcef1782bd18eb|154854|538c95|2004|w|u
Pour les hommes|Vaiana|136864438|bbfc55c19870c019149e51710843196e|489acc|0f5a98|2016|f|ac
Salió el sol|Don Omar|881482|f8966a58be5772f7fc92c3ad1de8d61b|685c4a|dcdad0|2006|w|l
Avec le temps|Léo Ferré|70335739|f16596fc9460a9be45b75103e83a35e0|ececec|adaead|1971|f|vb
Save Tonight|Eagle-Eye Cherry|15598892|a3a274790a8b242ec71692fc06cf2e4e|4e595b|bac1c2|1998|w|k
Belle|La Belle et la Bête|144445204|3985ef43787afe41dd1c17a4fab77ee6|114b70|6f8894|1992|f|ac
Un poco loco|Coco|430264232|e3c199427009ef0e293e164c7d4774e7|24266d|dc6e29|2017|f|ac
(I Can’t Help) Falling in Love with You|UB40|3129579|ba1ee8b4130e3c0e2606dfe365312dab|f5f5f3|726c6f|1993|w|y
Best of My Love|The Emotions|1026366|83f35e2f26cc3a3a9f75e727806cd92f|e9b023|734716|1977|w|dsB
Salut|Joe Dassin|1041601|ba9e2a5423fa0943f5c7fdde72a9f099|906b32|cfab50|1975|f|b
Nocif|Hamza|2150767297|2a429207ef802151317eee49a23a8bd8|b97c3d|59382f|2023|f|r
La mamma|Charles Aznavour|70094627|8bf1d77226a76ef86464094cab158461|171715|716b50|1963|f|v
Without You|Mariah Carey|2442239035|b2a19bdb85ae451374e43b57cdf723f6|dfdbd9|a8968f|1994|f|b
The Gambler|Kenny Rogers|3108438|787a807cec76f363211117727ec519fc|2d332e|917033|1978|w|w
Osez Joséphine|Alain Bashung|983903|9aa229d6245db52b6ac599d5641e8aef|ddf0bb|75956c|1991|f|g
La Madrague|Brigitte Bardot|1093562|34456d7be935799832fbfde3a2ddab9b|aed9c6|080c07|1963|f|t
Un monde parfait|Ilona Mitrecey|1906328537|6219c58156fdf99d315759a0c7da86f2|c0397d|ebc853|2005|f|ah
Les histoires d’A.|Les Rita Mitsouko|355704301|ec1c76719d70bbc90a0c26533e181c1a|fbfbfb|b1b1b1|1986|f|g
C’est carré le S|Naps|2252173537|b7b84694589f0192ee6f1f24e7421f00|ae8265|2b3633|2022|f|r
Vivir mi vida|Marc Anthony|68771815|704472d2cb6d5e71fc79f424f83d1956|969089|faf8f6|2013|w|l
She Will Be Loved|Maroon 5|1165303|39fe38574c7af3181d1e56ad7c03fce3|86151c|e88c73|2004|w|
Allô maman bobo|Alain Souchon|2246521|d7e4efc2991a5ffa61a53c42c82e26dd|fafcfc|070805|1977|f|v
Tchikita|Jul|132434634|50c3fbf871362f2fe45c9c1c4f25ce5c|152e2e|9c6041|2016|f|prt
Décalé gwada|Jessy Matador|3765178|f5a503879611e6a537b870ba1377652f|322f2c|73716c|2008|f|ozpt
Good Feeling|Flo Rida|65232772|7833d3bd55cd66c11528908dd7fe96a1|602c2a|9a8987|2012|w|u
Mary’s Boy Child – Oh My Lord|Boney M.|571386682|606f180b6b239c79978e024775825c6e|f9f9f7|ae0a12|1978|w|N
Les valses de Vienne|François Feldman|2112726|fc9b7f0a547d5bd687c427ae7acf91d8|d8a25b|d0c6ba|1990|f|
Mangez-moi ! Mangez-moi !|Billy Ze Kick et les Gamins en folie|2150058|96a79391e6d3698961fcaf7c928e27af|f9f08b|f50d32|1994|f|g
Dark Horse|Katy Perry|71645436|fe781ecd9879a82beed80f6d3e80745b|dfb68a|985f4a|2014|w|
Oye como va|Santana|15437788|6a77ec8399155071fa09c822ad68bd34|32304e|d6c9ae|1970|w|lk
Under the Bridge|Red Hot Chili Peppers|785176|e3f1bee87b1d5d1313641762f375a3fb|493e23|a22e31|1992|w|ki
Push the Button|Sugababes|2509326|81749c2d4c191fe50e8e0342c2875852|fcfcfc|2c2e2f|2005|w|B
Right Round|Flo Rida et Kesha|4162078|5b3f74432c67d166d5d69139a651c97f|a78553|5f4737|2009|w|u
Il tape sur des bambous|Philippe Lavil|1132232|43142347b1c68dd574e61864f039ddd0|2f352c|53758c|1982|f|zt
Spider|Gims et Dystinct|2781673612|846d8e6289dfa92953e7b5bcd22683b6|212121|980f10|2024|f|r
Freestyler|Bomfunk MC’s|5363024|693d6472f1c44dd5a55432acef70d193|f6d308|0e140f|2000|w|eh
Dust in the Wind|Kansas|855863|244d3ccecdf95e7117d26e2c7f3d37e0|ba7c4e|863631|1977|w|kw
You Can Call Me Al|Paul Simon|6599483|058edc4c7cf3f0beddb66abc15444bbf|e2e0de|8d8b87|1986|w|
Groovejet (If This Ain’t Love)|Spiller|3156066381|8e060e432d4480bfd8e383eec75261f9|f9f9f9|040404|2000|w|eh
You Spin Me Round (Like a Record)|Dead or Alive|1270621792|2f9a0f7acbb8726a784a0b14d8ad7c49|422c38|c58f92|1985|w|p
Essence|Wizkid et Tems|1102672222|ee712ec0084d50159ae6564de833ce12|b7b1a5|736f6c|2021|w|o
Ride|Twenty One Pilots|99976954|dbbde1014cda9b101412a8e27add0ad2|4e2e2b|8c8b8b|2016|w|
Fall|Davido|368671201|6f5e2eeac47abb6bf1bcc293125e0016|024b95|38b2fa|2017|w|o
Milord|Édith Piaf|3156607|027a79885c0c4ce70cb058c35128634b|cd3226|212121|1959|f|v
Cupid|FIFTY FIFTY|2943563441|3b6d47ed87da4116f45d0859559327c1|f7b2ad|f5f7f6|2023|w|x
Olha a explosão|MC Kevinho|909701872|344baf007c03586736c7e7f2e66083d4|e9ba25|e8b09a|2017|w|lp
Lola’s Theme|The Shapeshifters|3156196761|12d23d9263f1453d563b91980aae6b8e|1b1b19|c8c9ca|2004|w|eh
À la faveur de l’automne|Tété|614534|38deb9a862359171981ec70717b58ad1|98857b|594940|2003|f|
Flat Beat|Mr. Oizo|3748159|331d18ce92c355bc0dd5b699e063249c|f3f2ee|2d302e|1999|f|eh
Hymne à l’amour|Édith Piaf|29190691|10f0b233da7b74200375759a65c3247c|b2974d|39331d|1950|f|bv
Mon pays|Faudel|391533052|f3139177760d70de93b50b727d9ffba0|fcfaf7|d2cbaf|2006|f|q
Le pouvoir des fleurs|Laurent Voulzy|1082083|058ac7ef74e6499c05fba9b4dfd05fc0|f9efc7|5c4e4e|1992|f|
Alone|Marshmello|125244224|77a8c32224ca500eca79ba7692555970|f7f7f6|106fd0|2016|w|e
Firestone|Kygo|90726629|28a8beab24b92bcbbd1e80df83c4bd24|101232|6b3225|2015|w|e
Breaking the Law|Judas Priest|557625|89de830c50ac44b2ed8ed096e205335e|060505|534e4b|1980|w|m
La plus belle pour aller danser|Sylvie Vartan|3819673981|b0f2dc95991ab300b343f5b87c9c0057|3f95b3|de9673|1964|f|
L’opportuniste|Jacques Dutronc|540434|4b3410fb489d544ce96cf32cd768f8dc|eac8d2|2c2d2d|1968|f|p
Sobri (Notre destin)|Leslie et Amine|14896901|42909283f33f7fbd04bf342481ef8202|de8b2c|7c5a3c|2004|f|q
In the Summertime|Mungo Jerry|1164759652|91c93af41eeaaaa772bfacba74b0b072|f7ab08|daba87|1970|w|t
Could You Be Loved|Bob Marley|2542703|8d66bb5d623fed6a464415dbc744df21|f4e08f|c34139|1980|w|ty
Manu Chao|Les Wampas|2447632|936b7aaacec2a4f67f8a90d9ee5856bf|b8e647|ca2d6f|2003|f|gn
Un-Break My Heart|Toni Braxton|67163992|cb185c2e379f6539745512a323622ff9|e28848|572e26|1996|w|bs
Here I Go Again|Whitesnake|3217757|6e215392bf033c9d29090f847f64f576|cab4af|4c6db2|1987|w|mk
La dernière séance|Eddy Mitchell|923186|4337e791013ed725188b46c22de05d79|ede248|c62436|1977|f|g
Psycho|Post Malone|491446962|c000a4d39f31f3716bf3f11aa5fab080|cec80e|edebef|2018|w|u
Need You Tonight|INXS|428612492|7c9b16786333cc2ef4cd1b8984766600|b97e58|514035|1988|w|k
SOLO|JENNIE|583712262|451f56b08cb5a5e5223671fb8204473f|0f1612|4f6b56|2018|w|x
Caroline|MC Solaar|1421656882|acbadc3eaf25a56c0cd3427a26f8e7a4|1d7c65|261c1c|1992|f|r
Don’t Let Go (Love)|En Vogue|772257|088a17bc9f452a4440e803f2fd40a209|06090f|97a6aa|1997|w|Bs
No Stress|Laurent Wolf|1382734172|d726208d12d4fefa1a38d4d9243a3182|3ee9d3|8fa0f4|2008|f|e
Débranche !|France Gall|61397209|67ac8a9aa573b1d762aeb29b8ad9952b|f9f9f9|b0b0b0|1984|f|p
Stay With Me|Sam Smith|111780376|231c66c0ed260c708163eff3bb8458da|232322|6c6d68|2014|w|
Le Sens de la vie|TAL|62033176|b1688f2f67dc1885aab36079aaa0d73d|c61f1e|0d3a45|2012|f|
Jump|Kris Kross|1056838|d58e99c2e63f2d62c13e0e097036da3c|d88d75|312c2d|1992|w|u
Dur dur d’être bébé !|Jordy|3068705921|7337c38e10574e8e7327abdbaee32b32|f6d4a9|ba7d51|1992|f|e
Quit Playing Games (With My Heart)|Backstreet Boys|4274199|4b5aee6dcf462365a328d9dd8c97bd4b|934431|150c13|1997|w|Bb
I Don’t Care|Ed Sheeran et Justin Bieber|678017492|45a1c033dabe1e25689db3f8c9624042|e0e0e0|6d6d6d|2019|w|
Disco Inferno|The Trammps|126844977|b14df711426ea4dfe60c6cab2df0c5e2|ee5c2c|33b565|1977|w|dp
Fortunate Son|Creedence Clearwater Revival|96466138|7ada3abad33c88c4cb2354623b4f4700|322e21|d9d4c6|1969|w|k
Purple Haze|Jimi Hendrix|4952885|021ddfb48a222859aa12da805116ca8d|501826|b08e6f|1967|w|k
Ain’t Your Mama|Jennifer Lopez|122450802|ad148abf988309facb40399ba4a54cec|ede4d4|eb5c4e|2016|w|es
Réflexion|Mulan|85268732|8ad5a3b9a3d847b7e40d6b76b17076a4|ce1823|2f160e|1998|f|ac
Je suis venu te dire que je m’en vais|Serge Gainsbourg|89077407|bf404f557b3b833e25367e26bb7248c7|d51570|2e3133|1973|f|v
Tostaky|Noir Désir|1090084|3f9cfbb5bd268b2145b5ad8ab2380db4|0a0e0e|6a7054|1992|f|g
Je t’aimais, je t’aime, je t’aimerai|Francis Cabrel|72066529|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1|1994|f|b
Kernkraft 400|Zombie Nation|10265111|4f3e398e2f42b28ac1ec8d9d598dd923|f9f9f9|312d2c|2000|w|eh
The Way I Are|Timbaland et Keri Hilson|4685514|016ad07cfa4af4432d766abc25c9ee8c|bf2e1d|cce1d5|2007|w|u
Say You’ll Be There|Spice Girls|3133739|18c4f2d9608910a2b8eb1835052e895b|fefefe|cfb2af|1996|w|Bp
Encore un soir|Céline Dion|130855172|cf58cd38712048fcb112c6d56d8452bb|e4e2dc|343330|2016|f|
Ça ira mon amour|Rod Janois|71349031|c83b995562a3b7679d5664030c882c53|97c7e5|ebf2f8|2012|f|C
Stronger|Kanye West|630827242|8c6578a2099561992fb7544e6826f767|8c347d|c97668|2007|w|u
Noir c’est noir|Johnny Hallyday|922605|254165fd629666b60f45a324b890028f|2c302c|6d726b|1966|f|p
Ça c’est vraiment toi|Téléphone|3256027|aac2d20da0a381b6f3ad4289da140fbd|689bcc|dbcc16|1982|f|g
Coco Jamboo|Mr. President|3843390581|6dbbea4e3a10a91717e4ab0f45914d62|d6b214|d35325|1996|w|eht
Sur la route de Memphis|Eddy Mitchell|2501182|ea4422f1e9723eebbc3708d754fc5540|7ab56e|e0e0e0|1976|f|gw
Unavailable|Davido et Musa Keys|2182407327|89d5885fe38a406504224ed98c1ab605|0c0a0d|11504f|2023|w|o
Trop beau|Lomepal|583177742|a3fe9416859bed917f91aaa720aab1a5|7dd9ca|1fa2bb|2018|f|r
Les bourgeois|Jacques Brel|70780735|a7ba2afc06460877b154f134d5ee2b44|e3ddd9|32312e|1962|f|v
Knockin’ on Heaven’s Door|Guns N’ Roses|505510232|c32f893b8670d5a3d9b1e70078bbc8fa|1494cf|2a3392|1991|w|bkm
What Is Love?|TWICE|1255932992|8394772e6cfaecf21b3ffae7a4e149b0|faf3f7|88d1d6|2018|w|x
Qui saura|Mike Brant|3130521|45f50c39ea94b57b43c7c447a6da79e6|212121|a49f7d|1972|f|
Brigadier Sabari|Alpha Blondy|93242014|ea09e29c6ae82beceef16cc4c604e02e|4b8a34|f2d111|1982|f|y
Pony|Ginuwine|82524066|38c0c017547d988dd1caa76250927641|282e2e|616265|1996|w|s
Ride wit Me|Nelly|7292333|f3649b61f5418db4c51c726beac9964e|f5f3f1|070706|2001|w|u
Beds Are Burning|Midnight Oil|13158212|b3c13f6fddafdab5e9325888ba565e02|d4873d|532b23|1988|w|k
Gentleman|PSY|2124683037|e18ed100661f7bd2e0eddfe2b9e722a2|303030|2cfad9|2013|w|xp
A Sky Full of Stars|Coldplay|78129603|b8caede4e53ed433a2566d9fec29d638|28292c|8d8e90|2014|w|k
Bad Habits|Ed Sheeran|1409072752|63af28b4e046c59293eaf313be13f8f7|da1816|790c0d|2021|w|
Permission to Dance|BTS|1576170592|3d08ed8d5c39bdef49a686b5e3d2613f|fc6b03|fbe905|2021|w|x
Red Red Wine|UB40|3125744|67649d26b73794c3f2ad26be81a7b343|186bb0|d22734|1983|w|ty
Nour El Ein|Amr Diab|80714152|d7deaab6f6802b8d00d2cea6f64319f7|d1cad3|111515|1996|w|q
Ain’t No Mountain High Enough|Marvin Gaye et Tammi Terrell|646327092|7beb28379235585e5c8376d11776479f|e9b921|253b8a|1967|w|s
I Don’t Want to Wait|Paula Cole|3667834|d9412e853100e775c5fba25ae86e990c|0e0e09|69568f|1998|w|S
These Boots Are Made for Walkin’|Nancy Sinatra|71323824|5c3242cc98cf23a2f434d229c29a4fc6|632e27|d8924a|1966|w|
Bouge de là|MC Solaar|1410517042|acbadc3eaf25a56c0cd3427a26f8e7a4|060405|929191|1991|f|r
Chez Laurette|Michel Delpech|2232685|383a087d7e5812cd69ec0b503b75a48c|cddf3b|a5872b|1965|f|
DNA|BTS|1783253597|ff2321f46527178fcbe09b5164450c39|020202|d2d2d2|2017|w|x
Boombastic|Shaggy|73323486|71828a0418fca038185f4bc6d20b3f2c|ebac37|8e6640|1995|w|ty
Je me suis fait tout petit|Georges Brassens|1125795|ecb22acdcbf3a84c1fc95e61aed111e0|936d51|f7c575|1956|f|v
A Little Less Conversation|Elvis Presley|404045132|d967cd9b193020c408dd9edf45bd3acb|c2c8c9|5a5e5f|1968|w|k
Commas|Ayra Starr|2816368232|d096ea1c1019d1af67c0a2e434890e1e|cf5031|702b08|2024|w|o
Locked Away|R. City|102671422|78cd793d988ab34cfaac4ba5220bad9e|1c2724|99875d|2015|w|eks
Ma gueule|Johnny Hallyday|4246272|4514e508e0d435190cc5c82c78ceec93|090909|916950|1979|f|pg
Le rital|Claude Barzotti|3750797642|0346d545b6f25c5071f294fc9914f649|0e3e3a|d1a471|1983|f|d
Buddy Holly|Weezer|2542117|638ad930e4f20376e8a2851d9c41be00|039bd0|cbafb4|1994|w|i
Thunderclouds|LSD|539082112|cff4b1cb06e265b6a075cd7c5966dfc2|bdbe13|3eadec|2018|w|
Rock Your Baby|George McCrae|124563036|6b79dcaf49faaf0ba1ae1e0ee9575828|d7e6db|4a4f52|1974|w|d
Mr. Brightside|The Killers|71955234|727528cdf2e2a99d397e872fe2bd856e|2e2e2e|595959|2005|w|kpi
Macho Man|Village People|3807492342|656c0d8aa3bde8ef03d21bca4a248423|cf2b34|2c0d0d|1978|w|dp
Thinking Out Loud|Ed Sheeran|79875064|b1d763da698c38bde6a526c8220ca0ea|1ccb56|157534|2014|w|b
Hard Rock Hallelujah|Lordi|562246|13de4499ebdda5cd1f49d6328c46cbac|0a0806|f5efd3|2006|w|Em
Save Your Tears|The Weeknd|908604632|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d|2021|w|s
Tshwala Bam|TitoM et Yuppe|2792090862|04a3890df3db451da1b4dea992f59ab2|903637|322b2a|2024|w|o
Manureva|Alain Chamfort|3567948341|a566b48e6c2e184260a6489afcfdfc73|869387|e26d86|1979|f|d
Corazón partío|Alejandro Sanz|14496771|cc05df2715e6b572f85ccb0d807e0e42|d0d0cf|0f0c0c|1997|w|l
Promises|Calvin Harris|542335432|0462e8724b04151a5d347b0b06579272|d58c7f|81564f|2018|w|e
It’s Gonna Be Me|*NSYNC|632488|01fdca2ecf54d678ff005162b5b6cc92|cf6e34|cacdb6|2000|w|B
Ceux qu’on était|Pierre Garnier|2642921822|baa90f22946e96de73fa5c493dce7b98|cbd6df|8f8884|2024|f|
The Lion Sleeps Tonight|The Tokens|13157911|a2ca01b701a7721246b5e5af83de2a76|45392d|d2b52d|1961|w|p
More Than a Feeling|Boston|84340025|7e09ecb0a9944d65cc3902d60c0677f6|c4412b|45a8b8|1976|w|k
Aux sombres héros de l’amer|Noir Désir|86400933|3765beab13beb2b61304fe9fbefa8ebb|968854|171614|1989|f|g
Have You Ever Seen the Rain|Creedence Clearwater Revival|86391911|2662bc3d67ae7c0b2c737a881683b55e|402213|e7bc94|1971|w|kw
I Can See Clearly Now|Jimmy Cliff|830196|a44cfa1bba8393056c6c61b853ecbd68|d79136|895030|1994|w|cy
Everything|Michael Bublé|680660|1bb7630219206f20050fb7e7f46b23c1|130d0d|b8c7cd|2007|w|j
Elle me contrôle|M. Pokora|3140433441|6e25e34232d2eabf138dd09ba4bee997|1165ab|bf7f13|2004|f|s
Live While We’re Young|One Direction|61644195|d1458579e53353f4278f2e77ffc75b3b|bac4cf|922b33|2012|w|B
Douce France|Charles Trenet|413669852|a9cf041400807e0d65a2ecb9c292c209|e0e0e0|8f8a8a|1947|f|vj
Didi|Khaled|515038072|e28d75ea1f645fe0cc6b69e741ee5756|d8d7d3|0a0908|1992|f|qp
Part-Time Lover|Stevie Wonder|24967291|df498fc2f67f2ea6411e5429e2dcce5f|434290|d6649a|1985|w|s
FLOWER|JISOO|2217204137|5e6981118f6989518b0c2b814d3271c5|063304|6b0d07|2023|w|x
Mamy Blue|Nicoletta|1124793|4f5172e0b45f16c4b20f456e18d565eb|32312f|706e68|1971|f|
Georgia on My Mind|Ray Charles|136308028|0080b664e4bc65b156d7aa38bc78d2ee|4897d5|11182c|1960|w|js
Le chat|Pow woW|2149985|68c89f5157a2366279c20f5b6aba5568|f0ee69|af9133|1992|f|
Pata Pata|Miriam Makeba|103006776|a0fa4bcd8589e20fc51ffc4651c395fc|6d948c|ea856a|1967|w|o
Ordinary|Alex Warren|3210709941|f4246416b5e3e71a35adf1e2cbe98bfb|f7ddb9|b7805d|2025|w|
Heigh-Ho|Blanche-Neige|3275733491|19279c7db4913fce5a0d12fbbd040af0|2f2c14|916c2f|1938|f|ac
Golden|Huntr/x|3412534581|e54bda0628749119f7a9a05b71b40283|a6abd9|962351|2025|w|cax
Listen to Your Heart|DHT|591785102|7f41b09aaceecb133ca390ebe0afe93e|060607|2e728a|2005|w|eh
Heat Waves|Glass Animals|1040154662|04ea51c6eb90a6208f2e47da861cf1a5|eb45ba|d3c2f9|2021|w|i
I Wanna Rock|Twisted Sister|3803466332|321fb7cf825b4b4bebb3650d8537bc76|6f6e6e|0d0f0d|1984|w|m
Unholy|Sam Smith et Kim Petras|1905751117|bd454eaa5398663a32af7fca8633b245|504e49|bbb5af|2022|w|
Free Mind|Tems|1083700452|53e9db9663c87b34723c17bcf9c2a8e8|b46b2a|e5b567|2022|w|o
Set Fire to the Rain|Adele|1174603032|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2012|w|
Besoin d’amour|France Gall|61397420|9a238770cb099f99759153583ec160f7|efae53|fcfcfa|1979|f|C
Moi j’ai pas|Soprano|576891362|068e22b2f7fcec6fddaa78ef09161580|cba731|6e4929|2007|f|r
Madeleine|Jacques Brel|70780736|a7ba2afc06460877b154f134d5ee2b44|e3ddd9|32312e|1962|f|v
Sweater Weather|The Neighbourhood|66506871|6f55ff3cc5c478510c948024e95cf8d6|b5b5b5|6f6f6f|2013|w|ki
Rain and Tears|Aphrodite’s Child|1168596|67470349b78e4ee29826c4963f8e8dd7|0c0e0e|eed1b3|1968|w|b
We Don’t Talk Anymore|Charlie Puth et Selena Gomez|135971346|bde6236807d97b6980d1660ea85a0872|7d6d47|eeb480|2016|w|
Let’s Twist Again|Chubby Checker|64638141|b2bc48aaded398362e4d667cb4488ad7|d8d7d1|750711|1961|w|p
Meet Me Halfway|The Black Eyed Peas|4284028|d024eaf6914249ee8a16acc002352b4b|9d9f27|1f1f24|2009|w|
Le gorille|Georges Brassens|14396302|a30603d4d82aa5228aca7c107a2aeba7|71502f|d0ab74|1952|f|v
Moulaga|Heuss l’Enfoiré et Jul|828076942|bab40e9924a7f59b61adc32aca991562|bb9bb6|b1e9d7|2020|f|r
La cintura|Álvaro Soler|675340022|6804d8752e26632d1422fc18da0b40f6|f09837|cae4d2|2018|w|lt
The Show Must Go On|Queen|4092326741|9a3d400b9397879df564df1d0a66c69a|062e41|b39443|1991|w|k
Ma plus belle histoire d’amour|Barbara|61033399|bc5e40b18bc5bcf6ba0fbcc6389ed93a|ededed|4f4f4f|1967|f|vb
Sweet but Psycho|Ava Max|539562302|27b9039fed11398a5a3034129656f8fa|961724|db647c|2019|w|
Christine|Christine and the Queens|441137172|d9fcaf9ab19436cce27af945d86eea98|0a1438|b9b3a4|2014|f|
Sing It Back|Moloko|3802727942|f4b02730a1d752dcb30f672bb6ff8f27|4a8c88|f7f0ec|1999|w|eh
Smoke on the Water|Deep Purple|14619515|d596a3cb82b9200b0781a02ba4f086bb|7f89aa|463c54|1973|w|m
Padam… padam…|Édith Piaf|58837701|707d3d1e231c8caed4506f10ddfb795c|50332a|8d6b53|1951|f|v
D.A.N.C.E.|Justice|10284909|d779ba5bc3bb32475a78909d97cf8964|360c36|a8853c|2007|f|e
Encore une fois|Sash!|133204792|0f129de47fc2e4e3f9ec9ba385459e32|020609|064e6c|1997|w|eh
Take Me Out|Franz Ferdinand|4315684|f274cdbda80d97a785e001848378dd29|d89215|f9f1c7|2004|w|i
Mon frère|Daniel Lévi et Ahmed Mouici|3599770032|75b1aae678e8a3493c240731b1f04a96|0b66b3|02274f|2000|f|C
Pilé|Mauvais Djo|4020979891|b6364dcbe3436b723aa844aff15768f3|843220|244183|2025|f|rp
The Feels|TWICE|1533348982|39443bfe03b4e82da2a4f35ae423cace|94afc9|516776|2021|w|x
Pocahontas|PLK|3862146511|da047273c9d96904ebb7d2585fcb5021|b6946d|cbe3e2|2024|f|r
Ace of Spades|Motörhead|3803071362|95961cbe60b950ea9e96bf6ecf6d3cc8|090909|4d4d4d|1980|w|m
I Like It|Cardi B, Bad Bunny et J Balvin|482986842|9617334140532d2a13584042f38e67fa|126c89|c3b71d|2018|w|lu
Tu verras|Claude Nougaro|1101614|d4a34113a8b04da499926e25c13a9322|e9eae6|2e302d|1978|f|vj
Jeune demoiselle|Diam’s|3437122|9846f37dbbee4fe65ee6bdd3fa6021d9|bd80a7|e2dfdf|2006|f|r
Like Crazy|Jimin|2203061907|b9b40708dc92c1116ceaa1efa7d1c688|928e8b|d0d0cc|2023|w|x
Montero (Call Me by Your Name)|Lil Nas X|1283264142|fc939e4030254f80bd90b616f2a1d0a6|3b6196|85684f|2021|w|
Burn|Usher|13783453|b89c20012cccb051c8a4e04d98386f95|090808|4f372a|2004|w|sb
Give Me the Night|George Benson|5094396|f5ba2db8882ce303eccd3407620a82f1|c7b02c|4d756c|1980|w|dp
That Don’t Impress Me Much|Shania Twain|731732422|f8d3b60f0f8bd40daa41935b21896d96|2a1a12|7b8496|1999|w|w
Bella ciao|Naestro, Maître Gims, Vitaa, Dadju et Slimane|571858272|e548f37effabe86ee07ac27594bf3a18|786d0f|939170|2018|f|ct
GoldenEye|Tina Turner|3147390|42116761471d6cf128abc7abf4b7870d|100d11|f3f5f7|1995|w|c
Le petit pain au chocolat|Joe Dassin|561696|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1969|f|
Les uns contre les autres|Fabienne Thibeault|789203132|5d55824e52e5173826f7e586e3b585e8|5296c8|b0d2e9|1978|f|C
Message in a Bottle|The Police|2525861|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1979|w|
Coller la petite|Franko|114338794|248f15ac429f269f49bd20ad36f5d801|f4f3f2|ead090|2015|f|op
The Magic Key|One-T|3026450|9cfb5cd0988bea84e0d30782865e48c7|e0e0e0|8a898e|2003|f|e
Zobi la mouche|Les Négresses Vertes|355635601|04dc29a19eaba8a7c1903d2c8737c27e|f0d714|4d332c|1988|f|g
Holiday|Madonna|723836|329c772be6103678d4c53c43d293cd51|8bb8d5|86580d|1984|w|dp
Beyond the Sea|Bobby Darin|3613860|6a4040375ba6ded7b305b9f189053b29|f10304|320303|1960|w|j
Lola|Superbus|3198384621|7b12f5b587d554e76efffe770b19aeae|8a6845|e95c89|2006|f|g
Argent trop cher|Téléphone|3135721|d86ac07c262af1932552f0ead253a974|e6b32d|2b1711|1980|f|g
Bailando|Paradisio|6737110|3d336bb0861a41d6260eae8dcbb484cb|ce236e|9acaec|1996|w|elth
Viens, viens|Marie Laforêt|903701772|9bf8b287820e773aef92a02938d0433c|d28d2a|4d3110|1973|f|b
Get Ur Freak On|Missy Elliott|671140|d506a6d8b28483240daee6f379fd866c|5197b0|375564|2001|w|su
Womanizer|Britney Spears|82199332|16d60157d51a9e21ffac61b50a7d02d0|b12f26|bca376|2008|w|
Göttingen|Barbara|916049|d23a93e3426e64d5e335d1636d647c21|eff8f4|060b0b|1965|f|v
California Gurls|Katy Perry et Snoop Dogg|17135110|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e|2010|w|t
On the Road Again|Willie Nelson|72789516|80fa01d3413aae01bccb6e312b63989a|4e312a|b36a50|1980|w|w
Work|Rihanna et Drake|118190298|4fc5f387624c25de0ec96b4719e3a36d|d51f25|75181a|2016|w|y
Step by Step|New Kids on the Block|1065849|be1b527d163a8ff24038978fc055f423|f5f5ee|d16f73|1990|w|B
Laisse béton|Renaud|2518028|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1977|f|v
I Feel for You|Chaka Khan|685227|1b35699645d63299c0979e679d7f4ee2|fcfcfb|4a3130|1984|w|sd
Mood|24kGoldn et Iann Dior|1283264632|2bc3ee63eaf3e5515a100a4a13a64d1d|c89753|7c5732|2020|w|u
Nantes|Barbara|61794384|896944fa325488bc2cf479566713f6fa|28261b|6c6559|1964|f|v
If You Leave Me Now|Chicago|3616306|9fb83435f0d9bfee9397100320c59cfc|765b3f|a8a57c|1976|w|bk
Shackles (Praise You)|Mary Mary|626167|00ce09d9b4267630242eb0063a10f3ee|ad7152|d2ac91|2000|w|s
Lost on You|LP|3785938712|1820858941ca95542f36c3dac0f134f9|edead3|8d897b|2016|w|i
Soul Man|Sam & Dave|3923661|5959ea79c7d88858102ce2234b37ee60|110c0d|a5af10|1967|w|s
Whoopty|CJ|1133171992|4c342fe09156a670a01d3e30d5d95f03|d9bf16|a61110|2020|w|u
Ki dit mié|Magic System|4052857061|fbe803df194e14eac32328231dbf966f|0d1010|b4a989|2007|f|op
J’entends siffler le train|Richard Anthony|2052657|7e75ade4324a800368af512db97fd561|db161e|670c0e|1962|f|
Who Are You|The Who|540165792|2eb414b06ebd9f8e8b397578283fb165|2f3232|6f6f6d|1978|w|Sk
J’oublie tout|Jul|75867418|4b706cb4bc491163765f1daf29ce74ac|b3ad9b|4f4c44|2014|f|r
La belle vie|Sacha Distel|91943970|d56619884a7f0784ed0daca475dab324|090b11|4a576d|1964|f|j
Nothing Breaks Like a Heart|Mark Ronson|595074062|910c324a41631bfd1a6e126d6646e2c7|be787d|695859|2019|w|e
Les amoureux des bancs publics|Georges Brassens|515826692|925c07f346632e4c39acf46169d47fa9|fafafa|909091|1954|f|v
Yellow|Coldplay|3128096|970dce98eeea6729244c0ae71707a83d|cc7c14|212121|2000|w|ki
Sunshine Reggae|Laid Back|3528853|77114ca16176adbf8b5c5f5b2f02dd71|c52829|f48c2a|1983|w|yt
Smack That|Akon|979041|bc4d98904d61661cc6d7dd53745340d0|f1d476|91653c|2006|w|u
Wasted Love|JJ|3241286841|c507f35150b2190b6108e6a7a62f6019|0f1214|4c5054|2025|w|E
Respire encore|Clara Luciani|1366461822|70bac812a0e9b7cf1d724d95d37ab490|0b4d74|6f8eaa|2022|f|
Cuba|Gibson Brothers|13025896|8a7052c30e7d51a1928fcb467ab0c1ce|f1c703|95a805|1979|w|dl
L’autre Finistère|Les Innocents|355615171|c535ea2856f5dc47030c9ef4c8e2fff9|ebbb39|b55128|1992|f|g
Les feuilles mortes|Yves Montand|1323202|b8fc014e162e0b09a28231ff33474466|080405|f7f7f9|1949|f|vj
À la folie|Juliette Armanet|455225312|62ebdf5e733890c90025df6e6b37efe1|bad4eb|351f16|2017|f|
Ma France|Jean Ferrat|96461752|4fa8c60a4d7c26230a009a2241f52e86|0a0505|483634|1969|f|v
Mon coeur, mon amour|Anaïs|1087766|45ab288416fab6e4b958560372de3970|f6eacb|bf7964|2006|f|
No Woman, No Cry|Bob Marley|1583148|5db36bd3cc7b31adae35d856cd66f23e|0a0c0a|f2d292|1975|w|y
Only Girl (In the World)|Rihanna|13529563|3a12c64bb52a167944783878ffe41f02|b42271|e37a83|2010|w|
Liberta|Pep’s|1066626492|48425b73f6b7ebdfe22ef1e77839fff1|387690|82e965|2009|f|
Spice Up Your Life|Spice Girls|3134155|b6f00b7fbad1047dd4fddbf00bf173ee|fefefd|ad958a|1997|w|Bp
Whole Lotta Love|Led Zeppelin|78671026|a5fdd04471cb7d6ec8a663621bdd9bee|91a4c3|466b94|1969|w|km
Ma liberté|Serge Reggiani|755346412|424ae3651c70aa2aa4e113842e93c32a|b1b1ad|33322e|1967|f|v
Ma Baker|Boney M.|1049893|5b95e4fc13571a55f02478665f3e2ec9|d67959|d9a8b7|1977|w|dp
Woke Up This Morning|Alabama 3|2629600512|cc2311884d8e97859747d7c199940248|0a0b0d|4d4d4d|1997|w|S
Tusa|Karol G et Nicki Minaj|796342592|7f4412829dda081518fcad597601c778|b888aa|8a4e66|2019|w|l
God Save the Queen|Sex Pistols|60742395|42ab5029f0ec4836aa1516b573add4a1|fdee2d|f90e73|1977|w|n
Uprising|Muse|4195713|79845461299661387ade37f8e34d643c|d88529|9d3d27|2009|w|ki
Fight for Your Right|Beastie Boys|1085495|aa589618a8503edacfa8e341b1ef485c|efead2|b1aa97|1987|w|uk
DJ Got Us Fallin’ In Love|Usher|15597245|b5df072f3a995bb40c2f78f6c3e0fac7|b83a66|d5acb9|2010|w|s
Ya Lili|Balti|2710539762|4739eecb14efd9d81dac9c1c107830bb|0c0a08|f8f9f4|2017|w|q
Non, je ne regrette rien|Édith Piaf|3156614|027a79885c0c4ce70cb058c35128634b|832e27|212121|1960|f|v
Somethin’ Stupid|Robbie Williams et Nicole Kidman|3099826|bc3932ba0d53c0c62d1a0b499f24d941|322a2d|706b6a|2001|w|jb
In the Air Tonight|Phil Collins|134036212|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1981|w|k
Europapa|Joost|2668763592|8deddeee1f7825e8e979b01348567c66|cee8ea|6896ad|2024|w|Ee
Soirée disco|Boris|2702363|34da7b43e70eaba610a0200963eb9b44|212178|e0d416|1996|f|eh
LALISA|LISA|1490386722|f36f5bc21311eb4844f301e36b4cfb3b|2f2f2e|909090|2021|w|x
Girls Like You|Maroon 5 et Cardi B|511045842|32e94f2fc473eeaeaad88149074c534d|56e3ee|b6b9ba|2018|w|
Chanson pour l’Auvergnat|Georges Brassens|4550574|3e8cb04ceede4dbe47862257853efe96|d4d5c8|101110|1955|f|v
Mr. Vain|Culture Beat|29794781|a652433c79217dc6e885cfa28428f174|c97b2b|332d4d|1993|w|eph
Padam Padam|Kylie Minogue|3788156152|69381991ab002c0184150df1ab23cc29|f60707|f18f32|2023|w|p
MMMBop|Hanson|88685889|394c44c400a9786a9582a7fed308622e|d9c516|df6421|1997|w|B
C’est bon pour le moral|La Compagnie Créole|13025822|077f74dfe366c98b402a09a3a414203f|f8f6f7|302d2d|1983|f|zp
Complicated|Avril Lavigne|15587465|1130d6301d5e87976279ea2f706fcc26|2f2228|8a6556|2002|w|n
California|Phantom Planet|624206|1c97ed4c7cae9dc158389c2be62e3087|f0f0ee|524e4d|2004|w|Sk
L’horloge tourne|Mickaël Miro|1355390072|359dfa3b6363a639808e3952e3104877|911050|155d97|2011|f|
On the Ground|ROSÉ|1272979642|811dc5c04a244645104ab62953b8b88b|998ab6|d3cbed|2021|w|x
T’en va pas|Elsa|6915000|5e7b70fec36bffee5c6ea4158d84f85f|cf925d|4e4136|1987|f|
Le jazz et la java|Claude Nougaro|1101582|d4a34113a8b04da499926e25c13a9322|e9eae6|2e302d|1962|f|j
Chante|Les Forbans|3155637511|1bff20b2b5d707b476eaa63a1ea5b863|5193c5|ad113b|1982|f|
Conga|Gloria Estefan|1016626|f917e00feedf8c0e31b9be58fad43393|363127|766754|1986|w|lp
À ma place|Axel Bauer|922213|4bb05d1f18c71b5feef63fa43be02098|da1d21|dcc531|2001|f|g
Fantastic Baby|BIGBANG|45616751|b5c6bd624adc5e3a686a159d2a73ef77|fafafa|b9b9b9|2012|w|x
(Sittin’ On) The Dock of the Bay|Otis Redding|495824392|539e2e0041a338e69e2aa4b3469470f7|1492cb|23292d|1968|w|s
Go Your Own Way|Fleetwood Mac|63480990|9732751ce91d786dcf30069853697078|f9f3c7|212526|1976|w|k
She Loves You|The Beatles|116348596|c65b3bd84e81056e060be144381c06c8|e31b13|fdda05|1963|w|k
Good Vibrations|The Beach Boys|3091992|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1966|w|kt
Mathilde|Jacques Brel|137676459|1b9fe8cafcf7f10df7abb56662644b48|6d4d33|ad8757|1964|f|v
Una storia importante|Eros Ramazzotti|1046670|537cda30c72562aa62c815982e62f7ea|c33f34|3f3335|1985|w|b
Le petit bonhomme en mousse|Patrick Sébastien|2186142|d47fd14d2553105c6f4642ea7df5e91f|f8fbfa|070c0c|2000|f|p
Roule|Soprano|576857922|6654fc4964106a5e535f68aa8616f852|14bacf|78e0e9|2017|f|r
Informer|Snow|3884974|0996a0671d5398ebd0b2443f9ea8ce9e|c84c17|0e0908|1993|w|y
Long Train Runnin’|The Doobie Brothers|3616544|74b91372c66dbd964477b92cacca31f4|7aaae0|4f719c|1973|w|k
Casser la voix|Patrick Bruel|600876|f4b4e3c7fc96ffeda628a3ace2c86f84|afaeae|727071|1990|f|p
Woman|Doja Cat|1410738042|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833|2021|w|
Parisien du nord|Cheb Mami|3088070|af5a39f2ffeeb7e3fdf96e068914512f|050407|314972|1999|f|qr
Walk This Way|Run-DMC et Aerosmith|994702|6d818c116450680a05bf66d5cc146e6f|7c6e46|3e2e28|1986|w|u
Walk This Way|Aerosmith|2061077777|0452f403863e9c216eff7e975da2c765|d3a255|935f40|1977|w|k
Boogie Oogie Oogie|A Taste of Honey|13530467|a0fe6a14a4ce1b842aa0782845a9eb5e|e9d2b9|100b12|1978|w|d
Stan|Eminem|1109730|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2000|w|u
FANCY|TWICE|1255927852|d7ca4b5a8a53295096302ffa8f39ccdb|f3ae93|502a3a|2019|w|x
Hey Jude|The Beatles|116348632|c65b3bd84e81056e060be144381c06c8|d91e16|e8ce19|1968|w|bk
Intergalactic|Beastie Boys|4013664|7fa82a968ce539bef38a45bcf82a23c6|f6d24e|050608|1998|w|u
I Want It That Way|Backstreet Boys|13141170|d61eaad8f321ea876a5f5c7219aae892|b2d1dc|6a90a0|1999|w|B
Le poinçonneur des Lilas|Serge Gainsbourg|14405450|7966c97fb4954daa21cce3aa30dfa446|06070a|4f4f50|1959|f|v
L’assasymphonie|Mozart, l’opéra rock|3664988|95909e24bb21a434282a483766ef64b5|23201f|70696b|2009|f|gC
Un garçon pas comme les autres (Ziggy)|Fabienne Thibeault|789203052|5d55824e52e5173826f7e586e3b585e8|5296c8|b0d2e9|1978|f|C
Wanna Be Startin’ Somethin’|Michael Jackson|831216|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1|1982|w|pd
Euphoria|Loreen|67466760|cd8e405707563c544755157e0b608604|0e0a32|6c5452|2012|w|Ee
C’est chelou|Zaho|2243981367|b22c8631c2c39d4d3b7f70ef90ebafae|998b5f|5a4d39|2008|f|
Raindrops Keep Fallin’ on My Head|B.J. Thomas|108312866|c3b9d23f3ff28b6a7cab2048b3ef5269|050509|f3f9f8|1969|w|c
Replay|Iyaz|6276158|6b093d7c306d5b0b7dec96167f490b1a|b38143|e3bf98|2009|w|
Buga|Kizz Daniel et Tekno|1733702987|2ed4231dd65e7727d82ba06f7d05e44f|2e0d0a|b22c4f|2022|w|o
Hier encore|Charles Aznavour|89311277|5a5023b673b3ae0517ead79dbd648753|b77c53|e4d3a7|1964|f|bv
Happy Days|Pratt & McClain|758527|49357e75197192de8685cb014f466a8f|b24933|f8e6ac|1976|w|S
Ça va ça vient|Vitaa et Slimane|698843302|947abdfad4ac5a9cd671e8c2057fcd00|1a2229|69564c|2019|f|
Vive le douanier Rousseau|La Compagnie Créole|13025823|077f74dfe366c98b402a09a3a414203f|f8f6f7|302d2d|1983|f|zp
Let Me Blow Ya Mind|Eve|1089861|e6fbd16f5088fc0d10f88b4bcd498002|db1617|6b0b0b|2001|f|u
Y’a d’la joie|Charles Trenet|417196532|5672e3e1b17b00afa310b2819a7cf266|fbf9f4|edab50|1938|f|vj
Iris|Goo Goo Dolls|4290138|fb8ad0c24c1a3fef50c7ec20f157923b|a8ced6|788c9e|1999|w|bc
Nathalie|Gilbert Bécaud|3105016|99636bd2b30ad42b4a71194b2efb95e3|a59d7e|212121|1964|f|
As If It’s Your Last|BLACKPINK|1385134982|74a2201f783bc86494ed8a3743acf5d9|d54970|d64ccb|2017|w|x
Les Rois mages|Sheila|739619|7e07c593ffb04f217a95f6de0e11d94f|15d9d9|1a5959|1971|f|
Delilah|Tom Jones|525870002|af06c76f4ef204cdfee1e35d136e2919|fcfcfc|2d4653|1968|w|p
Jolene|Dolly Parton|114422238|d47fc7a27a0d40cc2a8c119ed2bc53b7|f6efa7|936443|1973|w|w
Ou lé|Kassav’|135944326|a4e940f46e02866fb68f0f2e3b4ed5b4|ebcd08|faf7f4|1989|f|z
Que je t’aime|Johnny Hallyday|14113667|d2981a54a1c573fc1f3e393da9a7e511|8b8a86|454f52|1969|f|b
Le plat pays|Jacques Brel|70780737|a7ba2afc06460877b154f134d5ee2b44|e3ddd9|32312e|1962|f|v
The Sound of Silence|Simon and Garfunkel|612001|ab429b034494ab630e9af6a8f5ac395c|271b2f|d98c76|1965|w|cw
Put Your Hands Up for Detroit|Fedde Le Grand|1134280742|5440a682a9c5581621506049f29ce72b|f7f7f9|f32b3a|2006|w|eh
Daddy DJ|Daddy DJ|3477676331|67aa07785540ab0ce4f581f6d68088f2|0f5d9d|5e9ac2|2000|f|eh
Nel blu dipinto di blu|Domenico Modugno|10180259|77156fde0f210d5e6aecc0e97e04ac5b|fbfcfc|73b18c|1958|w|E
Freedom! ’90|George Michael|10392088|4c9fd7e1257024bff5be2a795fc7e5ca|d9b091|7d5043|1991|w|
Évidemment|La Zarra|2157829607|47d54c90cd6df02048c68c9587767f79|722626|171614|2023|f|E
Shotgun|George Ezra|472898512|34b2fe66c53c7d4fc1b79a8dcb5eb797|604227|b18175|2018|w|
Ghost Town|The Specials|1798538807|add720bfc9c12dc58dd19911344b0f07|050505|4c4d4c|1981|w|yk
Mr. Saxobeat|Alexandra Stan|1077700822|db4742f0de5cb533a9041cdbbfd69d56|c9997f|d22d2d|2011|w|t
Déshabillez-moi|Juliette Gréco|927933|4952ced3ad416d68856236f47362091d|2f2a28|ebf0e4|1967|f|v
Lose Control|Teddy Swims|2319265555|fb2f549900acdfaefeee8c718e42037b|bf4613|672c13|2024|w|s
J’t’emmerde|MC Jean Gab’1|112677368|805cdc715d4e7ea7dd2d197eac2ad842|d2d2cc|93908b|2003|f|r
Cruel Summer|Taylor Swift|737967292|6111c5ab9729c8eac47883e4e50e9cf8|f8b6cf|6eafd8|2023|w|t
Tellement je t’aime|Faudel|391533072|f3139177760d70de93b50b727d9ffba0|fcfaf7|d2cbaf|1997|f|q
Anti-Hero|Taylor Swift|1976903157|f571cb780b339ec087201b1cea53c3d9|b97e67|733d3e|2022|w|
Push It|Salt-N-Pepa|537989342|ef77d17d9505d133b8050959f8c2407c|09b3ee|4e3c71|1988|w|Bu
La femme chocolat|Olivia Ruiz|2174845|1c58a6b22f56c7ae9400ad11112cb3cb|dde4e2|212322|2006|f|
I Will Wait|Mumford & Sons|60742288|e41dc3e801f3972cc417ed83654a1b11|a9998e|6c564d|2012|w|wi
Hollaback Girl|Gwen Stefani|2426753|c133e6ca154037e1de95fb82475d206b|dedcd8|8d8983|2005|w|
Rhinestone Cowboy|Glen Campbell|3476217|cbcf4957f6781df5282b2e05e56bca00|988867|d5d0c6|1975|w|w
Get the Party Started|Pink|655356162|f76b7f5766941d1ed591ebab07ac459d|e9bb9f|a1528b|2001|w|p
Stop|Spice Girls|3134156|b6f00b7fbad1047dd4fddbf00bf173ee|fefefd|ad958a|1998|w|Bp
Katchi|Ofenbach et Nick Waterhouse|395273652|eff7e053c46be60de5aae20daac7ce1a|d91623|6c111a|2017|f|e
Black Is Black|Los Bravos|2796144|a5d8fe87bb2fc6cd1c5075e8b14169b3|b6692f|fcfcfb|1966|w|kp
Échame la culpa|Luis Fonsi et Demi Lovato|427935102|3e8b9d9d878db36bd594c0347b61791d|7d3849|cc7978|2017|w|l
Johnny|Yemi Alade|2372214645|9929fb9dbde78ab99f4b072fbad27591|51514f|0a0906|2014|w|o
Mais je t’aime|Grand Corps Malade et Camille Lellouche|991348192|229104f78f9aa6d82fc6b9cc256d680c|252525|d1d1d1|2020|f|b
Bling Bling|Kaaris, Kalash Criminel et Sofiane|423222682|3c760d285b29feccc23b7f5f6c5328d7|a08c64|5f482d|2017|f|r
Rockin’ All Over the World|Status Quo|2718504|d4f886919936112ca25c8c46470fd278|0a0d0a|abb1b4|1977|w|k
Au nom de la rose|Moos|2424143|e7070fcffac96372fb5d713fa751b4e5|1d5b6d|699ebd|1999|f|b
Allez ola olé|Jessy Matador|6010759|85a93e6132d17ca6eb7867d55fcc61db|faf9f5|8e7053|2010|f|tpE
Bailar|Deorro et Elvis Crespo|123342984|9a94c366a34d1d11dbc3144aabc712f1|b84b12|eec68b|2016|w|elp
Soldi|Mahmood|634476092|07f341e51429ca12d6f9d3008b989985|754927|d3934b|2019|w|E
Côte Ouest|47Ter|700174772|ed05487af51597f1659355870e13a266|f29a93|815866|2019|f|
One Love|Blue|3155745|1c6110afe975376f06d0716010a8c60b|060505|52524f|2002|w|B
Never Going Home|Kungs|1372169352|552d4b14030ff623aa13567f27705b68|bd452a|cba88f|2021|f|e
Personally|P-Square|1700499247|f31a6047a0194fda64620a5c1b7042e3|0e0c0a|cd7450|2013|w|o
What About Us|Pink|415238442|a0ca592cf963bdab9f8da72ff7bbec38|b51235|a1a18c|2017|w|
You’ve Got a Friend in Me|Randy Newman|696962792|8db611b3f6e9e3b846413fc566267cb2|2f2a30|8e716f|1996|w|ac
Derrière le brouillard|Grand Corps Malade et Louane|1483940232|cb9d3e9131f763943239cc0258f502f4|1f2326|b4b8bb|2020|f|
Les loups sont entrés dans Paris|Serge Reggiani|755346392|424ae3651c70aa2aa4e113842e93c32a|b1b1ad|33322e|1967|f|v
Été 90|Therapie Taxi|1174144532|4864326bb55c52bb97ba34fa03a2b084|2b2f32|6c6e71|2019|f|t
Balance-toi|Reciprok|131851904|9322caf338c19065019fe27a117afd28|2e344b|eaebe9|1996|f|rp
Fade Out Lines|The Avener|93477518|72a02f7727eaaa38c6faa2ed3eec9d4f|10213f|1e6d9a|2014|f|e
Toca’s Miracle|Fragma|1663138402|7d4abab63de36e5d0642bc26026d5ac1|fdfdfe|f01671|2000|w|eh
Tuesday|Burak Yeter et Danelle Sandoval|131343028|69dde5927562f215641440d70e5e4032|bb74a4|521f2d|2016|w|e
Que sera, sera|Doris Day|10317163|769759ca8b2f2138774cebdca0a589ae|cab491|eaefd3|1956|w|jc
Un jour, je marierai un ange|Pierre de Maere|1586442032|4d960f2e5427308cef3d0dce02f00179|b0531f|2a408d|2022|f|
Ordinary People|John Legend|627112902|f9ed9e5d58d7c8d442929ad05b0079de|aa8c56|0a0806|2005|w|sb
Cold Water|Major Lazer, Justin Bieber et MØ|129011638|87c01ce636cf8990615f0e554db40615|1f4598|0f1d3e|2016|w|e
Soul Makossa|Manu Dibango|564564462|ab6f3df911d87f7cde27f517c5265a21|936910|342716|1973|w|od
Tombé|M. Pokora|662914662|0a02dce93d3c2e9100a204a3cf246213|090c57|bc138d|2018|f|
Just a Gigolo|Louis Prima|3541319|d33b573cc04a83100d43fbb13ec801d5|fae612|f0cd6f|1956|w|j
You Never Can Tell|Chuck Berry|646290952|f3d66e855e15ac75c9e3a085aa6697b6|ee8150|994138|1964|w|c
At Night|Shakedown|3155415691|5621b2d7e897c1c7243d6c3acc5a014a|020202|f6f2ee|2002|w|eh
Andy|Les Rita Mitsouko|355704311|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8d8d8d|1986|f|gp
Mr. Loverman|Shabba Ranks|623627|f200f69ad0c0197be5fc1eb0f57d6e75|fbfbfb|ca3537|1992|w|y
We Are the Champions|Queen|4092339021|3856be3ba91c7009c6e469d9e57c7ea9|6f2f29|a28370|1975|w|k
Up & Down|Vengaboys|1802290987|d7e62d9ef273cba4ae573567f5581613|f8e938|8c4d55|1998|w|eh
Game Over|Vitaa et Maître Gims|72544835|11744a714666d225845be42d004a7c93|eec8b0|6f6682|2013|f|
Toy|Netta|3782953802|71356ff33b7c9062c1377a680e8002f3|fbfbfa|f45310|2018|w|E
Rue de la paix|Zazie|65707467|f490d6c5ffde99ac9d96d3648bf6bbf9|e9e4d8|9d988c|2001|f|
Le monde est…|Psy 4 de la Rime|15557208|b733e96c925ec2b9884f278d872ac208|497478|1c352f|2005|f|r
Lost in Music|Sister Sledge|846328|b384580ff1e772c40db28546a9811d32|fafcfd|2e0e13|1979|w|d
À toutes les filles…|Didier Barbelivien et Félix Gray|16943485|7ebe88c2d431ce5707d724cc0c754dfd|383987|c1774d|1990|f|b
L’accordéoniste|Édith Piaf|64550223|003800aa65db8a17aebf36da46c6019a|f9f94e|070605|1940|f|v
La valse à mille temps|Jacques Brel|70780721|a7ba2afc06460877b154f134d5ee2b44|22a4b0|e2dfd6|1959|f|v
Divine|Sébastien Tellier|2749366431|63699e32244e9ec5e3468a31d11079a4|030203|957069|2008|f|E
J’ai un rêve|Raiponce|595453792|1a2c9c25e5a8e8a236b1735d13c8a130|aa835c|66452c|2010|f|ac
Castles in the Sky|Ian Van Dahl|673724282|23d0467bc678daee2694d7b362841201|2e2d35|b3305d|2001|w|eh
You Rock My World|Michael Jackson|13129211|d602fda192ef89e16da0768448dfe4a3|b03847|e0e0e0|2001|w|
Embrasse-la|La Petite Sirène|84363863|b1b6f5405c01e9da693b2163b541e0b5|f4f6f6|0b73b5|1990|f|ac
Ironic|Alanis Morissette|109843304|ced5038290198230816f80f576819e2f|ad553b|e6e6db|1996|w|
LOVE DIVE|IVE|1708995887|f1db0eeac1f61dd8a9c7696bdb50aea8|4997ed|afd0ed|2022|w|x
Eternal Flame|The Bangles|608748|938d17e5a07d6178bcabbe2349a79ba0|9e9e9f|6a6a6b|1989|w|b
Le bien qui fait mal|Mozart l’Opéra Rock|3664982|95909e24bb21a434282a483766ef64b5|121110|f6f6f5|2009|f|C
If I Ruled the World (Imagine That)|Nas et Lauryn Hill|1015332|dc3d7abec463b08a0586c4e5680e2c22|92614b|442a26|1996|w|u
Noël interdit|Johnny Hallyday|558520732|fb924b0e8c65dffd80a1819ddafdd0ea|060503|d3d1d1|1973|f|N
Un homme heureux|William Sheller|982917|bae420693f2aea9d59825d5f5fd38445|e2af6a|9f5c3a|1991|f|
All Rise|Blue|3152219|2763fc2300ebde89852a09b880a4d61b|100d0c|6e4b6c|2001|w|Bs
I Just Called to Say I Love You|Stevie Wonder|538709362|36aaf615fe6f66a6778bad4b501be11f|b97b49|6a4b3a|1984|w|bc
Cha Cha Cha|Käärijä|2080403567|d07b21036700d3ee51e6acf3ea2df0ad|06300a|058c05|2023|w|E
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|1065728|e706cc2268f59e8555a82c6a0dc999e2|1395bb|d89349|1991|w|ph
That’s Amore|Dean Martin|3435056|2573270f1d94908a865a094311642634|f2f2f8|323039|1953|w|j
Starlight|The Supermen Lovers|3412535111|6dae429c8d53b8a6ab4a0e5f3c592924|d48923|e5cb68|2001|f|eh
99 Problems|Jay-Z|2950441|0e59c737cf636f442fe599ec5a7fc78d|070808|535253|2004|w|u
J’te l’dis quand même|Patrick Bruel|600884|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1989|f|
Rise Like a Phoenix|Conchita Wurst|76214374|e213fb69bb1287fd121edda774fa1113|b0afb3|2a1810|2014|w|E
C’est la fête|La Belle et la Bête|84363773|bf7e7da153ff2df26072eb9aed761efc|e8b238|a25e1f|1992|f|ac
Magic Fly|Space|3039725731|e98e69f5ed00ff5af1ca9c552e150324|080808|ee92ca|1977|f|de
Soyez prêtes|Le Roi lion|3117860|800bb546d0f86e60bccdb093b8664f6c|e56932|b9122a|1994|f|ac
Rim Tim Tagi Dim|Baby Lasagna|2615453312|5f41ac2a0df9799db88384ec1cce8f26|545349|151612|2024|w|E
Elle|Sniper|15555039|40da4bb4dc511f56ac5fb42009bb48b0|7b6c53|b6aa8a|2006|f|r
Yeke Yeke|Mory Kanté|2157141|f04631ded8ded838a57c41c22d9dafc7|181b29|cecfb7|1988|w|op
Get Right|Jennifer Lopez|611716572|67dfac3d3c48b6d2006c040129767492|bc978b|e0e0e0|2005|w|s
The Harder They Come|Jimmy Cliff|881463|f94754592190a92f79291f347661eb14|cdd8f0|6a546e|1972|w|y
C’est comme ça|Les Rita Mitsouko|355704321|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8e8e8e|1986|f|g
À nos actes manqués|Fredericks Goldman Jones|730170052|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323|1990|f|
A Night Like This|Caro Emerald|13551002|c113d84063b8be9d00ebb760b3622d66|d21e1c|070302|2010|w|j
Birds of a Feather|Billie Eilish|2801558052|5d284b31cb9ddeb1a0c79aede5a94e1c|0f2c44|666962|2024|w|
Electric Avenue|Eddy Grant|2542092631|5c5220c2e3f2aa948546f1093d9a7c01|333233|aeaa95|1983|w|y
Wuthering Heights|Kate Bush|2173947547|4cf15986426e5e453e38edf60bc1b6ba|eaad2d|b23428|1978|w|bk
Les playboys|Jacques Dutronc|540425|4b3410fb489d544ce96cf32cd768f8dc|eac8d2|2c2d2d|1966|f|p
Nuits d’Arabie|Aladdin|668944902|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1993|f|ac
Jolie môme|Léo Ferré|70509828|9c0d41662359e5dde5f12b51ac43e16b|151414|51504e|1961|f|v
Gold Digger|Kanye West et Jamie Foxx|1184309|7cbfc94084895e59b5a313a98ab1bd9a|583115|716d64|2005|w|u
Les Mystérieuses Cités d’or|Jacques Cardona|81670594|ac0716db80f79c26ab5d54f6bca8aadb|f32b33|f29031|1983|f|aS
Stuck In The Middle With You|Stealers Wheel|1577612|b65a1c01d946c85c3ea488704f05202e|e0ae39|67351a|1973|w|ck
You’ve Got Time|Regina Spektor|68529043|695bfefa8a5f8ff4d6f66807bf7e251f|afafaf|914d31|2013|w|S
L’encre de tes yeux|Francis Cabrel|72064755|bf5e9636fded60faa8624487de80bb30|2c3834|8b8f8c|1980|f|b
Syracuse|Henri Salvador|3484555|b8aed1e6214479e0d2d05653532f5de6|946850|e8eaf2|1962|f|j
Ride It|Regard|708907602|c7abf65b190c825054f29b55372619b3|f7b2b4|2e678c|2019|w|e
La mer|Charles Trenet|16485670|76c2b3e5c9baeea536def533156fdebb|898888|525251|1946|f|vj
Aller plus haut|Tina Arena|895409|d02b7e08ee7ffe1e246e03d486a429be|d97036|f3c6ab|1999|f|
Goldfinger|Shirley Bassey|3093484|d7f887a77a55d5b28e284e3ff40988c1|322828|f7f4f6|1964|w|c
Last Nite|The Strokes|15615270|99bfc862c81431e2b794f45b8d627ab0|edbe4a|3b99ab|2001|w|ki
Satellite|Lena|6447685|f4eea12e2d0c38d5d787fdb5ade08c91|e2e6eb|706e6f|2010|w|E
Money for Nothing|Dire Straits|84885581|158d2c0837812bc9c6c41b31b7565c5e|9fbfe6|553a3c|1985|w|
Tu es foutu|In-Grid|39028771|ad8f5ea45abb3172e51967e8ef4d8140|f6f4e7|312f29|2003|w|eh
Respire|Mickey 3D|3092637|de49b3da171ebccd076fd4befb6f8b80|55665c|a4b6a6|2003|f|g
Heroes|Måns Zelmerlöw|95585876|60c211817b07d13a58a697d00e47270c|ccb3b8|fdfcfc|2015|w|E
JCVD|Jul|701987322|b8472fc37fca9e1fbbbb38499075eb0b|604faf|1d194a|2019|f|r
Hello, Dolly!|Louis Armstrong|2524742|2f08bffbbdc8d4f483a5eb0d96d5ff10|f2f7f9|902e30|1964|w|j
Shower|Becky G|77861338|3c646208f455371fc46c45078a414fc7|cd3029|cb866b|2014|w|
Même pas fatigué !!!|Magic System et Khaled|1626531882|29c15432b5d96d453c14f500442dd174|f3f2ee|abb8c7|2009|f|qopt
I’ll Be There for You|The Rembrandts|769477|fb6f0ec1ddb0dcc34df95fa186b668a3|bb7e13|cfb78a|1995|w|kcS
Harder, Better, Faster, Stronger|Daft Punk|3428967|43a0af617608677263fba3fb4709b706|0d0b09|f6f7f7|2001|f|eh
Roar|Katy Perry|71645431|fe781ecd9879a82beed80f6d3e80745b|ddae81|f4e1cd|2013|w|
No Matter What|Boyzone|2203328|2b9108c553da504d4b2ff3fe1f82c892|2c2e30|6d6f70|1998|w|Bb
Hey Brother|Avicii|70266758|ec97306735b46ec334e0ce562290775b|dddcdd|262626|2013|w|ew
Caught Out There|Kelis|2504455401|28e278a5a45d0f4fa4ed5f53ebc0a99e|f6f9f6|283634|2000|w|s
Petrouchka|Soso Maness|1374440512|7e57ff7f3a3a47d9942e675722ef5076|8caed3|998578|2021|f|r
La seine|Vanessa Paradis et Matthieu Chedid|794969812|8b781a3225c951c26f8c19c886609bbc|557568|da9a92|2011|f|
I Wanna Be Loved by You|Marilyn Monroe|2648913|56e31bdee042ab2db014befa5c51f7fe|2d0e08|ca9370|1959|w|jc
Roses (Imanbek Remix)|Saint Jhn|2503237821|a55e0ed85d09c0f1e89bcd11356d1f3e|e0e0e0|4f2e2e|2020|w|e
Where’s Your Head At|Basement Jaxx|945754|7d0d77a69e653093eab73ca3261372b9|042935|d1e9f6|2001|w|eh
Meleğim|Soolking et Dadju|869941882|6eea66d94faa268fc4e4997e08949139|6a4b1f|aa8557|2020|f|r
Ain’t Nobody|Rufus et Chaka Khan|4094693|f7b06fcbb73e5b123fad6bcfabb043ed|fcfcf9|cf938f|1983|w|sd
Wild Ones|Flo Rida|15269141|1d2540f454fad844251105b78ec4ea7b|c43c13|dbb018|2012|w|u
Everybody Dance|Chic|689452|434e48a1a7f16deb8fadb9dbdb1ab079|fcfbfc|6a5791|1978|w|dp
Dusk Till Dawn|ZAYN|403074632|a16b3974bb938cf6fdd290ea8c60baf0|0f1735|dac8b7|2017|w|es
Never Can Say Goodbye|Gloria Gaynor|975367|9087e3caed31dabf7d60cb07bb18354c|fdfcfa|0d0806|1975|w|d
Everybody Needs Somebody to Love|The Blues Brothers|13100386|42d3434de68154d0e493d7a069cb934a|3a4d93|c2bb41|1980|w|cs
Noël blanc|Dalida|85919765|8bb8675deac935eac1a870a8f77e26c6|fdfdfd|b2adb2|1960|f|N
Cocaine|Eric Clapton|62497875|31f940feb1f69f667bced50a01cbd730|a98a4c|66481c|1977|w|k
Israelites|Desmond Dekker|71647395|be0ac4d57899cde7ac9fa5e8f34cfff6|fafafa|0d0b0c|1969|w|y
Telephone|Lady Gaga|734508702|fad7de079aa103d60ec1e2d1582c2281|323230|cecfce|2010|w|
Ghir enta|Souad Massi|906248|887c7a15e6ce7309f02dab7e58b3f26d|d48fd7|2e142c|2003|f|q
Je fais de toi mon essentiel|Emmanuel Moire|778351|9b7f66deb89d1de1bad1d8f2d6b1458a|bf8e60|c4d3e5|2005|f|C
Singin’ in the Rain|Gene Kelly|1590291672|f5f8392008747650023b9e2ce72ab30c|fdfdfd|04090d|1952|w|cj
Les bêtises|Sabine Paturel|769250892|5caec9e0489a8d1d22e446e50be121ea|344476|a2553b|1986|f|p
Les sucettes|France Gall|92700342|520e8536111072528998351d97bd9999|f1af72|701205|1966|f|p
I Have Nothing|Whitney Houston|7675404|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d|1992|w|bc
Un jour mon prince viendra|Blanche-Neige|578513222|3595c2112a1d3169feb6402d549b32c5|37296b|f5ac92|1938|f|ac
Boulevard of Broken Dreams|Green Day|427638182|82473dde6be27d6b576d5a4a8dfb5c83|ab4136|3ebcd2|2005|w|kn
Chebba|Khaled|2448441|e6b9252ab35e1cb005e05660a7b26f31|f9f0f4|4f56f5|1992|f|q
Comportement|Aya Nakamura|357548311|a17b25872bc98b8c266a42d45f268d33|38393f|cdc0d0|2017|f|
Kwaku the Traveller|Black Sherif|1664803792|642d3e07cef3e477a6fddeecc821ff6e|fc4c02|131426|2022|w|o
No Lie|Sean Paul|136341512|035cf1c66c42388959a3cdf0465018c4|0c5776|7c2237|2017|w|y
We’re Going to Ibiza!|Vengaboys|1802256287|d0a38881e92f502fd15beb55d28e8f51|06090a|4cb1ec|1999|w|eht
Another Day in Paradise|Phil Collins|134036248|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1989|w|k
Qui a le droit…|Patrick Bruel|3135425091|dea2f8f0c30d9df4e6111987c05995ef|30302b|767269|1991|f|b
Boom, Boom, Boom, Boom!!|Vengaboys|1802253167|41e71f8047038de8d35f1e378c518cf7|313981|cd8439|1999|w|h
Whole Again|Atomic Kitten|3240483|5d3af8f49852d373f99a7d9839fcacfe|fbfbfb|b1b0b2|2001|w|Bb
Oh Carolina|Shaggy|3159507|c28fcd0875159db4c2d692128e700963|332d29|786f66|1993|w|y
Shout|Tears for Fears|88845907|5413c924601f881a7209bab7b1909880|dfdfdf|9a9b9b|1984|w|k
Vous les femmes|Julio Iglesias|372618481|55919aa8d0afa02ff2cfa84d3215a5be|ae8065|5d5441|1979|f|b
Raide dingue de toi|G-Squad|2325248|c08bce88c243efde9cf523ef11f0f836|f2f1f6|0c0608|1996|f|B
J’traîne des pieds|Olivia Ruiz|2174844|1c58a6b22f56c7ae9400ad11112cb3cb|dde3e1|99a29f|2006|f|
Non ho l’età|Gigliola Cinquetti|690256|5fac3ada8552b360d4239888287bda98|d0330e|e84c72|1964|w|E
Somewhere Only We Know|Keane|71967077|2fdd940748ac6ebd97defa13014953f7|45979a|e37916|2004|w|ki
I Don’t Wanna Dance|Eddy Grant|2542092641|5c5220c2e3f2aa948546f1093d9a7c01|333233|aeaa95|1982|w|y
Faith|George Michael|8146779|f24a4351040ae09175cbd775607aafe6|966348|261f1c|1988|w|
Goldorak le grand|Noam|77387395|ba450be7ec65eac363022ebdefa38e86|2f93d1|2b2914|1978|f|aS
Gabrielle|Johnny Hallyday|2254111|58bb270f77a016d052cf2b657317d916|d27f37|653b2a|1976|f|p
Que reste-t-il de nos amours ?|Charles Trenet|413669822|a9cf041400807e0d65a2ecb9c292c209|fcfcfc|b2b2b1|1943|f|vj
Kung Fu Fighting|Carl Douglas|3803084342|fd43bb2fd8e6b6248bf426affc8b8dfd|a54419|4a1017|1974|w|dp
Jamais je n’avouerai|Hercule|76278121|25c47a8a6b01f289cf7eeb0d04474984|f4f4f5|0792d0|1997|f|ac
Love Me Like You Do|Ellie Goulding|111780476|a4f27af1979fea932093403aa14e549c|c1d9dd|7a644d|2015|w|c
Célimène|David Martial|894804|9ed19a7d959fac3b15b41af8c62e137d|b0d4ef|726f51|1976|f|zt
Play That Funky Music|Wild Cherry|1067076|e6f5bc9660b61f7e99c8eb3a108a74f8|ba162c|d56a57|1976|w|dkp
Mon manège à moi|Édith Piaf|2461889395|ed9c9f5ae1c9a8c18e583ccefa306065|140c06|6e502e|1958|f|v
Mwaka Moon|Kalash et Damso|416053412|0069382796f9627c85c8c30069b0238c|262827|cecece|2017|f|r
Hands Up (Give Me Your Heart)|Ottawan|1436220782|4cd1c97f740c14c3b67f992185fdf480|4e96d0|d14e53|1981|f|dp
Laisse-moi t’aimer|Mike Brant|936960382|ab5358aa1a74e3e23a3892b62630ec87|072e3b|edab82|1970|f|b
L’envie d’aimer|Daniel Lévi|4350416482|75b1aae678e8a3493c240731b1f04a96|0b66b3|02274f|2000|f|Cb
Love Me, Please Love Me|Michel Polnareff|1150880|40c841e93cdf64f89a4a6d8eb8aa107c|f2c57f|c67454|1966|f|
Somebody Dance with Me|DJ BoBo|918091082|54a77c51fbbc277b0b2f161415fb9495|2f2f2e|adacac|1993|w|eh
Le Loir-et-Cher|Michel Delpech|1572077|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed|1977|f|
Baila (Sexy Thing)|Zucchero|89748763|88426a950d5412b35b148ddd7549d311|1c370c|6f5328|2001|w|l
Don’t Go|Yazoo|14619290|cfb481d66afa57b04fd66086b1e8c1b5|58494c|9892a5|1982|w|e
Les Chevaliers du Zodiaque|Bernard Minet|8134110|b25497c95fd18ea371fdb3cab19d0c29|d6a794|33458b|1988|f|aS
I Try|Macy Gray|15175385|c68c524bca29e48dff44d2eacb719e43|2d4a5d|728f98|2000|w|s
Capitaine Flam|Dessin animé|66114627|ef9db86d1d1a269efe7a530c114aecbc|2b282c|f9e80c|1981|f|aS
Come Together|The Beatles|116348452|aa94ab293730bb7845d2aa8c672b2c29|a3d9ef|495a54|1969|w|k
Nicky Larson|Jean-Paul Césari|97792162|eb025c790bc1690ce56d64cb1ffe64ec|f9f433|0992f2|1990|f|aS
Bootylicious|Destiny’s Child|4006939|6569bbc2ccd786c051555084ebc9b355|a15a47|441c1b|2001|w|Bs
Big Bang Theory Theme|Barenaked Ladies|13805986|06d30c8de683324140c36132ae05f206|d4cfcc|6a564c|2007|w|S
Waterfalls|TLC|1043894|3134fd3fba883b4e6c8df8dc1487dbef|bf4319|502d1d|1995|w|sB
Il en faut peu pour être heureux|Le Livre de la jungle|76278131|25c47a8a6b01f289cf7eeb0d04474984|f4f4f5|0792d0|1968|f|ac
Be My Baby|The Ronettes|12809317|7d657744d18b2ad5bf18302f4aa39c5a|f3c59e|803554|1963|w|kB
Saturday Night|Whigfield|1768115937|4bbcbb8857a7d87fac65b5978696af3c|e79635|efd8a1|1994|w|eh
9 PM (Till I Come)|ATB|61639579|9009a72ffad0f3cad0f9c889c7913725|6c8ecc|afcdef|1999|w|eh
Englishman in New York|Sting|2525863|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1987|w|
Space Man|Sam Ryder|1644179122|0cae3d1940e1f863e2ef887cddc5ac62|526770|081018|2022|w|E
Starman|David Bowie|107471926|23bdeda0503dec55e7ba6a9f56d0c3c2|b67d45|59422e|1972|w|
Stefania|Kalush Orchestra|1642678862|f0140fb12ed76e6f88b35da52de6e112|272628|ced0d1|2022|w|E
My Sharona|The Knack|3248376|14c4093d20e4147cb1b07d001239eba5|4d5055|dee3e1|1979|w|k
Chirpy Chirpy Cheep Cheep|Middle of the Road|991969|f711bd49e8b2821ee0356042a73d43f6|f6f2ef|33282a|1971|w|p
The Power of Love|Huey Lewis and the News|3116046|947835de11de3edaf23440d0078b0a92|dbb836|826938|1985|w|bck
Ooh Aah… Just a Little Bit|Gina G|2854544022|360f9afdc9e1ea4c2115f76807232b55|8b4b95|d390c7|1996|w|Ee
Stereo Love|Edward Maya|15543069|8e8556627cc542e882ee0b76cc04651f|c99a79|825237|2009|w|eth
Après toi|Vicky Leandros|103472552|e23598ee60c15c915fde82fbe4711461|906e6b|0d0f08|1972|f|E
La boîte de jazz|Michel Jonasz|1964120097|ad90e6bf779d81f4fdbc354d78282eef|2b2f54|d36d27|1985|f|j
Mwen malad aw|Kassav’|135944334|a4e940f46e02866fb68f0f2e3b4ed5b4|ebcd08|faf7f4|1987|f|z
Ma sœur|Vitaa|1118207|9ee1ba6eb7de985e790e7271c6224b6f|efe6d2|c48762|2007|f|s
Lazy|X-Press 2|3785914052|f7b17ad4258c8f9484ac615de8dd1a59|020102|b2884f|2002|w|eh
Sexbomb|Tom Jones|2459527|be7a8eaf564cca20a4e76a72cb39aa74|d21b3b|d06a7e|2000|w|
Everybody Get Up|Five|994826|22f3192b17972a268f8cbe46fa6bb105|0e0b0d|524c51|1998|w|B
J’aimerais tellement|Jena Lee|2591053472|1c8ed56269cbc7723093307624df6853|22bee9|7cdaf1|2009|f|
(Everything I Do) I Do It for You|Bryan Adams|457273802|207e1f0c4bd7920941b6e2a53812149f|73c7d2|cd0414|1991|w|cbk
Paranoid|Black Sabbath|74062292|2e4dbd533ee46c7a712c5fabfe284fb3|212121|8a8a8a|1970|w|km
Superman|Lazlo Bane|9125239|ecebe7a13d67a8035aed42d5051e5018|945132|171627|2001|w|S
J’me tire|Maître Gims|72717406|a48a99f7fd9c42d9de770de4543b4b86|cccac6|95918f|2013|f|r
Fuego|Eleni Foureira|501879292|482e799ffafa3e181e800143546e4774|4e534c|b1aa97|2018|w|E
Close to Me|The Cure|409670312|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1985|w|ki
Move On Baby|Cappella|312134|3122044f20e5fa0b9c895bcb469bc75c|9b0a49|ca739a|1994|w|eh
On se retrouvera|Francis Lalanne|2781933|4bffef5a12f0aad8a24ad9cb4c065fc1|8fb6d5|9b6055|1987|f|
Albator|Éric Charden|38892081|7d8e65d6f17a134085a014f3ced80e7c|f7694b|4a394b|1980|f|aS
What Makes You Beautiful|One Direction|16667911|95f254f5a4b63ed50250e64386343ec8|bf7b60|d2baa5|2011|w|B
Relight My Fire|Take That|12754191|652b113fc723e1531738c5a125f92d37|abadb2|6f6d74|1993|w|Bd
The Best|Tina Turner|3142379|837d79a1e17f7bc27f3884b7d7e3f4fa|dab896|a48362|1989|w|
Horny|Mousse T.|3639536962|7a6eef2adc06bb276df555719d266c31|fcfdfc|160856|1998|w|eh
Meuda|Tiakola|1759430967|e760d4c6154c45759ebd2b8c0091c61d|b41523|aac6df|2022|f|r
Oh Madiana|Kassav’|135944338|a4e940f46e02866fb68f0f2e3b4ed5b4|ebcd08|faf7f4|1988|f|z
Parle-moi|Isabelle Boulay|130973072|b4bb1859f7c95ac5a4e843c1e5fbf722|c9a889|696155|2000|f|
L’apologie|Matmatah|17143862|5471f44044e20d9f59d98c411892f09a|6b1c0b|efc363|1998|f|g
Moon River|Audrey Hepburn|3141854111|b996772786335f11863571ad0d2ffa00|eeeeee|b0b0b0|1961|w|cj
Dans un autre monde|La Reine des neiges 2|804009232|3c43438ce9ba1949b06e5f74ad7c3792|8aa7c6|783834|2019|f|ac
The Message|Grandmaster Flash and the Furious Five|3803458202|35d62e7b68d148d8f4a18c858fbe8e5a|f9f3ec|c9b3b5|1982|w|u
How You Remind Me|Nickelback|71828723|bc844f574c47ba2f0db583115916472f|4d4b4c|93908a|2002|w|km
Il vit en toi|Le Roi lion 2|376195021|9a7e9eac9e0aacea22b73dbd4e4a8dfc|08324d|0872ae|1998|f|ac
Thank U, Next|Ariana Grande|629899852|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26|2018|w|
Love and Marriage|Frank Sinatra|97327612|2769aeeb070b8b1b66e06f644fa0fe66|487792|2e2e2c|1955|w|Sj
Music|Madonna|3824997311|4d2889b2f34142eef8fc1056dfda8ce9|d7b476|856c25|2000|w|p
Eloko Oyo|Fally Ipupa|372552411|59bafac51ad27cc365786688cf1c3219|1b4b9b|13132d|2017|f|o
Greedy|Tate McRae|2444176345|ef25b6bec265332a059879f45d33cd7e|dedcdf|292929|2023|w|
My Number One|Helena Paparizou|13189747|da369e3b31ed023cf4c82218d6d6d252|fafbfb|0a0706|2005|w|E
Die for You|The Weeknd|136889432|134778e4c4f19ea71c82408300925a9a|d4153b|d9b216|2023|w|s
Amar pelos dois|Salvador Sobral|1001004212|a3eb0a6f1f711ed8089b258d09c77476|0b0909|8c530d|2017|w|E
Le coach|Soprano|581222452|e66ce58bfb763cfd9848c87caf889778|dc9e64|955e48|2019|f|r
Searchin’ My Soul|Vonda Shepard|70727126|7a04963b1b231ac450a969b9b7606b0f|050306|c898b8|1998|w|S
Such a Shame|Talk Talk|3257505|b2dc7b1e677b06f29f8087a1fc9c102d|be3f76|e69e91|1984|w|
Déchiré|Patrick Fiori|72311697|cb4291e192c0be77792a381727fde82f|040403|f9f8f8|1998|f|C
Cruel Summer|Bananarama|421388782|be55cf2c332627c5f32c943ae62f5396|ddb580|a25d45|1983|w|tB
Wild Dances|Ruslana|3137454|1bbb8fb34fc0c7aeb6164de1a145cfb7|504b4e|151816|2004|w|E
Mamacita|Black Eyed Peas, Ozuna et J. Rey Soul|921104532|2566ae2d9c10e756d6a0e307fd44fbb2|be4547|8ba798|2020|w|kl
Wahrane|Khaled|515038082|e28d75ea1f645fe0cc6b69e741ee5756|d8d7d3|0a0908|1993|f|q
Popcorn salé|Santa|1682630947|adce6df9d2ec9c2af18ff613700c4f5e|e0e0e0|a1a1a1|2023|f|
Les mots|Mylène Farmer et Seal|1147973062|5308393736d4d1b41a43bf66692ab087|efefea|b4b3ad|2001|f|b
J’pète les plombs|Disiz La Peste|2423948|723788ae21fbe107390b55c728f58b5d|d71f3b|67e4b2|2000|f|r
Meli meli|Cheb Mami|3414323|69a41664109a64132dc3f7d637a0a752|fc932d|af1b1c|1999|f|q
Enemy|Imagine Dragons et JID|1535046792|59e97030824a55b87304485e549a2451|d91e15|271640|2021|w|
Hold Me Now|Johnny Logan|5404560|65689ec5162126a39cf7bff42a28ba50|53a64b|f8f7d6|1987|w|E
Shivers|Ed Sheeran|1529509452|82f1bc61739e54407f05674256747ae4|d81724|e8be1c|2021|w|
Bioman|Bernard Minet|95460130|92acbe4bc5f0ed3075dcda8da6690e29|1452ae|cc2f36|1987|f|S
La symphonie des éclairs|Zaho de Sagazan|2206500507|2c7ce4b94a6f8472baf2f88597e84dbd|1493c9|bf1720|2024|f|
Achy Breaky Heart|Billy Ray Cyrus|15908154|126a01ecf32b664eae508a1d0351309f|e8e4dc|293b4b|1992|w|w
Le temps|Tayc|1252158952|521f97b86d42229a55e890d2e81183ee|d02c43|22536e|2021|f|
Être un homme comme vous|Le Livre de la jungle|3191001|6ef99849b5bf9d8cf648318e5a4d5bbd|92b534|e5da4d|1968|f|ac
Easy on Me|Adele|1522223672|a87ee7c212c7b0f9ae687c378f260324|26454c|786e60|2021|w|bk
Kiss Me More|Doja Cat|1410738172|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833|2021|w|
Siwo|Jocelyne Béroard|10619051|9b2a8c83ce1d3807ddbd3954885be81c|edeac8|6b4e36|1986|f|z
L’enfer|Stromae|1674114577|07d285aac432f1d6452da1a7694f6bf3|cae0de|2c262c|2022|f|
Vivre|Noa|72311700|cb4291e192c0be77792a381727fde82f|040403|f9f8f8|1997|f|Cb
Kings & Queens|Ava Max|899198132|996c48926ead8a54c1d90db4e9b109fe|6a9ef0|c5d6f9|2020|w|
Soleil|Kassav’|141665487|f4c6219675ffa31678749cf94e56955e|cecfcf|909090|1988|f|z
Breaking Me|Topic|831917182|bb227e15bc9947de08a5ae26e62bb3b7|ad1137|ab8687|2020|w|e
Lettre à une femme|Ninho|898651802|b351f0e935c9c3901f8d893b92ab952a|2f2f2f|6f6f6f|2020|f|r
Danse mon Esmeralda|Garou|72311702|cb4291e192c0be77792a381727fde82f|040403|f9f8f8|1998|f|C
Respect|Alliance Ethnik|881064042|35335039d0f92b35e8142831323d353b|c73325|3c4889|1995|f|pr
Infinity|Guru Josh Project|2339020575|8021f1710a06fe911087be8acf6e9185|050a08|186c4a|2008|w|eh
Feel Good|Charlotte Cardin|2424911405|1a5c8c467cac68309af1539dbba8b7a1|28475d|d4d4ce|2023|f|
Heater|Samim|7155441|df18ad36ddcdd75da1b73427821bbe64|030304|52514d|2007|w|eht
Physical|Dua Lipa|862051992|2e908f6f4b873056daa652253750aadf|ad8a68|103037|2020|w|p
Don’t Call Me Baby|Madison Avenue|4107194881|5e534c4e274fc6013a5553dc3b3ad310|c9727b|0a0807|2000|w|eh
Santé|Stromae|1522205252|ea32978a486c2716ac00d3473c072ce7|e9dfd7|28221a|2022|f|
I’m Always Here|Jimi Jamison|11344488|d3016de2dc56563954581f6043e60012|040202|4e2b2c|1992|w|S
Si Antes Te Hubiera Conocido|Karol G|2846442802|8d2d13e0170f7eccc31f6b1038a870d5|98613b|352316|2024|w|l
Kolé séré|Jocelyne Béroard et Philippe Lavil|108226044|e21b5db98c35b4bac8b768c151053799|ed9611|0e0904|1987|f|zb
Training Season|Dua Lipa|2661514912|d2d717350a1f2fcc7ef9fb01eb84163f|b89279|e2e4dd|2024|f|
An ba chen’n la|Kassav’|108153234|021273d1eb6b25ab3ee8dc5336412ec1|2b1508|8d3311|1985|f|z
Ne parlons pas de Bruno|Encanto|1550795112|ac1d01024e0f9f9a482f15b75cf3421b|136583|bb7965|2021|f|ac
Un banc, un arbre, une rue|Séverine|2251809517|fc5cf0bba7995ec51912f7acd46576c4|e9f147|104bf4|1971|f|E
Le reste|Clara Luciani|1366461792|70bac812a0e9b7cf1d724d95d37ab490|0b4d74|6f8eaa|2021|f|
Just a Little More Love|David Guetta|3544020|38b341f53dde2a6d9f96b1994df9e295|0f0f0f|534d4a|2001|f|eh
Tahiti|Keen’V|949897382|55b70e40039ccfd743189fbf23f1986a|dead47|2fb5b4|2020|f|t
Un homme et une femme|Nicole Croisille et Pierre Barouh|12324474|3a50c9960203dd15379fbe7ead8aa263|eeeeee|afaeb3|1966|f|c
La fièvre|Suprême NTM|1037928|f572996349d358208e6e82c07cae08e7|7698a5|304d5a|1995|f|r
Un gaou à Oran|113, Magic System et Mohamed Lamine|4052840811|c3cf0a7278071e2c6c03eb2128d7b4c4|f19328|f7f7f1|2004|f|qro
Nés sous la même étoile|IAM|73956350|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Not Afraid|Eminem|1853470027|a10d13f0489f2110621a93c64279be8c|301813|c8c6b7|2010|w|u
Seine-Saint-Denis Style|Suprême NTM|870855|529623a3281a7709098859887ddfa467|0f6e9a|10314b|1998|f|r
The World Is Mine|David Guetta|3129973|ce1fa35ce8d3625f9696d56137f7c42d|0d0b0b|f8f5f4|2004|f|eh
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
  // Les chansons de Noël ne sortent que dans leur thème : personne ne veut de « Mon beau sapin » en plein mois de juillet.
  const noel = s => s[5].includes('N'), add = (k, g, name, full, test) => { const l = SONGS.filter(s => test(s) && (k === 'noel' || !noel(s))); if (l.length > 15) { LIBRARY[k] = l; THEMES.push({ k, g, name, full }); } };
  const deca = y => Math.floor(y / 10) * 10, tag = x => s => s[5].includes(x), rap = tag('r'), fr = s => s[4] === 'f';
  for (const [z, l] of [['fr', 'France'], ['w', 'Monde']]) for (const d of [1960, 1970, 1980, 1990, 2000, 2010, 2020]) { const n = 'années ' + (d < 2000 ? d % 100 : d); add(z + ' ' + d, z, 'A' + n.slice(1), l + ', ' + n, s => s[4] === z[0] && deca(s[3]) === d); }
  add('rap', 'rap', 'Tout le rap français', 'Rap français', rap);
  add('rap 1990', 'rap', 'Les pionniers', 'Rap français, années 90', s => rap(s) && s[3] < 2000);
  for (const d of [2000, 2010, 2020]) add('rap ' + d, 'rap', 'Années ' + d, 'Rap français, années ' + d, s => rap(s) && deca(s[3]) === d);
  add('rapus', 'rap', 'Rap américain', 'Rap américain', tag('u'));
  // st : genres. am : ambiances.
  add('variete', 'st', 'Variété française', 'Variété française', s => fr(s) && s[3] < 1990 && !rap(s) && !tag('a')(s));
  add('popfr', 'st', 'Pop française', 'Pop française depuis 2000', s => fr(s) && s[3] > 1999 && !rap(s) && !tag('a')(s));
  for (const [k, x, n] of [['rock', 'k', 'Rock'], ['rockfr', 'g', 'Rock français'], ['soul', 's', 'Soul et R&B'], ['disco', 'd', 'Disco et funk'], ['electro', 'e', 'Électro'], ['house', 'h', 'House et dance'], ['latino', 'l', 'Latino'], ['metal', 'm', 'Métal et hard rock'], ['indie', 'i', 'Rock indé'], ['punk', 'n', 'Punk et pop-punk'], ['reggae', 'y', 'Reggae'], ['chanson', 'v', 'Chanson française'], ['afro', 'o', 'Afro'], ['jazz', 'j', 'Jazz et crooners'], ['country', 'w', 'Country et folk'], ['kpop', 'x', 'K-pop'], ['zouk', 'z', 'Zouk'], ['rai', 'q', 'Raï et Orient']]) add(k, 'st', n, n, tag(x));
  for (const [k, x, n] of [['fete', 'p', 'Soirée dansante'], ['ete', 't', 'Tubes de l’été'], ['slow', 'b', 'Slows'], ['cinema', 'c', 'Cinéma'], ['dessin', 'a', 'Dessins animés'], ['boys', 'B', 'Boys et girls bands'], ['serie', 'S', 'Séries et télé'], ['musical', 'C', 'Comédies musicales'], ['eurovision', 'E', 'Eurovision']]) add(k, 'am', n, n, tag(x));
  add('top50', 'am', 'L’époque Top 50', 'L’époque Top 50', s => s[3] > 1983 && s[3] < 1994);
  add('noel', 'am', 'Noël', 'Noël', noel);
  // Une année a rarement plus de quelques énormes tubes : si besoin, la carte prend aussi les années voisines (span).
  for (let y = 1960; y < 2026; y++) { let d = 0; while (SONGS.filter(s => !noel(s) && Math.abs(s[3] - y) <= d).length < 16) d++; add('y ' + y, 'y', String(y), d ? 'Autour de ' + y : 'Année ' + y, s => Math.abs(s[3] - y) <= d); THEMES[THEMES.length - 1].span = d; }
}
if (typeof module !== 'undefined') module.exports = { SONGS, THEMES, LIBRARY, YEAR };
