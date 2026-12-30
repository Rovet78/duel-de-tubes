// Bibliothèque commune au tournoi et au blind test, de 1960 à aujourd'hui.
// Une ligne par chanson, de la plus à la moins écoutée sur Deezer (relevé du 30/12/2026) :
// titre | artiste | identifiant Deezer | pochette | deux couleurs | année du succès | f (France) ou w (monde) | styles.
// Choix : tops annuels Billboard (États-Unis) et SNEP (France), numéros 1 en France et au Royaume-Uni, meilleures ventes en France, plus une sélection maison.
// Styles : r rap français, u rap américain, k rock, g rock français, d disco et funk, s soul et R&B, e électro, l latino, b slow, t été, c cinéma, a dessins animés, p soirée.
const SONGS = `Last Christmas|Wham!|1036586|02a714c827c267c60b3d3d99ab4499a4|b01a25|68983d|1985|w|b
Another Love|Tom Odell|65723649|23d34526dc6ef2073bb854fc91a25112|113e4e|a9a39e|2025|w|k
Ordinary|Alex Warren|3210709941|f4246416b5e3e71a35adf1e2cbe98bfb|f7ddb9|b7805d|2025|w|
Signaler|Damso|354918011|79ba3cd515942d1dc62f49f859a374fd|7e5928|212121|2017|f|r
Take On Me|a-ha|664107|e0ce8977ab98d73bcea00fc838ece034|988d8f|cfc6c3|1985|w|p
All I Want for Christmas Is You|Mariah Carey|62710442|60d8f7635ead9b3c5e571aec47a8c73e|a61e2c|b57c77|1995|w|
Just Give Me a Reason|Pink et Nate Ruess|60200391|a43e104f2ff2872df2e1bf4207b6b5e6|7ab185|eed2a5|2013|w|k
Blinding Lights|The Weeknd|908604612|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d|2020|w|pst
Le mal aimé|Claude François|535691|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3|1974|f|
Every Breath You Take|The Police|2525864|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1983|w|b
DtMF|Bad Bunny|3171003131|d98eaccfbb945bdf68241d6de7fe6a49|73704b|172c1d|2025|w|l
Careless Whisper|George Michael|14525086|bb61a054494a99eba6467d8364e3380c|ddca28|aa3e3a|1984|w|b
Lose Yourself|Eminem|1109731|e2b36a9fda865cb2e9ed1476b6291a7d|102741|90a17d|2002|w|cu
Golden|Huntr/x|3412534581|e54bda0628749119f7a9a05b71b40283|a6abd9|962351|2025|w|c
Creep|Radiohead|138547415|1dd56fd8824492e1a5106c99a00a85ec|e6a917|9b621e|1996|w|bk
Highway to Hell|AC/DC|92719900|de48d988a82fc401f4b9bafc2639f7d0|ccb178|856748|1979|w|k
Bring Me to Life|Evanescence|80274512|56c02d3764f5a078ceecd27b64b7d789|0c4879|5691b7|2003|w|k
Losing My Religion|R.E.M.|136334560|a968ed3814acb2ef8f3929b1bebcb42d|e9dc25|9b5f34|1991|w|k
Instant Crush|Daft Punk et Julian Casablancas|67238732|311bba0fc112d15f72c8b5a65f0456c1|edd67b|192629|2013|w|e
Back to Black|Amy Winehouse|2176856|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d|2007|w|s
Baile inolvidable|Bad Bunny|3171003001|d98eaccfbb945bdf68241d6de7fe6a49|73704b|172c1d|2025|w|l
Billie Jean|Michael Jackson|4603408|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752|1983|w|dp
Dance Monkey|Tones and I|739870792|5636a569737f8dad9a928f3d907c493a|f1a1b8|742244|2020|w|t
Criminel|Bramsito et Niska|965445252|33721483c594a233cba4d16da952c50c|cf266a|e78941|2020|f|
Beat It|Michael Jackson|4763165|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752|1983|w|kp
La vie qu’on mène|Ninho|652380172|ac0ec199892ba83b2f8969a592530a79|1393c4|a7a390|2019|f|r
What’s Up?|4 Non Blondes|2184743|22ab04ebf46e75a8c2c83a774c8831a8|90532f|f1eed0|1993|w|
Dis-moi que tu m’aimes|Ninho|132929042|9bd60630a8171f927e16bfe873f19162|e0e0e0|4a4948|2017|f|r
Piano|Werenoi|3340153351|1725aff05c17ebf9488212719b68d2f3|c07860|5d3428|2025|f|r
No Scrubs|TLC|1075781|6dd5f40e7688ba155a5ef557977e95d3|2b312d|bfcacf|1999|w|s
Gangsta’s Paradise|Coolio|1584416372|a123b2c32996a8c8664a82cb4219ce0c|968a3c|412a49|1995|w|csu
Shallow|Lady Gaga et Bradley Cooper|561856742|88a8288e14f61ffa39c14ac2ef9210d8|d0b66c|d1ceca|2018|w|c
Nightcall|Kavinsky|2992806421|c95fdb7a15907c0c2d4e2ee999beeb05|0c4a7a|1ea9db|2012|f|ce
Libérée, délivrée|Anaïs Delva|72427143|a81e4dda1a1a75f0e742247760e66f79|0f609c|5ab4db|2013|f|ac
Ella, elle l’a|France Gall|46251471|42e4896decb76161c7551096a954f308|cf9f14|e0e0e0|1987|f|p
The Fate of Ophelia|Taylor Swift|3579685431|d0bed55a0efb3c5c3ddb3dacda67d9b3|978a49|56a788|2025|w|
Back in Black|AC/DC|92720046|41041b14873956eff0459c8ea2c296a8|1d2623|464b4a|1980|w|k
Don’t Speak|No Doubt|24246391|97b81fddd1fa280adb7ebc41c5a255e6|b0b3b4|252726|1997|w|
Sweet Dreams (Are Made of This)|Eurythmics|561836|364f0d4ea4b5452b59e6664b9e5480f0|a7a7a7|e7e1cc|1983|w|p
Messy|Lola Young|2815968782|41b98b2c9cf64689c4c77569610e3cf1|ce2228|c28177|2024|w|
Can’t Hold Us|Macklemore et Ryan Lewis|61424044|238f1c36e8445fd162d1d53b8181ecb5|7b6c3f|363428|2011|w|u
Africa|Toto|1079668|153332e88a14255a8c3d5959a5a21882|c62a37|644437|1983|w|
Die with a Smile|Lady Gaga et Bruno Mars|2947516331|4bd5903f4ce8f2601916bfadb44efe8a|1493c6|072f45|2024|w|b
Enjoy the Silence|Depeche Mode|68515055|e73716d037ee24f1331a8c0332526590|2b9ed0|17627c|1990|w|
Locked Out of Heaven|Bruno Mars|62724015|2ae8e9f1714cc6cc9393f7873008f45c|dad0bd|403326|2012|w|
Birds of a Feather|Billie Eilish|2801558052|5d284b31cb9ddeb1a0c79aede5a94e1c|0f2c44|666962|2024|w|
Do I Wanna Know?|Arctic Monkeys|70322130|64e54e307bd5e2bdb27ffeb662fd910d|16282c|a1a5a6|2013|w|k
Someone You Loved|Lewis Capaldi|582143242|9a49265adb09ef5c1ae4920f8420e5ae|16162c|b7c4c3|2019|w|b
Without Me|Eminem|916424|ec3c8ed67427064c70f67e5815b74cef|6c0d10|a85021|2002|w|bu
APT.|Rosé et Bruno Mars|3050380851|258e6042338ce64bb4157c0c94b232ac|f06b8b|894554|2025|w|p
Forever Young|Alphaville|698274|3cba7135b09c8e54f36a85ab857c5dff|b25123|dfc5a8|1984|w|b
I Wanna Be Yours|Arctic Monkeys|70322142|64e54e307bd5e2bdb27ffeb662fd910d|16282c|a1a5a6|2013|w|k
Umbrella|Rihanna et Jay-Z|925106|91276466fbc876d96be9e6926060af60|309a9d|b3292e|2007|w|p
Bohemian Rhapsody|Queen|4091937401|0b56f4eee05fa1ea753c5654b2cdb70c|cfa953|a25539|1975|w|ck
Beautiful Things|Benson Boone|2704682202|71ca8c4c88fdb45381c4291bd4233ff6|be8046|212c31|2024|w|
J’t’emmène au vent|Louise Attaque|983238|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2|1995|f|g
Save Your Tears|The Weeknd|908604632|fd00ebd6d30d7253f813dba3bb1c66a9|652513|b3804d|2021|w|s
Diamonds|Rihanna|60978718|a1b2457fcd12bb9ed5488e4bbd01ec25|6d6d6d|2b2b2b|2012|w|b
Lovely|Billie Eilish et Khalid|486928932|910033ba5cd64291a921061c8e8ba85a|eee8d3|6c5239|2018|w|b
Wati by Night|Sexion d’Assaut|5639255|00cb64e8f7241cd51899b88a616eecf2|b8494e|928885|2010|f|r
Wonderwall|Oasis|985745702|ddb062c517401ee74d8a4df6f895d75e|585049|d8e7e8|1996|w|k
Je t’aimais, je t’aime, je t’aimerai|Francis Cabrel|72066529|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1|1994|f|b
We Found Love|Rihanna et Calvin Harris|14525574|5199f89d5113a83b5086463d5d0c9415|e4e3dd|24211e|2011|w|
Sous le vent|Garou et Céline Dion|871455|714c238edcb37ccb8c1a002501cddac1|0d6487|d0dee9|2001|f|
Cartier santos|SDM|3015707071|640220bd3d80561118391eef3a24fb53|788e95|36393c|2024|f|r
Running Up That Hill (A Deal with God)|Kate Bush|2173954687|22fedaf5d2b0ac8977b93bc1db7a4a2a|a07eb3|5c354d|1985|w|c
In the Air Tonight|Phil Collins|134036212|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1981|w|k
Alors on danse|Stromae|6297555|43bd78a4753df33da9efc2207c4286ee|2b326e|eec3a3|2010|f|ep
Macarena|Damso|354918041|79ba3cd515942d1dc62f49f859a374fd|765122|212121|2017|f|lprt
Air Max|Rim’K et Ninho|2937703911|419974623c085aed168ead0c6bf0997a|31a5bd|5c5d5d|2018|f|r
Sweet Home Alabama|Lynyrd Skynyrd|24949681|cb4c2efc2d1f2877ae6457d1feddc31b|debe2e|f4e0a0|1974|w|
Uptown Funk|Mark Ronson et Bruno Mars|92734438|3734366a73152d0367a83a4b09fd163f|ded644|6e6e57|2014|w|dp
Under the Bridge|Red Hot Chili Peppers|785176|e3f1bee87b1d5d1313641762f375a3fb|493e23|a22e31|1992|w|k
Viva la Vida|Coldplay|3157972|eede3cd0dc3a5a87c7a5b1085b022e2d|736556|bab0a2|2008|w|k
Thunderstruck|AC/DC|92720102|e715766b21a8db6076f6a9a89e25cf82|d13036|9ba9c3|1990|w|k
Un poco|Ninho|479801712|1e8f03c4e6d13997881165f8def03edc|2d2a2a|c7c5c5|2018|f|r
Don’t Stop the Music|Rihanna|925108|91276466fbc876d96be9e6926060af60|309a9d|b3292e|2007|w|p
Ciel|Gims|3045169941|44085ed4a534386f2baef3fac0c4333d|4d6c76|84a1a7|2025|f|r
Dákiti|Bad Bunny|1122450992|aa6aa7ac356ad9d6c578cccd1a62c394|ef8461|5c4236|2021|w|l
Still Loving You|Scorpions|14299463|948018bb2183e9b6b26cbf7e6a3d3c9a|222223|6d6f70|1984|w|bk
Love Me Not|Ravyn Lenae|2755315691|9801ef458ad49afbc613ca2abeb79734|311e1b|9f866c|2024|w|s
Another Day in Paradise|Phil Collins|134036248|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1989|w|k
Dernière danse|Indila|74427067|6efb3506ac68e18e23d8f62d8b38ebfb|8f8e95|40373a|2014|f|
Levitating|Dua Lipa|1124841682|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1|2021|w|pt
Quand la musique est bonne|Jean-Jacques Goldman|7120489|e097e40cc3c1654acfa342db8cee4298|868a89|242923|1982|f|p
Maman ne le sait pas|Ninho et Niska|652380252|ac0ec199892ba83b2f8969a592530a79|1396c5|a39e8c|2019|f|r
Empire State of Mind|Jay-Z et Alicia Keys|90533119|e0edb930ad843bb002c04956a81ce7de|7d1e21|d2d1d5|2009|w|u
Rather Be|Clean Bandit et Jess Glynne|73982869|3193132d50c74a62d1cd419fa170139a|1c6668|85b7c2|2014|w|et
The Scientist|Coldplay|3098840|5ba1787e1ec36dbbca38ff01fea8fb21|e0e0e0|a7a6a2|2002|w|bk
Believer|Imagine Dragons|528330441|247b228179aea3b083eef43522b78b45|dbbb32|1b3743|2017|w|
Beggin’|Måneskin|437046332|355a389b0f2d8766e66fb17e0f9dee01|d56776|7e8c91|2021|w|
Girls Just Want to Have Fun|Cyndi Lauper|72194071|48bcf7415317ec8dc1181ee55b4b0aeb|33688b|ae544b|1984|w|p
Goutte d’eau|Ninho|652380182|ac0ec199892ba83b2f8969a592530a79|1393c4|a7a390|2019|f|r
Stressed Out|Twenty One Pilots|99976952|dbbde1014cda9b101412a8e27add0ad2|573c39|989898|2016|w|
Encore et encore|Francis Cabrel|72064788|a382cb24da890f248c9da15ddc717378|d8c25c|806a42|1985|f|
Knockin’ on Heaven’s Door|Guns N’ Roses|505510232|c32f893b8670d5a3d9b1e70078bbc8fa|1494cf|2a3392|1991|w|bk
Est-ce que tu m’aimes ?|Maître Gims|106095086|a3878ba440ebc7e2d74c9454bfa21405|6a6063|221f23|2015|f|r
Back to Friends|sombr|3151351511|37a20b62f754b7ff5a9a29a8f2fe9d27|2b2b2b|898989|2025|w|
Still D.R.E.|Dr. Dre et Snoop Dogg|128743581|0d9a24d054cbc5ab11843beed9f1422b|212121|9d9d9d|1999|w|u
La Isla Bonita|Madonna|678372|43a8e2b1b035391f58b0927cf1040bc4|3c3861|d7d3df|1987|w|t
Disturbia|Rihanna|925118|91276466fbc876d96be9e6926060af60|309a9d|b3292e|2008|w|
Tu connais|Werenoi|2459444615|aa9617363e2fbc9cdeec3f663bc825f1|24282d|6d6e70|2023|f|r
Emmenez-moi|Charles Aznavour|89572411|fe30e29fd9cf285df42d9c32ab18df26|da8916|93634c|1967|f|
Tití Me Preguntó|Bad Bunny|1741494317|b29d1070377b784384c2456093f96a66|d32115|e8aa18|2022|w|lt
Don’t Stop Me Now|Queen|4092329741|4b8ab9c1f112b63c07e3983b98e98006|766c71|343436|1975|w|ck
I Feel It Coming|The Weeknd et Daft Punk|136889434|134778e4c4f19ea71c82408300925a9a|d5153a|dbb316|2016|w|s
Si Antes Te Hubiera Conocido|Karol G|2846442802|8d2d13e0170f7eccc31f6b1038a870d5|98613b|352316|2024|w|l
Chasse à l’homme|Niska|408868942|e8d42b1801bee58f6f4ca312667b7d84|c19454|5295a4|2017|f|r
Jaloux|Dadju|562148732|01dbf7979fdba6d83586d01ec07fa808|8e6748|427378|2017|f|
Sous la lune|Jul|701987352|b8472fc37fca9e1fbbbb38499075eb0b|604faf|1d194a|2020|f|r
Sailor Song|Gigi Perez|3012786851|a1d1e955d73e18821b5d3f3d22fceb6a|e0e0e0|3d3d3d|2024|w|
La bohème|Charles Aznavour|3413187|4a745ed02e6678ab0e1f85ad45f3d701|e1c2a9|2f2b72|1965|f|b
Meuda|Tiakola|1759430967|e760d4c6154c45759ebd2b8c0091c61d|b41523|aac6df|2022|f|r
Starboy|The Weeknd|136889400|134778e4c4f19ea71c82408300925a9a|d5153a|dbb316|2016|w|s
Dans les yeux d’Émilie|Joe Dassin|596537|94c6a1a266ad1ffaa4ee94937760a8e2|cf9c3a|e2c18a|1977|f|
Un autre monde|Téléphone|3135726|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421|1984|f|gp
Ma jolie|Jul|378114151|c14025e98d292b58ee236c91ff60b443|7c6c5c|342c26|2016|f|r
Shape of My Heart|Sting|530979521|e2491c22fb19c154e46b449ff7aa7a62|ecd03d|908c3f|1993|w|
God’s Plan|Drake|533609232|b69d3bcbd130ad4cc9259de543889e30|333333|6e6e6e|2018|w|u
Spider|Gims et Dystinct|2781673612|846d8e6289dfa92953e7b5bcd22683b6|212121|980f10|2024|f|r
Livin’ on a Prayer|Bon Jovi|538660022|1f0365311a9d03c267f175e0ef79f40c|df8691|515558|1987|w|kp
La boulette|Diam’s|3437034|05490ffeee00a99568b3189f6ab41e37|292823|898c84|2006|f|pr
California Dreamin’|The Mamas & the Papas|2321278|dfa9363d1ff6372e0e321dbc9da46ec9|e2a559|b0533e|1965|w|
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|884041|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1979|w|dp
L’aventurier|Indochine|1132150|184c410ed1a734d985ae85211f7ab313|e07231|624631|1985|f|gp
Sunday Bloody Sunday|U2|1579265|c66b126bb3afe75c7fedd62f9df4956b|d22b1b|d77870|1983|w|k
One More Time|Daft Punk|3135553|5718f7c81c27e0b2417e2a4c45224f8a|353e52|865d1f|2000|f|ep
September|Earth, Wind & Fire|487484142|18f41ecd3781fb96bffa2b0b49955db5|eba938|301d16|1979|w|dps
Phénoménal|Jul|3314018771|6db644d0b5c7801332ee580df98b931b|cd3417|dd7c63|2024|f|r
Petit génie|Jungeli|2527530731|e29532646a0283b143714e13c22686d2|3e92ea|d9d716|2023|f|
Hymn for the Weekend|Coldplay|114811546|5df065fdcbaffd0f83d09789bad9d2db|2664ca|d6667f|2016|w|
Bené|PNL|132123626|3722b6f876813ecf4bdf75443bf02da1|e4a817|92206a|2016|f|r
Un peu de haine|PLK|737940742|ba1140375fa2c377325cff4629e64082|4c9aaa|86cfda|2019|f|r
As It Was|Harry Styles|1703487577|b0e936124f59e669ddba02ebe5893f95|bc9969|e0d0b2|2022|w|
La bandite|Jul|767071002|115c03334d395798d9e7933b65698ed2|f4c3b6|c27574|2019|f|r
Flowers|Miley Cyrus|2105158337|98610629a40996b61b3d24bd5ab8c2e1|0d5d82|8ba9ca|2023|w|
Shape of You|Ed Sheeran|139470659|107c2b43f10c249077c1f7618563bb63|15a6d9|126789|2017|w|t
Mauvais garçon|Helena|3098100311|1280be231e0df944158fda9f55de0696|515f8a|25283d|2024|f|
En feu|Soprano|576857882|6654fc4964106a5e535f68aa8616f852|14b9cb|0e778e|2016|f|r
Love the Way You Lie|Eminem et Rihanna|6461440|be682506145061814eddee648edb7c59|a8b9c9|4f4f53|2010|w|u
Right Round|Flo Rida et Kesha|4162078|5b3f74432c67d166d5d69139a651c97f|a78553|5f4737|2009|w|u
The Winner Takes It All|ABBA|884035|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1980|w|
Mockingbird|Eminem|1109739|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2004|w|u
Perfect|Ed Sheeran|142986206|000a9228cecfcc7c2093d9cd7bb66447|4abfdf|1175af|2017|w|b
We Are Young|fun.|16501728|5f7bd91e2d91ce2d308ee754d6821ff7|34282d|e6e6db|2012|w|k
Imagine|John Lennon|7193834|2675a9277dfabb74c32b7a3b2c9b0170|56736b|a4baaf|1979|w|bk
The Kids Aren’t Alright|The Offspring|137233986|f7d8a61b8c4b118e642acfb3db0a45a1|0d4781|c4c63a|1998|w|k
Only Girl (In the World)|Rihanna|13529563|3a12c64bb52a167944783878ffe41f02|b42271|e37a83|2010|w|
RR 9.1|Koba LaD et Niska|667799802|ea90a5377f4e65d8432e7f350e1dee1b|06183c|505856|2019|f|r
Bette Davis Eyes|Kim Carnes|3153065|a49a8fa4ba167dcb8227edfdab793b91|e79346|231f20|1981|w|
Yellow|Coldplay|3128096|970dce98eeea6729244c0ae71707a83d|cc7c14|212121|2000|w|k
Réseaux|Niska|408868832|e8d42b1801bee58f6f4ca312667b7d84|c19453|5295a5|2017|f|r
The Chain|Fleetwood Mac|63480992|9732751ce91d786dcf30069853697078|f9f3c7|212526|1977|w|k
Copines|Aya Nakamura|576851242|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|0d316a|2018|f|t
Les lacs du Connemara|Michel Sardou|882920|e53e5f3d98300714b72dbe6903292035|d78f5c|30423a|1981|f|p
Pumped Up Kicks|Foster the People|15546830|fc73624907c40d356ca26152754cef43|ac954f|bfbeb8|2011|w|k
Il avait les mots|Sheryfa Luna|579936282|f08759a4730061fc0de4290a7ec06e10|cc1816|ba7a5c|2008|f|
Ninao|Gims|3242688291|2cd8dd5a5c11af547204abae0da5be24|d1a164|b74a28|2024|f|r
Melrose Place|KeBlack et Guy2Bezbar|3301821051|5911b693cfb4adda3e3944b9f7bddd3b|241e20|715046|2024|f|
Crazy in Love|Beyoncé et Jay-Z|609244|1ea1a631aa5235bbd0063643beb96fa8|8b644f|92a1b0|2003|w|cps
Greedy|Tate McRae|2444176345|ef25b6bec265332a059879f45d33cd7e|dedcdf|292929|2023|w|
Gata Only|FloyyMenor|2638201552|2b637eeb2dadc47f968313f017d2546c|c31d1f|5f1413|2024|w|l
Your Song|Elton John|880181|dba55570a13a8be5d20e457a75091dd5|c99f49|bbb7b3|1970|w|b
Riptide|Vance Joy|83841464|d3f67e81d134e4036fd2e68a062210c4|afa69b|eeebd3|2014|w|k
Don’t Stop ’Til You Get Enough|Michael Jackson|15586296|9a1084ee1062fd9cd8dbeb1a8978351d|b2806c|70a9b0|1979|w|dps
Freed from Desire|Gala|6907156|479a6495cefe8a34acc064788f715337|bd7c45|6d350c|1996|w|cept
How You Remind Me|Nickelback|71828723|bc844f574c47ba2f0db583115916472f|4d4b4c|93908a|2002|w|k
Ma meilleure ennemie|Stromae et Pomme|3289333861|7848f386b4b919bed2ea4daf49af163c|b12212|420c07|2024|f|
On s’attache|Christophe Maé|790933|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f|2007|f|
7 Rings|Ariana Grande|629899842|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26|2019|w|
Bolide allemand|SDM|2081099277|82e46172fe6ace4c287cde4a8f1c8392|06343c|625e57|2023|f|r
Ta marinière|Hoshi|591160032|367a164219326b9300772d0c0077934f|e6e317|e4dfd9|2018|f|
Deux frères|PNL|783256992|6e14fef7ed2c5684a36badd00b693036|5a8ec5|28335f|2019|f|r
Happy|Pharrell Williams|701326562|a1939a9a40dc97ed404cc4597c6a32bc|e2b436|572f27|2013|w|cpt
Ma philosophie|Amel Bent|565420|6a10abd77e2794541f2ad9836de961fa|dfdad5|94897d|2005|f|t
One Dance|Drake|124603270|56bdb7a86a27fadb96332c0c8f1b8e81|3e4a51|909a9e|2016|w|tu
Reine|Dadju|429974992|fb8bdd37b846a6249f59f0a9ab1d9b12|4d6c79|a3bdc3|2017|f|
Stayin’ Alive|Bee Gees|139138743|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3|1978|w|cdp
Otherside|Red Hot Chili Peppers|725261|5e61e8290a4d1d64ca58920656c9602d|1593d0|c83f22|1999|w|k
Jefe|Ninho|1572268722|eb4290d46e35397743bb64d5a5efcfbd|5192a9|ae9786|2021|f|r
Pepas|Farruko|1411181832|1b88acc901e3beff139b5b4eea025802|e8d618|e78975|2021|w|l
Je te promets|Johnny Hallyday|2308590|5e834c0767640de0e4feee00f7c5e82e|1975a9|df7f42|1985|f|b
Seven Nation Army|The White Stripes|1153182282|ed0929a4c44d77c4dc524a10748fc2f6|862227|e0e0e0|2003|w|kp
I Was Made for Lovin’ You|KISS|2267042|22abb990857654105f908a558ea78bc1|dc6c52|d5d4cb|1979|w|k
Family Affair|Mary J. Blige|1161679|a3939a5b62df412e83d898dfd85035c9|7d5534|d5eed2|2001|w|s
Bad Habits|Ed Sheeran|1409072752|63af28b4e046c59293eaf313be13f8f7|da1816|790c0d|2021|w|
Take Me Out|Franz Ferdinand|4315684|f274cdbda80d97a785e001848378dd29|d89215|f9f1c7|2004|w|
Il jouait du piano debout|France Gall|46300831|e66fd76a84fa2b80d972a3ca6c902f2d|c5c8c5|1d2125|1980|f|p
Skyfall|Adele|82715364|81e6d7baa7f47b804704922412e7a014|095958|1d2025|2012|w|cks
Clocks|Coldplay|3098841|5ba1787e1ec36dbbca38ff01fea8fb21|e0e0e0|a7a6a2|2003|w|k
Mourir sur scène|Dalida|1165849|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328|1983|f|
Pump It|Black Eyed Peas|7375556|595ae492a34647054ea30d805096d5b5|6e0d0b|de833f|2005|w|ptu
La groupie du pianiste|Michel Berger|46280411|63f38e23e016e4a83c1bb9c49622be99|be7853|63493b|1980|f|p
Andalouse|Kendji Girac|98356864|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244|2014|f|
Snow (Hey Oh)|Red Hot Chili Peppers|680518|a3a4028b1192c50d82a579439cbfc4af|e6c856|8d601a|2006|w|k
Rockabye|Clean Bandit|134527024|c168fe238cb18692aa566791c7c6618b|569bcd|3c5989|2016|w|e
Siffler sur la colline|Joe Dassin|561690|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1968|f|t
Compliqué|Dadju|700948842|4cbf56222368af2d5d1f2511098a60cf|5911a8|54ee97|2019|f|
What I’ve Done|Linkin Park|676847|2dd699adcd68089f49f3ab558a2bd296|eff9c7|2c2b2c|2007|w|k
Je l’aime à mourir|Francis Cabrel|72064735|2218fe277825a78273be07eb26e83b6b|c0936a|e5db19|1979|f|b
PARISIENNE|Gims|3484365861|27172f7b9fc3dfaf4e875cec800d31ef|4c0a07|cbaf3d|2025|f|r
Englishman in New York|Sting|2525863|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1987|w|
Je te donne|Jean-Jacques Goldman et Michael Jones|730166752|498b95a47915689feda513c76839a86e|c77e76|ebead5|1985|f|
J’ai demandé à la lune|Indochine|870090|9675b4e3f8831b8dd027b78d97903727|c8373b|751c21|2002|f|gp
Obsesión|Aventura|64848628|84f4f4e7477c433f449107b671ffab5f|aa8263|d03325|2004|w|lt
Time|Pink Floyd|116914022|e635a8510c1a74bc089b3566ebbb9cb8|ec5a3e|d9c616|1973|w|k
Mistral gagnant|Renaud|5151905|83a7a070a8239c8d479fe2eb7ee38408|cdcfc0|a85946|1985|f|b
La tribu de Dana|Manau|2150228|61386ee14b64cf72cde1e98f34764f02|e18b2d|a94326|1998|f|pr
November Rain|Guns N’ Roses|1169683|546fe1eca5d3bf48c6a48fb3c0ddac63|dabd16|c1132a|1992|w|bk
Smalltown Boy|Bronski Beat|428735732|5656707f92ecf4d061614498b9d926e8|af1126|cf1439|1984|w|
Another One Bites the Dust|Queen|4092324041|156c197582a4d4b40e17d72b79d3df62|908e8f|272626|1981|w|dk
Come and Get Your Love|Redbone|392284592|1a4229718dd780601754c5d79f612bc4|b2231d|ca7166|1974|w|k
Let Me Love You|DJ Snake et Justin Bieber|129632340|6a52e1bbddc750c996a66b0ccfa4370c|dfb776|add1db|2016|w|e
Popcorn salé|Santa|1682630947|adce6df9d2ec9c2af18ff613700c4f5e|e0e0e0|a1a1a1|2023|f|
Everywhere|Fleetwood Mac|664444|662706e98f7e16249bf7d8e65b4974ff|b19c72|4b4c2c|1987|w|
Wannabe|Spice Girls|3133738|18c4f2d9608910a2b8eb1835052e895b|c3352b|e0e0e0|1996|w|p
I Wanna Be Your Slave|Måneskin|1279728532|c597e4485f992fd3fdb43deba021e1cb|9b5636|4a2512|2021|w|
melodrama|Disiz|3558373981|f2d340d41d5612ed3d875e64c300c732|3e4a91|b5cbf3|2025|f|r
All of Me|John Legend|70079770|e9a170ca0ae06918f9baa6cb109fb321|932324|c3b2b2|2014|w|bs
Wind of Change|Scorpions|927900|98b6e4c7ed01378305cc9b1946705c1f|b1b6bc|697072|1991|w|bk
La quête|Orelsan|1544258312|974e863966461c44768f0732752695c9|287390|a1201b|2022|f|r
Sarà perché ti amo|Ricchi e Poveri|636405|9f173ad75f8deb47cc739208fac80e08|1a497e|b64d41|1981|w|t
Good Luck, Babe!|Chappell Roan|2728070371|377470fb0413c43587769a7dea37f691|853626|d2bfac|2024|w|
Grand bain|Dadju et Ninho|993593402|87d16df16bd9610f6c5a6a93bf680124|5c6975|252b30|2019|f|
Bella|Maître Gims|72717420|a48a99f7fd9c42d9de770de4543b4b86|cccac6|95918f|2013|f|prt
Toto et Ninetta|Jul|519797812|6dbd163dd100518fa8d3d9c54f1f229d|5198c9|244e75|2018|f|r
Feu de bois|Damso|511840232|a7e70a6c1b60e157aea69edcbc4226e8|1e2227|555a5e|2018|f|r
Le chanteur|Daniel Balavoine|886301|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1978|f|
Scar Tissue|Red Hot Chili Peppers|725254|5e61e8290a4d1d64ca58920656c9602d|1593d0|c83f22|1999|w|k
Should I Stay or Should I Go|The Clash|69962764|dcb57e195538467662fbce4492f89c20|eaead1|8d8d51|1989|w|kp
Soleil Bleu|Bleu Soleil|3278913111|816c68eb4c2eb99b5fd5a15843d57c19|81cbf2|f9c7eb|2025|f|
Die for You|The Weeknd|136889432|134778e4c4f19ea71c82408300925a9a|d4153b|d9b216|2023|w|s
Fever|Dua Lipa et Angèle|1120361182|d2b744e8064d058756d0d84ebdbe2025|b13737|e5ad8d|2020|f|e
Vampire|Olivia Rodrigo|2440763155|4bb79214365c0049e031f5e2caae4752|443e72|c4a088|2023|w|
Toxicity|System of a Down|15523793|6baa3ad626e859f67bbddae6528fd949|825c34|b59f8f|2001|w|k
On se connaît|Youssoupha et Ayna|62766452|d9130e55513f5f4bf08e0cab748e819e|e0e0e0|303030|2012|f|r
Iris|Goo Goo Dolls|4290138|fb8ad0c24c1a3fef50c7ec20f157923b|a8ced6|788c9e|1999|w|bc
WHERE IS MY HUSBAND!|RAYE|3548216281|924237f02fb85d4c849ab324ff42b30d|b1111c|e9646a|2026|w|
All the Things She Said|t.A.T.u.|884756|8841b5913fc52e3868f0ca4a7cb4342b|bf8559|e0c4ae|2002|w|
Sunflower|Post Malone et Swae Lee|602456552|1aa3dfe91b3e5d3bc71eca6b6e9c8d39|d81529|c7cff9|2019|w|c
Like a Prayer|Madonna|664507|cb3560d83ededa230d78f7bf047c583a|cc977f|784c40|1989|w|p
Starships|Nicki Minaj|28852751|3de7484240aaf23e129662c5914707df|cc713f|e5b489|2012|w|u
Laboratoire|Werenoi|2194930657|cda4398516c617de5470406389cbd78b|513819|9e8563|2023|f|r
Easy Lover|Philip Bailey et Phil Collins|102241218|0b2bf590110879b3b7e2d94b9c1e9db4|5d4731|a38562|1984|w|s
Havana|Camila Cabello et Young Thug|447098092|824145a71e397185d8a1abe57842430c|a25a39|e0ad7b|2017|w|lt
On était beau|Louane|416171292|439d4f3aa4b57920ac788853984c83b3|9bd1db|d1a379|2017|f|
La corrida|Francis Cabrel|72066525|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1|1994|f|
Mr Ocho|SDM|2081099267|82e46172fe6ace4c287cde4a8f1c8392|072e3c|5b5751|2023|f|r
Wish You Were Here|Pink Floyd|116914042|cb029c785b8d0cd624ddee9d4127ceff|a6bbda|576661|1975|w|k
Yeah!|Usher|13783449|b89c20012cccb051c8a4e04d98386f95|765340|c6a587|2004|w|ps
Game Over|Vitaa et Maître Gims|72544835|11744a714666d225845be42d004a7c93|eec8b0|6f6682|2013|f|
Bitter Sweet Symphony|The Verve|398570642|ecc7727e897198892b98e7c019fba45f|5d6038|bcb286|1997|w|ck
I Want You Back|The Jackson 5|4188287|6097a6304e58084181a2419595d88945|90634f|db956c|1969|w|s
Heat Waves|Glass Animals|1040154662|04ea51c6eb90a6208f2e47da861cf1a5|eb45ba|d3c2f9|2021|w|
Starman|David Bowie|107471926|23bdeda0503dec55e7ba6a9f56d0c3c2|b67d45|59422e|1972|w|
Espresso|Sabrina Carpenter|2743578151|e3221287a77eb262944e6528766eeba4|adc7d5|e4a87c|2024|w|pt
Le paradis blanc|Michel Berger|46307091|33035f226d5a01b14d6d1de3a8d1f7d3|1176a7|09365a|1990|f|
Merry Christmas|Ed Sheeran|1568002692|dfa891eb4f7c64820806e9469c505d96|c8715d|f5c6b8|2021|w|
Dancing Queen|ABBA|884025|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1976|w|cdp
Solitaire|Werenoi|1850878587|465f62162e3e4b48c655d086f61602ee|938b81|60593c|2022|f|r
This Is What You Came For|Calvin Harris et Rihanna|123883254|b8af7ff13a47e2775307299843da9b36|1431cb|0c1a6f|2016|w|e
Fix You|Coldplay|3106505|8a1a3e7c5e46b5f763328d95431ac19a|06293c|d18527|2005|w|bk
Résiste|France Gall|46307001|c8d29ebe164252a86c614c9bf2e9f69d|a52326|c17959|1981|f|p
Me gustas tú|Manu Chao|71608366|8453da83592b1ce09febf8af0e7751b8|e8d919|64bbde|2001|w|l
Dreams|Fleetwood Mac|63480987|9732751ce91d786dcf30069853697078|f9f3c7|24262a|1977|w|k
Basique|Orelsan|414838122|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a|2017|f|r
What Is Love|Haddaway|3786149242|3fb1136475de9b9159ab8ab9a3773ed4|8c0e12|172b22|1993|w|p
Imagine|Carbonne|2767945501|fc62d409f817e06e5b2ec4c7b7a4240a|c8b8af|603b23|2024|f|b
Le monde ou rien|PNL|110805984|3c0d34f7576d81c8f269570d9806fb88|cc1442|14232f|2015|f|r
Partenaire particulier|Partenaire Particulier|2838140|090ffaf196fdc94fc3dbee3dfb866704|575657|26211c|1985|f|gp
Stay|The Kid Laroi et Justin Bieber|1425844092|dd6fe7fa9267185c4b835bd4f155d1d2|1d99aa|164f5a|2021|w|
Don’t Look Back in Anger|Oasis|985722002|c4368c79bbe5c88b38b5c2a2527c51e5|894b2c|e2b554|1996|w|k
Babydoll|Jamie Miller|4290658002|408f1d7b222c5943a8ce05442bbb497a|cc7446|5d5642|2026|w|
Le bleu lumière|Cerise Calixte|136864432|bbfc55c19870c019149e51710843196e|479acb|0f5b97|2016|f|a
J’me tire|Maître Gims|72717406|a48a99f7fd9c42d9de770de4543b4b86|cccac6|95918f|2013|f|r
Coup de vieux|Bigflo et Oli et Julien Doré|1794017797|cf5b3c8f8731b2c306e128c910b66575|ca8142|622d17|2022|f|r
Petrouchka|Soso Maness|1374440512|7e57ff7f3a3a47d9942e675722ef5076|8caed3|998578|2021|f|r
Toxic|Britney Spears|15391618|8a2b95cda407d004d829831d20e2e20b|0f7698|68a4c1|2004|w|
Balance ton quoi|Angèle|546875572|4a2360324af313f73b56fd1f7faaac88|8bc1d5|c07857|2019|f|p
Killing in the Name|Rage Against the Machine|62082829|73a4d0cb2f3ec27583b9e0bc724b50c7|606060|212121|1992|w|k
Blanche|Maes et Booba|853219452|b0122ae8efd3951902e1f01673a4f219|485e67|c1b4a7|2020|f|r
Désenchantée|Mylène Farmer|2425807|f905141f169ecf733b9540393778c3f5|d36f34|e9ce8c|1991|f|p
Scarface|Booba|143859856|fc6b9ffb6d86733a81d3ce841bbfaca2|4d4d4d|909090|2011|f|r
Faint|Linkin Park|14628999|882448ab63952aa16e502c82db2df160|a69174|212121|2003|w|k
Enemy|Imagine Dragons et JID|1535046792|59e97030824a55b87304485e549a2451|d91e15|271640|2021|w|
The Real Slim Shady|Eminem|1109737|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2000|w|u
Dommage|Bigflo et Oli|422283402|488600fe310b0efbd91f6f99fb176032|517286|97afb3|2017|f|r
That’s So True|Gracie Abrams|3047560351|967769c4612d74e8f5c7da8798b28e13|d5a67e|8b6649|2024|w|
Kids|MGMT|536485|751372bcbd63a38e6ec6ef8bd448d687|b61d32|a293b2|2007|w|
Against All Odds (Take a Look at Me Now)|Phil Collins|134036426|d74bc3362822f21125e1bc5778e3cd13|56686a|1f2b2a|1984|w|bck
Cosmo|Soprano|576822202|61a126ecfaebe0a924e4c894928e0583|e0e0e0|564c19|2014|f|r
Dark Horse|Katy Perry|71645436|fe781ecd9879a82beed80f6d3e80745b|dfb68a|985f4a|2014|w|
À l’ammoniaque|PNL|783256972|6e14fef7ed2c5684a36badd00b693036|5a8ec5|28335f|2018|f|r
Could You Be Loved|Bob Marley|2542703|8d66bb5d623fed6a464415dbc744df21|f4e08f|c34139|1980|w|t
Dust in the Wind|Kansas|855863|244d3ccecdf95e7117d26e2c7f3d37e0|ba7c4e|863631|1977|w|k
Sois pas timide|Gims|2892756462|b8aef8cc26ace563628bf41bb7fdcb67|d29a76|855d3f|2024|f|r
Stop The Wedding!|Ashe|4209416002|556af4b24a45d8fd6912014d706ff7d4|68699b|4e3b3e|2026|w|
I Want It That Way|Backstreet Boys|13141170|d61eaad8f321ea876a5f5c7219aae892|b2d1dc|6a90a0|1999|w|
No Surprises|Radiohead|138539157|7a378976d3ff1b1fd7b21ee0c7f95fa5|245f99|eacbaf|1997|w|k
Comportement|Aya Nakamura|357548311|a17b25872bc98b8c266a42d45f268d33|38393f|cdc0d0|2017|f|
Uprising|Muse|4195713|79845461299661387ade37f8e34d643c|d88529|9d3d27|2009|w|k
Mood|KeBlack|3250035161|86e39453eccc691ad9f0fc09785ed533|d32d15|0d0d48|2024|f|
Karma Police|Radiohead|138539981|05a186e0a859a36f9cd51cdae2158fe1|c0ddec|329acb|1997|w|k
Face à la mer|Calogero et Passi|132629130|fbecebeb55edda6227dc099e2d1648c2|242625|6f6f6f|2004|f|g
Great Expectation|SIENNA SPIRO|4115963491|829561655b52dcf1525d4deb452b0986|ef8e5d|f8d0b8|2026|w|
J’oublie tout|Jul|75867418|4b706cb4bc491163765f1daf29ce74ac|b3ad9b|4f4c44|2014|f|r
Caravane|Raphaël|3129431|368626f3f178b6925c036f0c76dc7335|202123|595d5e|2005|f|g
Choosin’ Texas|Ella Langley|3602074142|749ad2ad7609ec768e342bec41078095|9d1d1a|31508f|2026|w|
Stand by Me|Ben E. King|136710424|efe117f19e86acfddfb8d047f2d1ab06|dbcf20|9d8d77|1961|w|bc
NUEVAYoL|Bad Bunny|3171002981|d98eaccfbb945bdf68241d6de7fe6a49|73704b|172c1d|2025|w|l
Les rois du monde|Roméo et Juliette|5104476|23dc1d9b1186c1c3fb9e3745dac7fc76|c9182f|610e1a|2000|f|p
Le graal|Kyo|76108761|5201cca8fd2d1eef5bbde5111870ba17|ddc696|3c5b68|2014|f|g
Manhattan-Kaboul|Renaud et Axelle Red|624630922|13cfd6d90bd4705e344bf8d4abc87868|883a1d|f3d188|2002|f|
Song 2|Blur|3102130|1e6f6130ca0ccbdd0cde4dc2b05e6df9|e9ba1e|1173ad|1997|w|kp
Something Just Like This|The Chainsmokers et Coldplay|142706538|2ae6c01a51296a7ec6d89c96a4fac32c|1b3848|6c706e|2017|w|ek
Bad Guy|Billie Eilish|655095912|6630083f454d48eadb6a9b53f035d734|c1b7aa|212121|2019|w|
Bruxelles je t’aime|Angèle|1573406502|489741df6a97079ffb929c7c7cb9279a|366c8d|d8a87f|2021|f|
À nos actes manqués|Fredericks Goldman Jones|730170052|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323|1990|f|
Paradise|Coldplay|14299589|e0dd8263dfed37c50a868abbf65fd7da|b7454a|aaaaaa|2011|w|k
Calm Down|Rema|1873297197|07d4291391724a969f243406cc92be66|eca541|8f5c29|2022|w|t
Azizam|Ed Sheeran|3303979891|5cead25b9f21b10393427a0c463ae170|3f66a6|8ba9c4|2025|w|
Tu m’oublieras|Larusso|3528163|1304b43db2412a723e3bb883a00fa084|d56c15|8b3216|1998|f|
Tattoo|Loreen|2166864777|d84129b2da7661300fb9db545b0b7df6|5f5f5f|ccbeca|2023|w|
Les démons de minuit|Images|4108057|7db9815f0197eab20328b8ff4c98a8ad|ac563e|e79a5e|1986|f|gp
The Monster|Eminem et Rihanna|72160317|b6938db3addc3ccd9575d6d12220e466|a99f97|685f5b|2013|w|u
Bad Romance|Lady Gaga|4601933|113b8636fb6571bd9d6a50a5fe9b37ff|932a29|c27b76|2009|w|p
Rock This Party|Bob Sinclar|2634178712|f0bf426d9b1b203b5b63c32e306ed5e0|d01529|e8a119|2006|w|ep
The Passenger|Iggy Pop|3121463|2a84ce055806af659cafc43e1913f08d|d5cbbf|7f6c5a|1977|w|k
Sur ma route|Black M|76395840|b0c4fd4010f56d305bcb5bd65afb90b3|355989|ad8161|2014|f|r
Despechá|Rosalía|1841999507|b805ed7967bdc65386883cc3790459e7|2c9ddc|d58b77|2022|w|
Dernière danse|Kyo|614693|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2|2003|f|g
Kalash|Booba et Kaaris|62508659|b049cac43419981a0468ffd37cbe2aca|d72020|e9696b|2012|f|r
Doudou|Koba LaD|1578183982|ddcdd2279f0eb7d319166a2639dfcbb3|5b7275|b18123|2021|f|r
Escapism.|RAYE et 070 Shake|1925023707|87d3870a44a28f2ba5695e12059072b0|8d4735|46180f|2022|w|
Time After Time|Cyndi Lauper|72194073|48bcf7415317ec8dc1181ee55b4b0aeb|33688b|ae544b|1984|w|b
Recommence-moi|Santa|2754899851|6ad5fd037aaa875cfa9d7fddfebc1a20|ce977f|9a5f49|2024|f|
Three Little Birds|Bob Marley|530300641|c43e3b1d83e0107dfff7e4238096fe5b|ca884f|674839|1977|w|t
Let It Be|The Beatles|116348656|fcf05300b7c17ec77a6d01028a4bef61|db9978|b05041|1970|w|bk
Saiyan|Heuss l’Enfoiré et Gazo|2298100035|81fbd24d93ea1b074963a7c460c1ae4d|eca741|f7dcab|2023|f|r
Paris-Seychelles|Julien Doré|70785260|b4b1caef7426c5f7c240c5dc8976cb8a|9c8a73|5f4e43|2013|f|
Abracadabra|Lady Gaga|3214169391|2a769f6f0cce0ca9e129ce4b61f83973|b5a190|232221|2025|w|
Mosaïque solitaire|Damso|354917991|79ba3cd515942d1dc62f49f859a374fd|7e5928|212121|2017|f|r
Mwaka Moon|Kalash et Damso|416053412|0069382796f9627c85c8c30069b0238c|262827|cecece|2017|f|r
Rehab|Amy Winehouse|2176852|5772b495f0dcdf660d0fc88c4c38a3fa|215a77|b48d7d|2007|w|s
Black or White|Michael Jackson|15593566|d61de6d2173124f6cc53328a4668a3de|936243|3c312c|1991|w|
Roxanne|The Police|2525877|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1978|w|
Hey Ya!|OutKast|628266|f81783b6cc6030733cd475f820855562|d71f25|734335|2004|w|pu
Zoo|Kaaris|71678124|1592d2a42e992da187cb70f12994677d|ae9a4c|212121|2013|f|r
Pookie|Aya Nakamura|576851252|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|082556|2019|f|t
Soda Pop|Saja Boys|3531066331|c49c4a0fbd767f61633206ef9a3dbe51|ec89b4|a75765|2025|w|
California Gurls|Katy Perry et Snoop Dogg|17135110|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e|2010|w|t
Envole-moi|Jean-Jacques Goldman|730187022|8f86b380b23ed04b40704ae3c64149a0|d39f7c|f0ead0|1984|f|p
Summer|Calvin Harris|88936747|a72e5db10e9168cd6f5065fbe750cdbb|79a7be|30353d|2014|w|et
Casanova|Soolking|2352206125|1e5e094f83b30af22336998863538268|eb8233|7b411a|2023|f|r
Et si tu n’existais pas|Joe Dassin|561686|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1975|f|b
Lady (Hear Me Tonight)|Modjo|70179720|4684369d99d863c5f2c50b881463f1d0|8098c3|944c2b|2000|f|ep
Belle demoiselle|Christophe Maé|790943|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f|2008|f|
Amber|Zola et Koba LaD|2005008037|d3a602683b98e2d9408c33bb483d2b40|633325|b3c8c5|2022|f|r
The Hills|The Weeknd|106506512|eea9f7fc913300e40307a0ff70dc73cf|202321|c9c6c2|2015|w|s
Roule|Soprano|576857922|6654fc4964106a5e535f68aa8616f852|14bacf|78e0e9|2017|f|r
Flashing Lights|Kanye West|630827302|8c6578a2099561992fb7544e6826f767|8c347d|c97668|2007|w|u
Starlight|Muse|3590185|fc457d27a8c0b7fc6f9b56fb94e22a0d|ab4021|566ca7|2006|w|k
Lay All Your Love on Me|ABBA|76376863|36133053035ca8f184eb469901965ac0|7c6b45|2a2a1e|1980|w|dp
drop dead|Olivia Rodrigo|3965376601|b755e304f6639c3a231f9f67832850a2|d9d7d6|382922|2026|w|
I’m Alive|Céline Dion|14552292|177346106112348e15ec4f9add0c1ef4|865735|d4a770|2002|w|k
Petite Marie|Francis Cabrel|551991|fec7b3911430fde79d3de8fdc9a7c4c4|ebaf36|e6cf96|1977|f|
Sapés comme jamais|Maître Gims et Niska|106095102|a3878ba440ebc7e2d74c9454bfa21405|3b3c3f|948982|2015|f|prt
Fendi|Ninho|479801662|1e8f03c4e6d13997881165f8def03edc|2d2a2a|c7c5c5|2018|f|r
Distant|Maes et Ninho|834605542|b0122ae8efd3951902e1f01673a4f219|485e67|c1b4a7|2020|f|r
Autotune|Damso|366148531|bd1be3997cb1ec7452c5e39c9ea0decf|25292c|675e66|2016|f|r
Tombé sous le charme|Christophe Maé|67535294|2cb9bd73c8225eb64cf4cac91ea4a434|e6e2d9|b1aca8|2013|f|
Lose Control|Teddy Swims|2319265555|fb2f549900acdfaefeee8c718e42037b|bf4613|672c13|2024|w|
Love Yourself|Justin Bieber|112662368|340283aafac320864b207c420124ee46|706e6c|222120|2015|w|
Training Season|Dua Lipa|2661514912|d2d717350a1f2fcc7ef9fb01eb84163f|b89279|e2e4dd|2024|f|
S’il suffisait d’aimer|Céline Dion|627441|48661a4a6672225ea9d189892c99044b|cdb099|33201a|1998|f|b
Another Brick in the Wall, Pt. 2|Pink Floyd|116914094|2bea643b92a8fc6b19a23756f718cbd4|ea8890|dce1e4|1979|w|k
One Kiss|Calvin Harris et Dua Lipa|482990352|0397baea24f861db7ee63fb1c70391f9|163edd|2eacd9|2018|w|e
hate that i made you love me|Ariana Grande|4045817471|020b1804e8c8a2aba6770f5b2763847b|343434|898989|2026|w|
L’Aziza|Daniel Balavoine|886349|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1985|f|
Roar|Katy Perry|71645431|fe781ecd9879a82beed80f6d3e80745b|ddae81|f4e1cd|2013|w|
Ceux qu’on était|Pierre Garnier|2642921822|baa90f22946e96de73fa5c493dce7b98|cbd6df|8f8884|2024|f|
Wake Me Up Before You Go-Go|Wham!|15194531|3c1858a4aa5d732a60c8cfcf424f24ef|cc9d7f|202c2f|1984|w|cp
Paint the Town Red|Doja Cat|2387373015|ad4bfc2a374741218dd6498d04e323cc|9a1521|2e1414|2023|w|u
Ciao|Werenoi|2178180077|46818a98ec064849a42f07b8b6e24674|5c4021|a6845e|2023|f|r
92i Veyron|Booba|114438276|3ea4e7a79cb3b6b7cd6cc8b1419bc78a|1a1f29|555655|2015|f|r
The Logical Song|Supertramp|2503274|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1979|w|k
Eye of the Tiger|Survivor|576431|e66b5d3a40f69690c1633afb73cc590c|923235|d7c8b1|1982|w|c
Dolce Camara|Booba|2654111972|f51488d6f9e51886f658db1bb6ca4c00|60675e|272924|2024|f|r
Tout oublier|Angèle et Roméo Elvis|546875592|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0|2018|f|p
A.W.A.|Lacrim et French Montana|84310989|7be1153571325426f014c2d44de51747|242321|cfc7bf|2014|f|r
Tourner dans le vide|Indila|74427068|6efb3506ac68e18e23d8f62d8b38ebfb|919097|4f4447|2014|f|
Thunder|Imagine Dragons|528330501|247b228179aea3b083eef43522b78b45|dbbb32|1b3743|2017|w|
Égérie|Nekfeu|101764803|beb388822ee34e78a0e30c0436c6a299|e8a41c|b94a15|2015|f|r
Die|Gazo|1798370057|2bcbcb5b54085e978f3c7f7f34a80c1f|be9f86|552e1b|2022|f|r
Rockin’ Around The Christmas Tree|Brenda Lee|24136731|43fc7653ad99c1cc86334fa48b9532f1|d8152b|e85b66|2021|w|
Glory Box|Portishead|982678|5942b88996f33c82790023d5d99395d3|09285c|495e9e|1994|w|k
Djadja|Aya Nakamura|576851222|41fc3e7a3430f3a5e1c1780b57c3147f|eec64e|082556|2018|f|pt
The Nights|Avicii|90632837|6e58a99f59a150e9b4aefbeb2d6fc856|de944d|cb2c5f|2014|w|e
Patient Zero|Taylor Swift|4304169612|3b43f946f6478daf5233a41414c34067|6c0b2a|c87634|2026|w|
Paint It Black|The Rolling Stones|7818900|3aed94e2a791cd0f1a3ec5c306f65e9e|63c898|efe4a9|1966|w|k
Hotline Bling|Drake|124603286|56bdb7a86a27fadb96332c0c8f1b8e81|414d54|8f989d|2015|w|u
Zombie|Maître Gims|72717423|a48a99f7fd9c42d9de770de4543b4b86|b0aeaa|726c6c|2013|f|pr
Sign of the Times|Harry Styles|360301951|a41167cfcc7e840821fad5f5f5f91da2|d3af88|78442d|2017|w|
Salé|Niska|408868872|e8d42b1801bee58f6f4ca312667b7d84|c19454|5295a4|2017|f|r
Tchikita|Jul|132434634|50c3fbf871362f2fe45c9c1c4f25ce5c|152e2e|9c6041|2016|f|prt
La terre est ronde|Orelsan|13789085|df92a3f9eece374346452bea687278f1|364f66|753a26|2012|f|r
Hung Up|Madonna|679217|8e499d7b0e9be5b77eb6c2697e179fe3|b34a28|af4b85|2005|w|p
Les sunlights des tropiques|Gilbert Montagné|1142341|5d0ca9d8735b172ee9aba1b4b3ffa7cd|e2a183|5b7189|1984|f|pt
Wake Me Up|Avicii|70266756|ec97306735b46ec334e0ce562290775b|d5d3d4|272727|2013|w|ept
The Reason|Hoobastank|634445372|95919aacfffbd4727a2d468f46cff72d|e4e0dd|736e63|2004|w|k
End of Beginning|Djo|1899060227|48703808be05c3bb3c5deff2efd2ec9e|175ce4|ba8354|2024|w|k
Raindance|Dave|3616144112|02552930a9bbf685ec4f683ff0ca2029|ab823b|d6c271|2026|f|
Changer|Maître Gims|72717421|a48a99f7fd9c42d9de770de4543b4b86|b0aeaa|726c6c|2013|f|r
Pélican|L2B|3230221521|4b3d3a5fb1914de966ec296ac05e8069|314251|e9e4d8|2025|f|r
Onizuka|PNL|132123630|3722b6f876813ecf4bdf75443bf02da1|e4a817|92206a|2016|f|r
Bones|Imagine Dragons|1682954137|1e70dfe85b51bacc19ff4df6f8726800|e1daca|a59f93|2022|w|
Faut pas|PLK|2635800852|5e9090948f65aa2fae89e95302ad0604|72403c|c8a099|2024|f|r
Jolene|Dolly Parton|114422238|d47fc7a27a0d40cc2a8c119ed2bc53b7|f6efa7|936443|1973|w|
Allumer le feu|Johnny Hallyday|921379|e2cdcae076cf912ccf8b55eef4bd020f|27576a|b97961|1998|f|p
Rocket Man|Elton John|1144863|56121010d25e75058e2cc817037ad19b|e4c994|293125|1972|w|
Madrina|Maes et Booba|572770982|708aea49a3c6311ba1d83273e6a4d0e3|772325|cacaca|2018|f|r
Chanson sur ma drôle de vie|Véronique Sanson|800613|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1972|f|
No Me Mirès Màs|Kendji Girac et Soprano|136806224|4d689fdac3e73963f88452463f3b5211|826948|403322|2016|f|
Self Control|Laura Branigan|4288159|e8d7d2bb9f156110a5be3734c246c99a|ae7f65|d3cac3|1984|w|kt
Everytime We Touch|Cascada|79976878|51515b40c93a2ac8b4aebb2505684802|dbd260|876742|2006|w|e
Elle a les yeux revolver|Marc Lavoine|993913|3895cc7a8bce11727a9758d91d5ca15b|bb9d35|954744|1985|f|p
Feel Good|Charlotte Cardin|2424911405|1a5c8c467cac68309af1539dbba8b7a1|28475d|d4d4ce|2023|f|
L’hymne de nos campagnes|Tryo|142797438|cf9af673da41ca5f159fc06b46f9d330|a18566|d2af25|1995|f|g
Snap|Rosa Linn|2800395192|a53a4c589e37c6f1b94f7cc52a102920|e4ddd5|ac8765|2023|w|
A Kind of Magic|Queen|4092326581|9a3d400b9397879df564df1d0a66c69a|062e41|b39443|1986|w|k
1987|Calogero|429944902|0b5bb8cd5ad8704990b7344d35346803|ca1b4a|d66784|2017|f|g
Watermelon Sugar|Harry Styles|830336922|346c524c15ecccbc4a8a78e8972a352c|d28186|2cb3d0|2020|w|t
Message in a Bottle|The Police|2525861|316afdaed93c4a18cf730389648d03d6|344785|1a2824|1979|w|
Voilà|Barbara Pravi|1125778602|cdf40cf53c8a0a8d9efbfdfe03bc693e|e7ed49|d6e3eb|2021|f|
Thinking Out Loud|Ed Sheeran|79875064|b1d763da698c38bde6a526c8220ca0ea|1ccb56|157534|2014|w|b
91’s|PNL|783256962|6e14fef7ed2c5684a36badd00b693036|5a8ec5|28335f|2018|f|r
Sensualité|Axelle Red|811201692|5bf3caa3083242557f0e93c1ced631d6|345a74|a05d42|1993|f|t
Get Lucky|Daft Punk et Pharrell Williams|67238735|311bba0fc112d15f72c8b5a65f0456c1|e6c86f|192629|2013|w|dept
Graine de sablier|Damso|366148501|bd1be3997cb1ec7452c5e39c9ea0decf|25292c|675e66|2016|f|r
Jolie|Gaulois|2097303087|a9c2c1c474f4ab9ee67459f99f504e70|26221f|7b6a54|2023|f|r
En apesanteur|Calogero|132629150|91de997e6603ab936f999414be5412c2|8d6540|352a18|2002|f|bg
Maniac|Michael Sembello|540168502|bfa5c96e4b7da2e78247ed2ee56d6d1a|a89878|27241b|1983|w|cp
Marcia Baïla|Les Rita Mitsouko|355774881|2634d7a41d773facd64fca07b84ba5e5|855115|d1b065|1984|f|gpt
Houdini|Dua Lipa|2525537871|12c05200e9097af48e0ad4fc259cee25|b88056|e6e6db|2024|w|p
I Say a Little Prayer|Aretha Franklin|2133626|f57fe49a9f12ce5b3978d3d51df0ad63|da1616|ee5456|1968|w|ck
Adventure of a Lifetime|Coldplay|111482314|6c217fb56f7f7961c634d6e9bca9ddae|eba84a|d06a87|2015|w|k
The Way I Are|Timbaland et Keri Hilson|4685514|016ad07cfa4af4432d766abc25c9ee8c|bf2e1d|cce1d5|2007|w|u
Easy on Me|Adele|1522223672|a87ee7c212c7b0f9ae687c378f260324|26454c|786e60|2021|w|bk
Elle pleut|Nekfeu et Nemir|698747292|853d2682fcb082898db6e114baea0309|b64669|4b585f|2019|f|r
Where Is the Love?|Black Eyed Peas|1697351967|0e4b70f9985801a0acbcef1782bd18eb|5693a1|1d4d5b|2003|w|s
Man I Need|Olivia Dean|3503857201|73eb46e655061c72096b67f70a8dc609|b5b5b5|313131|2025|w|
Triple V|Werenoi|3313222131|aceebceb9c6b69bd276417c1e05553b4|373b3c|596267|2025|f|r
Filtré|Timal et Gazo|4305090982|e482af854f58f1fa38970fb457073333|2593bd|cc59d8|2022|f|r
Démons|Angèle et Damso|1573406562|489741df6a97079ffb929c7c7cb9279a|376a8e|d39f76|2021|f|
Jerusalema|Master KG et Nomcebo Zikode|1015793062|a25a261bbf9aa8eef230d9e3a7c0ccc6|730b13|7e6961|2019|w|et
Aerials|System of a Down|15523799|6baa3ad626e859f67bbddae6528fd949|825c34|b59f8f|2001|w|k
L’encre de tes yeux|Francis Cabrel|72064755|bf5e9636fded60faa8624487de80bb30|2c3834|8b8f8c|1980|f|b
Knockin’ on Heaven’s Door|Bob Dylan|75768727|83f505835a6525c9754d6f1f0ab7479d|22231f|969795|1973|w|bk
Gravé dans la roche|Sniper|15044236|83bc8101edb3554b2e2a284b87005d57|afa776|212121|2003|f|r
Désolé|Sexion d’Assaut|5639256|00cb64e8f7241cd51899b88a616eecf2|bf464c|938785|2010|f|pr
Hungry Eyes|Eric Carmen|13128242|f24ac40f8c7a0dbe438399788763a042|c99281|ebdad5|1988|w|c
Matuidi Charo (PSG)|Niska|108624716|a1ae0b0128326949a94c8b8eda99a5c3|cf2c3f|595450|2014|f|r
Lush Life|Zara Larsson|144389048|e455cf3385d0cbff0259bf37392fe590|557282|c79876|2016|w|t
Encore un soir|Céline Dion|130855172|cf58cd38712048fcb112c6d56d8452bb|e4e2dc|343330|2016|f|
Les corons|Pierre Bachelet|100936224|fb7911f824834b22a80205bf2c63f5a5|52728e|d4cb50|1982|f|p
Dilemma|Nelly et Kelly Rowland|2447443|632fa55096ecab62a0c2556fa9e958c1|ddcb97|978774|2002|w|u
JCVD|Jul|701987322|b8472fc37fca9e1fbbbb38499075eb0b|604faf|1d194a|2019|f|r
Le Sud|Nino Ferrer|70659551|004d9f96c8f02a024e1fd0e7b011144e|a8c1cc|484c42|1975|f|t
Streets of Philadelphia|Bruce Springsteen|552942362|400cd2df4bc4d7019b3d6e0e24ef9087|bc4838|e48675|1994|w|ck
Is This Love|Bob Marley|2293791|6367879e2e914efb1a5e546c7492ca0f|c1a427|232421|1978|w|t
You Shook Me All Night Long|AC/DC|92720048|41041b14873956eff0459c8ea2c296a8|1d1e26|474a4d|1980|w|k
Man in the Mirror|Michael Jackson|4603411|a0ad67d1beb761f2cb9f8b60e5bcf07a|8fa0a2|9c5752|1987|w|
Savoir aimer|Florent Pagny|984192|43f4378346590f05078f47ed80d5a142|60b8ef|e9aa1d|1997|f|b
Moonlight|XXXTentacion|472992592|9b6da786cd3ca8b286a04186b3c9079c|e0e0e0|a3a3a3|2018|w|
On verra|Nekfeu|101764813|beb388822ee34e78a0e30c0436c6a299|e8a41c|b94a15|2015|f|r
Bad|Michael Jackson|59509531|fb0a49a91ab8137ec9d028c4dbb04021|a6574c|c5c1c0|1987|w|
Bruxelles|Boulevard des Airs|136331272|af7a763947a279c5d97a4ffda42d5948|d9d6c9|452b27|2016|f|g
Smooth Operator|Sade|10686127|e2fd836cedf9336dc5c725dc3c4df5e0|d2aea3|7c595a|1985|w|s
La machine|Aya Nakamura|1137703432|d3641092e29650cfa26cc53814823a70|d12d19|d09876|2021|f|
Start Me Up|The Rolling Stones|4125592|b30759c8c8163d3f25aa10e27d873607|da163b|62706f|1981|w|k
Chan Chan|Buena Vista Social Club|3750650202|f1c80ecded74da97fb95413acb79d7c8|e8dca7|b39c75|1997|w|
Boucan|KeBlack|2761144981|2e66d85e7af4d9fd8d33c9b94d76866c|8b4037|c97360|2023|f|
Cruel Summer|Taylor Swift|737967292|6111c5ab9729c8eac47883e4e50e9cf8|f8b6cf|6eafd8|2023|w|t
Till I Collapse|Eminem|916445|ec3c8ed67427064c70f67e5815b74cef|5a0e14|a65227|2002|w|u
Blurred Lines|Robin Thicke|70335406|3479d5d0a070eae22f7b67ddb715f49e|0c767d|182640|2013|w|t
Belong Together|Mark Ambor|2676462772|83f279f1713482a4eca3bf14bb6bca6e|615e57|b9aa95|2024|w|
Médicament|Niska et Booba|658757872|659dd7a23b26fba1c1e8f96ebd5adf5b|761317|d02b54|2019|f|r
Ta reine|Angèle|546875652|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0|2018|f|
Tous les cris les S.O.S.|Daniel Balavoine|886347|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1985|f|
Hells Bells|AC/DC|92720036|41041b14873956eff0459c8ea2c296a8|1d1e26|474a4d|1980|w|k
Somewhere Only We Know|Lily Allen|72516638|5b14c2214e8b2828ab39ca31fac8b6d1|8bbac6|352c20|2013|w|
Breakfast in America|Supertramp|2503276|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1979|w|k
Minimum ça|Dr. Yaro|3039610501|d505e7cc38dd05bd27acc16f2cea5c27|776c50|392f22|2024|f|r
Love Nwantiti|CKay|752155092|ed3944c139089af1359c26d78843d435|5a58ee|27b683|2019|w|
Goosebumps|Travis Scott|132201196|a2f66f08468fb9897019e82ffb7a5fcb|b67d74|713d36|2016|w|u
I’m Yours|Jason Mraz|2686140|14afa8e767482283a4bd57ceae31eb80|e0e0e0|8a8a8a|2008|w|
Oui ou non|Angèle|796825132|82bf238848827e7d2e7464aadc47e812|8e0e24|b08267|2019|f|
Bob Marley|Dadju|429975012|fb8bdd37b846a6249f59f0a9ab1d9b12|537481|b9cdd2|2018|f|
On ira|Zaz|65220769|8bf49268da905d01a2f8c50b20090e41|f1d3c1|c48f8e|2013|f|
Manchild|Sabrina Carpenter|3400077541|272cc67ce5d91682cc7281f171241f6c|bf8965|66340f|2025|w|
Stan|Eminem|1109730|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2000|w|u
Pyramide|Werenoi|2659306652|36d98d27fa666bcd9b4fbef1ba2045f3|212121|d6e1eb|2024|f|r
Je ne dirai rien|Black M, The Shin Sekaï et Doomams|76395834|b0c4fd4010f56d305bcb5bd65afb90b3|355889|af7f5b|2014|f|r
Born to Be Alive|Patrick Hernandez|4077573|d91935d8fd0fddaeb39d460dc31fe651|19811b|b6951c|1979|f|dp
Good 4 U|Olivia Rodrigo|1378342622|e68da86fd7976135c2d2d1715afaef7c|8883c0|dab7a3|2021|w|
Une belle histoire|Michel Fugain|3786034662|a73eb3fa9e4b8b55b064fc76970ee7a3|782d33|d16e62|1972|f|
When I Was Your Man|Bruno Mars|62724019|2ae8e9f1714cc6cc9393f7873008f45c|dbd2bf|a73335|2013|w|b
Jour meilleur|Orelsan|1544258382|974e863966461c44768f0732752695c9|287390|a1201b|2021|f|r
Part-Time Lover|Stevie Wonder|24967291|df498fc2f67f2ea6411e5429e2dcce5f|434290|d6649a|1985|w|s
One Love / People Get Ready|Bob Marley|530300691|c43e3b1d83e0107dfff7e4238096fe5b|ca884f|674839|1977|w|
Les mots bleus|Christophe|3783163382|b4269c36b32148e17a73fa57cdc9b7b3|af2a24|e0846d|1975|f|b
The Next Episode|Dr. Dre et Snoop Dogg|128743595|0d9a24d054cbc5ab11843beed9f1422b|212121|9d9d9d|1999|w|u
Je danse le mia|IAM|91045659|58a21bd1439562f3184442891a11ffe1|321ac7|130852|1994|f|pr
Coffre plein|Koba LaD|1114793212|9bb0f088a025d5800f9d87100ee3af10|b31213|446ba3|2020|f|r
Thank U, Next|Ariana Grande|629899852|49e86e935da829b44cb5ffae16826e55|ab93a0|242c26|2018|w|
Eyes Without A Face|Billy Idol|353398321|eb0d342c982a77d5e1c106112dcd01c1|cb1426|4271a4|1984|w|bk
Suavemente|Soolking|1662709912|cc8599644826ed15bb892f12bc88b418|e26516|efb959|2022|f|lrt
Texas Hold ’Em|Beyoncé|2658723742|e50407841497a26457036110eab49f1b|845638|322318|2024|w|
Parce qu’on sait jamais|Christophe Maé|790948|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f|2007|f|
The Show Must Go On|Queen|4092326741|9a3d400b9397879df564df1d0a66c69a|062e41|b39443|1991|w|k
Stumblin’ In|Cyril|2537448451|5f3fb15db6de697e908b253c4c393763|926632|1b3b43|2023|w|e
Ma direction|Sexion d’Assaut|71844509|1b139e4e6f4d325473a3767d74533558|5b131f|716d6e|2012|f|pr
Where Are You Now|Lost Frequencies et Calum Scott|1432930542|a7fb466d3186650ced59307edcf0306f|984a25|f0b08b|2021|w|e
Runaway|Kanye West|7667065|742aba8510ba803bea51d304cf2ca786|da1631|d3956f|2010|w|u
Thrift Shop|Macklemore & Ryan Lewis|61424045|238f1c36e8445fd162d1d53b8181ecb5|7e6b3f|222320|2013|w|u
Cold Heart|Elton John et Dua Lipa|1457025872|dd4e748c3b0ae1a553832908fee96c15|d81525|c4e694|2021|w|
Upside Down|Diana Ross|4677572|b7694952d41739a995da2e56eec6ee46|8c8c8c|e4e3dd|1980|w|dps
Mambo No. 5 (A Little Bit of…)|Lou Bega|434625962|83254823ee7c07af437ab0db991c798a|bd7e35|dab47f|1999|w|elpt
Liberian Girl|Michael Jackson|59509561|fb0a49a91ab8137ec9d028c4dbb04021|a6574c|c5c1c0|1987|w|
Mía|Bad Bunny et Drake|608410332|72213221ed4529431857d42f6be61d56|212121|dde3e4|2018|w|l
Ms. Jackson|OutKast|963042|646d6414a24faaccf67c1d7e01f7d095|9a5840|e6dedb|2000|w|u
On ne change pas|Céline Dion|627432|48661a4a6672225ea9d189892c99044b|cdb099|33201a|1998|f|b
Hold the Line|Toto|1078779|18a61113ea28b3261a97c6ca167f00ba|112737|cd9b5b|1979|w|
S&M|Rihanna|13529559|3a12c64bb52a167944783878ffe41f02|b5226d|f29a8c|2011|w|
DJ|Diam’s|3437460|fa2a5fe991d3373585a04662d7e3aea4|af8163|664a3c|2003|f|r
Daddy Cool|Boney M.|364951|c2ecc5f062629f42115e28f9a2b6ccd0|c7a577|6e4d36|1976|w|dp
Hey, Soul Sister|Train|563683852|90989ab8998af9d5957b43bae748788d|c3d6db|76917d|2010|w|
Les Champs-Élysées|Joe Dassin|561685|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1969|f|
Là-bas|Jean-Jacques Goldman et Sirima|582157|24a55072848c478137621f3b79fc43db|c8c6bd|231c27|1987|f|b
Jusqu’au dernier gramme|PNL|132123632|3722b6f876813ecf4bdf75443bf02da1|e4a817|92206a|2016|f|r
Bazardée|KeBlack|136127850|03c547efd8e24dbaf45eaa0ee38f45bd|c0b4a4|72685b|2016|f|
Heal the World|Michael Jackson|15593565|d61de6d2173124f6cc53328a4668a3de|936243|3c312c|1991|w|b
Dream On|Aerosmith|2431707315|394ba7ecd87e1fc148ceba031a806e8f|cf3024|732b24|1976|w|k
Destinée|Booba et Kayna Samet|558787882|6155066c2ef574b4b3f49feb671d3cc8|d06d4b|a4201d|2002|f|r
Walk on the Wild Side|Lou Reed|97081744|4abefbc7702fcdd12d5312961c0df70b|d4b55e|eae5d7|1972|w|k
Ça parle mal|Bouss|2843641482|f05e42444e5007f3fb2f0ae30b8642dd|2b4c9f|6aa3d8|2024|f|r
Ode to My Family|The Cranberries|1176442|29daf9a4798a4a4de0275446b77683c3|5c8ec1|b1cde5|1994|w|k
Moi… Lolita|Alizée|506372122|4e7ac0be67df8ee745ff4a0aedf23d4d|f06478|dfe7da|2000|f|
Sonne|Rammstein|14381638|6eabee34f76bd01d2562469d41c63c4d|726f58|c5bdaf|2001|w|k
Un jour au mauvais endroit|Calogero|78516612|6a6f0affd7f9f433faddb36eb611fcf1|d62815|5d1209|2014|f|g
Meleğim|Soolking et Dadju|869941882|6eea66d94faa268fc4e4997e08949139|6a4b1f|aa8557|2020|f|r
Torn|Natalie Imbruglia|992131|62f49979daf12319e406af9389e9c487|da8a6a|6b9390|1997|w|
Attention|Charlie Puth|349385251|da7eb4c99604b2fda5f123aba3897850|ed5646|96241b|2017|w|
Con calma|Daddy Yankee et Snow|619949882|25a6edea15aa8e093b90773ac06ceeaa|da1635|ed4f7f|2019|w|lt
Not Like Us|Kendrick Lamar|2783963122|84345d29bc2ed8e713112425f8417e97|4d5a69|be4745|2024|w|u
Believe|Cher|786717|af263778ad6ef2f3f5be381292ed02a8|c0ccd0|859d9a|1998|w|
Tu vas me manquer|Maître Gims|106095108|a3878ba440ebc7e2d74c9454bfa21405|6a6063|221f23|2015|f|r
Ton invitation|Louise Attaque|983242|0b2be6637d8afd3dfc1bc77d5585054f|e3b069|5cbbd2|1997|f|g
No Time to Die|Billie Eilish|877873612|5c8b9fe62c67cb0257ea76bcdf4ee06f|8a8a8a|212121|2020|w|c
Δ. Dieu ne ment jamais|Damso|354918001|79ba3cd515942d1dc62f49f859a374fd|7e5928|212121|2017|f|r
Supermassive Black Hole|Muse|3590186|fc457d27a8c0b7fc6f9b56fb94e22a0d|b14b26|2d4582|2006|w|ck
I’m Still Standing|Elton John|1171163|3f099560bed3f4813a8bf71e203cd3f0|e0e0e0|9c856b|1983|w|
Le bilan|Nèg’ Marrons|895161|8598a87be127cb19e4f22d2ed97532d2|863140|2b1929|1999|f|r
Take My Breath Away|Berlin|7675055|021a1143e9f19493379b8cf01fa1c7c5|501322|ce8d74|1986|w|bc
It Must Have Been Love|Roxette|3098301|4574dd00d3bbad3e44beb0f9fee46772|a7594d|dde0e4|1990|w|c
POUR ELLE|SDM|3015707051|640220bd3d80561118391eef3a24fb53|788e95|36393c|2024|f|r
By the Way|Red Hot Chili Peppers|725929|49b073f55550d41055e02c493f9a7d39|4e5e95|95b4d6|2002|w|k
Karma Chameleon|Culture Club|3152791|d81a729eef520198f77d3de7e0fb6458|ebab33|2694c8|1983|w|
Il est libre Max|Hervé Cristiani|6427339|ae2718fb001813dc0709e9c613d33947|9a4e0f|1fb92a|1981|f|
Au bout de mes rêves|Jean-Jacques Goldman|7120484|e097e40cc3c1654acfa342db8cee4298|878b8c|d7dbe3|1982|f|p
Everything I Wanted|Billie Eilish|803010392|0da7f3792b522921eb9aa5a44f0a4ce7|d0a784|865f50|2019|w|
Hey Jude|The Beatles|116348632|c65b3bd84e81056e060be144381c06c8|d91e16|e8ce19|1968|w|bk
Haine&Sex|Gazo|1230140212|2e03fb9bd898ebd0870059faaef5c730|c07f47|743f1f|2020|f|r
You’re the One That I Want|John Travolta et Olivia Newton-John|781563062|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|c
How to Save a Life|The Fray|7674865|a61a4b61f98acf37faaf35554d706b1b|794d33|341a0f|2006|w|k
Opalite|Taylor Swift|3579685451|d0bed55a0efb3c5c3ddb3dacda67d9b3|978a49|56a788|2026|w|
Down Under|Men At Work|1030221|968a09e7739dfeee3448a1a79555504a|163d48|a5c5d6|1983|w|k
Cheri Cheri Lady|Modern Talking|74249000|e087110af2549642da54098a5c14b7ab|be7960|e4bcba|1985|w|
Merry Christmas Everyone|Shakin’ Stevens|1132604282|bed37dbeb7b9abb00d6971f92ce0ff23|ab3939|3f2328|1985|w|
Foule sentimentale|Alain Souchon|3132726|beca67efc4b98663f08e2a3cf4d5c137|cbc065|2293d0|1994|f|
Pink Pony Club|Chappell Roan|2454854845|71486ce8b24f612c4887efa0f79a9f66|d4a576|95522a|2020|w|
Petit frère|IAM|73956352|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Whenever, Wherever|Shakira|15211178|3c50690401eed099df05e72f5080af1b|e0ae73|8c653e|2002|w|lt
Princesse|Nekfeu et Nemir|101764833|beb388822ee34e78a0e30c0436c6a299|e8a41c|b94a15|2015|f|r
4 Kampé|Joé Dwet Filé|3045428971|2784eda09741a580d499d04944183f70|7d483d|a58474|2024|f|
Lola|Superbus|3198384621|7b12f5b587d554e76efffe770b19aeae|8a6845|e95c89|2006|f|g
Le temps|Tayc|1252158952|521f97b86d42229a55e890d2e81183ee|d02c43|22536e|2021|f|
Don’t Cry|Guns N’ Roses|1169677|546fe1eca5d3bf48c6a48fb3c0ddac63|dabd16|c1132a|1991|w|bk
Je m’en vais|Vianney|612486382|e70f67ffa70d9def0e65a3af4903b32d|e1d0c3|2b302e|2017|f|
KYKY2BONDY|Hamza|3330178491|f3bda13871ffd5060860e2eefa444052|985a36|e2a781|2025|f|r
Heaven|Bryan Adams|88902737|f5c062034dbbf74f9c158c51ba783871|b2ada5|706f69|1985|w|b
À fleur de toi|Vitaa|1118206|9ee1ba6eb7de985e790e7271c6224b6f|ece5d5|c08461|2007|f|
Heroes|David Bowie|461043312|5fb91018679f65199308256be3c584ab|35352b|bdbaa8|1977|w|
Free Bird|Lynyrd Skynyrd|1559717|64e01d54ee2590fa5d3c2d1e2a3e3725|b27e50|889db5|1973|w|k
Here Comes the Sun|The Beatles|116348464|aa94ab293730bb7845d2aa8c672b2c29|a3d9ef|495a54|1969|w|kt
See You Again|Wiz Khalifa et Charlie Puth|95813354|9411ab46dfc749311f7bbfd7398b7251|ddded3|272827|2015|w|cu
Chocolat|Lartiste et Awa Imani|135203382|e2e018ad9df12e80671538b00d836dcb|d19e8a|46332c|2017|f|r
Jamais|Gradur|2252856577|e42616d52722bfee549ef4e64a59955d|a08472|272423|2014|f|r
Fous ta cagoule|Fatal Bazooka|3498720101|8c2375438b4ffb6567afbfdc2c895d9e|eccd40|7e6c37|2006|f|
Dis-moi|BB Brunes|714554|f444edecf14eb653d5b2b0df663ce369|c51325|d46a75|2007|f|g
Footloose|Kenny Loggins|134012978|fda8e610d5c116c28c0351355fc67208|3ea2bf|bc4650|1984|w|cp
How Deep Is Your Love|Bee Gees|350027751|ff58c365559fb6061db49dbdcfdf2287|3d4884|dac494|1978|w|b
Trop beau|Lomepal|583177742|a3fe9416859bed917f91aaa720aab1a5|7dd9ca|1fa2bb|2018|f|r
Popular|The Weeknd, Playboi Carti et Madonna|2321977215|9ca27a2716e52eb6f01af4b48e4f7d86|d81d15|76110d|2023|w|c
Crawling|Linkin Park|676171|033a271b5ec10842c287827c39244fb5|a09b94|541818|2000|w|k
Move|Adam Port et Stryv|2823893032|d9c65979a9b1326692aef6b4b7c367b7|eb5a31|f4b58b|2024|w|e
Tchoin|Kaaris|135949706|74c25c24295c145b2cda08869b100f32|514d42|e0dec7|2017|f|r
Everlong|Foo Fighters|4762041|266f01f1c7a04843d11cd08f9c07d11f|d12036|c7beb3|1997|w|k
Waiting for Love|Avicii|107346368|6fe420c62b5696019b9359b689785086|e7596c|ebb45b|2015|w|e
You Give Love a Bad Name|Bon Jovi|577487242|58ca1d20e8d19c1e5f8e821d07412c74|ddb450|704f21|1986|w|k
My Heart Will Go On|Céline Dion|14552280|177346106112348e15ec4f9add0c1ef4|865735|d4a770|1998|w|bck
Sicko Mode|Travis Scott|536421002|0b08015216f975dc7fb5be3d5dcc4d88|e1ab4b|8e643b|2018|w|u
Gimme All Your Lovin’|ZZ Top|3788398252|45a66af6c33ddc07b9819526734e4427|d9aa1f|c53028|1983|w|k
Rosa|Gradur|4053341121|3a7f4dfa47de369defaff4ea99848bd5|74c8f1|735a3b|2015|f|r
I Will Always Love You|Whitney Houston|7675403|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d|1992|w|bc
Validée|Booba et Benash|106733772|6a6b49097b2911de8d3d207483068b72|212121|9a8954|2015|f|r
Big in Japan|Alphaville|698260|3cba7135b09c8e54f36a85ab857c5dff|b25123|dfc5a8|1984|w|
Tout va bien|Alonzo, Ninho et Naps|1738308487|444dfc082c5570458c36f0268b5a206e|0a1765|aaaaae|2022|f|r
Rencontre|Disiz et Damso|4305092072|8a282bc611251a5955ce043b748dc4d0|df7d16|dae1e7|2022|f|r
Heart of Gold|Neil Young|3826694|8faf47b1704c3351a48b392e29ec80a4|e0bb84|c7773a|1972|w|k
We Will Rock You|Queen|4092312801|7a423dd31a478954f492c560ae90559d|627548|c8b6a3|1977|w|k
Aller plus haut|Tina Arena|895409|d02b7e08ee7ffe1e246e03d486a429be|d97036|f3c6ab|1999|f|
Happier Than Ever|Billie Eilish|1449740592|bb2880548dd3bc71fb97def2eedec130|89684b|c3a589|2021|w|
Boogie Wonderland|Earth, Wind & Fire|27533081|e192f4eaf270f9f36ccc59264fb05c7c|10a064|e1714d|1979|w|dps
Remember the Time|Michael Jackson|15593563|d61de6d2173124f6cc53328a4668a3de|936243|3c312c|1991|w|
Elle est d’ailleurs|Pierre Bachelet|1060044|ab8680d0de0e2587475d2ffeedf440db|c1423f|3a3239|1980|f|
Intro|Josman|1684004267|79d80e1340bc0d5a46f933fec6e34cd2|6d6d6d|c4c4c4|2022|f|r
La grenade|Clara Luciani|615570352|390969400685823f9cb9b59d1d1182d0|eeb84f|996331|2019|f|b
T.N.T.|AC/DC|92720006|ba5eaf2f3a49768164d0728b7ba64372|e0b346|e7e4d6|1975|w|k
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|4945407|982ca08031f33ab45fb4208e422f7786|ebe04a|2d365e|1987|w|p
Moth To A Flame|Swedish House Mafia|1713175757|9bd2f0768b8b53cb3338f546526796ec|212121|8b8b8b|2022|w|e
Love & Lové|Kim|1564871052|5b4848a2c880d1f213c3ad526e2fac75|7e6b3f|ebe4a4|2022|f|
Young And Beautiful|Lana Del Rey|66660698|e45246b90badf4bd3a9a994729433bf8|07324a|5f7279|2013|w|ck
Secret|Louane|1953253637|3544f4f79cf555b17afaed45e42d1e4e|a2809e|123012|2023|f|
On Melancholy Hill|Gorillaz|5490699|4ddf15e6d4fa3cf61fdc8271cdec4815|c8762d|723c1f|2010|w|u
J’ai encore rêvé d’elle|Il était une fois|17099424|55011014574cff680bc81b73c04c9de1|6d8cba|6e5756|1975|f|
Makeba|Jain|109176426|cc09c2457ce3e1adc3a7a23f93440e59|e7b03b|edc49b|2016|f|
New York avec toi|Téléphone|3256016|543a5148793a178584c4797d0a18e3d0|e9dc21|ac452c|1984|f|gp
4 Minutes|Madonna et Justin Timberlake|794020|e6f20f5a022403e93a94e5b9e7c1b81d|c13b78|cb95a7|2008|w|
The Night We Met|Lord Huron|499988832|19b14fa5b494e0e74332f7dbf8dab87d|2f4962|778da2|2018|w|c
Let’s Groove|Earth, Wind & Fire|27533911|7fb42454a4875274e1e30a5a185a985c|dd6649|894129|1981|w|dp
La vie est belle|Indochine|402757442|d03ca91189bf1a61c19cb01a084249f4|8f493f|969084|2017|f|g
Shut Up|Black Eyed Peas|1697351887|0e4b70f9985801a0acbcef1782bd18eb|5693a1|1d4d5b|2003|w|s
Champs-Élysées|SCH|112736694|790e1986c368c44d27e333a741e377cc|475e6a|182830|2015|f|r
Say My Name|Destiny’s Child|580936|73da200f9335f752d2f7cb5ed8933cef|98867b|c4c3c0|2000|w|
Dance the Night|Dua Lipa|2299840635|67bbf9fc8e49fc8d373c91963061572b|d4186b|82c0e4|2023|w|cp
Passionfruit|Drake|144572210|8f0187ad83cdd1f47f1c55420f9df227|b27d5a|0f5c9c|2017|w|u
Basket Case|Green Day|678044|1e17054b7bfa6576f64ea867b71ef479|ac824c|5e312a|1994|w|k
We Can’t Be Friends (Wait for Your Love)|Ariana Grande|2690050002|9349b2fcb4bd060060a33f054a619e83|c4a275|91643c|2024|w|
Can’t Feel My Face|The Weeknd|106506516|eea9f7fc913300e40307a0ff70dc73cf|202321|c9c6c2|2015|w|s
Feel It Still|Portugal. The Man|371593461|c088a8e43543bd7995f40cde3c174ab3|e9ac26|9a3c1b|2017|w|
Mamacita|Ninho|377447721|f1acbea2564636896f495210b017759c|c78da9|9fe3d1|2017|f|lr
Être une femme|Michel Sardou|882931|e53e5f3d98300714b72dbe6903292035|d78f5c|30423a|1981|f|
Comme toi|Jean-Jacques Goldman|7120485|e097e40cc3c1654acfa342db8cee4298|878b8c|d7dbe3|1982|f|
Oops!… I Did It Again|Britney Spears|13142617|2ee378abaa92e28306850b4b0efe2f03|91672c|caa477|2000|w|
A7|SCH|112736674|790e1986c368c44d27e333a741e377cc|475e6a|182830|2015|f|r
DA|PNL|132123602|3722b6f876813ecf4bdf75443bf02da1|e5aa17|962366|2016|f|r
Jeune et con|Saez|984398|0456d57d222d16808da3c59d2dad98b2|2e588d|17213c|1999|f|g
Djomb|Bosh|943928002|65668063a49b109fb2e015aab0ab77fd|473b30|928780|2020|f|r
Cendrillon|Téléphone|3256397|23f79c9ea318b528cbceb02b5f4f1e4f|8d8a89|4a4846|1982|f|gp
La Grange|ZZ Top|694980152|dc1bbf42966fcc6dcc1b019572f42458|e9c626|6b5b11|1973|w|k
Sex on Fire|Kings of Leon|15531170|a4d41f829fac22196b44e97824ee9180|a82929|462526|2008|w|kp
Jamming|Bob Marley|530300751|c43e3b1d83e0107dfff7e4238096fe5b|ca884f|674839|1977|w|t
Baby|Justin Bieber|5606967|39aa26b45fa69cd89b8ef1a46f106c43|959495|514857|2010|w|
Ma beauté|Maître Gims|125971155|219907c76bb2e6921f3711848b83d254|f8f2b7|81334d|2016|f|r
A Sky Full of Stars|Coldplay|78129603|b8caede4e53ed433a2566d9fec29d638|28292c|8d8e90|2014|w|k
Millions|No Limit|1402418802|d9884408aeb97cb20deabbfd6c3bed29|dcbe17|664b27|2021|f|r
Love Story|Indila|74427069|6efb3506ac68e18e23d8f62d8b38ebfb|919097|4f4447|2014|f|
Changes|2Pac|910693|49856d92a31e284c7fe34b7971dba0b0|b3a286|2e2622|1998|w|u
Respire encore|Clara Luciani|1366461822|70bac812a0e9b7cf1d724d95d37ab490|0b4d74|6f8eaa|2022|f|
Faded|Alan Walker|140295501|e50540d7f752c93e0695ebae272be0c3|cbdfe0|8a9e8d|2016|w|e
Faith|George Michael|8146779|f24a4351040ae09175cbd775607aafe6|966348|261f1c|1988|w|
Lunch|Billie Eilish|2801558032|5d284b31cb9ddeb1a0c79aede5a94e1c|0e2d43|646961|2024|w|
Señorita|Shawn Mendes et Camila Cabello|698905582|4426e8a06d8d0cd96263094c6178bbf9|d96838|891826|2019|w|lt
Alpha|Damso|3091791111|9b67db4c2feb452b65c0ae1314b614a1|26261c|865534|2024|f|r
Ma vie|Dadju|770906992|0ba5343a9ea318b51e3dac74ae6ea652|6b2290|1a1662|2019|f|
It’s My Life|Bon Jovi|577487252|58ca1d20e8d19c1e5f8e821d07412c74|dcb34d|8a672f|2000|w|k
Sympathy for the Devil|The Rolling Stones|9956063|007ca308040f3efeff845f2fb4e87a2a|e1d52f|978e28|1968|w|k
Désaccordé|Vald|4336138922|f115d098a9abd5f05770eada41e7afca|e0e0e0|9e9e9e|2018|f|r
Hey Brother|Avicii|70266758|ec97306735b46ec334e0ce562290775b|dddcdd|262626|2013|w|e
Lose Yourself to Dance|Daft Punk et Pharrell Williams|67238733|311bba0fc112d15f72c8b5a65f0456c1|edd67b|192629|2013|w|de
Avec classe|Corneille|2610444912|9aee6c2a855f9fdef68fe8903ee325e2|a85b24|e9b36b|2002|f|
Super Trouper|ABBA|884033|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1980|w|
The Bitter End|Placebo|1892440847|2eed7f87482c120dafa45ddc78b91a36|6f908f|e3c8ae|2003|w|k
Fetty Wap|Maes|2004920127|e9923d9dc9f4fe233e38d5448cdaf437|a1976a|4c4c2d|2021|f|r
Space Oddity|David Bowie|107465566|8bd4a046f3d8c8895d9aff00a3b7c2df|0e7a8a|686543|1969|w|c
Le portrait|Calogero|103381088|d2d8c81898c5efad9f0fa71943007850|e0e0e0|dc7073|2014|f|g
Santana|Alonzo|481510382|22df9022ad94bba8bfaea38720560a99|d7af29|4d6c8d|2017|f|r
Not Afraid|Eminem|6461432|be682506145061814eddee648edb7c59|b3c3d2|505054|2010|w|u
Les copains d’abord|Georges Brassens|2420855|99f17a2e27a41416591fb38e3794c825|bd9144|dfdfde|1964|f|
Ne reviens pas|Gradur et Heuss l’Enfoiré|811117432|cb796947a7677ddab4e190084b822653|775645|2e231f|2020|f|r
Despacito|Luis Fonsi et Daddy Yankee|623698142|7985ef4ccd9e66af2fc3c18d629689aa|dddfda|cfa17d|2017|w|lt
Just Can’t Get Enough|Depeche Mode|68513610|55972109f7c4049deb78402a94ee3b7b|d1d1d0|4e4f65|1981|w|k
7 Seconds|Youssou N’Dour et Neneh Cherry|1015065|91c012b0428759c3851245691d458431|ca7347|eed755|1994|w|
L’Italiano|Toto Cutugno|104731108|08bda5ca9385d542289553cf0f5b1c8c|963e32|eb584e|1983|w|
Money|Pink Floyd|116914026|e635a8510c1a74bc089b3566ebbb9cb8|ec5a3e|d9c616|1973|w|k
Timeless|The Weeknd|3210598501|e4b16c1afe136140bba34368357e8f05|985f3e|402110|2025|w|s
Blanka|PNL|783256952|6e14fef7ed2c5684a36badd00b693036|5a8ec5|28335f|2018|f|r
Rock with You|Michael Jackson|15586286|9a1084ee1062fd9cd8dbeb1a8978351d|b2806c|70a9b0|1979|w|ds
Laisse pas traîner ton fils|Suprême NTM|870853|529623a3281a7709098859887ddfa467|0f6e9a|10314b|1998|f|r
I Like It|Cardi B, Bad Bunny et J Balvin|482986842|9617334140532d2a13584042f38e67fa|126c89|c3b71d|2018|w|l
Hate It or Love It|The Game et 50 Cent|4586924|77812f497bc35690f4dab2269cd76424|b1121a|bb795f|2005|w|u
Come Together|The Beatles|116348452|aa94ab293730bb7845d2aa8c672b2c29|a3d9ef|495a54|1969|w|k
La goffa Lolita|Vincè la petite culotte|1619126272|6e3214fd0a8e8dbbf1062cb0084fe5bd|2496d3|f4bb93|2022|f|
Radio Ga Ga|Queen|4092326601|9a3d400b9397879df564df1d0a66c69a|062e41|b39443|1984|w|k
Chantaje|Shakira et Maluma|364957401|c27b4d011105cd0b3c4aeb286671cbc4|e2d2b9|b09574|2016|w|l
Mon fils ma bataille|Daniel Balavoine|886320|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1980|f|
Dancing in the Dark|Bruce Springsteen|15586246|106f651bf559796879b90e83c50b3e96|9d1f30|e5d2c6|1984|w|k
Unholy|Sam Smith et Kim Petras|1905751117|bd454eaa5398663a32af7fca8633b245|504e49|bbb5af|2022|w|
Un monde à l’autre|GP Explorer|3538842341|b145cecf32cc3d22c251ff0e994b912b|945d39|38180d|2025|f|r
Magic in the Air|Magic System|77698470|9a71de78221c8c2d4225865ede8b49eb|841721|d3dc33|2014|f|pt
Royals|Lorde|70403437|7bb0b356418fbb275c0c3db7259128d7|222220|9e9e9c|2013|w|k
Memories|David Guetta et Kid Cudi|5594020|cadee1e42f92abf85b07dff16f7fc195|c81670|dfc616|2009|w|ep
Vérité|Ninho|1572268772|eb4290d46e35397743bb64d5a5efcfbd|5293a9|ad9786|2022|f|r
Young, Wild & Free|Snoop Dogg, Wiz Khalifa et Bruno Mars|14954267|e38dc3b732af18dde99c07953dd9a22c|b1c0dc|c28e68|2011|w|c
Toi + moi|Grégoire|14338038|151c574d77a675b2a2911716fd1e3adb|dee1e3|323535|2008|f|
Mamma Mia|ABBA|884030|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1976|w|cp
Tusa|Karol G et Nicki Minaj|796342592|7f4412829dda081518fcad597601c778|b888aa|8a4e66|2019|w|l
Water|Tyla|2381294455|b246276eba02e22c9e08605924395480|d1ad93|87593b|2023|w|
Respect|Aretha Franklin|904732|9e9ba9115d0fb62879d1bb672ee67c07|c1b4c3|5b372b|1967|w|p
Enola Gay|Orchestral Manoeuvres in the Dark|3153778|b988b4b7013f5131f45445d34ca09f37|212121|c3cbc9|1980|w|k
Laissez passer|Maître Gims|106095096|a3878ba440ebc7e2d74c9454bfa21405|6a6063|221f23|2015|f|r
No One|Alicia Keys|2466262|b9f3ff7c0514902ec94751360154f25b|af4a52|bdc2c0|2007|w|s
Inspi d’ailleurs|Jul|519797712|6dbd163dd100518fa8d3d9c54f1f229d|5198c9|244e75|2018|f|r
Animals|Maroon 5|83124206|1f7b886ae6d349bccfdb39ef827cab8e|d4c0af|61473a|2014|w|
Premier Gaou|Magic System|482681822|eb12a715debdf38a92a01b6ed7f5748f|a61a37|ce6f62|2002|f|pt
Complicated|Avril Lavigne|15587465|1130d6301d5e87976279ea2f706fcc26|2f2228|8a6556|2002|w|
Du propre|Orelsan|1544258322|974e863966461c44768f0732752695c9|2c7296|ac1e1d|2021|f|r
Fallin’|Alicia Keys|959183|d83318951e3899a096ed96c6fd422032|3b3139|b37c62|2001|w|s
Rêves bizarres|Orelsan et Damso|585387322|08aeffc28b62c4e3119924eaabf7c028|2c3d37|e66d17|2018|f|r
Avant toi|Vitaa et Slimane|1094348762|99e5c31f06fbd0c1ac28256e68c59c9f|cddee4|e3b298|2019|f|b
Kiss|Prince|664178|6488e3e2ba3121f6e5c0b06a82c4effe|2b2c26|f1f9c7|1986|w|cdps
Magnolias for Ever|Claude François|743754|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e|1977|f|dp
This Love|Maroon 5|1165301|39fe38574c7af3181d1e56ad7c03fce3|9b141c|e88c72|2004|w|
Hallelujah|Jeff Buckley|108733464|57dd4754a69acaaf3a8a82f7fd1b8ad3|8e5252|cf9d9c|1994|w|bck
La kiffance|Naps|1253711502|0846f00620ad172c934e89bcad774388|d5b383|7996a5|2021|f|pr
Dans un autre monde|Charlotte Hervieux|804009232|3c43438ce9ba1949b06e5f74ad7c3792|8aa7c6|783834|2019|f|a
Le coach|Soprano|581222452|e66ce58bfb763cfd9848c87caf889778|dc9e64|955e48|2019|f|r
Monaco|Guy2bezbar|2872998762|4e6b43dbc7c9bc398d6a816b34419e8a|716e72|222d2e|2024|f|r
Ça (c’est vraiment toi)|Téléphone|3135725|d86ac07c262af1932552f0ead253a974|dfaa2a|ac5421|1982|f|gp
Black Hole Sun|Soundgarden|78631539|94248b664be0890be31cabf62a068293|e27216|96151c|1994|w|k
Jump|Van Halen|97098410|0649448bcdeeeb48c25edc0e83653711|dab198|b5d6e4|1983|w|kp
Mafiosa|Lartiste et Caroliina|450365092|dacb97ad83fa7c36a7a2b7a20fc663d2|b03411|3c3c06|2018|f|r
Redemption Song|Bob Marley|2542705|8d66bb5d623fed6a464415dbc744df21|f4e08f|c34139|1980|w|
California Love|2Pac|87960517|924830874f01bb19bfa6153f0e428e15|f1b96d|875343|1996|w|u
I’m Outta Love|Anastacia|574984|adcc3162f6abf31d2ddcffe5f0887694|e2c8a7|a6825f|2000|w|
No Lie|Sean Paul|136341512|035cf1c66c42388959a3cdf0465018c4|0c5776|7c2237|2017|w|
undressed|sombr|3278008371|927b2216e87a03d5e9929e3a0df35b1a|8e8e8e|434343|2025|w|
Always Remember Us This Way|Lady Gaga|561856792|88a8288e14f61ffa39c14ac2ef9210d8|ceb76e|d1ceca|2019|w|c
Je veux|Zaz|17199784|e1b8d63c75b2e36eaa5586ca9b8da1dd|36758b|812b28|2010|f|p
Doo Wop (That Thing)|Lauryn Hill|15586242|1322b9d5248a55034f098802072cfac4|c47756|833c33|1998|w|
L’été indien|Joe Dassin|561683|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1975|f|bt
Tes parents|Leto et Ninho|705516232|89262acccab705396d3b8cd2734d75c7|646d7b|262021|2019|f|r
Buffalo Soldier|Bob Marley|2237439|d8e8f73a61e6cdb06cd35efa19fd640b|ecd340|6b549b|1983|w|t
What Makes You Beautiful|One Direction|16667911|95f254f5a4b63ed50250e64386343ec8|bf7b60|d2baa5|2011|w|
Drivers License|Olivia Rodrigo|1378342592|e68da86fd7976135c2d2d1715afaef7c|8883c0|dab7a3|2021|w|
Et un jour, une femme|Florent Pagny|2359145325|2bb589ddf1ad8ebbf70fd1da5119ea51|2d4566|dee1e0|2000|f|
New Rules|Dua Lipa|366297921|0ce25be244d0f09009da83b66b080bc4|a98d9d|f7d0ca|2017|w|
Give Me the Night|George Benson|5094396|f5ba2db8882ce303eccd3407620a82f1|c7b02c|4d756c|1980|w|dp
Comme un homme|Patrick Fiori|85268734|8ad5a3b9a3d847b7e40d6b76b17076a4|ce1822|5c2215|1998|f|ac
03’ Bonnie & Clyde|Jay-Z|1098059|67172da6c3b7e81c67a0cefac460f1af|ea5c2f|a7afb6|2003|w|u
Au DD|PNL|653159322|ff5caf314549e1cff1960c5b2acfd384|9db1be|646266|2019|f|r
Rasputin|Boney M.|364962|1c8adc5ca978db9e7a07e61de2becd3f|c38363|516679|1975|w|dp
Treat You Better|Shawn Mendes|351594981|13257668a9231947a74dcbd41c6e3933|789f84|4e4d3e|2016|w|
Rockstar|Post Malone et 21 Savage|491446942|c000a4d39f31f3716bf3f11aa5fab080|c4bb13|4e4c30|2017|w|u
Ocean Eyes|Billie Eilish|136337268|d85200712419ae036b277deffeea5181|6f6f6f|a6a6a6|2016|w|
Fixette|Ziak|1547202722|ca24f06bf5082111f76d1318ba32736e|272727|636363|2021|f|r
1er Gaou|Magic System|431338152|188af5855866170c4f393a5cb375356a|883218|be7849|2002|w|
Human Nature|Michael Jackson|831196|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1|1983|w|
Unforgettable|French Montana|382428781|b9b0f5d741397596eefe0c1db4c5aea1|e3874a|92572e|2017|w|u
The Box|Roddy Ricch|825986992|4cecb47ae25837b9dd022004b5cacbdc|e0e0e0|363636|2019|w|u
Sauver l’amour|Daniel Balavoine|1157007172|e3066fa2c42d4941301be65f0dfef966|b8bbc0|856250|1985|f|b
Gustavo Gaviria|Lacrim|115066968|fcb3211de97118491add2231a8fe7552|144fc7|0b2b6c|2016|f|r
Dans ma paranoïa|Jul|75867423|4b706cb4bc491163765f1daf29ce74ac|b3ad9b|4f4c44|2014|f|r
Nothing Compares 2 U|Sinéad O’Connor|1787569267|a68ab9a9117ac3cdb5fa7bff758f935f|b98971|eeddd3|1990|w|b
C’est comme ça|Les Rita Mitsouko|355704321|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8e8e8e|1986|f|g
You Can’t Hurry Love|Phil Collins|134036220|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1982|w|k
Everybody Hurts|R.E.M.|121921372|8f9e1252bb3ee900f342a2c83a378922|716c6c|202824|1992|w|bk
Single Ladies (Put a Ring on It)|Beyoncé|2485118|1f0450a010b5a825194d7ca00b3067ab|e3dfde|adaaa8|2009|w|p
Rappel|Gazo et Tiakola|1798369997|2bcbcb5b54085e978f3c7f7f34a80c1f|be9f86|562e1c|2022|f|r
Jolie nana|Aya Nakamura|1137703342|d3641092e29650cfa26cc53814823a70|d12d19|d09876|2020|f|
Le chemin|Kyo|614689|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2|2002|f|g
Duality|Slipknot|3819908|35b093d22fe1539003d5d18dd8f309eb|9d1d2d|421518|2004|w|k
Plus près des étoiles|Gold|90759887|858364a52c3d004ecf719dd7e63fc787|1372a9|eae930|1984|f|g
Luna|Moha La Squale|503261812|172426c6f9896e49d5df65b6861de70e|d9b44d|205235|2018|f|r
Around the World|Daft Punk|3129775|b870579c8650cd59b1cce656dde2ef17|ce3135|612627|1997|f|ep
Beau-papa|Vianney|1086722842|19dfeff26cdeb92e77f315912b42989a|eae341|698ea6|2021|f|
Rollin’ (Air Raid Vehicle)|Limp Bizkit|104011168|070e00c8dbd21dc735bc27eb6fef9ae1|8e6740|bbab8d|2000|w|k
One|U2|14343282|64b797ea83d52f3869593a448c790a4d|41a6c1|2e6882|1991|w|k
La symphonie des éclairs|Zaho de Sagazan|2206500507|2c7ce4b94a6f8472baf2f88597e84dbd|1493c9|bf1720|2024|f|
Don’t Stop Believin’|Journey|625643|b4ec4a1a920d792dd7d8d15dc29f0a39|1f538d|292142|1982|w|k
B.Y.O.B.|System of a Down|559789|4954f43cc6033ddfa0fa3ee5514a26ca|aa2e32|a98c77|2005|w|k
Pretty Fly (for a White Guy)|The Offspring|137233982|f7d8a61b8c4b118e642acfb3db0a45a1|0d4880|c3c639|1999|w|k
Go Your Own Way|Fleetwood Mac|63480990|9732751ce91d786dcf30069853697078|f9f3c7|212526|1976|w|k
Industry Baby|Lil Nas X et Jack Harlow|1439691952|a65e86966cfd34b2aa292856136ef9ac|6fb5eb|cad2ec|2021|w|u
Tu trouveras|Natasha St-Pier|860085|9983cdfc3923c38b428c59525489ce4a|87522f|cea880|2002|f|
Ain’t No Sunshine|Bill Withers|2312047|0a582ace7dda823714f8eaaa74ab9505|8f6445|bca281|1971|w|s
Whole Lotta Love|Led Zeppelin|78671026|a5fdd04471cb7d6ec8a663621bdd9bee|91a4c3|466b94|1969|w|k
Bad Day|Daniel Powter|6685848|90db17ba5563a51136265536d1d70e43|bba022|725a1b|2005|w|
L’enfer|Stromae|1674114577|07d285aac432f1d6452da1a7694f6bf3|cae0de|2c262c|2022|f|
Promiscuous|Nelly Furtado|2430338|55a124e01e46d0aa494fc59afe53c639|c61424|d4954b|2006|w|
Ramenez la coupe à la maison|Vegedream|529239981|8207722d3dfa1b233edffcf6e6a4da0a|1655df|6296ee|2018|f|p
Hot n Cold|Katy Perry|3160142|3f11940dbfa3d4c9a93f12e6e2171422|e9baa8|ac3731|2008|w|
Killer Queen|Queen|4091936641|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90|1974|w|k
You Can Call Me Al|Paul Simon|6599483|058edc4c7cf3f0beddb66abc15444bbf|e2e0de|8d8b87|1986|w|
I love you|Dadju|2570360062|0f5942f9c44d149a0213ca04f640d0a7|ab1612|4b0b0c|2024|f|
Lucid Dreams|Juice WRLD|601837422|f8c4db1b0f346d6e4b1558f734ad4523|f1dc6e|3294c3|2018|w|u
La légende Black|Black M et Dr. Beriz|76395830|b0c4fd4010f56d305bcb5bd65afb90b3|355889|af7f5b|2014|f|r
Fly Me to the Moon|Frank Sinatra|71483067|621c706e3416c6c52671ab7fe11878f6|1873aa|d3b087|1964|w|
Personal Jesus|Depeche Mode|68513563|55972109f7c4049deb78402a94ee3b7b|d1d1d0|4e4f65|1989|w|k
Hey Oh|Tragédie|797462542|19e5938182550b6c814f8c896dcbb7a8|aa8260|4d5865|2003|f|
Say So|Doja Cat|797228462|1e0d4359a328f8b0ea3563e8623a09aa|f386b9|c14345|2020|w|s
You Rock My World|Michael Jackson|13129211|d602fda192ef89e16da0768448dfe4a3|b03847|e0e0e0|2001|w|
Léa|Louise Attaque|983258|0b2be6637d8afd3dfc1bc77d5585054f|e6b56f|5dbad2|1997|f|g
R U Mine?|Arctic Monkeys|70322132|64e54e307bd5e2bdb27ffeb662fd910d|16282c|a1a5a6|2012|w|k
Numb / Encore|Jay-Z et Linkin Park|676954|7245b8fe756d39f20a53020163168dbe|a7825b|515864|2004|w|u
Woman|Doja Cat|1410738042|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833|2021|w|
Jour 1|Louane|3027762121|e40e9b3957b62fe920e2f29a8a460315|e0e0e0|5a718e|2015|f|
Bang Bang (My Baby Shot Me Down)|Nancy Sinatra|1110233612|4efbfb8855b2fd1a68ea125a106d55f4|d67832|894233|1966|w|cp
Toutes les femmes de ta vie|L5|2295226|7250bdb241cd05ba9ad5e162515de4e3|a55a4b|e1b3aa|2001|f|
My Way|Frank Sinatra|70835066|ae5e2905c3e2236b19480b96c7b93bc8|95522d|cc9367|1969|w|
MAMI WATA|Gazo|2561982012|30cdf18c4b9f0f76094dc4bbe8d2e45c|0f2697|2465e9|2024|f|r
Rhythm Is a Dancer|Snap!|3785942552|cd6f76ab5186a962a3c6e16980a8db3b|eae230|ac231a|1992|w|ep
Kid|Eddy de Pretto|457266442|09ba945f57cb7b503fab4621aeca1bf2|dfd3bd|b09a85|2017|f|
L’odeur de l’essence|Orelsan|1544258372|974e863966461c44768f0732752695c9|287390|a1201b|2021|f|r
Nouvelles|PLK|2222984667|52449c0fc4c0bfe15fea9f0936085cfe|c1886b|343328|2023|f|r
Love On The Brain|Rihanna|118190312|4fc5f387624c25de0ec96b4719e3a36d|d51f25|77181b|2017|w|
Get Busy|Sean Paul|364292561|19fca01d43b061d56ba1013220a77de5|eba258|a02128|2003|w|t
Ma Benz|Suprême NTM|870857|529623a3281a7709098859887ddfa467|0f719b|0f334b|1998|f|r
Trois nuits par semaine|Indochine|1132215|edb5390d290e09baafdd6efba6173b6e|ae5450|385882|1985|f|gp
Position|Franglish|2651394872|4547d803cd1b0ea1a291749d720877cb|d81d29|d38080|2024|f|
Superman|Eminem|916427|ec3c8ed67427064c70f67e5815b74cef|5a0e14|a65227|2002|w|u
I Want to Know What Love Is|Foreigner|675818|e9ff017e261498ee3b7fd3707763b211|c93a1b|ebc439|1985|w|bk
Dani California|Red Hot Chili Peppers|680516|a3a4028b1192c50d82a579439cbfc4af|e6c856|8d601a|2006|w|k
Bad Dreams|Teddy Swims|2972837781|ebb148dd7d9d124ea9fbe39d4576fa46|bf3815|8a675e|2025|w|
Shout|Tears for Fears|88845907|5413c924601f881a7209bab7b1909880|dfdfdf|9a9b9b|1984|w|k
Maman|Louane|3278611801|2dbdc98ebf112adab4f69b10cff73dfb|a5816f|594654|2015|f|
If I Ain’t Got You|Alicia Keys|629466|cef30c1c2a5a63c773d26d56049c81e5|845a38|c2a086|2004|w|bs
Je ne suis pas un héros|Daniel Balavoine|886322|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1980|f|
TQG|Karol G et Shakira|2154046487|608e6114bb1e0a7f3a512538d7bd9248|eac6ae|d6a333|2023|w|l
Barbie Girl|Aqua|1115044|89c2dae2b498dc9ca9151324d02eca2d|43bbec|db1c16|1997|w|p
Closer|The Chainsmokers et Halsey|129310248|0a7b86a0e2f2bd3e41515adb83e3322b|d6d6ca|7f685e|2016|w|e
Santiano|Hugues Aufray|2235136|06ddd13c5a7e1be4f9168b66e4e7b01a|496b82|bbb6ac|1961|f|
Aline|Christophe|3783107532|a568ba9fe33f078e2633000c55ba2965|9b4d2c|ddb28c|1965|f|b
Let Me Down Slowly|Alec Benjamin|504313072|1a2ff1ad7241739d524583d6f775c379|5b3127|ae8983|2019|w|
Baba O’Riley|The Who|2121805|077c3e89663134e653f97a6e85be7662|666465|939ba3|1971|w|k
Voulez-Vous|ABBA|884040|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1979|w|dp
Dirty Diana|Michael Jackson|59509611|fb0a49a91ab8137ec9d028c4dbb04021|a6574c|c5c1c0|1988|w|
Maria Maria|Santana|82241406|929132f50492c7acfab23b32722f4537|b23736|31417e|2000|w|l
Wanna Be Startin’ Somethin’|Michael Jackson|831216|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1|1982|w|p
Natural|Imagine Dragons|579892872|974997a0db8d1d0c2de1ebde4275997f|32605e|7a8e89|2018|w|
Where Have You Been|Rihanna|14525573|5199f89d5113a83b5086463d5d0c9415|e2e4dd|2f302a|2012|w|
In Too Deep|Sum 41|1125083|4980c272257aa0c38dc2d22972b72dfe|aa887c|6b4d44|2001|w|k
Everybody (Backstreet’s Back)|Backstreet Boys|15608663|4f5bf0b5232ddc0f8453c3014c83a592|885845|e0dfe2|1997|w|p
Because the Night|Patti Smith|13438425|4d492a7186984b81607c030df5d7d42a|bdb88d|706649|1978|w|k
Born in the U.S.A.|Bruce Springsteen|15586213|106f651bf559796879b90e83c50b3e96|9d1f30|e5d2c6|1984|w|k
Highest in the Room|Travis Scott|767583072|5fa05e7d74819963577a92a8c6ad4979|3f6097|79b0c7|2019|w|u
Ancrée à ton port|Fanny J|97850736|9e7ff3e8ed29619b04f7456f73d8392d|d59d2b|835727|2008|f|
Bad Liar|Imagine Dragons|579893072|974997a0db8d1d0c2de1ebde4275997f|32605e|7a8e89|2019|w|
Ma meilleure|La Fouine et Zaho|64346863|9243777bd36610437d2e4e1de206ec39|c4c6c5|272726|2012|f|r
Octobre|Francis Cabrel|72066532|69988ee2f58c5d7f513e8a50ef87dfe4|224253|718fa1|1994|f|
Let’s Dance|David Bowie|565656032|52b8eed0b5526f871c384b6ff591813a|1d2325|575f5f|1983|w|kp
My Immortal|Evanescence|80274516|56c02d3764f5a078ceecd27b64b7d789|1a608f|74a6c3|2003|w|k
A Bar Song (Tipsy)|Shaboozey|2729273551|d4f0d9289d6f68204dee8a22fe777c70|7a5d39|2e2d27|2024|w|
Earth Song|Michael Jackson|8164645|fbed9a8cfcdd8a5e48cebbea8d8078ea|4f141c|9e5d51|1995|w|
Binta|Alonzo|125089724|3b364b61e379b936fa37cce75e6995ec|1c2721|6d6c69|2016|f|r
Fête de trop|Eddy de Pretto|457266502|09ba945f57cb7b503fab4621aeca1bf2|dfd3bd|b09a85|2017|f|
Moulaga|Heuss l’Enfoiré et Jul|828076942|bab40e9924a7f59b61adc32aca991562|bb9bb6|b1e9d7|2020|f|r
No lo sé|Lacrim|3059764391|84c666d78eea0213bd0c772734a5cab0|d82515|6d1813|2024|f|r
Don’t Start Now|Dua Lipa|1124841652|f8364f090ba04f1b19b381ec0390f3e4|8b554b|7bafd1|2020|w|p
Désolé pour hier soir|Tryo|142796992|71e453ec2278a5bdc98694fcd51943e3|cea259|92642e|2003|f|g
Maudit|Werenoi|2659387922|36d98d27fa666bcd9b4fbef1ba2045f3|212121|d6e1eb|2024|f|r
Ho Hey|The Lumineers|2864019852|2632099766207a691c593b8adf7ba7b4|e7ddda|402d34|2012|w|k
Comfortably Numb|Pink Floyd|116914122|2bea643b92a8fc6b19a23756f718cbd4|ea8890|dce1e4|1979|w|k
Freeze Raël|Freeze Corleone|1056401412|b1992b21b96b9ba7b10af14ad49d842d|4d4d4d|b3b3b3|2020|f|r
DAISIES|Justin Bieber|3454558661|d0f4411377c5b6a81cdf18d9587a7641|1e2421|a7a7a7|2025|w|
Black Betty|Ram Jam|550518|34049fbca4684b1e3c69cd2190237a42|70533c|291d20|1975|w|
Timber|Pitbull|71403230|c70750fc7943ae13d3e6ccad60c3c0af|ba2f2b|d4bb48|2013|w|pu
Try|P!nk|60200381|a43e104f2ff2872df2e1bf4207b6b5e6|7ab185|ead5b3|2013|w|k
Always|Bon Jovi|538586982|f513327c13908b0def56f1fa0ca79789|b72e2c|d9cfc4|1994|w|b
Du ferme|La Fouine|2905439|0d14d0ab4d0c45032a98f19acbd5c822|be1a2f|600918|2009|f|r
El perdón|Nicky Jam et Enrique Iglesias|140421809|68b6ebdd0514f16c57a87552a33d26d3|dfe1e0|202221|2015|w|l
Le Sens de la vie|TAL|62033176|b1688f2f67dc1885aab36079aaa0d73d|c61f1e|0d3a45|2012|f|
Oh lala|PNL|110805988|3c0d34f7576d81c8f269570d9806fb88|cc1442|14232f|2015|f|r
Autobahn|SCH|2019838267|4fa788b638e0fef59bfb91a07684c968|b2aea7|746d67|2022|f|r
Shivers|Ed Sheeran|1529509452|82f1bc61739e54407f05674256747ae4|d81724|e8be1c|2021|w|
N’y pense plus|Tayc|986869352|db0890c4977cc7457070b34c12a5f5d0|67594c|a3bfc7|2020|f|
24K Magic|Bruno Mars|136336110|012b27906b430a37ec1d8f793d5c4fa6|8e1c1f|b77a65|2016|w|p
Qui est l’exemple ?|Rohff et Kayliah|3097549|43fe968a6110a9cdd11c880ad2be42f3|301e12|bd8466|2001|f|r
Work|Rihanna et Drake|118190298|4fc5f387624c25de0ec96b4719e3a36d|d51f25|75181a|2016|w|
Gasolina|Tiakola|1759430977|e760d4c6154c45759ebd2b8c0091c61d|b21322|abc6de|2022|f|lrt
Avant qu’elle parte|Sexion d’Assaut|16186932|0c568e8b0acbf4ff0c805c4ec0ea810a|222021|9a9999|2012|f|r
Stick Season|Noah Kahan|2310201655|1cf9edd5673e4f9a070054fbd6166134|908a7e|4a443c|2024|w|
LA FAMA|Rosalía|1685337397|c9f9dbb45882f60cdcd4d66953aeaed7|d22b2d|d5907b|2022|w|
Tonton du bled|113|3217059461|f10f199287e09ec4a23cfc701eb73a35|d52222|ebd230|2000|f|r
Nevermind|Dennis Lloyd|367550531|54573fdbd834c04e837b3eb6786879b8|5d6d91|a9a5cb|2018|w|
Papers|Zola et Ninho|651543162|cf306b57188398621893c30b38d03ccc|c2332c|b2805a|2019|f|r
Money, Money, Money|ABBA|884036|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1977|w|
Si No Estás|Iñigo Quintero|2201123807|0b410d9b64e2e55a2f24fe3364cb5e01|0b0b72|e0e0e0|2023|w|l
Problèmes|PLK|709488522|4f3131148dcbebf9db298e4c3cd44e47|29b8c1|09343a|2019|f|r
Les nuits parisiennes|Louise Attaque|983248|0b2be6637d8afd3dfc1bc77d5585054f|e6b56f|5dbad2|1997|f|g
Dragostea din tei|O-Zone|1411240392|75a7a0c9d2afaad5aaa4d67249eaea29|56a5e3|4d3d7e|2003|w|pt
Quelques mots d’amour|Michel Berger|46280471|63f38e23e016e4a83c1bb9c49622be99|d08551|83543f|1980|f|
Play Hard|David Guetta, Ne-Yo et Akon|62847147|52330286cb5008805253fd77c7111d3f|b1112b|ce757f|2012|w|e
Nous|Julien Doré|1533370612|fac448069e26f4b338ef13fc0dd6229c|f9c7d4|ee4e8e|2021|f|
AIR FORCE BLANCHE|Gims|3413706011|9c0a2ef67df63dc75aa0103f43f61369|ed5944|9e231b|2025|f|r
I Want to Break Free|Queen|4092335521|e292eacc66bc3c9cd174a20db4c36531|615145|a38b83|1984|w|k
Show Me Love|Robin S|6628158|95e8fd5910548808417046907299f9df|e9ab23|cf3614|1993|w|p
All the Small Things|blink-182|127354207|50627ad1a5ce0215359f0e8b2e37a01f|1f2321|b0b2b0|1999|w|k
I Love It|Icona Pop|75243612|260414611d49b97c59e99d54d2f80a03|6b6a69|e6dfdb|2013|w|
Bongo Bong|Manu Chao|71590747|d8799322e229f514cc543874e7726517|ce6f57|9e2725|1998|w|l
Prada|Cassö, Raye et D-Block Europe|2403785095|e5208c930c981ae56f069cb2397349e5|d81515|bec6bb|2023|w|e
Ojitos lindos|Bad Bunny et Bomba Estéreo|1741494417|b29d1070377b784384c2456093f96a66|d32115|e8aa18|2022|w|l
A Thousand Miles|Vanessa Carlton|983832|990e08407e928abdbb14db86e5563ed0|ebd9ae|802e25|2002|w|
(I Just) Died In Your Arms|Cutting Crew|3152709|33ec2ce4c23becbf98a12280e9d47b19|a7aeb8|6a6d6f|1987|w|k
Seul|Garou|871452|714c238edcb37ccb8c1a002501cddac1|0e658b|d0d9e9|2001|f|
Symphony|Clean Bandit|144393668|86c4dc247f751008f2bbd726fdd04465|bd2929|adcaea|2017|w|e
I Gotta Feeling|Black Eyed Peas|7706035|98dea136cba839ae2591094eafb92778|eaab26|1569a6|2009|w|p
Wati House|Sexion d’Assaut|62119133|8039cea315e3ee29bb5c06b05c54d0a8|2b252c|726b70|2012|f|r
Wrecking Ball|Miley Cyrus|71137166|0e43d6341c659c4cd71e676fb13282e6|e7baa9|6a6195|2013|w|
Lisztomania|Phoenix|3026048701|c3bb90a6b2f333c1510a876236bacf0c|d91535|f9bdce|2009|w|k
Daylight|David Kushner|3231101771|35b38dd47620817080f93a56d6da8402|313c13|6a7157|2023|w|
40 %|Aya Nakamura|781478122|0092a895979e7311749b0282f1eb8fe6|d51d15|081550|2019|f|
1, 2, 3|Amel Bent|1121925562|a968a41a4e32b7aa76ce7746bb38b6d7|e2b69f|8c6455|2021|f|
Leave The Door Open|Bruno Mars|1666877272|faada8a8c545b2e3d454267b55c82e14|c19e64|604230|2021|w|s
Quelque chose de Tennessee|Johnny Hallyday|2461757|73e98689958b5e7a381f4f537b432af1|758e9b|b9cddd|1985|f|b
Snooze|SZA|2055292087|328d68300e654b21831b261e413780e0|365d7d|08203c|2023|w|s
Ça m’énerve|Helmut Fritz|2862281|2e0cf258c7a7a6fdffaed02dcd10bfa7|4a0d14|a34644|2009|f|p
Né en 17 à Leidenstadt|Fredericks Goldman Jones|730170002|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323|1990|f|b
Gabrielle|Johnny Hallyday|2254111|58bb270f77a016d052cf2b657317d916|d27f37|653b2a|1976|f|p
Never Let Me Down Again|Depeche Mode|68515052|e73716d037ee24f1331a8c0332526590|2b9ed0|17627c|1987|w|
6.3|Naps et Ninho|881053122|52d5c5d5e0e3bfffc33b066d9218592c|d9e8e4|3c4d4b|2019|f|r
Sure Thing|Miguel|7675649|23f94611c678b0c16b2a8336fa420e3f|4b91c1|a32928|2011|w|s
Ni**as in Paris|Jay-Z et Kanye West|589730632|89f4347a47338cecb4ebd849d4d3ce9c|d5bab1|7b5a59|2011|w|u
It’s Not Right But It’s Okay|Mr. Belt & Wezol|2589549242|cccbb5f1b4a1ec197aa15d9b4d47ef60|972426|a88e5a|2024|w|e
Mon amour|Slimane|2530801451|7260a959ce82f5babbca5061c487ff8c|5f554c|b68165|2024|f|
American Idiot|Green Day|773367|9e17c202b5ab081171f31c81eb32dc5d|be3033|56161b|2004|w|k
Step Into Christmas|Elton John|1124124|4645b72275fc902d8f2ee5d298bcfac0|3193ce|c47834|2026|w|
THE LONELIEST|Måneskin|1951821737|27cebd2c90dd760f85f698ea8e2e3275|23333f|8a6847|2023|w|k
Méchant|Niska et Ninho|745229982|f78885cc63005717be736c0d9750c623|dc6730|873115|2019|f|r
Wesh alors|Jul|114313210|2a67a4f85fef016ef6d5022930bff57b|988b72|50483a|2015|f|r
Il est où le bonheur|Christophe Maé|124062456|49b42c78ce1fdb32be9c6f336b4ef3d9|62293f|e1c2a0|2016|f|
Riders on the Storm|The Doors|65445466|03f8ae4438cbf73c1e1cc435123deb72|853b30|e2ce16|1971|w|k
Kiss Me More|Doja Cat|1410738172|1e012b5bba83edac911b09ca1ab29e1e|17447d|3a1833|2021|w|
Felicità|Al Bano et Romina Power|1005379|fd274040f1c627d9237cdb98d0b49f78|bea64d|776c57|1982|w|t
Goodbye Stranger|Supertramp|2503273|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1979|w|k
Zombie|The Cranberries|980117|4435d836a439cada70b6e968ca498320|a8886c|1a2821|1995|w|p
Thriller|Michael Jackson|831319|f01e09ceb8ad1e96707c1b4aadb5911b|8f6447|e0e2d1|1984|w|p
There’s Nothing Holdin’ Me Back|Shawn Mendes|351595631|35d5f7dd0b398bb37287b3454f0b05b9|77a185|474334|2017|w|
Bella ciao|Naestro, Maître Gims, Vitaa, Dadju et Slimane|571858272|e548f37effabe86ee07ac27594bf3a18|786d0f|939170|2018|f|ct
Human|Rag’n’Bone Man|140869461|44037061fb79c73d1039c400662434a5|6a665b|2d2823|2016|w|
Petite fille|Booba|434591652|c35627fb50640d971702930cf469f594|c61f1c|6b1d1c|2017|f|r
Anxiety|Doechii|3262675101|a86cc99df85173d25b3b8a5e52b10a1f|212936|bbb3a4|2025|w|u
En rouge et noir|Jeanne Mas|3099820|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3|1986|f|
Clandestino|Manu Chao|71590745|d8799322e229f514cc543874e7726517|ce6f57|9e2725|1998|w|l
La même|Maître Gims et Vianney|469896122|2961cd96b5b36afbc7916712b525b01d|eae0bc|6c665c|2018|f|r
Treasure|Bruno Mars|62724017|2ae8e9f1714cc6cc9393f7873008f45c|dbd2bf|a73335|2013|w|dp
Right Here Waiting|Richard Marx|3168937|6eb779fd8b6a40944ebf72b6b34003e3|a48371|634e48|1989|w|b
Súbeme la radio|Enrique Iglesias, Descemer Bueno et Zion & Lennox|142748736|da52a3f89aee0c921f2e4a8316c8567f|e0e0e0|393939|2017|w|el
Je vais t’aimer|Michel Sardou|774810272|e3c2c946a65b7944a8dd310ce8b96e8c|bb9265|e3c6b2|1976|f|
Montero (Call Me by Your Name)|Lil Nas X|1283264142|fc939e4030254f80bd90b616f2a1d0a6|3b6196|85684f|2021|w|
Gimme More|Britney Spears|15589893|76763b33422eb22b46ffa7c1d8bfe910|da9e5e|715448|2007|w|
Michael Jordan|DA Uzi|2682237852|dd03a3b1957f605ce6bf2bca2d07c213|7c8fa5|495a6f|2024|f|r
Hypnotize|The Notorious B.I.G.|3616651|78af18fc11e9d880befd78777baffd9e|232f5e|cd726d|1997|w|u
Puisque tu pars|Jean-Jacques Goldman|582165|24a55072848c478137621f3b79fc43db|cac7c1|231c26|1987|f|b
CHIHIRO|Billie Eilish|2801558042|5d284b31cb9ddeb1a0c79aede5a94e1c|0e2d43|646961|2024|w|
The Pretender|Foo Fighters|4311597|266f01f1c7a04843d11cd08f9c07d11f|d12036|c7beb3|2007|w|k
Be My Lover|La Bouche|4096754|02f880e927fe2d0ea5c5c234ef0bd050|be7d51|5f2b1c|1996|w|
Gangnam Style|PSY|60726278|45e4493fcc15997085491debddcf049e|dccd16|baaf91|2012|w|p
Night Fever|Bee Gees|139138751|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3|1978|w|cdp
Happy Nation|Ace of Base|94676704|599c31e92ab91c01f8fb889a96e54544|eac084|4b9d4b|1992|w|
Solaar pleure|MC Solaar|15003613|5f83ebaa565fbdf064debe4dd484fbab|836a52|322e24|2001|f|r
The Power of Love|Céline Dion|70627953|7ce8408b33a172ca9ccefed1b5f7dec9|f3c581|bf8455|1993|w|b
Quand on arrive en ville|Daniel Balavoine|789203012|5d55824e52e5173826f7e586e3b585e8|5f9dc9|255c84|1978|f|
American Girls|Harry Styles|3881984641|fee004942feff253f7bbca63740ab519|494f58|c2a796|2026|w|
Conmigo|Kendji Girac|98356888|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244|2015|f|
Tomber la chemise|Zebda|2277531|ae8633f4d8b625aa64927c5ca72c2666|4cc3ed|2c7697|1999|f|gp
Mystical Magical|Benson Boone|3333720471|6c868cb8dcbb7066f2f224707cef59f2|b37f64|744532|2025|w|
Mme Pavoshko|Black M|76395825|b0c4fd4010f56d305bcb5bd65afb90b3|355889|af7f5b|2014|f|r
Dingue|Soprano|1480707702|cf380f0e8e6808df9c73ae0ba6418a53|253a6b|4c9ad6|2021|f|r
Hiro|Soprano|354537121|ecbde33887178f1fd3f0843705e6930c|c7c7ad|6a6462|2011|f|r
Le temps est bon|Bon Entendeur et Isabelle Pierre|532589062|91a0814b55c7d9d89dcf20840cf0fda2|e0e0e0|3e3f3c|2017|f|
Outside|Calvin Harris|88936743|a72e5db10e9168cd6f5065fbe750cdbb|7ba6b9|262d35|2015|w|e
Swimming Pools (Drank)|Kendrick Lamar|52735971|4620d1f18a1e403b560efbf38a837c83|0f1d36|e3eed2|2012|w|u
Samuraï|Shurik’n|3276708|68a5bb593d590d1bfc5eac1b52b2b8ff|b7a548|f1f27d|1998|f|r
Superstition|Stevie Wonder|596034702|dc11aaf0240dbaf1548639e1c5df8db8|e8c51b|4e7194|1973|w|dps
Angela|Hatik|3713170282|6cb47f8b92550a9bd57d48df7bddcd25|171f2c|62646c|2020|f|r
Teardrop|Massive Attack|3129748|85abbdc3ed4a7b94ace97f868fe70f63|222021|dbe6dd|1998|w|e
Du hast|Rammstein|630595142|e24ae59ad933185bd6689d388eb0f256|212a18|b9b5c1|1997|w|k
Infréquentables|Dosseh et Booba|135438506|f4dc2fb6951329d97cad2268597c3cd1|8f5934|e0e0e0|2016|f|r
Sports car|Tate McRae|3196460531|74a47f9832735b37a41d8fd49cd23354|806954|3a3125|2025|w|
Born To Be Wild|Steppenwolf|540202122|164e4c358a1984b300a62de87cbd2948|e4cc77|6b522d|1968|w|ck
The Best|Tina Turner|3142379|837d79a1e17f7bc27f3884b7d7e3f4fa|dab896|a48362|1989|w|
Blame It on the Boogie|The Jacksons|72208034|214904421d220289b042486d9c5594bc|dfbd8b|a75654|1978|w|dps
Hit ’Em Up|2Pac|1761388347|7a0d1efa5902af92d7f33abc1a8a487e|dfa24d|e6d9b6|1996|w|u
Chanter pour ceux qui sont loin de chez eux|Michel Berger|46279231|91946dfeb4f501e0c8f6911dbc023206|a9504e|4191be|1985|f|
Le lac|Julien Doré|132479808|a587dce212f2d74edeecbb40a6f4fc32|e0e0e0|645c4f|2016|f|
Celebration|Kool & The Gang|95873824|9953aecd3b6bad65f5b0acf711316fdd|e16257|536495|1981|w|dps
Nights in White Satin|The Moody Blues|366450991|ab19dfe1340d810a1146a16f5230b3c6|b29773|6e5949|1967|w|bck
Hold On, We’re Going Home|Drake|70697364|64ec37a4cf512c7810c40ba0d318ff1e|1175af|6fb2e0|2013|w|u
Parler tout bas|Bouss|2684237582|3ca0100b1acedc0a3a4c8aac6b12962d|ebb771|c27936|2024|f|r
Ride|Twenty One Pilots|99976954|dbbde1014cda9b101412a8e27add0ad2|4e2e2b|8c8b8b|2016|w|
Flashback|Favé|2441974865|224c7bfd0cb98732ea7c40331455e805|d7e4ea|2b4250|2023|f|r
Anti-Hero|Taylor Swift|1976903157|f571cb780b339ec087201b1cea53c3d9|b97e67|733d3e|2022|w|
I Just Called to Say I Love You|Stevie Wonder|538709362|36aaf615fe6f66a6778bad4b501be11f|b97b49|6a4b3a|1984|w|bc
Last Friday Night (T.G.I.F.)|Katy Perry|17135109|99578b0bb8c838383c414a5b62b5e15d|eaad2f|e4b09e|2011|w|
Animals|Martin Garrix|2102633427|97c1918368d8ed3b0bea34d0785d4db0|939594|292b2a|2013|w|e
Better Off Alone|Alice DeeJay|1802291377|758b1915fa74ad3cc01fc60362086e49|b0bbc2|6c5a56|1999|w|ep
S.O.S. d’un terrien en détresse|Daniel Balavoine|789203172|5d55824e52e5173826f7e586e3b585e8|5f9dc9|255c84|1978|f|
NANANI NANANA|Gazo|3102004051|8baae1e2fffa2620a352c211692db837|c63f17|630d11|2024|f|r
Marie|Johnny Hallyday|7371095|b452acf0c09e317cdefeff45cd1d2e63|ba9d8f|1d3547|2002|f|
Humble|Kendrick Lamar|350171311|7ce6b8452fae425557067db6e6a1cad5|dc1618|6e3b48|2017|w|u
Little Dark Age|MGMT|457602422|494429a8ec9251591dea6c1f10ade166|efd458|7d6d32|2017|w|
Sk8er Boi|Avril Lavigne|15587466|1130d6301d5e87976279ea2f706fcc26|302329|9194a0|2002|w|
I’m Good (Blue)|David Guetta et Bebe Rexha|2107937657|912373ffb502e9997ddf3c2e435ac1b2|1271bb|092c5d|2022|w|e
Memories|Maroon 5|1400843202|62d6f17a706ac04fdd3dccddfdb65653|d4815a|e8c0bd|2019|w|p
La nuit je mens|Alain Bashung|921901|7875b83b6760e3fec6d9f6d935fe85c7|355618|e5a361|1998|f|g
Mood|24kGoldn et Iann Dior|1283264632|2bc3ee63eaf3e5515a100a4a13a64d1d|c89753|7c5732|2020|w|
Loca|Shakira|79589178|e5f3faf34a31ae0a4552e7f86c819170|deab97|794c59|2010|w|lt
Pride (In the Name of Love)|U2|4587261|6895509ae173331d8bf4bc7508a2c015|8a1937|92897c|1984|w|k
La pluie|Orelsan et Stromae|414838212|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a|2017|f|r
Aimer jusqu’à l’impossible|Tina Arena|536176|904a9266c74ffb683fd0b58057ce01ea|212121|c9d2d7|2005|f|
One Day / Reckoning Song|Asaf Avidan|705022722|758c53b7f72dbfbed8c5ffc882bf6a7c|a18753|e4d93f|2013|w|e
Alexandrie Alexandra|Claude François|793796|3e0f2294ca0604a1cd40e2fcb51905e9|730b4c|b17d68|1978|f|dp
LAISSE MOI|KeBlack|2440390415|cea0a3c9d80c5c6286ca023a612b4742|0b4452|cc1a14|2023|f|
Wake Me Up When September Ends|Green Day|773430|9e17c202b5ab081171f31c81eb32dc5d|be3033|56161b|2004|w|k
Lucie|Pascal Obispo|3471092231|254659894af643a2140a896fecc323ca|f5c79b|c57b5b|1997|f|
Alors la zone|Jul|1393203982|bbbdd300b8ac1211d4af1278f5cab52f|14c9a8|0c746a|2021|f|r
La seine|Vanessa Paradis et Matthieu Chedid|794969812|8b781a3225c951c26f8c19c886609bbc|557568|da9a92|2011|f|
Hola señorita|Gims et Maluma|3315004411|7176e39c2bf781142131e28ac8988ad2|212424|6a6b6b|2019|f|r
Don’t Let Me Down|The Chainsmokers|119302924|900c088fb241de8000b5ed849eba8536|192729|d2c5c5|2016|w|e
Fast Car|Tracy Chapman|2271563|32069557a9c4a451638263eeb69df2b4|d59e4e|8a6839|1988|w|
How Deep Is Your Love|Calvin Harris|103996098|5f79dbfc625337959420585635b03e91|182a2a|771c2a|2015|w|cek
Come|Jain|109176400|cc09c2457ce3e1adc3a7a23f93440e59|e7b03b|edc49b|2016|f|
Time Is Running Out|Muse|3590214|3a2d055d82de71b1d370d01cf2ca33d9|301b1d|796c6e|2003|w|k
Help!|The Beatles|116348610|c65b3bd84e81056e060be144381c06c8|d91e16|e8ce19|1965|w|k
when the party’s over|Billie Eilish|655095962|6630083f454d48eadb6a9b53f035d734|beb4a8|212121|2019|w|b
Clown|Soprano|576822222|61a126ecfaebe0a924e4c894928e0583|ae533c|e0e0e0|2015|f|r
That’s My People|Suprême NTM|2189056|da44f4323e9e299b738a697defe224c5|a1c7de|212121|1998|f|r
Paradise City|Guns N’ Roses|518458142|8bfe7b3b0985d9ff0751090fb2b6f73f|e9a745|9e412e|1987|w|k
Kill Bill|SZA|2055292027|328d68300e654b21831b261e413780e0|365d7d|08203c|2023|w|s
Whatever It Takes|Imagine Dragons|528330431|247b228179aea3b083eef43522b78b45|dbbb32|1b3743|2018|w|
SAD!|XXXTentacion|472992602|9b6da786cd3ca8b286a04186b3c9079c|e0e0e0|a3a3a3|2018|w|
Sugar|Maroon 5|100052800|f0a1d4442389bcd7919a7054f8c0b785|d22547|74a9e2|2015|w|
L’enfoiré|Heuss l’Enfoiré|621314532|d9e47971109dd5f578a004e7d7d5a9d4|c5ab79|2f343c|2019|f|r
Sorry|Justin Bieber|112662366|340283aafac320864b207c420124ee46|706e6c|222120|2015|w|
Ayo Technology|50 Cent et Justin Timberlake|145429556|58ec83e8f74b55096f2115523eb9e7df|22252b|676d77|2007|w|u
Dingue, dingue, dingue|Christophe Maé|4827988|85a56f6c2fead1a5f265e6abc30571d0|cbc42e|554b31|2010|f|
TDB|OBOY|1400849492|8b29ca8918bd78fe2dc9986bd3d98b20|1395c0|0a385b|2021|f|r
Somebody to Love|Queen|4091936611|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90|1977|w|k
Si t’étais là|Louane|416171312|439d4f3aa4b57920ac788853984c83b3|9cd1df|d2a178|2017|f|
The Power of Love|Huey Lewis and the News|3116046|947835de11de3edaf23440d0078b0a92|dbb836|826938|1985|w|bck
Le dîner|Bénabar|583033|19bb9a2e32f6145ec193026d4967365a|8d8a6c|3a4135|2005|f|
Dingue|PLK|622552252|1f1126ecaf57830ab693d7b3e452ebb2|a3121e|e3dfdd|2019|f|r
Self Esteem|The Offspring|378299601|7199697566542a1b1d7918e3cb381899|624912|dca32b|1994|w|k
I Ain’t Worried|OneRepublic|1764283667|c86f870a3ea8782da239a9dd10315cdc|ecd685|b89856|2022|w|c
Sort le cross volé|Jul|75867421|4b706cb4bc491163765f1daf29ce74ac|b3ad9b|4f4c44|2014|f|r
Unwritten|Natasha Bedingfield|1240000812|2e3da2513ce2bae9a66a3d4bb8e76bcc|e7b69e|b37e58|2006|w|
Way down We Go|Kaleo|104936008|35d2c62b9a4076c221756d86e80a6cd9|12302e|9d9e93|2015|w|k
(Sittin’ On) The Dock of the Bay|Otis Redding|495824392|539e2e0041a338e69e2aa4b3469470f7|1492cb|23292d|1968|w|s
Him & I|G-Eazy|439864512|6f1a92db4d24a9d04f913f3ed9660168|0d3535|5e544f|2018|w|u
The Door|Teddy Swims|2319265575|fb2f549900acdfaefeee8c718e42037b|bc4513|642b0f|2024|w|
Mélanine|Heuss l’Enfoiré|2778994151|8f116a54f6db8e1e9039df22c41e7c7c|1991cd|56351d|2024|f|r
Give a Little Bit|Supertramp|2503284|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1977|w|k
Love Me Like You Do|Ellie Goulding|111780476|a4f27af1979fea932093403aa14e549c|c1d9dd|7a644d|2015|w|c
Vogue|Madonna|723903|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d|1990|w|p
Le pénitencier|Johnny Hallyday|2329884|4e0da18c2c62b11ca5eb58db536158a0|eb8c38|9a3b26|1964|f|
Qui sait ?|Niro|2115314917|bab905bcdfb008e866b59b694e0efe15|38230d|d17133|2023|f|r
The Girl from Ipanema|Stan Getz, João Gilberto et Astrud Gilberto|602454222|d1c5b871de953d5c7c8459a83d67ca1b|b18a56|cb2d27|1964|w|
Your Love|The Outfield|856124|34510c00c9d8803aaeab779a7ba5e36c|773565|2c242d|1986|w|
L’empire du côté obscur|IAM|73956354|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Cette année-là|Claude François|743689|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e|1976|f|dp
Just the Two of Us|Grover Washington, Jr.|3085246|c6d04772ee490586a8771df7c2705c43|6d3856|afa1ae|1981|w|
Émotions|Jul|125890429|64c413941fbc537f132f79bd47a07e81|171d2b|685f64|2016|f|r
Mercy|Duffy|2606173|e5e9ef4482d4615992f2972ccd9f6e96|21272b|9baeb1|2008|w|
I’m Not The Only One|Sam Smith|111780380|231c66c0ed260c708163eff3bb8458da|232322|6c6d68|2015|w|
Moonlight Shadow|Mike Oldfield|70093876|e07b185becbe0b6ab014c36748efe0c3|0f6c58|8fc899|1983|w|k
Dans ta rue|PNL|110806000|3c0d34f7576d81c8f269570d9806fb88|cc1442|14232f|2015|f|r
DJ Got Us Fallin’ In Love|Usher|15597245|b5df072f3a995bb40c2f78f6c3e0fac7|b83a66|d5acb9|2010|w|s
High Hopes|Panic! At The Disco|516351532|61a2e3b5a084305f503ea641e2841ecb|b9beb2|2e4e49|2019|w|
Can’t Help Falling in Love|Elvis Presley|551383|5e7eb0f983c1ec5c6834edead263c871|db752d|99141d|1961|w|b
Il venait d’avoir 18 ans|Dalida|1165845|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328|1973|f|b
Riche|Claudio Capéo|136216940|c58147e823b27db5d904d6aa4386ba67|3f7497|30344f|2016|f|
Si seulement je pouvais lui manquer|Calogero|132629132|fbecebeb55edda6227dc099e2d1648c2|232524|6e6e6d|2004|f|bg
Coco câline|Julien Doré|132479804|a587dce212f2d74edeecbb40a6f4fc32|e0e0e0|645c4f|2016|f|
La java de Broadway|Michel Sardou|2294374|6c5dc2b8101a971f5cb1c1a970f767ef|152e28|796c5a|1977|f|
Can You Feel the Love Tonight|Elton John|3117869|800bb546d0f86e60bccdb093b8664f6c|e66a33|b91225|1994|w|abc
Coco|Wejdene|1050979852|ee514512a708fa0e6daf80b4a287d4dd|93432c|b2b338|2020|f|
Call on Me|Eric Prydz|144203048|ce80c534bdbeee331434c60ad6c5cad3|ebe335|b58041|2004|w|ep
Je suis malade|Serge Lama|2326603|0ac07129d8b1bf4fea55edc63c039d59|d81d15|490807|1973|f|b
Comme d’habitude|Claude François|1090312|832c2b7f55cbf8f563734e52df8aaf33|e85b40|f1d072|1967|f|
You’re Beautiful|James Blunt|2659940|46785350b6f2a9daafacff35af8e055c|1494ca|63b8e4|2005|w|b
Freak on a Leash|Korn|134523750|35111a59f5d5ef0bf5a7ba2f3a203b25|d3b67b|806c4f|1998|w|k
Feeling Good|Muse|3824093|b2d8d8df2e4a412a28b08a30faf5f90b|9cbc53|8c4c8c|2001|w|k
Défaite de famille|Orelsan|414838142|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a|2017|f|r
Reptilia|The Strokes|14880812|3d1246b483aefa9bd0bcd07dfc926be8|d9a85e|c4423b|2003|w|k
Rouge et bleu|Kalash et Booba|124218496|55878f509b3972d6fc1d3a064e72c8a7|a18568|15232d|2016|f|r
Man Down|Rihanna|13529565|3a12c64bb52a167944783878ffe41f02|b5226d|f29a8c|2011|w|
Doudou|Aya Nakamura|1137703332|d3641092e29650cfa26cc53814823a70|d12d19|d09876|2020|f|
Je joue de la musique|Calogero|429944892|0b5bb8cd5ad8704990b7344d35346803|ca1b4a|d66784|2017|f|g
Lettre à France|Michel Polnareff|1117105|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1977|f|
Use Somebody|Kings of Leon|2924841|34c0ff08b56fbc210b81f4163173ab51|8c8a8b|3c3c3d|2009|w|k
Sandstorm|Darude|11390027|4813de733c6fb05c90187ab5cf3e13c7|0c6647|5ccc83|2000|w|ep
Lonely|Akon|78869181|edcd5cfc4d0f6da3e7389e3507780348|710b0b|be7860|2005|w|s
Power|Kanye West|7667059|742aba8510ba803bea51d304cf2ca786|da1631|d3956f|2010|w|u
Heart-Shaped Box|Nirvana|70466227|4d0dfaf6d522f5323aebcc85903d92ac|ece9b2|ab8066|1993|w|k
Ma préférence|Julien Clerc|3105622|b1784ced82acbd6956f69239e2836f6f|dcbb90|bb7b4e|1978|f|
Le temps de l’amour|Françoise Hardy|540006|33648513083cd54fb3813f5b0a818722|7d5837|d7a059|1962|f|
Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John|99360002|0fc1a267e695932c7d85b9223e6cc1d0|567477|2b2f34|1995|w|
Si, maman si|France Gall|61424388|a8b0189e325557ed0d648b0f1368dcca|b68764|dadad2|1977|f|
Hasta siempre|Nathalie Cardone|3503233771|23c2a0dc690ffe95e24c3df337dcec57|9e1012|b88685|1997|w|el
Longue vie|Sofiane, Ninho et Hornet La Frappe|453205242|f0f72ca0efade26f6329fe40804bebb9|702a0f|be8462|2018|f|r
Tarzan Boy|Baltimora|3389903|ee8a88e9c4d227a32819f3b1a4fa6100|be2739|5b0e13|1985|w|
Dusk Till Dawn|ZAYN|403074632|a16b3974bb938cf6fdd290ea8c60baf0|0f1735|dac8b7|2017|w|es
La vie ne m’apprend rien|Daniel Balavoine|886323|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1980|f|
Le jour s’est levé|Téléphone|114339092|507eb63426a0d6a88b22edc987269f6c|38653e|c5cb20|1985|f|g
Dynamite|BTS|1564465082|a4cd18eed9833c7d10fc7a830573bf23|58312b|1c2226|2020|w|
Da Funk|Daft Punk|3129772|b870579c8650cd59b1cce656dde2ef17|ce3135|612627|1995|w|e
Kingston Town|UB40|3167612|a7700a7cc51ad1fd8bbd6464b183f469|d6bb43|c93e25|1990|w|k
Fresh|Kool & The Gang|541622012|ce8a9c1ef60532284757467acbdad821|3b508a|5398c8|1984|w|ds
S.O.S|Indila|74427070|6efb3506ac68e18e23d8f62d8b38ebfb|919097|4f4447|2014|f|
Material Girl|Madonna|723861|329c772be6103678d4c53c43d293cd51|8cb7d3|85570d|1985|w|
Woman In Love|Barbra Streisand|625398|e27ca5bbf16094af0a93b2efcc03c5a7|e5dfdc|6d595d|1980|w|
Si j’avais su|Claudio Capéo|1934307187|b3571965846fdfd8b78fab0add92f0a4|6c98a8|08093a|2023|f|
Hurricane|Bob Dylan|15347259|14689debd4ed04fad97beeeca2615a89|4f3e2d|938b76|1975|w|k
Mask Off|Future|142337683|5186078c5bd5623ebec9b2753d8aaebe|d3ad3e|926720|2017|w|u
A Horse with No Name|America|727720|aafd3a938117117f116976ab36adca56|c58e4b|16254d|1972|w|k
Je fais de toi mon essentiel|Emmanuel Moire|778351|9b7f66deb89d1de1bad1d8f2d6b1458a|bf8e60|c4d3e5|2005|f|
Killing Me Softly with His Song|Roberta Flack|14615242|b3aea69c618129b66d846163f2623a0a|c77730|362a21|1973|w|b
DKR|Booba|133165774|d3126db67a135412c4a3a4f1350a8f86|2d4e7b|d8b486|2016|f|r
Moi aimer toi|Vianney|612486412|e70f67ffa70d9def0e65a3af4903b32d|e0cfc2|2c312f|2016|f|
Budapest|George Ezra|71220746|8cb7398a61585a1b3ded2557b029e8a6|187341|5f9778|2014|w|
Shut Up and Dance|WALK THE MOON|90326361|4fd07406ef0cfa6dab31fd68d71eb2b7|e9d752|ebd5be|2015|w|kp
Mystère et suspense|Fonky Family|75212314|3631c8cdbead3d34e48d3e41c551bb5f|4f463c|9c9792|2001|f|r
London Calling|The Clash|69924599|1dbb7d7bee08ed2b18deabffd675bd36|0d7b45|d97e85|1979|w|k
I’m Not In Love|10cc|1581601|881d11fe5b2d92509cfe7d08f7ced70f|9c3326|212622|1975|w|b
Twist and Shout|The Beatles|116348340|03a4debd84fd2769cf1beb7c2e7c40a4|e9e322|675747|1963|w|ckp
Caméléon|Maître Gims|475838912|851d6f7fc4bf27e877c33dda47002dde|adbdbc|272e2f|2017|f|r
Chacun fait (c’qui lui plaît)|Chagrin d’amour|565581622|91147be296c0e7db0f4b5229455f3b16|c4717a|604b4b|1982|f|d
Histoire éternelle|Lucie Dolène|84363781|bf7e7da153ff2df26072eb9aed761efc|e8b138|102a4e|1991|f|a
Heathens|Twenty One Pilots|126884459|3dfc8c9e406cf1bba8ce0695a44a9b7e|c31321|b2e5a3|2016|w|
Nothing Breaks Like a Heart|Mark Ronson|595074062|910c324a41631bfd1a6e126d6646e2c7|be787d|695859|2019|w|e
Amsterdam|Jacques Brel|121672886|d61b65b271612da7fd80712411eba49a|784c35|bd8c54|1964|f|
(I Can’t Get No) Satisfaction|The Rolling Stones|7677778|0d3be6936cd5a5e81db72f04ed75e4fb|4d7296|28423f|1965|w|kp
Relax|Frankie Goes to Hollywood|479307582|7db8029ac6dc501d020192940bd06832|c5c8d9|888ea1|1984|w|k
We Are the Champions|Queen|4092339021|3856be3ba91c7009c6e469d9e57c7ea9|6f2f29|a28370|1975|w|k
Immigrant Song|Led Zeppelin|78652582|37788af586af4ab83c7cfdc6fe4ad3bc|407388|b87b4e|1970|w|k
These Boots Are Made for Walkin’|Nancy Sinatra|71323824|5c3242cc98cf23a2f434d229c29a4fc6|632e27|d8924a|1966|w|
Why Don’t You Get a Job?|The Offspring|137234014|f7d8a61b8c4b118e642acfb3db0a45a1|0d4781|c4c63a|1998|w|k
Arcade|Duncan Laurence|1144025002|3b040d5bce0e0d1bf80619c5a54a22bc|172b45|415e83|2021|w|
Bailando|Enrique Iglesias|765849012|0d279a6951118f211a9248ce49b95751|9f9883|675f49|2014|w|lt
Pour deux âmes solitaires|Luidji|1706519567|8a6763aaed54fc07f1bc4b7201189689|2a314d|869a6e|2017|f|r
For me formidable|Charles Aznavour|89572149|37720c5a1898ebb6da1423f6a2fb056e|d87b22|6e3f28|1963|f|
Mad World|Tears for Fears|1090633|67fd78716f6599d41bb28e629f460276|dce5e5|a38959|1982|w|bc
Womanizer|Britney Spears|82199332|16d60157d51a9e21ffac61b50a7d02d0|b12f26|bca376|2008|w|
Éblouie par la nuit|Zaz|17199793|e1b8d63c75b2e36eaa5586ca9b8da1dd|3f7584|9a4e3f|2010|f|
C’est écrit|Francis Cabrel|72066477|b80edc86b5d37cb64420c4ff7fc15385|cd8a33|834838|1989|f|
Capitaine abandonné|Gold|3785977732|d01567373bf8d7bae9c29237744ea033|eac767|aa8847|1986|f|g
Ma liberté de penser|Florent Pagny|983377|e57bf51ca7376640301a5e1b391f3e2b|eacc2d|104775|2003|f|
Callaita|Bad Bunny|686020062|53812cc43e108be37113c41a0ebdafaf|465882|b87d63|2019|w|l
Billets verts|Maes|531618001|8b8582e74fed8c8915fc82c756e0692b|6095bc|225079|2018|f|r
Santé|Stromae|1522205252|ea32978a486c2716ac00d3473c072ce7|e9dfd7|28221a|2022|f|
Tricheur|Nekfeu et Damso|698747332|853d2682fcb082898db6e114baea0309|b64669|4b585f|2019|f|r
Le premier jour (du reste de ta vie)|Étienne Daho|3456566|f74b302ff39dcfa4221e172aab119db4|303012|5a6156|1998|f|
Pump Up the Jam|Technotronic|2961498|8ddb94a0ba17254188a54d18b6173f7f|b094a3|ebd6e7|1989|w|ep
Cry Me a River|Justin Timberlake|969494|7cba368fa8466d72d149264577cb19d7|676d85|3f362d|2003|w|
Libre|Angèle|1573406512|489741df6a97079ffb929c7c7cb9279a|366c8d|d8a87f|2022|f|
Nés sous la même étoile|IAM|73956350|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
All Along the Watchtower|Jimi Hendrix|4952889|021ddfb48a222859aa12da805116ca8d|d1a86b|4d1a23|1968|w|
Girls & Boys|Blur|3102138|1e6f6130ca0ccbdd0cde4dc2b05e6df9|e9b91e|1172b0|1994|w|k
Be Alright|Dean Lewis|518485472|7bde4c53f419cb5debf74554d8a6088c|97a4b4|cd8c6e|2019|w|
Amoureuse|Véronique Sanson|800576|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1972|f|
Stay With Me|Sam Smith|111780376|231c66c0ed260c708163eff3bb8458da|232322|6c6d68|2014|w|
Overdrive|Ofenbach|2472322121|ab1d2b96793aa7858f7bfb7ed7f31ce2|212121|c7c7c7|2024|w|e
I Will Survive|Gloria Gaynor|1421635422|7281e24f40a1323a6f9298d2a1a21143|d2154d|08553f|1979|w|dp
Ma belle|Moha La Squale|724274582|efa71a5dd4fdc82f60d416215b0d4dfb|2494c1|c1b193|2018|f|r
People Help the People|Birdy|14340429|4dc7dcd6df2eade73db2e0d825910e09|3c3527|979a88|2012|w|
Porque te vas|Jeanette|10114381|1265eea6e3ffce493b164ede8600d10c|5b544b|aca399|1974|w|l
Hello|Martin Solveig|3803035232|151961ba56a7bd75e4c26a2254e28ba0|c12b28|d78c72|2010|w|e
Ti amo|Umberto Tozzi|1357589612|1dde50527d5cf2167dc5a3f01c8df6f3|926444|a79e8f|1977|w|t
T’en va pas|Elsa|6915000|5e7b70fec36bffee5c6ea4158d84f85f|cf925d|4e4136|1987|f|
Earned It|The Weeknd|92826786|dbfea307a9af808bf4395b9d78820870|25211d|8a8987|2015|w|c
Quand je t’aime|Demis Roussos|682931652|e3a21019fa11cdc2b468e6af85551e39|0b195c|aa201a|1987|f|d
The River|Bruce Springsteen|15177998|a971f0ed2fda6d017adeb5e3af3c1619|878c85|c3c4be|1980|w|k
Baby Don’t Hurt Me|David Guetta, Anne-Marie et Coi Leray|2216207477|fb9d38b08b46dbdfe9fb7333564acca8|a9427e|571d3e|2023|w|e
Nos célébrations|Indochine|960695062|ede343d4aba71bec4338f8f192209554|252525|6e6e6e|2020|f|g
Color Gitano|Kendji Girac|98356862|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244|2014|f|
Capitaine|Djadja & Dinaz|2607111392|6a58353a992e831761b3878bf81a9b64|c1d2e1|242423|2023|f|r
Old Town Road|Lil Nas X|699056262|3cfd6900fd2b342ec0e478faf300f6a2|112632|2694b6|2019|w|
Kiss from a Rose|Seal|730428|42dba4c83a7432571d932f3cbf2e69f5|816c49|bea780|1994|w|bc
Jeune demoiselle|Diam’s|3437122|9846f37dbbee4fe65ee6bdd3fa6021d9|bd80a7|e2dfdf|2006|f|r
Where Them Girls At|David Guetta|62847150|52330286cb5008805253fd77c7111d3f|b1112b|ce757f|2011|f|e
Without You|David Guetta et Usher|62847145|52330286cb5008805253fd77c7111d3f|b1112b|ce757f|2011|w|be
Feel|Robbie Williams|3098217|147bdb75eec59a4cafe05bd2fb92e46d|a15b34|de9f44|2003|w|
American Boy|Estelle|1855507607|fe5574a48d2d32c98484bd42e8406c7c|16a7dc|d12c37|2008|w|s
I Want It All|Queen|4092323401|154713f9b1b57b19f4f415f38a794879|742a16|063c3c|1989|w|k
Stargazing|Myles Smith|2758844701|eaf89238495473e9d78eb75e7a181322|eeb952|0d114b|2024|w|
abcdefu|GAYLE|1437070342|137883cc0d312240318d61a1b005846f|ccc8be|8d8b81|2022|w|
Something About Us|Daft Punk|3135561|5718f7c81c27e0b2417e2a4c45224f8a|353e52|865d1f|2001|w|e
Le reste|Clara Luciani|1366461792|70bac812a0e9b7cf1d724d95d37ab490|0b4d74|6f8eaa|2021|f|
Shadow of the Day|Linkin Park|676844|2dd699adcd68089f49f3ab558a2bd296|eff9c7|2c2b2c|2008|w|k
Alive|Pearl Jam|7675130|00ee8c40862fb4e258fcbeaa17d7199e|8c2c43|2c1f20|1991|w|k
Mauvais rêve|Hoshi|2224937447|d07b421d04c5ad8af895aa607ee5e7e2|2b3d42|aa8166|2022|f|
En chantant|Michel Sardou|908789|958ffeca4c15633a7cb800ca70d20d16|e1aa7d|183028|1978|f|
Mr. Saxobeat|Alexandra Stan|1077700822|db4742f0de5cb533a9041cdbbfd69d56|c9997f|d22d2d|2011|w|t
I Shot the Sheriff|Bob Marley|530300701|c43e3b1d83e0107dfff7e4238096fe5b|ca884f|674839|1973|w|
Don’t Worry, Be Happy|Bobby McFerrin|3127387|121ed33882c127248831b9aacfe5220b|dc655d|222122|1988|w|
Best Life|Naps et Gims|1503613682|3c7989ff6f272985ef3369e1ea8c5d60|63d0ec|d3ebee|2021|f|r
Creepin’|Metro Boomin|2047662477|862ab860ff69c30deeb5979db6e46b62|e3e1de|e7c376|2023|w|u
Là c’est die|Ridsa|112713966|5bd84c63a8d50357a0ac81aff0d73a73|b52629|d6d9e1|2014|f|
Un homme heureux|William Sheller|982917|bae420693f2aea9d59825d5f5fd38445|e2af6a|9f5c3a|1991|f|
Yesterday|The Beatles|116348612|c65b3bd84e81056e060be144381c06c8|d91e16|e8ce19|1965|w|bk
Thank You|Dido|962173|3eaae15d23993db3cd9c69ae113c4333|aa2731|181e2a|2001|w|
Revolving door|Tate McRae|3240044361|74a47f9832735b37a41d8fd49cd23354|806954|3a3125|2025|w|
Le vent nous portera|Noir Désir|14352333|5291da37fe7d88caa8f7b80c08a3ee0c|4c4d52|e1e1e0|2001|f|g
Désormais|Charles Aznavour|625721612|545348fbf91157983e6b77bb5a6a03a0|160f34|72131d|1969|f|
Over the Rainbow|Israel Kamakawiwo’ole|418130622|82eae07e8eda8a91ff1bcc0919807a71|cc762c|ecae82|2010|w|
I’m Coming Out|Diana Ross|4677575|b7694952d41739a995da2e56eec6ee46|8c8c8c|e4e3dd|1980|w|dps
Good Vibrations|The Beach Boys|3091992|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1966|w|kt
Da Ya Think I’m Sexy?|Rod Stewart|2550736|7e9f37495fa32452374d6ff6b8cfa60c|162a5a|975d38|1978|w|dk
Vanina|Dave|3923715151|92c1195baffefa2609947cd47d4e1162|aa8d65|ebe6d6|1974|f|
Alter ego|Jean-Louis Aubert|3088341|c76c3bad361185a7d232eb389931350e|3b3d30|bebab0|2005|f|g
Requiem pour un fou|Johnny Hallyday|2254110|58bb270f77a016d052cf2b657317d916|d27f37|653b2a|1976|f|
I Have Nothing|Whitney Houston|7675404|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d|1992|w|bc
Impossible|James Arthur|62874022|bb7eac343ffd833beaf34dfb686d6ca6|e0e0e0|1f2123|2012|w|ks
Mona Lisa|Booba et JSX|1263170812|1a364225e8498b7ed4f6a1e709c10063|212121|e0e0e0|2021|f|r
Pas toi|Jean-Jacques Goldman|730166792|498b95a47915689feda513c76839a86e|c77e76|ebead5|1985|f|b
Fields of Gold|Sting|2525867|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1993|w|b
Ça ira|Joyce Jonathan|67973997|c21728dad61cd29824c5b640aa52e504|ed8d5f|edcdb6|2013|f|
Bleeding Love|Leona Lewis|365067|884deb9902213e00195d3d696965b080|825c43|382822|2007|w|
La clé|Tiakola|1759430937|e760d4c6154c45759ebd2b8c0091c61d|b21322|abc6de|2022|f|r
Me porto bonito|Bad Bunny et Chencho Corleone|1741494307|b29d1070377b784384c2456093f96a66|d32115|e8aa18|2022|w|lt
Dernière|Bigflo et Oli|1794017907|cf5b3c8f8731b2c306e128c910b66575|ca8142|622d17|2022|f|r
Anissa|Wejdene|926691372|0a89327926f848b2249c72b234567a87|d89069|906449|2020|f|
All of the Lights|Kanye West|7667061|742aba8510ba803bea51d304cf2ca786|da1631|d3956f|2010|w|u
Bad Boys|Inner Circle|2557399732|be2f17b7e41a148c0bd161491d6f2279|e6af1a|b01412|1987|w|t
Cambodia|Kim Wilde|2896479041|892ea2e3616b6e615b5d27272d68bda3|df661e|f1d275|1981|w|
Please Please Please|Sabrina Carpenter|2831602002|0fd6e3b346b959a8781ccfa89b63607a|24509c|d38853|2024|w|
Écris l’histoire|Grégory Lemarchal|598449072|740c4d8c36bf7a7de9b5fc050d548586|a18661|cde0f4|2005|f|
School|Supertramp|2503272|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1974|w|k
You Are Not Alone|Michael Jackson|8164649|fbed9a8cfcdd8a5e48cebbea8d8078ea|4f141c|9e5d51|1995|w|b
Sunny|Boney M.|3409416781|2f9d308bc7fe29c52a370c4c402b6bfd|5bc29d|f6c7a6|1976|w|t
i like the way you kiss me|Artemas|2706736172|2562796f05053f0470c464d127707f7b|1766e5|e68e37|2024|w|
Dior|Pop Smoke|3529770711|c60ab6af35bf2a1d38f385b9ba7372ff|1a212e|646b76|2019|w|u
Antisocial|Trust|606908|6c818613f96c9eac7fb562e4c7070580|bb7d32|423111|1980|f|gp
Lambada|Kaoma|309174|fd4d708dc127726804135ff1b80b7a73|d4cd15|ea5d2a|1989|w|lt
Get Down on It|Kool & The Gang|94556154|432ebc60ba4d20887d67ef6b3cece11e|dc655a|7e322e|1981|w|dps
Sale mood|Bramsito et Booba|576963472|16433e26248b5413d1b876065e95fb1c|a71111|3c0606|2019|f|
I Know What You Want|Busta Rhymes|13202000|ccd5b32450399ff834c7064397c242da|ecb03d|8a5c40|2003|w|u
Le bal masqué|La Compagnie Créole|13025821|077f74dfe366c98b402a09a3a414203f|bc7e66|2f2c2c|1984|f|p
Decrescendo|Lomepal|1888293897|9e8e8d980daf3a27959953f686ebf348|c9996f|87b1cf|2022|f|r
I’m with You|Avril Lavigne|15587475|1130d6301d5e87976279ea2f706fcc26|2b242a|86695c|2003|w|
Notre-Dame|Tiakola et Gazo|2561981952|30cdf18c4b9f0f76094dc4bbe8d2e45c|0f2697|2465e9|2022|f|r
Nothing’s Gonna Stop Us Now|Starship|602137932|b23cca2bd9985e39cb1909c3cc90cc9d|c32837|6390c5|1987|w|ck
Eye In The Sky|The Alan Parsons Project|328213571|399c52ec3a4ba14f29646a59ee69e1e5|85c7b9|c41948|1982|w|k
Je marche seul|Jean-Jacques Goldman|730166832|498b95a47915689feda513c76839a86e|c77e76|ebead5|1985|f|
La solitudine|Laura Pausini|760199|4ac9f005ec8d51db1f904c67f652ab4c|78929d|d9e5e8|1993|w|
J’en rêve encore|Gérald de Palmas|71080023|bdcb33498fbad1b7e15c18c700c42fd8|da8c3e|77302b|2000|f|
Tout le bonheur du monde|Sinsemilia|1096654652|baebaca1909e5e9cc85c54c123791c0e|eba93f|b55218|2005|f|g
In Your Eyes|The Weeknd|908604622|fd00ebd6d30d7253f813dba3bb1c66a9|632613|b4804c|2020|w|s
She Will Be Loved|Maroon 5|1165303|39fe38574c7af3181d1e56ad7c03fce3|86151c|e88c73|2004|w|
Vivre pour le meilleur|Johnny Hallyday|922465|ce8f860ab625698ba5a93f53f478ab1a|f5c996|cb7d5c|1999|f|
Raspoutine|Ziak|908709092|0d51d098ad219c5073a2b91621021d72|212121|4a0e12|2020|f|r
It’s All Coming Back to Me Now|Céline Dion|714269192|348692abbdb9950a998c8d58cbba78b7|f9e0c7|9a6035|1996|w|
Reste|Gims et Sting|668407112|3d5a13c4eeeeef907e82f185ef6170fd|be1330|ec5854|2019|f|br
Firework|Katy Perry|17135111|99578b0bb8c838383c414a5b62b5e15d|ebb032|e2b09e|2011|w|p
I Don’t Care|Ed Sheeran et Justin Bieber|678017492|45a1c033dabe1e25689db3f8c9624042|e0e0e0|6d6d6d|2019|w|
True|Spandau Ballet|3130319|b88d3c3ad23435fb5b8d52038551c1f6|d7decb|212121|1983|w|bk
J’ai oublié de vivre|Johnny Hallyday|2232667|49e28a8b613c51c43a28ca3f7100fe42|c7ae5f|7e6c47|1977|f|
Joe le taxi|Vanessa Paradis|2202840|54f063f0537cdf9243e752814f9a1aef|b57d41|5a5335|1987|f|p
Gold Digger|Kanye West et Jamie Foxx|1184309|7cbfc94084895e59b5a313a98ab1bd9a|583115|716d64|2005|w|u
Replay|Iyaz|6276158|6b093d7c306d5b0b7dec96167f490b1a|b38143|e3bf98|2009|w|
Complètement sonné|KeBlack|498218402|21b5a9087bd28bedbd77ed06868bac17|d0c1b7|8e888d|2016|f|
Pas de boogie woogie|Eddy Mitchell|2269602|b2e2e60af19d1074f4daa8f92d9f7c59|4f98ea|2250b3|1976|f|g
Angela|Saïan Supa Crew|3135183|5d7e7bb5a37d485cf1783f349d74fdf5|e8c018|184b8f|2000|f|r
Sing Hallelujah!|Dr. Alban|3801341602|332e1a5c1b0c81b38032fd50e355e00f|8b4a3a|ab8b79|1993|w|t
Don’t Stand So Close to Me|The Police|665711142|6912891495ef483bd909718c32711b7d|e6723a|275894|1980|w|k
Physical|Dua Lipa|862051992|2e908f6f4b873056daa652253750aadf|ad8a68|103037|2020|w|p
Hear Me Now|Alok|452769552|666f254b772127dd8b15954d4f52af16|0b4168|736070|2017|w|e
Au soleil|Jenifer|880664|eb6846c671cac0d276ee7951e631c0ef|5fafce|3d6276|2002|f|
(When You Gonna) Give It Up to Me|Sean Paul|3957322|6b590b3ceb0d166993fbc1c6f5a5ed1f|df711d|66180f|2006|w|
Habitué|Dosseh|522622402|580a61000e743a40f25dc7ccc84b6565|d42a3c|7c472f|2018|f|r
If I Ever Feel Better|Phoenix|3135336|ac8d71b290dba2bac2bcf47ff41fb2e1|7f3823|d48b66|2000|w|
This Is Me|Keala Settle|435175512|ae1dd12d470530d41e9c2ea46772df1c|183868|c3a75d|2017|w|c
Love Me, Please Love Me|Michel Polnareff|1150880|40c841e93cdf64f89a4a6d8eb8aa107c|f2c57f|c67454|1966|f|
Lollipop|Lil Wayne|884266|6f1644ea3f18ee2ff5673bcd03a5cca0|ad181e|978b0f|2008|w|u
Ça fait rire les oiseaux|La Compagnie Créole|13025820|077f74dfe366c98b402a09a3a414203f|be8067|2f2c2c|1986|f|
LA RUE|No Limit|2276689487|6e7b9d250f69ed9b8b7549667873bbb5|d6d6cb|29261c|2023|f|r
Façon Sex|Tribal King|561630982|24fb6537bc68480b18cf54d83138ae07|236689|90643f|2006|f|e
Cœur de loup|Philippe Lafontaine|17426509|10450d1c605df113c205b6913ea03785|dc672a|4946cd|1989|f|p
High and Dry|Radiohead|138544261|0d2ccaf5f7b35af57f3d9c8f4504a6e6|da1b1e|f5c59e|1995|w|k
Rush|Ayra Starr|1881003417|a73bed954d61b52564118ac926925d76|302341|9eb5d8|2023|w|
U-Turn (Lili)|AaRON|2021827387|024e8a8c84dad165767ef7fd5d8167ad|a68a26|416e65|2007|f|g
Wrecked|Imagine Dragons|1420768152|94af99bd051a1a766370faf42135cf3b|e1daca|bb4916|2022|w|
Deux toiles de mer|Damso|3016190751|6cc51dfb71ae254d9051f77cd54c30f1|2270c1|e46051|2020|f|r
Christine|Christine and the Queens|441137172|d9fcaf9ab19436cce27af945d86eea98|0a1438|b9b3a4|2014|f|
Vesoul|Jacques Brel|2266776|bf99e1c8aa808d1d913cfdac9781c9fa|e77e50|7a3f39|1968|f|
Duele el corazón|Enrique Iglesias et Wisin|123103236|da52a3f89aee0c921f2e4a8316c8567f|e0e0e0|393939|2016|w|kl
Bim bam toi|Carla|770311012|91f0b7621b269c83f6cd27b107cb5bf1|a71122|47110c|2019|f|
Tout va bien|Orelsan|414838132|a73297e3ab7ccacfba29d7b958a28fe6|293748|d0bb9a|2017|f|r
Little Talks|Of Monsters and Men|17615568|fd269461cb1125e4d74abfc21ba39e6e|6c6f59|bbc0c4|2011|w|k
Paper Planes|M.I.A.|943376|1edd23fc096c02c62e5dec278b3167c3|10a053|c82822|2008|w|ce
Learn to Fly|Foo Fighters|4311599|266f01f1c7a04843d11cd08f9c07d11f|d12036|c7beb3|1999|w|k
Happier|Marshmello et Bastille|2441318935|28d79ed4bdb8a267f6eb83b18414043a|c79614|e3cd76|2018|w|e
Maneater|Daryl Hall & John Oates|569561|929bd320066244bacaea2d4ca054d73a|e6d8c8|2f1a14|1983|w|
Cry For Me|The Weeknd|3210598391|e4b16c1afe136140bba34368357e8f05|985f3e|402110|2025|w|s
Les yeux de la mama|Kendji Girac|136806228|4d689fdac3e73963f88452463f3b5211|826948|403322|2015|f|
All Stars|Martin Solveig|373219601|68bd564cf71b91d9567eea66ac3ce17b|e0e0e0|60625a|2017|w|e
Photograph|Ed Sheeran|79875054|b1d763da698c38bde6a526c8220ca0ea|1abb4f|0c3b19|2015|w|b
Eternal Flame|The Bangles|608748|938d17e5a07d6178bcabbe2349a79ba0|9e9e9f|6a6a6b|1989|w|b
What’s Love Got to Do with It|Tina Turner|3120266|7b5022390f35e035d14edd5e0d6cfb92|9d876a|ccc1af|1984|w|s
La cabane du pêcheur|Francis Cabrel|433389542|08156278c43e52f0dae8899be2079abe|506878|0f2333|1994|f|
Like a Rolling Stone|Bob Dylan|14477354|96193f14db0501c035bd43ab93960317|ccbc95|9a5e36|1965|w|k
The Boy Is Mine|Brandy|662355|d32a8ad1829763937eb9a4c05b37a88e|c5bcb4|696868|1998|w|
Suspicious Minds|Elvis Presley|1055776|3598c1cdd425022000eba13ade236e8d|e26064|9b2d34|1969|w|
Voyage voyage|Desireless|4298172|3fcbfc72be5ad78fa6277eb5dc5df8d3|953021|965990|1986|f|p
Otto|SCH|569245962|18ae33fae9a42188c315da68815ae836|785942|c6b29a|2018|f|r
Sobri (Notre destin)|Leslie et Amine|14896901|42909283f33f7fbd04bf342481ef8202|de8b2c|7c5a3c|2004|f|
La pluie|Louane|2857327472|f45aca4d7c2ba2e9c9e3af0066e72e53|b33d32|56241d|2023|f|
Andy|Les Rita Mitsouko|355704311|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8d8d8d|1986|f|gp
N°10|Booba|1159421|502852972c99d1da07ee31a8bd476d41|c49513|79590f|2004|f|r
BESO|Rosalía|2200304467|47be3894ae3c7fb4d5e86167eed8cbcd|88151e|23221f|2023|w|u
Every You Every Me|Placebo|1895560297|704fc1d3226cbe373dfd6c00345f16f9|e9c61d|f2da7d|1998|w|k
Tout l’or des hommes|Céline Dion|830373452|711e0c6b6d5a1482c6160c94b1be016d|f1e0c0|ba7f60|2003|f|
Taki Taki|DJ Snake|716383912|8d55951e5b20dbb211998d29be970be2|105da7|6eb4d4|2018|w|elt
Hundred Miles|Yall|2941252561|f630a6e37b286c7cd3b67784a40cd799|d6c589|8a6546|2016|w|e
Le Freak|Chic|72060062|9c44d9af981048f20672aaccdc45d489|ead92c|a4883e|1979|w|dps
Uptown Girl|Billy Joel|1025659|fa5a6fc95f4adfb8784dcd719422c26e|a1883e|252927|1983|w|
In My Mind|Dynoro|505204262|27170198c97ac7e37f8a62cf5cae4299|407869|212121|2018|w|e
Just Can’t Get Enough|The Black Eyed Peas|7706014|9068f5d64721a5abf79636de39e3d58b|e8ab28|19659c|2011|w|
Nocif|Hamza|2150767297|2a429207ef802151317eee49a23a8bd8|b97c3d|59382f|2023|f|r
Vivre ou survivre|Daniel Balavoine|886324|fb63c8264233908a7462a3ac8c30cd6c|d26997|dfdedc|1982|f|
Survivor|Destiny’s Child|5817089|6569bbc2ccd786c051555084ebc9b355|a15a47|441c1b|2001|w|
The Greatest|Sia|134533250|305b06b02f21849dd2bf45614e0fafef|dcb59d|90897c|2016|w|
Leave a Light On|Tom Walker|411109542|4d811b25692f173c3aceb9e4ff7d6ada|bcb3a1|2d3126|2018|w|u
Dépassé|Nuit Incolore|2036448917|6e1c5306cc6bdfd9bae932e22912663b|f0be63|cd8d14|2023|f|
Don’t Go Breaking My Heart|Elton John|1162676|5d26879f1c0ceb4fe8f7a6ae44e6af75|c1ae5e|397c4e|1976|w|
ABC|The Jackson 5|920082|441713fba5bca16b3731767218c27234|f0f06c|6af0f0|1970|w|
The Look|Metronomy|10240179|9f672642bc8b1813bc682edc07078a82|0b406c|f3e9ce|2012|w|e
Rock the Casbah|The Clash|69962765|dcb57e195538467662fbce4492f89c20|8f8d52|e9ebd3|1982|w|k
Chou wasabi|Julien Doré|70785264|b4b1caef7426c5f7c240c5dc8976cb8a|9c8a73|5f4e43|2013|f|
That’s What I Like|Bruno Mars|136336116|012b27906b430a37ec1d8f793d5c4fa6|8e1c1f|b77a65|2017|w|
The Power of Love|Frankie Goes to Hollywood|479843892|fd85f3ff2f1424d7f545c98e94c84e96|bc8c49|ecd885|1984|w|b
Je vous trouve un charme fou|Hoshi et Gaëtan Roussel|591160172|367a164219326b9300772d0c0077934f|e8e317|a69f16|2018|f|
Angels|Robbie Williams|3138729|5935312518318960f38f80409cf56d83|cb9e86|836458|1998|w|bk
Macumba|Jean-Pierre Mader|99095998|83f1ad7c80f4bca1d342ccbd3973846f|ee8151|a54d35|1984|f|p
Logobitombo|Moussier Tombola|77856796|c1c80942021ed2853f2e53f3938bb0e5|d11522|e55c63|2011|f|t
Lemon Tree|Fools Garden|3750996632|31e10efa1be6cda1f97a17b94175f79b|f0ebaa|998953|1996|w|t
So Lonely|The Police|2525878|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1978|w|
Break the Rules|Charli xcx|83756376|170bb7322a6d155697105892db9f3870|97c5da|be164a|2015|w|
Bang Bang|Jessie J, Ariana Grande et Nicki Minaj|81609384|e436fcd3350dc5fe2adbf59516f6cbe7|b38e77|eadfd2|2014|w|cp
Promises|Calvin Harris|542335432|0462e8724b04151a5d347b0b06579272|d58c7f|81564f|2018|w|e
Miss You|The Rolling Stones|14458087|4daeaee9a15329dc861f62976d0cbb7c|d9d516|36aace|1978|w|dk
Praise the Lord (Da Shine)|A$AP Rocky et Skepta|503169162|f3b412a4f69c59dfb46583a93995f565|bcb43b|6d6722|2018|w|u
Cool|Kendji Girac|98356870|2d12f5b9d7d01aa4e96046e3b2317450|b3947c|635244|2014|f|
Grand Paris|Médine et Lartiste|143137188|a7bd78837ac87521d48504dbd00b02b6|811713|2d2b6e|2017|f|r
Baby|Aya Nakamura|2104287777|a5ad052309476efe0c7127aa83071bea|1063a1|d0897b|2022|f|
Lonely Boy|The Black Keys|14932098|f1e189eb93b8508d102931bcd9293ce8|958774|453a2e|2011|w|k
My Love|Justin Timberlake|15489385|615bb58abf2e5fd86741ed5311d364b1|b7947f|d7e3e9|2006|w|
Fade to Grey|Visage|2285082|781c39ede94bbc40ae3b2744b3673ae5|f7f2af|b7f8ef|1980|w|
It’s a Man’s Man’s Man’s World|James Brown|598055812|c2973815468d00266af1252d5c137b22|91b2bc|323a3a|1966|w|s
Yes Sir, I Can Boogie|Baccara|16235816|2ded5f7a9039ddece6fdceba4251fd53|b35148|171a2b|1977|w|dp
Lady Mélody|Tom Frager|460888692|8a59f9b97048b17bf582e19de75954fb|5aeca9|aeebd0|2009|f|
Les comédiens|Charles Aznavour|70094626|8bf1d77226a76ef86464094cab158461|9d8d4a|232320|1962|f|
My Sharona|The Knack|3248376|14c4093d20e4147cb1b07d001239eba5|4d5055|dee3e1|1979|w|k
Goodbye|Feder et Lyse|94652218|4db8ee31b439d085aaac3b2fbde76243|bed1e0|8199b2|2015|f|e
On the Low|Burna Boy|585584062|a1e6cb98c676109a0aa413718ad9d57d|785ebc|1e2024|2018|w|
Loser|Beck|422033092|81c290ba09ab6b76305a118d42a0902a|91332b|b17d68|1993|w|k
MIDDLE OF THE NIGHT|Elley Duhé|845927962|d75b61ef70ad84baaaea8f205dc101b6|0a653a|b19f74|2020|w|
Tu t’en iras|La Zarra|1533431912|0b0569c968742b15b6cc8ebc4e71300f|382a14|324384|2022|f|
Summer Nights|John Travolta et Olivia Newton-John|781563042|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|ct
Airplanes|B.o.B|5979887|b9bc22abc42702fc1b1833f0c0b997a2|ebe834|8a6735|2010|w|u
Belsunce Breakdown|Bouga|15642227|a2fcf7b7b11d642d991cc2bcc3d8805a|bc7b3b|694121|2000|f|r
La maladie d’amour|Michel Sardou|1086370|a1902bc0ac20438c8d248ecadda6a018|d69f73|74674a|1973|f|b
So Sick|Ne-Yo|1575269|ad97c751643e185a348fb13199c49944|5a2609|cc7c56|2006|w|s
Feels|Calvin Harris|374051471|fd3f599db05db84cf1392021daaf3a61|9b3c35|3e432d|2017|w|e
Parle à ma main|Fatal Bazooka|3497371931|2860e7169a29fd614c8d8aaf7297112d|e9e61c|e85587|2007|f|
Before You Go|Lewis Capaldi|807205422|327a13284c291832cf01622a414847c9|6d140b|ea9433|2020|w|b
One Of Us|Joan Osborne|2463249|6fcf1bc7b0971b8718c51a73b33ca5e1|47beb8|ad8353|1996|w|
Ai Se Eu Te Pego|Michel Teló|2266742737|e3c19cb3334ee3ecf382a524de21b8d1|da161b|1298b5|2012|w|lt
Let’s Stay Together|Al Green|97095572|636b12f33731e3c4415c5e02a149237b|d36e50|8d3e28|1972|w|s
Urus|Favé|2087692547|b48de358446d01fbb653380da107eb07|be9161|7a4326|2023|f|r
Skinny Love|Birdy|14340428|4dc7dcd6df2eade73db2e0d825910e09|3c3527|979a88|2012|w|
Fernando|ABBA|76376878|36133053035ca8f184eb469901965ac0|7c6b45|2a2a1e|1976|w|
Demain|PLK|2222984647|52449c0fc4c0bfe15fea9f0936085cfe|c1886b|343328|2023|f|r
Boulbi|Booba|369711451|7fa62027aafd910591ac2ab292fbfbf3|394846|939796|2006|f|r
Island In The Sun|Weezer|2544628|a67a3dc5916907b9d5679c068d874451|a9c733|bb8872|2002|w|kt
Message personnel|Françoise Hardy|2534981481|fff0eaa3dfafa1dd5406d6c09953aec5|e6b269|705535|1973|f|b
Place des grands hommes|Patrick Bruel|600886|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1989|f|
Time to Pretend|MGMT|536481|751372bcbd63a38e6ec6ef8bd448d687|b61d32|a293b2|2007|w|
No One Noticed|The Marías|2816073752|574bd156ad04b9af443cdf6775cfa8c3|1e3d6c|7d90b9|2025|w|
Hotel California|Eagles|68097787|ef02459f8e72f33acef71617a97d3999|b08346|4b54ab|1977|w|b
Merry Xmas Everybody|Slade|4093543081|0e539be711c532ad41dd1a1a8d61d713|d6211a|e8b51b|1973|w|k
In the Name of Love|Martin Garrix|129313094|eed47f7aa8765df6c4e8891a4a70d298|139ac4|75bbe0|2016|w|e
Hips Don’t Lie|Shakira et Wyclef Jean|3389132901|a7595d632688b0441f35a84e78eb039f|c09682|ece6be|2006|w|lt
Rivers of Babylon|Boney M.|968798|24290d29032e06a3669ab17c5e1b7a2a|165586|8bb6d7|1978|w|dp
Crazy|Seal|4688231|ba401f29b652866924ee2ab61d3a8407|212121|565657|1990|w|
On the Floor|Jennifer Lopez et Pitbull|10496671|91a0ad607c0ed67831326f055f66afdf|0e3c5e|80a7bd|2011|w|p
Angie|The Rolling Stones|2124880|8ec39c97a5fd77144962bc6a8c2451d3|c5392c|ead199|1973|w|k
J’accuse|Damien Saez|5696500|038318f4b43fcd6a93110770ee68e8cb|d8d8d8|5f5f5f|2010|f|g
Ride on Time|Black Box|70051871|ad31d939346f5770e86af0622c595d32|a01d27|255a80|1989|w|p
Quevedo: Bzrp Music Sessions, Vol. 52/66|Bizarrap et Quevedo|1811481707|a0655ddf0892c06b30ff9c0ceedc8db8|6f6f6d|36393c|2022|w|l
Be My Baby|The Ronettes|12809317|7d657744d18b2ad5bf18302f4aa39c5a|f3c59e|803554|1963|w|k
Musica|Soprano|797348632|1fed9dc2695514d6d179facbc2ff3e39|6d3fa7|e79791|2018|f|r
I’ll Stand by You|Pretenders|3590282|9230dde3eeb30b8c2045896ed2688222|f07f6a|c7f9f9|1995|w|k
All By Myself|Céline Dion|714269242|348692abbdb9950a998c8d58cbba78b7|f9e0c7|9a6035|1996|f|bc
La tortura|Shakira et Alejandro Sanz|484274992|5908097a9257e92f79a253665ecf664b|d79e61|243f3c|2005|w|lt
Houdini|Eminem|2825782592|bcb2a6548c1dadd89d0e94e6fce6a754|88262f|76cdda|2024|w|pu
Rain on Me|Lady Gaga et Ariana Grande|973317062|81572deeede9e5f691e4b1889b828197|99404d|cc8293|2020|w|
Pendant que les champs brûlent|Niagara|984872|1f415351af2de3df68d18d6db8765f09|ca7441|e0e0e0|1990|f|g
All Eyez on Me|2Pac|1510293852|7856515f9e28265943f125fad02f63b1|853a32|0d1b35|1996|w|u
On dirait|Amir|123494360|a1bb2f3f739499654a0edc08921d6918|368ed8|eb5478|2016|f|
Double je|Christophe Willem|551700|508a9643ad2b741a5f566b805670d27e|29445c|af9882|2007|f|
Ma sœur|Clara Luciani|776125232|b3169741e58b2e72992f75d803c5d65c|f9f2c7|a8835c|2018|f|
BURN IT DOWN|Linkin Park|37734411|0ce480e7723712dee352c68fdfef2599|35312c|91928f|2012|w|k
Vertigo|U2|2315240|74985254012fb1794c487fe3f5aa3840|be1315|cf6e69|2004|w|k
Home|Edward Sharpe & The Magnetic Zeros|29093801|0905bc0314ac80a9a21eb649332b02e3|c7ad8e|775b3a|2013|w|
Gomorra|SCH|112736684|790e1986c368c44d27e333a741e377cc|475e6a|182830|2015|f|r
L’homme pressé|Noir Désir|85986323|feb2b367b05b4701600c50e707b90b0b|0e668d|5591b2|1997|f|g
99 Luftballons|Nena|3786206112|568fa4197d547efe4c6aec1c087ab57b|29b8e9|c53d50|1984|w|
Besoin de personne|Véronique Sanson|800582|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1972|f|
Longtemps|Amir|581235412|e41216407d7afed98e17aab7e9fed87a|d9be4b|a05b37|2018|f|
Caroline|MC Solaar|1421656882|acbadc3eaf25a56c0cd3427a26f8e7a4|1d7c65|261c1c|1992|f|r
Writing’s on the Wall|Sam Smith|107900036|75e56110a5cef30a4518a075d10ad05e|6f6f6f|2f2f2f|2015|w|c
Don’t Call Me Up|Mabel|616963582|cd7b09177d233e7c11bd93bcaf466e5e|b03011|d26496|2019|w|
Brother Louie|Modern Talking|548510|f5ab7814eda8bdbab33e9bb6941655f3|bd945e|06143c|1986|w|
C’est chelou|Zaho|2243981367|b22c8631c2c39d4d3b7f70ef90ebafae|998b5f|5a4d39|2008|f|
Stumblin’ In|Chris Norman et Suzi Quatro|1559253732|9c0d04338c4b5295ca58db08605f892f|ce885b|834c2c|1978|w|c
Give It Away|Red Hot Chili Peppers|725837|5d7af03204d679ef877b9033d279d8bd|9e4842|dedcdf|1991|w|k
Team|Lorde|70403440|7bb0b356418fbb275c0c3db7259128d7|222220|a2a2a0|2014|w|k
Canary Bay|Indochine|1132016|edb5390d290e09baafdd6efba6173b6e|ae5450|385882|1985|f|g
I Don’t Wanna Live Forever|ZAYN|595112162|55a4721e8ba0d42aa17bda093d4c48e1|d7d7d6|132f2f|2017|w|
Silence|Damso et Angèle|516941862|d4aa1da7ceffc0a98974d1e6ba12173a|1e2126|64686c|2018|f|r
Big Poppa|The Notorious B.I.G.|3616650|78af18fc11e9d880befd78777baffd9e|232f5e|cd726d|1994|w|u
Rein Me In|Sam Fender|3416737961|58427e55d8d80f5c748937a1bdb7ed49|474747|8a8a8a|2026|w|
Andale|Sadek|2563685852|4e7b34642b5ddfc8cfbf50ee3407ff2a|292928|948883|2015|f|r
No Limit|2 Unlimited|134706074|37e6834a65f160a58c3b58dc8a76d240|dc6816|8d3c1f|1993|w|p
Birds|Imagine Dragons|579893412|974997a0db8d1d0c2de1ebde4275997f|32605e|7a8e89|2019|w|
The Way It Is|Bruce Hornsby & The Range|628518|b40b037ab4f5263b112083f537d558f4|382313|e9e4d8|1987|w|
Le lundi au soleil|Claude François|535660|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3|1973|f|
Le son des bandits|Psy 4 de la Rime|15904504|ed8ce8fa82a7f9d59a3510ea3dd8ea2e|b09360|5f4e33|2002|f|r
Toi et moi|Guillaume Grand|6348373|665dde1b115f1a8069d0ddb917b62161|e2a121|93511d|2011|f|
Stitches|Shawn Mendes|113418500|46fab8006e0da286831fe157ccc4f31c|2a231e|c7b6a9|2015|w|
Fresh Prince|Soprano|576822232|61a126ecfaebe0a924e4c894928e0583|ae533c|e0e0e0|2014|f|r
Infinity 2008|Guru Josh Project|61686264|006b8e5b7bc353abe191b9b5c3c95ba9|915d26|c7a56a|2008|w|e
Que je t’aime|Johnny Hallyday|14113667|d2981a54a1c573fc1f3e393da9a7e511|8b8a86|454f52|1969|f|b
Sugar|Robin Schulz|107471416|62cda7f414795d5cfb9fdb1201d9bed0|e1951d|8a4918|2015|w|e
Encore un matin|Jean-Jacques Goldman|730187082|8f86b380b23ed04b40704ae3c64149a0|ca9368|446b72|1984|f|p
no tears left to cry|Ariana Grande|542389552|8a5d4fa5c1b97100bf128909d766f06f|f9e0c7|d89877|2018|w|
Because You Loved Me|Céline Dion|14552288|177346106112348e15ec4f9add0c1ef4|865735|d4a770|1996|w|bck
Je te le donne|Vitaa et Slimane|715881822|36d3a38ba6291de117657359980ce743|603a2c|06183c|2017|f|
My Way|Calvin Harris|132265704|cd6eb258ea0449cc0137e6afd35eee34|0d7f58|71af89|2016|w|ek
Don’t Dream It’s Over|Crowded House|133577580|797cfed6ecc569b95afd34ba55784fba|ebc230|be4530|1987|w|
Bella ciao|Manu Pilas|3220819551|f5b61bcbd3a307b5fce4fbad4b1ab767|ac3734|5c110a|2018|w|ct
C’est la vie|Khaled|54790571|98cbfc20b96d9376de1d8af10d2bfb8a|eca55a|0e698f|2012|f|
My Sweet Lord|George Harrison|84791527|3ea1097e2b15aa767969b69fb73ad9b0|eae7d7|3a3b36|1971|w|k
Mamma Mia|Mentissa|1940930987|b85d3bdd411da106f25dbefb0d1a8b37|8c5232|2e2925|2023|f|cp
My Universe|Coldplay|1498546032|b9133002f605093482a187335b2dac24|12279c|a03372|2021|w|
Kids in America|Kim Wilde|2891799832|757e61221dd279212b585eb0745453cb|e29e73|a45a40|1981|w|
XO Tour Llif3|Lil Uzi Vert|144949268|77d464b429890070fecdf853bbe426ff|06063c|505051|2017|w|u
Chained To The Rhythm|Katy Perry|509938442|052f3aeebf108bf7a28b0a82c5a1869d|e7d2c1|a38477|2017|w|
Hall of Fame|The Script|55848051|049dca48d45587b1bc5d2c47d7b875e8|5f5148|988b80|2012|w|
Ça va ça vient|Vitaa et Slimane|698843302|947abdfad4ac5a9cd671e8c2057fcd00|1a2229|69564c|2019|f|
Donne-moi le temps|Jenifer|880679|eb6846c671cac0d276ee7951e631c0ef|60aed0|48748d|2003|f|
I Love Rock ’N Roll|Joan Jett and the Blackhearts|3795205892|3d45a67137b3e6e76b4234471a7ff0b6|af4070|678eb1|1982|w|k
Prêt à partir|SCH et Ninho|569245992|18ae33fae9a42188c315da68815ae836|785942|c6b29a|2019|f|r
Il faudra leur dire|Francis Cabrel|72203220|c1ef26842802df4678a6388b633c23ae|eabf30|aa3c2c|1986|f|
Butter|BTS|1576169062|77d3f033b5b032233eff774c9f29c4c8|e7cc17|a08c14|2021|w|
Monster|LUM!X|666178752|91c0f3ac8dfddccacb734d540f02105b|243441|a4a28a|2019|w|e
J’envoie valser|Zazie|1085736|1f6501c4752bf1155c1231144543fe90|dfc582|e0e0e0|2001|f|
We Are Family|Sister Sledge|846327|b384580ff1e772c40db28546a9811d32|b65031|e9b31d|1979|w|dp
Toute première fois|Jeanne Mas|3099813|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3|1984|f|
What Do You Mean?|Justin Bieber|112662364|340283aafac320864b207c420124ee46|6f6e6c|222120|2015|w|
Week-end à Rome|Étienne Daho|775737962|dfd539d8ac6f69f865eedd7996058530|a88653|bbc2cb|1984|f|
Sharks|Imagine Dragons|1801822317|70f000d834aa59303cd649b977f2f5a4|922727|e1daca|2022|w|
L’oiseau et l’enfant|Marie Myriam|346035241|d312243fe5aad4739bfd8e373e25a9e2|ddca61|9f5d32|1977|f|
Shook Ones, Pt. II|Mobb Deep|1044157|d6e9c1a3ce072c0ecfe60abff98f06b9|955445|3a1d1d|1995|w|u
Parler à mon père|Céline Dion|61542538|4994a934896bc61b82a1e372c972f445|c57453|804031|2012|f|
Salut les amoureux|Joe Dassin|561682|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1972|f|
Rayon de soleil|William Baldé|6274857|c601da5dd3e4af3c6447a84c7507fff0|bdb36d|926630|2008|f|
Ma dope|Nekfeu et SPri Noir|101764817|beb388822ee34e78a0e30c0436c6a299|e8a41c|b94a15|2015|f|r
Bam Bam|Camila Cabello|1666673152|28cb1aaa68fe58feccb15f023ef2e5d1|362826|948775|2022|w|
Independent Women, Pt. 1|Destiny’s Child|5817088|6569bbc2ccd786c051555084ebc9b355|a15a47|441c1b|2000|w|
Bienvenue à la banane|Moha La Squale|444258092|633cb94de607b3d58e77e60e44236e4c|c03e3c|54504c|2017|f|r
L’amour à la plage|Niagara|984876|1f415351af2de3df68d18d6db8765f09|e99126|c53814|1986|f|gt
Solo|Clean Bandit|497415082|f91436837d0b95beeb00c526b396bc64|4e9bd1|313e4e|2018|w|e
Jump Around|House of Pain|1584589772|1ce36b34e34715e1b513f89651b868a5|38a33e|664b44|1992|w|pu
Que Dieu me pardonne|Claudio Capéo et Kendji Girac|532968232|9c83e02adbccf813735c9afc0198585c|f3dc82|d98d38|2018|f|
In The Stars|Benson Boone|2016837947|0800ddef39d64601ad869908016a4e53|212121|686867|2023|w|
Pitbull|Booba|369711491|7fa62027aafd910591ac2ab292fbfbf3|3e4c4b|868c8a|2006|f|r
Bla Bla Bla|Gigi D’Agostino|61057255|a1464bff04bac153df57573d0e4ec76f|e0e0e0|c5c5c5|1999|w|
We Are The World|U.S.A. for Africa|11118881|089229db83aee38d3f06a0debe407af5|6a2116|998679|1984|w|
Reality|Richard Sanderson|93114370|31d0d6098c5906ab08f0d6c64c5e4527|d36f50|346399|1980|w|bc
A Whiter Shade of Pale|Procol Harum|109300764|4a8707ca6dc83a19abe3e7a4a622ec5f|825746|b19286|1967|w|b
Everybody’s Changing|Keane|71967076|2fdd940748ac6ebd97defa13014953f7|459898|e37917|2005|w|k
Zitti e buoni|Måneskin|1262536082|73ccbda9c7cf13e45cec4e8bf6cecd4f|af313a|2a2325|2021|w|
Minefields|Faouzia|1118025282|fa75a714bf74ec1e12ca5414e5c291ce|736d5c|c0b69c|2021|w|
Want to Want Me|Jason Derülo|100598482|4e438c2f2ad8cde2ff67009ce311df06|d5d5d5|af9b95|2015|w|
Papa|Bigflo et Oli|422283352|488600fe310b0efbd91f6f99fb176032|7ea2aa|496e45|2017|f|r
La dame de Haute-Savoie|Francis Cabrel|433389392|08156278c43e52f0dae8899be2079abe|506878|0f2333|1980|f|
Words|F.R. David|5367498|044ecea1c2de4cb7561adbc4651e95e7|38b9eb|d0b994|1982|f|b
Heartless|Kanye West|130412300|2877c6bf4fad750c54dd212fb50a366b|c2cccd|ca3228|2008|w|u
She Wolf|Shakira|3018798101|2ae86792415f9bd01ecfcaceb58c68dc|daa97d|77c1ba|2009|w|k
Smack That|Akon|979041|bc4d98904d61661cc6d7dd53745340d0|f1d476|91653c|2006|w|u
Something|The Beatles|116348454|aa94ab293730bb7845d2aa8c672b2c29|a3d9ef|495a54|1969|w|bk
Tout le monde veut des lovés|Lacrim|84310973|7be1153571325426f014c2d44de51747|242321|cfc7bf|2014|f|r
Le banana split|Lio|2417394|8d8284d892ea576f7abf43e14becff55|5214c9|e47217|1980|f|
Demain|Bigflo et Oli et Petit Biscuit|518482302|17d17b28faf9e67cb0bd3fbaba011596|c78a66|ecc3a5|2018|f|r
Laissez-moi danser|Dalida|7314746|ce50b90bc1fe5009c761076576db9e91|d2eeb6|81b066|1979|f|dp
Tourner la page|Zaho|2243980637|f006058cbc70f1ba1c7c9e8ee5182b05|702e33|d0b6a7|2013|f|
Pas là|Vianney|605642462|ebdb24a879cc7349db8e04e7071b889b|cfb3c4|84675d|2015|f|
Amazing|Inna|81661460|c108a55ba866c0b2ea17c07aba98d4bb|bc135e|a28576|2010|w|e
Je m’voyais déjà|Charles Aznavour|89559581|004e64c1ea13cf95ed5327f72618a00d|da8916|7c303c|1960|f|
Like a Virgin|Madonna|678336|3836708e2d450cdaa61341112b972228|decfbb|7e6c5d|1985|w|
Here|Alessia Cara|120739000|c2c09bb30073e88323ddcdb6e3311e49|b9c7ca|184144|2015|w|
La thune|Angèle|546875562|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0|2018|f|
Alane|Wes|867320|8843044d85d73529b0ee180d26b1b652|a24730|cd9f8b|1997|f|t
Ambitionz Az a Ridah|2Pac|1510293612|7856515f9e28265943f125fad02f63b1|853a32|0d1b35|1996|w|u
Renegades|X Ambassadors|102364674|e9c6ac5bf2a809dcd10c9928c85442b0|513c1e|8e897c|2015|w|k
Break On Through (To the Other Side)|The Doors|3614124|a58f4c70b9c51b8902be3f2e875155fe|d5a45b|6e6533|1967|w|k
Khapta|Heuss l’Enfoiré|621314462|d9e47971109dd5f578a004e7d7d5a9d4|c5ab79|2f343c|2019|f|r
Girlfriend|Avril Lavigne|5495885|00a46b9642435935f18df29c937eb0e2|3f6280|aaa19e|2007|w|
Urgent|Foreigner|2814888|a7545dbac40fbecabeafc4847bcba549|d6ceca|c0444f|1981|w|k
Ce n’est rien|Julien Clerc|3105615|b1784ced82acbd6956f69239e2836f6f|dcbb90|bb7b4e|1971|f|
Beautiful|Snoop Dogg et Pharrell Williams|139103331|eea35658898e296aa8b5d817827e6aaf|352f2f|736d6d|2002|w|u
Sun Is Up|Inna|68985416|98a20f81a8c6ef93659a32970bbe3b53|c92c7a|c9bab0|2011|w|e
Addicted To You|Avicii|70266759|ec97306735b46ec334e0ce562290775b|dddcdd|262626|2014|w|e
Oh, Pretty Woman|Roy Orbison|78033230|057141cf6b44141b44cbda46b2d38a10|6e403a|29636f|1964|w|c
Freedom! ’90|George Michael|10392088|4c9fd7e1257024bff5be2a795fc7e5ca|d9b091|7d5043|1991|w|
My Name Is|Eminem|1109729|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|1999|w|u
Walking on the Moon|The Police|2525866|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1979|w|
Ain’t No Mountain High Enough|Marvin Gaye et Tammi Terrell|646327092|7beb28379235585e5c8376d11776479f|e9b921|253b8a|1967|w|
Candy Shop|50 Cent|145429544|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76|2005|w|u
Digital Love|Daft Punk|3135555|5718f7c81c27e0b2417e2a4c45224f8a|353e52|865d1f|2001|w|e
(You Make Me Feel Like) A Natural Woman|Aretha Franklin|904774|7085eed3925e3586e6f97460ef15ff13|3b43a7|eb8976|1967|w|
Parce qu’on vient de loin|Corneille|138782813|ef6f1a474883ea9d8be2b81a09853073|a15d29|c99e69|2004|f|
On ira|Jean-Jacques Goldman|581854|bd7f6c7f59e696d994620c2fd6e1e96c|c5b097|836950|1997|f|
Shakira: Bzrp Music Sessions, Vol. 53|Bizarrap et Shakira|2103405097|f9ed244c2c1f20374e15eb27be63ee57|6f6c6c|353132|2023|w|l
Maldòn|Zouk Machine|62605724|45bed3d63431f54d4bc7d95e5db27016|f3da87|568fca|1989|f|t
Aux arbres citoyens|Yannick Noah|365234|64af00960cd146339b7915c81f0e3c64|8a665e|95b8b5|2006|f|
Tiago|Kendji Girac|532968202|9c83e02adbccf813735c9afc0198585c|f3dc82|d98d38|2018|f|
Kung Fu Fighting|Carl Douglas|3803084342|fd43bb2fd8e6b6248bf426affc8b8dfd|a54419|4a1017|1974|w|dp
Better Now|Post Malone|491446972|c000a4d39f31f3716bf3f11aa5fab080|c2ba13|49462e|2018|w|u
Sweet Caroline|Neil Diamond|145434430|40becf4d411046c50caa85ec376fbb2b|2f3a51|89919c|1969|w|
Can’t Remember to Forget You|Shakira|76066883|e38e706586ff79d1c6e17aa3c9f39420|c3833b|653625|2014|w|k
Mon p’tit loup|Sofiane|402865102|9cb14c469aaa8906f8af40abaefc039b|b0a192|e7e6d9|2017|f|r
Ordinary World|Duran Duran|3130430|3ed10ab812e802c87e423db20800f678|5e6e83|92a3bd|1993|w|k
Anarchie|SCH|125600952|07d50cc50f4d446b7cbe9016cd0b0c3a|859297|353b3a|2016|f|r
Drunk in Love|Beyoncé|73724283|fd920280eb3de243b3d0d7b313428c13|1b1e27|bfa7b6|2014|w|k
City of Stars|Ryan Gosling et Emma Stone|137727927|6693e6ad39c44db8a408375aded07d5d|4025a1|070a43|2016|w|c
L’histoire de la vie|Debbie Davis|3117858|800bb546d0f86e60bccdb093b8664f6c|e66a33|b91225|1995|f|ac
’74-’75|The Connells|84382469|c6c7515591bb1d506e22853ee4b6817f|d02d19|732f30|1993|w|k
Maps|Maroon 5|100052792|f0a1d4442389bcd7919a7054f8c0b785|cf1f3d|74a9e1|2014|w|
Jungle|Emma Louise|1895079227|e8e3081b83a10a6c908592215f5016f7|c3c3c3|8a8a8a|2014|w|k
Sofia|Álvaro Soler|1096588622|d0702155624c6f35c749889fec298eac|b59f8e|826b58|2016|w|l
Poupée de cire, poupée de son|France Gall|639971642|3708157a81e9e8190ed550523d6b4567|e8cc19|703312|1965|f|
Comment te dire adieu|Françoise Hardy|4328867092|132a4816d59553689a1d50d72c5ae3d1|b4a394|766c63|1968|f|
Le petit pain au chocolat|Joe Dassin|561696|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1969|f|
Traîtres|Lacrim|145501488|8500b75a2b92766226b987b012fd02da|684f41|dbe4e5|2015|f|r
Vertige de l’amour|Alain Bashung|2238913|20a689dbb317417f5808e57a88672051|1f2422|7397a9|1981|f|g
West Coast|Lana Del Rey|79363293|b68adb6788dfa09a314f594aec287850|272729|adadb0|2014|w|k
Si demain… (Turn Around)|Kareen Antonn et Bonnie Tyler|2586383092|11e4541a7e868f1c7779667ab621d963|cec7be|353d5c|2004|f|
Demain, c’est loin|IAM|73956365|564dd3853a925bcd433b4e9846e78d09|a62219|f8f8b3|1997|f|r
Virtual Insanity|Jamiroquai|1884719637|9591ccd45408a86dfa6e753733bb55e5|e1ddd0|6d6966|1996|w|
You Should Be Dancing|Bee Gees|350027741|ff58c365559fb6061db49dbdcfdf2287|3d4884|dac494|1976|w|dp
You Don’t Know Me|Jax Jones|137728875|ae3d17f1057adaacfcb41c630a3ebb04|d52330|e0e0e0|2017|w|e
Gimme Shelter|The Rolling Stones|9914834|966fa939bd79e15d413abf0764f8a3b5|f9f7c7|c73924|1969|w|k
Luther|Kendrick Lamar et SZA|3106586641|da5256ff8cacfe9ad90521f6e3792259|e1e1e0|1d2125|2024|w|u
Stole the Show|Kygo|96818170|5a96a24fce83fe1533ea01ecd5e68598|101232|774f6d|2015|w|e
Cake By The Ocean|DNCE|136341758|d3380b311743baf8435f616371b95194|4f2514|b09f91|2016|w|t
Boom Clap|Charli xcx|79590714|e87d1f644da8067dda2284e582602900|924961|401e29|2014|w|
Chérie Coco|Magic System|9997935|dc25cbddfd0dd54306585d43fc8c248b|1593d3|1219bb|2011|f|
Can’t Take My Eyes off You|Frankie Valli|725689|83345e346f69c8d422f3213bcc163f57|7ab0f2|4b60a5|1967|w|
I Can’t Dance|Genesis|14637544|ade41e71897cafc574156046b9633c14|8d6081|41313c|1992|w|k
Je vole|Louane|3260573441|990bf2180240180a175ef5a316857aaa|353e42|a99898|2014|f|bc
Je suis venu te dire que je m’en vais|Serge Gainsbourg|89077407|bf404f557b3b833e25367e26bb7248c7|d51570|2e3133|1973|f|
Bonne idée|Jean-Jacques Goldman|581841|bd7f6c7f59e696d994620c2fd6e1e96c|c5b097|836950|1997|f|
La vie par procuration|Jean-Jacques Goldman|730166772|498b95a47915689feda513c76839a86e|c77e76|ebead5|1985|f|
Luka|Suzanne Vega|549263612|e66c8802b4e32613ade556425b07ede8|662a15|676e7a|1987|w|k
Je t’aime|Lara Fabian|80921604|bded046b24ead4903ce5844422fa8962|6b5f58|8ca0b3|1997|f|b
Black Dog|Led Zeppelin|88003853|460a0edd96f743be03b7405eac38c633|20252b|8797ab|1971|w|k
A l’international|TAL|69249408|9830b7632175cb8a525c8beef311e83e|1e2b3e|586077|2013|f|
Il suffira d’un signe|Jean-Jacques Goldman|596760|606e7f5cd355c70bc5d5ae1d24e8d437|e9cf1d|efc878|1981|f|
La ballade de Jim|Alain Souchon|3370295|b23954f97999b32126e01540e730682d|282924|6a6b66|1985|f|
Tragedy|Bee Gees|350027801|ff58c365559fb6061db49dbdcfdf2287|3d4884|dac494|1979|w|dp
FRIENDS|Marshmello|3238336151|b16a72141973a56c23361646da46da9d|e25a7e|cacaca|2018|w|e
Liberta|Pep’s|1066626492|48425b73f6b7ebdfe22ef1e77839fff1|387690|82e965|2009|f|
Electric Feel|MGMT|536484|751372bcbd63a38e6ec6ef8bd448d687|b61d32|a293b2|2007|w|
Sans (re)Pères|Sniper|15044239|83bc8101edb3554b2e2a284b87005d57|b0a776|48483e|2003|f|r
She’s Like the Wind|Patrick Swayze|13128241|f24ac40f8c7a0dbe438399788763a042|c99281|ebdad5|1988|w|c
Dégaine|Aya Nakamura et Damso|1674442347|03058788e9cde8c0cb1a12b5b4cedbb5|d61518|79211c|2022|f|
Respire|Mickey 3D|3092637|de49b3da171ebccd076fd4befb6f8b80|55665c|a4b6a6|2003|f|g
Forgot About Dre|Dr. Dre et Eminem|128743593|0d9a24d054cbc5ab11843beed9f1422b|212121|9d9d9d|1999|w|u
Bound 2|Kanye West|68350113|5a56530f7906bd9786fa47bd0be421b3|da1d16|2a272d|2013|w|u
Frozen|Madonna|778758|b75d884b15db9c2b3376f93caa059a93|4994a0|8f642d|1998|w|
Spacer|Sheila|740773|1d03314a211cfe672ce5b887226d23f3|bb7c4c|853526|1979|f|d
WAP|Cardi B et Megan Thee Stallion|1044791832|884908fd2fd1ea7fb6f98a5b345ad7d8|e269a5|936249|2020|w|u
Le blues du businessman|Claude Dubois|789203032|5d55824e52e5173826f7e586e3b585e8|5f9dc9|255c84|1978|f|
Peter Pan|Diam’s|4673403|8e4e9f604e37f1f32caaeae326d5fe94|323739|858b81|2009|f|r
Tout|Lara Fabian|80921586|bded046b24ead4903ce5844422fa8962|6b6058|8ca1b2|1997|f|
Who Am I? (What’s My Name?)|Snoop Dogg|2182691897|513525f8796e03f191e5496cdf39b192|9b5147|eacd3e|1993|w|u
Mirrors|Justin Timberlake|65356224|f409c33ab781a565ab46f06ba3415a31|cdb16c|3e3b33|2013|w|k
Sweet but Psycho|Ava Max|539562302|27b9039fed11398a5a3034129656f8fa|961724|db647c|2019|w|
Think|Aretha Franklin|904784|2de9f9db75478828f0baf710c7b2fdf2|ba7d52|d3c18c|1968|w|
Ready or Not|Fugees|15528003|cbc404543f45cf93465906b61ec85687|976345|1c2724|1996|w|u
Who Wants to Live Forever|Queen|4091936761|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90|1986|w|k
La fée|Zaz|17199786|e1b8d63c75b2e36eaa5586ca9b8da1dd|3f7584|9a4e3f|2010|f|
Good Feeling|Flo Rida|65232772|7833d3bd55cd66c11528908dd7fe96a1|602c2a|9a8987|2012|w|u
Kashmir|Led Zeppelin|95085780|b856ee1b505a82b9c8a762eaa2f8f064|626367|2b2c30|1975|w|k
It Ain’t Over ’Til It’s Over|Lenny Kravitz|3151232|6a40fdebd05516980c02b6980ef12c2c|5e534f|938783|1991|w|k
What’s My Name?|Rihanna|13529560|3a12c64bb52a167944783878ffe41f02|b5226d|f29a8c|2011|w|
Lionne|Dadju|429974952|fb8bdd37b846a6249f59f0a9ab1d9b12|4d6c79|a3bdc3|2017|f|
Osez Joséphine|Alain Bashung|983903|9aa229d6245db52b6ac599d5641e8aef|ddf0bb|75956c|1991|f|g
Si j’étais un homme|Diane Tell|15556979|02aec6f3cff149d633d280cc4a8e8f4d|a5106a|4e6c8e|1980|f|
Break Your Heart|Taio Cruz|7063921|093915a9a544193d2bcaa78287cee34d|e8be50|7a5833|2009|w|
I Bet You Look Good on the Dancefloor|Arctic Monkeys|4315310|f7a0a1ca91431861989efe5a22aad557|172b2b|7e9999|2005|w|k
Champagne Supernova|Oasis|985985942|9fb38b8f280cbbe9ee5fd66621855a8a|8d6454|462a29|1995|w|k
Sunset Lover|Petit Biscuit|124262674|e3390ef01b24150b70763cd1d1f7c628|d6e8e9|be4546|2016|w|e
Surfin’ U.S.A.|The Beach Boys|3091966|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1963|w|kt
Hey Joe|Jimi Hendrix|4969003|b83888148da4c3978b9c3870d8cb3166|d9ce1b|7e324d|1966|w|
Limbo|Daddy Yankee|58786641|04a95dd06db9a2941a47b3c730b34a7d|cf52ee|c72b83|2012|w|l
Say You Won’t Let Go|James Arthur|131742260|c80a5faa09d5e77071217ad3fcfd699e|585d70|1f1e40|2016|w|k
Turn Down for What|DJ Snake et Lil Jon|73707710|82c139e154a40073542914dfed468474|4d70a5|d12c34|2013|w|psu
Shotgun|George Ezra|472898512|34b2fe66c53c7d4fc1b79a8dcb5eb797|604227|b18175|2018|w|
La chanson des vieux amants|Jacques Brel|2297147|41b524b975619ccfafb089abc887e25f|d19680|544939|1967|f|
Partir un jour|2Be3|3099806|7d0b89d62a394076e1333d099a994f2e|a0282d|575c7d|1996|f|t
The Time (Dirty Bit)|The Black Eyed Peas|7705885|1d6ac0785938a611ced3e620227bdcfc|3b6899|8a673a|2010|w|
Big Girls Don’t Cry|Fergie|882296|0285dad64dcaaf6ff3652fbc8e3f58d6|c5222e|e3a892|2007|w|
Hasta la vista|MC Solaar|15003617|5f83ebaa565fbdf064debe4dd484fbab|836a52|322e24|2001|f|r
Femmes… je vous aime|Julien Clerc|68641704|34c46f0f454c708ffda270f6022bdccb|c6e2f0|986239|1982|f|
Beautiful|Christina Aguilera|967334|ddfba44fe751639d7d8606cbdbec47dc|e0e0e0|aba8a5|2003|w|
Nougayork|Claude Nougaro|74971698|1c7aa45059f56d7aee85d43a781325be|e5d017|32358f|1987|f|
Infinity|Jaymes Young|373896581|b9a8ada3a25342b8333f2b0ae26620a8|222222|6f6f6f|2017|w|
Guérilla|Soolking|463794542|fa32dfdfb95afa11f5616d70b0e913a6|944730|2c1e16|2018|f|r
I’m Picky|Shaka Ponk|4126792631|e84f925c4aaee0a042611cc7940bd34b|705343|b29a91|2013|f|g
These Days|Rudimental|447942232|b0e57951ea9788a28fc3b80e0ab3d62a|674a2d|9a8865|2018|w|e
Rien que de l’eau|Véronique Sanson|800788|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1992|f|
U Can’t Touch This|MC Hammer|3136389|18bc1a407224067b1a400be8e86aec89|ce6d62|23201f|1990|w|u
It’s Raining Again|Supertramp|2503285|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1982|w|k
No Love|Ninho|2346119775|7b49d51e89ff07824c8c62043775a2ab|40260f|ac815d|2021|f|r
Nuthin’ but a “G” Thang|Dr. Dre et Snoop Dogg|2132919007|36cffacf94fdcc49921affe8a865f6f1|84a3cc|776a5e|1992|w|u
Le son qui tue|Rohff|3289350|094bb705cdad180ebb606c862c67b130|686f79|d3d4d3|2004|f|r
Santa Maria|Ridsa|1625863312|374fefb3ecf8d1dcfb1b5cf24eb6dcbd|830d11|bfb7d0|2017|f|
I Got You (I Feel Good)|James Brown|598055772|c2973815468d00266af1252d5c137b22|91b2bc|323a3a|1965|w|ps
Like Him|Tyler, The Creator|3064010401|19a7a4edb2016527577dbb8427bdd724|b1b099|716f5f|2025|w|u
Te Felicito|Shakira et Rauw Alejandro|1718098247|28f42c9a3641c18d5cbdd4c5561ecc2a|d2946e|1d1739|2022|w|u
Rude Boy|Rihanna|4670273|af82bfab0277506de1d91c3f9d2e28c3|adacaa|3d3d3b|2010|w|t
La dernière séance|Eddy Mitchell|923186|4337e791013ed725188b46c22de05d79|ede248|c62436|1977|f|g
Le lion est mort ce soir|Pow woW|2149986|68c89f5157a2366279c20f5b6aba5568|f0ee69|af9133|1992|f|
Two Princes|Spin Doctors|831294|31be78823ba1adb26ed8012f4ad2db77|755053|ab898e|1993|w|
Somethin’ Stupid|Frank Sinatra et Nancy Sinatra|71483071|621c706e3416c6c52671ab7fe11878f6|1873aa|d3b087|1967|w|
PMW|Shay|137258686|794954c654277de6bd8b487af80dd403|f1aeca|35b6ba|2016|f|r
Peaches|Justin Bieber|1280165222|87468622c8e7ac9dce7b541be136aa4c|68b993|2ceae1|2021|w|
Live Is Life|Opus|15379465|1527e77042961337a5861ad9d82e27a2|cc2442|c6777e|1984|w|k
Feeling Good|Nina Simone|709830092|03ff2061c4aa5cfd402c7c01bd06a48a|b2c7cb|65a1ac|1965|w|
Oh My God|Adele|1557137132|bfaa6999939ce7236b339f875a132f62|26454c|94887d|2022|w|
Hawái|Maluma|1032957942|0714b3776b2bc051fb55d161b79296e9|8d5b41|342420|2020|w|lt
Ain’t Your Mama|Jennifer Lopez|122450802|ad148abf988309facb40399ba4a54cec|ede4d4|eb5c4e|2016|w|es
Parce que c’est toi|Axelle Red|811201102|a0789ff90047ebac0ce8e232fa851616|b58c63|78c1cb|1999|f|b
Entre nous|Chimène Badi|908709|68a332a8d0973f60d19ffb651dcdbe70|7aeef2|d38e5d|2003|f|
Ladies’ Night|Kool & The Gang|541624322|f5ba3fb1a744ce3f4ae72e087882eef0|cf764a|764637|1979|w|dps
Power Over Me|Dermot Kennedy|610861462|eea3e9c7a597c3a89a0295138c4fce76|d0b38a|826c4c|2019|w|
Oui mais… non|Mylène Farmer|1144396892|35cf996f2d3961c6717450039ad6065c|129d72|b84d28|2010|f|
Seine-Saint-Denis Style|Suprême NTM|870855|529623a3281a7709098859887ddfa467|0f6e9a|10314b|1998|f|r
Rock You Like a Hurricane|Scorpions|14299460|948018bb2183e9b6b26cbf7e6a3d3c9a|222223|6d6f70|1984|w|k
C’est beau la bourgeoisie|Discobitch|1136200|0d2931097f2d7fb3296700cdabcaa4a5|cf2f30|6c0f1a|2008|f|e
Just My Imagination|The Cranberries|1104510|e12974f5b2c6e5e9fb1e8c32463e62de|0e5b8a|359acb|1999|w|k
Circles|Post Malone|742744952|6fb46005a49df7aeba49f1ca117f3710|6b6275|332c39|2019|w|u
Jocelyn Flores|XXXTentacion|398055682|b7d770d1049a3d4742d5ac0759b501e9|9c9c9b|d9dad5|2017|w|u
Counting Stars|OneRepublic|65759979|75cbabada297707bac115ea3a1d50bb5|aa5241|5393b1|2013|w|
Problèmes d’adultes|Sexion d’Assaut|62119138|8039cea315e3ee29bb5c06b05c54d0a8|2b252c|726b70|2012|f|r
Holding Back the Years|Simply Red|2477001|2030cf7bbb1ed65712a2b567f24029a5|2f2526|6c5d68|1986|w|
Bitch Better Have My Money|Rihanna|98087618|4d781957d9522822aaac8d55d7d534ed|d0d6d2|252928|2015|w|
Drill FR 4|Gazo et Freeze Corleone|991623302|b7a7a93e8c5cded6f5ce09e4709ce850|b11117|3e0608|2020|f|r
Never Gonna Give You Up|Rick Astley|3786363472|1fcfca61ca4e05027612a1af865b2e03|326583|edc59a|1987|w|p
Sun Is Shining|Bob Marley et Funkstar De Luxe|66315754|f41d2af0e23d8309e05bf52a7c77a2b1|c19044|252621|1999|w|t
Tombé pour elle|Pascal Obispo|3471272911|0fa43e9e9a03ac92f52f1d307b5911fe|d8e9df|d9c37f|1994|f|
Slide|Bosh|1106906022|59d6a51372fa5fd24c0151377a1e44ce|2c6091|191b35|2020|f|r
The Sign|Ace of Base|93851026|cbd01c1f0b97725e2e069f579a0020f8|73c623|f2e5ad|1994|w|
X|Nicky Jam|517799952|9a3364528159f8377d3b1b5310f40dae|1a2528|187b50|2018|w|el
Meridian|Dave|3553677471|5d5ee7935656a144ac38a809c7e482d5|d18556|853910|2023|f|
Un-Break My Heart|Toni Braxton|67163992|cb185c2e379f6539745512a323622ff9|e28848|572e26|1996|w|bs
Qui t’a dit|Sexion d’Assaut|10308119|374df7ff859a0da8f5de3aeeb280059c|b9c1c8|4a5566|2011|f|r
Cargo|Axel Bauer|3145846901|ff39061280ff3b0b468fe2c91ddcf3da|3958a0|bc7769|1983|f|g
Fais comme l’oiseau|Michel Fugain|3786033532|349d843e5561deb9829ff5a304e74086|457099|b97c5d|1972|f|
Shiny Happy People|R.E.M.|136339500|a968ed3814acb2ef8f3929b1bebcb42d|e9dc25|9b5f34|1991|w|k
Aristocrate|Heuss l’Enfoiré|621314502|d9e47971109dd5f578a004e7d7d5a9d4|c5ab79|2f343c|2019|f|r
Born Slippy|Underworld|82265248|97460d8b65336a11623fb223930e74d0|dc171a|de7f31|1996|w|cep
Mélissa|Julien Clerc|3105627|b1784ced82acbd6956f69239e2836f6f|dcbb90|bb7b4e|1984|f|
Ma France à moi|Diam’s|14597831|07b9bd18c051a2bde54110104938c639|daccba|786d5b|2006|f|r
Locked Away|R. City|102671422|78cd793d988ab34cfaac4ba5220bad9e|1c2724|99875d|2015|w|eks
NOKIA|Drake|4295078752|2f2f706059ac2ada8587fa0799ff8fbd|d9e8e7|cf3123|2025|w|s
Me & U|Cassie|2793680|191d3e7ca739887e4befabde40cf10cd|bc8b65|7c573d|2006|w|
Lift Me Up|Rihanna|1988270837|99a8eb360d6b04b1f9b8c205c22ae88d|2a2a2a|6b6b6b|2023|w|
Une époque formidable|Sinik|15015536|0189285f37789c8ec64b33d09b78ad25|ab8067|106e69|2005|f|r
Where the Streets Have No Name|U2|347363351|76c4322b0ea4ab5ed1e3a9f7d3208e28|b3ab81|7c6b54|1987|w|k
Loco Contigo|DJ Snake|716383902|8d55951e5b20dbb211998d29be970be2|12509c|70b5d7|2019|w|e
J’aime les filles|Jacques Dutronc|540429|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1967|f|
BABY SAID|Måneskin|2111636447|1ff901574a16f5a1c2789d7cf12a0c57|4a7480|c7eef9|2023|w|k
Piranha|Nahir|2286363667|0bc330f282d21083c76bfba7f0c8dd44|4a412c|c3bd9c|2023|f|r
Genesis|Justice|10284907|d779ba5bc3bb32475a78909d97cf8964|360c36|a9873f|2007|w|e
Petit pays|Cesária Évora|558397|0eb25006b1ee65770adaf0c55f558f36|e3bca1|c88755|1995|f|
Mmm Mmm Mmm Mmm|Crash Test Dummies|15606414|7f3489454f0b8efd2622983344c1f214|975f47|dc9b55|1994|w|k
Sinnerman|Nina Simone|709830252|03ff2061c4aa5cfd402c7c01bd06a48a|b2c7cb|65a1ac|1965|w|
Eleanor Rigby|The Beatles|116348622|c65b3bd84e81056e060be144381c06c8|d91e16|e8ce19|1966|w|k
Molotov 4|Sefyu|10285069|9ee768431886269d972cafb0c8ed06a5|d96867|bcb2ac|2008|f|r
Calabria 2007|Enur|15810603|84d834c0c76a245bfbfeeca2e37f9002|3a98c0|e0e0e0|2007|w|e
Chanter|Florent Pagny|984203|43f4378346590f05078f47ed80d5a142|60b8ef|e9aa1d|1997|f|
Cryin’|Aerosmith|2246520677|04cfb163fee3a6dcf025525eb6b57f44|eddcd4|85675b|1993|w|
7 Days|Craig David|143169102|2ea24270d49242d3a3f7edaf30d9989e|a75a31|d89a64|2000|w|
Miss Maggie|Renaud|5151902|83a7a070a8239c8d479fe2eb7ee38408|cdcfc0|a85946|1985|f|
Selfie|Vald|4335378622|4eb7a9dc4e300d17812eecb441f025af|212121|5b605b|2014|f|r
Sweat (A La La La La Long)|Inner Circle|2557399742|be2f17b7e41a148c0bd161491d6f2279|e6af1a|b01412|1992|w|t
Venus|Shocking Blue|60703394|f3d0cd54f0da59095a6b5efa61884850|be4913|51280b|1969|w|p
Sharp Dressed Man|ZZ Top|694980162|dc1bbf42966fcc6dcc1b019572f42458|e9c626|6b5b11|1983|w|k
Summertime Sadness|Lana Del Rey|16149860|4c2c6143c3e83a01ea73517c57d1d138|728cbd|e2d7d5|2013|w|kt
Best of You|Foo Fighters|4311595|266f01f1c7a04843d11cd08f9c07d11f|d12036|c7beb3|2005|w|k
Qui de nous deux|-M-|3130099|1e2faae14c7a7d6f0c2b0e35a41bce2f|b27999|292824|2003|f|g
Can You Feel It|The Jacksons|611499|cb6b771b07a76b38707452e4f19a8d6f|2196b9|8a8b87|1980|w|dps
U Remind Me|Usher|969347|b1243a7f89bec5d034b82fec489f7221|71161d|d67f36|2001|w|su
Too Good At Goodbyes|Sam Smith|422202502|d159abf10c91611bd3c3b2789c96535f|343434|a4a4a4|2017|w|
Ring My Bell|Anita Ward|404691712|e5acb279e6ad3cd1957f8bf41ba948f3|d56f41|804025|1979|w|dps
Come Out and Play|The Offspring|378299591|7199697566542a1b1d7918e3cb381899|624912|dca32b|1995|w|k
Part Of Me|Katy Perry|17135121|99578b0bb8c838383c414a5b62b5e15d|eaad2f|e4b09e|2012|w|
The Magic Key|One-T|3026450|9cfb5cd0988bea84e0d30782865e48c7|e0e0e0|8a898e|2003|f|e
Blackbird|The Beatles|116348212|f8b236243adae6bc187d27157bc61ae9|e0e0e0|beb8b7|1968|w|k
Supernature|Cerrone|1013210122|e4df6ef3d87bc1161744c2acfd21f61d|75b0a5|c13e5b|1977|f|d
Dumbo|Vianney|612486392|e70f67ffa70d9def0e65a3af4903b32d|e0cfc2|2c312f|2017|f|
Sarbacane|Francis Cabrel|72066478|b80edc86b5d37cb64420c4ff7fc15385|cd8a33|834838|1989|f|
Le prince Aladin|Black M et Kev Adams|107030958|b35cdc590167cd2e7a19dd6603fcd85c|7697ad|181d35|2015|f|r
Thunder|Gabry Ponte|1341228392|2b77cee969d662f6145d779a9e8a9152|1de927|25802a|2022|w|e
One Shot|Gims|72717410|a48a99f7fd9c42d9de770de4543b4b86|b0aeaa|726c6c|2013|f|r
Firestone|Kygo|90726629|28a8beab24b92bcbbd1e80df83c4bd24|101232|6b3225|2015|w|e
Rap God|Eminem|72160314|b6938db3addc3ccd9575d6d12220e466|a99f97|685f5b|2013|w|u
Mon glock te mettra à genoux|Lacrim|84310969|7be1153571325426f014c2d44de51747|242321|cfc7bf|2014|f|r
Wicked Game|Chris Isaak|4125279901|374e712eb27b2a0ab0869597e934ad5b|4093aa|212425|1991|w|bk
In My Feelings|Drake|533609392|b69d3bcbd130ad4cc9259de543889e30|313131|6f6f6f|2018|w|u
People Are People|Depeche Mode|68514099|55972109f7c4049deb78402a94ee3b7b|d2d1d6|504f74|1984|w|k
Sing|Travis|657204992|3b9f44798788ac0319c2c54c72e6b15c|8b6536|cea461|2001|w|k
Goodbye Yellow Brick Road|Elton John|75859736|b34f389d15bcc5842d140c9c29e3bbd5|c7b597|8a674a|1974|w|k
Marvin Gaye|Charlie Puth|94424876|64807472696691250b2d9842de935fd9|b4a28b|63574a|2015|w|
Temps à nouveau|Jean-Louis Aubert|3118909|0e4cbdc0065cbc09a8df4407640e98a0|856340|b8b37e|1997|f|g
Le téléphone pleure|Claude François|535698|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3|1974|f|
Macarena|Los del Río|990761|472a63e73ad7e23165f6945be2b0eee2|eee458|de6351|1996|w|lpt
La puissance|Rohff|3288307|84ec9a508bd5152c7fa706dbad96d513|3c3f33|808d85|2004|f|r
Last Last|Burna Boy|1748190317|7e70d7e82d5d1fd0e219d65eb1bc6025|0d537e|af9162|2022|w|
Suicide social|Orelsan|13789090|df92a3f9eece374346452bea687278f1|364f66|753a26|2011|f|r
Lola|RK|1940385147|7d3907119bc2456056cefdb881ef6503|74a5b4|415764|2023|f|r
Insane in the Brain|Cypress Hill|1015862|ff3a4fbb250a131f8cf3f413814eb29a|655647|a89d8e|1993|w|u
Goodbye Marylou|Michel Polnareff|557337022|d5588def412781c0ccb782919ad82cf2|4e4c44|99968d|1989|f|
Laura|Johnny Hallyday|2308591|5e834c0767640de0e4feee00f7c5e82e|1975a9|df7f42|1986|f|
STAR WALKIN’ (League of Legends Worlds Anthem)|Lil Nas X|1924639057|cdbebf6fddc6f64aa059d41d0ab56996|653924|a18468|2023|w|
You Get What You Give|New Radicals|2441438|57293301a3a7573a3b7dab693fcb51d9|e6b517|f2da7b|1998|w|k
Let Me Love You|Mario|597166|4b0c634703838fa3e7caac51fcf1940d|c9c3bc|6b5043|2005|w|s
L’Amérique|Joe Dassin|561698|97672f0531b1e9f65473ae20eeab84b6|ae9656|e1c8a7|1970|f|
Jardin d’hiver|Henri Salvador|3129603|e17859591b1d58dbed6d4ff94d8e8d31|14788a|76b4b6|2000|f|
Se Grita|Morad|4039128921|f6a6b3948d7f2dda47c640a6d0d2f214|383838|6c6c6c|2023|w|u
FourFiveSeconds|Rihanna|95965912|ebe39c7db49fedcc2c0e8b28daf6bf31|484848|898989|2015|w|
Rock and Roll All Nite|KISS|2675537|5066c0b79170bd6e1c48456e7b4582ea|e8bf20|212121|1975|w|k
Master Blaster (Jammin’)|Stevie Wonder|596034792|dc11aaf0240dbaf1548639e1c5df8db8|e9c324|49709e|1980|w|s
Say You, Say Me|Lionel Richie|905697|856346cf571510544bd136b07743f8b9|505868|c37f6a|1986|w|bc
La Javanaise|Serge Gainsbourg|508426542|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336|1963|f|
Loyal|Chris Brown|648152282|3fa9c43f6d2ba567ad5a6129d4544e84|846937|172b28|2013|w|s
Hopelessly Devoted to You|Olivia Newton-John|781563052|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|c
Without You|Avicii et Sandro Cavazza|393460732|8fa73ee0a709c115d3f2f46e9fe09010|242424|b1a695|2017|w|e
The Sound of Silence|Disturbed|105765234|8d8908dc7e46066241f2f1c07778b4a8|5e412f|a28467|2015|w|ck
Take A Look Around|Limp Bizkit|1143493|f17a6d764d4eea95dab085c917e1ce7f|f8b4f8|b2bdbb|2000|w|k
Aloha|Møme|122440564|27202f0b3fb35fbda502d9c873a0bf2f|ead72d|928b39|2016|w|e
Felices los 4|Maluma|493108632|8f7f531b2bcebeffef064d973dedb24a|454545|8b8a8a|2017|w|l
Forever|Chris Brown|15590961|b9f145c66ba4a43fefdfb4924af61dcc|d82424|cb856c|2008|w|
Set Fire to the Rain|Adele|1174603032|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2012|w|
J’pète les plombs|Disiz La Peste|2423948|723788ae21fbe107390b55c728f58b5d|d71f3b|67e4b2|2000|f|r
Toujours debout|Renaud|624631052|47aca0591cddd401fb739f3e963b46b7|c8ad9c|141e32|2016|f|
International Love|Pitbull|12270346|507351fd7b00a3bafb8b1a9d64793b4c|2a4c7a|6a9ec4|2012|w|
Balada|Gusttavo Lima|767383202|466fa2df1ff64328baa8ef4d7ac6a74f|cd6991|e5ca43|2012|w|l
Blitzkrieg Bop|Ramones|131744724|5e4fa09fd2de120d601098123f43e328|353535|6d6d6d|1976|w|k
J’irai où tu iras|Céline Dion et Jean-Jacques Goldman|13163988|783b08b576d4500ce8ee4f5de08d38b2|212121|95afb9|1995|f|
Quand la ville dort|Niagara|2275918|d721ebc0576dfe3c21d8b1c3235ce35e|6ab4af|e3a370|1987|f|g
Sirens Call|Cats On Trees|605685052|70ee693f57194b06f81107da66119ce8|82674d|d5bf29|2013|f|
Sodade|Cesária Évora|7696449|ec84705da7b45a87b0d1688175a70666|d3a577|914a35|1992|f|
Zemër|Dhurata Dora et Soolking|667792412|d1c0c48d624f7d01b5aa50a893b5693b|d9bb16|2099a5|2019|f|
She Drives Me Crazy|Fine Young Cannibals|1178372072|0b3e22f8bfe313092abd219be7426043|d889b2|3e3e3e|1989|w|
Burning Love|Elvis Presley|129231818|1e69256bb6a679e44b697c578edbcbd9|cd9e7a|8b5d49|1972|w|
Happy Birthday|Stevie Wonder|538709682|36aaf615fe6f66a6778bad4b501be11f|b97b49|6a4b3a|1981|w|
I Wish|Stevie Wonder|538709332|36aaf615fe6f66a6778bad4b501be11f|b97b49|6a4b3a|1976|w|d
On va s’aimer|Gilbert Montagné|1142340|5d0ca9d8735b172ee9aba1b4b3ffa7cd|e2a183|5b7189|1984|f|
NO LÈCHE|Gazo|2189026447|5d948b27d739a13a9ef4040a8392ba4d|c83e21|f8b7c4|2023|f|r
J’ai dix ans|Alain Souchon|2242551|483eebccb9fe4eaa4a4c7261e6a959f2|dd682e|f3edce|1974|f|
Michelle|The Beatles|116348264|da80520440d5d29876b9df3e375793b5|ac5620|143527|1965|w|k
Finis-les|Alonzo|107667972|b538c379463e475dabffc0e78f7d3817|7a5639|e1cd9d|2015|f|r
I Get Around|The Beach Boys|3091964|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1964|w|kt
Ça plane pour moi|Plastic Bertrand|12216125|00abf5ccea361c45a212e73773f7c309|e3bc17|7d5cb1|1977|f|gp
Hideaway|Kiesza|80194320|e82b7ee9a70e690a0d927a6df8411176|17a4e8|0f499d|2014|w|e
Ride It|Regard|708907602|c7abf65b190c825054f29b55372619b3|f7b2b4|2e678c|2019|w|e
Right Now (Na Na Na)|Akon|2675166|c3f2cf3cdf41b120fc142fa78779ece5|838c93|7b1d1f|2008|w|s
Pour ceux|Mafia K’1 Fry|614058|590d240a4d196d87c67d86bc6b4ae3c2|c59235|6b4c38|2003|f|r
L’amour à la machine|Alain Souchon|3371749|40e7368b40d0e061d85f852e7f086df4|c3a085|d3e0ee|1993|f|
Mwaki|Zerb|2461506635|0196ec61a1eb6f122b34f37b49452739|c83f20|6f2919|2024|w|e
Lundi|Sofiane|453205342|f0f72ca0efade26f6329fe40804bebb9|702a0f|be8462|2018|f|r
Juicy|The Notorious B.I.G.|2793753|7143c2cd04a78c9c969d230c69465a03|e0e0e0|ef7e88|1994|w|u
Hey Sexy Lady|Shaggy|502768092|9c18477c3e9664358dd01144038d35f6|55aadc|d06e4c|2003|w|
Holiday|Green Day|715954|cee32dee76dea2c67a13764457fbac48|b6403b|7d8c8b|2005|w|kp
Une seule vie (Marcher dans le sable)|Gérald de Palmas|14193981|3a56533db49115fae0d62310c2304164|dcdbc8|898f84|2000|f|
Kings & Queens|Ava Max|899198132|996c48926ead8a54c1d90db4e9b109fe|6a9ef0|c5d6f9|2020|w|
Father Figure|George Michael|8146780|f24a4351040ae09175cbd775607aafe6|966348|261f1c|1988|w|b
Fireflies|Owl City|4188437|c923db2cb6698897426be066e01086c3|274c6f|5e94b0|2009|w|e
Blowin’ in the Wind|Bob Dylan|75768709|83f505835a6525c9754d6f1f0ab7479d|22231f|969795|1963|w|k
Latch|Disclosure|75526535|e44468007c45f2523d056a0b19eed80a|db9e64|8f6443|2014|w|e
Diego libre dans sa tête|Michel Berger|61397243|045f682704f854979995ae7ff100a4fa|565958|dadddf|1983|f|b
Speed|Zazie|503260402|c2711c016b9d5d4aafc6a2e4cb6cc38a|d5dbec|454359|2018|f|
Don’t Let the Sun Go Down on Me|George Michael|10392073|4c9fd7e1257024bff5be2a795fc7e5ca|d9b091|7d5043|1991|w|
I’ll Be There|The Jackson 5|4188290|6097a6304e58084181a2419595d88945|90634f|db956c|1970|w|s
Ashes to Ashes|David Bowie|461045162|a297878ef4a45fe21cdef103057df45d|8d4531|e5e1d5|1980|w|
Casquette à l’envers|Sexion d’Assaut|5639242|00cb64e8f7241cd51899b88a616eecf2|b8494e|928885|2010|f|r
You Never Can Tell|Chuck Berry|646290952|f3d66e855e15ac75c9e3a085aa6697b6|ee8150|994138|1964|w|c
Zouk la sé sèl médikaman nou ni|Kassav’|135944332|a4e940f46e02866fb68f0f2e3b4ed5b4|dabf16|946219|1984|f|t
À l’heure où je me couche|Casseurs Flowters|112342300|c220d8041a9aaa615ad8ace82d28f6b2|e9c21c|126ca0|2015|f|r
What You Know Bout Love|Pop Smoke|3823782821|dd80d50c9c2076b23c94ed201c59c57e|212121|646464|2020|w|u
Circus|Britney Spears|82199334|16d60157d51a9e21ffac61b50a7d02d0|b12f26|bca376|2009|w|
Je dis aime|-M-|3129678|2b50cd977a980baf7c878f3ca3aabb79|ba3a17|f2c78c|1999|f|g
THATS WHAT I WANT|Lil Nas X|1493915892|18e6daf0a1c70c1346c44670ff70645d|1a7899|8aadc8|2022|w|
Left Outside Alone|Anastacia|575228|adcc3162f6abf31d2ddcffe5f0887694|e2c7a6|ab8863|2004|w|
Follow You|Imagine Dragons|1271070072|7a2922ddeea27f558d958c6bb35dffb6|e1dbcb|9d5f2d|2021|w|
Human|The Killers|71955252|727528cdf2e2a99d397e872fe2bd856e|2e2e2e|595959|2008|w|k
Knowing Me, Knowing You|ABBA|884026|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1977|w|
Ipséité|Damso|516941982|d4aa1da7ceffc0a98974d1e6ba12173a|1e2126|64686c|2017|f|r
Zen|Zazie|1085731|1f6501c4752bf1155c1231144543fe90|dfc582|e0e0e0|1995|f|
La bonne du curé|Annie Cordy|3783354092|1aee135798d78660311190274358bac2|b47e64|35b7db|1974|f|
I Had Some Help|Post Malone et Morgan Wallen|2780753191|b9c8cc4fd597a9bc516445e6573501cf|55708d|92a9c3|2024|w|
Stronger (What Doesn’t Kill You)|Kelly Clarkson|14241633|790f5653c73d01fe3bd55d2990ee3db6|e8dfd7|232120|2012|w|
What’s Going On|Marvin Gaye|1133408852|dd5e37f720256949a07a7e1a91754550|445c52|9b8865|1971|w|s
Le diable ne s’habille plus en Prada|Soprano|576857892|6654fc4964106a5e535f68aa8616f852|14bacf|78e0e9|2016|f|r
My Name Is Stain|Shaka Ponk|4126793151|0685a6a08baac9cd42b156489c307df6|cacccb|0c3624|2012|f|g
Sunny Afternoon|The Kinks|3786491532|9f16b9e3a9b44365363686201fbf3f43|e6b917|be272d|1966|w|kt
Africa|Rose Laurens|99056370|926fa9004bb38496d6a3322f3cb1b4be|ee6c58|914430|1983|f|
SUPERMODEL|Måneskin|1748828657|bf544547e608046f6c4f1f9681a6d068|0c5b7e|dbe1e4|2022|w|k
Ma Baker|Boney M.|1049893|5b95e4fc13571a55f02478665f3e2ec9|d67959|d9a8b7|1977|w|dp
Runaway Train|Soul Asylum|1057312|518b3872eb41d98ca9c78edf4e55c8f7|94a490|363438|1993|w|k
La Maritza|Sylvie Vartan|3786127122|c439941f687f6a0c8369e1704b32a1f7|705449|8f898f|1968|f|
Ya rayah|Rachid Taha|2120967|1c045ffc8544d6cef89ea58978cba076|558dc7|3a3375|1997|f|
Fantasy|Mariah Carey|1013792|98ab83037b73f9fab9d97b5644ea2668|ddded8|514d47|1995|f|
Ensemble|Orelsan|1544258422|974e863966461c44768f0732752695c9|2c7296|ac1e1d|2021|f|r
Destination Calabria|Alex Gaudino|5406699|3cd44e7420b88ced60beb8daea52b11a|29e116|b64d28|2007|w|e
CUFF IT|Beyoncé|1842063487|2242a8d11b770d4d617afc02553510a8|212121|ad826b|2022|w|
Céline|Hugues Aufray|2150021|986e50239076b1adce7328523bd6e891|adc3df|7e684f|1966|f|
Rolling in the Deep|Adele|1174602992|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2011|w|
La tendresse|Bourvil|410213492|2b3b20f4a047c64e35b2743be5dbf24d|9bbd7c|65137e|1963|f|
Take Five|Dave Brubeck|1031007|858c3cd5f5829a7f7328b6516b3ef7a5|9d8575|3e3a35|1961|w|
Halo|Beyoncé|2485108|1f0450a010b5a825194d7ca00b3067ab|e3dfde|adaaa8|2009|w|b
Godzilla|Eminem|854914322|4d00a7848dc8af475973ff1761ad828d|a21124|262434|2020|w|u
When I Come Around|Green Day|678053|1e17054b7bfa6576f64ea867b71ef479|ac824c|5e312a|1994|w|k
Under The Influence|Chris Brown|764420732|2487714abac4e2c7be5e70e9b06ced1f|192460|6661c4|2022|w|s
Are You With Me|Lost Frequencies|81300218|63a0947d2ae5f08d46a50661450774ad|a73e5c|eeb484|2015|w|e
Ice Ice Baby|Vanilla Ice|2397026|177bec5553a37b3ecf7d548ca8f6d370|d26f37|683013|1990|w|u
Le coup de folie|Thierry Pastor|137092518|116359eb9a0fd55dcba197986a998677|f4e38f|5290ca|1982|f|
It’s Raining Men|Geri Halliwell|3472539|bce39735e49fc51c31627537284ca2e1|be8a65|294250|2001|w|p
Hallelujah|Leonard Cohen|15218949|cd302f90a984130d23b559d797c7c3c1|367396|d0cdca|1984|w|bc
Provenza|Karol G|1721634237|6468d5adca0eb6d157f42a309b6e6b2e|bc9358|cfc6c2|2022|w|l
Ça marche|Christophe Maé|747491452|4540f53500c941728d5d1f75ea8ac1f7|116bab|e9c21e|2009|f|
Let It Go|Idina Menzel|72371930|f669aa7623ad8af5fbeb5a196346013a|1493cf|0d4d7e|2014|w|ac
A View to a Kill|Duran Duran|3130429|3ed10ab812e802c87e423db20800f678|5e6e83|92a3bd|1985|w|ck
Stir It Up|Bob Marley|4677851|ecb4d6c2406ad010d9e2dae3ae33c594|d57f3c|823715|1973|w|
Lambé An Dro|Matmatah|17143858|5471f44044e20d9f59d98c411892f09a|76210c|efc464|1998|f|g
Thunderclouds|LSD|539082112|cff4b1cb06e265b6a075cd7c5966dfc2|bdbe13|3eadec|2018|w|
Livin’ la Vida Loca|Ricky Martin|13704591|f8e6944a9665236019347784149ce7c9|cc8c64|302623|1999|w|klt
Fortnight|Taylor Swift et Post Malone|2753115381|73bee9f48378d4c95139e693fd997569|e4e3dd|8e887e|2024|w|
À nos actes manqués|M. Pokora|16130829|f9c49f0439780f1e627acdf69c58a298|2f67a5|749fc3|2011|f|
The Final Countdown|Europe|5404529|65689ec5162126a39cf7bff42a28ba50|5ea744|a0cd86|1986|w|p
J’ai déconné|KeBlack|140744901|03c547efd8e24dbaf45eaa0ee38f45bd|c0b4a4|72685b|2016|f|
Corps à corps|Images|4108061|d6b02757976b2ce131aa968931a6a713|576f96|e7df2d|1987|f|g
Wellerman (Sea Shanty)|Nathan Evans|1217037082|3cb9a400da3beae9379ec30328a243a1|1adfe8|187a7e|2021|w|
Desaparecido|Manu Chao|71590746|d8799322e229f514cc543874e7726517|ce6f57|9e2725|1998|w|l
Belle-Île-en-Mer, Marie-Galante|Laurent Voulzy|2170521|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e|1986|f|
Clandestina|Lartiste|135203384|e2e018ad9df12e80671538b00d836dcb|e0b6a3|a18475|2016|f|r
États d’amour|Amir|397111802|c810c11a263edd8ed6376a81fb861fc4|efd459|c43230|2017|f|
Congratulations|Post Malone et Quavo|137726987|efd66ec02dc81074e5b3e7825db4c380|e95e36|794328|2016|w|u
I Know You Want Me (Calle Ocho)|Pitbull|4216277|396c6fa64e1da93881b2b5f65c2e0afc|25392a|e0e0e0|2009|w|u
Nouveau western|MC Solaar|1490805692|61bfb3f396bf4c008e8384eee6988348|e3641b|114256|1994|f|r
The Boxer|Simon and Garfunkel|13174769|6f7036f2c3632d9e1df142f1078cb5c1|6b6a54|8e9c99|1969|w|
Lettre|Shurik’n|3134405|b71d595072fb9c099753cb4919b965ee|a48931|ece77d|1998|f|r
Todo de ti|Rauw Alejandro|1370066842|7167a61f54a62c453f4d99ee59c151a4|906631|e169ca|2021|w|l
Mon plus beau Noël|Johnny Hallyday|2156716|7a36a9d80410c1cd6964d802da417205|e2e2dd|23231f|2005|f|
Jacques a dit|Christophe Willem|551679|508a9643ad2b741a5f566b805670d27e|273e52|a69686|2007|f|
Who Can It Be Now?|Men At Work|72191377|d2b29dc2818c950c42bcdc221dcf9f0b|e8dd1c|9f9922|1982|w|
Parapluie|Tiakola|1759430927|e760d4c6154c45759ebd2b8c0091c61d|b21322|abc6de|2022|f|r
Hold My Hand|Lady Gaga|1738831217|05b20985eb4af8e9e83094ed5a772f9c|636363|232323|2022|w|c
You Sexy Thing|Hot Chocolate|3851861|9d46804add5ae9e988c5b8d92b9e2b71|746555|292625|1975|w|
Me quemo|Kendji Girac|136806222|4d689fdac3e73963f88452463f3b5211|826948|403322|2015|f|
Always on My Mind|Elvis Presley|129231820|1e69256bb6a679e44b697c578edbcbd9|cd9e7a|8b5d49|1972|w|
Il est cinq heures, Paris s’éveille|Jacques Dutronc|540432|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1968|f|
Ta main|Grégoire|14338036|151c574d77a675b2a2911716fd1e3adb|dee1e3|323535|2010|f|
Brown Sugar|The Rolling Stones|4125582|cf61e42ee4036325e8d151489e6f38f7|e56365|d4c2c1|1971|w|k
Sunny|Bobby Hebb|1175777|ec31046ae953238177ef63f0bcb77e17|cba128|5d4215|1966|w|st
Your Woman|White Town|3802592782|770f28908a81b6a16884c3d6177d8b9b|adae4e|dbd0b4|1997|w|e
2 Be Loved (Am I Ready)|Lizzo|1818665227|5dbe778e49b66641d85cc59425a7e0ee|a7a7a7|666666|2023|w|
Cry for You|September|15543742|5c7d954400e81607aa5a75bca87bc2b1|9c6141|cab5b1|2008|w|e
La fièvre|Julien Doré|1533370572|fac448069e26f4b338ef13fc0dd6229c|f9c7d4|ee4e8e|2020|f|
So Maness|Soso Maness|889731462|49bc555a147a8e9a55cc5382d3b6a116|b7322f|526fa7|2020|f|r
It’s a Long Way to the Top (If You Wanna Rock ’n’ Roll)|AC/DC|92719998|ba5eaf2f3a49768164d0728b7ba64372|e0b346|e7e4d6|1975|w|k
Light My Fire|The Doors|3614129|a58f4c70b9c51b8902be3f2e875155fe|d5a45b|6e6533|1967|w|k
Sublime & silence|Julien Doré|132479806|a587dce212f2d74edeecbb40a6f4fc32|e0e0e0|be9771|2016|f|
Fantasy|Earth, Wind & Fire|487484162|18f41ecd3781fb96bffa2b0b49955db5|eba938|301d16|1977|w|ds
Évidemment|France Gall|61397215|67ac8a9aa573b1d762aeb29b8ad9952b|eda693|e1e0e0|1987|f|b
M’en aller|Canardo|42859131|93a8d0db2362ea58abbe220539c332e4|1e2e43|5f6e81|2012|f|r
Bad and Boujee|Migos|1693337757|f5331113a173b70b4394381ff0c6c0f4|b54221|47281f|2016|w|u
1000 °C|Lomepal et Roméo Elvis|583177702|a3fe9416859bed917f91aaa720aab1a5|7dd9ca|1fa2bb|2018|f|r
Banlieusards|Kery James|365936531|d102406ff7e881c55e0cbb5b8afdc6b0|3e2f2c|a69393|2008|f|r
If I Ruled the World (Imagine That)|Nas et Lauryn Hill|1015332|dc3d7abec463b08a0586c4e5680e2c22|92614b|442a26|1996|w|u
I Wanna Go|Britney Spears|10287262|be502f78a0b035b5a8f366d2f26d080c|dabc9b|a9815b|2011|w|
Folded|Kehlani|3410232121|f1b892e30ac58b8319d978d56dca572d|c39364|765a43|2025|w|s
Con altura|Rosalía et J Balvin|656027552|0a6b457530fcf0bfa2eff233cb584e29|3492be|d16896|2019|w|k
Smog|Damso|511840252|a7e70a6c1b60e157aea69edcbc4226e8|1e2227|555a5e|2018|f|r
Mr. Brightside|The Killers|71955234|727528cdf2e2a99d397e872fe2bd856e|2e2e2e|595959|2005|w|kp
Venus|Bananarama|420143322|a23e6918f8ba83471f8a70f512f38263|dd6366|e0d3c0|1986|w|p
Juste après|Fredericks Goldman Jones|730284642|cef77f7af2178c97b014a67f7d74035d|636d6f|9ba2a3|1993|f|
Birthday Sex|Jeremih|4125116|0c7ba8c2d22369a315bfa82133a4d85f|7b6f33|332c1d|2009|w|s
Miss You|Oliver Tree|1853534317|5060fb31127ee4e2439ff5dec71fd94f|eaa42c|b13013|2023|w|de
Bouchon de liège|Kaaris|71678129|1592d2a42e992da187cb70f12994677d|ae9a4c|212121|2013|f|r
Prayer in C|Lilly Wood & The Prick et Robin Schulz|7155162|c289fa9583500b2cbeace7bcb2466acc|0b3359|d9685c|2014|f|t
All You Need Is Love|The Beatles|116348626|c65b3bd84e81056e060be144381c06c8|d91e16|e8ce19|1967|w|k
Je dois m’en aller|Niagara|2275913|d721ebc0576dfe3c21d8b1c3235ce35e|6ab4af|e3a370|1986|f|g
Head Shoulders Knees & Toes|Ofenbach|951371292|4b5323f7921d1b3208341b07e37d91c8|e4d489|272529|2020|w|e
My Boo|Usher|601626|4c81883cd6884abb66cee03c49d8bbba|607080|3a302e|2004|w|
Who’s That Chick?|David Guetta|7754536|509ab77d946e226a8ff8834dcd25e2f1|e8dd19|1597d0|2011|f|e
Les passantes|Georges Brassens|2305243|5fbcd6831b1db7d5c36a3d6722f523b9|ebba7e|6c4426|1972|f|
Mon manège à moi|Étienne Daho|3456554|4ebae44a334d74c39448370baaa719f3|ea9a30|945419|1993|f|
Down|Jay Sean|4585472|9a7f4fbf785e1745c8f628fe85b3d594|e0e0e0|675c58|2009|w|s
Listen To Your Heart|Roxette|1663983562|e7e132a29b202daab5326d9f243ec914|b51c1f|cdc5b3|1989|w|
J’ai cherché|Amir|123494358|a1bb2f3f739499654a0edc08921d6918|338ed7|e9587c|2016|f|
On A Changé|Les déesses|3029709|eb83dd81281105e658df5cd0462ab268|be784e|69260c|2007|f|
Boys (Summertime Love)|Sabrina|127364653|6a6d775450aa8688f9564d0765de1e4d|ebb763|1ce3e4|1987|w|elt
D.A.N.C.E.|Justice|10284909|d779ba5bc3bb32475a78909d97cf8964|360c36|a8853c|2007|f|e
Unconditionally|Katy Perry|71645435|fe781ecd9879a82beed80f6d3e80745b|daaf7f|f2e5cf|2014|w|
Seras-tu là|Michel Berger|46299441|e107826430e4e673b9182061a28094c5|192e2c|b08a82|1975|f|
Say Something|A Great Big World|72299954|eb5b766197ec98b8df0fafec11b50266|464d5c|8d9ca6|2014|w|bk
Ella y yo|Aventura et Don Omar|64848611|405d81d3a277b0c7d066afbf1e5a60d9|786d53|c5bcaa|2005|w|l
Drive By|Train|17880924|cbfad98434163acc07e30fb557404b18|326f93|9b916a|2012|w|
XY|Vitaa et Slimane|1094348722|99e5c31f06fbd0c1ac28256e68c59c9f|cddee4|e3b298|2021|f|
Plus tard|Bigflo et Oli|714021812|65f77ac782fa189e478850afb45b6d8a|8f381a|b98659|2018|f|r
Humanoïde|Nekfeu|137260108|bac0ea75cfad929e85de82ee823cd638|2e3a84|92986d|2016|f|r
La fièvre|Suprême NTM|1037928|f572996349d358208e6e82c07cae08e7|7698a5|304d5a|1995|f|r
Lust for Life|Iggy Pop|366455951|124180120beef77fc4949e6b68b64fae|eaae2a|deddd9|1977|w|ck
Waka Waka|Shakira|6048762|eb6a2fdc40eb499344d0c16ddaaa61cf|b48f64|595246|2010|w|lt
Total Eclipse of the Heart|Bonnie Tyler|911445762|a1a60473e51bb722cb8b2de751b3808d|675f4d|231f20|1983|w|b
Abdel Kader|Rachid Taha, Khaled et Faudel|1584476|96abd3c99fc9d8f9fc0ae20c8f6525fe|7f4a0e|b5bb89|1998|f|
Baby I’m Yours|Breakbot|57630641|54403486bec2498124037df600a9e142|6f412f|a48270|2012|w|e
Giant|Calvin Harris|614756502|faa77ed242019d1c534e87da6bf153b0|d3cf4c|8b897f|2019|w|ek
Le chat|Pow woW|2149985|68c89f5157a2366279c20f5b6aba5568|f0ee69|af9133|1992|f|
Et c’est parti…|Nadiya|605895|1abd96d64e781e4d74fbc4f9138abc8c|e28f64|e7d3be|2004|f|
Yeux disent|Lomepal|431467462|22e619b06df70ddc64a5946c17bd353b|7b9ed5|d9928c|2017|f|r
Toca Toca|Fly Project|72756752|3cac91c5a481144dd2068b3b3892ff60|cc9e46|7a4b1d|2014|w|e
Sweet Darling|Fréro Delavega|81263832|bf5cd7b628d80f2f58e41f31ce7bd119|301634|8d6255|2014|f|
C’est ma terre|Christophe Maé|790967|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f|2008|f|
La loi de Murphy|Angèle|546875602|4a2360324af313f73b56fd1f7faaac88|9f5d41|92cce0|2018|f|
Mon précieux|Soprano|576857992|6654fc4964106a5e535f68aa8616f852|14bacf|78e0e9|2016|f|r
I’m On Fire|Bruce Springsteen|15586369|106f651bf559796879b90e83c50b3e96|9d1f30|e5d2c6|1985|w|k
You Make Me Feel…|Cobra Starship|14172440|faef9fe1b0d585254c87b0cf3c4868eb|d85db4|ce2966|2011|w|
It’s My Life|No Doubt|24246281|97b81fddd1fa280adb7ebc41c5a255e6|b0b3b4|252726|2004|w|
Do For Love|2Pac|12901222|c8013b36806e62f1f66decfac4db1f71|c59b51|e0cf97|1998|w|u
Girl, You’ll Be a Woman Soon|Urge Overkill|125978155|5b334ba1208e8ce2b0ecaa0db8bfdd05|6c5850|c3393d|1992|w|ck
María|Ricky Martin|13704581|f8e6944a9665236019347784149ce7c9|cc8c64|302623|1995|w|klt
Wouldn’t It Be Nice|The Beach Boys|3091978|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1966|w|k
Sorry I’m Here For Someone Else|Benson Boone|3245608751|c7d5adb6b77348cf17ee5712b61a19c1|ee5557|a52724|2025|w|
Boulevard of Broken Dreams|Green Day|427638182|82473dde6be27d6b576d5a4a8dfb5c83|ab4136|3ebcd2|2005|w|k
Si facile|Casseurs Flowters|112342326|c220d8041a9aaa615ad8ace82d28f6b2|e9c21c|126ca0|2015|f|r
Chop Suey!|System of a Down|15523781|6baa3ad626e859f67bbddae6528fd949|825c34|b59f8f|2001|w|k
Waves|Imagine Dragons|1809158097|7f7aae26b50cb046c872238b6a2a10c2|9e2025|25221d|2023|w|t
Fat Lip|Sum 41|1125079|4980c272257aa0c38dc2d22972b72dfe|aa887c|6b4d44|2001|w|k
Rue des étoiles|Grégoire|14338042|151c574d77a675b2a2911716fd1e3adb|dee1e3|323535|2008|f|
Wide Awake|Katy Perry|17135122|99578b0bb8c838383c414a5b62b5e15d|eaad2f|e4b09e|2012|w|
RITMO (Bad Boys For Life)|The Black Eyed Peas|772603752|39e98d2bd759fe5bf9dc95d0e8553424|db1625|eba031|2020|w|l
Inachevés|Casseurs Flowters|112342328|c220d8041a9aaa615ad8ace82d28f6b2|e9c21c|126ca0|2015|f|r
La bombe humaine|Téléphone|3256040|ccce447fcc5535ecdb97c0addf9edd59|e0e0e0|3a3a3a|1979|f|gp
Summer Of ’69|Bryan Adams|88902741|f5c062034dbbf74f9c158c51ba783871|b2ada5|706f69|1985|w|t
Tata Yoyo|Annie Cordy|3785416142|9ef2c1dc2b10c07fd9306e07f7d3b698|c3296e|df7f8f|1980|f|
Matchistador|-M-|66675153|62f1a97a0b42f07e2fd15936d9f9d3ac|8ab7e6|d9cf93|1997|f|g
Ferme les yeux et imagine-toi|Soprano et Blacko|576891442|068e22b2f7fcec6fddaa78ef09161580|c8a233|634124|2007|f|r
Stay Another Day|East 17|428735552|520485bd34fb2a93d1fde7c76f1cc617|1f6299|6da0b9|1994|w|
Rouge|Michel Sardou|908813|937a0a926122887bf2262a7a4b810100|c59065|705a50|1984|f|
Et dans 150 ans|Raphaël|3129435|368626f3f178b6925c036f0c76dc7335|202123|595d5e|2006|f|g
We Don’t Need Another Hero (Thunderdome)|Tina Turner|102271990|af3de3dfc186dc55265c9a26ac455e94|b2805f|c1bfc5|1985|w|
7 Years|Lukas Graham|121239412|f6cd3eb9df8634eb5cd2ca4ff0458a65|6c89c1|b57e4d|2016|w|
Le métèque|Georges Moustaki|2430025|c5972b1ec321d50f2cfef1d734d6cd78|162c2c|816632|1969|f|
Mandela Day|Simple Minds|3140535|664ba858fe9371ff03aca97065698103|c31f51|745397|1989|w|k
Blue Monday|New Order|131744046|197e425f52b7841c402437f34594a7bb|e0e0e0|f9c7f9|1983|w|
Saint Claude|Christine and the Queens|441137162|d9fcaf9ab19436cce27af945d86eea98|0a1438|b9b3a4|2014|f|
Feel So Close|Calvin Harris|13040252|d45400b10f16a8433f85b5ddef3bfafb|6d96b8|1b2e48|2012|w|e
Docteur Renaud, Mister Renard|Renaud|624630882|13cfd6d90bd4705e344bf8d4abc87868|883a1d|f3d188|2002|f|
Firestarter|The Prodigy|62126191|566d28d32080a6d82a2d4d145ea5ea7e|0f6d94|9c3a23|1996|w|e
Evidemment|Kendji Girac|1144321542|637416e6e46589cb40c47ae5bd1bfd26|790c11|935049|2020|f|b
Eyes Closed|Imagine Dragons|2726165731|980041bb2c42a9e0bcb40487206a298a|222222|898e73|2024|w|
Ecuador|Sash!|133204794|0f129de47fc2e4e3f9ec9ba385459e32|2ab9e7|0e6c8f|1997|w|e
Fais-moi une place|Julien Clerc|3516107|e2064c3fcadd713d3bb35d5efa26e1f1|8d8f4d|d8dde0|1990|f|
No Pole|Don Toliver|2170452207|1de09d4af3eef9cb4b21070dc6af8275|b83940|5b0e8c|2025|w|u
Long Train Runnin’|The Doobie Brothers|3616544|74b91372c66dbd964477b92cacca31f4|7aaae0|4f719c|1973|w|k
Et l’on n’y peut rien|Jean-Jacques Goldman|730231672|adea4070952b0590bdca686101ee7126|e0e0e0|8e99a8|2001|f|
Thong Song|Sisqo|2548870|83d86caacbc5a95f1638048252c01b85|940f17|bd7a74|2000|w|s
Journal perso II|Vald|4335820142|20c8f01a7fcb96025520f6a783668aa8|212121|6d6d6d|2019|f|r
Me and Mrs. Jones|Billy Paul|82321678|ada0e9ed5f3e01c4fde4cbefd8c71c8c|583d34|a59c9c|1973|w|bs
Le café|Oldelaf et Monsieur D|3078384|0481c315ddeaedf880f3b5d1e6fb48dd|e7b417|1b282a|2006|f|
Turn Me On|Kevin Lyttle|705531|0261ed55e0f9a9029cbd397b786c4847|cd6f59|694028|2004|w|
Or noir|Kaaris|71678137|1592d2a42e992da187cb70f12994677d|ae9a4c|212121|2013|f|r
Mon amie la rose|Françoise Hardy|7956107|5c94a709997e2900c7389a792dbbc838|ad8860|a4302f|1964|f|
Live Your Life|T.I.|383741911|797f88ddbe4364d743ea4b6e7598bb97|d3dbee|d4873c|2008|w|u
Laissons entrer le soleil|Julien Clerc|617719232|635de38192c5951f6f3566afcc173fbe|c7c9c3|1e2a26|1969|f|
Au summum|113|2166598|c038ded04297c6a8a3305a72a4512fce|9e8666|dbd628|2003|f|r
Un monde parfait|Ilona Mitrecey|1906328537|6219c58156fdf99d315759a0c7da86f2|c0397d|ebc853|2005|f|a
Knights of Cydonia|Muse|3590194|fc457d27a8c0b7fc6f9b56fb94e22a0d|ab4021|566ca7|2006|w|k
Qui peut me stopper|La Fouine et Canardo|568074|a655479e877b8121b9b8a260dc53220e|6e6862|b5a99d|2007|f|r
You’re Still The One|Shania Twain|731732292|f8d3b60f0f8bd40daa41935b21896d96|c89771|5e3c1d|1998|w|b
Get Up, Stand Up|Bob Marley|530300661|c43e3b1d83e0107dfff7e4238096fe5b|ca884f|674839|1973|w|
The Look|Roxette|3092167|146abb75ffd7ad263c7356ef413a9f69|33475b|e55f57|1989|w|
Les gens|Christophe Maé|781460662|8366c42729bfb9539d23f1604389973c|debb72|906636|2019|f|
Got My Mind Set on You|George Harrison|3164587|585edfcba5ab1d6e3949963dc5ad7a20|928daf|7d4337|1988|w|k
The Ballet Girl|Aden Foyer|2074593507|73a72c3c4fd795a00a314e849f9ec667|323436|dbdbd9|2023|w|
Calma|Pedro Capó|562886212|c7fff2082621c6f4c6a183f3955d617b|f0f27c|ea5b2b|2019|w|l
Ne partons pas fâchés|Raphaël|3129432|368626f3f178b6925c036f0c76dc7335|6a6e6d|212524|2005|f|g
3e sexe|Indochine|1077176|1278aec6174d02bdf5fd75995b81141a|b81e35|c8b0a5|1985|f|g
Run This Town|Jay-Z|90533115|e0edb930ad843bb002c04956a81ce7de|7d1e21|d2d1d5|2009|w|u
L’odeur du charbon|Dosseh|702098402|906faa3daf3be556b17439a0f1237399|d79b74|9c5c4b|2018|f|r
Le monde est stone|Fabienne Thibeault|789203152|5d55824e52e5173826f7e586e3b585e8|5f9dc9|255c84|1978|f|
Les nuits sans Kim Wilde|Laurent Voulzy|2170520|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e|1985|f|
La dernière danse (Ne rentre pas chez toi ce soir)|Slaï|604508|f17ffb9424c70143a737f94ba8158b00|854d2d|b68e5a|2004|f|
Fly|Ludovico Einaudi|1386411742|5a87ba5a470682fc0add7dfae644122b|af8344|68481d|2012|w|
Tombé pour la France|Étienne Daho|3456113|896ab8c9123c4bd84feb757df3fee9cd|eabf4a|3f2916|1985|f|
Sussudio|Phil Collins|122014992|898bc8349e4d55b9282af885975c372b|ae4622|39271d|1985|w|k
Lover Why|Century|15962094|da8f86c627a4ed32c30cc88c04ee827c|d7153e|efda59|1985|w|c
Ville de lumière|Gold|3785977722|d01567373bf8d7bae9c29237744ea033|eac767|aa8847|1986|f|g
Je vole|Michel Sardou|908790|958ffeca4c15633a7cb800ca70d20d16|dfa57c|1c302d|1978|f|bc
Dear Mama|2Pac|12901264|cc46ce618d538896071b62abd104cae9|b28c56|403627|1995|w|u
Dynamite|Taio Cruz|7063920|093915a9a544193d2bcaa78287cee34d|e8be50|7a5833|2010|w|
Elle a fait un bébé toute seule|Jean-Jacques Goldman|582170|24a55072848c478137621f3b79fc43db|cac7c1|231c26|1987|f|
Baby Love|The Supremes|1182497|2b54e7c2501c16d2c6cbe34e9d2c55ff|11331c|dcac7f|1964|w|
Trône|Booba|434591562|c35627fb50640d971702930cf469f594|c61f1c|6b1d1c|2017|f|r
Who|Jimin|2893833601|7c653cf9471ae173c46a704d7433bd68|6dbfb1|42776f|2025|w|
Hélène|Roch Voisine|602705|c3d7a8465d519c8a6335eb7061d7f552|d26e4f|7d4b3e|1989|f|
Without You|Mariah Carey|2442239035|b2a19bdb85ae451374e43b57cdf723f6|dfdbd9|a8968f|1994|f|b
Suga Suga|Baby Bash|2509102|98c657a324eb66cb5b37ebe718c0c3dd|b2af61|756b3e|2003|w|s
In the Shadows|The Rasmus|61914316|e6552cfa639f0bf22e13d980c1e6ebc7|262721|636955|2004|w|k
Armstrong|Claude Nougaro|1101590|d4a34113a8b04da499926e25c13a9322|caa082|8c644b|1965|f|
Cooler Than Me|Lucky Luke|676558852|ee289d19b6adea0748560c3b8d275297|8b9b13|212121|2020|w|e
Le France|Michel Sardou|774810282|e3c2c946a65b7944a8dd310ce8b96e8c|bb9265|e3c6b2|1975|f|
Je réalise|Sinik et James Blunt|15015565|be31f798437378da45c330bd1fffe25f|b4933e|5b4724|2007|f|r
Here With Me|Dido|962165|3eaae15d23993db3cd9c69ae113c4333|aa2731|181e2a|2001|w|
Pour oublier|Kendji Girac|532968192|9c83e02adbccf813735c9afc0198585c|f3dc82|d98d38|2018|f|
Je cours|Kyo|2527592691|28936f150b0e3ead6aa909cdb4327021|4fa899|d2c45a|2004|f|g
Popular|Nada Surf|6614902|967d9ff8976b791a63520d3e9742b517|7e613d|c79b5a|1996|w|
Wild Ones|Flo Rida|15269141|1d2540f454fad844251105b78ec4ea7b|c43c13|dbb018|2012|w|u
High Hopes|Pink Floyd|116914206|360dd6e6c37f0afe43d9d8621aff99f6|2b6cab|483726|1994|w|k
What’s Luv?|Fat Joe|3905124|cd032b913ab27874070b2fc0fef3bc93|9d252a|bd7976|2002|w|u
Ghost|Skip the Use|63564832|e9dc4fe71ca49514b4c4e4ca1b9817ca|535353|a7a7a7|2012|f|g
death bed (coffee for your head)|Powfu|871124582|85380bbb010f1b675c29ac06c6e343ea|b2a6ce|253454|2020|w|su
Blame|Calvin Harris|88936737|a72e5db10e9168cd6f5065fbe750cdbb|7ba6b9|262d35|2014|w|e
Breathe|The Prodigy|62126185|566d28d32080a6d82a2d4d145ea5ea7e|0f6d94|9c3a23|1996|w|e
First Class|Jack Harlow|1711360637|8aa3f894894c7c7dfcce5df9eccababd|e1d2ce|ae9f96|2022|w|u
Beautiful Girls|Sean Kingston|13705276|36694a91ac30b4e08d09bb2d505cf49f|a48369|634c3b|2007|w|u
Baker Street|Gerry Rafferty|3169189|a4a40656ade105b7010c58687a14bd06|be7867|363333|1978|w|k
Drop It Like It’s Hot|Snoop Dogg|1761305797|a0017427fdd2991b01fbfa92d101caa1|4b6061|939ba1|2004|w|u
Gloria|Laura Branigan|675801|ef2c07f1af2953220cc53d03da9238a7|d4b49d|683e38|1982|w|
Courage to Change|Sia|1090279852|373f8702d86889b52b8e1e939be30a14|6d6d6d|e0e0e0|2021|w|
My Girl|The Temptations|538643262|cf1e8f2557ef4c71da1e3203e841891b|cfbb67|7e694b|1964|w|s
Baby, I Love Your Way|Big Mountain|846215|bd1a6798645fb5cc63fd866668e8faa1|ac1f24|efd958|1994|w|
Immortelle|Lara Fabian|80920780|ca6e1eacbfd72e2037b8b3de2becca0c|9f8679|604f47|2001|f|
Unfinished Sympathy|Massive Attack|3157624|dab6a1e382fcc959e9a79f77e8276c5d|23221f|babab8|1991|w|e
Voilà c’est fini|Jean-Louis Aubert|3089507|22e416ccb83a3dac4cd2b864aed58ae8|b0211f|e0e0e0|1989|f|g
Hard Knock Life (Ghetto Anthem)|Jay-Z|377242021|a91ee0f0bf443234f141ff9c9ae148dd|1a2a27|5b7273|1998|w|u
C.R.E.A.M.|Wu-Tang Clan|541322|b7e83ef65099d5f01c84b1e2a8391f02|daa93e|61251b|1993|w|u
Linger|The Cranberries|1176440|29daf9a4798a4a4de0275446b77683c3|5c8ec1|b1cde5|1993|w|k
Summer Days|Martin Garrix|669567072|6c1e1b7c4c1545a2c3e6bd85a070129b|d22824|34737b|2019|w|e
Marly-Gomont|Kamini|105966812|f90cf9ecf503d07eb8b09bdbfd12a36b|524946|bab171|2006|f|r
Forget Me|Lewis Capaldi|1896602817|2cf19281366cc275c0575e683ba4fdf7|666e87|ddcecf|2022|w|
If You Don’t Know Me by Now|Simply Red|2477046|a54a3f7dca98a52cbaaeed00ae2e3937|e95ea0|392331|1989|w|
San ou (La rivière)|Dezil’|12322524|8e09cbc1f96204c973ea43e500fdba8d|a85823|bec02a|2005|f|
Take a Chance on Me|ABBA|884028|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1978|w|
Men in Black|Will Smith|626417|e06e37cd6c0b10dde07ff71b4a95fc2a|db663b|0f6a9b|1997|w|c
Pull marine|Isabelle Adjani|2112894|ab5123f0631ca9dafda5efd808a3a725|e5c992|958952|1983|f|
Les cactus|Jacques Dutronc|540428|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1966|f|t
Avant tu riais|Nekfeu et Clara Luciani|137260116|bac0ea75cfad929e85de82ee823cd638|2e3a84|92986d|2016|f|r
Dieu m’a donné la foi|Ophélie Winter|881109182|faab48a87a5cb1d42743f8f57b0b2940|a68751|62502d|1996|f|
Give It To Me|Timbaland|4685512|016ad07cfa4af4432d766abc25c9ee8c|b62d1e|192926|2007|w|u
Iko Iko (My Bestie)|Justin Wellington|1324559462|96b834af0523df5abf19dd40f59923c5|359f9f|89c9c8|2019|w|
Would I Lie To You?|Charles & Eddie|1806786907|41d82d36dbf9b4ed25024a1ef5b5bf5c|4d1b12|0e3c4d|1992|w|
Pieces|Sum 41|4242905|1b50ae0fd615a3a9c2f3956dea3e9da7|bb893e|202631|2004|w|k
BruxellesVie|Damso|366148521|bd1be3997cb1ec7452c5e39c9ea0decf|25292c|675e66|2016|f|r
Diego, libre dans sa tête|France Gall|61397421|9a238770cb099f99759153583ec160f7|eca750|f6d7a0|1981|f|b
If You Leave Me Now|Chicago|3616306|9fb83435f0d9bfee9397100320c59cfc|765b3f|a8a57c|1976|w|bk
Signed, Sealed, Delivered (I’m Yours)|Stevie Wonder|788643242|0c02b871a05443d19dd79e3ca4bc3865|954533|e6c089|1970|w|s
Les derniers marioles|Soso Maness et SCH|1368967262|7e57ff7f3a3a47d9942e675722ef5076|84a7cd|68574d|2021|f|r
Life Is Good|Future|847699482|b37cb4509f1e4bb8a4a4dfa5e55c4a8c|176f8e|b4cfcc|2020|w|l
Près des étoiles|Soprano|1480707692|cf380f0e8e6808df9c73ae0ba6418a53|253a6b|4c9ad6|2021|f|r
Strangers in the Night|Frank Sinatra|71483069|621c706e3416c6c52671ab7fe11878f6|1873aa|d3b087|1966|w|
Si seul|Orelsan|13789082|df92a3f9eece374346452bea687278f1|364f66|753a26|2011|f|r
Envole-moi|M. Pokora|62512442|f0a38c72ef9c847816b2457e27620c3a|c2a3a7|7e696d|2012|f|p
Ghostbusters|Ray Parker Jr.|969252|4201e26250029b62d4dfa76ad503a01b|e3c9c5|4a3a65|1984|w|cs
Strangers|Kenya Grace|2427437035|6e3e7d38cb73367bce8531754ded643d|1d3e5f|836263|2023|w|e
Tatoue-moi|Mikelangelo Loconte|3664980|95909e24bb21a434282a483766ef64b5|23201f|70696b|2009|f|
The Sun Always Shines on T.V.|a-ha|664115|e0ce8977ab98d73bcea00fc838ece034|978e8d|cdc6c1|1986|w|
She|Charles Aznavour|2516392261|c693011fd42aaec73c5a910fcc157815|cd3626|5e2517|1974|f|b
My Love|Route 94|2252792407|69da2bc61d1624fc3837cad12b12dd4f|6fc9d1|43767a|2014|w|e
Take My Breath|The Weeknd|1457107762|198af52fb6801a5881180232cb649f61|352e16|cf7252|2021|w|s
Chez Laurette|Michel Delpech|2232685|383a087d7e5812cd69ec0b503b75a48c|cddf3b|a5872b|1965|f|
Get Ur Freak On|Missy Elliott|671140|d506a6d8b28483240daee6f379fd866c|5197b0|375564|2001|w|s
Adieu|Lynda et Dadju|643371672|3c9d0b9fdfbe0e40ada551d52a4b8bac|c03d41|5e1d1e|2020|f|
Tu Es Mon Autre|Lara Fabian|80920774|ca6e1eacbfd72e2037b8b3de2becca0c|9f8679|604f47|2002|f|
Your Song|Billy Paul|82321688|ada0e9ed5f3e01c4fde4cbefd8c71c8c|583d34|a59c9c|1995|w|bs
Crazy Little Thing Called Love|Queen|4091936691|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90|1980|w|k
Gimme Love|Sia|2414222995|a13a99f0ded2c7e4022fda8d02e8a464|ecbcaa|b7876d|2024|w|
My Humps|The Black Eyed Peas|7375560|595ae492a34647054ea30d805096d5b5|6e0d0b|de833f|2005|w|u
DARE|Gorillaz|3129413|3dc29a565149240729afc08e1f251b46|855241|062a3c|2005|w|u
We Can’t Stop|Miley Cyrus|71137161|0e43d6341c659c4cd71e676fb13282e6|6c6097|eab9aa|2013|w|
Beautiful Mistakes|Maroon 5|1400843102|62d6f17a706ac04fdd3dccddfdb65653|d4815a|e8c0bd|2021|w|
Speed of Sound|Coldplay|3106508|8a1a3e7c5e46b5f763328d95431ac19a|06293c|d18527|2005|w|k
Et alors !|Shy’m|27465061|15705efc0b5e154c90ba94e64eda2708|b4ae91|eae8d7|2012|f|
Walking On Sunshine|Katrina & The Waves|3166724|1a81bcd5543be9705c0c66e57593a258|ea6339|494690|1985|w|t
Tu|Umberto Tozzi|1351336652|548f8f54e4472ead97baa8f399cf5ea8|236286|7b9fb7|1978|w|
Paris Latino|Bandolero|14750330|57bfed37f22ecfdb1189e2fe0390e471|eee751|dd6c44|1983|f|
Pour de vrai|Vianney|1086722812|19dfeff26cdeb92e77f315912b42989a|eae341|698ea6|2021|f|
Quelqu’un m’a dit|Carla Bruni|78749541|a39d91830dfb874e5bd61a4a9253e8c8|858a8d|515659|2002|f|
Funkytown|Lipps Inc.|1241609712|22c3b83d9c00899886508e1dffcf93ef|1169ac|d2698e|1980|w|dp
Arthur’s Theme (Best That You Can Do)|Christopher Cross|3872734|fad71d3f929454391385b7b962bbc945|b08066|c8b7b4|1981|w|
About Damn Time|Lizzo|1714545037|6381eb2d23c30ba8929eb31d3448e286|94644c|41281c|2022|w|
My Love Is Your Love|Whitney Houston|962260|5116544ed84bc468877d02fcfe4bf8f6|1b1332|c18e6f|1999|w|s
Purple Rain|Prince|2806039702|526d2d27a16da94b6f46fa4e786a34c9|e7af60|723f2d|1985|w|bc
Narcotic|Liquido|5105781|d87cbdc3b15fceae18aea54f94b74b7f|146ec5|127545|1999|w|
Nuit magique|Catherine Lara|2297773|2df1cbabc9fe28ceb172ccf5e25a13eb|b7d3d0|1e352f|1986|f|
Hier encore|Charles Aznavour|89311277|5a5023b673b3ae0517ead79dbd648753|b77c53|e4d3a7|1964|f|b
Aperture|Harry Styles|3791401032|fee004942feff253f7bbca63740ab519|494f58|c2a796|2026|w|e
Sorry Seems To Be The Hardest Word|Elton John|1113840|67b277679884b87ef6c39eb6cf222ee1|8cc6e3|e2e5dc|1977|w|
Yellow Submarine|The Beatles|116348724|c105ffd0f6855c565cd3a0be47a1ee31|d9b819|5f727d|1966|w|k
Ensemble|Jean-Jacques Goldman|730231662|adea4070952b0590bdca686101ee7126|e0e0e0|8e99a8|2001|f|
A Little Less Conversation|Elvis Presley|404045132|d967cd9b193020c408dd9edf45bd3acb|c2c8c9|5a5e5f|1968|w|k
Apologize|Timbaland et OneRepublic|646330622|9a7a05d1be89befc56f81d0c6401bd4f|ab9575|645040|2007|w|bu
Alors alors|Bigflo et Oli|422283312|488600fe310b0efbd91f6f99fb176032|517286|97afb3|2017|f|r
We Are Your Friends|Justice et Simian|2100102627|6145579303d9b737f71b8612084ea0ee|d52015|e7de17|2006|w|e
Walk This Way|Aerosmith|2061077777|0452f403863e9c216eff7e975da2c765|d3a255|935f40|1977|w|k
World, Hold On|Bob Sinclar|3420337441|a9af72308cf980e12a565fdb00d1ef7d|1075a4|70b3d4|2006|f|ept
Musique|France Gall|46328881|a4968d8ac96d991e2be32b312ab6a8bc|ece7d5|b5aa94|1977|f|dp
Ça fait mal|Christophe Maé|790954|213be29ac257cea4f89698f4e13b7b75|f9f5c7|e0c27f|2007|f|
When I Grow Up|The Pussycat Dolls|619976902|9cb7bd9ecd676c05b41128dc15eaf099|ee5654|eedb55|2008|w|
911|Damso|3016190831|6cc51dfb71ae254d9051f77cd54c30f1|2270c1|e46051|2020|f|r
Je viens du Sud|Michel Sardou|882932|e53e5f3d98300714b72dbe6903292035|d78f5c|30423a|1981|f|
How We Do|The Game|4586926|77812f497bc35690f4dab2269cd76424|b1121a|bb795f|2005|w|u
Hello|Lionel Richie|918048|3c8e66cb596759e815f12848a26c719c|9f9384|5d5345|1984|w|b
Smack My Bitch Up|The Prodigy|62126184|566d28d32080a6d82a2d4d145ea5ea7e|0f6d94|9c3a23|1997|w|e
I Could Be The One (Avicii Vs. Nicky Romero)|Avicii|63017512|932dfa45ef2413ce4dbe8bac14f5a300|95426a|3e3e40|2013|w|e
For You|Liam Payne|924577942|25f3126d7bb9c8176576c51fbbbc2d45|597285|bfd0cd|2018|w|
Dancing With A Stranger|Sam Smith|613138092|d0d05906fbe4effeae6bfb8797939342|d21615|66720b|2019|w|
Patience|Guns N’ Roses|1091041532|e4598a2fe01c6f65b0a2520aec20656e|9d9557|3b3c3b|1989|w|k
Lady D’Arbanville|Yusuf / Cat Stevens|1107005002|6bb823c471748aebca5810b5e86c1f17|b5c4a2|5f6656|1970|w|
Return of the Mack|Mark Morrison|703748|655e659d77faed4a3dca4f9c5a0fcd9e|3f4eac|783f2c|1996|w|s
Alive and Kicking|Simple Minds|4226402|f2a45aea62f39ba3967a132b18c4906f|212121|c2c2c2|1985|w|k
Stuck with U|Ariana Grande|953769542|1177b6a9a7204c4d5db714ab4ffc2448|a5a19e|dcd7d3|2020|w|
Dernier métro|Kendji Girac|1061321452|4f32f0d06cf8200476dd663479d3a926|7a9488|c1d3c2|2020|f|
People|Libianca|2056963067|0dda3f7dc6c530814d51c9cb6eca57be|764826|212121|2023|w|s
Am I Wrong|Nico & Vinz|74126483|cb60b7900486e2cf1ae2d91db86229ea|8a680e|d3c092|2014|w|
Fallait pas commencer|Lio|122543028|e9d39eb234886d0e34afc594880d0e1a|ee5751|892f29|1986|f|
Therefore I Am|Billie Eilish|1449740582|bb2880548dd3bc71fb97def2eedec130|89684b|c3a589|2021|w|
Ginza|J Balvin|127245209|fbd2bc7d9384674fb682e0df4c24d6ac|c5c014|5f584a|2015|w|l
Johnny, Johnny|Jeanne Mas|3099816|cf1710ad16a26d6997abfc537b68a94b|ed654a|f8b3e3|1985|f|
Troublemaker|Olly Murs|1003653522|2ac5f68932496e902ae25efbe49ebdca|d42c2c|d9d8d6|2012|w|
Dirty Deeds Done Dirt Cheap|AC/DC|92723000|b883fcb8dbd8aae4eee413c443aef952|87b0d3|cb9f70|1976|w|k
Miserlou|Dick Dale|3148811|dd5b034e7ebd047dc7a02a8ab5e5d7a8|eb8a30|5f2710|1962|w|k
Ambiance à l’africaine|Magic System|7827696|1d75c69c86598c091d14b37e771c49ae|d76b46|33754f|2011|f|
Locked Up|Akon|78869175|edcd5cfc4d0f6da3e7389e3507780348|710b0b|be7860|2004|w|s
Like That|Future, Metro Boomin et Kendrick Lamar|2715581062|2d20cf6d65607e406213afbb3b62ce0d|171634|6b3a43|2024|w|u
Jealous|Labrinth|1130640722|0c6b3af7f03fea43549c39ac0e957b5e|90602e|c5c09c|2014|w|s
Assurance vie|Alonzo et Ninho|639735672|c9e611985918c410574af3f83510d6e8|193b47|838c91|2019|f|r
Survive|Lewis Capaldi|3423848071|22a3bcecf96f272155d74b680e3197bb|6c2e2e|b68580|2025|w|
Ziggy Stardust|David Bowie|107471936|23bdeda0503dec55e7ba6a9f56d0c3c2|b67d45|59422e|1972|w|
When I’m Gone|Eminem|1109744|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2005|w|u
Sing|Ed Sheeran|79875048|b1d763da698c38bde6a526c8220ca0ea|1abb4f|0c3b19|2014|w|
Stach Stach|Bratisla Boys|1783688757|1a2c2ff244e4f58b19bab9d164c38dc4|9b2325|d1ca3b|2002|f|
Tes yeux noirs|Indochine|1048928|2e93649109f0e03efa75c91b995114b7|9ea3a6|221f24|1986|f|g
Babacar|France Gall|61397213|67ac8a9aa573b1d762aeb29b8ad9952b|eda693|e1e0e0|1987|f|
Je suis chez moi|Black M|128950996|7fa6a4fbd2d983c81945dd1b006a054b|e0e0e0|8b8a8b|2016|f|r
Taken|Kalash|124218504|55878f509b3972d6fc1d3a064e72c8a7|a18568|15232d|2016|f|r
Loup garou|Maître Gims et Sofiane|475838942|851d6f7fc4bf27e877c33dda47002dde|adbdbc|272e2f|2017|f|r
Madness|Muse|60946207|dffef0ec67705fdca2b1dd9f55a5abb3|45508d|8a6748|2012|w|k
The Business|Tiësto|1087667882|664cd2e671f05f3f8f1e0bbd710e082d|86a06d|1e4818|2021|w|e
Don’t You Want Me|The Human League|3092940|48b77b8c1f7cab7d2ac16ce70440ea03|e48351|1174ad|1981|w|k
DNA.|Kendrick Lamar|350171251|7ce6b8452fae425557067db6e6a1cad5|dc1618|6e3b48|2017|w|u
Walk This Way|Run-DMC et Aerosmith|994702|6d818c116450680a05bf66d5cc146e6f|7c6e46|3e2e28|1986|w|u
Fan|Pascal Obispo|3470932411|5ecb7bde8a0be543d2e27644d6f3e83e|eb508b|896752|2003|f|
yes, and?|Ariana Grande|2614318122|eca6766746c9ad358c208df95fc3ec2c|e49652|4a2307|2024|w|
Mon papa à moi est un gangster|Stomy Bugsy|1041554|4750c4101076cede1da2e3d375b43005|0d1b35|686d55|1996|f|r
Dans ma rue|Doc Gynéco|3134130|d341f51cee249dafd63447c63797c000|866831|cececa|1996|f|r
Propuesta indecente|Romeo Santos|69305455|b5477cc2ddd3f8037e91bd49b8e79fc5|cb295a|ca7692|2013|w|l
Because You Move Me|Tinlicker|378940811|0def64b1e1a152be2cad2cb230472f67|385241|838f65|2017|w|e
Burning Heart|Survivor|576423|e66b5d3a40f69690c1633afb73cc590c|893633|2d1f1e|1986|w|c
I Love You Always Forever|Donna Lewis|846048|89e19d3a111e51a5241d439c91986313|e89589|dae7da|1996|w|
Enfants du désert|Diam’s|4673394|8e4e9f604e37f1f32caaeae326d5fe94|323739|858b81|2009|f|r
Don’t Stop|Fleetwood Mac|63480989|9732751ce91d786dcf30069853697078|f9f3c7|212526|1977|w|k
Numb|Linkin Park|14629005|882448ab63952aa16e502c82db2df160|a59374|5a5342|2004|w|k
L’amour toujours|Gigi D’Agostino|61751399|3febc57183cf6f301a3cff0a052b8639|0d1169|0e6b91|1999|w|
Whatever|Kygo|2615621912|81122a1cd6f057ba510cfb6673601df0|356792|d89186|2024|w|e
Fame|Irene Cara|647797132|b4d8e0d6647791cd8b1b8f80a12749c4|da161e|dd6469|1980|w|cp
Dolce vita|Ryan Paris|914062362|c7a7d5eb7477407ff252d48ca1a48950|f2da7c|46443e|1983|w|
Carry on Wayward Son|Kansas|4006895|3d01ed3162eb6f05659971155eec7336|4b3331|cdc2b8|1977|w|k
Chanson populaire|Claude François|535680|73ca3dfde145cc850326ef1de8960384|cb7161|e1d9d3|1973|f|
Pourvu qu’elles soient douces|Mylène Farmer|7313318|b79d15b565205afb8540ab5638f22353|e47120|992d1c|1988|f|
Save a Prayer|Duran Duran|4127469|c3ef1ffaad88a51594e210a1075c2f1c|80132a|a87e8a|1982|w|
I Hate This Part|The Pussycat Dolls|619976932|9cb7bd9ecd676c05b41128dc15eaf099|ee5654|eedb55|2009|w|
Radioactive|Imagine Dragons|74506420|5a9b455a74efc743c79e1b50030f0440|990f11|3e302f|2013|w|k
Rosanna|Toto|1079628|153332e88a14255a8c3d5959a5a21882|c62a37|463730|1982|w|
Bed Of Roses|Bon Jovi|74628110|4a2821c5cfa61955ddd982c15cc21882|a28e83|d6c4ba|1993|w|bk
Nathalie|Gilbert Bécaud|3105016|99636bd2b30ad42b4a71194b2efb95e3|a59d7e|212121|1964|f|
In My Bones|Ray Dalton|845209962|463536547e24c1e9bf5243479ab45aac|cd9a53|f3d7a4|2020|w|e
Happy Together|The Turtles|2043943|f4c9d49cd251dd538e9f38ff83e3f46c|6e3c1f|d0d7cb|1967|w|k
Les étoiles vagabondes|Nekfeu|698747182|853d2682fcb082898db6e114baea0309|b64669|4b585f|2019|f|r
Live to Tell|Madonna|678369|43a8e2b1b035391f58b0927cf1040bc4|3c3861|d7d3df|1986|w|
All the Stars|Kendrick Lamar et SZA|456965032|85a8f14b8f104b4d617cff2efd0e2e35|212121|8e8984|2018|w|cu
They Don’t Care About Us|Michael Jackson|8164642|fbed9a8cfcdd8a5e48cebbea8d8078ea|4f141c|9e5d51|1996|w|
Symphony|Imagine Dragons|1809158027|7f7aae26b50cb046c872238b6a2a10c2|9e2025|25221d|2023|w|
Miracle|Calvin Harris|2182322087|5d0eb93aa3aa10117214550413ebf959|84ce68|bce622|2023|w|e
GIRL LIKE ME|The Black Eyed Peas|990604232|5f69e64c44314ff6b1422829afe08503|249895|c97334|2021|w|l
Don’t You (Forget About Me)|Simple Minds|5079647|bb130f715d3039274d0526424f00b693|d39981|eed5cc|1985|w|c
You Really Got Me|The Kinks|2319655705|1b596a84c146718d2848c43af4bf7a18|eaf06c|202954|1964|w|
Crocodile Rock|Elton John|1124103|9faa70be1a2e8d8d270fd1c913e715ce|e3a989|956156|1973|w|
Ameno|ERA|877655|b6afa992d746d7ec9d9977d8e7921f98|8e6821|32431f|1997|f|
À bicyclette|Yves Montand|2296224|ab7a066bc97ed50e57d4c6669a426ba0|abcc86|d9151b|1968|f|
Common People|Pulp|910074|d9ad01bd9de95f5a8ed88ea31799c81c|1c2620|d09f64|1995|w|
À ma place|Axel Bauer|922213|4bb05d1f18c71b5feef63fa43be02098|da1d21|dcc531|2001|f|g
La voix des sages|Yannick Noah|858943|a0fe822942593f487bd4be1e34d37ea5|ba4c37|db9980|2001|f|
Sur un air latino|Lorie|2522298381|2028125354554244f34d6bcc5ea0b03b|b05532|d19c70|2003|f|
One More Night|Phil Collins|122015000|898bc8349e4d55b9282af885975c372b|ae4622|39271d|1985|w|bk
Anaconda|Nicki Minaj|91543346|ebbcc26be4391b139475aed5ce6a6c3e|b44684|212121|2014|w|u
La danse des canards|J.J. Lionel|254954|e125961db1ff8eb4be66fda91b140287|184ac8|0a1a66|1981|f|pt
Jeanne|Laurent Voulzy|14882624|cf9e0e371dd5696ce60400503f77716c|ebc295|4c505b|2012|f|
Samba de Janeiro|Bellini|1822997377|c7f9d5dc4aa235c3d02bfbea3539152e|e66a17|edd744|1997|w|elpt
Avenir|Louane|3260573431|990bf2180240180a175ef5a316857aaa|db8296|383d47|2015|f|
Voici les clés|Gérard Lenorman|1041861|76cdeb6da41593e05d4cffbad6d17322|ece242|204471|1977|f|
Hooked On A Feeling|Blue Swede|3402413|8de15d7cb4e643beed105999aedcda26|eecf51|618fb6|1974|w|ck
Arc-en-ciel|Booba|679781622|155c737a574a2720ebecf284842c2dec|333333|676767|2019|f|r
Arranca|Becky G|2170492547|5822d518ef55b5bef4bb9f404ca20d38|b9e3f7|6bbdde|2023|w|l
Belly Dancer|Imanbek|1650410302|4c34a42da38a54a38c92edf7e850898c|903157|425f8d|2022|w|e
Your Idol|Saja Boys|3412534611|e54bda0628749119f7a9a05b71b40283|a6abd9|962250|2025|w|
Life is a Highway|Rascal Flatts|128948754|619de6393fcae78ae199d38324ed611c|c4131e|764145|2006|w|c
Young Hearts Run Free|Candi Staton|720737|567816dfe51e9cf3c74ba4632684f4a8|d99c6f|718ab1|1976|w|cds
La bonne étoile|-M-|3130096|1e2faae14c7a7d6f0c2b0e35a41bce2f|b27999|292824|2003|f|g
Non, je ne regrette rien|Édith Piaf|3156614|027a79885c0c4ce70cb058c35128634b|832e27|212121|1960|f|
Ratpi World|Booba|1218186792|d93af0d0318e5dea2f501f921af87f64|da1b16|d1c719|2021|f|r
Art de rue|Fonky Family|75212311|3631c8cdbead3d34e48d3e41c551bb5f|4f463c|9c9792|2001|f|r
Superstar|Jamelia|1855814847|231f1c30756ddddfa4f1c8b06cdea2c6|c27951|584130|2004|w|
California|Mylène Farmer|2162251|af6887d3a0472a03f894ee72dfa394b4|ececd5|c6b693|1996|f|
Eyes Closed|Ed Sheeran|2196044807|84254ff83cd57208458a37187dc3cf17|e7cc17|9d8c35|2023|w|
Ay vamos|J Balvin|84700555|989999970efbd01232b370df921710d9|d0cfcb|5d5d55|2014|w|l
Parlez-moi de lui|Nicole Croisille|3869281431|511048cdacb0bce391b75d8dcac1be6b|d31568|bdc2c3|1973|f|
Ma révérence|Véronique Sanson|800699|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1979|f|
La poupée qui fait non|Michel Polnareff|1150885|40c841e93cdf64f89a4a6d8eb8aa107c|f2c57f|c67454|1966|f|
Hurt|Christina Aguilera|62417695|50e93fece1d380eae198cb481c884cb7|e0bd87|c5773e|2007|w|
Rap catéchisme|Freeze Corleone et Alpha Wann|1056401452|b1992b21b96b9ba7b10af14ad49d842d|4d4d4d|b3b3b3|2020|f|r
La rage|Keny Arkana|615784812|5b1d9d8f0841e890a562114dfefc992f|9d5a14|392410|2006|f|r
Someone Like You|Adele|1174603092|dc1ce848d830ecc93521be5a78350364|3d3e42|898b8f|2011|w|b
Vente pa’ ca|Ricky Martin et Maluma|132634800|cb096d37b50d70848b046eabb5e9c936|cccccc|3d3d3d|2016|w|l
A Milli|Lil Wayne|2124739|88745de8073d0cebfd86ee856b39ab9e|88664c|b1b9ae|2008|w|u
Duel au soleil|Étienne Daho|3456574|a15555dc417f3a6335dc39550531db5b|2a2824|e5e5dc|1986|f|
Disque d’or|Sexion d’Assaut|62119121|8039cea315e3ee29bb5c06b05c54d0a8|2b252c|726b70|2012|f|r
Simple et funky|Alliance Ethnik|3088069|af5a39f2ffeeb7e3fdf96e068914512f|07234c|606c79|1995|f|r
Black Magic Woman|Santana|81001890|99e57aff65c9bfa26bc9d638a907189d|6d422e|e3dbcc|1970|w|l
Trampoline|SHAED|3357534091|cf79d9db203db5d2c53a3bb8349efef5|bb8961|5b3f2c|2019|w|
Mad World|Gary Jules|9581200|2809b512db0fe43979d4ea8e5505fb97|426589|be7584|2003|w|bck
Bad|David Guetta|76520669|a182e40b1d5d8ec15d77e800a474896b|50de16|d91616|2014|f|e
La fête|Amir|1072855582|39e69697cfbbc8d0ec2fc9976e7611f8|586cab|dd9d9e|2020|f|
He’s the Greatest Dancer|Sister Sledge|691615|e434c70603ed162faec3e65b326dd833|6e5d93|a39bbd|1979|w|dps
Club Can’t Handle Me|Flo Rida|7663136|de57eae548c0ba872aa065945bff953a|90171b|281c1c|2010|w|u
I Feel Love|Donna Summer|1560033|ea1606754d544698a6a711301e0c7082|cf8266|e9ceb8|1977|w|dp
Lili Voulait aller danser|Julien Clerc|136331684|0ad4b7c7a7c65f81f3b4bd91f463bbd6|bbbcbc|696b6b|1982|f|
The Sweetest Taboo|Sade|1030651942|336e00b554c028d58b7c432c38581997|2e2a3a|ccc9c9|1986|w|
I Knew It, I Knew You|Taylor Swift|4058916481|3524f60445caca0b06a75c30f1e9817c|d99229|912e23|2026|w|
Disco Maghreb|DJ Snake|1773107437|9f2e5bd484a4b879fe1ccdcdd57ff745|efef5f|ee554e|2022|w|e
Bad Memories|Meduza|1826426337|255d2dd3235a5ed41eaa6cb09a84edc9|7a4b1a|bf9e45|2022|w|e
Ces gens-là|Jacques Brel|1523343152|65c6b29ff41f64f243fe95cdffb0fd55|974a16|da7a49|1965|f|
Man! I Feel Like A Woman!|Shania Twain|731732392|f8d3b60f0f8bd40daa41935b21896d96|c89771|5e3c1d|1999|w|
Désir, désir, Pt. 1|Laurent Voulzy et Véronique Jannot|2170519|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e|1984|f|
Nikita|Elton John|1146286|255444f7eb6ad95d948fc099ed1d66dd|e0e0e0|2f2b2d|1986|w|
Si j’avais un marteau|Claude François|5702248|42081678ef2e95cfd4a92f895b8516b3|225688|efa76f|1963|f|
Love Story|Taylor Swift|1332676982|cce4e99be496acc9dc2e4365c5b288fc|5e3f22|dec084|2008|w|
Savage Love (Laxed - Siren Beat)|Jawsh 685|986939372|28d40bc883db4866c43f06fd82ab5153|212121|c8c8c8|2020|w|
La musique que j’aime|Johnny Hallyday|424782042|4c7b003542edc8a2712951f03d6e408d|cfd2d6|8e9ea8|1973|f|
À la bien|Soprano|576891412|068e22b2f7fcec6fddaa78ef09161580|c8a233|634124|2007|f|r
J’avais pas les mots|La Fouine|62083307|b7d4d7e5236829502558b9dc36d4fa44|272826|67665f|2012|f|r
Tu ne m’as pas laissé le temps|David Hallyday|922236|50f9fb61c4c1e7648d5185b02a13dbd7|caa956|8f6730|1999|f|
Jumpin’ Jack Flash|The Rolling Stones|16702522|eae6c5d63a8bb21228925ae8fbd9d1e0|b48d50|5c4632|1968|w|k
Hate That I Love You|Rihanna|925111|91276466fbc876d96be9e6926060af60|309a9d|b5292f|2008|w|
Lost on You|LP|3785938712|1820858941ca95542f36c3dac0f134f9|edead3|8d897b|2016|w|
Toosie Slide|Drake|919708552|d2216c368d2223ebf839fa09cd90c150|8fb8d3|4c7198|2020|w|u
Break My Soul|Beyoncé|1842063507|2242a8d11b770d4d617afc02553510a8|212121|ad826b|2022|w|
Civilisation|Orelsan|1544258442|974e863966461c44768f0732752695c9|2c7296|ac1e1d|2021|f|r
The Promise|When In Rome|3218408|9711b3c62b19c9e1d23e6789dd819ef1|7a91ae|d12315|1989|w|k
A Girl Like You|Edwyn Collins|14282849|e39a6451ef05f3ee4129e3a81a93e5c5|d9d7d2|706d68|1995|w|k
Lalalove You|BB Brunes|4611558|69f53357128faff4938f01d404b7b27c|e8bccd|802733|2009|f|g
Alabina (La vérité si je mens)|Alabina|888369|8f875189a6680ad58b75f6bfb02939ca|db7a28|844920|1996|f|e
Starlight|The Supermen Lovers|3412535111|6dae429c8d53b8a6ab4a0e5f3c592924|d48923|e5cb68|2001|f|e
Laisse tomber les filles|France Gall|110873534|7d4e97cd4ba210a57a7900729f6580f5|cd1495|9f4e33|1964|f|t
My All|Mariah Carey|15175178|cd2b6f316d1a213e1b3dc27934f7d48a|835733|d5a26d|1998|f|e
Cecilia|Simon and Garfunkel|13174766|6f7036f2c3632d9e1df142f1078cb5c1|6b6a54|8e9c99|1970|w|
ROXANNE|Arizona Zervas|806698322|1306297f553065dfd70701837045b41f|e0e0e0|212121|2020|w|u
Je saigne encore|Kyo|613642|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2|2003|f|g
Don’t Phunk with My Heart|Black Eyed Peas|7375557|595ae492a34647054ea30d805096d5b5|700b0b|b5873e|2005|w|u
Toka|Sofiane|402865092|9cb14c469aaa8906f8af40abaefc039b|b0a192|e7e6d9|2017|f|r
Musulmanes|Michel Sardou|2122907|836ec09b77e4f2d22193507de3ba3b77|eb8a65|433627|1986|f|
Pas beaux|Vitaa et Slimane|715881722|36d3a38ba6291de117657359980ce743|603a2c|06183c|2019|f|
Mini Kawoulé|Jessy Matador|3765177|f5a503879611e6a537b870ba1377652f|866841|312a23|2009|f|e
OMG|Usher|15597227|f1aa5306342e4098b0cc8328bff78b75|4a427e|211a38|2010|w|s
Wanted Dead Or Alive|Bon Jovi|538586992|f513327c13908b0def56f1fa0ca79789|b72e2c|d9cfc4|1987|w|
One Way Ticket|Eruption|13020403|e686eca29b2d775d5f8deec5093cb2b6|68bcb4|1a7a64|1979|w|
La Bamba|Los Lobos|3819736|875dc42ec4e9fe432cc7b3f4047a43ac|a3553d|1e2225|1987|w|klt
You Win Again|Bee Gees|350027821|ff58c365559fb6061db49dbdcfdf2287|3d4884|dac494|1987|w|
Autodestruction|Sinik|15015520|e1c00c174dfb75033b0120c4df4df2e9|aa815f|5b3e28|2006|f|r
You Keep Me Hangin’ On|Kim Wilde|70646929|17fe6b02a891d9e057f3536521478d05|26778f|ee5658|1986|w|
Pour le plaisir|Herbert Leonard|142785622|32efe7039ad95404780744d31b86f157|b9a28c|33356f|1981|f|b
La mamma|Charles Aznavour|70094627|8bf1d77226a76ef86464094cab158461|9d8d4a|232320|1963|f|
Won’t Get Fooled Again|The Who|2121813|077c3e89663134e653f97a6e85be7662|666465|939ba3|1971|w|k
All About That Bass|Meghan Trainor|113420702|14f6b5d6ab06d3bc46b15c67c15305f1|c37279|d7c89e|2014|w|
Like A G6|Far East Movement|7180013|79e50cdd2d0e1b765d4122cdb211dbf2|6c4465|241b29|2010|w|
Mozart capitaine Jackson|Leto et Ninho|1650790072|66717a8044b56d1a70a52dcbbf4dcc95|121db8|1c2326|2020|f|r
Sabotage|Beastie Boys|3119536|fa78eb123d50cb183e6089746364a66b|906353|b7aca9|1994|w|u
Do You Really Want To Hurt Me|Culture Club|3152785|d81a729eef520198f77d3de7e0fb6458|cd6f60|f5b49c|1982|w|
It’s My Life|Dr. Alban|3801448032|fb14c5fc2f70dd658f5035aeaaa6f39a|0f2948|c3cece|1992|w|
Don’t Let Me Be Misunderstood|Santa Esmeralda|11567131|204abe7a445798c3d8b9ca165a0aa78b|ead52c|706c23|1977|w|
Sowing The Seeds Of Love|Tears for Fears|424565872|daa2caead59575a02daaa6ba32da2b1f|e7ad17|673c21|1989|w|
Allo le monde|Pauline|3109640|2ddc25b8a3d98801695a4c1a2bd391e0|e8c0a0|a18278|2008|f|
La Madrague|Brigitte Bardot|1093562|34456d7be935799832fbfde3a2ddab9b|b1e0c8|915e36|1963|f|
Les histoires d’A.|Les Rita Mitsouko|355704301|ec1c76719d70bbc90a0c26533e181c1a|e0e0e0|8e8e8e|1986|f|g
Toi et moi|Tryo|56889651|8338c70609aa2c02cb7ddcd6b9327ad4|487077|d6c29b|2008|f|g
You’re So Vain|Carly Simon|766109|dffbd4c132c49cfcc34f0670056f6e69|d49269|192829|1973|w|
Rêver|Mylène Farmer|2162258|af6887d3a0472a03f894ee72dfa394b4|ececd5|beb092|1996|f|
Cannonball|The Breeders|378817711|50acacb956013c9fb5d26164895d6dff|c42b2a|7abb44|1994|w|k
Take A Bow|Rihanna|925119|91276466fbc876d96be9e6926060af60|309a9d|b5292f|2008|w|
Allô maman bobo|Alain Souchon|2246521|d7e4efc2991a5ffa61a53c42c82e26dd|1d2c16|8e8a82|1977|f|
Un jour en France|Noir Désir|85986305|feb2b367b05b4701600c50e707b90b0b|0e668d|5591b2|1996|f|g
Waiting for a Girl like You|Foreigner|977947|88e63fb246cb108a8fe6da4986a47a9b|9b5f20|271f1b|1982|w|k
Salut à toi|Bérurier Noir|2102731147|fd83a04038f8087df3661b8fe94b1b1d|cd343e|116fad|1985|f|g
Love Is All Around|Wet Wet Wet|2963317|ae5239079a76ce9f1efdd3c5afce07fe|8c3a45|c093ae|1994|w|ck
Music Sounds Better with You|Stardust|695110932|ee56e4b369c91ad8d2c9f7b419d5f600|0f233e|e9cb92|1998|f|ep
Pochon bleu|Naps|363542501|f4f49a427ee554e0a91c9566805b7e94|122e95|169ee1|2017|f|r
Baila Baila Baila|Ozuna|820200292|53a787af01844391a3f59f2dc1b59e9a|cedd2c|8ba13a|2019|w|l
Dura|Daddy Yankee|449537242|6452939ae7a063e167e5c25d91082af3|e7be17|d41525|2018|w|l
Don’t Matter|Akon|979050|bc4d98904d61661cc6d7dd53745340d0|f1d476|91653c|2007|w|u
Don’t Get Me Wrong|Pretenders|661228|9a8d4fca05b3707b7c9ceb6707a8ed9e|e35e76|212121|1987|w|
Sur la route|Raphaël et Jean-Louis Aubert|3299776|155f1c941de9ea8edac8f2739c94549b|e65e43|cfc5c1|2003|f|g
Étienne|Guesch Patti|2652972922|054bc53c30058b8ca1d91588585a4f93|c0ba1e|4e4d46|1988|f|
Del Mar|Ozuna|1065099142|815c3d27a09949d79ad5e92b675aea60|42b0a4|aae6e1|2021|w|l
Don’t Leave Me This Way|The Communards|428735742|5656707f92ecf4d061614498b9d926e8|af1126|cf1439|1986|w|d
Donne-moi ton cœur|Louane|1006856112|f68d38832f70dbcd1aa165df946e14f9|ae806b|8f351c|2020|f|
positions|Ariana Grande|1126047002|82043641a4e2852b1794110b74a302e8|58746b|dad0cd|2020|w|
99 Red Balloons|Nena|3786206012|568fa4197d547efe4c6aec1c087ab57b|29b8e9|c53d50|1984|w|
For What It’s Worth|Buffalo Springfield|3586842|de98562b7545028f24b037e5576721b8|bc353c|4a1119|1967|w|
One More Try|George Michael|8146782|f24a4351040ae09175cbd775607aafe6|966348|261f1c|1988|w|
Sans rémission|Fonky Family|1036269|df129899b89a5c2968a0a340fbaedc69|b09e47|c6c099|1998|f|r
Underneath Your Clothes|Shakira|15210161|3c50690401eed099df05e72f5080af1b|e0ae73|8c653e|2002|w|l
Couleur menthe à l’eau|Eddy Mitchell|502755302|1b46412159d5c036a730c0974b00604f|9c462a|db8c71|1980|f|g
Sweet Nothing|Calvin Harris|60977514|850f98d19664c141f4e0cc4c75fd0574|511c18|9c5f3a|2012|w|e
We Don’t Talk About Bruno|Carolina Gaitán|1550821762|544f44cd8f85e39223f29cec37a5446e|06243c|afad5f|2021|w|ac
Hello|Adele|1174604652|55a45989edf6f4ed46793986d5a0b190|2b2a28|716f6a|2015|w|b
Bennie And The Jets|Elton John|75859735|b34f389d15bcc5842d140c9c29e3bbd5|c7b597|8a674a|1974|w|k
Reach Out I’ll Be There|Four Tops|90265961|6def872d9edbf26bcc7d023caeaffb03|be453f|e2cacb|1966|w|s
Il tape sur des bambous|Philippe Lavil|1132232|43142347b1c68dd574e61864f039ddd0|3794c2|38595d|1982|f|p
Retiens la nuit|Johnny Hallyday|2178419|5ee5623f99668e0a0d6045d6f5a3236f|91251f|cac1b5|1961|f|
I’m A Slave 4 U|Britney Spears|540191|f2da1d30e3232ebcf663cb466be034e8|18addb|0f5d9b|2001|w|
You Make My Dreams (Come True)|Daryl Hall & John Oates|546004|9ff06c491d9ebb7741ddd49ceb273f80|c3bfbe|8e8a88|1981|w|
Sache que je|Jean-Jacques Goldman|581839|bd7f6c7f59e696d994620c2fd6e1e96c|c5b097|836950|1997|f|
Suzanne|Leonard Cohen|830880|bbbb539d7a5275b8c439a38c6f86a1c9|677078|1f2c33|1967|w|
Scatman’s World|Scatman John|99359996|0fc1a267e695932c7d85b9223e6cc1d0|567477|2b2f34|1995|w|
Help myself (Nous ne faisons que passer)|Gaëtan Roussel|4352282662|6d98451538befb1af2042f25d39f10d0|c5ae6b|706d67|2010|f|g
I Wish It Would Rain Down|Phil Collins|134036250|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1990|w|k
Essence|Wizkid et Tems|1102672222|ee712ec0084d50159ae6564de833ce12|b2ae9f|655f5c|2020|w|s
Bonnie and Clyde|Serge Gainsbourg et Brigitte Bardot|508426652|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336|1968|f|
Akimbo|Ziak|1547202582|ca24f06bf5082111f76d1318ba32736e|272727|636363|2021|f|r
Le cœur grenadine|Laurent Voulzy|2484744|7372c61a2e925997409452f75b5bc82b|dc6754|76362a|1979|f|
That’s the Way It Is|Céline Dion|14552286|177346106112348e15ec4f9add0c1ef4|865735|d4a770|2000|f|
Bridge Over Troubled Water|Simon and Garfunkel|13174764|6f7036f2c3632d9e1df142f1078cb5c1|6b6a54|8e9c99|1970|w|b
Sexual Healing|Marvin Gaye|851867|295fc7b07a69b60e4b95315940d4336b|d59e40|6b4729|1982|w|s
Down The Road|C2C|54519711|fb2b1fbdb9779c146ef7bee3c4d00507|bd8433|41acba|2012|f|e
ROCKSTAR|DaBaby|932661672|945d96da8abf5a9457974d83298ee384|1047a0|492423|2020|w|u
Free|Ultra Naté|3803003322|9584512a8b1e0a9a914b255aee1f4822|73a8aa|eeded3|1997|w|e
Kiki|Julien Doré|1533370592|fac448069e26f4b338ef13fc0dd6229c|f9c7d6|ed4c8e|2021|f|
Evacuate The Dancefloor|Cascada|13393735|45db415a9431df0f4a579aa233284986|5f1a39|e3c6b7|2009|w|e
Diamant Noir|Werenoi|3340400141|db66b23338493f989c9225348f867e17|3b3f42|60676d|2025|f|r
Hey Boy Hey Girl|The Chemical Brothers|3135034|269d141e05d38d3bad414f16b8f047fe|e99f63|7fbae1|1999|w|e
I Keep Forgettin’ (Every Time You’re Near)|Michael McDonald|5617796|148bb779819b7ec7632d0d5f669690c5|322821|b8b0a2|1982|w|k
PILLOWTALK|ZAYN|118204446|1884f804fed656229c6848c85fea9950|6e6e6e|e1e0e1|2016|w|eks
Ma mélodie|Dry|1448759992|a64de919edc882335f063bd5994b513e|98b15c|626c3f|2012|f|r
Falling|Trevor Daniel|1421190662|cc0e84969e5451f87f8c320ed7eb3248|bc9928|b2424f|2020|w|
Molly|Gazo|1757980907|c02296c60e79c3601dce65e5bdf76054|c83d27|8a9db4|2022|f|r
Everything I Own|Boy George|3152786|d81a729eef520198f77d3de7e0fb6458|cd6f60|f5b49c|1987|w|
Le retour du rap français|Kery James|365935951|691d58d6dca5f0f0b92668a3097c2ef8|86695c|c9b6a9|2008|f|r
Tee|Lomepal|1888293837|9e8e8d980daf3a27959953f686ebf348|c9996f|87b1cf|2022|f|r
Time in a Bottle|Jim Croce|3785935112|b25caf55707287d52b4207fe597f0308|e7be86|7e311d|1974|w|k
Unchain My Heart|Joe Cocker|3126343|923029dc4f804c6fb40ffa8578404b43|f2da9f|b89d6e|1987|w|
Je viens du Sud|Chimène Badi|908960|22133e877e55bf057ee1301476816d18|6a4593|9d7ac8|2005|f|
2 Become 1|Spice Girls|3133740|18c4f2d9608910a2b8eb1835052e895b|c3352b|e0e0e0|1996|w|
Vancouver|Véronique Sanson|800659|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1976|f|
Mon pays|Faudel|391533052|f3139177760d70de93b50b727d9ffba0|e5c79b|706e4d|2006|f|
Blue (Da Ba Dee)|Eiffel 65|89629717|4413792d4e41060db54f7570dba9b8b8|251d26|d0d0ef|1999|w|p
Mistletoe and Wine|Cliff Richard|3420982|00d28cf9e48e9bcc40ed198b5b46449e|366e93|cfa870|1988|w|k
Comme un boomerang|Étienne Daho|3457053|13a68cdff50aeec940c8848d105dc31d|f2ed7c|e7e7da|2002|f|
What Goes Around…Comes Around|Justin Timberlake|82299064|1a0dab7f38abce466fecb31ca5b6b98a|912a25|cfb39a|2007|w|
Les moulins de mon cœur|Michel Legrand|2420755|abc82fd08a4f822f4a5716420bf4656f|f7d7ad|b57e59|1968|f|c
Walking Away|Craig David|143169114|2ea24270d49242d3a3f7edaf30d9989e|a75a31|d89a64|2001|w|
Hot|Inna|81661454|c108a55ba866c0b2ea17c07aba98d4bb|bc135e|a28576|2010|w|e
Till the World Ends|Britney Spears|10287259|be502f78a0b035b5a8f366d2f26d080c|dabc9b|a9815b|2011|w|
Les Rois mages|Sheila|739619|7e07c593ffb04f217a95f6de0e11d94f|15d9d9|1a5959|1971|f|
Sir Duke|Stevie Wonder|538709322|36aaf615fe6f66a6778bad4b501be11f|b97b49|6a4b3a|1976|w|d
Breaking Me|Topic|831917182|bb227e15bc9947de08a5ae26e62bb3b7|ad1137|ab8687|2020|w|e
To France|Mike Oldfield|40983421|775009052670ff68e42814c6b62c0bd7|1b4d7b|e46ca3|1984|w|k
White Rabbit|Jefferson Airplane|614593|5c17dddbe91f7a40d661a1b8c44527f5|e189a7|876469|1967|w|k
Deja Vu|Inna|81661462|c108a55ba866c0b2ea17c07aba98d4bb|bc135e|a28576|2010|w|e
Yalla|Calogero|132629126|fbecebeb55edda6227dc099e2d1648c2|232524|6e6e6d|2005|f|g
The Joker|Steve Miller Band|82159934|b5805477aca159d7f8703a15d5e28c98|465d53|938e46|1974|w|k
Desert Rose|Sting|2525873|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|2000|w|
Extasy|Zola|651543172|cf306b57188398621893c30b38d03ccc|c2332c|b2805a|2019|f|r
West End Girls|Pet Shop Boys|462775272|2fe9c9aa95c17d4f8f773fc16f9e012d|e0e0e0|b57c61|1986|w|
Lemonade|Internet Money|2497030721|7d0e47782cd55788cfcbf54670f58231|c07967|3ea1d4|2020|w|u
Simon Papa Tara|Yannick Noah|858936|a0fe822942593f487bd4be1e34d37ea5|ba4c37|db9980|2000|f|
Ruff Ryders’ Anthem|DMX|646327222|0475f49b196030971890efc632288953|702115|a6574f|1998|w|u
Children|Robert Miles|13190016|cd3eb7eb28a5750faf5f32ffa5888d04|2f2a53|6a6583|1996|w|ep
Soul Man|Sam & Dave|3923661|5959ea79c7d88858102ce2234b37ee60|9dad21|23632b|1967|w|k
Baby Come Back|Player|665411512|99571dc76a267981fc3a649f871c05a6|1d2641|bc856a|1978|w|k
Psycho|Post Malone|491446962|c000a4d39f31f3716bf3f11aa5fab080|c2ba13|49462e|2018|w|u
Quand je partirai|La Fouine|64346873|9243777bd36610437d2e4e1de206ec39|c4c6c5|272726|2005|f|r
Sacré bordel|Bigflo et Oli|1794017857|cf5b3c8f8731b2c306e128c910b66575|ca8142|622d17|2022|f|r
Into the Groove|Madonna|3824997371|4d2889b2f34142eef8fc1056dfda8ce9|d6b274|846d24|1985|w|p
Rockollection|Laurent Voulzy|2170507|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e|1977|f|
Control|Zoe Wees|898849382|039a98f8a73d461010fe04a023355cc5|890e0f|524548|2020|w|
We R Who We R|Kesha|630085482|cc5b36863a93e832dccb195c3c220293|1b6370|948977|2011|w|
Marché noir|SCH|1278323122|dd1271a3bd02acde114f757a0ba6fe7e|7ea3cd|374148|2021|f|r
Oxygène, Pt. 4|Jean-Michel Jarre|3788146542|3b3c47faaf7ed6a6ba50fd34d9c430ef|2e92d1|7cbee7|1976|w|
La chenille|La Bande à Basile|61003018|fc9ad1c582d165cdae94c42adcf7aad0|d2152d|e1731f|1977|f|
R&B 2 Rue|Matt|4708087|49bd50a72f342f40a089bfc049c84528|e8e3d0|8f9683|2001|f|
Débranche !|France Gall|61397209|67ac8a9aa573b1d762aeb29b8ad9952b|eda693|e1e0e0|1984|f|
Par amour|Diam’s|3113143|07b9bd18c051a2bde54110104938c639|daccba|786d5b|2006|f|r
Graceland|Paul Simon|32140151|8a8c3843f9daf46b8a660b26ef56cb4d|e1dabe|715455|1987|w|k
Four to the Floor|Starsailor|3097499|ddc79690a2f06ae08454a0472dcf7efa|f1e9d0|a6988e|2004|w|k
Turn Me On|David Guetta|62847143|52330286cb5008805253fd77c7111d3f|b1112b|ce757f|2012|f|e
Hungry Heart|Bruce Springsteen|15177141|a971f0ed2fda6d017adeb5e3af3c1619|878c85|c3c4be|1981|w|k
Love Is Gone|David Guetta|3107315|d543fb2ca45c4049e88b9cfebec93e01|b3232d|4a1013|2007|f|e
Femme Like U|K.Maro|2165492407|4df1dcc7bcc9fc917aa28c0c3d57fe5b|e3b67b|ba813d|2004|f|
Holidays|Michel Polnareff|1117109|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1972|f|
Ironic|Alanis Morissette|109843304|ced5038290198230816f80f576819e2f|ad553b|e6e6db|1996|w|
Spirit In The Sky|Norman Greenbaum|673832662|cedf0e3dd317191ca8032de90fc714ee|e0e0e0|616161|1970|w|k
N.Y. State of Mind|Nas|77096688|1bd8913c9577f0c1535ba0e82eddcf45|764637|a78365|1994|w|u
Purple Haze|Jimi Hendrix|4952885|021ddfb48a222859aa12da805116ca8d|d1a86b|4d1a23|1967|w|
Stronger|Kanye West|630827242|8c6578a2099561992fb7544e6826f767|8c347d|c97668|2007|w|u
Bodak Yellow|Cardi B|373063001|d6aa47f4232363381dd4fc76fc4e65b0|a71b1f|d6d1f0|2017|w|u
Positif|Matt Houston|1479367082|35721be0ba300c0447721bbf73e83b0b|9b8a82|544d4d|2012|f|
Ça ira|Vitaa et Slimane|1094348602|99e5c31f06fbd0c1ac28256e68c59c9f|cddee4|e3b298|2020|f|
Dance Me to the End of Love|Leonard Cohen|80869636|fcc7a8cb648ed6de222698b0b4c48555|8e5c48|322523|1984|w|
Tainted Love|Soft Cell|4255662|660486f6e1608ec943634fdfece3cd9e|efdb61|9f9378|1981|w|
Tostaky (le continent)|Noir Désir|1090084|3f9cfbb5bd268b2145b5ad8ab2380db4|adad84|637156|1992|f|g
Around the World (La La La La La)|ATC|140013769|adb7796bb5bd61d893d47710b15e0d0f|13184f|91624c|2000|w|ept
Some Say|Nea|727604702|4ae30a524cdc5e7ba3b7cd08e60302c1|ae8974|10383b|2020|w|k
tv off|Kendrick Lamar|3106586681|da5256ff8cacfe9ad90521f6e3792259|e1e1e0|1d2125|2025|w|u
Sleeping Satellite|Tasmin Archer|3115574|e69d4099bd113d23a797fa7ffbd7f407|d6dbeb|303231|1992|w|k
Stairway to Heaven|Led Zeppelin|111628786|2047754dc07232def42ec26a9a854544|b0a8a0|786b62|1971|w|k
Fruit de la passion|Francky Vincent|915362462|179cc64a2374468a844fe99da4668238|1650ae|906247|1995|f|
Life|Des’ree|866829|798a04eb129a85e09ce654b336a44e9e|b3d0cb|212121|1998|w|
Saturne|Nekfeu et Sneazzy|137260124|bac0ea75cfad929e85de82ee823cd638|2e3a84|92986d|2016|f|r
She Wolf (Falling to Pieces)|David Guetta|62847144|52330286cb5008805253fd77c7111d3f|b1112b|ce757f|2012|f|e
Party Up (Up in Here)|DMX|553801682|a6e30c41520cf1ed097344d1af767e82|776e5f|302f2a|1999|w|u
Mannschaft|SCH et Freeze Corleone|1278323152|dd1271a3bd02acde114f757a0ba6fe7e|7ea3cd|374148|2021|f|rt
Cartier|Dopebwoy|373989741|dd07ac2fd6532b98e700328faccc2acb|09475b|1f99b1|2019|f|
The Riddle|Gigi D’Agostino|61419158|994e964d837047a3fdafe9e7d38ef088|b9bfbd|566563|1999|w|e
Welcome to the Black Parade|My Chemical Romance|676573|0f23ab7de2b53c5298044ef1de148c50|d4d2d3|262524|2006|w|k
Let Me Blow Ya Mind|Eve|1089861|e6fbd16f5088fc0d10f88b4bcd498002|db1617|6b0b0b|2001|f|
Poupée psychédélique|Thierry Hazard|3786036282|e938d7f7958b803151ba085aeac34a9b|3c72a3|e1c14e|1990|f|
Pris pour cible|Sniper|15044230|83bc8101edb3554b2e2a284b87005d57|b0a776|48483e|2001|f|r
Les bourgeois|Jacques Brel|70780735|a7ba2afc06460877b154f134d5ee2b44|23a8b5|dcd8d0|1962|f|
Durch den Monsun|Tokio Hotel|7718640|b7381af2de58748cd05a7390ddee0416|d4dede|121830|2007|w|
My Generation|The Who|136341550|23c805dcd2a98dd04131fcb5d89c1480|d72224|1794c5|1965|w|k
Because I Got High|Afroman|139102115|2dff8a4efefaea6e300a4732ffffa3bf|cd1421|dbc816|2001|w|
C’est une belle journée|Mylène Farmer|1144396782|35cf996f2d3961c6717450039ad6065c|129d72|b64e29|2002|f|
Je ne vous oublie pas|Céline Dion|4037098441|738b397c102420f5a3a40166dc90fe1c|cbac8e|846a55|2005|f|
Invisible Touch|Genesis|14637100|fe34d9731f608634324ad239cabaae30|b14319|f4e1b2|1986|w|k
Dis-moi que l’amour|Marc Lavoine|4338773002|a2ed12715981d80687388dec150fd38a|ee9bc9|a5827d|2003|f|
Brass in Pocket|Pretenders|661218|9a8d4fca05b3707b7c9ceb6707a8ed9e|e35e76|212121|1980|w|
Boom, Boom, Boom, Boom!!|Vengaboys|1802253167|41e71f8047038de8d35f1e378c518cf7|313981|cd8439|1999|w|
If You Had My Love|Jennifer Lopez|15475926|e9e59d8b00661ff2971cf7e62e1d780c|a0452d|e1d0b7|1999|w|
Tous les bateaux, tous les oiseaux|Michel Polnareff|1117110|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1969|f|
Cherchez le garçon|Taxi Girl|5645692|8f9097abe8257d6a3fd62c456c083bd2|d98815|d12a20|1980|f|g
Sonotone|MC Solaar|423576662|937bfb25fbdc920d42ee6005c7d0978e|1f303e|842622|2017|f|r
Malade|Roméo Elvis|634405112|507899c27d0e71f995c591a01c64cf09|1e2324|575c5d|2019|f|r
Summer Son|Texas|2099312287|5db06a13e766b03ea2fde8026601d6e3|c57642|7e3f2e|1999|w|
La Bomba|King África|3297621211|86bd4c726ce9f902fc0e60646d9b57c9|e0643b|dec14c|2002|w|
Alice & June|Indochine|105052136|b806b5641263ee855ba6b4222c3b310e|8f373a|83976b|2005|f|g
Whine Up|Kat Deluna|581375|b4ae1cfac4d980d1366e8677eb6a80db|91654a|c99f7c|2007|w|
J’te l’dis quand même|Patrick Bruel|600884|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1989|f|
Love Bites|Def Leppard|447552812|86d5af2077f5b6ef18fd0ca158a91134|984c2d|26657e|1988|w|k
Alone|Heart|3127630|13bf5742cd2f2a8f3fcee8460d03817f|231f20|90a0a7|1987|w|k
The Riddle|Nik Kershaw|1174772|ce29a69eecc2c08d2b772bf0c5cca02f|c1442b|5e1823|1984|w|
Un peu de blues|Christophe Maé|13776906|c1283d25740d0ff0b9e9816f146eba2c|e3bd17|66541a|2013|f|
Bleu comme toi|Étienne Daho|3456548|a4c81cb64dd78077bb26db331a4e15e2|b41b78|e09441|1988|f|
Shape of My Heart|Backstreet Boys|71179778|63a5523dbf5e1cdc67ad13cab3744f87|3c518a|0d1b35|2000|w|
Danger Zone|Kenny Loggins|91018591|f5aa0ac48002e806cfe587b83bbfb3f1|a7941f|9fa1a0|1986|w|c
Barbra Streisand|Duck Sauce|3157769181|36d393f2b34b414463af573e57ad0a5b|eb8e30|e0e0e0|2010|w|et
Da Vinci Claude|MC Solaar|209377|d28389bf881215c86e4e1eb9f61ab2d8|d6e0cb|2a4657|2007|f|r
Le Loir-et-Cher|Michel Delpech|1572077|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed|1977|f|
Maladie|Lacrim|628330752|e59619df8fafabde84431bb6183c3001|835332|a7907a|2015|f|r
Smooth Criminal|Michael Jackson|59509511|cad261eafd0c6c15811200d5039b5b50|c2353f|c98674|1989|w|
The Thrill Is Gone|B.B. King|538698692|a01e85774ccfb1bda013c7a4a535125b|eeb965|9c5d49|1970|w|k
Bouge de là|MC Solaar|1410517042|acbadc3eaf25a56c0cd3427a26f8e7a4|1d7c65|261c1c|1990|f|pr
River|Eminem|439484762|432ed502692292710f09a88837077f5a|7f5d5b|601817|2018|w|u
Couleur café|Serge Gainsbourg|111011718|9dbb41be5c681610e2ae2b984ffd78b4|db685e|72594f|1964|f|
Love Life|John Mamann|2111266357|ca5a6ad04fbfd44f56446b2e55294dee|93653f|d8ad75|2013|f|
Love Generation|Bob Sinclar|3420337401|a9af72308cf980e12a565fdb00d1ef7d|1075a4|70b3d4|2005|f|ept
Kokomo|The Beach Boys|3091987|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1988|w|kt
Rain Over Me|Pitbull|12270341|507351fd7b00a3bafb8b1a9d64793b4c|2a4c7a|6a9ec4|2011|w|
Can’t Fight The Moonlight|LeAnn Rimes|75779409|7b6725e19d0c57ba87d2e9a00ee7be5b|6e5195|bd9c74|2000|w|
Halla Halla|Soprano|576891342|068e22b2f7fcec6fddaa78ef09161580|c8a233|634124|2007|f|r
Started from the Bottom|Drake|70697359|64ec37a4cf512c7810c40ba0d318ff1e|1175af|6fb2e0|2013|w|u
Le lion est mort ce soir|Henri Salvador|3484535|b8aed1e6214479e0d2d05653532f5de6|906349|a8b5c2|1962|f|
This Is Love|will.i.am|72795468|9bfc0c4d61290fc38927cd0b21482779|e56039|e7b7a7|2012|w|
Flamme|Slaï|604505|f17ffb9424c70143a737f94ba8158b00|854d2d|b68e5a|2004|f|
9 to 5|Dolly Parton|992937|62438de920e4943c653d545999cd120e|66282b|d99d8a|1981|w|c
Tous les mêmes|La Fouine|2905441|0d14d0ab4d0c45032a98f19acbd5c822|be1a2f|600918|2009|f|r
Une femme avec une femme (Mujer Contra Mujer)|Mecano|3786029842|a2303f06e82a6ce43f0dcaff937d3ead|1da4b1|cf6e6a|1988|w|l
Une étincelle|L5|2295232|7250bdb241cd05ba9ad5e162515de4e3|a6594e|553d32|2002|f|
Isn’t She Lovely|Stevie Wonder|508383742|6fc128ae0d282b1c485f1f12c8693c98|0a4462|109ca6|1976|w|
Ma gueule|Johnny Hallyday|4246272|4514e508e0d435190cc5c82c78ceec93|be8e73|7d5740|2005|f|b
Have You Ever Seen the Rain|Creedence Clearwater Revival|86391911|2662bc3d67ae7c0b2c737a881683b55e|402213|e7bc94|1971|w|k
Hero|Mariah Carey|2442224775|8cb4554f8a6f2b0fe77e71b857fddccb|ada091|786b5c|1994|f|b
More Than a Feeling|Boston|84340025|7e09ecb0a9944d65cc3902d60c0677f6|c4412b|45a8b8|1976|w|k
Piece of My Heart|Big Brother & The Holding Company|15613151|6ee9433921eec3a729d4cf33bf9ac870|545555|c7c8c8|1968|w|k
Vanessa|Doc Gynéco|3134134|d341f51cee249dafd63447c63797c000|866831|cececa|1996|f|r
With or Without You|U2|347363311|76c4322b0ea4ab5ed1e3a9f7d3208e28|b1ab7f|7c6d53|1987|w|k
Mourir demain|Natasha St-Pier et Pascal Obispo|3547646581|69aa9d6586312fd05d30f435601b1c39|ec6041|eab998|2003|f|
Touch My Body|Mariah Carey|1225539462|b9c069cd235b20ca84b7bfabd02bc290|b7789c|e0e0e0|2008|f|
Pump It Up|Danzel|375141931|9136b8df6ae2daae8f00ba1f5dd39daf|cf142b|711b1c|2004|w|ek
Who’s That Girl?|Eve|1089860|e6fbd16f5088fc0d10f88b4bcd498002|db1617|6b0b0b|2001|f|
Plus rien ne m’étonne|Orelsan|13789078|df92a3f9eece374346452bea687278f1|364f66|753a26|2011|f|r
Quand j’étais chanteur|Michel Delpech|1572075|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed|1975|f|
Stuck In The Middle With You|Stealers Wheel|1577612|b65a1c01d946c85c3ea488704f05202e|e0ae39|67351a|1973|w|ck
L’enfant au tambour|Nana Mouskouri|930814|b5acf590f4552d469911d34fd05d6851|ec9fa9|aa8070|1965|f|
Téléphone-moi|Nicole Croisille|3869280421|a78841722d0c768c1b3a0e9ee91a73c8|10589e|578ebc|1975|f|
When a Man Loves a Woman|Percy Sledge|727540|6c500348f898ca93711d8d854492d0d2|af562b|d7bc44|1966|w|bk
Do They Know It’s Christmas?|Band Aid|2261797|61e05d00b562d5e0059ea0299da33fbc|6f4e42|b5cdc5|1984|w|
Être à la hauteur|Emmanuel Moire|747491442|4540f53500c941728d5d1f75ea8ac1f7|116bab|e9c21e|2004|f|
Belles ! Belles ! Belles !|Claude François|5702259|42081678ef2e95cfd4a92f895b8516b3|225688|efa76f|1962|f|
Lif|SCH|2019838227|4fa788b638e0fef59bfb91a07684c968|b2aea7|746d67|2022|f|r
China Girl|David Bowie|565655092|52b8eed0b5526f871c384b6ff591813a|1d2325|575f5f|1983|w|k
Bang bang|Sheila|687712|fe65f730c699deea3c0b893cf05baf5b|d31815|d5895c|1966|f|cp
Hot Summer Night|David Tavaré|1389304272|45710cde95ce5bd4cdbc072e1507136e|b3def4|84899e|2008|w|
Mi Gente|J Balvin et Willy William|376989861|aad5dfbfd03587d830cb7dec810d92e0|762f75|b32f2f|2017|w|lt
Casser la voix|Patrick Bruel|600876|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1989|f|
Desiigner|Freeze Corleone|1362729512|bcaa8557260c17611578101e938a7156|b24512|b99282|2020|f|r
Wild World|Yusuf / Cat Stevens|1157032812|b37ec10aa9e5d77eaf64613cbdf8e707|1171ac|f9e6c7|1971|w|
Vivo per lei|Andrea Bocelli et Hélène Ségara|94107104|d9928bc2e3cfa804ed169fa64a91113c|d5914f|2e3339|1997|w|
Aux sombres héros de l’amer|Noir Désir|86400933|3765beab13beb2b61304fe9fbefa8ebb|b3a56e|6f6a4e|1989|f|g
Every Little Thing She Does Is Magic|The Police|2525869|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1981|w|
Broken Wings|Mr. Mister|15391705|a68a0febe6f24646658e52968b26a35c|826849|a8ba48|1986|w|
Lose Control|Meduza|769757652|453595cce92efa85b6cade031f59cad6|282b2c|6a7072|2020|w|e
Gabriel|Najoua Belyzel|7176710|8a7861950814e8e6e127f70ae5e97423|6e2921|b57f60|2006|f|
P.I.M.P.|50 Cent|790492162|1b616426753ee11fc371e288074bdfbc|4e4e4e|e2e2df|2003|w|u
Just Lose It|Eminem|1109743|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2004|w|u
Jesus to a Child|George Michael|8112356|eed917419ae0b958730b075c165dd607|cad1db|1d2025|1996|w|b
Rouge|Fredericks Goldman Jones|730284652|cef77f7af2178c97b014a67f7d74035d|636d6f|9ba2a3|1993|f|
End Of The Road|Boyz II Men|2426056|5b0ff3a0b5738c0c163758e2829f9f54|212121|9e9e9d|1992|w|b
Et si en plus y’a personne|Alain Souchon|3371738|40e7368b40d0e061d85f852e7f086df4|c3a085|d3e0ee|2005|f|
Ragnar|SDM|2004911587|f74056ac971c5669fc2112a2e13fea86|e67e47|973439|2022|f|r
Poison|Alice Cooper|1015071|566585bce714c1c1bc5bb91d68476d36|4c363f|b49380|1989|w|
Walk on By|Dionne Warwick|723803|07dfbd0d2eddd496d434a4746d089dc8|bca684|69412d|1964|w|
Stewball|Hugues Aufray|2150023|986e50239076b1adce7328523bd6e891|adc3df|7e684f|1966|f|
Enamorame|Papi Sanchez|10963353|d41d8cd98f00b204e9800998ecf8427e|dfdfe2|bebebf|2004|w|l
Lovin’ You|Minnie Riperton|3126330|4d74ba52ffc83639dd0a32137a9a56e7|d32c2d|8089af|1975|w|bs
Veni vidi vici|La Fouine et Francisco|7893505|696a63577031bedb6285a6871a66a0d6|b47e40|443625|2010|f|r
La mère à Titi|Renaud|1375985392|88f426cba584933616f51ab3f787203e|ebab36|ce3614|1988|f|
Nirvana|Doc Gynéco|3134131|d341f51cee249dafd63447c63797c000|86682f|cccdc6|1996|f|r
Woman|John Lennon|7163159|d06a154d9a233d46917ef47e8484ea74|c5c6c8|8d8f91|1981|w|bk
RATHER LIE|Playboi Carti|3278625241|8848c366508735e513fed3e2c6f2a6d1|e0e0e0|989898|2025|w|u
Tired of Being Alone|Al Green|140302333|13a09d8e645b51b80934d4a495f9cdde|231f2a|cc791c|1971|w|s
Pata Pata|Miriam Makeba|103006776|a0fa4bcd8589e20fc51ffc4651c395fc|e09260|a45d1b|1967|w|t
Year of the Cat|Al Stewart|3100130|00ac8a8bea3d07567d2d72b403cbd628|c69730|cac3af|1977|w|k
Sweet Dreams|La Bouche|13166572|c8fdde82cddf77b7a209ad5706bc02f2|f3e287|c43538|1994|w|p
Saga Africa|Yannick Noah|897928|34813c596fb65ee57bf708d905b30c2c|dde4e2|9fabaa|1991|f|t
Black Skinhead|Kanye West|68350105|5a56530f7906bd9786fa47bd0be421b3|da1d16|2a272d|2013|w|u
Hygiaphone|Téléphone|3135720|d86ac07c262af1932552f0ead253a974|e4b62a|995d26|1977|f|g
Wight Is Wight|Michel Delpech|3711783622|06b27dc43a0c6207039fdac76e232848|802b21|cf9c73|1969|f|
Et j’attends|Leslie|4470606162|1ee157f21dfe19d79a9209b12d13e333|224c7e|be8671|2004|f|
Alright|Kendrick Lamar|97206068|00dd0da365a94b1829302d6b7fec70e6|312f2e|b7b6b6|2015|w|u
Big Bisous|Carlos|705016622|d03bc475b34f292b6a43e919dacfb8da|a5c7ed|c3886d|1977|f|
Sexbomb|Tom Jones|2459527|be7a8eaf564cca20a4e76a72cb39aa74|d21b3b|d06a7e|2000|w|
La femme chocolat|Olivia Ruiz|2174845|1c58a6b22f56c7ae9400ad11112cb3cb|dde4e2|212322|2006|f|
La fille du coupeur de joints|Hubert-Félix Thiéfaine|538257|de0a8ebfe37e60a6c8f3c13d6329b46a|dd8b55|7a4135|1978|f|
Capri c’est fini|Hervé Vilard|2150209|281cc16e4cd72c38e39efbd91cbdb00f|44c99f|d06d69|1965|f|bt
Épaule tattoo|Étienne Daho|803470572|28c1b3de745a72638924f9aa35bf250a|b4b1a9|7f6a45|1986|f|
Papa|La Fouine|8165284|cf8dd225d5d1f3cc155fa9fe276b7a5f|d5a99b|7e635b|2011|f|r
Fais pas ci, fais pas ça|Jacques Dutronc|540433|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1968|f|
The Subway|Chappell Roan|3476801931|cf17950fcc770440235484271df2ee59|ad5147|522626|2025|w|
Initials B.B.|Serge Gainsbourg|119874072|a3dac346a85ac9d8cbacad555311d192|d3153a|e797a2|1968|f|
Rise Up|Yves Larock|1855992137|a8892f8588e36b9a08a378be1c3f38ae|e8cc1b|849132|2007|w|e
Love Is Wicked|Brick & Lace|979139|fa16b9669e1305d5e719ce5ef59ef933|626f75|b23ab8|2008|w|
Sous les jupes des filles|Alain Souchon|3132728|beca67efc4b98663f08e2a3cf4d5c137|cbc065|2293d0|1993|f|
Mama Sam|-M-|3129691|2b50cd977a980baf7c878f3ca3aabb79|ba3a17|f2c78c|1999|f|g
Mafuzzy Style|Dadju et Gims|560552682|01dbf7979fdba6d83586d01ec07fa808|8e6748|427378|2020|f|
Ayo Technology|Milow|3441449911|eccda0d49c82fee5acd545ebe64b04ee|e4e7da|8c655f|2009|w|
Lettre à la République|Kery James|16691977|8cf5a14b365dec89b6af963d77ab8faf|4f2424|756c70|2012|f|r
Le bal des Laze|Michel Polnareff|1149946|4cef674a3de744d2980bc95934520f2e|c4a077|806b4e|1968|f|
Chante|Michel Fugain|2307760985|c1a42b1c4600992942285c009912ea88|d12915|df6e5a|1973|f|
Song to Say Goodbye|Placebo|1895402227|daa67f6a512718bad66e2986ff40843e|dbdfe6|a3acb2|2006|w|k
Pour Some Sugar On Me|Def Leppard|447552822|86d5af2077f5b6ef18fd0ca158a91134|984c2d|26657e|1988|w|k
Maneater|Nelly Furtado|2430336|55a124e01e46d0aa494fc59afe53c639|c61424|d4954b|2006|w|
I’ll Be Waiting|Lenny Kravitz|3164898|83017d377d1acb31b97a6c0e848ced77|bec0bd|454644|2008|w|k
Madeleine|Jacques Brel|70780736|a7ba2afc06460877b154f134d5ee2b44|23a8b5|dcd8d0|1962|f|
Il changeait la vie|Jean-Jacques Goldman|730169672|c47d6a18655c72acadddb4ac135e2065|da6649|eab2a7|1987|f|
Galvanize|The Chemical Brothers|3130293|51d7e6bb289a89b531aaa7d047baa6ea|547188|ddd8cc|2005|w|e
Back for Good|Take That|848836952|6d6f6f1f78d0dea393db47a641402419|94623c|c9a67d|1995|w|b
White Flag|Dido|10307838|06811e80e48fdeacee5ffa4621e12488|d81c2f|838b80|2003|w|
I Like Chopin|Gazebo|1709394|f0bd6a37e6441e5e82750627f4bd5b08|adadab|e0e1e0|1983|w|
Antidote|Travis Scott|106713886|c6fe182fb0f3485428906c7b21873046|2a3431|8a6756|2015|w|u
Sara|Fleetwood Mac|664458|662706e98f7e16249bf7d8e65b4974ff|b19c72|4b4c2c|1980|w|
El mismo sol|Álvaro Soler|1096588662|d0702155624c6f35c749889fec298eac|b39e8b|806956|2015|w|l
Tears in Heaven|Eric Clapton|4654895|fd6aed0c25c5f38220561d4d6cd04d8a|b08060|79231f|1992|w|bc
Asimbonanga|Johnny Clegg|3511081|0ea86cf7e9f2c676395cb139d85aa7c9|e9e9d7|386a9f|1987|w|
Tous les garçons et les filles|Françoise Hardy|540002|33648513083cd54fb3813f5b0a818722|7d5837|d7a059|1962|f|b
He Wasn’t Man Enough|Toni Braxton|963010|709194c219613c16b12217da009620fa|902b15|d76c4b|2000|w|s
9 PM (Till I Come)|ATB|61639624|06ad6042750464941103c80e5e02d1cc|549bbb|d58844|1998|w|e
Relax, Take It Easy|MIKA|2333803305|7cf3e707512783482e1303662e2da9ea|eb593a|edc149|2007|w|
Trait pour trait|Sniper et Vitaa|15555017|40da4bb4dc511f56ac5fb42009bb48b0|7a6b54|b6a98c|2006|f|r
Le mur du son|Willy Denzey|1297914132|a71e824c11e0483d2bcacf4d4662b699|756747|252424|2003|f|
Everybody Wants to Rule the World|Tears for Fears|88845911|5413c924601f881a7209bab7b1909880|dfdfdf|9a9b9b|1985|w|k
N’attendons pas|Vianney|1086722832|19dfeff26cdeb92e77f315912b42989a|eae341|698ea6|2020|f|
Madame rêve|Alain Bashung|983907|9aa229d6245db52b6ac599d5641e8aef|e0f1bc|76976d|1991|f|g
All I Wanna Do|Sheryl Crow|922014|dea12159c1eb687227bd4950543c9031|9b581e|8aaec5|1994|w|
Decode|Paramore|2723257|7f8a4d742317d145cb1495e5940bd562|273a62|71a1f0|2009|w|c
Paris Latino|Star Academy|2182450|21ee740fc3dc9db4451cef410bc9885d|1e5dd8|629ae4|2002|f|
Take Me Home, Country Roads|John Denver|769749602|6d9901f5f7527a21314513589cd6e569|dabe64|766f58|1971|w|
Testament|Rohff|3129191|2b0a8d4cd9a2fa8614842c4f8809c4b6|212121|e0e0e0|2010|f|r
Ce rêve bleu|Karine Costa|668944982|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1992|f|ac
La cintura|Álvaro Soler|675340022|6804d8752e26632d1422fc18da0b40f6|ec9c43|7dbf9f|2018|w|l
Victime de la mode|MC Solaar|1421656792|acbadc3eaf25a56c0cd3427a26f8e7a4|0c7960|291921|1991|f|r
Take The Long Way Home|Supertramp|2503278|6e982953fde60522577ef2958a17faa2|edac45|7cb8be|1980|w|k
Ma plus belle histoire d’amour|Barbara|61033399|bc5e40b18bc5bcf6ba0fbcc6389ed93a|da7721|7b692c|1966|f|
Let Your Love Flow|The Bellamy Brothers|75765949|cf44beb503522c41c6f1ba541d060ae5|e4e4da|6d6e63|1976|w|
Be My Baby|Vanessa Paradis|1090020|3749a613f77d9f12040a40067dc58ec9|ec573b|d98c9b|1992|f|
C’est une chanson|Claudio Capéo|1705748047|2d20b39037d69a30c12b6ffb2b3c7d85|c58e6c|554537|2020|f|
Là où je t’emmènerai|Florent Pagny|435135792|b7dc35609c0ae8428b1bda195a4bb860|ced1d2|cb7079|2006|f|
50 Ways to Leave Your Lover|Paul Simon|6581143|4286f23cf79496e70cc771a83c091753|e8d39f|a38c57|1976|w|
Leave (Get Out)|JoJo|3380596181|a6bd4adaa0b410c8f6ea6f61a8b749db|43364a|9b5f4c|2004|w|s
Noël interdit|Johnny Hallyday|558520732|fb924b0e8c65dffd80a1819ddafdd0ea|3c2706|dedddc|1973|f|
Mr. Vain|Culture Beat|29794781|a652433c79217dc6e885cfa28428f174|c97b2b|332d4d|1993|w|ep
Kissing a Fool|George Michael|8146787|f24a4351040ae09175cbd775607aafe6|966348|261f1c|1988|w|
Rien qu’une larme|Mike Brant|3099777|6fac17c2a96512310926e29ede887ba9|c17767|bee3ee|1973|f|
Groove Is in the Heart|Deee-Lite|75070408|b9c2a8e11dd928500a228f824c58e4ae|53518c|95ac3d|1991|w|
Scatterlings of Africa|Johnny Clegg|3131207|7e8d4d831c729384ace658c93d81ce69|ece0d5|c79b5c|1987|w|
Papaoutai|Stromae|67234288|5bde88b05d8ab5f521952617cd35ead8|da9653|acece0|2013|f|ep
Changement|Orelsan|3766757|f7061d4e6fa7484202371ce3b0f80b95|d71b15|2d4679|2009|f|r
Night Moves|Bob Seger & The Silver Bullet Band|1445506692|236c4ee490c9b77e4fefb8c8e776b87b|c9b287|5f564b|1977|w|k
All Right Now|Free|929222|e5e0668f3e3620d4983f018083678bc6|b5a76b|352a24|1970|w|k
MMMBop|Hanson|88685889|394c44c400a9786a9582a7fed308622e|d9c516|df6421|1997|w|
Doctor Jones|Aqua|1115046|89c2dae2b498dc9ca9151324d02eca2d|3bbdec|d91f16|1997|w|
Nothin’ on You|B.o.B|72933079|1ce8db422fa047cc47340f576d1bdbde|aba49e|332e2c|2010|w|u
Heartbreaker|Mariah Carey|830200|f90495128acbb4808b6fe43ef12a3912|c78c6b|50aec9|1999|f|
Nothing From Nothing|Billy Preston|115025002|e5e6726aa7c56f904983348ff4e856ed|ac806b|3e464b|1974|w|
Little Lies|Fleetwood Mac|664456|662706e98f7e16249bf7d8e65b4974ff|b19c72|4b4c2c|1987|w|
Les marionnettes|Christophe|3786121322|331416298d4699929d53212fbebc4ee1|c11318|3b1716|1965|f|
You’re My Heart, You’re My Soul|Modern Talking|548507|f5ab7814eda8bdbab33e9bb6941655f3|b19468|162c2c|1985|w|
Tu verras|Claude Nougaro|1101614|d4a34113a8b04da499926e25c13a9322|caa082|8c644b|1978|f|
Harley Davidson|Brigitte Bardot|1101462|bae89b2225faaac13eeee232c71381c7|ca9264|9b5e2a|1967|f|
La rockeuse de diamants|Catherine Lara|2183524|75f4c242f91dc0dd24e208f44d5a2398|e49080|b35045|1983|f|
Sea, Sex and Sun|Serge Gainsbourg|508426862|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336|1978|f|t
Temperature|Sean Paul|662729|b752ca9e808105c3455a95ef13583dcc|232726|6c695e|2006|w|t
Bye bye|Ménélik|955752|0836705d6c692af1e32f9cac2299b6f7|9dbed5|417483|1998|f|r
SexyBack|Justin Timberlake|565127|9d629455f0bfad0de744182df2549b5b|e4e1da|2a2522|2006|w|
Hijo de la Luna|Mecano|3786211662|add801939478bda961afaa51a51ebf6f|5992b0|d16a6e|1986|w|l
GoldenEye|Tina Turner|3147390|42116761471d6cf128abc7abf4b7870d|c27555|e8bb81|1995|w|c
Les uns contre les autres|Fabienne Thibeault|789203132|5d55824e52e5173826f7e586e3b585e8|5f9dc9|255c84|1978|f|
Vem dançar kuduro|Lucenzo et Big Ali|682065142|f03a058510f549b3a1d8fe4a5ad25199|15a5d6|89cfeb|2010|w|l
Pour que tu m’aimes encore|Céline Dion|13163980|783b08b576d4500ce8ee4f5de08d38b2|212121|95afb9|1995|f|b
Oye como va|Santana|15437788|6a77ec8399155071fa09c822ad68bd34|9d8656|3b4b65|1970|w|l
French Cancan|Inna Modja|14340470|6fbf10dfa7f371e0bf1c906111822d82|dd693e|6be81d|2011|f|
Pocket Coffee|Lacrim|84310991|7be1153571325426f014c2d44de51747|242321|cfc7bf|2015|f|r
Et moi, et moi, et moi|Jacques Dutronc|539703|067814374ad1ea636aea48e2545110cd|be7852|a1b6b0|1966|f|
I’ll Be There For You|Bon Jovi|79795694|ae062209da6c897f5670963ae99985f3|4e5a5f|7b92a0|1989|w|k
How Can I Fall ?|Breathe|4220970|dc9e744a9a7421f847ded26324d9fe08|e5e0d8|292319|1989|w|
The Wild Boys|Duran Duran|3130438|3ed10ab812e802c87e423db20800f678|5e6e83|92a3bd|1984|w|k
Can’t Stop the Feeling!|Justin Timberlake|132635814|7c1ef971128c0e68a4922dae481ac0e4|cc332e|d3c335|2016|w|cpt
She’s A Lady|Tom Jones|549298332|2058b5f98d8d3c998b213e7ec9b8432f|d0a98a|513c36|1971|w|
Elle te rend dingue (Poom Poom Short)|Nuttea|80722278|af449ceacf5f38973c53a5f39b7fee86|774e35|a79683|2001|f|
Argent trop cher|Téléphone|3135721|d86ac07c262af1932552f0ead253a974|e4b62a|995d26|1980|f|g
Sugar Sugar|The Archies|1382508|c0ec29b39cefc20237fcc343eb2bf19c|2d6fc2|edde48|1969|w|
Lonely People|America|732851|00829c4f028e69edacaff813a8e102aa|ae9365|5d3a28|1975|w|
Cécile, ma fille|Claude Nougaro|1101586|d4a34113a8b04da499926e25c13a9322|caa082|8c644b|1963|f|
Vive le douanier Rousseau|La Compagnie Créole|13025823|077f74dfe366c98b402a09a3a414203f|be8067|2f2c2c|1983|f|
Too Shy|Kajagoogoo|3357587|535dfc68e302fc7360f97961776f09fc|948b73|c5c6ae|1983|w|
Try a Little Tenderness|Otis Redding|722642|5280ae78e85a7df8f243851e1ca8de3b|3c94d2|6f2322|1966|w|s
L’envie|Johnny Hallyday|2178582|585c7655d5d90916712938f9959a02e2|c28558|3f7579|1986|f|p
A Whiter Shade of Pale|Annie Lennox|1043778|8009c032df18acf91c651fa6001bb985|c43737|6e625d|1995|w|b
Happy Children|P. Lion|61033358|807fc550cef8623a8543381392567ab6|e95e23|f0a982|1983|w|
L’enfant seul|Oxmo Puccino|491549412|bdc93758de5a8355ab08f33a7b448299|c8302b|57110a|1998|f|r
This Ain’t A Scene, It’s An Arms Race|Fall Out Boy|911492|cfc8ab8353cf2ad3d789c05bfc4d23ad|20466d|6f5a44|2007|w|k
Rise & Fall|Craig David|143170316|3ccc40587d0c9bc4ef4cab1a82adc558|2e4a61|8596a4|2003|w|
Mais qui est la belette ?|Manau|907865|534dab56647d8a6733379e345de61478|db8c16|ccb8a2|1998|f|r
Fortunate Son|Creedence Clearwater Revival|96466138|7ada3abad33c88c4cb2354623b4f4700|322e21|d9d4c6|1969|w|k
Seek Bromance|Tim Berg|134816062|0a4bc2de7e95e9eecf92b30f54e00397|c42539|bd7779|2011|w|e
Work It|Missy Elliott|663571|3107645edd0465b8e6203c29736cd769|6f4336|b9a3a0|2002|w|u
Conga!|Miami Sound Machine|565055|1b0411abe7d773fd5e5d56c47da318c6|282a25|bbc0c1|1986|w|l
New York, New York|Frank Sinatra|139902529|b2900db77f48c09c340f1088e2059611|212121|666257|1980|w|c
Rien n’est parfait|TAL|62033180|b1688f2f67dc1885aab36079aaa0d73d|c61f1e|0d3a45|2013|f|
Derrière l’amour|Johnny Hallyday|2254116|58bb270f77a016d052cf2b657317d916|cf7e32|613b24|1976|f|
The Letter|The Box Tops|1093255|4121c91bc7df364427704ecf400652f1|c3a74b|b5482f|1967|w|
Soirée disco|Boris|2702363|34da7b43e70eaba610a0200963eb9b44|212178|e0d416|1996|f|e
Just the Way You Are|Billy Joel|988630|5c68316092e84b703d2118e7f1c7baed|d1cdcb|363030|1978|w|bk
I Got You Babe|Sonny & Cher|735788|eacdc13e03cfc6acd7086d0529a60de3|456983|20212e|1965|w|
Deja Vu|Beyoncé|2169145|487cb6161966223c949f4d39c04c7b6f|b98158|91c7d7|2006|w|
Lady Lay|Pierre Groscolas|4315255502|bc32757226a5ea12fbc73b4ec7113d87|ece5d5|212121|1974|f|
Nuit|Fredericks Goldman Jones|730170022|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323|1990|f|
Mundian To Bach Ke|Panjabi MC|2139840647|e77c70f00aa685c86ca24e78337dc92d|dfd049|a08948|2003|w|e
Every Teardrop Is a Waterfall|Coldplay|14299593|e0dd8263dfed37c50a868abbf65fd7da|b7454a|aaaaaa|2011|w|k
De temps en temps|Grégory Lemarchal|1143610|5bb1a1a95e227e4f557ab2c587ed2190|b1875f|7c4d2e|2007|f|
J’ai mal au mic|Oxmo Puccino|483173622|185c173bd3a7f02fef18ab123373f886|252122|e0e0e0|2001|f|r
Vamos a la playa|Righeira|383445301|852ec740a8e97c2386da53c6c21c7ee6|e2ec50|e35fa8|1983|w|clt
Waterfalls|TLC|1043894|3134fd3fba883b4e6c8df8dc1487dbef|bf4319|502d1d|1995|w|s
Dreadlock Holiday|10cc|23494861|18a978b8c47e332e9fa4d642b077d757|0e508d|85a1b6|1978|w|
De Do Do Do, De Da Da Da|The Police|2525870|316afdaed93c4a18cf730389648d03d6|334683|1a2e2a|1981|w|
Day ’N’ Nite|Kid Cudi|929199652|a396be85f19dce1c8dcbfd373e478c8d|ab2a3e|e9dcd7|2009|w|
Mercy Mercy Me (The Ecology)|Marvin Gaye|1133408902|dd5e37f720256949a07a7e1a91754550|445c52|9b8865|1971|w|s
You’ve Got a Friend in Me|Randy Newman|696962792|8db611b3f6e9e3b846413fc566267cb2|a05c32|6594d5|1995|w|c
Passement de jambes|Doc Gynéco|3134132|d341f51cee249dafd63447c63797c000|866831|cececa|1996|f|r
School’s Out|Alice Cooper|730866|dc4ed42702c446012d724249c5901743|cb9d38|7f5a2a|1972|w|
Con te partirò|Andrea Bocelli|94107092|d9928bc2e3cfa804ed169fa64a91113c|d5914f|2e3339|1995|w|
Racailles|Kery James|128521461|a1e1c847b390b369ad838a7a4cbc141f|212022|a39c9b|2016|f|r
Je vais à Rio|Claude François|793837|3e0f2294ca0604a1cd40e2fcb51905e9|720b4a|b17d65|1977|f|
When The Sun Goes Down|Arctic Monkeys|4315319|f7a0a1ca91431861989efe5a22aad557|172b2b|7e9999|2006|w|k
Demain sera parfait|Jean-Louis Aubert|7369769|d5f12d9fa8748f27972a728038d64a11|d88034|864a20|2010|f|g
Il était une fois dans l’Ouest|Ennio Morricone|87751115|02c1b97feca2345e5fbd8842589ec06c|eabc2f|c1461d|1968|w|
Mr. Jones|Counting Crows|925653|dd42edba056119169528c4e0a6a784c5|e59939|806b42|1994|w|
Edge of Seventeen|Stevie Nicks|680601|ab42dd1a71de8ef5857cb981190b8a78|a9855b|5e4d36|1982|w|
Je sais pas jouer|Pierpoljak|2295357|42004cdbb38e28a508d3c060d6989fbe|e5c58f|cf7029|1999|f|
Confidence pour confidence|Jean Schultheis|82603736|aebd524f0a28a83551fbc7b2a16b88f4|d91f17|4665a8|1981|f|
You Are the Sunshine of My Life|Stevie Wonder|596034712|dc11aaf0240dbaf1548639e1c5df8db8|e9c324|49709e|1973|w|s
Sadeness (Part I)|Enigma|4621947|93e1de0038aad19f040cb6cc0d94b347|e0c69c|1d2225|1991|w|
Un enfant de toi|Phil Barney|2301725|a1c37e297046a7525ea6b5f800218d8c|ed704b|792224|1996|f|
Tombe la neige|Salvatore Adamo|854688952|4318ed6eb8d7db68741e387e698c4795|dc6941|7f3621|1963|f|
Never Ever|All Saints|706847|857d5a6a2e578552e35d3a02b8e8a1e0|a8c0bf|607070|1998|w|
Une femme avec toi|Nicole Croisille|3869281561|896375e90b364aeefa8931ee1a168f7f|4d7298|9db6c8|1975|f|
Elle était si jolie|Alain Barrière|624149542|56809e442e91e854bee32de6c9bad804|dac4a7|ab7d85|1963|f|
Mes mains sur tes hanches|Salvatore Adamo|409932002|0545392ac015d63d865c4ce3db85d6ba|eec04e|ac1f11|1965|f|
Lean On|Major Lazer, DJ Snake et MØ|657813082|ea67c81a9d8dfe544c9ec050a4c899e0|e92eea|820d44|2015|w|pt
Mo Money Mo Problems|The Notorious B.I.G.|1256900902|c1a74b7fa8de503d015f37ab85b1ad1c|9e1012|d18985|1997|w|u
Laisse tomber tes problèmes|Collectif Métissé|10495604|4d84a8bb64ada83a61b0f238c26158fa|c2232a|16759c|2011|f|e
Everybody Loves Somebody|Dean Martin|72398167|08486976b5ae0ded725ed59da2fdc4c5|b22b30|6d6d6b|1964|w|
Hits from the Bong|Cypress Hill|1015879|ff3a4fbb250a131f8cf3f413814eb29a|655647|a89d8e|1993|w|u
Mary’s Boy Child / Oh My Lord|Boney M.|7599959|2c4bc0afff70893835719499c36467df|b17e68|6d242e|1978|w|
Photograph|Def Leppard|447557232|41d9eec944f1241f1b341fb2563e46ee|c69040|567086|1983|w|bk
Glory of Love|Peter Cetera|2627636|344b839a50288536dea2d57290672244|1274a8|12325e|1986|w|k
Lily|Pierre Perret|3487037741|6678e40578f868afa4aff079ce9e2663|c68d61|6c5348|1977|f|
Knock On Wood|Amii Stewart|10370275|2ab479e377517fe0cf9fa35569f61e07|5a8cce|bd406e|1979|w|dps
All For You|Janet Jackson|3168996|ff125d71cdbd7314f68e44d331356e09|b97b5c|eedcd2|2001|w|
Dakota|Stereophonics|2420458|0d210da789d5468aa7f4322e4c4941b8|303b3f|888c80|2005|w|k
No Woman, No Cry|Bob Marley|1583148|5db36bd3cc7b31adae35d856cd66f23e|e06341|edcb94|1974|w|t
Summer Jam 2003|The Underdog Project|61661217|e929fef766df2dd0231f6e166811d4ea|dce24a|708eaa|2003|w|e
Serre-moi|Tryo|4285026432|724ed468e856fbf200a49a46570b6e51|f1ded0|875b4d|2003|f|g
Say It Right|Nelly Furtado|2430344|55a124e01e46d0aa494fc59afe53c639|c71424|cc853a|2007|w|
Sweet Child O’ Mine|Guns N’ Roses|518457332|75c0f08e23dca1c8e25b298ee67a41d1|a81935|212121|1988|w|k
Femme libérée|Cookie Dingler|3423597961|e80a4d8985a98e626b78842d3088912f|ec9b3e|526bac|1984|f|pt
Ma liberté|Serge Reggiani|755346412|424ae3651c70aa2aa4e113842e93c32a|b2b41c|a29e9d|1967|f|
Bad Boys de Marseille|Akhenaton et la Fonky Family|3134123|5ccd8ff326976480ce169a36d5fe0fe0|e19e3b|985e33|1995|f|r
Comme un garçon|Sylvie Vartan|3786102562|e9d9d30fddfb018e8a4c729a08a2b0d3|d0a377|82684f|1967|f|
(You Gotta) Fight for Your Right (To Party!)|Beastie Boys|1085495|aa589618a8503edacfa8e341b1ef485c|e1d3ba|a59e8d|1986|w|u
I’m a Believer|The Monkees|764920|6e6a035031deac68c0d498fe311ac145|c0b44a|786f4a|1967|w|c
Bésame mucho|Dalida|1165854|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328|1976|w|
Civilisé|Lunatic|3228045341|25802565da427fc2d40c45e5291a989a|3c4d57|798f98|2000|f|r
Hands To Heaven|Breathe|4220963|dc9e744a9a7421f847ded26324d9fe08|e5e0d8|292319|1988|w|
Aux armes et cætera|Serge Gainsbourg|119875198|b8368dd95ef93a9942d897e485178925|4494b4|c1884c|1979|f|
Inch’Allah|MC Solaar|9825866|a708fbfe63b527aca3ca1f27a73a3837|cadfeb|30575a|2002|f|r
Gypsy Woman (She’s Homeless)|Crystal Waters|1926865677|ef7d4d5227315f172383f9ed60f3e3c6|66bbd1|364448|1991|w|ep
Praying for Time|George Michael|414745972|82ebe4b22d1f14bd0b8a849c952f3689|75614d|a19e99|1990|w|
Je suis de celles|Bénabar|838081|b5cd3d7181488c1ed6460dea0beb70ba|a5b29a|1b1b28|2003|f|
Overprotected|Britney Spears|540192|f2da1d30e3232ebcf663cb466be034e8|18addb|0f5d9b|2002|w|
Meet Her at the Loveparade|Da Hool|2045360607|917c9f6ba778d988d9353c310a903b73|368beb|0c3d77|1997|w|e
Nothing’s Gonna Change My Love For You|Glenn Medeiros|1586991322|4fccfe247df876162ee6a906750c0ba9|d59959|2c4c48|1987|w|
Chante|Les Forbans|3155637511|1bff20b2b5d707b476eaa63a1ea5b863|5193c5|ad113b|1982|f|
There Must Be an Angel|Eurythmics|1022290|81061a21fd646f5bec5dcfe32684385b|b9483a|dab28a|1985|w|
Ghetto Millionnaire|Black Mamba|3589461041|1836049c958846bbd6ec3dd70bb329b3|d5931f|7b3c10|2007|f|
Comme un boomerang|Serge Gainsbourg|508426812|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336|2011|f|
La chanson des Restos|Les Enfoirés|836542172|f3de21f6b1f48eb02dbf972d1bd2da6e|b6122e|f7f7b3|1986|f|
Let’s Get It On|Marvin Gaye|2432823|e8bf5369b0d4a9211e209952ff903265|d22241|d48a4f|1973|w|
Sex Machine|James Brown|44926141|2700692db4cd43b6a0793221fd3ca2e8|c92e73|6e1535|1970|w|dkp
Hey There Delilah|Plain White T’s|4173643822|7a83573cb86eb70c8903db13b5fdd2c3|182239|6f8ab7|2007|w|k
Daydream|The Lovin’ Spoonful|970192|5aec5e7d139471841bb065498a6595ef|ebe8d6|31231e|1966|w|k
I Can’t Go for That (No Can Do)|Daryl Hall & John Oates|569559|929bd320066244bacaea2d4ca054d73a|e6d8c8|2f1a14|1982|w|
Stomp!|The Brothers Johnson|2501713|51bfdebc5312f2eac25113a63a2a0c22|bd1420|481125|1980|w|ds
Flat Beat|Mr. Oizo|3748159|331d18ce92c355bc0dd5b699e063249c|824d37|ccab67|1999|w|u
Mauvaise foi nocturne|Fatal Bazooka|3498720171|8c2375438b4ffb6567afbfdc2c895d9e|eccd40|7e6c37|2007|f|
X Gon’ Give It to Ya|DMX|2251072|a3c21474dd233579d67c7bae22ee1f0f|c8352b|6e271c|2003|w|u
Rabiosa|Shakira|79589202|e5f3faf34a31ae0a4552e7f86c819170|deab97|794c59|2011|w|
More Than A Woman|Aaliyah|3380595501|73e6493b9e95ec5c64cc44978c30d269|af958d|725a53|2002|w|ds
Emmène-Moi Avec Toi|Perle Lama|515854162|f45a5c4bbcc94a20543ad3b066660e24|b18248|514d33|2006|f|
Il y a trop de gens qui t’aiment|Hélène Ségara|907396|09b88649aec972301a93316c62242056|b18977|593e29|2000|f|b
You’re The First, The Last, My Everything|Barry White|537995772|04006fbbc4dda9cb6990b24a7f0428f8|8e8f93|313133|1974|w|d
Si je m’en sors|Julie Zenatti|2204699|59277a7d5d32e3b656c2e313bad9600f|8dbaa7|38795a|2001|f|
Regulate|Warren G et Nate Dogg|953902|85d1c09a8c8833040465ec867ba55f59|293e4f|5790b3|1994|w|u
Obsolète|MC Solaar|1490805682|61bfb3f396bf4c008e8384eee6988348|e3641b|114256|1994|f|r
C’est bon pour le moral|La Compagnie Créole|13025822|077f74dfe366c98b402a09a3a414203f|be8067|2f2c2c|1983|f|
Save Me|Remy Zero|3664135|5a57ff1a9102ba3133b4def5c5dd13a8|9d9c81|4f4e46|2001|w|k
Devil Woman|Cliff Richard|3124137|99e7cf0a28ff982fcc149d4fdc523cf6|e7c717|edd07c|1976|w|
You Don’t Know Me|Armand Van Helden|603415762|ff5ad8759214769ed6dc0e045d59e391|5e7276|1d2327|1999|w|e
Le petit train|Les Rita Mitsouko|355704221|5ab1575899c68a3e6cc8bdd99a4be463|bc7b45|6f3e32|1988|f|g
Murder on the Dancefloor|Sophie Ellis-Bextor|2565732242|85cf9a07699998c3fe7e231016c2cfb7|e1d2bb|af7f70|2002|w|cdp
Something Happened on the Way to Heaven|Phil Collins|126371729|49fc8e95b072b484a6c9b3d4500d7709|f0c58a|ac834f|1990|w|k
Love to Love You Baby|Donna Summer|487042362|31ae32eedb76d458f95b26a9ba35ac49|813f96|e39e7a|1975|w|d
Live And Let Die|Paul McCartney|126368823|77cdc86fc3903aca79d84825e9e36b4b|f3b88b|b87b5d|1973|w|ck
Noir c’est noir|Johnny Hallyday|922605|254165fd629666b60f45a324b890028f|ebead6|9a9f94|1966|f|
Wonderful|Ja Rule|3007892|d724d111ffbc4095d8435af0a08c43f3|8e5f3c|392b20|2004|w|u
Papa Don’t Preach|Madonna|678363|43a8e2b1b035391f58b0927cf1040bc4|3c3861|d7d3df|1986|w|
Somebody to Love|Jefferson Airplane|570650|31a1edf24e4a10da27c99d39c183aa71|d26d6e|287595|1967|w|k
Two Hearts|Phil Collins|134036390|d74bc3362822f21125e1bc5778e3cd13|56686a|1f2b2a|1989|w|k
Fallait que je te dise|Sniper|15555045|40da4bb4dc511f56ac5fb42009bb48b0|7a6b54|b6a98c|2001|f|r
Abracadabra|Steve Miller Band|404237102|d0edd4144289b933d49d158201cef9b6|50392a|a1b0c4|1982|w|k
Dieu que c’est beau|Daniel Balavoine|1157010732|da77f17b09d87b19891da616f91b7d25|2d99a9|c8beb6|1984|f|
La plus belle pour aller danser|Sylvie Vartan|3819673981|b0f2dc95991ab300b343f5b87c9c0057|3f95b3|de9673|1964|f|
Free Fallin’|Tom Petty|2303727|6e9c12e4095a8642b8d5ccfa25087e4b|ddae3a|0d7a87|1990|w|
Life on Mars?|David Bowie|107474522|d10ad234d6a298ef06cb0ed338700918|a49580|795e34|1971|w|
Même pas fatigué !!!|Magic System et Khaled|2186378957|27c55bab709ef478413606a0cc6339e8|b82c65|db7937|2009|f|
Je zappe et je mate|Passi|2106872967|406cd4e56d04e5a476cdcd499b47c0f7|0e6483|c14438|1997|f|r
Barracuda|Heart|1080638|7847bea7221d7572dab879611f710ecd|ae553f|60261f|1977|w|k
On se retrouvera|Francis Lalanne|2781933|4bffef5a12f0aad8a24ad9cb4c065fc1|8fb6d5|9b6055|1987|f|
You Gotta Be|Des’ree|866837|798a04eb129a85e09ce654b336a44e9e|b3d0cb|212121|1995|w|
Tik Tok|Kesha|15595929|251c4a99e0b9091072011236780b4ae2|7a6a5c|b4aaa3|2010|w|p
Lucky Star|Superfunk|3106327481|5f9d4a611e2d2365fc444bb7ba29648b|b88e55|7c9bbf|2000|f|e
Tu veux mon zizi|Francky Vincent|841665062|f7c088aa644c074a8c9ca5ac8018d5db|2690d6|835943|2009|f|
Happy|C2C|54519761|fb2b1fbdb9779c146ef7bee3c4d00507|bd8433|41acba|2013|f|cept
Red Red Wine|UB40|3125744|67649d26b73794c3f2ad26be81a7b343|186bb0|d22734|1983|w|t
A Groovy Kind of Love|Phil Collins|134036244|73e6481676a8ab3e93f0f7b79a9cff68|702a35|958981|1988|w|k
Si loin de toi|Pit Baccardi|21726661|5ed29cadf08fb38254eeabbcf72e645a|e0e0e0|3a3a34|2000|f|r
Epic|Faith No More|3590156|05dfc86a038cbc672be585784d0a0e76|e8643a|a1b241|1990|w|k
J’ai un problème|Johnny Hallyday|2022022937|1d9a68931b5662ea6f67472ca926eeb4|e0e0e0|47443d|1973|f|
93 Hardcore|Tandem|515861622|870b3002720771d18cddd32269633f1c|544b41|bebbb9|2005|f|r
Love’s Divine|Seal|730470|42dba4c83a7432571d932f3cbf2e69f5|816c49|bea780|2003|w|
Sacrifice|Elton John|1166025|1cb1ba8c9d2357c6cda590b48ac2d642|272925|e5e5dc|1990|w|b
Tant pis|Roch Voisine|554640|dbcf65a78582be8c6adab3f6484b0eeb|565a59|bcbdbb|2004|f|
Puisses-tu|Jean-Louis Aubert|7624219|90e8da0064ec145d919c582e9557c588|d79a56|8c6036|2010|f|g
L’impasse|Kery James et Béné|365936491|d102406ff7e881c55e0cbb5b8afdc6b0|3e2f2c|a69393|2008|f|r
Caruso|Florent Pagny|2391615645|fd264d68413255dd10b308c2a0ee7bf6|bfa38e|262b36|1996|f|b
Hold on My Heart|Genesis|14638214|4ce121328888d3d49fec4edd5e524f17|884a35|e0e0e0|1992|w|k
Prendre un enfant|Yves Duteil|365936121|4ba93c756be4f17372fc072984b7d077|bca474|715444|1977|f|
More And More|Captain Hollywood Project|143154464|55053ac3f523c231fb7850e67731b9e6|bbaa13|9b2415|1993|w|e
Le cimetière des éléphants|Eddy Mitchell|923200|624f9cab68869f1f5e4e766428223c6d|c98f70|f0ceb5|1982|f|g
Mon amant de Saint-Jean|Patrick Bruel|74296102|93920965c1e353b2668931d2a74062b6|7a6b6c|423233|2002|f|
4 mots sur un piano|Patrick Fiori et Jean-Jacques Goldman|573736|9893d347e05be614936f8f4feeac01fa|c8cad4|3f4b57|2007|f|
Papa’s Got a Brand New Bag|James Brown|541625122|70818e9d64c922a0c87702b4738d8930|ae1e2b|e4a324|1965|w|ds
Rain and Tears|Aphrodite’s Child|1168596|67470349b78e4ee29826c4963f8e8dd7|6490bb|bda280|1968|w|
No More "I Love You’s"|Annie Lennox|1047744|8009c032df18acf91c651fa6001bb985|c43737|6e625d|1995|w|
Steppin’ Out|Joe Jackson|6023826|b4c48730a5ece99c1a981cb0c2c71e05|083d55|c7f9e0|1983|w|
Ring of Fire|Johnny Cash|856630|77f80bcc424dd22e4c9242c1c392f9c9|5c6260|c39f55|1963|w|
Die Another Day|Madonna|783963|af94cdc12a0efb407953badd264ef5a8|981516|2f2627|2002|w|
Hardcore|Ideal J|1111413092|4cedefac7d9c989a6946e71c326b6990|c8141b|0f4c84|1998|f|r
Sorry|Madonna|679225|8e499d7b0e9be5b77eb6c2697e179fe3|af4b85|a43b24|2006|w|
Lettre à une femme|Ninho|898651802|b351f0e935c9c3901f8d893b92ab952a|2f2f2f|6f6f6f|2020|f|r
Informer|Snow|3884974|0996a0671d5398ebd0b2443f9ea8ce9e|bd4918|988980|1992|w|tu
Lola|The Kinks|3788403772|e9b6cf5dec3a63b57167cce179281e88|e0e1e1|85d3e7|1970|w|k
La colegiala|Rodolfo y su Típica|112439094|d54a511020ffcb43da2513ed95aebfcd|731e18|8f503a|1982|w|l
Green Onions|Booker T. & the M.G.’s|358680521|0200687500c6be43ceb9aca484677b3a|da161e|efe2be|1962|w|
Stereo Love|Edward Maya|15543069|8e8556627cc542e882ee0b76cc04651f|c99a79|825237|2009|w|et
Video Games|Lana Del Rey|16149853|4c2c6143c3e83a01ea73517c57d1d138|728cbd|e2d7d4|2011|w|k
Gloria|Umberto Tozzi|1374406232|c17fd8245b171626a438b1fca9fbceb0|94afa6|eab388|1979|w|t
Where Did Our Love Go|The Supremes|1182495|2b54e7c2501c16d2c6cbe34e9d2c55ff|11331c|dcac7f|1964|w|
La maison où j’ai grandi|Françoise Hardy|539778|445198e9a050af96eedac15be32c0308|e29e41|804528|1966|f|
Oualalaradime|Zebda|2277543|ae8633f4d8b625aa64927c5ca72c2666|4ec1ee|24759e|1999|f|g
La neige au Sahara|Anggun|13228611|a2df0e4cafbf476845ce171f9df04933|758bb0|ddd2c8|1997|f|
Play That Funky Music|Wild Cherry|1067076|e6f5bc9660b61f7e99c8eb3a108a74f8|ba162c|d56a57|1976|w|dkp
When the Going Gets Tough, The Tough Get Going|Billy Ocean|6071028|8ba46c9d4354710600f14508eaa76d8d|d09067|ded7c6|1986|w|s
2 Times|Ann Lee|76714937|852485f4e7db71e6e0a333a29f95965d|dfdcd5|a98d5d|1999|w|e
Magalenha|Sérgio Mendes|1444380712|0d62cf8a07e049ad935d9a69306c8150|8a3b1e|bba356|1992|w|lt
Sous l’océan|Henri Salvador|84363855|b1b6f5405c01e9da693b2163b541e0b5|ca3820|1173ab|1990|f|a
Have You Ever Really Loved A Woman?|Bryan Adams|1582154|6863d958964589b41d07ff135bab7b41|e2701f|b32124|1995|w|
Aujourd’hui|Bigflo et Oli|101326458|debf7530bfbc7edd354ec80c777ef3e4|af936e|6c5447|2015|f|r
To Be With You|Mr. Big|394503992|19852276308f92552ca06add5a75dc0c|c23b39|323634|1992|w|bk
Mamma Maria|Ricchi e Poveri|636403|9f173ad75f8deb47cc739208fac80e08|1b4878|b05245|1982|w|
Pass The Dutchie|Musical Youth|605723362|b73cc07b0c089f39ae7beb2b6504840d|e9c71e|ab853f|1982|w|
Heart of Glass|Blondie|418231512|040aa7c539264730521db562c24bf414|d18070|962c31|1979|w|d
Ain’t No Stoppin’ Us Now|McFadden & Whitehead|72089252|36895f755865d4f9653baa5a9a63dbda|cdb9a2|382831|1979|w|ds
XXL|Mylène Farmer|2162257|af6887d3a0472a03f894ee72dfa394b4|ececd5|beb092|1995|f|
Guilty|Barbra Streisand|1081069|8412acd3b03dda82a90c0fcb06350b06|d38a5b|563b30|1981|w|
Intergalactic|Beastie Boys|4013664|7fa82a968ce539bef38a45bcf82a23c6|edc84d|696c59|1998|w|u
La légende de Jimmy|Diane Tell|71268830|62016b7573fdfce11dfd7b43c5ea02ee|339cb1|eae4d0|1990|f|
I’m Real|Jennifer Lopez|42187681|7c8715d003f293bbf8937fda0ef35b16|d49b54|96582c|2001|w|
The Boys Are Back In Town|Thin Lizzy|1101200|47cc1c55a1869ad90436baa9f917757e|bec7d1|2a2c30|1976|w|k
Elles demandent|Medhy Custos|3826330551|b2e8a5e4515dde1d35b37db411e20f89|9b571a|383533|2007|f|
Barbara Ann|The Beach Boys|3091983|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1965|w|k
Bidon|Alain Souchon|2246523|d7e4efc2991a5ffa61a53c42c82e26dd|b0b8bc|192919|1976|f|
Reste en chien|La Fouine et Booba|554585|b51f3b5310fd296bac277651eb200900|a5998f|3e3c36|2007|f|r
Under Pressure|Queen et David Bowie|4091936751|5bbfab8ae2def08b9d58932b5e6121a4|e9b824|dd6b90|1981|w|k
Gravel Pit|Wu-Tang Clan|2466305|6c46e9190c4762c8d7037f8c8db9c535|c1162a|590909|2000|w|u
What a Wonderful World|Louis Armstrong|62347641|e521bade4db2c78dbda6c334905f6ea9|ae8171|debba9|1967|w|
Retour aux pyramides|X-Men|2554564|0c4e0c7e272aa85e6157d35a6c48cf5a|cb2d1c|a48f55|1997|f|r
Cassius 1999|Cassius|120536302|29ced5ed055acdee52649d46ab39f93a|c7a614|8e562a|1999|w|e
Laisse parler les gens !!!|Jocelyne Labylle|65004123|1822f07a585758473f8574a6a3bf35b5|618dbb|c07924|2003|f|
Oh!|Micky Green|883277|65c83994c3da589d4cb33a922f0c4ca5|d09ca0|6bc3a5|2008|f|
Quelque part|Sheryfa Luna|579936272|f08759a4730061fc0de4290a7ec06e10|cc1715|bc7b5e|2007|f|
L’instant X|Mylène Farmer|2162254|af6887d3a0472a03f894ee72dfa394b4|ececd5|beb092|1996|f|
Ocean|Thierry Cham|8391318|483e877208fa992983e59df603a288cb|c9e1ef|25373e|2000|f|
I Will Survive|Hermes House Band|2911277881|ef5ed7a9bc00d100e5e556c1c392e3ed|c1322f|5b7815|1997|w|dp
Viva Forever|Spice Girls|3134163|b6f00b7fbad1047dd4fddbf00bf173ee|c09d88|f3ddce|1998|w|
Vincent|Don McLean|3166507|e8514b388d88fabe7e094b4d167c583d|682a20|eab0a1|1972|w|b
Poker Face|Lady Gaga|734508762|fad7de079aa103d60ec1e2d1582c2281|30302e|d0d1d0|2009|w|p
I Think We’re Alone Now|Tiffany|65121042|10a26fc17498f11ca673ae34d24e5f01|ea8163|a54235|1987|w|
Les Mots|Seal|4688259|ba401f29b652866924ee2ab61d3a8407|212121|565657|2001|w|
Ça va beaucoup trop vite|Bigflo et Oli|1794017827|cf5b3c8f8731b2c306e128c910b66575|ca8142|622d17|2023|f|r
Nous (Donna Donna Mia)|Hervé Vilard|2628808|f2cf147ecb65e0644d7b8c475b315692|e16253|53bad1|1978|f|
Chanter pour ceux qui sont loin de chez eux|Lââm|1495554532|46ea992dbcec9cf700225680bef4975f|d7a588|eadbd7|1998|f|
I Love To Love|Tina Charles|1178376572|4c99b4e561de734acaa1bf8a77e28d78|7e6b68|bdbbbc|1976|w|k
When You Look At Me|Christina Milian|1052626602|67865a8fd4e73ebc9238cc3dfdf60bf4|d49e64|935736|2002|w|
Ghetto Supastar (That is What You Are)|Pras|626546|d643a74eae0569b71924e5dd800e43a7|ca9882|e8d8bd|1998|w|s
Bad Moon Rising|Creedence Clearwater Revival|593439072|8cf6b18eba8e0fa730b9a37f7d00f9a4|583426|b07e63|1969|w|k
Petite sœur|Lââm|1495683602|84e41d3162996defa77d9af4a9ba9a81|d12e27|d87572|2005|f|
Some People (ton désir)|Ocean Drive|2739438|de5d9a840bf5c3baf05b34f96c823d79|c59175|755e51|2009|f|e
I Follow Rivers|Lykke Li|9909711|28edc0ffea09cace9b2ee91aa7fddce8|8a8a8a|2a2a2a|2012|w|k
Fooled Around And Fell In Love|Elvin Bishop|4733215|42338fc3181d6575ebae247abf26d794|ee5255|3d307b|1976|w|c
Me and Bobby McGee|Janis Joplin|1040945|25e2cefd69f4f69c08a6b49a39e1e998|844b3f|6c909e|1971|w|k
We Didn’t Start the Fire|Billy Joel|626123|8a44cff0ab7a842716dc62235a211a30|b53537|281e1c|1990|w|
Victoria|Keny Arkana|615784852|5b1d9d8f0841e890a562114dfefc992f|9d5a14|392410|2006|f|r
Cherish|Kool & The Gang|543098582|7506d1ebfe34d26bb82925d9c2cd3421|de784d|e6dbd7|1984|w|ds
Low|Flo Rida et T-Pain|786826|ee8a5b0e6d8429ee34627ef9ba35678c|91897f|423b34|2008|w|u
Born to Run|Bruce Springsteen|132635408|c071343c0d0e73ceec13218e08f28aae|262626|5b5b5b|1975|w|k
Malamente|Rosalía|501851822|d9dd828f4b0208ce51c0b58e7091466b|c8ba87|836954|2018|w|l
Pas le temps|Faf Larage|3051552221|04a6f61d1387997d5dcc1a5c67b07109|c07658|37709d|2006|f|r
Bootylicious|Destiny’s Child|4006939|6569bbc2ccd786c051555084ebc9b355|a15a47|441c1b|2001|w|
Du rire aux larmes|Sniper|15555073|78794ff4bfc8f17b4ddc0facf919e1b9|e4a92e|91661f|2001|f|r
I Can See Clearly Now|Johnny Nash|13784672|1b06faa038da6e542d41d109c1674a80|24201f|925940|1972|w|
Midnight City|M83|92213550|c82449a6fb6a40d947b79a2328ae0eb6|2e6787|523242|2012|f|
Lucky|Britney Spears|13142668|2ee378abaa92e28306850b4b0efe2f03|91662e|cda379|2000|w|
Raindrops Keep Fallin’ on My Head|B.J. Thomas|108312866|c3b9d23f3ff28b6a7cab2048b3ef5269|9ac6a5|529777|1969|w|c
Everybody’s Talkin’|Harry Nilsson|417842972|0a8225c99394ffc1f8547c25786f8cb8|e3bd80|b7c8d4|1969|w|c
Bailamos|Enrique Iglesias|2279352|283dbe1ebd46cc2892f75238aac2db71|d48f67|804e39|1999|w|l
Comme Avant|Mathieu Edward|598448562|226c99ed9fa1e97d951ea63c5a85d8bf|7c2741|6e6d7a|2008|f|
Greased Lightnin’|John Travolta|781563102|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|c
Whataya Want from Me|Adam Lambert|4764439|29a443dfa0f33bad226b271da27304e9|46598d|cf898f|2010|w|
Rhiannon|Fleetwood Mac|664437|662706e98f7e16249bf7d8e65b4974ff|b19c72|4b4c2c|1976|w|
Give It Up|KC and the Sunshine Band|120731036|58d96113cbc1f5e73c56aee492b8949d|eda848|e9cbbb|1983|w|
Wherever You Will Go|The Calling|82292818|09c1f0c98d0c5bf23b0adf471eed3b07|c52a36|cc956e|2002|w|c
Popcorn|Hot Butter|108312306|1f3b74844395dad1e54e11e23fceb350|5c91ed|e6e617|1972|w|
La Superbe|Benjamin Biolay|92366738|a78801961893ab4caf36604bcab0d9d8|35526c|eac89a|2009|f|
Les vieux mariés|Michel Sardou|774810472|e3c2c946a65b7944a8dd310ce8b96e8c|af875b|e3c7b3|1973|f|
Qu’est-ce qu’on attend|Suprême NTM|1037909|f572996349d358208e6e82c07cae08e7|7698a5|304d5a|1995|f|r
Build Me Up Buttercup|The Foundations|3813135572|6fccee7dbb3575d0e40722e15dc68397|909128|822729|1969|w|
Regarde-moi bien en face|Gérald de Palmas|14193983|3a56533db49115fae0d62310c2304164|dcdbc8|898f84|2000|f|
Le Même Que Moi|Gary Fico|8142056|8bd5dda28e660655c624bff2b0bb7af5|c91514|ebc8ba|2011|f|
Self Control|Raf|1345872662|b53b922b17cbf16199a74c05fc0ed3ef|1d98d5|e1dfd8|1984|w|t
You|Ten Sharp|22961611|1e052cabeb6612274f9c59c9d2457629|e3c6ad|524f4f|1992|w|
Together Again|Janet Jackson|1939641407|9ef879250b2a691568be7f1bbb91cdb6|d2906d|ab3e3d|1998|w|s
Le Brio (Branchez la guitare)|Big Soul|767140272|8176006ae2a8b0f1f885b7f2ca83a25c|e8b01c|c92323|1996|f|
All About Us|t.A.T.u.|884754|8841b5913fc52e3868f0ca4a7cb4342b|d0b49c|7f5739|2005|w|
The Drugs Don’t Work|The Verve|398570672|ecc7727e897198892b98e7c019fba45f|5d6038|bcb286|1997|w|k
Nasty Girl|The Notorious B.I.G.|3616627|040e3ac9807dc840e8139a29e1ba6c7d|222e5e|dd6e6a|2006|w|u
La différence|Lara Fabian|80921592|bded046b24ead4903ce5844422fa8962|6b6058|8ca1b2|1997|f|
I Heard It Through the Grapevine|Marvin Gaye|132196486|b760cebcf550348ca53c4f76200d6ce0|dda087|1f2441|1968|w|
Suavemente|Elvis Crespo|13211608|632802924d9d92f2fa04d823cf613776|985033|e6dddb|1998|w|lt
Danza Kuduro|Don Omar et Lucenzo|7600267|f3471043a09592cd5ce090a4fd68f282|a2876c|564234|2015|w|lt
Without You|Harry Nilsson|717104332|5fee3baf136422f5c629a01721394a00|b19014|3f3b39|1972|w|bk
Tout envoyer en l’air|Kyo|614694|945b9d0b6641b3e111db0c409949dc8b|48988c|a0cfc2|2003|f|g
Don’t Wanna Go Home|Jason Derülo|13548266|0f8c5376d6ad5edd6334f4146cf373a2|82a6a8|426167|2011|w|
Lonely This Christmas|Mud|3123854|f83df96bc39989c16cf6eb0a1118060c|3f427c|a0c5e2|1974|w|
Rock Wit’cha|Bobby Brown|921945602|d59ea3d4045200b81567669146b62d7d|824439|af8e62|1989|w|s
Respect|Alliance Ethnik|881064042|35335039d0f92b35e8142831323d353b|c73325|3c4889|1995|f|pr
Orinoco Flow (Sail Away)|Enya|917594892|8e7deeaa0d3ef9ff7b907f5c1da8c086|f2d7b9|756256|1988|w|
Addictive|Truth Hurts|1168377|b50bc6af97233fe38b0b94ab5c2d474e|d13123|e9966d|2002|w|
Le droit à l’erreur|Amel Bent|565422|6a10abd77e2794541f2ad9836de961fa|dfdad5|94887d|2005|f|
Je suis ton meilleur ami|Richard Darbois|668944952|fa7f281948e8c467effb21f85f39b251|27356f|e1ad76|1992|f|a
Takin’ Back My Love|Enrique Iglesias|2604911|d5909ac32e17d6f7c12cc1443aa88428|505a6d|8e93a3|2009|w|
Cheap Thrills|Sia et Sean Paul|115671688|6f3185ebe59880b4b84ce4701913e462|928888|5c5454|2016|w|ekt
Et mon père|Nicolas Peyrac|365914881|81fa6c2dd0cec5b98cbd43581a864a4d|b3974f|29231a|1976|f|
Massachusetts|Bee Gees|139138803|abf272cffad9fb2b1552421ac6fac9c2|6f4988|ba87b3|1967|w|
Décalé Gwada|Jessy Matador|3765178|f5a503879611e6a537b870ba1377652f|866841|312a23|2008|f|e
Je sais pas|Céline Dion|13163983|783b08b576d4500ce8ee4f5de08d38b2|212121|95afb9|1995|f|b
Popcorn|Crazy Frog|130042774|f17ff60c8d136590f4080c4545c4ff00|386dbd|9ac0e9|2005|w|
Non non rien n’a changé|Les Poppys|2150092|e98c271cedb247b6d154ce6c984d9a24|984540|cca48b|1971|f|
When You’re In Love With A Beautiful Woman|Dr. Hook|3444581|106778af03f15458dbd5c9a5853821f3|b44d32|ece3d5|1979|w|
One of These Nights|Eagles|68094422|70a97ce7311f30446298049f65c1f46a|392f2e|cbbb8d|1975|w|
What The World Needs Now Is Love|Jackie DeShannon|3499705|1d397842df24363298988913fd4a6671|368ce0|f091c5|1965|w|
Emmanuelle|Pierre Bachelet|1060053|ab8680d0de0e2587475d2ffeedf440db|c1423f|3a3239|1974|f|
Né ici|Doc Gynéco|3134133|d341f51cee249dafd63447c63797c000|86682f|cccdc6|1996|f|r
D’où l’on vient|La Fouine|9809736|1a3a60c08081d0eb05c0fd942aa41da1|b58d67|75482f|2011|f|r
Ma prière|Axelle Red|811198362|cf5ea24f7257cec79ebed3e577b067e5|54755f|babd9d|1996|f|
Blaze Of Glory|Jon Bon Jovi|1104054|f4a2d8eb0ed56a5c8512cbbde378cdf9|b67b62|19436c|1990|w|k
Mamacita|Black Eyed Peas, Ozuna et J. Rey Soul|921104532|2566ae2d9c10e756d6a0e307fd44fbb2|be4547|8ba798|2020|w|kl
Physical|Olivia Newton-John|3872261161|a57e86ef6776046095fc6f2f0337064e|9d6047|062f3c|1982|w|p
About A Girl|Nirvana|529900441|753428fbca4850a4a63ce9e59a73a21c|212121|9a9b9e|1995|w|k
The Air That I Breathe|The Hollies|3358791|f971194ace264546d15759a0c1a94986|155846|a2a892|1974|w|bk
Didi|Khaled|515038072|e28d75ea1f645fe0cc6b69e741ee5756|dbdad6|e0977d|1992|f|
Patate de forain|Seth Gueko et Sefyu|77471174|1c9b072adb5f01896b859e553d7432c9|e1e2de|504f4c|2009|f|r
Square Rooms|Al Corley|124197164|19ee383dd9bab4bcf7729fd1769e88ad|e8d218|cc733c|1985|w|
It’s Not Unusual|Tom Jones|549298232|2058b5f98d8d3c998b213e7ec9b8432f|d0a98a|513c36|1965|w|
Straight Outta Compton|N.W.A|105364500|2f1ec14d68a7a719526969cf8388e9c5|d02a3a|b2d5eb|1988|w|u
I Ran (So Far Away)|A Flock Of Seagulls|3867266271|358c8d7c05f787736bf407bf92b0ad8a|f1d173|aa212c|1982|w|
Le Temps D’Un Instant|Psy 4 de la Rime|66205438|0578d441aa1aec4ca74d6d840b1014f7|4f747a|a0b3ac|2013|f|r
Instant Karma! (We All Shine On)|John Lennon|7163390|7c89db5249da1843f557174df2df1006|e0e0e0|9bc2e7|1970|w|k
Le plat pays|Jacques Brel|70780737|a7ba2afc06460877b154f134d5ee2b44|23a8b5|dcd8d0|1962|f|
That’s The Way Love Goes|Janet Jackson|3501645|4104f417dff07ee2b6c49b798f8b23ad|f9dec8|c07855|1993|w|s
Je serai là|Teri Moïse|886919302|983973c9a9d31fbd53b7cde32652eac7|cf723f|573824|1997|f|
Be Faithful|Fatman Scoop|9849814|5f0127bce0c1807c975afd65c8eba110|e0e0e0|999992|2003|w|ek
Girl I’m Gonna Miss You|Milli Vanilli|2463954555|93438b5905da18db776bad2b7fa0e630|d81515|e19c4f|1989|w|
Poison|Bell Biv DeVoe|765887552|9b13732b4372ea0d63801c910d993992|cf6b76|5e4041|1990|w|s
Can’t Get You Out of My Head|Kylie Minogue|3138703|b9c59c53c8b8a65c7bb5f44ba1e52e93|deb29b|796769|2001|w|p
Straight Up|Paula Abdul|3109328|5c128a8af757d0e739afae68cfe2163c|2f3d6a|70699d|1989|w|
Le téléfon|Nino Ferrer|2628776|0be242d7aab897e7192f1445a8281057|d9e8e8|495a5c|1967|f|
All Around the World|Lisa Stansfield|140858031|5149d991b8840ea95be2dec610e48a86|e2e1df|0d1b35|1989|w|
Always Be My Baby|Mariah Carey|1012940|98ab83037b73f9fab9d97b5644ea2668|ddded8|514d47|1996|f|
Bouger bouger|Magic System|4052840701|c3cf0a7278071e2c6c03eb2128d7b4c4|ea942c|7f4f28|2005|f|
Gangsta|Bigflo et Oli|101326476|debf7530bfbc7edd354ec80c777ef3e4|af936e|6c5447|2015|f|r
Le zizi|Pierre Perret|3487037351|95f52ac651f339aa18c8508ef7ba2dd4|eea27d|906454|1974|f|
Scarborough Fair / Canticle|Simon and Garfunkel|680009792|86cc48ace3e1914f936b55a1e1e43842|363b37|c4c9c9|1968|w|k
Corazón espinado|Santana et Maná|15437791|6a77ec8399155071fa09c822ad68bd34|9d8656|3b4b65|1999|w|l
La grande classe|Rohff|3129183|2b0a8d4cd9a2fa8614842c4f8809c4b6|212121|e0e0e0|2007|f|r
Tell It Like It Is|Aaron Neville|10682513|fbd3a47bc00617c75d2134a1a5e2fdc1|2cadbc|4d1d20|1967|w|s
Come On Eileen|Dexys Midnight Runners|4255658|9850d5fd87645fa448066952591330d5|c69843|4b2d29|1982|w|
Larsen|Zazie|1085728|1f6501c4752bf1155c1231144543fe90|dfc582|e0e0e0|1996|f|
Évidemment|La Zarra|2157829607|47d54c90cd6df02048c68c9587767f79|8f2d2e|c49a7d|2023|f|b
Dix ans plus tôt|Michel Sardou|774810142|e3c2c946a65b7944a8dd310ce8b96e8c|af875b|e3c7b3|1977|f|
The End of the World|Skeeter Davis|1044571|d0db6f38cf48e9081c8cff0c5f63d7a7|c9a462|44322e|1963|w|
Le temps est bon|Isabelle Pierre|104860508|ed389f3fa379d0adf6f26942d7c73468|985042|769fb8|1971|f|
Somebody Told Me|The Killers|71955236|727528cdf2e2a99d397e872fe2bd856e|2e2e2e|595959|2004|w|k
Équinoxe, Pt. 5|Jean-Michel Jarre|3794343662|dd389324c8d47c9c82b80c8001bdbcf9|878bb1|534c68|1978|w|
Come Undone|Duran Duran|3166606|26e42a1a8eee2426482b026471cbc317|212121|726d67|1993|w|k
Do It Again|Steely Dan|1987726127|d6dfdac98e19bdec4a121dfb2d3f98fa|e2b156|cc303d|1973|w|k
Love Shack|The B-52’s|3929350|03fefe8c21e09377a1452d3c251b62ec|e75b4c|e7ce41|1989|w|
Et maintenant|Gilbert Bécaud|3105014|99636bd2b30ad42b4a71194b2efb95e3|a59d7e|212121|1961|f|b
La belle et le bad boy|MC Solaar|15003618|5f83ebaa565fbdf064debe4dd484fbab|836a52|322e24|2001|f|r
La source|1995|13133671|952bbabb37b5f41b3fe8dc4ef2e5f5af|ecd8ba|2a231a|2011|f|r
J’entends siffler le train|Richard Anthony|2052657|7e75ade4324a800368af512db97fd561|db161e|670c0e|1962|f|
Too Funky|George Michael|414746252|82ebe4b22d1f14bd0b8a849c952f3689|75614d|a19e99|1992|w|
Heat Of The Moment|Asia|552379902|face06ef2f3f2d99fbcbc92783c1119f|a2bcc5|2d3a46|1982|w|k
Bisso na bisso|Bisso Na Bisso|1961524507|9ff5fa27c63922d089a7526f9b245293|c78751|70543f|1999|f|r
The Game of Love|Santana et Michelle Branch|13174252|62c72e82c6a37ab7f620537d3c41bdd9|c4784a|44416a|2003|w|
Diego|Johnny Hallyday|4345631762|5dc7311e065ab4122916576720ef2c49|14343f|c7d6e1|1990|f|
Set Adrift On Memory Bliss|P.M. Dawn|2721775672|393406f0d12e7c5dccf3476e2bfa0947|566ba7|a7b5d9|1992|w|su
La Playa|La Clinique|374198551|4405835dd63eb5960ce6663fbceb5a04|345172|e0e0e0|1999|f|r
Gucci Gang|Lil Pump|399023232|a017a335a8e911088bd526d6866beb37|2594c5|0c4d76|2017|w|u
Straight From The Heart|Bryan Adams|1758924217|1f8fecf4419452d8ea69862147d51417|a8aba5|6d6f6a|1983|w|
Laura non c’è|Nek|683846|41245901d699d35f5b50936beb0cf55b|106fa4|ecc291|1998|w|
Seul au monde|Corneille|138782801|ef6f1a474883ea9d8be2b81a09853073|a15d29|c99e69|2002|f|
Copacabana|Barry Manilow|1076432|4afdf9716c8c66096b13191f5f58867a|e0e0e0|6e6164|1978|w|
Se bastasse una canzone|Eros Ramazzotti|1045034|537cda30c72562aa62c815982e62f7ea|c33f34|3d3233|1990|w|l
Glad You Came|The Wanted|14348462|2aebdbe7a58f37e6085f6419886e59b6|c4411e|1f1b66|2011|w|
Overkill|Men At Work|8164927|e50630120b834520f0f0c14be64eba35|84b5d0|11765e|1983|w|
Wild Wild West|Will Smith|626503|e06e37cd6c0b10dde07ff71b4a95fc2a|db663b|0f6a9b|1999|w|c
Waterloo|ABBA|884046|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1974|w|p
La Vie ne m’apprend rien|Liane Foly|3134606|82cb2b9883b82831a771538443182177|95652d|dfb228|1999|f|
Forever|The Little Dippers|559589762|01b8ce4e1668eaf45521b910e19407c9|e8e819|928e21|1960|w|
I Don’t Wanna Know|Mario Winans|130012244|0c57677dbbbf536f80109d11664f00ad|212121|949494|2004|w|u
More Than Words|Extreme|1579730|1e5d50193b0a906c4cffe0c91a39a26b|ba796c|c6cbc5|1991|w|bk
Cose della vita|Eros Ramazzotti et Tina Turner|1056982|1be86f666c861e0d892af689857b8083|1d5889|836965|1997|w|
Qui sème le vent récolte le tempo|MC Solaar|1421656762|acbadc3eaf25a56c0cd3427a26f8e7a4|0c7960|291921|1991|f|r
Ils nous connaissent pas|Soprano|576822212|61a126ecfaebe0a924e4c894928e0583|e0e0e0|564c19|2014|f|r
Don’t Let Go (Love)|En Vogue|772257|088a17bc9f452a4440e803f2fd40a209|ce8562|903e35|1997|w|s
Je t’aime… moi non plus|Serge Gainsbourg et Jane Birkin|119874134|081ec099bb912538c513fddd1577a132|b6d1cd|a98358|1969|f|b
You’re My Best Friend|Queen|4092338911|3856be3ba91c7009c6e469d9e57c7ea9|6f2f29|a28370|1976|w|k
You Don’t Fool Me|Queen|4092326091|578ab4a026dcf47daa9faf17975eba51|264889|7a8bac|1996|w|k
Jump|Kris Kross|1056838|d58e99c2e63f2d62c13e0e097036da3c|dd9981|a45a4e|1992|w|u
Just an Illusion|Imagination|133238776|ad7c31bb1f47d45e790b487dd967f995|e98d25|d42016|1982|w|d
Mirza|Nino Ferrer|2628773|0be242d7aab897e7192f1445a8281057|d9e8e8|495a5c|1966|f|
Never Can Say Goodbye|Jackson 5|4188291|6097a6304e58084181a2419595d88945|90634f|db956c|1971|w|ds
J’voulais|Amine|2986526971|720c205e553c5299de98d4bf02082536|57443d|aca496|2006|f|r
Et si j’échoue ?|Bouss|3176831901|17597203ace69bbb62ccefe484edf350|093859|29a2c1|2025|f|r
Je ne veux qu’elle|Marc Lavoine|984800|b190e8aba8785de6ff67d53afff50bb7|838e75|2f392c|2002|f|
Les miens|Shurik’n|3276714|68a5bb593d590d1bfc5eac1b52b2b8ff|b7a548|f1f27d|1998|f|r
Sacré Charlemagne|France Gall|639971872|3708157a81e9e8190ed550523d6b4567|e8cc19|703312|1964|f|
Pierpoljak|Pierpoljak|2295367|42004cdbb38e28a508d3c060d6989fbe|e5c58f|cf7029|1999|f|
War|Edwin Starr|646312932|15eb21d118f867203ecfb6728c40f8bc|eaa229|331716|1970|w|s
Unchained Melody|The Righteous Brothers|468253402|f686c2168546410012443898f06f623d|bc7d19|3a94c0|1965|w|bc
Born to Make You Happy|Britney Spears|540179|f685d32254a59b6162be0d1082ff8805|c47e55|ad3025|2000|w|k
Missing|Everything But The Girl|1787742177|c16578f559914f7adbf8b3551eb4a081|863d15|ae834b|1995|w|
Paname Boss|La Fouine|64346866|9243777bd36610437d2e4e1de206ec39|c4c6c5|272726|2012|f|r
Hit My Heart|Benassi Bros.|61376645|7a2280ab9163b0304cff9a64b9b78232|16aedd|0c7c7b|2004|w|e
Plantation|Kana|3572926341|b19126ec98d11c4765922ecaa3aebb13|d17a15|7e360d|2002|f|g
You Make Me Wanna…|Usher|1909711527|ed2b422e8240cd4e7ef9c4b357a99688|c97951|f3b487|1997|w|s
The Power|Snap!|3802703102|5bdae1e3d63f00b4fe148e3590380c8d|cbd315|8d322e|1990|w|ep
Confide in Me|Kylie Minogue|3801542962|52555eb0c26220fc62a03f118385ce29|f29c7f|3bc0ad|1995|w|
La roue tourne|Zaho|2243981357|b22c8631c2c39d4d3b7f70ef90ebafae|998b5f|5a4d39|2008|f|
The Suburbs|Arcade Fire|377386421|d6764ed9d1f942942fb47ecde23919eb|ac3339|71705e|2010|w|k
Grease|Frankie Valli|781563032|337355fa64d7bb7cb64dec282415488d|bf7d2c|6e3e20|1978|w|c
Alors regarde|Patrick Bruel|600881|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1989|f|
Out of Space|The Prodigy|128973850|afe86f18c6d430425df602cc4dccae4a|201f23|5f5c76|1992|w|e
Truly Madly Deeply|Savage Garden|15177682|c6d8a488806920bae13d4cb5e2b15a91|c7f9f9|aaafb1|1998|w|b
Toulouse|Claude Nougaro|1101597|d4a34113a8b04da499926e25c13a9322|caa082|8c644b|1967|f|
Love Is in the Air|John Paul Young|3818296301|afcf215b9f9dd995b4b4d79ab514cb00|a62010|ee614f|1978|w|d
Wind Beneath My Wings|Bette Midler|3616256|8d3d3ba16489252e38ff1bc15f10b7f8|ce8c49|7a4a33|1989|w|
On écrit sur les murs|Kids United|1114732052|b0e64c9accdd6fb9609309ae0a5507b8|1d9dc4|ddb41c|2016|f|
Stop Draggin’ My Heart Around|Stevie Nicks|2369055105|71a231670f355f11108133ab3fd3ef9f|efe7d2|bc7f80|1981|w|k
Good Thing|Fine Young Cannibals|428850822|e6989e60c248d4aec0097212408e52eb|f17494|49464c|1989|w|
Fernande|Georges Brassens|2305235|5fbcd6831b1db7d5c36a3d6722f523b9|ebba7e|6c4426|1972|f|
Habibi|Kendji Girac|985522312|234dd4a1eb4a5485e529e5f92f7f1140|75431f|c0a877|2020|f|
Tu dis rien|Louise Attaque|877319|9ab6b397aaf751c2f833225b8a33deed|142f25|4c665e|2000|f|g
Assis par terre|Louisy Joseph|809639|dd2e8b656c2f903d8b05fdabd1851c6d|cec69e|8c8a71|2008|f|
La Californie|Julien Clerc|3105614|b1784ced82acbd6956f69239e2836f6f|dcbb90|bb7b4e|1969|f|
Change the World|Eric Clapton|1940201257|ec784e20f09d844d4f297560c341049b|dad7d4|25211e|1996|w|k
Robot Rock|Daft Punk|3167839|ad3dda2e1b770ad143d5dbfeb667fa39|0e6b93|a23223|2005|w|e
Zipette|Ninho|898651712|b351f0e935c9c3901f8d893b92ab952a|2f2f2f|6e6e6e|2020|f|r
Easy Love|Lady|2684290212|5905388d49b770d618e7d416f07a7b5e|750e13|d16e5a|2000|w|e
Jealous Guy|Roxy Music|3088610|76f8c831acade571ced85f9260e916ac|3b252d|d3cda3|1981|w|k
Les brunes comptent pas pour des prunes|Lio|2417396|8d8284d892ea576f7abf43e14becff55|5214c9|e47217|1986|f|
Land of 1000 Dances|Wilson Pickett|688927|b71af63b0b05c1e5c44fc6dd3119af31|a0101a|400709|1966|w|s
Dirrty|Christina Aguilera|965215|ddfba44fe751639d7d8606cbdbec47dc|e0e0e0|aba8a5|2002|w|
A Different Corner|George Michael|10392083|4c9fd7e1257024bff5be2a795fc7e5ca|d9b091|7d5043|1986|w|
Allô allô Monsieur l’ordinateur|Dorothée|519976032|cb0f1ef80fc5574bb2dbc3c4361f5f3c|0f5696|f4e18d|1985|f|a
Every Kinda People|Robert Palmer|2255452|93569c591b87669fccf1b0ecaa41320a|c68764|70403a|1978|w|
Destin|Céline Dion|13163986|783b08b576d4500ce8ee4f5de08d38b2|212121|95afb9|1995|f|p
All Apologies|Nirvana|70466236|4d0dfaf6d522f5323aebcc85903d92ac|ece9b2|ab8066|1994|w|k
If I Could Turn Back Time|Cher|2307289|8ea4c26bc7651873156dbab66a84c7ec|e4a175|726250|1989|w|
Band On The Run|Paul McCartney|7340163|d3d46f426c75362741fff61a238abcc9|b69775|443d30|1974|w|
Tant qu’on rêve encore|Le Roi Soleil|764980|01fe94b2b371dfb635b8afdac7de006e|28598e|891f23|2005|f|
It Feels So Good|Sonique|3439503611|e9f7742063c48b97e42d751fc0af942e|669cdc|b98723|2000|w|e
All By Myself|Eric Carmen|391680222|ca1b03f905747f7a7e5549b25bf0200a|a15730|462719|1976|w|bck
I’m Every Woman|Whitney Houston|7675405|d071ab8d81111be6434c2f2cf372ab13|bf785e|543b3d|1993|w|c
Got ’Til It’s Gone|Janet Jackson|1939641337|9ef879250b2a691568be7f1bbb91cdb6|d2906d|ab3e3d|1997|w|s
Top Of The World|Carpenters|529915831|b9a111b687d82473b88c9c3dacfe13d1|7f6b1d|383011|1974|w|
Les loups sont entrés dans Paris|Serge Reggiani|755346392|424ae3651c70aa2aa4e113842e93c32a|b2b41c|a29e9d|1967|f|
Elle est à toi|ãssia|3135367|3ca727fc2a805aa9f0743719150d474b|a02a20|322119|2000|f|
J’attends l’amour|Jenifer|880666|eb6846c671cac0d276ee7951e631c0ef|5fafce|3d6276|2002|f|
Les cornichons|Nino Ferrer|2628774|0be242d7aab897e7192f1445a8281057|d9e8e8|495a5c|1966|f|
Besoin de rien, envie de toi|Peter et Sloane|3923721831|bed626c050c9b02ea54e229939bbb5d3|5bb9e6|c93561|1984|f|
Saving All My Love for You|Whitney Houston|1131191|e5712b346f0ca0f167da8ffd7588db3f|d97245|e0b59d|1985|w|
It’s Now or Never|Elvis Presley|1055390|3598c1cdd425022000eba13ade236e8d|e26064|9b2d34|1960|w|
Got What You Need|Eve|1089864|e6fbd16f5088fc0d10f88b4bcd498002|db1617|6b0b0b|2002|f|
Brûle|Sniper|15555042|40da4bb4dc511f56ac5fb42009bb48b0|7a6b54|b6a98c|2006|f|r
Rock Your Baby|George McCrae|124563036|6b79dcaf49faaf0ba1ae1e0ee9575828|d3e6dd|555d6c|1974|w|d
Apdl|Alpha Wann|2692428522|72b8f2d32b6985bff600484d15647e12|cc382e|4f4d48|2020|f|r
J’étais comme eux|Demon One|3164136|930e217d4b8772a7a736aa9b703c6534|2d2d29|746e67|2008|f|r
Moi Lolita|Julien Doré|554950|5ffd91ff976958db6aee4900d97206e9|c0c038|92573e|2007|f|
Chambre avec vue|Henri Salvador|3129604|e17859591b1d58dbed6d4ff94d8e8d31|14788a|76b4b6|2000|f|
Sister Golden Hair|America|719631|9709aea2b6e6ec9a9e0fd8b22b44fd4e|c3414d|eeada9|1975|w|k
Girl You Know It’s True|Milli Vanilli|69070731|099b33ad5f42f26960b7dc73aa3a524f|af1b2f|bf9044|1989|w|k
Theme From Shaft|Isaac Hayes|4639913|11f77df358a67e0b36afc566468dfd69|3714ca|29203f|1971|w|cs
Lay, Lady, Lay|Bob Dylan|15188883|e86d8a1f281ba785532663fb30bad0f9|956144|27231c|1969|w|bk
I Remember You|Skid Row|3803468372|debc96fbb5aadd5e3cd6ed2c9009b19d|d52722|6c1515|1990|w|k
Chacun sa route|Kod|367753611|31449b7fd88a272f08fed34aace2e2e0|e8e118|0c7b4f|1995|f|
Make Luv|Room 5|57840351|b6fd1004939abfb397a95911f9733e58|253b75|cb3441|2003|w|e
Lose Control|Missy Elliott|662589|1674494e6fb1c319cc333de15a57f82c|453f37|c5c5b8|2005|w|u
Beautiful People|Chris Brown|69295402|041de2e983e6fd6539f042a66e2962e8|262d52|43a5cc|2011|w|e
Me Against the Music|Britney Spears et Madonna|15392959|8a2b95cda407d004d829831d20e2e20b|0f7698|68a4c1|2003|w|
Come Along|Titiyo|19271551|53aa0981d29f45f7f1be2c1985e50e38|ca8467|d4c7ae|2001|w|
Endless Love|Lionel Richie|906584|dae9c863ba27686af441666135693de2|5db272|c71e5c|1981|w|b
Break It Down Again|Tears for Fears|2266864|798541a8024eed902da5cea050ef94ed|e7dfb6|495d50|1993|w|
Elle, tu l’aimes|Hélène Ségara|907399|09b88649aec972301a93316c62242056|b18977|593e29|2000|f|
One Sweet Day|Mariah Carey|1013811|98ab83037b73f9fab9d97b5644ea2668|ddded8|514d47|1996|f|b
A New Day Has Come|Céline Dion|763662102|05908fa1edac622facfa411ec1c80a82|237296|6ba2c2|2002|f|
Comme il se doit|Marc Antoine|4451085291|29d2d2f6982a01e4e492136316f81c3f|2c2c2c|a9a9a9|2008|f|
How Bizarre|OMC|83924705|ec450e5f1ea39d018f80a2a1357cf03b|a21025|212121|1997|w|
Love Grows (Where My Rosemary Goes)|Edison Lighthouse|821449172|4fc5fb1a478fa2a1a9810a44e529fcbd|85b0b1|1c1f26|1970|w|
Welcome to the Jungle|Guns N’ Roses|518457252|75c0f08e23dca1c8e25b298ee67a41d1|a81935|212121|1989|w|k
Tant besoin de toi|Marc Antoine|3140151|696f4528fb22cfa8890bbedfb68bf657|0e5c91|765d3c|2008|f|
Soirée ratée|Orelsan|3766758|f7061d4e6fa7484202371ce3b0f80b95|d71b15|2d4679|2009|f|r
Ma France|Jean Ferrat|1820871657|876899b899f8e7f1c62621622f4d7cd1|a88352|f2cc9d|1969|f|
Yesterday Once More|Carpenters|529915671|b9a111b687d82473b88c9c3dacfe13d1|7f6b1d|383011|1973|w|
Mon coeur, mon amour|Anaïs|1087766|45ab288416fab6e4b958560372de3970|f6eacb|bf7964|2006|f|
Je m’appelle Bagdad|Tina Arena|536178|904a9266c74ffb683fd0b58057ce01ea|212121|c9d2d7|2006|f|
I Don’t Feel Like Dancin’|Scissor Sisters|3168145421|5334799f2cf9fae5cb7ced93cca1c2f0|06293c|7a8f8d|2006|w|
Je n’ai que mon âme|Natasha St-Pier|869901|d77075ddd9d7028754114bdb3ace2e58|304669|798ca5|2001|f|
Ève lève-toi|Julie Pietri|3923714001|2738ac83d20e112b0e12763041f0e580|d1b24b|d5b0a8|1986|f|
Atrévete-te-te|Calle 13|13188546|56f4c7cb929e8749207d0c06d9b9ba19|e9af88|ad5443|2005|w|u
Everything About You|Ugly Kid Joe|1115745|04fd7d9a9a9a00cb7f69d9e3a5509dd1|334b89|0d6735|1992|w|k
I Like to Move It|Reel 2 Real|3756677142|9b405cb9ee10002b80df30fb39397a40|deb639|a95845|1994|w|e
La vie la nuit|Début de Soirée|14515361|fe535a347ac786af8180dbe72299af73|ede849|79b6ee|1988|f|
Visage de la honte|Psy 4 de la Rime|66205431|0578d441aa1aec4ca74d6d840b1014f7|4f747a|a0b3ac|2013|f|r
L’important c’est d’aimer|Pascal Obispo|3548122101|9f70e691474d201b55f122d50a310726|eda14c|9d5033|1999|f|
Brown-Eyed Girl|Van Morrison|71647249|701ba85d824873a26adda00cdf330dc0|242a21|d2cfcc|1967|w|k
Breakfast At Tiffany’s|Deep Blue Something|2315711|f27d35f211f3e2975176f41bd8ac079b|e3e81b|87bbf1|1996|w|
La rivière de notre enfance|Michel Sardou et Garou|5079205|e134a7eaf4ed98a61e407061f980fe26|d1c796|16282f|2004|f|
Just Another Day|Jon Secada|3359659|a6f22e152a4a4f2c659b57b4b3789ce5|b88b53|e4d8b5|1992|w|
Coups et blessures|BB Brunes|797455232|3f46b0ac52b3cb92395d031c6f209d04|212121|796b62|2012|f|g
Hazard|Richard Marx|3087494|b85e45fc1efedb90b30dbc66d6b015c7|0e2e8b|4669bb|1992|w|
Love Sex Magic|Ciara|2924891|14920dc26ced9a181a51b05b7ab26958|e8c9b8|745b4c|2009|w|su
Tripping|Robbie Williams|3119900|e6849e357cb889d6ce800040570ebafc|4294bb|d5b79e|2002|w|
Sara Smile|Daryl Hall & John Oates|2311289|f0f9bcf54fb88902659144a48d4a96de|eae1d7|3c3731|1976|w|
Ghetto Gospel|2Pac|2426335|bf9c33463ded1ebef32c5426d67f814e|d1f0dc|ac946f|2005|w|u
Suavemente|Paul Cless|388011401|3071e5a5d36f7c347fa3feb8736be519|e4cab4|9c8970|2005|f|lt
Paris en colère|Mireille Mathieu|85795121|691ebc33a2abc9b6b7298637cdccf044|c42136|e2c4b6|1966|f|
All Day And All Of The Night|The Kinks|3786363902|4f53546a3e75886825710fbefd5e8db6|aa4b94|d49fc8|1965|w|k
Les poèmes de Michelle|Teri Moïse|886919242|983973c9a9d31fbd53b7cde32652eac7|cf723f|573824|1996|f|
Papi Chulo… Te Traigo El Mmmm|Lorna|73219998|ac0c4d9ad37eccc39c24459c81cedc76|e9b81c|ec5b3a|2003|w|
Too Sweet|Hozier|2710032012|709d3b19ad6de1f8017c4b6999c3a953|cfa755|816b38|2024|w|
The Life of a Showgirl|Taylor Swift|3579685601|d0bed55a0efb3c5c3ddb3dacda67d9b3|978a49|56a788|2025|w|
Désenchantée|Kate Ryan|3092650|4d620c74b44ab9ab2b2113704b9db4d1|d09e15|85640d|2002|w|ep
Donne-moi une vie|Yannick Noah|365232|64af00960cd146339b7915c81f0e3c64|8a665e|95b8b5|2006|f|
Trackin’|Billy Crawford|2426385555|c987a2d1557723dab7de509f2ad88757|dcb27a|1f2b18|2001|w|
Walk Like an Egyptian|The Bangles|610231|938d17e5a07d6178bcabbe2349a79ba0|9d9d9d|686969|1987|w|p
Paris c’est magique|Leto|1000559102|e5a1011c11616a18c644e6e97c8609be|d7ab6e|7c6b4c|2020|f|r
Like a Prayer|Mad’House|4631883|d4ec96db4116dd806207e8b34a85798b|f598ab|b4806c|2002|w|cekp
C’est ma prière|Mike Brant|1130277052|d090e8c1ac775421f82e48740167bbd8|9b8668|1f1f38|1972|f|
The Tide Is High|Atomic Kitten|3240471|5d3af8f49852d373f99a7d9839fcacfe|c4cfd6|736e67|2002|w|k
I Still Haven’t Found What I’m Looking For|U2|347363771|76c4322b0ea4ab5ed1e3a9f7d3208e28|b3ab81|7c6b54|1987|w|k
Sur la route de Memphis|Eddy Mitchell|2501182|ea4422f1e9723eebbc3708d754fc5540|7ab56e|e0e0e0|1976|f|g
Bulletproof|La Roux|3976602|91f8ab3d5dace0f93a4de460a9c5c10b|b94319|510a0c|2009|w|e
On n’oublie jamais rien, on vit avec|Laura Pausini|907374|45108c27a46629636bce7a12e80d4015|83694b|cfbcb2|2003|w|
Written in the Stars|Tinie Tempah|6922865|b1fbe7929d7444512a07e4615c21e5a4|5b7088|a8b8cd|2010|w|
SMS|Aya Nakamura|2040550567|cb8927c53495372a61a31f6137f33f58|dc7642|802913|2023|f|
Y’a une fille qu’habite chez moi|Bénabar|631697|97395a84cb131be3c6dd8981ce9cd6c8|41373a|c88c85|2001|f|
Everybody’s Got To Learn Sometime|The Korgis|2255896907|ec9b2f3a7a399deaac3176c152f98b92|e16242|e6c69c|1980|w|k
Brandy (You’re a Fine Girl)|Looking Glass|6917710|5ca27e5b3c502974207836c5c1de9da3|d2be9e|35231d|1972|w|
Marlène|Noir Désir|1090085|3f9cfbb5bd268b2145b5ad8ab2380db4|adad84|637156|1992|f|g
I Don’t Wanna Go On With You Like That|Elton John|1162380|f2d5bf04f11535db1b5d1f9ffc2b2f43|be2357|d8b653|1988|w|
I Kissed a Girl|Katy Perry|3169173|db87ff70ee9b6a04b2623ff660dfcd60|f5cab5|24aac9|2008|w|k
Destinée|Guy Marchand|1720221|2079b995dc1574371403632d709fc3d8|3269b4|c5d4e7|1982|f|c
Love Her Madly|The Doors|65445458|03f8ae4438cbf73c1e1cc435123deb72|853b30|e2ce16|1971|w|k
Y’a d’la rumba dans l’air|Alain Souchon|2242561|8404560ee602a0789903b5409c1eb4b7|cc2522|3a2b24|1977|f|
Passer ma route|Maxime Le Forestier|1085590|07c601c5629ce69ed75136090e8191b4|e9e8d8|2b4454|1995|f|
Objection (Tango)|Shakira|15209461|3c50690401eed099df05e72f5080af1b|e0ad72|8d663f|2000|w|l
Love Don’t Let Me Go|David Guetta|3544008|38b341f53dde2a6d9f96b1994df9e295|78615c|362d2b|2002|f|e
Formidable|Stromae|67929419|b1d00f9aaf288ee97abda56dc1ecb73f|d7ad93|427493|2013|f|
D’You Know What I Mean?|Oasis|985721122|91672e3dc63cfe88532286d18fb14ae6|856a3c|c8ab8c|1997|w|k
Californication|Red Hot Chili Peppers|774278|5e61e8290a4d1d64ca58920656c9602d|1594d0|c83f22|1999|w|k
The Power of Love|Jennifer Rush|581807|62a759ab07c386308a3fafb657a99c04|2b201f|988a88|1985|w|b
Amoureux solitaires|Lio|122545118|56c84cb9f9a0ce112a06819594b9063a|f7d9aa|d7e924|1980|f|
Avant de nous dire adieu|Jeane Manson|565696|cca701d94444e5d42891799226ad96a9|c83242|839ab4|1976|f|
I Shot The Sheriff|Eric Clapton|920186|73b1b02b6e8e71365206a188fe67370e|888d81|3e4038|1974|w|k
Ebony And Ivory|Paul McCartney|5664754|e55b667aeba377649885320b499f6113|7e6969|ada6a2|1982|w|
Mon Dieu|Édith Piaf|3156621|027a79885c0c4ce70cb058c35128634b|832e27|212121|1960|f|
Sing a Song|Earth, Wind & Fire|487484192|18f41ecd3781fb96bffa2b0b49955db5|eba938|301d16|1976|w|s
Hou ! la menteuse|Dorothée|6043248|3d0cdec99fdaf6c2b59ad7c1163822f1|1d38e9|da1616|1982|f|a
Silent Lucidity|Queensrÿche|7459741|b5685b3ebddf6ed7133cbac215c279b0|8492b5|212121|1991|w|k
It Wasn’t Me|Shaggy|620264642|2b15725d7e8a0afa0ac641b676962eae|cf6f51|f2e6cf|2001|w|t
Stéréo|BB Brunes|65731366|e160a850dc58be8a80c047799c6d9a06|3b528b|a1a9cc|2013|f|g
Dur dur d’être bébé !|Jordy|3068705921|7337c38e10574e8e7327abdbaee32b32|f6d4a9|ba7d51|1992|f|e
Papayou|Carlos|705016602|d03bc475b34f292b6a43e919dacfb8da|a5c7ed|c3886d|1983|f|
Burn|Usher|13783453|b89c20012cccb051c8a4e04d98386f95|7f5d45|b89b7d|2004|w|s
Forever|KISS|4705321|038c9a23c3ddc201da2fd4c80ef5c0a9|32addc|93cada|1990|w|k
Come A Little Bit Closer|Jay & The Americans|3243684|efe2acf793559395a474a735da0c2bae|df6643|dbe6e4|1964|w|k
Everyday People|Sly & The Family Stone|534508|87e07a0cb9181e9a6902099230b5f6fa|9f4744|3c95b8|1969|w|s
Shined On Me|Praise Cats|745478322|f6b9d4c89114c04ae6388f3f8f4a4f03|eec253|6f353d|2002|w|e
L’idole des jeunes|Johnny Hallyday|558519782|e3dcbc7f3e923694247041d8fe367cad|3c3c06|dfdfdc|1962|f|
All Summer Long|Kid Rock|4087608|b0ce5aa10cc52b8dc6661c7ce9b6c876|212121|6d6d6d|2008|w|k
Lola’s Theme|The Shapeshifters|3156196761|12d23d9263f1453d563b91980aae6b8e|c6c7c9|222220|2004|w|e
Elenore|The Turtles|1467044|a8bfdb9ab071b43e6d2d928ccf58b413|7f4a2d|a1b895|1968|w|k
Faut pas me prendre pour un âne|Raggasonic|3301123|439e1d09fbd6528dfc1b9415a104eea3|c57549|673d2f|1998|f|r
Darla dirladada|Dalida|1582059|8efed3211cae2c6cab91932fade2d836|ea7a40|8b392f|1970|f|t
Bande organisée|13 Organisé|2191140397|e2663755a5d742cb9d3e3e6d0b29d368|33b7ea|94d8f0|2020|f|prt
Bernard’s Song (Il n’est de nulle part)|Véronique Sanson|666234042|a8ee3ad884ffd322fee934c7cddca928|f9f8c7|afaf89|1977|f|
J’habite en France|Michel Sardou|774810372|e3c2c946a65b7944a8dd310ce8b96e8c|af875b|e3c7b3|1970|f|
Saudade|Étienne Daho|775756742|b49595d5ffb5798e6c0c935872bbd4d0|e0e0e0|303030|1991|f|
Beyond the Sea|Bobby Darin|3613860|6a4040375ba6ded7b305b9f189053b29|dc1617|420607|1960|w|
Ouragan|Stéphanie|745829972|b6e51fb407199d5626f76fdfe799a655|db1636|d56877|1986|f|
Groovejet (If This Ain’t Love)|Spiller|3156066381|8e060e432d4480bfd8e383eec75261f9|a6315c|08123b|2000|w|e
Living in America|James Brown|576436|e66b5d3a40f69690c1633afb73cc590c|893633|2d1f1e|1985|w|c
Quand tu chantes|Nana Mouskouri|931126|77150932ad81ed023ae65fb8be90249a|c93833|133137|1976|f|
Seasons in the Sun|Terry Jacks|1353054752|7066d73f1a3007fc7a54ba805be2afc8|a88356|ede4ce|1974|w|bk
Que c’est triste Venise|Charles Aznavour|72089062|93edf971432d32628f5f44676f2a6b77|988851|4c4530|1964|f|
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|1065728|e706cc2268f59e8555a82c6a0dc999e2|1395bb|d89349|1991|w|p
Price Tag|Jessie J|1116822242|887f5a609bafc8cf2983953a16428a56|c8231f|6a0b15|2011|w|
In da Club|50 Cent|145429536|58ec83e8f74b55096f2115523eb9e7df|22262c|666c76|2003|w|u
In the End|Linkin Park|5896849|033a271b5ec10842c287827c39244fb5|a09b94|541818|2002|w|k
Make It with You|Bread|675093|05849e7461a584ea845918a8c90313ea|272624|636464|1970|w|k
Everything I Own|Bread|675098|05849e7461a584ea845918a8c90313ea|272624|636464|1972|w|k
La monnaie|Nèg’ Marrons|13245810|d9e27bfc83376f928a7110069924e82b|58514d|aaaaa5|1997|f|r
Telephone|Lady Gaga|734508702|fad7de079aa103d60ec1e2d1582c2281|323230|cecfce|2010|w|
Shackles (Praise You)|Mary Mary|626167|00ce09d9b4267630242eb0063a10f3ee|b98261|a52353|2000|w|
Run The Show|Kat Deluna|581372|b4ae1cfac4d980d1366e8677eb6a80db|91654a|c99f7c|2008|w|
Bonjour|Vald|4335378492|4eb7a9dc4e300d17812eecb441f025af|212121|5b605b|2015|f|r
J’en ai marre !|Alizée|506307262|1d73d076a4c45a622904778a02aa11a3|1d252e|515865|2003|f|
Stolen Dance|Milky Chance|1762958607|9979233dfcfef66fa0abd635112b7816|0c7b56|d12d28|2014|w|k
Shine On You Crazy Diamond|Pink Floyd|116914356|59355945331f15b639e62a3259be35f2|252021|bd8e83|1975|w|k
If You Want Me to Stay|Sly & The Family Stone|534628|14ac2ca897a8d6f6c1eb1823bf1aea39|e0e0e0|32322c|1973|w|s
Say You’ll Be There|Spice Girls|3133739|18c4f2d9608910a2b8eb1835052e895b|c3352b|e0e0e0|1996|w|
Can’t Be Tamed|Miley Cyrus|6446904|5feec6b6fe3e82cb269af027c891a599|af9d7d|2d2a24|2010|w|
Coco Jamboo|Mr. President|3843390581|6dbbea4e3a10a91717e4ab0f45914d62|df6633|dfc51a|1996|w|
Le petit garçon|Serge Reggiani|755346382|424ae3651c70aa2aa4e113842e93c32a|b2b41c|a29e9d|1968|f|
Come as You Are|Nirvana|1543592132|10e6b28ed3ec7c157844b3187d0ac2f4|1460a7|6db1ca|1991|w|k
Lowdown|Boz Scaggs|563391|23d7742c9ac3c4b5bd90d14a41e362c6|553f34|c8845b|1976|w|
Running on Empty|Jackson Browne|671055|ab487b0c80392742f55e5dd51da96ce6|d79e7c|95644a|1978|w|
One Time|Justin Bieber|4679368|879be3afaf2d44d62085436b65730bf0|d9a681|8d6650|2009|w|
Last Resort|Papa Roach|549313992|0048e9f3296c9249bd6247e9fd92e107|6e6e56|e0e0e0|2000|w|k
Tout n’est pas si facile|Suprême NTM|1037904|f572996349d358208e6e82c07cae08e7|7698a5|304d5a|1995|f|r
The Hustle|Van McCoy|1622544002|2823cb20fa8aa6e72b5ded4ea38bb8e8|edbe47|861d21|1975|w|d
Love Will Keep Us Together|Captain & Tennille|75163472|c380d31a8184565167c2898018cd5ef3|db8930|774b2c|1975|w|
Things I’ve Seen|Spooks|62051175|5483c7ae476720a79d16b141831be0d0|0d1b35|c4c4c7|2000|w|u
Feel It|The Tamperer|2814355562|e77665c39ca4f4c971546849c8d62d10|da1634|0a2f65|1998|w|e
Just Dance|Lady Gaga|734508732|fad7de079aa103d60ec1e2d1582c2281|30302e|d0d1d0|2008|w|p
I Need a Girl (Pt. 2)|Diddy|2794597|c7d983188446c6ac1c346a34b2e08b3e|bc7b39|792d20|2002|w|s
Give Up The Funk (Tear The Roof Off The Sucker)|Parliament|118993820|df255a66bf63665d2e9569b5a29274f6|e88e1a|1f3230|1976|w|ds
Japanese Boy|Aneka|6162649|1bdd14f2a7aaf8948b1a58e3f99f8a53|c5726e|403229|1981|w|
Joy|François Feldman|1168847|9dff70eb3d0cf04b542d65d61ba470b0|172b24|a4b69d|1992|f|
Boombastic|Shaggy|73323486|71828a0418fca038185f4bc6d20b3f2c|ebac37|8e6640|1995|w|t
Homme sweet homme|Zazie|1085727|1f6501c4752bf1155c1231144543fe90|dfc582|e0e0e0|1995|f|
The Model|Kraftwerk|4262789|34abb4ebbf3a7784757a5c94ebee6c4e|cf142b|630a15|1982|w|
Enter Sandman|Metallica|136408134|c67cda92f863a089d7dfeedf48be191e|212121|063c3c|1991|w|k
Le rire du sergent|Michel Sardou|774810342|e3c2c946a65b7944a8dd310ce8b96e8c|af875b|e3c7b3|1971|f|
Gangsta Lovin’|Eve|2960295|36684f45bacce054f281590ecc6c88d1|cd9b7a|745345|2002|f|
Don’t Let Me Be Misunderstood|Nina Simone|549288242|f92d8a605f344fe5af445aa2ca6253c1|232726|919697|1964|w|
Paroles, paroles|Dalida et Alain Delon|4051559151|b0398b1963dd8ef39fd4a56286208c47|e67950|174595|1973|f|
Sympathy|Rare Bird|3299331|c800167f8ebb063e97ce0a2a7c6093bd|653013|c69c62|1970|w|k
Don’t You Worry ’Bout A Thing|Stevie Wonder|2319300|1cf2b7972e30a477b82f03302ec5453d|d0a032|ede5b4|1974|w|
I Wish I Was a Punk Rocker|Sandi Thom|122539400|ddc4060f2db51579a6f807bbf954640d|bb194d|42b7dc|2006|w|
Tic, tic, tac|Carrapicho|3030263841|9f595247b592603b9f466172123dfbc0|daac79|527727|1996|w|lt
I Like It|Enrique Iglesias|10202477|335464b3bab374dbc53bfe2a05f22a8f|cc731d|e9ad5f|2010|f|
Who’s That Girl|Madonna|4094775|43e1a475049d84e7e6ccd5264b92f7b3|f0b7af|b07f74|1987|w|
Go All The Way|Raspberries|3246318|c7ae15d65431648d196dbe75d4cc0c14|e4da99|9e8b6d|1972|w|
Les cités d’or|Psy 4 de la Rime|879926|38f1c791d0b9896f3c6bff585dd40113|a8875c|58412c|2008|f|r
Les playboys|Jacques Dutronc|540425|4b3410fb489d544ce96cf32cd768f8dc|e8c1cc|bd7f72|1966|f|
Bad Medicine|Bon Jovi|79795678|ae062209da6c897f5670963ae99985f3|4e5a5f|7b92a0|1988|w|k
Inspecteur Gadget|Jacques Cardona|81670580|b37028c7c7e259dd69b3b46f05a29eb6|c9763c|40a1ad|1983|f|a
Angel Of The Morning|Juice Newton|3127743|0b24cb3f80a2cd1d35c755e15b2f0485|d4d5e4|768bb1|1981|w|
Black Is Black|Los Bravos|2796144|a5d8fe87bb2fc6cd1c5075e8b14169b3|c97331|6f492d|1966|w|
Holiday Rap|MC Miker G|2650906322|30797745d63acc65a0186aa6a081616c|178fe7|edeb49|1986|w|u
Make It Happen|Mariah Carey|1054629|13dcc11389c5e843c86dd85d9452e2a1|5d342b|d4aa90|1992|f|
Suerte|Shakira|15212551|3c50690401eed099df05e72f5080af1b|e0ad72|8d663f|2001|w|l
Please Forgive Me|Bryan Adams|3788698652|c4b0599e27b5a65344582dd0ac81d3b7|e0e0e0|212121|1994|w|bk
La montagne|Jean Ferrat|1820871617|876899b899f8e7f1c62621622f4d7cd1|a88352|f2cc9d|1964|f|
I Hate Myself for Loving You|Joan Jett and the Blackhearts|3790552832|ad9d421e21e913593de553d00c4d4359|4b4d48|999a90|1988|w|k
Innuendo|Queen|4092326631|9a3d400b9397879df564df1d0a66c69a|062e41|b39443|1991|w|k
The Sound of Silence|Simon and Garfunkel|612001|ab429b034494ab630e9af6a8f5ac395c|271b2f|d98c76|1965|w|c
You Might Need Somebody|Shola Ama|13549396|586007da3b593c41d6a116037c63106b|e0af71|4f3226|1997|w|
Millennium|Robbie Williams|3099002|5d97332e17a89414a877cce274d86d95|c87f5a|734334|1998|w|k
Natural Blues|Moby|3360431401|f77ca20e874a75228a709b338f6dc035|da1621|359894|1999|w|e
Mas que nada|Sérgio Mendes|2496317611|2e20bc36f31be09ab38b22454b35d339|e9d21c|c58013|1966|w|lst
Somethin’ Stupid|Robbie Williams|3099826|bc3932ba0d53c0c62d1a0b499f24d941|ba9c75|675b50|2001|w|k
Syracuse|Henri Salvador|3484555|b8aed1e6214479e0d2d05653532f5de6|906349|a8b5c2|1962|f|
Gentleman|Tragédie|779737|e042905ac0dd15cca72974a6b079eb4f|d5d4cf|a58b64|2004|f|
Nico Teen Love|BB Brunes|5512145|8a715f20e0d3fe7cbf4f446528c82950|e8c3d4|23231f|2009|f|g
Hot Stuff|Donna Summer|1175278|7a12167b523c2e11a650b1582314af82|37262e|7c6a74|1979|w|dps
Le chasseur (Les oies sauvages)|Michel Delpech|1572082|02157047ccf4fe68b5ffb08cdf590789|89b6c4|d4eaed|1974|f|
S’en aller|Swing et Angèle|859133902|67e4d9e1f3cfb7fe4d9571d64d102c5d|ace1e5|97876a|2020|f|r
Jungle Boogie|Kool & The Gang|646290872|f3d66e855e15ac75c9e3a085aa6697b6|ee8150|994138|1974|w|d
Crazy|Gnarls Barkley|2752209141|c01d623e7189b170cf5d7af2643105cb|daccb0|c6a549|2006|w|k
Desire|U2|2963248|88d6de93fa8f2cb7f1d2bf96333ba64a|a05d39|212121|1988|w|k
Music and Lights|Imagination|1458033172|791d99ecb384ffe9f12c0d1b8f36c6d1|c1ba13|c0451d|1982|w|
Moving on Up|M People|600153|03ae0d6ea06504c955ff6661049af62b|312725|ddd4cd|1994|w|
Suzy 2003|Diam’s|3437470|fa2a5fe991d3373585a04662d7e3aea4|af8163|664a3c|2003|f|r
L’école est finie|Sheila|795210|81a344323b7b542e0f360572185bbf5a|c93614|e19b4b|1963|f|
My Cherie Amour|Stevie Wonder|6821052|908db830087be04430abdb2718bf260e|2e75a1|b9427e|1969|w|s
Move Your Body|Eiffel 65|89629777|54442be72c0074d953f66063648cd901|0d6485|31aaba|2000|w|e
Protect Ya Neck|Wu-Tang Clan|541327|b7e83ef65099d5f01c84b1e2a8391f02|daa93e|61251b|1992|w|u
Vous permettez, monsieur ?|Salvatore Adamo|409732432|c2def0fdf66c775b5eb05491af1bfeb4|b2964d|3e351d|1964|f|
Shattered Dreams|Johnny Hates Jazz|3140059|b67edaff3b46a7b2392f379121a9c55f|e2ab74|206e77|1988|w|k
Grandeur Nature|Florent Pagny|3455828941|8047489ad9507b2e25bb82ee58234ccd|ba8b7f|7c5149|2025|f|
Bailando|Paradisio|6737110|3d336bb0861a41d6260eae8dcbb484cb|ce236e|9acaec|1996|w|elt
Suis-je Le Gardien de Mon Frere ?|Sefyu|10285068|9ee768431886269d972cafb0c8ed06a5|d96867|bcb2ac|2008|f|r
The Flame|Cheap Trick|611354|8a331533b7b21ad6a30d0912a9895eff|cdd0cf|919c8a|1988|w|k
Chandelier|Sia|99625792|8dd70cbed260cb5a4feabdcd6726756d|1c1f2e|e0ddbd|2014|w|ck
Country House|Blur|3102141|1e6f6130ca0ccbdd0cde4dc2b05e6df9|e9b91e|1172b0|1995|w|k
Panique celtique|Manau|2150230|61386ee14b64cf72cde1e98f34764f02|e18b2d|a94326|1998|f|r
Like Toy Soldiers|Eminem|1109736|e2b36a9fda865cb2e9ed1476b6291a7d|0e263d|90a17d|2005|w|u
I Can’t Help Myself (Sugar Pie, Honey Bunch)|Four Tops|1582310|6312e6d507997a66a72d8b691b0362c8|eaf4cc|3e5244|1965|w|s
I Believe I Can Fly|R. Kelly|629335|dc7637895e982429854e76d654fbf0fc|b63e2f|c4a996|1997|w|s
Cars|Gary Numan|938553|9bc14dd6c91d046f2804379aff0d2083|a94040|7e8d8f|1979|w|k
L’Alizé|Alizée|506372142|4e7ac0be67df8ee745ff4a0aedf23d4d|f0647a|dfe7d9|2000|f|
Feel the heat of the night|Masterboy|2776806|bc95ac2a9e3a686ff23ec2310ba06598|cd953e|6e9d69|1994|w|e
No Son of Mine|Genesis|14639814|8968f10c0e11ba7280a44958bda37820|f9f3c7|73b3c2|1992|w|k
Disco Inferno|The Trammps|721611|b219a19f6c02327ffda040f52952b216|c43e35|c26f9c|1978|w|dkp
Love Train|The O’Jays|13183903|ed3703f61b7dfebe9123e6d822b1ef45|8e6448|2d2c23|1973|w|s
Soldier of Love|Sade|5196440|61af1d624218570dbe3df385ea753727|9b916c|39371f|2010|w|
Butterfly|Superbus|3363742391|7d8bef828685cb24471494e1c5a6e6ba|d52520|dee2e3|2007|f|g
Mr. Loverman|Shabba Ranks|623627|f200f69ad0c0197be5fc1eb0f57d6e75|c73839|6b2b28|1992|w|
Uptown Top Ranking|Althea & Donna|3376045|f60ce36af19a2f6ff4df3f62d8ca4595|d38b2f|89391c|1978|w|
Aimer à perdre la raison|Jean Ferrat|891168762|6a534d66bc345215ab18552ffa65aa05|212121|6f6f6f|1971|f|
Sans défense|Clémence|10497417|20749c37088b3b7318f7b9f2a19ea941|d69aa6|776d5c|2005|f|
Bo le lavabo|Lagaf’|3572617251|cb500620a06cac19a74887d9884ec9fc|d01776|d69c6a|1989|f|
(You’re The) Devil in Disguise|Elvis Presley|7675108|d2b30238ed68100edc919aa204b02af6|c0ab74|2c2122|1963|w|
Aimer|Roméo et Juliette|4116551731|c7ebb312db8ad02224e3970c60562522|2966c3|ef747b|2000|f|
True Blue|Madonna|678371|43a8e2b1b035391f58b0927cf1040bc4|3c3861|d7d3df|1986|w|
Mrs. Robinson|Simon and Garfunkel|624783|4b502a02be1695a9fd3bfcd1e0509412|5294a8|212121|1968|w|c
Hallelujah|Alexandra Burke|7721571|14f514da90a71ad8b68d5b84167a173d|936443|d6ebd6|2008|w|bc
Dis-lui|Mike Brant|2647040172|f472e3f906447cf91b5a22f10096f8d1|d42c1f|8d6659|1975|f|
Advertising Space|Robbie Williams|3119903|e6849e357cb889d6ce800040570ebafc|4294bb|d5b79e|2002|w|
Don’t Cha|The Pussycat Dolls|646310912|a9577860796c972d60ff5c5840c93272|b28262|ebacc4|2005|w|
Hurry Up Tomorrow|The Weeknd|3210598591|e4b16c1afe136140bba34368357e8f05|985f3e|402110|2025|w|s
Together Forever|Rick Astley|3786363542|1fcfca61ca4e05027612a1af865b2e03|336485|edc59c|1988|w|p
Everything’s Gonna Be Alright|Sweetbox|82420826|65048c7f7f63e3c9bf258bc6964e5594|954836|d29a46|1998|w|
Gold|Antoine Clamaran|4656758|6ed7850f16f073b88350b1f9446c7ebb|8e363e|b59b98|2009|w|e
I Can Help|Billy Swan|15273580|ac5284cbd2c5521182dd1150de0896a7|c8bca9|32291d|1975|w|
Mets de l’huile !|Regg’Lyss|1031558802|4a82034e9fc74529a5b74d6f3f3ce495|eb5839|e4e53e|1993|f|
Cry for Help|Rick Astley|3782949712|458210adc780a36d53a45a2a4e22ce6b|1f96e9|0d4d7b|1991|w|
Give Me Everything|Pitbull et Ne-Yo|12270340|507351fd7b00a3bafb8b1a9d64793b4c|2a4a7a|6b9dc5|2011|w|p
505|Arctic Monkeys|14633829|6e6ed4cec42a05829e8f7d10d7ef59f3|786d33|202123|2007|w|k
Jessie’s Girl|Rick Springfield|454843722|7ebeaa61214fb5417721fa0bae3f0a25|eab544|97642c|1981|w|k
Tien an men|Calogero|132629154|91de997e6603ab936f999414be5412c2|8c6540|352b19|2002|f|g
Satisfaction|Benny Benassi|3412442321|fd01fdc912f7bfc27b1387827262cac7|a72e48|da637f|2002|w|ep
Biberon|Franglish|971398232|c6e88e23a2e6713a6731ff9f273b46ee|d22315|503d1d|2021|f|
Uptown Girl|Westlife|391575892|60a005c42286625a1bf20d3c0c64c394|37313a|656b79|2001|w|
Meds|Placebo|1895402107|daa67f6a512718bad66e2986ff40843e|dbdfe6|a3acb2|2006|w|k
Les temps changent|MC Solaar|1548546002|ecb32b25cf78f348f78df2e6082da1dd|675468|c4d3d9|1997|f|r
Maritie et Gilbert Carpentier|Bénabar|10127745|dc2f74347b3a1c192518f5da6b60ad01|0c3f41|497675|2005|f|
The Edge of Heaven|Wham!|14525094|bb61a054494a99eba6467d8364e3380c|ddca28|aa3e3a|1986|w|
Lonely Lisa|Mylène Farmer|1144396922|35cf996f2d3961c6717450039ad6065c|129d72|b84d28|2011|f|
Girl, You’ll Be A Woman Soon|Neil Diamond|80142286|7c2e5554a750475d9aa7110130497664|eadc29|47423d|1967|w|c
Kalimba de luna|Boney M.|1669936672|857a36d84260ad453cd11fcb0179e2e2|11235a|b01918|1984|w|
Hit Me With Your Best Shot|Pat Benatar|3312985|f34cd60ee64793818ab4a0253f50f6f9|e8985e|242021|1981|w|k
Ain’t No Mountain High Enough|Diana Ross & The Supremes|2296308|def1a711f901c749521a4f52bbcf507f|e9ce35|b87c3f|1970|w|
The River of Dreams|Billy Joel|831291|629bbc33ea75fe3f4ae0c4ea46f60744|ecd2a1|245a7a|1993|w|k
Maestro|Lartiste|120359040|8951ae34138ec0ea185cf7d95e623f5e|b87e4e|d3b590|2015|f|r
Heaven Must Be Missing An Angel|Tavares|3124572|eb3c554b9527aa3d3dca3d9ab02260c8|345957|728e99|1976|w|s
Don’t Mess With My Man|Lucy Pearl|63534466|955acdfca64992e287475decbdad64a3|ae1711|d08981|2000|w|s
Avec le temps|Léo Ferré|2172214|629005f8ed5f9c83bd8c9e7fae96b620|71573c|c6bf95|1971|f|
Mon p’tit gars|Christophe Maé|2164908|97f85197fed8e0d6115fc20a23563429|d9bda1|a7864c|2009|f|
Bang A Gong (Get It On)|T. Rex|6878097|8d5e462468da4c032881c1b4aa691298|9a291d|b97b6f|1972|w|k
Je veux te voir|Yelle|3107368|ceaaf7583b7fbea68e46c0bf813c09b2|aa274a|e1e0e0|2008|f|e
Think About the Way|Ice MC|3684450862|506b47b3c76818dd08491a2de84a166c|1175ad|622f3c|1994|w|e
Souvenirs, souvenirs|Johnny Hallyday|571109|3e00f5ab63f703f63ec1a5b32a672d7b|d6ebd6|28312f|1960|f|
Paris|Marc Lavoine|771984892|fc9426da01691ef7d057a21fb1325d46|1e3858|963c4d|1991|f|
She Bangs|Ricky Martin|830084|8ce3c2e14c8872e7a74367a0a12f90b6|5d3d32|d1b399|2000|w|k
Roundabout|Yes|716219|0a2280085919a80732cdebad5a9cf83b|c58234|941927|1972|w|k
La vengeance aux 2 visages|Psy 4 de la Rime|15904511|ed8ce8fa82a7f9d59a3510ea3dd8ea2e|b09360|5f4e33|2002|f|r
Thank You (Falettinme Be Mice Elf Agin)|Sly & The Family Stone|851908|fae07034531ea50dba40db33c200e1da|a7b132|d7dbda|1970|w|s
Meet Me Halfway|The Black Eyed Peas|4284028|d024eaf6914249ee8a16acc002352b4b|9d9f27|1f1f24|2009|w|
Tristana|Mylène Farmer|15051378|347a4aaa67e0d973a9e2a1231904ef7a|cf152a|dba64e|1987|f|
Blue Velvet|Bobby Vinton|595121|db123c723ef2e7024174c465c7b0a391|b8894a|725338|1963|w|
Return to Sender|Elvis Presley|7675107|d2b30238ed68100edc919aa204b02af6|c0ab74|2c2122|1962|w|
Candle In The Wind 1997|Elton John|1103313|369da225df9a68dc54aa1202d4a45555|225595|ad5250|1988|w|
La furie et la foi|Fonky Family|1036276|df129899b89a5c2968a0a340fbaedc69|b09e47|c6c099|1998|f|r
Les bonbons|Jacques Brel|70780738|a7ba2afc06460877b154f134d5ee2b44|23a8b5|dcd8d0|1964|f|
Honky Tonk Women|The Rolling Stones|16702525|eae6c5d63a8bb21228925ae8fbd9d1e0|b48d50|5c4632|1969|w|k
Debout les gars|Hugues Aufray|2235159|06ddd13c5a7e1be4f9168b66e4e7b01a|496b82|bbb6ac|1964|f|
Travelin’ Man|Ricky Nelson|3291536|ab323c6d2bbb5064053c734f70dde4a5|ac9271|dbccbb|1961|w|
Waves|Mr. Probz|1084862662|c2c3a6443f29e456a2151d3c77f1a363|6c6c6c|b2b2b2|2014|w|t
Oh Happy Day|The Edwin Hawkins Singers|13176492|336ab9040445e1da6f89bf3c8b165e87|aa4d4a|be9a89|1969|w|
Monday, Monday|The Mamas & the Papas|2321272|dfa9363d1ff6372e0e321dbc9da46ec9|e2a559|b0533e|1966|w|
Noble art|IAM, Method Man et Redman|3090415|442f7730ab32fe89296835cf92670ff8|b89667|733f19|2003|f|r
Don’t You Worry Child|Swedish House Mafia|60842360|a6e59fada64940a751de6eaa01229e8b|e0e0e0|404040|2012|w|e
Everybody Dance|Chic|689452|434e48a1a7f16deb8fadb9dbdb1ab079|725f9a|b0aac9|1977|w|dkp
Cum On Feel The Noize|Slade|4184904382|b60d90146c09177870d9d119ff6ef550|9a5126|bc926d|1973|w|k
Comme ils disent|Charles Aznavour|89343191|44b3c923f6987cf3f6ee6f880590e77b|e58617|25241d|1972|f|
N’importe quoi|Florent Pagny|2391615605|fd264d68413255dd10b308c2a0ee7bf6|bfa38e|262b36|1988|f|
Assez !|Niagara|984867|1f415351af2de3df68d18d6db8765f09|ca7441|e0e0e0|1987|f|g
Shine On|R.I.O.|58067601|ac9e4fbd6a61763ec178864073de84b7|d12073|798fb7|2009|w|e
I’d Do Anything For Love (But I Won’t Do That)|Meat Loaf|3552732191|9ade8b6994d346320802b4502f471ca8|0f0b6b|b514c5|1993|w|b
Place de la République|Cœur de pirate|65760305|e0b7b1a86be2b503ab68c7cad683261a|434243|b6b6b5|2011|f|
I Don’t Want to Talk About It|Rod Stewart|3821225|0b420e4c0fd4a91ed729a40d2a36a504|a45a44|a7a9b9|1977|w|
Belfast Child|Simple Minds|3140534|664ba858fe9371ff03aca97065698103|c31f51|745397|1989|w|k
San Francisco|Maxime Le Forestier|2439440|9e8e7fe0dd503d78e3eb7ca7ba47aff9|d7c964|ed4e7d|1972|f|
Take Me to Church|Hozier|72690686|cb0765162a497d07e13a22dfa22f1dfa|77563d|d2cbc4|2014|w|bk
I’m Your Man|Wham!|14525090|bb61a054494a99eba6467d8364e3380c|ddca28|aa3e3a|1985|w|p
Flashdance… What a Feeling|Irene Cara|3413905571|4f48976de8ccc51e2906ee4c6ac61b8d|8a445d|bf9ba6|1983|w|c
Le bon choix|Leslie|4470606152|1ee157f21dfe19d79a9209b12d13e333|224c7e|be8671|2002|f|
Bleu blanc rouge|Raggasonic|3301155|ccc15042065bdeac9971cb24b4942c23|e0b421|905f1e|1995|f|r
That’s Not My Name|The Ting Tings|901069|70d0964416469ddfd58d7092168d5198|cc1529|276f9c|2008|w|k
Every Woman in the World|Air Supply|79542990|a914454c078e6a28f4fef75eeb7c3b09|6b6266|b1aeae|1981|w|
(I’ve Had) The Time of My Life|Bill Medley et Jennifer Warnes|93592720|79ea902acd3fe51180952ac897f22bd8|e45f58|ece3c3|1987|w|c
Je te rends ton amour|Mylène Farmer|1130397542|b232bac2eb55e5d0c92503b0e636390b|0f6397|063a3c|1999|f|
Il suffirait de presque rien|Serge Reggiani|682057722|26d7c2d3f6b5b23f694e0875137f01b7|281d1a|d6d3c6|1968|f|
Eternellement|Tragédie|797462622|19e5938182550b6c814f8c896dcbb7a8|a98364|3f4751|2004|f|
Même Si (What You’re Made Of)|Lucie Silvas|62317756|8f0315c793f1d81a1afc63a4aa8e764a|a5b9c5|4f6978|2006|w|
I Wanna Be the Only One|Eternal|3151970|4d4496dc0604bc6ba62c46d01ad9c249|a38834|52492d|1997|w|
The Loco-Motion|Kylie Minogue|3785971272|76cd0f217dab8d9857f964710d8181f5|f09c64|806d3d|1988|w|
Oh Very Young|Yusuf / Cat Stevens|3531075211|06b2e3639c5fc70224a2e9b7b6965a01|b4501e|8d93c5|1974|w|
Killing Me Softly with His Song|Fugees|7634934|656b0151591571e7cf97859250181d30|0c7954|986246|1996|w|bu
Saviour’s Day|Cliff Richard|3420985|00d28cf9e48e9bcc40ed198b5b46449e|366e93|cfa870|1990|w|k
Gitan|Garou|871442|714c238edcb37ccb8c1a002501cddac1|0e6389|d4ddec|2000|f|
Sacrifice de poulets|Ministère A.M.E.R.|84860359|9f253dd95d9f872f5185d67dc10a57e8|2b7d36|8b9190|1995|f|r
Crier tout bas|Cœur de pirate|104242886|2d281587f8c1e5b21bd40783bd561e1e|d1c2be|7e8c8b|2015|f|
Bye Bye Bye|*NSYNC|71183268|837cf68ff30caee15c9f2b9083229588|cf7a43|77402a|2000|w|
Les limites|Julien Doré|901194|bc2c16e878f2e9a30f4aacf4cb532d46|3d5f69|94897a|2008|f|
L’important c’est la rose|Gilbert Bécaud|3105021|99636bd2b30ad42b4a71194b2efb95e3|a59d7e|212121|1967|f|
Sailing|Rod Stewart|2550755|09f07bf9587459a3e571fe8b58788c9a|a04d26|a2918c|1975|w|bk
Honey|Mariah Carey|1911482167|df991f526239ebcfd6f09b646100565e|825732|d5a26d|1997|f|
Millésime|Pascal Obispo|4007865811|496adc3dcbac86e7a3860e6d6a6ddbcf|0b1f74|8598a1|2000|f|
Noël 70|Les Poppys|2150093|e98c271cedb247b6d154ce6c984d9a24|984540|cca48b|1970|f|
It’s My Party|Lesley Gore|24161411|79716559186f650aaade8dc2733da932|64543c|9a8d77|1963|w|
Flash Light|Parliament|2515096|6f7e9413a7825875747a25b019936d51|eeda54|8b684b|1978|w|s
It Never Rains in Southern California|Albert Hammond|5404469|62049901db5d47b6fafe6474d698a942|b81b67|d36d84|1973|w|
It’s a Rainy Day|Ice MC|3413829991|4b8a0d20349ac9e597dc85c136a032c3|56432e|ebd431|1994|w|e
Adrénaline|M. Pokora|3513736201|5ed068c7553edcbfaf5507f775eebb75|e3e7da|282925|2025|f|
L’île aux enfants|Anne|18002284|8b06e6231b9a2c582c7a94fcaba174ad|e8ac29|698ea5|1975|f|a
Ruby Tuesday|The Rolling Stones|9938452|075a4b46ccfb884d37cf0bfdcfadaf70|8cf4f4|3d98c2|1967|w|k
Can’t Stop|Red Hot Chili Peppers|782060|49b073f55550d41055e02c493f9a7d39|4d5f94|92b3d2|2002|w|k
Dis, quand reviendras-tu ?|Barbara|3786031502|47e77f1d58f97ccec45dafe58a454090|8a4970|d2cfd1|1962|f|
Nuit de folie|Début de Soirée|82603808|8d1cb90e271164ee9379fbf5a2d3eb18|e8a419|4d6faa|1988|f|p
Fire|Ohio Players|549335232|16beacdfdd6be8faadbfbebbc436391f|eba335|a65022|1975|w|ds
Le jerk|Thierry Hazard|3786036262|e938d7f7958b803151ba085aeac34a9b|3c72a3|e1c14e|1990|f|
Up Where We Belong|Joe Cocker et Jennifer Warnes|906585|dae9c863ba27686af441666135693de2|5db272|c71e5c|1982|w|
Somebody That I Used to Know|Gotye|119615552|99447608a95fbc873fcd69c553e88e10|f5e8cc|d3751e|2012|w|k
Tu manques|Fredericks Goldman Jones|730170072|ce40d9e6f38fd994832b06a96491b6a3|c0af9f|202323|1991|f|
Patience|Take That|1574788|a70ec5d0fb3f22a6675266afbca2672d|b89b50|f8e1b8|2006|w|
Mysterious Ways|U2|14343287|64b797ea83d52f3869593a448c790a4d|41a6c1|2e6882|1992|w|k
Back To Life|Soul II Soul|3125988|43edaf5a15623dff51ad07a617cbdf72|d79141|231f20|1989|w|u
My Heart Goes Boom (La Di Da Da)|French Affair|3328953781|12078bb963cf1463d6fdce1efbdab01a|d71629|cd6e76|2000|w|
The Fool|Gilbert Montagné|3903265301|05c61fd8cf41a25f458d673a421bd9df|3b3736|e2dfe0|1971|f|
Spice Up Your Life|Spice Girls|3134155|b6f00b7fbad1047dd4fddbf00bf173ee|c09d88|f3ddce|1997|w|
Payphone|Maroon 5 et Wiz Khalifa|84124185|24dfd43026f70e260f13c05bf86bb20a|a8264b|d17729|2012|w|
Delilah|Tom Jones|525870002|af06c76f4ef204cdfee1e35d136e2919|d5b769|7e6b40|1968|w|
Sûr et certain|Tonton David|355627751|5b2e44ebb93aca5e8b3c3826b8a7e291|ecca52|4a5d88|1994|f|
(Everything I Do) I Do It for You|Bryan Adams|3788698622|c4b0599e27b5a65344582dd0ac81d3b7|e0e0e0|212121|1991|w|bck
Papa Was a Rollin’ Stone|The Temptations|542823442|ac17ca28910c9244e00c3df29175a23a|314479|c1b44c|1972|w|s
Insomnia|Faithless|15641322|05aa765b9affd7331529d5e7e4824c62|b79540|646263|1997|w|p
Du côté de chez Swann|Dave|3923695591|86dc9f84c1216e8454a83662d1f4009e|cbae63|e0dcce|1975|f|
Heaven For Everyone|Queen|4092326881|578ab4a026dcf47daa9faf17975eba51|264889|7a8bac|1995|w|k
I Don’t Want to Miss a Thing|Aerosmith|70631608|6d73270bcdfaabc63f461f9f07c0495d|c82b2a|5c100b|1998|w|bck
Step by Step|New Kids On The Block|1065849|be1b527d163a8ff24038978fc055f423|d67177|912c4e|1990|w|
Pucc’ Fiction|Oxmo Puccino et Booba|515870242|067f38cb7652f488a73b56c861b619ce|d2151a|bb9d93|1997|f|r
Run|Leona Lewis|2485011|02d0ed56b2485b5f58fa63e6a3bbb73c|b89273|eee5d3|2008|w|
La manivelle|WAZOO|65164452|135b4a69608341d140dd0f31aa29b876|b8191e|eac728|1999|f|
Fire and Rain|James Taylor|725235|6268803eebc31691608f283c276813b3|3ea9ea|447388|1970|w|k
Je suis un homme|Michel Polnareff|1117120|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1970|f|
Les sucettes|France Gall|92700342|520e8536111072528998351d97bd9999|d77c3d|f3bd8b|1966|f|
Le gang|BB Brunes|797505922|a674ca401c8a47bb8ab224f3c025a1eb|a61013|d78082|2007|f|g
Jamais content|Alain Souchon|2242557|8404560ee602a0789903b5409c1eb4b7|cc2522|3a2b24|1977|f|
This Ain’t A Love Song|Bon Jovi|24983781|f62f9e5464282d2cc30bfe2c38a53e13|e46f36|813d21|1995|w|k
Confessions nocturnes|Diam’s et Vitaa|14597839|07b9bd18c051a2bde54110104938c639|c3b19a|7a6d5a|2006|f|pr
Encore une fois|Sash!|133949040|28b63337235b5d9d1633e260e501c04c|ee535e|764fe5|1997|w|e
House of the Rising Sun|The Animals|93103494|bce7feb2d6316d3ad14fe67e97b4ee64|cbecf6|2f7592|1964|w|k
Stadium Arcadium|Red Hot Chili Peppers|680522|a3a4028b1192c50d82a579439cbfc4af|e6c856|8d601a|2006|w|k
Put Your Hands Up For Detroit|Fedde Le Grand|1134280742|5440a682a9c5581621506049f29ce72b|ed4a9c|9a264f|2006|w|e
La zoubida|Lagaf’|3574490751|269853955d6077adaf6b19aab61cc790|ed45b5|e9a460|1991|f|
We No Speak Americano|Yolanda Be Cool|1147324742|7813b6ff2f9d9dbdcc16229df7ea7236|b4b6b7|363636|2010|w|et
Peace Or Violence|Stromae|6297553|43bd78a4753df33da9efc2207c4286ee|292d64|ebbfa1|2011|f|e
Emotions|Mariah Carey|1054624|13dcc11389c5e843c86dd85d9452e2a1|5d342b|d4aa90|1991|f|
Express Yourself|N.W.A|750107172|4c7f12c8fc22a039cb24678c869ae9c0|d91c16|a0cee3|1988|w|u
Video Killed the Radio Star|The Buggles|2449584|439a6dac5585b1d5adfa7af05ae5f205|edd14d|e95d74|1979|w|
I’m So Paid|Akon|2606196|5578472a4f7b4b47580392e3aa4206cb|2b2b2b|e0e0e0|2009|w|s
Ghost Town|The Specials|1798538807|add720bfc9c12dc58dd19911344b0f07|212121|595b5a|1981|w|
What A Feeling (Flashdance)|Global Deejays|8177004|1d8b4bf7fceb0a8940092dd861ed0dac|d82415|ee8d7b|2005|w|e
How Am I Supposed to Live Without You|Michael Bolton|1015606|e6c25236afa998ae5a3500566660f189|272725|e0e0e0|1990|w|
Vive les vacances|Dorothée|6043255|3d0cdec99fdaf6c2b59ad7c1163822f1|1d38e9|da1616|1984|f|a
I Wanna Sex You Up|Color Me Badd|846226|d23221b4c5f428ca0b6275dcdf87cfb0|d8164a|c19e6e|1991|w|
Le meilleur du monde|Corneille|16051787|66b56bf8189c97470b433a7ccca7bf49|bdd1de|864f43|2011|f|
Tell It to My Heart|Taylor Dayne|8164657|f1407f83a210bb6f39e00f0a408ce0da|59392c|ba957b|1988|w|
Ose|Yannick Noah|7035496|e1bd25c89303780c796b89ded521d454|7b643f|c3a996|2004|f|
Parle-moi|Nadiya|2204462|6c504c9636bbf0d23476e733631246e0|13143a|653b2e|2004|f|
Quelque chose dans mon cœur|Elsa|6914996|c0c0b1dfd67814dd3bee62b85a35ee31|dd6a20|7c4a2c|1988|f|
You Can’t Hurry Love|The Supremes|540189172|d3e3cbd32e38be3f16574fb8c3844fb3|c17669|2d2e2a|1966|w|
Superfly|Curtis Mayfield|74658385|8fc0384938d4f1396114d7d3e5f6a1c3|5d5042|9b9282|1973|w|s
Right Place Wrong Time|Dr. John|724461|384efe7e3ab3730e82467f736d749c7a|f2e57c|7295d1|1973|w|k
When a Child Is Born|Johnny Mathis|571386772|606f180b6b239c79978e024775825c6e|b81217|cd823b|1976|w|
Qui saura|Mike Brant|3130521|45f50c39ea94b57b43c7c447a6da79e6|212121|a49f7d|1972|f|
Wash My World|Laurent Wolf|782400452|7f84a32de8c119cd0352ca7c3d05c867|d0293d|e5bb49|2008|f|e
Izzo (H.O.V.A.)|Jay-Z|676956|7245b8fe756d39f20a53020163168dbe|a7825b|515864|2001|w|u
Midnight Train to Georgia|Gladys Knight & The Pips|90556565|a017ce65888d08210fcce2c11f0c6ee0|c0a869|d8e1c6|1973|w|s
My Place|Nelly|4678214|4b021d0ef6fdc4bd5c97827065bac037|c67446|623025|2004|w|u
Mississippi Queen|Mountain|608589|b833fd2ec1ea89729bc669d18b2201ec|d96865|2894b7|1970|w|k
Toujours pas d’amour|Priscilla|631160|e614e10f28ef3ca73fa1d045f8f4008a|ab583c|c39d8c|2004|f|
On Broadway|George Benson|3822137|61bb519c54e4353347bfda3c99b44217|dce5e5|e9eed2|1978|w|
Shame on U|Ophélie Winter|773225|2f5676c2e55bc492b6740371e07c81f3|a89068|5d4d30|1996|f|
Le tirelipimpon|Carlos|3409757|809d20e51e449be0688d8c1e0bdda02b|3a93bb|cfa032|1982|f|
Bye Bye Baby|Bay City Rollers|598766|3e4c8fffb377b945f2f8f0335a175cee|82222c|ce8e49|1975|w|
Hip Hop Hooray|Naughty By Nature|1584431742|bf2f8a832c452bf44710177ded08fc5a|e85b4a|412d35|1993|w|u
Sundown|Gordon Lightfoot|3822208|b0075649db6f23b1ca4190b97feb2edc|5da9c6|1a3935|1974|w|
Tu ne m’entends pas|Indila|74427075|6efb3506ac68e18e23d8f62d8b38ebfb|919097|4f4447|2014|f|
Qui a le droit…|Patrick Bruel|3135425091|dea2f8f0c30d9df4e6111987c05995ef|716c63|bfbaae|1991|f|
Stayin’ Alive|N-Trance|2075631777|3d9c39967d62ed47d04655cca9167529|df6344|5f4339|1995|w|cdp
Do It (’Til You’re Satisfied)|B.T. Express|131074702|a0d1098090022f489d5c8ac8fc9c6a6f|7fa5af|4d4341|1975|w|
Métro c’est trop|Téléphone|3256064|af3f8e05fdedb1f128ae969c2204c117|98623c|c7ae7e|1977|f|g
Mandy|Barry Manilow|548250|76a6370b7d4d83f40f82537d058eef72|1a3759|5b6e85|1975|w|
Il ne rentre pas ce soir|Eddy Mitchell|502755272|1b46412159d5c036a730c0974b00604f|9c462a|db8c71|1978|f|g
Sending All My Love|Linear|755236|c041209689f03c942e6ae760886d99e7|f9f4c7|c8725e|1990|w|k
Cat’s in the Cradle|Harry Chapin|4118799|f9d2fd5ef341c9b4636172182693a847|b5b78f|6e7154|1975|w|k
Sheguey 12|Gradur|464215132|75238830e808191ae645b979856fde86|ddba47|2c2b2a|2014|f|r
Mille colombes|Mireille Mathieu|85795157|691ebc33a2abc9b6b7298637cdccf044|c42136|e2c4b6|1977|f|
Angel|Shaggy|620264672|2b15725d7e8a0afa0ac641b676962eae|cf6e51|eee5d3|2001|w|t
Rhinestone Cowboy|Glen Campbell|3476217|cbcf4957f6781df5282b2e05e56bca00|9a8966|c8c0af|1975|w|k
Smooth|Santana et Rob Thomas|71650135|cbd297fb36f3d4dfc5acfa33594973ef|a33331|33417a|1999|w|l
Crying In the Chapel|Elvis Presley|7675109|d2b30238ed68100edc919aa204b02af6|c0ab74|2c2122|1965|w|
Stop|Spice Girls|3134156|b6f00b7fbad1047dd4fddbf00bf173ee|c09d88|f3ddce|1998|w|
With You|Chris Brown|15042720|d922a028fce986aae17fb24385d23aa6|7e503d|2f271a|2008|w|
Salma ya salama|Dalida|1582043|8efed3211cae2c6cab91932fade2d836|ea7a40|8b392f|1977|f|
Ma liberté|Georges Moustaki|580574302|04094910cd8672b63864645419f6d229|1397c2|6fc2db|1967|f|
Stay (just A Little Bit Longer)|Maurice Williams & The Zodiacs|507907792|74b635447d93201577264963a093c85e|e9c71c|a4352d|1960|w|k
Contact|Kyo|599714|ab99269078d7ef8cd121835656539fb1|786e49|342c1d|2004|f|g
L’Orphelin|Willy Denzey|1297914172|a71e824c11e0483d2bcacf4d4662b699|756747|252424|2004|f|
The Love You Save|Jackson 5|920084|441713fba5bca16b3731767218c27234|f0f06c|6af0f0|1970|w|
Amor de Mis Amores - La Foule|Paco|15118305|75b7e60cfb9c5a3d30c93eb416af8add|306dc0|c0462d|1988|w|l
Suprême|Youssoupha|3193897371|45415542976735c7c8fb5c1c9acd9d60|d91515|c8c817|2012|f|r
Allez Ola Olé|Jessy Matador|6010759|85a93e6132d17ca6eb7867d55fcc61db|ba7b55|e3d3b8|2010|f|e
In Dreams|Roy Orbison|3568036|9ee5c23c852fbb882e895ee1dab46886|e0e0e0|686c6e|1963|w|k
Tired of Being Sorry|Enrique Iglesias et Nâdiya|765849102|0d279a6951118f211a9248ce49b95751|a19987|685f4a|2008|f|
The Wanderer|Dion|3121437|9d2aa35789c8d65304386b821617f0aa|45a7e6|f8c9e1|1962|w|k
Je t’aime mélancolie|Mylène Farmer|2425812|f905141f169ecf733b9540393778c3f5|d36f34|e9ce8c|1991|f|
San Francisco (Be Sure to Wear Flowers in Your Hair)|Scott McKenzie|17479907|7923f08236596542918ed3b2247e4086|e5e0dc|413d39|1967|w|k
Vous les copains|Sheila|5511399|3923f7e0cc4f51668344cb1a8b8f902c|34241c|ba7b61|1964|f|
Love’s Theme|The Love Unlimited Orchestra|537988652|5d4d9be63470e9c842f8d504aabc8bd6|8f5138|e0e0e0|1974|w|d
Personne|Pascal Obispo|3471092121|254659894af643a2140a896fecc323ca|f5c79b|c57b5b|1996|f|
I Am a Rock|Simon and Garfunkel|679958782|c15e536573125f63d9f262b952d8de42|be8963|ddd1c0|1966|w|k
On ira tous au paradis|Michel Polnareff|1117125|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1972|f|
Ne t’en va pas|Lynda|13545340|e573873554be95804a7a70a5b0545879|f0e7bc|c2aa71|2021|f|
The Way We Were|Barbra Streisand|626294|e27ca5bbf16094af0a93b2efcc03c5a7|e5dfdc|6d595d|1974|w|
You Ain’t Seen Nothing Yet|Bachman-Turner Overdrive|2447245|6cefdc795fa3f38078900eabc5db956c|bb4b35|4f2b27|1975|w|k
(Just Like) Starting Over|John Lennon|122210000|c6d75d013bcf43ea92c8116f13c30df9|262626|605f51|1980|w|k
Goldorak|Noam|77387395|ba450be7ec65eac363022ebdefa38e86|3094ce|b74f2e|1978|f|a
Tu T’En Vas|Alain Barrière|3782949292|01c5d5711e7a1684845d4dc1c8cb889d|e39857|926542|1975|f|
Dancing in the Street|David Bowie|3432277|407c2d8d5789f25094f8cc47d2be18d4|ddd3b2|8b6349|1985|w|k
Suzie Q|Creedence Clearwater Revival|96821722|d84749089d1a2f09f2fc97f9fcdc6249|4091c7|5e6440|1968|w|k
Kao Bang|Indochine|1082050|edab4f4bf31625dbd4843bd9a25d921f|be193c|367d43|1983|f|g
Radar Love|Golden Earring|60702996|2b8d564878df0175b1ff3db825d10f80|a08b71|565b46|1974|w|
Belfast|Boney M.|96061226|67ee13c4a5e71fc7081c2a8be883c43b|2c2e2d|bab7b5|1977|w|
Rock Me Amadeus|Falco|139898623|50ad9fdcf65e42ea19c916a474f20a18|d6153f|660e1b|1985|w|
Kiss Me|C. Jérôme|2195690|009ce1704071f9e19a51b20aff41cc66|da162e|f8e5b5|1972|f|
Zorro est arrivé|Henri Salvador|3130426|9f2fbbb91b9210ff73b1a62a83710ac5|aba170|212121|1964|f|
You Don’t Mess Around With Jim|Jim Croce|3726762052|c64bc4951947770406d616caefd12cf7|6a3a22|c68b63|1972|w|k
C’est dans l’air|Mylène Farmer|1130567612|c8364448995f5cbf0017378ce93c065b|4d1913|926247|2009|f|
I’m Not Alone|Calvin Harris|13131862|fe730c8560784944b7d349b1605a0427|c1c0bf|6e6e6e|2009|w|e
Nothing Else Matters|Metallica|136408148|c67cda92f863a089d7dfeedf48be191e|212121|063c3c|1991|w|bk
Dreams|Gabrielle|124220438|e2cc14e736859706babb2246aee61e5e|9d5d41|3c3026|1993|w|
We’ve Only Just Begun|Carpenters|529915791|b9a111b687d82473b88c9c3dacfe13d1|7f6b1d|383011|1970|w|
All That She Wants|Ace of Base|93851020|cbd01c1f0b97725e2e069f579a0020f8|73c623|f2e5ad|1993|w|
Balance-toi|Réciprok|131851904|9322caf338c19065019fe27a117afd28|2a3247|6b9ab0|1996|f|r
Police|Suprême NTM|1073644|db2ac2e61db6623b601252bd1ab21890|3f6a97|aac8ce|1993|f|r
This Girl|Kungs|142342919|2acd00fea8d601770b066c1becd2b555|54957f|b2b29c|2016|f|e
S.O.S.|Jonas Brothers|677268232|191400db73096ebad9fb796743c262b6|395552|dac5a9|2008|w|
Problem|Ariana Grande|83837258|8c754191d3fb33491c5673a3bec98e4f|21232c|cdcdcd|2014|w|p
Le travail c’est la santé|Henri Salvador|3484574|b8aed1e6214479e0d2d05653532f5de6|906349|a8b5c2|1965|f|
Black and Yellow|Wiz Khalifa|10260075|8335871834e391f5bb412c96bda7bfc4|13331e|85923e|2010|w|u
So What|Pink|15597825|822dd8968617b2da70dcaa5804556512|d31869|c86d96|2008|w|
I Am Somebody|Diam’s|93557168|60e600ddaeb0c81754d4dbb72885ca6c|8d9283|292e31|2009|f|r
Lève-toi, bats-toi|Nèg’ Marrons|13245809|d9e27bfc83376f928a7110069924e82b|58514d|aaaaa5|1997|f|r
Le bac G|Michel Sardou|2422427|c16734f8f865e70bcaa9692e595fb393|c3cdd1|657170|1992|f|
Je vous aime adieu|Hélène Ségara|907384|7eb092ac98ac0be020e85d0e56e8ce49|142b30|5f6a6c|1996|f|
Do Wah Diddy Diddy|Manfred Mann|1861004137|324aa0e6a70b3d9cf4aac44ae4700de1|cda53e|965b2f|1964|w|
Under the Boardwalk|The Drifters|676880|05b854a89191357edf16e9f54b1f27ab|d42352|eede50|1964|w|
Le rital|Claude Barzotti|3750797642|0346d545b6f25c5071f294fc9914f649|0e3e3a|d1a471|1983|f|d
I Love How You Love Me|The Paris Sisters|72154550|037f383af471cd31abc0d9b426d69af4|f08488|2e95b6|1961|w|
I Never Knew Love Like This Before|Organiz|127979117|14c591a847d015c5a7e9969d2b40142f|6b6e76|c8c8c8|1999|f|
Lithium|Nirvana|529900491|753428fbca4850a4a63ce9e59a73a21c|212121|9a9b9e|1991|w|k
Cool Jerk|The Capitols|748477|f0494b0c6c5ae1a56a563baa39eba538|d6252c|c9ac3f|1966|w|
Chi mai|Ennio Morricone|836537392|bfcf260f3ca1eaea676a1f9f83927798|aa111b|cb8a14|1981|w|c
Fight the Power|Public Enemy|2120901|9226a707bd40eba64f0d27758d3ed3ab|e9b11d|234171|1989|w|u
L’envie d’aimer|Daniel Lévi|4350416482|75b1aae678e8a3493c240731b1f04a96|1062a7|082b51|2001|f|b
Last Dance|Donna Summer|538708842|ddb4df1797bb82b551dbb4f67bc149b4|576394|c53572|1978|w|dps
The More I See You|Chris Montez|2229312|73dd072c6b089e6513cf08bf299b6a1d|960f35|849897|1966|w|
ALARMA!|666|22396591|3f041d3088eca020a90158171203d90f|d18815|754516|1998|w|e
Higher Ground|Stevie Wonder|2319297|1cf2b7972e30a477b82f03302ec5453d|d0a032|ede5b4|1973|w|
If You Could Read My Mind|Gordon Lightfoot|4736957|f783e8948bd9dd28d55eb38d997f159d|af8f5a|4a332c|1971|w|
High|David Hallyday|1774664427|708aa18a51b93ee98f37156782fc83a2|d4965b|875644|1989|f|
(I Can’t Help) Falling in Love with You|UB40|5304394|9a4e159ba82c594741abea1e59f5047a|ebd931|dc6c16|1993|w|
In the Ghetto|Elvis Presley|7675110|d2b30238ed68100edc919aa204b02af6|c0ab74|2c2122|1969|w|
J’ai des choses à te dire|Pearl|569093|38bd38149c58e88f25ebbf5d63527e02|c08857|7a3d21|2004|f|
On attendra l’hiver|Julien Doré|70785268|b4b1caef7426c5f7c240c5dc8976cb8a|9c8a73|5f4e43|2013|f|
The Sweet Escape|Gwen Stefani et Akon|7553575|4c017b094ca59f87b0215fdc3dd706b9|bc9b76|3e5765|2007|w|
This Old Heart Of Mine (Is Weak For You)|The Isley Brothers|119828116|aa498fde2fa4add4868c6d12c75f4330|c17925|734429|1966|w|s
Mr. Big Stuff|Jean Knight|1157856|73c6c0dadbef238ed80b9067bb170298|ef865c|82456c|1971|w|s
Greenwashing|Tryo|4285026482|724ed468e856fbf200a49a46570b6e51|f1ded0|875b4d|2012|f|g
The Most Beautiful Girl In the World|Prince|536618412|b94aca81917de9254d54cb45ba820677|ec8d3a|a74811|1994|w|s
What Was I Made For?|Billie Eilish|2373296565|bf65337238582a19ee63f35de819ac78|d5186b|7dbee3|2023|w|c
Peut-être toi|Mylène Farmer|1130566772|4a89963333c0f6a372f540743d530f7e|521117|cf997f|2006|f|
Triviale poursuite|Renaud|3295879|f8531753baa1ffaafa45ec3575201d65|c34420|212121|1988|f|
Le complexe du corn flakes|-M-|3129687|2b50cd977a980baf7c878f3ca3aabb79|ba3a17|f2c78c|1999|f|g
Rebel Rebel|David Bowie|141819823|779c05cc649af895fd1687c099a02d28|b97c4a|5f3427|1974|w|
Belle|Garou, Daniel Lavoie et Patrick Fiori|226758|f6968c5a9ce61c8543c5d68e7c6e44e9|e9ae1e|d02615|1998|f|b
The Locomotion|Little Eva|120080938|8f05c9ea9183717a6a8d7889e0c4c6b9|b93d90|dba970|1962|w|s
Le bruit et l’odeur|Zebda|919714|60b12ce27839091b466571bceac623e6|2c66ea|9b9d76|1995|f|g
J’ai vu|Niagara|984866|1f415351af2de3df68d18d6db8765f09|ca7441|e0e0e0|1990|f|g
69 année érotique|Serge Gainsbourg et Jane Birkin|508426732|7c8625b01e6d666028e01553dd9a13f8|c78e60|765336|1969|f|
From Paris to Berlin|Infernal|579912712|0e6e61921c3bd0f7ed0e82b991a228a0|ebde32|cd967c|2005|w|e
Les Chevaliers du Zodiaque|Bernard Minet|8134110|b25497c95fd18ea371fdb3cab19d0c29|2f4188|cb9a88|1988|f|a
I Should Be so Lucky|Kylie Minogue|3785971252|76cd0f217dab8d9857f964710d8181f5|f09c64|806d3d|1988|w|
Lost|Noir Désir|14352338|5291da37fe7d88caa8f7b80c08a3ee0c|4c4d52|e1e1e0|2001|f|g
Finally|CeCe Peniston|1758853257|6ba549db3d43a8e37697be42805bd5d6|dda623|c51d7c|1991|w|ps
Just the Way You Are|Bruno Mars|7216935|5b59dc18e109515420f8237719bd2186|eab72f|f9f1c3|2010|w|b
La Débâcle Des Sentiments|Stanislas|953248|ca79edc92cba66ebb12b77b0966df4c4|13555b|929188|2007|f|
Capitaine Flam: La chevauchée du Capitaine Flam|Richard Simon|66114627|ef9db86d1d1a269efe7a530c114aecbc|ca3930|e7d217|1981|f|
Nicky Larson|Jean-Paul Césari|97792162|eb025c790bc1690ce56d64cb1ffe64ec|ede645|1691dd|1990|f|a
Tonight (I’m Fuckin’ You)|Enrique Iglesias|10202476|335464b3bab374dbc53bfe2a05f22a8f|cc731d|e9ad5f|2011|f|
Dirty Hous’|Rohff|3108577|6d3ce103cdf409b49333e7530d11bf1c|d46b40|706e6d|2010|f|r
C’est les vacances|Ilona Mitrecey|1906328547|6219c58156fdf99d315759a0c7da86f2|c0397d|ebc853|2005|f|a
Elle me dit|MIKA|60716248|068384192aba5d1bd3f8166f1a965af1|bc9f60|272b2e|2011|f|
Bip-bip|Joe Dassin|561693|97672f0531b1e9f65473ae20eeab84b6|af9d5d|4b352c|1969|f|
Let’s Twist Again|Chubby Checker|2800163|4865bdde65e6cba83988f76b42509b0f|e3b438|4c473c|1961|w|p
I Still Believe|Mariah Carey|15178134|44ac4180a7b09eff8c9be3cc70d99dfb|e1ad83|b67d41|1999|f|
Clint Eastwood|Gorillaz|77528562|16ce0c2cbbcd939bdba26484e72f654f|731f2d|ce8d77|2001|w|
Laisse-moi t’aimer|Mike Brant|936960382|ab5358aa1a74e3e23a3892b62630ec87|072e3b|edab82|1970|f|b
Il faut savoir|Charles Aznavour|625721052|545348fbf91157983e6b77bb5a6a03a0|160f34|72131d|1961|f|
Don’t Play That Song (You Lied)|Adriano Celentano|3137686791|9a6a4730a62fffd770c135dd2c14c75e|e8779d|995673|1977|w|
Smells Like Teen Spirit|Nirvana|529900471|753428fbca4850a4a63ce9e59a73a21c|212121|9a9b9e|1992|w|kp
Kolé séré|Philippe Lavil et Jocelyne Béroard|1063710|36647f58d1811a6957430887d19b3e73|f0c395|4d2e34|1987|f|t
Wipe Out|The Surfaris|474644972|5fc0a36ee9e0d51df4487cc91d42bdac|c1c46a|675a39|1963|w|k
Gangster moderne|MC Solaar|1548545942|ecb32b25cf78f348f78df2e6082da1dd|675468|c4d3d9|1997|f|r
Never Be The Same Again|Melanie C|3363798|f20a0a19158fea0ac436d9ac240c97fb|edb948|e56021|2000|w|k
Dreamin’|Youssoupha et Indila|62766453|d9130e55513f5f4bf08e0cab748e819e|e0e0e0|303030|2012|f|r
It’s a Heartache|Bonnie Tyler|417415642|77ff6aa7128be501fd2454896a6d153a|d4af86|8b6739|1977|w|
Give It 2 Me|Madonna|794026|e6f20f5a022403e93a94e5b9e7c1b81d|bf3b76|c992a4|2008|w|
The Name Of The Game|ABBA|884044|b8b70d474b7a8f27799e0d665e9b737e|06283c|635e42|1977|w|
Paris sous les bombes|Suprême NTM|1037919|f572996349d358208e6e82c07cae08e7|7698a5|304d5a|1995|f|r
Demons|Imagine Dragons|58071451|7e8314f4280cffde363547a495a260bc|181c2a|ae8a86|2013|w|k
Âme câline|Michel Polnareff|1117108|4c313820355034e099e52c0c9ccb4501|b377a0|3e244a|1967|f|
Goodbye, My Love, Goodbye|Demis Roussos|2249954|5b15cd9bfad209a4c3ae582d7b4c74d6|a1542c|d7c35e|1973|w|
Les jolies colonies de vacances|Pierre Perret|3487044821|82ed377e41074341aeab5bd7620e9ea9|c18546|613e3e|1966|f|
Les gondoles à Venise|Sheila et Ringo|738852|8b9219f4f08dbb78c29932d54a03df35|cb2114|c48882|1973|f|
On m’attend là-bas|Véronique Sanson|800635|7cf5f3a0b16b933315c8e7cdbcbec67c|e9b094|dee2e0|1974|f|
Garçon|Koxie|593714432|42a1c5999e0ff33655054ee3e7e21dc9|d81820|f2a9ca|2007|f|
Daniela|Les Chaussettes Noires|1109265|f0e90e5348b3c7420f1b6ce9c458a822|e7d8bf|0d1b36|1961|f|g
Twist à Saint-Tropez|Les Chats Sauvages|3532989|b5ee615899986e932a55269b27976fc2|cbc554|5167aa|1961|f|cg
Coward Of The County|Kenny Rogers|85423922|9e89cac96c1f3dc8463ddbeecac18d6f|a5583d|4f3331|1980|w|
Mon Eldorado (du soleil)|Yannick Noah|7035500|e1bd25c89303780c796b89ded521d454|7b643f|c3a996|2004|f|
Le jour d’après|Chimène Badi|908966|22133e877e55bf057ee1301476816d18|6a4593|9d7ac8|2004|f|
J’ai faim de toi|Sandy|17862289|fc36bbc223b6cad508bd0d66eead577d|ee5368|37704c|1988|w|
Georgia on My Mind|Ray Charles|3878892091|da83240db483007f90026bc1585c2225|b4b0af|33302f|1960|w|s
Beautiful Day|U2|1574190|94e650f8bfe979ee7b0a011943158640|816b59|e5e2dc|2000|w|k
La lettre|Renan Luce|2961345|fc9e3d4b549cd512300576b5c9b094a5|2b3235|858d93|2006|f|
Axel F|Crazy Frog|484231112|cdbd8be9ac3821d99acb4b160b9c254c|e9811e|5f8dba|2005|w|ce
Bloody Mary|Lady Gaga|1414907362|978f47c36f2b688992c88c0dcae211a0|212121|5a5959|2011|w|c
You Spin Me Round (Like a Record)|Dead or Alive|1270621792|2f9a0f7acbb8726a784a0b14d8ad7c49|422c38|c58f92|1985|w|p
Boys Don’t Cry|The Cure|409670252|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1980|w|k
Più bella cosa|Eros Ramazzotti|1429639382|0fab56f1a483ded380b2a53c333eb59d|3f72a9|a2c4e5|1996|w|
Ruby|Kaiser Chiefs|93915710|627058076669a0d5e95acf591e400acd|f9f5c7|9f9a80|2007|w|k
Let a Boy Cry|Gala|6907151|479a6495cefe8a34acc064788f715337|bd7c45|6d350c|1996|w|ep
Bad Girls|Donna Summer|131742252|2ee46de4edf0a0e2f14db5ec9f2cc8ff|c37664|70453b|1979|w|cdp
Get Down Tonight|KC and the Sunshine Band|3232932|df873988552764e7d52883cf932d3f8c|edb949|3e8cdd|1975|w|dp
Fairground|Simply Red|2478498|11a330a67a66bccdc6384e0c3b2138d7|3f5c95|709bc7|1995|w|
Anomalie|Louise Attaque|118994612|d68c47436e38eb85a4e83b2a01804ed1|26203c|cccac2|2015|f|g
Piece By Piece|Katie Melua|3786240802|cfd9ffbaa9e15c194dd7ecbc0fcd42b4|c5c197|868f69|2006|w|
Lady Marmalade|Christina Aguilera, Lil’ Kim, Mýa et Pink|885588282|2f0cf5fd3c27669300a3227721aad4b7|611f31|ba4826|2001|w|cd
Ulysse 31|Lionel Leroy|81670602|5057ec766e144349f6dca38ea94aa5f1|d38438|3f92c2|1981|f|a
Le soleil donne|Laurent Voulzy|2170523|07aef1b810308fa46eec0ba9e9becfa7|aed8ed|a9806e|1988|f|
Vécu de poissard|Tandem|515861782|870b3002720771d18cddd32269633f1c|544b41|bebbb9|2005|f|r
Runaway|Del Shannon|6800394|82ba25803939aab0991dfdf0ab9324f6|b7b0d8|181a2a|1961|w|k
La vie Théodore|Alain Souchon|3371733|40e7368b40d0e061d85f852e7f086df4|c3a085|d3e0ee|2005|f|
Boom Boom Pow|Black Eyed Peas|7706034|98dea136cba839ae2591094eafb92778|eaab26|1569a6|2009|w|p
When The Rain Begins To Fall|Pia Zadora|583502892|63ab44a629b784348de0e6173372204a|e9ec42|e1c8ab|1983|w|
Soleil du Nord|Oxmo Puccino|1212824792|acdb6e15fe4f493a3c4a31b717ffa9e9|646464|222222|2009|f|r
Si tu veux m’essayer|Florent Pagny|2391615625|fd264d68413255dd10b308c2a0ee7bf6|bfa38e|262b36|1994|f|
Oh Carolina|Shaggy|3159507|c28fcd0875159db4c2d692128e700963|a79a7d|433a36|1993|w|
Vis ta vie|Jeane Manson|565683|cca701d94444e5d42891799226ad96a9|c83242|839ab4|1980|f|
Especially for You|Kylie Minogue|3786424112|9a896d400908f915f7ff609bee300b2f|ef9959|a05a4b|1989|w|
Le combat continue|Ideal J|1111413002|4cedefac7d9c989a6946e71c326b6990|c8141b|0f4c84|1998|f|r
Le monde de demain|Suprême NTM|464523722|ec0bcdd48049b97d54ddd6bdbd90e2ee|627075|363738|1990|f|r
Azzurro|Adriano Celentano|3058057721|9f7790c36de062b4631633163f68e8b6|bf824a|d6e8eb|1968|w|
Mull Of Kintyre|Wings|5664767|e55b667aeba377649885320b499f6113|7e6969|ada6a2|1977|w|
Mon texte, le savon|Akhenaton|1345959762|7b6183407f0fe798880b47e16dc07260|c4a72a|7a562c|2001|f|r
Y’a d’la haine|Les Rita Mitsouko|515849882|b969be1e8c3c22dc927e2811d1edd2fd|1097a3|c8a357|1993|f|g
Vision of Love|Mariah Carey|1055713|a6842e0e44e02fae9cc5bfa666ffe435|e9a986|7d605d|1990|f|
Fluorescent Adolescent|Arctic Monkeys|4637206|5f5beea1c209a589796b81dd0d8f86dc|159dd5|12516f|2007|w|k
Call Me|Blondie|3121749|12dffbecbedd1c532b9b27049bb44d35|f4959f|2a224d|1980|w|ck
Il y avait un jardin|Georges Moustaki|2430033|c5972b1ec321d50f2cfef1d734d6cd78|162c2c|816632|1971|f|
Grace Kelly|MIKA|646870592|59267b908a7882fcd3cca3601536c316|638fb9|295184|2007|w|
One|Metallica|545483122|4e696adc7e253dcba6e8011d556512be|eee7d3|a3a79d|1988|w|k
Money Trees|Kendrick Lamar et Jay Rock|73196527|b5be27644d505bad7bdb516fe4165475|4e92b4|4e6a5b|2012|w|u
Mon vieux|Daniel Guichard|1126298|6acba02e45d57ff9dddab82a85c7736a|0a4550|2da885|1974|f|
Gasolina|Daddy Yankee|3165861391|ba319a245e70f9cbeba4aadf04142e68|ed5748|812e15|2004|w|lt
Entourage|Youssoupha|95559264|01aa213885aa67fb2d17c9fa46aa0f85|b1976d|dbdad8|2015|f|r
Living on Video|Pakito|1365297582|c161404986f6a7623feb9b4ba64e5774|e8e71a|d71561|2006|f|e
T’es pas cap Pinocchio|Pinocchio|3305436|f92b92fe899ffb9a619efac6899d8537|92ba56|d2cda1|2005|f|a
Good Times|Chic|3616131|761711db45d319790241441e9a8b562d|b47f25|e2d4be|1979|w|dp
Berlin|Christophe Willem|4095985|bb8c2ca1dcf8203dbfc11ce8b764b06c|769096|33424b|2009|f|
Controlling Crowds|Archive|476972622|feb5d08127bbab1ec94fe5c5d600a0fb|532c2a|91a3a7|2009|w|e
L’Âme-Stram-Gram|Mylène Farmer|1130397512|b232bac2eb55e5d0c92503b0e636390b|0f6397|063a3c|1999|f|
Still Waiting|Sum 41|4242899|1b50ae0fd615a3a9c2f3956dea3e9da7|bb893e|202631|2002|w|k
Femme que j’aime|Jean-Luc Lahaye|1207950292|44f8cd55ef988d5e4380571057146914|c27813|6a2f0b|1982|f|
Un homme debout|Claudio Capéo|3074159531|a5382f49a4b6c29498b349858c1de72c|cd9f80|955b49|2016|f|b
Call Me Maybe|Carly Rae Jepsen|16670786|386093ede89915e89ef3f836440d5fe6|ded8d5|c69d8c|2012|w|p
Make Me Smile (Come up and See Me)|Steve Harley|1798616887|1f4da073310461542a2294e6e50fae2a|c8b49c|0d4f75|1975|w|k
Politiquement correct|Bénabar|14477862|4b9ceb981909196917ed9592b8be7f53|1b281c|af9e97|2011|f|
Sherry|Frankie Valli & The Four Seasons|725616|83345e346f69c8d422f3213bcc163f57|7ab0f2|4b60a5|1962|w|
Tu t’laisses aller|Charles Aznavour|72089057|93edf971432d32628f5f44676f2a6b77|988851|4c4530|1960|f|
Pour un flirt|Michel Delpech|1572095|02157047ccf4fe68b5ffb08cdf590789|88b6c1|d3ebed|1971|f|p
L’étoile sur le maillot|13 Organisé|2191140407|e2663755a5d742cb9d3e3e6d0b29d368|34b8eb|96d8f0|2020|f|r
Désobéissance civile|Keny Arkana|10285029|1c28a8849c5b9517936db059a31c9e90|745f54|3a2a23|2008|f|r
Des heures hindoues|Étienne Daho|775863642|016a22cc05ae64d07d7d2239d92813a6|844c39|30749a|1988|f|
Sans dire un mot|Emmanuel Moire|881092002|477531635553e24602eebab0a9af64a0|eae1d7|cc9b8b|2010|f|
Je chante avec toi liberté|Nana Mouskouri|514446172|22399847281f3434ca9e39b04c18d737|c7745b|efdbc6|1981|f|
I Will Follow Him|Peggy March|72923236|d1291baa3bc974f73db36194d296d36c|c67098|ae5544|1963|w|
SOS|Rihanna|1574802|bb37c39961b77543b0bbc96770f8e444|8e6049|3c2d2c|2006|w|
Proud Mary|Creedence Clearwater Revival|84282505|9314fa8ec39fcf15bfb2f1d1ac3afa4a|5a5330|a69b60|1969|w|kp
How Far I’ll Go|Auliʻi Cravalho|136340808|8cd3bdbd08dac055f2fbaeb6115f552e|529cce|125494|2016|w|ac
XMAS|Kylie Minogue|4185325122|bbafd156e23ba2ea9214d4566dfe5e93|f7a9b1|1f3d9d|2025|w|
Putain de camion|Renaud|3295887|f8531753baa1ffaafa45ec3575201d65|c34420|212121|1988|f|
21 Questions|50 Cent et Nate Dogg|145429538|58ec83e8f74b55096f2115523eb9e7df|22252b|676d77|2003|w|u
Bloqué|Casseurs Flowters|68734643|f4dc1c8639d6cef44e8f10e6359a9249|327691|3c3d3d|2013|f|r
I Want to Know What Love Is|Tina Arena|2932933|61070d148397523a74f18a8bc409a96a|c9a596|eaded7|1999|f|b
J’attendrai|Dalida|1165851|a26538b9c73da431a6e5a46e9dc23d66|deb55f|ad5328|1976|f|dp
On trace la route|Christophe Maé|7043922|6a36f36af55e1af64a149f8f4e67cd06|aaa89d|30302a|2010|f|
Clair|Gilbert O’Sullivan|3782976412|1697a4bc4e25955b1e0540e7259abf30|147c3f|dedfde|1972|w|
Iron Man|Black Sabbath|141425867|e85b785588bea93fce9e4672c07d57c7|e37c2d|7e2919|1970|w|k
Moves Like Jagger|Maroon 5 et Christina Aguilera|83389202|86fb42ca017f0266d0885c1bede988bf|c29f8a|73463a|2011|w|p
Djobi, Djoba|Gipsy Kings|65152736|40b0cf6c4595039084745b3caaf06441|bc7a4f|734133|1987|w|lt
Tie a Yellow Ribbon Round the Ole Oak Tree|Dawn|861018|9c86380741dadc96c0275d22c017fed7|8b9da8|875848|1973|w|
Gaby, oh Gaby|Alain Bashung|519997762|8f2929f9bbde4dca297b008daa50048f|d78151|6a4b3c|1980|f|g
Rue de la paix|Zazie|65707467|f490d6c5ffde99ac9d96d3648bf6bbf9|e9e4d8|9d988c|2001|f|
For Whom the Bell Tolls|Metallica|136408182|a0bd8b90e4b7fac3fd99f46497e803a7|176aa4|393d5a|1984|w|k
Blank Space|Taylor Swift|602092412|6fe02cbee254ce7e9f06ae864c09cdba|cdbfa4|373737|2015|w|
C’est beau la vie|Doc Gynéco et Bernard Tapie|3442475|72cc2d5df9f4c06195e87ca308ee9165|26221f|746d63|1998|f|r
I’m Gonna Be (500 Miles)|The Proclaimers|3111030|4d1b96be3c5bce860156f4fc53e661d0|15a6d7|0c7874|1993|w|k
Just A Little|Liberty X|4193526|d30e556b0116224529c8998aa4cb9499|4b91b0|1a242a|2002|w|
Can the Can|Suzi Quatro|1787688267|7af20f9f5cc51c7a2aba3c48363f992e|8e292a|272a2b|1973|w|k
Que Marianne était jolie|Michel Delpech|1572106|02157047ccf4fe68b5ffb08cdf590789|89b6c4|d4eaed|1972|f|
C’est la vie Lily|Joe Dassin|6304742|346f64b9fb7488db822503178c1c4b25|7b93a8|31526d|1970|f|
Pour un infidéle|Cœur de pirate|2007990857|c3286ab16f44272cfe798f620e922bcd|b8ae95|7e6a4d|2010|f|
Titanium|David Guetta et Sia|3278397841|f422ad9aa7df4eb55291fcfe09381900|3272ab|081a55|2012|f|p
Paranoid|Black Sabbath|74062292|2e4dbd533ee46c7a712c5fabfe284fb3|212121|8a8a8a|1970|w|k
Will You Love Me Tomorrow|The Shirelles|108313196|c06ed4bf6aa61922ef4edebac07b527a|1296b8|bc8b71|1961|w|s
Hello Stranger|Barbara Lewis|733881|3bf8238adb66bd39a553fc9bca4f5550|ed5745|441f20|1963|w|s
It’s Like That|Run-DMC et Jason Nevins|994697|6d818c116450680a05bf66d5cc146e6f|7c6e46|3e2e28|1997|w|u
Friday I’m in Love|The Cure|409670382|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1992|w|k
Living On My Own|Freddie Mercury|4092336491|7d9ac548995daae90ebad9b694e132c5|919095|3f3e43|1993|w|k
Against All Odds (Take A Look At Me Now)|Mariah Carey|623552|f90495128acbb4808b6fe43ef12a3912|c78c6b|50aec9|2000|f|bc
Le temps des fleurs|Dalida|1728791637|5264d136d555627659f2f74b95bf4798|c47753|f4b89a|1968|f|
Tout baigne|Ménélik|2323295|3c19e6d556542d25d9f49bfe323457a3|e7cb18|9f8a32|1995|f|r
Je suis un homme|Zazie|1820870177|196c1b1192fedfe4513f4af2349c305a|78c5eb|164554|2007|f|
Here’s To You|Joan Baez|3507562|c26a9f933215ee7cbeb553c7e3c8d10b|aa5838|dc9277|1971|w|
Stay|Shakespears Sister|432716472|c620ec65174d49b2a82d1dfec81b3e97|ebebd6|666a74|1992|w|k
Without You (Perdue sans toi)|Ocean Drive|3957815|a84b2880d1f5f5f6a111fe08cffc3063|b08e92|2f1a18|2009|f|be
You Can Leave Your Hat On|Joe Cocker|85754574|a9ab8d0a4f9d27fa218ee740690bb4d6|dca65f|984d35|1986|w|
Je voudrais que tu me consoles|Julie Zenatti|2221473|912b8d5d6f1b673a582cac73b3774f9d|8a6947|1e3830|2004|f|
A Forest|The Cure|14639134|95f889f95eaf12538f46a55b65d63801|90655b|cfc5d5|1980|w|k
The Wonder of You|Elvis Presley|134517482|97b77af8bbaeb372ab1379c3eeed422c|1d1350|b48457|1970|w|
When Love Takes Over|David Guetta et Kelly Rowland|2531104141|7c374acf98dc3a46ad38e8212350a05a|cfad4e|efdd9e|2009|w|ep
Twistin’ the Night Away|Sam Cooke|71190932|ff49cb14af96192a67210e2f93164356|cb723a|676d8a|1962|w|s
Rapper’s Delight|The Sugarhill Gang|3783071992|0f09927d5bcffc0a2eefba5d5087a4a7|c81422|e27c4c|1979|w|du
Sexy and I Know It|LMFAO|12660660|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f|2011|w|p
Ma bonne étoile|Joe Dassin|6304739|346f64b9fb7488db822503178c1c4b25|7b93a8|31526d|1968|f|
Inspecteur Disiz|Disiz La Peste|2421833|adfab861207313903a33621c5818e0fe|eac030|8c6914|2005|f|r
Tu te reconnaîtras|Anne-Marie David|355133861|44dd52f5efd27641fb6a1c6e5f78a414|ba7a58|724936|1973|f|
Évasion|Diam’s|3437466|fa2a5fe991d3373585a04662d7e3aea4|af8163|664a3c|2003|f|r
Show ce soir|Bisso Na Bisso|563257252|1283fabaf0451e74653f9dea93a3b770|7c5039|b5925e|2009|f|r
Harder, Better, Faster, Stronger|Daft Punk|3138878|91bc52f353e45a3844ddbebfb7d86412|a35d39|d6ba5d|2001|f|ep
Plug In Baby|Muse|3824591|0f43a5364756f8a334964cfbc7b2fc89|ed574c|1173a8|2001|w|k
L’empereur Tomato Ketchup|Bérurier Noir|2102712607|dabe288c4b99266c0a93440705971c50|da1819|dba820|1986|f|g
28 décembre 1977|Kery James|1111350302|ec1d519f8e34bc0f0d5bda9d2ad091a7|6f6f6f|212121|2001|f|r
Incassables|Diam’s|3437457|fa2a5fe991d3373585a04662d7e3aea4|af8163|664a3c|2003|f|r
Last Night|The Mar-Keys|690887|3b88491acdd1dc2789e34b2f847bc81a|b1301c|212121|1961|w|s
Non ho l’età (Per amarti)|Gigliola Cinquetti|690256|5fac3ada8552b360d4239888287bda98|e95b23|e85487|1964|w|
The Ketchup Song|Las Ketchup|476739472|be45674dc35c8f974a934dc3779c7b59|c73a32|2f9e53|2002|w|lt
The Message|Grandmaster Flash and the Furious Five|4432565|087f7c5854f3f4258a1a42613165a148|1e4998|848fa7|1982|w|u
The Unforgiven|Metallica|136408140|c67cda92f863a089d7dfeedf48be191e|212121|063c3c|1991|w|k
No One Knows|Queens of the Stone Age|1763035977|baed22f6786e84358eac16d5a29588bb|cc1441|5b111f|2002|w|k
The Rhythm of the Night|Corona|3685508042|6b5cf267b24b6bceed2179226cef1d0d|18e847|d42b1a|1994|w|ep
Master of Puppets|Metallica|425695572|d54a60499e494039d187a0ca7ed3f2f6|e78f52|933f37|1986|w|k
Paparazzi|Lady Gaga|1123758752|1e4ca5ac591983099d2c00d7167dd442|ceccd7|8a898e|2009|w|
I Don’t Wanna Dance|Eddy Grant|2542092641|5c5220c2e3f2aa948546f1093d9a7c01|caa28f|4b4743|1982|w|
Money for Nothing|Dire Straits|84885581|158d2c0837812bc9c6c41b31b7565c5e|9fbfe6|553a3c|1985|w|
Jamais loin de toi|Lââm|1495554502|46ea992dbcec9cf700225680bef4975f|d7a588|eadbd7|1999|f|
La déclaration d’amour|France Gall|46275911|5a975b2926cfff0de59c746b428a7a70|bc8856|bcbbb3|1974|f|
Lucille|Kenny Rogers|555636472|db14831a2b246f5a5a5448bdd14eb88c|d8d9bd|26241c|1977|w|
Party Rock Anthem|LMFAO|12660659|f8266eb1c198ddd74800d09042e72337|e8dc17|bf885f|2011|w|p
Il y a|Vanessa Paradis|794969802|8b781a3225c951c26f8c19c886609bbc|557568|da9a92|2007|f|
The One and Only|Chesney Hawkes|1787674467|cc182ab27a97ac81080207615844cdac|cb927d|82685c|1991|w|
Vous…|Merwan Rim|10509740|ece52fd261feca9dce01779c6d40833a|e4c8b8|3d3433|2011|f|
Sultans of Swing|Dire Straits|85047166|38b20806fe42f44253eccb0cdec2dbc3|e8c51c|131650|1979|w|k
Adieu Jolie Candy|Jean-François Michaël|1474324|9cd75ed14b96878268d30d074ced603b|727ff1|b87b57|1969|f|
Tandem|Vanessa Paradis|794969692|8b781a3225c951c26f8c19c886609bbc|557568|da9a92|1990|f|
Down Down|Status Quo|1158804|a6c45fbc37d5b2620fd3a81043e0c2fe|ad4916|9fab89|1975|w|k
Reet Petite|Jackie Wilson|116857978|9e2e8a98130b87a0f72ea27ea842e037|0c244c|3c729b|1986|w|s
Get Up I Feel Like Being A Sex Machine|James Brown|598044932|73c451d7a7a00e214cb90435e956d856|1598cf|083e4c|1970|w|s
Nouveau Français|Amel Bent|553078|b9db4b68de0815086f2a3d6d7753f521|e2dfe0|281b1b|2007|f|
The Fly|U2|14343470|27b6065c2842403f90a83d096805d4ce|8d271f|247593|1991|w|k
Just Like Heaven|The Cure|409670332|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1987|w|k
Everytime|Britney Spears|15391621|8a2b95cda407d004d829831d20e2e20b|0f7699|64a1bf|2004|w|
Désolée|Louane|1249423642|28df3d5c93d0d1970cd945c4e24d0e91|bdaf9b|cfe2f2|2021|f|
Shake It Off|Taylor Swift|602092492|6fe02cbee254ce7e9f06ae864c09cdba|cdbfa4|373737|2014|w|p
L’école des points vitaux|Sexion d’Assaut|5639244|00cb64e8f7241cd51899b88a616eecf2|b8494e|928885|2010|f|r
Let Her Go|Passenger|1744567567|7c7736144d7e741d16c9a7f21c285cc6|d8bd15|121ab7|2013|w|b
Comme d’hab|Bigflo et Oli|101326446|debf7530bfbc7edd354ec80c777ef3e4|af936e|6c5447|2015|f|r
The Tide Is High|Blondie|3167194|07347dddc5fcf55249cd8b610b6652a9|efd95d|be937f|1980|w|k
Never Can Say Goodbye|Gloria Gaynor|1583195|49b821cea85be324dcfe5696efe42abd|4c320e|8d6639|1974|w|d
La Bamba triste|Pierre Billon|1614387262|806bd852061d2e31ceface03d5bc5cbf|68c5f0|43e921|1984|f|p
La colombe|Soprano|62554571|b02c2e976a51b0f7cedf0c798fb625d6|315497|673a23|2006|f|r
Les divorcés|Michel Delpech|3812307132|9b34833912868da2ccd447a2e39eb95e|832c22|d1a47f|1973|f|
Amour censure|Hoshi|822272982|9707bb55c85601cdabefea70a74ca975|eb7a37|e5c092|2018|f|
Filon|Ninho|1121707662|f6bcf76c6a01ffa7ab295f9b5cecf0c2|3d0706|73544b|2020|f|r
Little Dolls|Indochine|2093656797|8ce2d67e807e53f13c433705e1d56d0e|2e204a|961e40|2009|f|g
Sexy Bitch|David Guetta et Akon|41594361|40545fd9de924057fb34cc5d3fbb49f3|bf397f|612445|2009|w|ep
Erotica|Madonna|677574|0209c35e7379d1533f6db3ce902de447|0a1b6a|708dc5|1992|w|
Je m’appelle Hélène|Hélène|6580426|a2ef27f0e61d35ae968144f8595f40ef|f0a36c|8f6646|1992|f|
Comment ça va|The Shorts|3175846|e948961b0c667c2760dbba8bd7de06f8|efc961|1493cc|1983|w|
Lèche-bottes blues|Eddy Mitchell|424536922|fad989f282d34b572919e8458fa57eab|ce8b54|743f27|1989|f|g
Göttingen|Barbara|125538468|fe65592f7f5d76d6e4a13e43e3422d8d|7e8b8f|e7c8b6|1965|f|
Walk of Life|Dire Straits|80304804|de4cb59d5fc53a9817014f79d56781db|8f211f|525f85|1985|w|k
Sorry, I’m a Lady|Baccara|549167|d98470e68eaf0026605dd34e51ec93e3|a68370|663f37|1977|w|
Tout le monde|Zazie|921654|dee38f6b2cf3f3856497ca55282a2272|92bada|407495|1998|f|
Sale bonhomme|Claude François|743678|fcbe73972f3dec920da8d96e074f8078|d17515|a0251e|1975|f|
Annie’s Song|John Denver|659836372|23ddf5c08b47e7f54b1b62e9e017945b|c9ad8b|8a664b|1974|w|
Quelque chose et moi|Gérard Lenorman|513829302|c078cf7c85e630b539d4a35b23860044|2fa2d4|e59336|1974|f|
Why Does My Heart Feel So Bad?|Moby|1379126422|673b81b01d29ed1d1b32b9e8d801e858|cec620|1c2b32|1999|w|
Killer|Adamski|712072122|9dc3e8c756bd3e9c6aad4a85cae47f07|45729e|a55041|1990|w|e
PANDEMONIUM|Vald|3291727171|26848812127dccdccf8592fc7c70eb57|dbbba1|856653|2025|f|r
Baby Jane|Rod Stewart|110479784|80055b60c122a291bc814306f2e5f740|e0e0e0|070a3c|1983|w|k
Élu produit de l’année|Christophe Willem|551682|508a9643ad2b741a5f566b805670d27e|2b455d|ab9581|2007|f|
Those Were the Days|Mary Hopkin|105299160|aac33caca9a2a1c66bd9e403d53ecca7|321d18|d09a75|1968|w|
We Shall Dance|Demis Roussos|2249948|5b15cd9bfad209a4c3ae582d7b4c74d6|a1542c|d7c35e|1971|w|
Plus que tout au monde|Pascal Obispo|3547377491|0ad518347c97dab07564fe31ccfd7f29|dc786a|70713d|1992|f|
Sugar Baby Love|Rubettes|413908902|2b57f89174fb7c41b024dc58d1caa56b|dfb958|72644b|1974|w|k
Der Kommissar|Falco|759427242|349deb400dcd38364bae65ae95330ff8|b83c7b|729182|1981|w|
Ça ira mon amour|Rod Janois|14064637|2c3d7ccf2c506f4057702cfa9df74704|d02b35|5d090b|2011|f|
Save the Last Dance for Me|The Drifters|7045523|23ab85d7b8d68336bbadd9c0d0cacc3d|9f1019|aa5654|1960|w|
Malheur à celui qui blesse un enfant|Enrico Macias|66153052|b380abe2515694e7c5edc132b6e76be7|547480|0e2f39|1976|f|
In the Summertime|Mungo Jerry|92700248|2d261f248a31c6c88e60bdf1bd2917b6|7d101d|e1ba95|1970|w|t
Bon anniversaire|Bénabar|631909|97395a84cb131be3c6dd8981ce9cd6c8|41373a|c88c85|2001|f|
L’aigle noir|Barbara|125538466|fe65592f7f5d76d6e4a13e43e3422d8d|7e8b8f|e7c8b6|1970|f|
Tellement n’brick|Faudel|1584480|96abd3c99fc9d8f9fc0ae20c8f6525fe|7f4a0e|b5bb89|1997|f|
Rhythm of the Rain|The Cascades|742211|56ca0b6a68690a5730c4a714cda5d49d|5a8cca|b6797a|1963|w|s
Et tu danses avec lui|C. Jérôme|7570217|d07ae267ba21b73b61522fdb0e5772cf|2b4368|b77b62|1975|f|p
La nuit|Salvatore Adamo|409931992|0545392ac015d63d865c4ce3db85d6ba|eec04e|ac1f11|1965|f|
Dès que le vent soufflera|Renaud|2518038|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1983|f|
D’aventures en aventures|Serge Lama|62285974|3930cc6a83c2eb11ecc902f7e5bc09d7|3c3028|806656|1968|f|
Russians|Sting|1690838447|80e6092021911707a26923888c5249e5|85633d|b7b2ae|1985|w|
Beggin’|Madcon|1051903762|fbec3674fd7e29f1bc11994bb89d922a|4855a2|e95d24|2008|w|su
Nuit et brouillard|Jean Ferrat|1820871597|876899b899f8e7f1c62621622f4d7cd1|a88352|f2cc9d|1964|f|
Je t’attends|Axelle Red|811201722|5bf3caa3083242557f0e93c1ced631d6|345a74|a05d42|1993|f|
Viva Las Vegas|Elvis Presley|15435388|5123d56fae5efea27dc4d6d537388d90|ad821f|e2dfe0|1964|w|
Bioman|Bernard Minet|95460130|92acbe4bc5f0ed3075dcda8da6690e29|1a57ac|bf333f|1987|f|a
Sadness|Enigma|478075502|255d629c7448cb9da22eaf3aab54a48f|0e6c8c|bc8e70|1991|w|
Qu’est ce qui fait pleurer les blondes|Sylvie Vartan|3803001972|8327e5904a08823bcaace43640cb505e|c87658|7e4933|1976|f|
Whiskey in the Jar|Metallica|136406320|414cdbf4a73f126c5e3306133d38ca9b|9ecce0|6a91a7|1998|w|k
Je reste ghetto|Tragédie|797462642|19e5938182550b6c814f8c896dcbb7a8|a98364|3f4751|2004|f|
J’aimerais tellement|Jena Lee|2591053472|1c8ed56269cbc7723093307624df6853|22bee9|7cdaf1|2009|f|
CAN YOU FEEL IT|Jean-Roch|4129099621|dc7a7aa9c15e79809b814e161b1f4e35|2292d8|e7d2ae|2004|f|dep
Hélène|Julien Clerc|3516119|26f41e6cf2348de34fedb6c277c623fa|eaad77|a6593a|1987|f|
Heaven Is a Place on Earth|Belinda Carlisle|24968371|b9915150ff94468290db98896977bbf2|304c98|6c98cd|1988|w|
Interlude (Petrouchka)|Soso Maness|970668582|49bc555a147a8e9a55cc5382d3b6a116|b7322f|526fa7|2021|f|r
Radio Song|Superbus|834703332|265fa6cd2b7eca99e610c443519e5721|d5271f|d96f78|2004|f|g
Laisse béton|Renaud|2518028|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1977|f|
Only the Lonely (Know the Way I Feel)|Roy Orbison|7675271|dfed8ac30c6efcfbce66c05eb0139add|898a89|484747|1960|w|
Tout donné, tout repris|Mike Brant|3130530|45f50c39ea94b57b43c7c447a6da79e6|212121|a49f7d|1973|f|
Music|Madonna|3824997311|4d2889b2f34142eef8fc1056dfda8ce9|d7b476|856c25|2000|w|p
El Paso|Marty Robbins|850693|dc277c198be4dc0cda614fa0853b0137|d1273b|60171f|1960|w|
Genie in a Bottle|Christina Aguilera|13131681|92905e4be8c6f1c49a4796c96f3b1c26|c52a2c|e5bfad|1999|w|
Bleu Blanc Blond|Marcel Amont|2119153|9b3f32d9ba2aa6e7d896c4353d7f0a2c|cab342|89a9bd|1960|f|
Le crime paie|Lunatic|3668522382|de71b6a7f7682679019cc419a2674610|c9142b|6a0c17|1996|f|r
Close to Me|The Cure|409670312|6c1e813a08d24fe28512c8c8fa4cf8c3|384e87|98604d|1985|w|k
Y.M.C.A.|Village People|436646702|32808bf23ed95a777ed63c8368276214|b28240|698cb6|1978|w|dp
Dis-moi encore que tu m’aimes|Gaëtan Roussel|4352282712|6d98451538befb1af2042f25d39f10d0|c5ae6b|706d67|2010|f|g
Soldier Boy|The Shirelles|108314766|6180a5d1202061519ab633eab50518a3|25558f|9a4955|1962|w|ks
Coz I Luv You|Slade|4184904462|b60d90146c09177870d9d119ff6ef550|9a5126|bc926d|1971|w|k
Last Nite|The Strokes|15615270|99bfc862c81431e2b794f45b8d627ab0|edbe4a|3b99ab|2001|w|k
The Only Way Is Up|Yazz|143782586|fda71de7c9a1f281b9fe5d4c87b3c542|efe3c9|52437c|1988|w|
Après toi|Vicky Leandros|103472552|e23598ee60c15c915fde82fbe4711461|9c5957|393121|1972|f|
You Don’t Know Me|Ray Charles|3877671071|0beac61c9b2bff3715816c628b655d9e|584a2f|c0b298|1962|w|s
Guerre|Mafia K’1 Fry|1775781707|4475eecad6f70e50d8d8667df56bd213|7b4327|b48a58|2007|f|r
N’avoue jamais|Guy Mardel|3738380|b37a8bee36e024ae390c04deeca89584|8e8982|d8d1c9|1965|f|
TRON Legacy (End Titles)|Daft Punk|1173630032|313e8a988614445ab1ad508da2805187|1ebce8|257593|2010|f|
That’s the Way (I Like It)|KC and the Sunshine Band|3232936|df873988552764e7d52883cf932d3f8c|edb949|3e8cdd|1975|w|dp
Being With You|Smokey Robinson|83919737|8b9d42575db4be7407f29fc3b091dfe0|ce8d65|7996b0|1981|w|s
(Out Here) On My Own|Nikka Costa|69028136|0cfa81e6e9a6e82851609bd92c4008d3|d91e23|d9bd16|1982|w|
Bubbly|Colbie Caillat|924937|165bd79e0ba4acc2f06ed33949063ca7|794a2c|c48d71|2007|w|
Combien de murs…|Patrick Bruel|1049596|b132766f25d205de922c30d32beda22d|37434b|8d96a8|1994|f|
Toutes les nuits|Colonel Reyel|14490158|de6406412627b1ff40aedbb893d9aa25|d6b993|56717e|2011|f|
Dub Be Good To Me|Beats International|1240062942|572f41efd895ad006ede0f2b02dcc4b1|f8d9b4|e5a261|1990|w|
Enfants de tous pays|Enrico Macias|60455421|7c9ec9d48b599c0e8f81c7763180b9e3|9c3010|e38b27|1964|f|
Ça va ça va|Claudio Capéo|3074159551|a5382f49a4b6c29498b349858c1de72c|cd9f80|955b49|2018|f|
Aïcha|Khaled|515038092|e28d75ea1f645fe0cc6b69e741ee5756|dbdad6|e0977d|1996|f|
Senza una donna|Zucchero et Paul Young|956225402|88467f722eb77c6933cde12f249e9c10|1172ad|d81b21|1991|w|
Souviens-toi du jour…|Mylène Farmer|1144396752|35cf996f2d3961c6717450039ad6065c|129d72|b64e29|1999|f|
If You Wanna Be Happy|Jimmy Soul|64372850|158e2077c2addf4b099d43906e1e3de3|6c6571|a8a5ab|1963|w|
99 Problems|Jay-Z|7646476|88479bfc9aad2b55ea7bc737dcf59b7a|e4e3dc|8a8988|2003|w|u
Hexagone|Renaud|2518026|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1975|f|p
Hit the Road Jack|Ray Charles|4194411372|990aa44ba4492b98fff7e3c42bb61abe|be4329|a98077|1961|w|
Docteur|Dorothée|6043257|3d0cdec99fdaf6c2b59ad7c1163822f1|1d38e9|da1616|1987|f|a
You Belong with Me|Taylor Swift|871665102|96a161f99836c790df03af3b6dbd9309|c9aa72|865e2e|2008|w|
C’est extra|Léo Ferré|2425303|c615ce12ba4568c28dd1d09c2cc941bd|202321|dfe1e0|1969|f|
Sans contrefaçon|Mylène Farmer|1989122397|d1ebcdec1b47b64881112bb50cc8c0f4|82694b|d1ac72|1987|f|
Ma petite entreprise|Alain Bashung|2232288|06a3aa274d575be9a665f70e646407d3|16c2d6|ae116b|1994|f|g
Boule de flipper|Corynne Charby|3931656111|36b6146cef3ec1dce8e2947f3b0dd143|eccfb7|393338|1986|f|
Señor météo|Carlos|705016612|d03bc475b34f292b6a43e919dacfb8da|a5c7ed|c3886d|1978|f|
Paranoïak|Seth Gueko|66767311|3eb3a499f2d0c1aec27499fcac396e4d|c3b289|945c3f|2013|f|r
Comme des enfants|Cœur de pirate|65802338|a7dc28ca9cb7dd3f49823d9fe38d52c5|786145|322919|2009|f|
Una paloma blanca|George Baker Selection|25592261|c37a207002461935a5a41084bca18736|cb7055|62453b|1975|w|t
Yellow River|Christie|70751434|c65beb82adcd7334003ad48ea5b70ffe|ebbf35|a9462b|1970|w|
The Trooper|Iron Maiden|3788329922|c12eb47c4a44ea4f54a2a3c450e41c98|ebc349|876930|1983|w|k
Optimistique-moi|Mylène Farmer|1144396762|35cf996f2d3961c6717450039ad6065c|129d72|b64e29|2000|f|
Be With You|Enrique Iglesias|2279344|283dbe1ebd46cc2892f75238aac2db71|d48f67|804e39|2000|f|
Wuthering Heights|Kate Bush|2173947547|4cf15986426e5e453e38edf60bc1b6ba|eaad2d|b23428|1978|w|bk
Tous les enfants chantent avec moi|Mireille Mathieu|85795151|691ebc33a2abc9b6b7298637cdccf044|c42136|e2c4b6|1975|f|
Crying|Roy Orbison|7675276|dfed8ac30c6efcfbce66c05eb0139add|898a89|484747|1961|w|
Relight My Fire|Take That|12754191|652b113fc723e1531738c5a125f92d37|aeb0b6|6e6c73|1993|w|dp
Walk Like a Man|Frankie Valli & The Four Seasons|725627|83345e346f69c8d422f3213bcc163f57|7ab0f2|4b60a5|1963|w|
Pour toi Arménie|Charles Aznavour|2827004602|a7ab171432f5d19f52e204a3278754a0|e99e24|57340e|1989|f|
L’autre|Mylène Farmer|2425810|f905141f169ecf733b9540393778c3f5|d36e30|e8cf8d|1991|f|
La fille de l’aéroport|Patrick Bruel|601693|f4b4e3c7fc96ffeda628a3ace2c86f84|251d23|d0cfce|1987|f|
Diamonds Are Forever|Shirley Bassey|3169612|34d292f15fcb957bdbd9d7e3ab45c9b4|c4774d|4d6295|1971|w|c
Child in Time|Deep Purple|589652922|a83c00ff55b652f4ba99d24fe347d4bb|3790ce|e2d8c6|1970|w|k
Raide Dingue De Toi|G Squad|2325248|c08bce88c243efde9cf523ef11f0f836|d29f8d|5d3254|1996|f|
Eden Is a Magic World|Pop Concerto Orchestra|125570220|7a626ed1188811ae5ae5769c165238b2|6e98b9|cd8a30|1982|w|
Porcelain|Moby|1857696727|f7ebc61c0f1ed22494fcb53d12aab8cd|67a4a5|306059|1999|w|e
Frontières|Yannick Noah|6649194|ed529ced6ff5d05eaf892ae52f2b3ad0|a3252a|d36c5e|2010|f|
Drôle de vie|Véronique Sanson|126368677|8d2202a9936a3cc9e5e67fc28fe5c8a5|cb9749|06183c|1981|f|
Maman|Romeo|857166362|91e7012bfc3c8826edda377d52ca467c|c67739|6c3f22|1973|f|
Santa Maria de la mer|Mireille Mathieu|85795161|691ebc33a2abc9b6b7298637cdccf044|c42136|e2c4b6|1978|f|
Mignon Mignon|René la Taupe|3446015581|b5439fb57c41d9a6cb7454bc5da22df8|3b8ddd|976347|2010|f|a
On ne s’aimera plus jamais|Larusso|3528166|1304b43db2412a723e3bb883a00fa084|d56c15|8b3216|1999|f|
Chain Gang|Sam Cooke|71190907|ff49cb14af96192a67210e2f93164356|cb723a|676d8a|1960|w|s
Chelsea Dagger|The Fratellis|1760905137|605ad38f706d8157a5ce05ea186161f4|e6ce98|946445|2006|w|k
The Shoop Shoop Song (It’s In His Kiss)|Cher|540169472|06cd15444c800fc985d53489b8ca4a13|d36e4f|e6b490|1991|w|c
Les bêtises|Sabine Paturel|769250892|5caec9e0489a8d1d22e446e50be121ea|344476|a2553b|1986|f|p
Morgane de toi|Renaud|2518039|76b211ca116f5b91265d64ef8001da17|e08b16|90b1c9|1983|f|
Les valses de Vienne|François Feldman|2112726|fc9b7f0a547d5bd687c427ae7acf91d8|d8a25b|d0c6ba|1990|f|
Les vallées d’Irlande|Hélène Ségara|4175019102|34f36a8785823532bc1e3d65866ae360|9c9c9c|3b3b3b|1999|f|
Son of a Preacher Man|Dusty Springfield|4306166|508ff89dc3ff324fe8f1984b6b2cdad3|d4eddf|89665e|1968|w|c
I Will Love Again|Lara Fabian|15175530|bcdc4128bdb2cf76d74064073967984d|b4824f|e8cda3|2000|f|
Le tord-boyaux|Pierre Perret|3552848161|b1309738c34086c094826bc7fa3b91ab|668cc2|335385|1964|f|
C’est la ouate|Caroline Loeb|61578629|920fd35b448771bc0d58fa63521adf97|ee578f|d5194e|1986|f|p
Celle Qui A Dit Non|Wallen et Shurik’n|3630369252|5203271c621979a1d57728cd25c47fe1|5b1411|605e5c|2001|f|
Lullaby|The Cure|14611556|b1d5c85ac3e9b558db0345be85e348f8|952a1b|edc964|1989|w|k
(Love Is Like A) Heat Wave|Martha Reeves & The Vandellas|2526078|2ba0b137d6c927384f4d01ac15f42759|cbdc7f|4b2d6a|1963|w|s
When Will I See You Again|The Three Degrees|1028625|4274fd3e8dda29f5aa859f850361215f|303d69|8a89a0|1974|w|s
Le sirop typhon|Richard Anthony|1130192912|fc018f7408c61578a9a7d8002b0447fb|802b24|a3817e|1969|f|
Give Me That Love|Tom Frager|460888642|8a59f9b97048b17bf582e19de75954fb|5aeca9|aeebd0|2010|f|
Highway Star|Deep Purple|14619511|d596a3cb82b9200b0781a02ba4f086bb|7f8aae|493b55|1972|w|
Praise You|Fatboy Slim|15686777|3893ecf99ac169ed8587ec2e22ef6b89|ecb83b|836849|1998|w|e
Monsieur Tout le Monde|Bigflo et Oli|77725028|56c81f36fbd4a7436feed0b663839216|25211d|9f9c9a|2014|f|r
Acropolis adieu|Mireille Mathieu|85795133|691ebc33a2abc9b6b7298637cdccf044|c42136|e2c4b6|1971|f|
Sur mes gardes|Joyce Jonathan|14339872|89f097c4a9996a2600732a3d21c0d13b|9e9e9e|262626|2010|f|
Run to the Hills|Iron Maiden|3801711952|19921fa1491c79691b929a6f75d547fe|cdb032|d71f23|1982|w|k
Laissez-moi danser|Star Academy 4|2036520797|ca1a9e07aa6acef0e3c151e1686c4827|d16f39|cbb095|2004|f|dp
Prose combat|MC Solaar|1490805812|61bfb3f396bf4c008e8384eee6988348|e3641b|114256|1994|f|r
Spanish Harlem|Ben E. King|136710428|efe117f19e86acfddfb8d047f2d1ab06|dbcf20|9d8d77|1961|w|
Libertine|Mylène Farmer|3455046871|cd4984a80c20784866c9b3eb2d81d8be|212121|5c5b5b|1985|f|p
Tubular Bells|Mike Oldfield|64699361|8005bda6345d92c90444b494f3edd91a|68515d|a89995|1973|w|c
Alger pleure|Médine|424838262|9db02a84f8526347641d03d9fa832cd7|24221f|716460|2012|f|r
19-2000|Gorillaz|77528564|16ce0c2cbbcd939bdba26484e72f654f|731e2d|d18168|2001|w|
Miss France|Helmut Fritz|3730636|b5fe2bbc286b3cdaa7d0a79cbc38a9e3|bb4655|e0e0e0|2009|f|e
Comme j’ai toujours envie d’aimer|Marc Hamilton|113725294|d7dd8a47160ae141f3b141c9e3a9e2ed|316e3e|a23c7c|1970|f|
Surfin’ Safari|The Beach Boys|3091965|ab113555b056cb808b050dff43a9590a|dfb916|ab5911|1962|w|k
Feel Good Inc.|Gorillaz|77528566|16ce0c2cbbcd939bdba26484e72f654f|731f2d|ce8d77|2005|w|
Greenfields|The Brothers Four|988651|3a718714caea599f45107e42b362b339|a9977f|6d5a51|1960|w|
Sukiyaki|Kyu Sakamoto|688445922|233b46180ab3565003776d11b96bbc9b|1592d4|a0c7e6|1963|w|
Alison|Jordy|3068705931|7337c38e10574e8e7327abdbaee32b32|f6d4a9|ba7d51|1993|f|e
La machine avalée|Dorothée|6043259|3d0cdec99fdaf6c2b59ad7c1163822f1|1d38e9|da1616|1988|f|a
Pour l’amour d’un garçon|Hélène|16558913|f9c11af45a9725c6a697664d4a3951b4|936443|cfa07e|1992|f|
Runaround Sue|Dion|3121420|9d2aa35789c8d65304386b821617f0aa|45a7e6|f8c9e1|1961|w|k
Daddy DJ|Daddy DJ|3477676331|67aa07785540ab0ce4f581f6d68088f2|0f5d9d|5e9ac2|2000|f|e
Romeo and Juliet|Dire Straits|85047170|38b20806fe42f44253eccb0cdec2dbc3|e8c51c|131650|1980|w|k
Hero|Enrique Iglesias|2279378|963423c32ff4a0f83e2bca01365d9080|be844d|eaca96|2001|w|l
Words|The Christians|2390016075|cd2cf0453ef103af3e3ddffc6afa9eed|26a2d5|0e608b|1990|w|k
La valise|Dorothée|6043250|3d0cdec99fdaf6c2b59ad7c1163822f1|1d38e9|da1616|1983|f|a
Réel|Kery James|365935961|691d58d6dca5f0f0b92668a3097c2ef8|86695c|c9b6a9|2009|f|r
Riquita|Georgette Plana|3878520551|84bb423e120ec52cf83ee8d5638900c8|ce7b69|376679|1968|f|
Chihuahua|DJ BoBo|918084902|bc4f2f755b476d4f60f938d67fb48924|f1d1b5|a8826e|2003|w|e
(I Don’t Know Why) But I Do|Clarence "Frogman" Henry|540188692|a110c160473043e1ff39e9ed07e40c8b|f0cdac|dd9f50|1961|w|s
Just One Look|Doris Troy|676781|4bd0ac227bafa3da09232cfd104734fd|cc6993|6d2e4a|1963|w|s
Bleu noir|Mylène Farmer|1130566892|f909ac81497faf4cda7fd14e1b3eb0bd|c58d41|dac791|2010|f|
Paris, tu m’as pris dans tes bras|Enrico Macias|3453414|1661f559fa866f993d22ef4888dc0e4a|ac852f|534019|1964|f|
Making Your Mind Up|Bucks Fizz|599530|49967d38304897865022d4373fd962c1|a65746|553532|1981|w|
Itsi bitsi petit bikini|Dalida|3201852111|12c8e661c10b89991143085fe8bcd76a|f6a4d5|90654f|1960|f|t
En cloque|Renaud|3296996|de6e25023d58a99f086d3d1b8a6bb1fc|0f313d|749db1|1983|f|
I Can’t Stop Loving You|Ray Charles|3877701501|2f29ba834fe916c4df810752915e1a3c|ca311d|662e24|1962|w|s
Walk, Don’t Run|The Ventures|3177883|8984be0cde83478d74f9e3cb8a931855|a78979|331e1e|1960|w|
La musique|Star Academy|2186054|cf730021578198686e491e174869301b|d36d4f|c92514|2001|f|
Gigi l’amoroso|Dalida|1582060|8efed3211cae2c6cab91932fade2d836|bd4a31|ee9954|1974|f|p
Oh Lady Mary|David Alexandre Winter|7337202|4bf29cf976cc063acbb6c21de2ebe0c9|ca9a66|774e36|1969|f|
Can We Talk About It|Organiz|127979125|14c591a847d015c5a7e9969d2b40142f|6b6e76|c8c8c8|1999|f|
Focus|KeBlack|3301821091|5911b693cfb4adda3e3944b9f7bddd3b|241e20|715046|2025|f|
Tonton Cristobal|Pierre Perret|3884583931|7309b9ce3df9340a68498adf313dd056|e9b126|5e4e42|1967|f|
Il est mort le soleil|Nicoletta|2694099712|38ad3641a955cb63b39dc121ceebe742|90681a|e8f59d|1967|f|
Perfect|Fairground Attraction|604670|c51faa58f36ecb04fae6ed328938251b|a7566e|bca8ab|1988|w|b
Beau malheur|Emmanuel Moire|66342633|c82507fcb73be53c57b1e875eac39f60|34418f|a48371|2013|f|
The Rockafeller Skank|Fatboy Slim|15686770|3893ecf99ac169ed8587ec2e22ef6b89|ecb83b|836849|1998|w|e
It’s All Right|The Impressions|810701932|13c0a6ee03f2f1ac403e0471aefaeae3|d36b65|42978c|1963|w|
No Stress|Laurent Wolf|1382734172|d726208d12d4fefa1a38d4d9243a3182|3ee9d3|8fa0f4|2008|f|e
Casatschok|Rika Zarai|3549611551|2b876234f4cc552a71ebf81e22dba648|9d5f2b|46474b|1969|f|
Val d’Oseille|Seth Gueko|108704844|1a5a60604cbbb6861541fee9982a7f93|be917f|635247|2013|f|r
Rox et Rouky|Dorothée|6043249|3d0cdec99fdaf6c2b59ad7c1163822f1|1d38e9|da1616|1981|f|a
Sambolera Mayi Son|Khadja Nin|991491|54a7317c2a2be19d1e0b512bd9ede747|e2d1c0|35231a|1996|f|
Un banc, un arbre, une rue|Séverine|71050859|d473c832d7915aede2e1daf61d1792bd|c1791d|73270b|1971|f|
Goldfinger|Shirley Bassey|3276735|6c35e680978ef03b791126ccee26bdf2|a94011|d6b078|1964|w|c
Non Je Ne Veux Pas Faire La Guerre|Les Poppys|2150094|e98c271cedb247b6d154ce6c984d9a24|984540|cca48b|1971|f|
Technologic|Daft Punk|14598355|39e2281a0e9f564e73b4f49dfa06f4ab|d4152f|212121|2005|w|e
Trop de bla bla|Princess Erika|1375790112|1f9ba4d8e152704c44821c5996b88b8e|dec416|db6754|1990|f|
Mamy Blue|Nicoletta|1124793|4f5172e0b45f16c4b20f456e18d565eb|32312f|706e68|1971|f|
Au café des délices|Patrick Bruel|62824748|c9923624d449e4c0af8993d90147eb83|625152|a5aab2|1999|f|
Jolie môme|Florent Pagny|2391615675|fd264d68413255dd10b308c2a0ee7bf6|bfa38e|262b36|1999|f|
Because (Connecte-toi)|Ocean Drive|4301193|dc5fc88d0c042d03359a8ca263f992a3|c27957|74362c|2010|f|e
R.I.P.R.O|Lacrim|3214774321|bb3b99376f2381188ded7ebdfe393448|1b2b2c|526b6c|2025|f|r
Ain’t No Doubt|Jimmy Nail|781993|3bb67c01bbbdce3f87d94f9c76f03840|8aa2ad|ced8dd|1992|w|
Pray|Take That|12754190|652b113fc723e1531738c5a125f92d37|aeb0b6|6e6c73|1993|w|
Elle, Je Ne Veux Qu’elle|Ringo|1965061707|bb4c2a9d14bb4d9bc3163c98e5121e6c|e5e617|edd1b4|1972|f|
A Million Dreams|Ziv Zaifman, Hugh Jackman et Michelle Williams|569294552|847eb29b44d4295ff06a6a8eed049737|149bcb|175d84|2017|w|c
Babooshka|Kate Bush|2173947627|8bc7e8fcba8430e70d41baae113e5b1c|7a5f38|baa583|1980|w|k
Inch’Allah|Salvatore Adamo|3894235391|ef86db2d52786b218a9eddfd8b287360|54697c|cd9584|1967|f|
Brothers in Arms|Dire Straits|84885595|158d2c0837812bc9c6c41b31b7565c5e|9fbfe6|553a3c|1985|w|
C’est ma chanson|Petula Clark|3786026902|69c9dcf7e17329dfae3bd212ab47ab80|c68a5e|674336|1967|w|
Heart|Pet Shop Boys|1912802507|57939be5e72e576765491b2170c6617c|323b2c|eadbc1|1988|w|
Three Times A Lady|Commodores|918065|3c8e66cb596759e815f12848a26c719c|9f9384|5d5345|1978|w|
Sweet About Me|Gabriella Cilmi|2574588|3524dd49c19d1f8b64007e1c78187e8e|e6e0aa|bcae6c|2008|w|
Hush|Deep Purple|4292867|9055b4ae41ff8dbcb52e11307414cb9f|2f6dbc|ab3428|1968|w|k
Devil Gate Drive|Suzi Quatro|1787367257|e101debd99825b7da457245e57c56fc6|cb926d|1f252e|1974|w|k
Mona Lisa|Lio|4081965331|8beb69d41d75b15d7d4cec3a55a26d28|826a64|bab5b1|1982|f|
Mademoiselle Juliette|Alizée|3619797432|1c1f6ed8f3f6037b8e689b2f6749c9f6|12a1b7|71c7cd|2007|f|
L’amour est bleu|Vicky Leandros|781953942|7725a44ef60259a3dfb3640d98b93fd3|e98f1e|f2bb78|1967|f|
Brasilia carnaval|Chocolat’s|2187220|a59506ae8af0eb28ded63872789124d4|e1e818|13bb13|1975|f|
Tout le monde veut devenir un cat|José Germain|3697445192|d4b484cdb01f8d54b545a021c3b9af21|1169aa|c67548|1970|f|a
Mama Weer All Crazee Now|Slade|4184904512|b60d90146c09177870d9d119ff6ef550|9a5126|bc926d|1972|w|k
Fear of the Dark|Iron Maiden|3731970032|e4f6d0b2089f414ab0cde4e196d173b4|3b8edd|275d93|1992|w|k
Mon credo|Mireille Mathieu|3556104411|04a31ed1da98ba76e567ca5365a72145|bd8d89|c8d9e6|1965|f|
La dernière valse|Mireille Mathieu|2005108167|c566802426a5f7a5b36cd9941fc8cfd7|9fbcba|c4304d|1967|f|
Angélique|Christian Vidal|52286491|8aab252fe32c45c588bae366868bca21|e8977e|bd4538|1973|f|
Baila morena|Zucchero|1040863612|aaf9a9cf31cff4983f059dc909cef049|930f16|232323|2001|w|
Les p’tites femmes de Pigalle|Serge Lama|2420720|5f37164725ad5474c1d6acdbf22e294c|5c447b|b8805c|1973|f|
La chanson de Lara|John William|10093626|9322d733656b09225df4ccdab80205e8|b05334|302660|1966|f|
Le feu qui m’attise|Ophélie Winter|881109112|faab48a87a5cb1d42743f8f57b0b2940|a68751|62502d|1996|f|
Les fiancés d’Auvergne|Andre Verchuren|121569504|0f766ea0b9fe565fa952161f1b9490b1|d8201f|cd7841|1961|f|
El Bimbo|Bimbo Jet|676104012|6ec36828d109e8dabbeb2f8a5fc28cad|d81519|1a95e0|1974|f|dt
…Baby One More Time|Britney Spears|1282290462|2d521eaa47dbea4d29ba2d5e8a5d7e59|eec954|3d438c|1999|w|p
Mojo|-M-|64389673|af02e0a7b635946b0837ea0b43198eb2|1260a9|ebd333|2012|f|g
Girls Like You|Maroon 5 et Cardi B|511045842|32e94f2fc473eeaeaad88149074c534d|56e3ee|b6b9ba|2018|w|
Repenti|Renan Luce|2961342|fc9e3d4b549cd512300576b5c9b094a5|2b3235|858d93|2006|f|
Anarchy in the U.K.|Sex Pistols|14639870|4c16500d0180986bbca4d5a5769d8113|f29589|87c669|1976|w|k
Tous les mêmes|Stromae|1910408597|39c45e0873639780e70a412efcb92fd6|b2945a|a6bece|2013|f|
Levels|Avicii|26614701|923abcb155f364027c96b7ae9ad201a2|d9151e|e0e0e0|2012|w|p
Dès que le printemps revient|Hugues Aufray|1570758|a8b6100346d6ece71098fdd94e746b47|dcb69a|756154|1964|f|
Parlez moi de nous|Hélène Ségara|907400|09b88649aec972301a93316c62242056|b18977|593e29|2000|f|
Lady Marmalade|Labelle|1080999|39efed0b51451ce214291c34122e5830|c9715e|eec58f|1975|w|cds
Jolie môme|Léo Ferré|673961032|491dc4f37b2307a47af267eab818e6c3|30a5c3|0f367c|1960|f|
Think of You|Whigfield|1686921027|b2922b022196c9520c0e5b9ea3161bd6|b97c66|d7adae|1995|w|e
The Cup of Life|Ricky Martin|80627608|c275ea6d610b1ff689dbc109408c260e|23211f|b6b5b8|1998|w|
Celui|Colonel Reyel|2406847515|1777201084544ecf4aa9c357d8226ce2|e0e0e0|f49595|2011|f|
Bamboleo|Gipsy Kings|14613554|cc974fa694e4ee6357f7b055a789768d|d57315|59392b|1987|w|lt
Carmen|Stromae|4039470451|c6b809d7df071c2add4118b97cde10ea|b48655|171a2c|2013|f|
Miss camping|Boris|2702379|34da7b43e70eaba610a0200963eb9b44|212178|e0d416|1996|f|e
Smoke on the Water|Deep Purple|14619515|d596a3cb82b9200b0781a02ba4f086bb|7f89aa|463c54|1973|w|
A World Without Love|Peter And Gordon|3169982|2c9a232f097eea73d98ed2b02298f2c2|5b994b|a9bba4|1964|f|
Adios amor|Sheila|687560|a8257862d10cf9f4873a5508c0b5a884|f381a3|7b4039|1967|f|
Johnny, Johnny Come Home|AvAlanche|3368692421|78593f7d542e0bd530032dc6d142c066|3072b3|9db0cd|1989|f|
Est-ce que tu le sais ?|Sylvie Vartan|3803001522|8327e5904a08823bcaace43640cb505e|c87658|7e4933|1961|f|
It’s Five O’Clock|Aphrodite’s Child|95965304|b2da1449813b2d6329375c523c4d5082|9e5c4b|485a96|1969|w|
Tchin tchin|Richard Anthony|3364586|24b03db2eed6760ac1c4d42244d175e4|c97449|133c52|1963|f|t
Un été à la cité|Ministère A.M.E.R.|3134451|2b971edc32720c3ae82424c548ae4194|e2c442|988d3c|1994|f|r
Guantanamera|The Sandpipers|490418252|323fa39743d0aa06cd3d5f8a5526598c|f9eabf|af987f|1966|w|l
New Soul|Yael Naim|67626827|2bf84612b70c1ee31887ab398a6da925|958772|4e4a3d|2007|w|k
Double Barrel|Dave & Ansel Collins|4306856|7a12b4283dfaf5e9cab4a9e5ff295694|e96c3d|8a4129|1971|f|
Le bon dieu s’énervait|Hugues Aufray|13788895|a4d712344f6e403c60c4ff8cd35a7e36|c6d2af|a0836f|1964|f|
Makes Me Wonder|Maroon 5|130688208|87777ae63f52cc19713e7b22c1169a79|e0e0e0|a8a8aa|2007|w|
Ensemble|Cœur de pirate|65802344|a7dc28ca9cb7dd3f49823d9fe38d52c5|786145|322919|2008|f|
Tué Dans La Rue|La Cliqua|65319479|9c0015d3cc3f7f6ce4f903e78d758da2|aeb83f|4092b7|1995|f|r
Petit papa Noël|Romeo|857166402|91e7012bfc3c8826edda377d52ca467c|c67739|6c3f22|1973|f|
Si Je Chante|Sylvie Vartan|3786102532|e9d9d30fddfb018e8a4c729a08a2b0d3|d0a377|82684f|1964|f|
Le papa pingouin|Pigloo|1974886097|e986c1dcbf61fa274a6c273762e8f7f4|dfda75|4392d6|2006|f|a
Une larme aux nuages|Salvatore Adamo|409932042|0545392ac015d63d865c4ce3db85d6ba|eec04e|ac1f11|1967|f|
God Save the Queen|Sex Pistols|1763743027|2f9414c2f5057164195f39f7707ffe34|0d803d|b6a8a8|1977|w|k
Reviens|Hervé Vilard|4159336752|34492a96c7c7c74704dd7b7172c0752c|e9801c|743d20|1980|f|
Love Me Baby|Sheila|415670622|3d51eb53aedb7c9071ce70db8a2864bf|e1661c|debe8b|1977|f|
L’heure de la sortie|Sheila|687696|fe65f730c699deea3c0b893cf05baf5b|d31815|d5895c|1966|f|
Les enfants du Pirée|Dalida|1582029|8efed3211cae2c6cab91932fade2d836|ea7a40|8b392f|1960|f|
Chain Reaction|Diana Ross|15708273|d33303eb64df706dd7216b5c67df5aea|e56145|2c578a|1985|w|s
Macho Man|Village People|1761752787|73bef2323604a0d92447cb824d2b0849|4a599c|a05c47|1978|w|d
Ave Cesaria|Stromae|1616905132|11ba822204e30a50868b0c40cbbfeab0|dcac92|88675f|2013|f|e
Puff, the Magic Dragon|Peter, Paul And Mary|3906906|5cc99ee14823c7ef3bc9115bfbf91d0a|b39488|2e2e35|1963|f|
Roi sans carrosse|Oxmo Puccino|1212824272|1bcfad90cd97b73335dfa237dee5f5b7|b0ab9c|716e63|2012|f|r
Le temps des cathédrales|Bruno Pelletier|226712|f6968c5a9ce61c8543c5d68e7c6e44e9|e9a01f|d12a15|1998|f|
L’effet papillon|Bénabar|13232495|19468fb6b02ef8414da3e9e4f0d67e8a|645a4a|b39e85|2008|f|
Le folklore américain|Sheila|687662|6026bd1eef0136ca3277cdf58f3e3645|f597a4|42bca5|1965|f|
Les Jardins Du Ciel / Nuestro Amor Será un Himno|Jairo|1342591112|04ed1444db35a4daf85646c6ff1661e4|e8671c|f1ab72|1980|f|
Mon coeur d’attache|Enrico Macias|3453417|1661f559fa866f993d22ef4888dc0e4a|ac852f|534019|1965|f|
Trop Belle Pour Rester Seule|Ringo|1965061727|bb4c2a9d14bb4d9bc3163c98e5121e6c|e5e617|edd1b4|1972|f|
Dominique|Sœur Sourire|8558453|82d5474cb47a23cc6be612b6c086260b|e9b791|a28185|1963|f|
Ma rivale|Dis l’heure 2 zouk|1024528062|fc1f492f68d701f4f3375c71d3898fe8|943d21|bbab90|2002|f|
C’est ma fête|Richard Anthony|3364587|24b03db2eed6760ac1c4d42244d175e4|c97449|133c52|1963|f|
Qu’elle est belle|Mireille Mathieu|85795119|691ebc33a2abc9b6b7298637cdccf044|c42136|e2c4b6|1966|f|
Papa chanteur|Jean-Luc Lahaye|14177660|cf2da74dbe4db7e85b637018170712e0|9e866a|a21310|1985|f|
Ta fête|Stromae|1616905102|11ba822204e30a50868b0c40cbbfeab0|deae95|483e49|2014|f|e
J’y pense et puis j’oublie|Claude François|14292239|0559ff51cbae19a00188d831c8b196d1|982a7f|d12f2f|1964|f|
Cheerleader|OMI|96529792|19465692d9cc6800f92b6552e4b349dc|d26c45|e0e0e0|2015|w|e
Pendant les vacances|Sheila|795214|81a344323b7b542e0f360572185bbf5a|c93614|e19b4b|1963|f|
Petite fille de Français moyen|Sheila|5511364|f2c7974d0575f48e67faf134b96ca47e|a62425|f9ecc7|1968|f|
Saturday Night|Whigfield|1768115937|4bbcbb8857a7d87fac65b5978696af3c|e79635|efd8a1|1994|w|e
In the Navy|Village People|1758527487|01e30328affbf3826a123e7265b438c1|15a5d5|1c6881|1979|w|dp
J’attaque du mic|X-Men|87397725|4e4d98b2542a4177562fa46e14afbfd3|d11518|560908|1996|f|r
Roses (Imanbek Remix)|Saint Jhn|2503237821|a55e0ed85d09c0f1e89bcd11356d1f3e|e0e0e0|4f2e2e|2020|w|e
Vieillir avec toi|Florent Pagny|1761569067|9b5433dfd870c811c638cc3a7e5d2f4b|ced4d2|06113c|2013|f|
Toxic|Kaza et Jul|4113318121|ef71aa2687a688ca53f4097dacde7fd7|d66c52|7e3533|2020|f|r
Si tu savais|Larsen|3078481|8e661b8cc83dc5c564933ad6d30728f1|362f2b|8a5e46|2002|f|r
Le petit Gonzales|Dalida|70136541|e76ef5b4615e7e33851842352eb618a2|9f5589|c8bbd7|1962|f|
Super Bass|Nicki Minaj|589730832|89f4347a47338cecb4ebd849d4d3ce9c|d4b1a7|7d5b5b|2011|w|u
Homeless|Marina Kaye|1761624217|63f951f6df29f3f78e8b647bbdb57c08|323232|c1beb9|2015|f|
La leçon de twist|Richard Anthony|659263212|e3126332bd5577e3e43749dd5bd12c53|5f9ccb|db686a|1962|f|`.split('\n').map(l => {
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
  for (let y = 1960; y < 2026; y++) add('y ' + y, 'y', String(y), 'Année ' + y, s => s[3] === y);
}
if (typeof module !== 'undefined') module.exports = { SONGS, THEMES, LIBRARY, YEAR };
