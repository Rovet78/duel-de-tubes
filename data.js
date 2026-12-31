// Top 32 par période, dans l'ordre du classement. Méthode et sources : PLAN.md.
const TOPS = [
{id:'fr-2000',zone:'fr',years:'2000 à 2004',raw:`Dernière danse|Kyo
The Ketchup Song|Las Ketchup
Au soleil|Jenifer
Chihuahua|DJ BoBo
Dragostea din tei|O-Zone
Toutes les femmes de ta vie|L5
Les rois du monde|Roméo et Juliette
Sous le vent|Garou et Céline Dion
Hey Oh|Tragédie
Femme Like U|K.Maro
Moi… Lolita|Alizée
Seul|Garou
Whenever, Wherever|Shakira
One More Time|Daft Punk
Obsesión|Aventura
Marie|Johnny Hallyday
Daddy DJ|Daddy DJ
L’envie d’aimer|Daniel Lévi
Entre nous|Chimène Badi
Désolé pour hier soir|Tryo
Manhattan-Kaboul|Renaud et Axelle Red
Elle te rend dingue (Poom Poom Short)|Nuttea
J’ai demandé à la lune|Indochine
En apesanteur|Calogero
Gravé dans la roche|Sniper
I’m Outta Love|Anastacia
It’s Raining Men|Geri Halliwell
Tu trouveras|Natasha St-Pier
Sur un air latino|Lorie
Le vent nous portera|Noir Désir
Can’t Get You Out of My Head|Kylie Minogue
Angela|Saïan Supa Crew`},
{id:'fr-2005',zone:'fr',years:'2005 à 2009',raw:`La boulette|Diam’s
Un monde parfait|Ilona Mitrecey
Double je|Christophe Willem
Confessions nocturnes|Diam’s et Vitaa
Ça m’énerve|Helmut Fritz
Fous ta cagoule|Fatal Bazooka
Axel F|Crazy Frog
Garçon|Koxie
Rayon de soleil|William Baldé
Dis-moi|BB Brunes
Marly-Gomont|Kamini
Ma philosophie|Amel Bent
C’est beau la bourgeoisie|Discobitch
Il avait les mots|Sheryfa Luna
La lettre|Renan Luce
Beggin’|Madcon
On s’attache|Christophe Maé
Façon Sex|Tribal King
Toi + moi|Grégoire
Poker Face|Lady Gaga
Tout le bonheur du monde|Sinsemilia
San ou (La rivière)|Dezil’
Du ferme|La Fouine
4 mots sur un piano|Patrick Fiori et Jean-Jacques Goldman
No Stress|Laurent Wolf
À fleur de toi|Vitaa
Les sardines|Patrick Sébastien
Señorita|Amine
Louxor j’adore|Philippe Katerine
Caravane|Raphaël
J’aimerais tellement|Jena Lee
Je suis un homme|Zazie`},
{id:'fr-2010',zone:'fr',years:'2010 à 2014',raw:`Wati by Night|Sexion d’Assaut
Get Lucky|Daft Punk et Pharrell Williams
Happy|Pharrell Williams
Andalouse|Kendji Girac
Ai Se Eu Te Pego|Michel Teló
Waka Waka|Shakira
La terre est ronde|Orelsan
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
Bella|Maître Gims
Thrift Shop|Macklemore & Ryan Lewis
Dernière danse|Indila
Ma direction|Sexion d’Assaut
Formidable|Stromae
I Follow Rivers|Lykke Li
Magic in the Air|Magic System
Celui|Colonel Reyel
Stolen Dance|Milky Chance
Wake Me Up|Avicii
Chérie Coco|Magic System
Sur ma route|Black M
On se connaît|Youssoupha et Ayna
Cosmo|Soprano`},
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
Sapés comme jamais|Maître Gims et Niska
Mwaka Moon|Kalash et Damso
Homeless|Marina Kaye
Stressed Out|Twenty One Pilots
Chocolat|Lartiste et Awa Imani
Bob Marley|Dadju
En feu|Soprano
Dommage|Bigflo et Oli
Makeba|Jain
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
La quête|Orelsan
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
Say My Name|Destiny’s Child
Obsesión|Aventura
This Love|Maroon 5
Dilemma|Nelly et Kelly Rowland
Music|Madonna
I’m Outta Love|Anastacia
Family Affair|Mary J. Blige
Seven Nation Army|The White Stripes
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
Dragostea din tei|O-Zone
Me gustas tú|Manu Chao
Complicated|Avril Lavigne
How You Remind Me|Nickelback
It’s My Life|Bon Jovi
Lady Marmalade|Christina Aguilera, Lil’ Kim, Mýa et Pink
Toxic|Britney Spears
Fallin’|Alicia Keys
Murder on the Dancefloor|Sophie Ellis-Bextor
Bye Bye Bye|*NSYNC`},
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
Memories|David Guetta et Kid Cudi
Boom Boom Pow|Black Eyed Peas
Bad Day|Daniel Powter
The Sweet Escape|Gwen Stefani et Akon
Boulevard of Broken Dreams|Green Day
Mercy|Duffy
Heavy Cross|Gossip
Low|Flo Rida et T-Pain
American Boy|Estelle
Single Ladies (Put a Ring on It)|Beyoncé
SexyBack|Justin Timberlake
Don’t Stop the Music|Rihanna
Right Round|Flo Rida et Kesha
Beggin’|Madcon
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
Another Love|Tom Odell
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
Watermelon Sugar|Harry Styles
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
