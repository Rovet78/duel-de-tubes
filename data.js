// Top 32 par période, dans l'ordre du classement. Méthode et sources : PLAN.md.
const TOPS = [
{id:'fr-2000',zone:'fr',years:'2000 à 2004',raw:`La musique|Star Academy
The Ketchup Song|Las Ketchup
Ces soirées-là|Yannick
Chihuahua|DJ BoBo
Dragostea din tei|O-Zone
Toutes les femmes de ta vie|L5
Les rois du monde|Roméo et Juliette
Stach Stach|Bratisla Boys
Hey Oh|Tragédie
Femme Like U|K.Maro
Moi… Lolita|Alizée
Seul|Garou
Whenever, Wherever|Shakira
Ma rivale|Dis l’heure 2 zouk
Obsesión|Aventura
Marie|Johnny Hallyday
Daddy DJ|Daddy DJ
L’envie d’aimer|Daniel Lévi
Entre nous|Chimène Badi
Si demain… (Turn Around)|Kareen Antonn et Bonnie Tyler
Aimer|Roméo et Juliette
Up & Down|Les Lofteurs
J’ai demandé à la lune|Indochine
Le Frunkp|Alphonse Brown
Laissez-moi danser|Star Academy 4
I’m Outta Love|Anastacia
It’s Raining Men|Geri Halliwell
Tu trouveras|Natasha St-Pier
Sur un air latino|Lorie
Shut Up|Black Eyed Peas
Can’t Get You Out of My Head|Kylie Minogue
Angela|Saïan Supa Crew`},
{id:'fr-2005',zone:'fr',years:'2005 à 2009',raw:`Pas le temps|Faf Larage
Un monde parfait|Ilona Mitrecey
Double je|Christophe Willem
Tired of Being Sorry|Enrique Iglesias et Nâdiya
Ça m’énerve|Helmut Fritz
Fous ta cagoule|Fatal Bazooka
Axel F|Crazy Frog
Garçon|Koxie
Rayon de soleil|William Baldé
Même pas fatigué !!!|Magic System et Khaled
Marly-Gomont|Kamini
Ma philosophie|Amel Bent
Coup de boule|La Plage
Il avait les mots|Sheryfa Luna
Tatoue-moi|Mikelangelo Loconte
Beggin’|Madcon
T’es pas cap Pinocchio|Pinocchio
Façon Sex|Tribal King
De temps en temps|Grégory Lemarchal
Poker Face|Lady Gaga
Parle à ma main|Fatal Bazooka
San ou (La rivière)|Dezil’
Le papa pingouin|Pigloo
4 mots sur un piano|Patrick Fiori et Jean-Jacques Goldman
No Stress|Laurent Wolf
Takin’ Back My Love|Enrique Iglesias
Popcorn|Crazy Frog
Living on Video|Pakito
Mauvaise foi nocturne|Fatal Bazooka
Hot Summer Night|David Tavaré
J’aimerais tellement|Jena Lee
C’est les vacances|Ilona Mitrecey`},
{id:'fr-2010',zone:'fr',years:'2010 à 2014',raw:`Over the Rainbow|Israel Kamakawiwo’ole
Get Lucky|Daft Punk et Pharrell Williams
Happy|Pharrell Williams
Mignon Mignon|René la Taupe
Ai Se Eu Te Pego|Michel Teló
Waka Waka|Shakira
À nos actes manqués|M. Pokora
Somebody That I Used to Know|Gotye
Blurred Lines|Robin Thicke
Prayer in C|Lilly Wood & The Prick et Robin Schulz
Papaoutai|Stromae
Call Me Maybe|Carly Rae Jepsen
Logobitombo|Moussier Tombola
Alors on danse|Stromae
Chandelier|Sia
Gangnam Style|PSY
Skyfall|Adele
Baby|Justin Bieber
Lonely Lisa|Mylène Farmer
Thrift Shop|Macklemore & Ryan Lewis
Dernière danse|Indila
Oui mais… non|Mylène Farmer
Formidable|Stromae
I Follow Rivers|Lykke Li
Dingue, dingue, dingue|Christophe Maé
Celui|Colonel Reyel
Stolen Dance|Milky Chance
Wake Me Up|Avicii
Chérie Coco|Magic System
Sur ma route|Black M
One Day / Reckoning Song|Asaf Avidan
Video Games|Lana Del Rey`},
{id:'fr-2015',zone:'fr',years:'2015 à 2019',raw:`Shape of You|Ed Sheeran
Cheap Thrills|Sia et Sean Paul
Cheerleader|OMI
Mafiosa|Lartiste et Caroliina
Old Town Road|Lil Nas X
Lean On|Major Lazer, DJ Snake et MØ
Despacito|Luis Fonsi et Daddy Yankee
One Dance|Drake
La même|Maître Gims et Vianney
Au DD|PNL
Réseaux|Niska
This Girl|Kungs
Uptown Funk|Mark Ronson et Bruno Mars
Désaccordé|Vald
Balance ton quoi|Angèle
Macarena|Damso
Take Me to Church|Hozier
Faded|Alan Walker
Djadja|Aya Nakamura
Médicament|Niska et Booba
Mwaka Moon|Kalash et Damso
Homeless|Marina Kaye
Stressed Out|Twenty One Pilots
Chocolat|Lartiste et Awa Imani
Bob Marley|Dadju
Maman ne le sait pas|Ninho et Niska
Goodbye|Feder et Lyse
Hymn for the Weekend|Coldplay
God’s Plan|Drake
Pookie|Aya Nakamura
Ramenez la coupe à la maison|Vegedream
Avenir|Louane`},
{id:'fr-2020',zone:'fr',years:'2020 à 2024',raw:`La kiffance|Naps
Tout va bien|Alonzo, Ninho et Naps
Flowers|Miley Cyrus
Bande organisée|13 Organisé
Spider|Gims et Dystinct
Calm Down|Rema
Petit génie|Jungeli
Blinding Lights|The Weeknd
Bolide allemand|SDM
Petrouchka|Soso Maness
TDB|OBOY
Jefe|Ninho
Meuda|Tiakola
Angela|Hatik
Imagine|Carbonne
Die|Gazo
Dance Monkey|Tones and I
Suavemente|Soolking
Jolie|Gaulois
Beautiful Things|Benson Boone
Save Your Tears|The Weeknd
Lettre à une femme|Ninho
Montero (Call Me by Your Name)|Lil Nas X
Sois pas timide|Gims
Casanova|Soolking
As It Was|Harry Styles
Ne reviens pas|Gradur et Heuss l’Enfoiré
Filtré|Timal et Gazo
Ceux qu’on était|Pierre Garnier
Saiyan|Heuss l’Enfoiré et Gazo
Another Love|Tom Odell
Djomb|Bosh`},
{id:'w-2000',zone:'world',years:'2000 à 2004',raw:`Can’t Get You Out of My Head|Kylie Minogue
The Ketchup Song|Las Ketchup
Whenever, Wherever|Shakira
White Flag|Dido
Hero|Enrique Iglesias
This Love|Maroon 5
Dilemma|Nelly et Kelly Rowland
Music|Madonna
Shape of My Heart|Backstreet Boys
Family Affair|Mary J. Blige
Die Another Day|Madonna
Bring Me to Life|Evanescence
Without Me|Eminem
Yeah!|Usher
It Wasn’t Me|Shaggy
Hey Ya!|OutKast
Maria Maria|Santana
The Reason|Hoobastank
Oops!… I Did It Again|Britney Spears
Where Is the Love?|Black Eyed Peas
Crazy in Love|Beyoncé et Jay-Z
Lose Yourself|Eminem
American Pie|Madonna
I’m Real|Jennifer Lopez
Complicated|Avril Lavigne
How You Remind Me|Nickelback
It’s My Life|Bon Jovi
Lady Marmalade|Christina Aguilera, Lil’ Kim, Mýa et Pink
Toxic|Britney Spears
Me Against the Music|Britney Spears et Madonna
The Game of Love|Santana et Michelle Branch
Underneath Your Clothes|Shakira`},
{id:'w-2005',zone:'world',years:'2005 à 2009',raw:`Apologize|Timbaland et OneRepublic
Hips Don’t Lie|Shakira et Wyclef Jean
You’re Beautiful|James Blunt
Hung Up|Madonna
Bleeding Love|Leona Lewis
Poker Face|Lady Gaga
I Gotta Feeling|Black Eyed Peas
No One|Alicia Keys
I’m Yours|Jason Mraz
Crazy|Gnarls Barkley
Umbrella|Rihanna et Jay-Z
Hot n Cold|Katy Perry
Just Dance|Lady Gaga
Viva la Vida|Coldplay
I Kissed a Girl|Katy Perry
4 Minutes|Madonna et Justin Timberlake
Say It Right|Nelly Furtado
Big Girls Don’t Cry|Fergie
Boom Boom Pow|Black Eyed Peas
Bad Day|Daniel Powter
The Sweet Escape|Gwen Stefani et Akon
Boulevard of Broken Dreams|Green Day
Mercy|Duffy
Disturbia|Rihanna
Low|Flo Rida et T-Pain
Don’t Phunk with My Heart|Black Eyed Peas
Bubbly|Colbie Caillat
Makes Me Wonder|Maroon 5
Don’t Stop the Music|Rihanna
Right Round|Flo Rida et Kesha
So What|Pink
The Way I Are|Timbaland et Keri Hilson`},
{id:'w-2010',zone:'world',years:'2010 à 2014',raw:`Happy|Pharrell Williams
Blurred Lines|Robin Thicke
Wake Me Up|Avicii
Somebody That I Used to Know|Gotye et Kimbra
Moves Like Jagger|Maroon 5 et Christina Aguilera
Call Me Maybe|Carly Rae Jepsen
Rolling in the Deep|Adele
Someone Like You|Adele
We Found Love|Rihanna et Calvin Harris
Party Rock Anthem|LMFAO
Get Lucky|Daft Punk et Pharrell Williams
Counting Stars|OneRepublic
Just the Way You Are|Bruno Mars
Thrift Shop|Macklemore & Ryan Lewis
All of Me|John Legend
Locked Out of Heaven|Bruno Mars
California Gurls|Katy Perry et Snoop Dogg
Love the Way You Lie|Eminem et Rihanna
Diamonds|Rihanna
Give Me Everything|Pitbull et Ne-Yo
Just Give Me a Reason|Pink et Nate Ruess
Royals|Lorde
We Are Young|fun.
Firework|Katy Perry
Roar|Katy Perry
Only Girl (In the World)|Rihanna
Payphone|Maroon 5 et Wiz Khalifa
On the Floor|Jennifer Lopez et Pitbull
Sexy and I Know It|LMFAO
Hey, Soul Sister|Train
Tik Tok|Kesha
Set Fire to the Rain|Adele`},
{id:'w-2015',zone:'world',years:'2015 à 2019',raw:`Shape of You|Ed Sheeran
Despacito|Luis Fonsi et Daddy Yankee
Perfect|Ed Sheeran
Uptown Funk|Mark Ronson et Bruno Mars
Old Town Road|Lil Nas X
Hello|Adele
Havana|Camila Cabello et Young Thug
Bad Guy|Billie Eilish
Girls Like You|Maroon 5 et Cardi B
Señorita|Shawn Mendes et Camila Cabello
Closer|The Chainsmokers et Halsey
I Don’t Care|Ed Sheeran et Justin Bieber
Shallow|Lady Gaga et Bradley Cooper
Can’t Stop the Feeling!|Justin Timberlake
Sorry|Justin Bieber
See You Again|Wiz Khalifa et Charlie Puth
Cheerleader|OMI
Cheap Thrills|Sia
One Dance|Drake
Someone You Loved|Lewis Capaldi
Thinking Out Loud|Ed Sheeran
Rockstar|Post Malone et 21 Savage
Happier|Marshmello et Bastille
God’s Plan|Drake
Something Just Like This|The Chainsmokers et Coldplay
Love Me Like You Do|Ellie Goulding
Sunflower|Post Malone et Swae Lee
Sugar|Maroon 5
Lean On|Major Lazer, DJ Snake et MØ
Love Yourself|Justin Bieber
7 Years|Lukas Graham
This Is What You Came For|Calvin Harris et Rihanna`},
{id:'w-2020',zone:'world',years:'2020 à 2025',raw:`Die with a Smile|Lady Gaga et Bruno Mars
Blinding Lights|The Weeknd
Birds of a Feather|Billie Eilish
As It Was|Harry Styles
APT.|Rosé et Bruno Mars
Beautiful Things|Benson Boone
Stay|The Kid Laroi et Justin Bieber
Flowers|Miley Cyrus
Espresso|Sabrina Carpenter
Save Your Tears|The Weeknd
Lose Control|Teddy Swims
Cruel Summer|Taylor Swift
Heat Waves|Glass Animals
Bad Habits|Ed Sheeran
Dance Monkey|Tones and I
A Bar Song (Tipsy)|Shaboozey
Dynamite|BTS
Calm Down|Rema
Ordinary|Alex Warren
Cold Heart|Elton John et Dua Lipa
Golden|Huntr/x
Anti-Hero|Taylor Swift
Don’t Start Now|Dua Lipa
Levitating|Dua Lipa
I’m Good (Blue)|David Guetta et Bebe Rexha
Greedy|Tate McRae
Who|Jimin
Si Antes Te Hubiera Conocido|Karol G
Mood|24kGoldn et Iann Dior
Roses (Imanbek Remix)|Saint Jhn
Unholy|Sam Smith et Kim Petras
Die for You|The Weeknd`}
].map(({raw,...t})=>({...t,name:(t.zone==='fr'?'France ':'Monde ')+t.years,songs:raw.split('\n').map(l=>l.split('|'))}));
// Listes de 64 : assemblées à partir des tops 32 ci-dessus, en alternant les périodes pour garder l'ordre du classement.
const BIG = (() => {
  const by = z => TOPS.filter(t => t.zone === z).map(t => t.songs);
  const mix = tops => { const seen = new Set(), out = []; for (let i = 0; i < 32; i++) for (const l of tops) { const k = l[i].join('|').toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(l[i]); } } return out.slice(0, 64); };
  const fr = by('fr'), w = by('world'), any = TOPS.flatMap(t => t.songs).filter((s, i, a) => a.findIndex(x => x.join('|').toLowerCase() === s.join('|').toLowerCase()) === i);
  const hasard = () => { const a = [...any]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 64); };
  return [
    { id: 'b-mix', name: 'Le grand mélange', songs: hasard() },
    { id: 'b-fr', name: 'France 2000 à 2024', songs: mix(fr) },
    { id: 'b-w', name: 'Monde 2000 à 2025', songs: mix(w) },
    { id: 'b-fr10', name: 'France 2010 à 2019', songs: mix(fr.slice(2, 4)) },
    { id: 'b-w10', name: 'Monde 2010 à 2019', songs: mix(w.slice(2, 4)) },
    { id: 'b-fr00', name: 'France 2000 à 2009', songs: mix(fr.slice(0, 2)) },
    { id: 'b-w00', name: 'Monde 2000 à 2009', songs: mix(w.slice(0, 2)) }
  ].map(l => ({ ...l, zone: 'big' }));
})();
if (typeof module !== 'undefined') module.exports = Object.assign(TOPS, { BIG });
