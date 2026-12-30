/* L'archipel : les trois îlots, leurs habitants, la petite histoire et les rêves.
   Chargé après histoires.js, dont il complète les textes. */
const ARCHIPEL={
/* n nom, ou « sur … », R rayon, p forme, et étang, qx ponton, ch chemins, lieux maisons,
   dec gros éléments de décor, lam lampes, tr arbres [type, nombre, sable], obj objets au sol, roc trouvaille des rochers */
ZONES:[
 {n:'Îlot Braise',ou:'sur l\'Îlot Braise',R:29,p:1.1,et:{x:11,z:6,r:3.4},qx:-2,
  ch:[[-2,27,-2,9],[-2,9,-12,9],[-12,9,-12,6],[-2,9,3,-2],[3,-2,10,-2],[10,-2,10,-5]],
  lieux:{cendre:{n:'Cendre',x:-12,z:3},roca:{n:'Rocaille',x:10,z:-8}},
  dec:[[-17,-6],[17,-3],[-13,14],[5,15],[-18,3]],lam:[[-3,7,-10],[11,1.5,6],[-9,3,7]],coul:0xff7a3c,
  tr:[['figue',8],['chene',13],['coco',5,1]],fl:['rouge','ocre'],obj:['obsi','obsi','branche','herbe'],roc:'obsi',vol:{x:-3,z:-17,r:6.8},ton:'#c97a62'},
 {n:'Îlot Givre',ou:'sur l\'Îlot Givre',R:29,p:2.7,et:{x:-8,z:-10,r:5},qx:2,
  ch:[[2,27,2,10],[2,10,-12,9],[-12,9,-12,6],[2,10,10,-3],[10,-3,10,-5]],
  lieux:{celeste:{n:'Céleste',x:10,z:-8},bulle:{n:'Bulle',x:-12,z:3}},
  dec:[[-17,-12],[1,-18],[17,0],[16,-13],[-18,2],[10,13]],lam:[[7,3,-4],[-9,3,7],[-8,1.5,-10]],coul:0x9fdcff,
  tr:[['sapin',19],['baie',8]],fl:['blanc','bleu'],obj:['cristal','cristal','branche'],roc:'cristal',ton:'#cfe6f4'},
 {n:'Îlot Canopée',ou:'sur l\'Îlot Canopée',R:31,p:4.2,et:{x:-8,z:-10,r:4.8},qx:1,
  ch:[[1,29,1,10],[1,10,-12,10],[-12,10,-12,7],[1,10,11,-3],[11,-3,11,-5]],
  lieux:{tico:{n:'Tico',x:11,z:-8},mollo:{n:'Mollo',x:-12,z:4}},
  dec:[[-17,-3],[3,-15],[18,1],[-6,16],[9,13],[17,-14]],lam:[[-15,2,-3],[5,2,-13],[8,2,12]],coul:0x6affd0,
  tr:[['mangue',9],['chene',20],['coco',10,1]],fl:['rose','jaune','rouge','violet'],obj:['orchi','orchi','herbe','branche'],roc:'pierre',ton:'#9fd6bd'}],

VOISINS:[
 {id:'tico',ile:3,n:'Tico',t:'toucan',c:'#24262e',h:'#ffb52e',j:'#4c7bd0',ton:74,fav:'fruit',tic:'cric-crac',q:[['s','#24262e',0,.46,-.42,.28,.14,.6,-.4]],l:["Je répète tout ce que j'entends. Je répète tout ce que j'entends.","Vu d'en haut, ton île ressemble à une tartine beurrée.","J'ai le plus grand bec de l'îlot. C'est aussi le seul.","Une mangue se mange à l'envers. Je ne sais pas pourquoi, mais je le dis avec assurance.","Mollo m'a dit bonjour ce matin. Il avait commencé hier."]},
 {id:'mollo',ile:3,n:'Mollo',t:'paresseux',c:'#a08a6a',h:'#6cbf52',ton:43,fav:'mat',tic:'doucement',q:null,l:["Bon… jour…","Je fais une course. Contre un escargot. On est à égalité.","Pourquoi courir ? Le soir arrive tout seul.","J'ai planté cet arbre. Attends… non. C'est lui qui m'a poussé dessous.","Reste un peu. Le temps passe moins vite quand on le regarde."]},
 {id:'celeste',ile:2,n:'Céleste',t:'manchot',c:'#2b3a5a',h:'#8a5ac0',j:'#f59322',ton:70,fav:'coq',tic:'mon étoile',q:null,l:["Cette nuit, j'ai compté mille deux cents étoiles. Après, j'ai éternué.","Je donne un nom à chaque aurore boréale. Celle d'hier, c'était Micheline.","La glace garde la mémoire. Celle-ci se souvient d'un pique-nique.","Je glisse sur le ventre. C'est plus digne qu'on ne le croit.","Le ciel est un grand village. On ne connaît pas encore tous les voisins."]},
 {id:'bulle',ile:2,n:'Bulle',t:'phoque',c:'#9fb0bd',h:'#f2604c',ton:56,fav:'poisson',tic:'glou',q:[['s','#9fb0bd',0,.36,-.42,.34,.16,.5]],l:["Je tiens ma respiration vingt minutes. Après, j'oublie ce que je voulais dire.","Sous la glace, tout le monde chuchote. C'est très poli.","J'ai jonglé avec un ballon. Puis avec une boule de neige. Puis avec un reproche de Céleste.","L'eau est à zéro degré. Un délice.","Un poisson m'a fait un clin d'œil. Enfin, il n'a pas de paupière. Mais l'intention y était."]},
 {id:'cendre',ile:1,n:'Cendre',t:'salamandre',c:'#e8562c',h:'#33363d',ton:66,fav:'mat',tic:'étincelle',q:[['s','#e8562c',0,.34,-.5,.22,.18,.8,.3],['s','#ffd23f',0,.38,-.6,.12,.12,.2,.3]],l:["Ma forge n'a pas besoin de bois. Elle a un volcan.","J'ai fait tomber mon marteau dans la lave. J'en ai fait un autre. Avec la lave.","Il fait trente-huit degrés à l'ombre. Un petit pull, peut-être ?","L'obsidienne coupe mieux que mes blagues.","Le volcan a ronflé cette nuit. Rocaille aussi. Je n'ai pas su les départager."]},
 {id:'roca',ile:1,n:'Rocaille',t:'tortue',c:'#7f9a5a',h:'#8a5a38',ton:40,fav:'fleur',tic:'petit',q:[['s','#5a4a44',0,.68,-.3,.86,.94,.6],['s','#ff8a3c',-.16,.86,-.56,.12,.3,.1,0,0,.5],['s','#ff8a3c',.16,.66,-.58,.1,.34,.1,0,0,-.4],['s','#ff8a3c',0,.46,-.56,.3,.08,.1]],l:["J'ai connu ce volcan quand il n'était qu'un trou qui fume.","Cent quarante-deux ans. Je les porte bien. Je porte tout, d'ailleurs.","La patience, petit, c'est de l'audace qui a de bonnes chaussures.","On me demande si ma maison est lourde. Je réponds qu'elle est bien rangée.","Les flammes dansent, la pierre écoute. Il faut des deux pour faire une île."]}],

MARIN:{id:'gasp',n:'Gaspard',t:'morse',c:'#9a7058',h:'#28477a',ton:45,fixe:true,q:null},

GARAGISTE:{id:'boulon',n:'Boulon',t:'castor',c:'#8a5236',h:'#28477a',ton:50,fixe:true,q:[['s','#4a2f22',0,.36,-.58,.46,.1,.72,-.35]]},
COIFFEUSE:{id:'frise',n:'Frisette',t:'caniche',c:'#f6cfdc',h:'#8a5ac0',ton:75,fixe:true,q:[['s','#ffffff',0,.62,-.4,.26,.26,.26]]},

/* vacanciers de passage */
PRENOMS:['Odette','Gaston','Lili','Basile','Capucine','Marius','Paulette','Oscar','Zoé','Firmin','Nana','Achille','Prune','Hector','Rosalie','Jules','Colette','Balthazar'],
VACANCES:["On est en vacances ! J'ai déjà oublié quel jour on est, et c'est délicieux.","Vous vivez ici toute l'année ? Et le bureau ne vous manque pas ? Moi non plus.","J'ai pris quarante-sept photos du grand mimosa. Il est bien sur deux.","Ma valise est restée au port. Je vis avec une brosse à dents et un maillot. Je n'ai jamais été aussi heureux.","Le marin nous a chanté une chanson. Toute la traversée. La même.","Il y a une bonne adresse pour goûter, dans le coin ?","Je voulais une semaine au calme. J'ai trouvé un blaireau, un morse et une tortue philosophe. C'est mieux.","J'écris une carte postale à ma sœur. « Il fait beau. » Je ne sais pas quoi ajouter, tout est dedans.","On m'a dit que les poissons-globes étaient timides. On m'a menti.","Je repars demain. Je dis ça depuis trois jours."],
MERCI:["Mmh, exactement ce que je voulais !","Merci ! Je le dirai à tout le monde.","Quel service ! Et quel parfum !","Je reviendrai. Peut-être même tout à l'heure.","C'est encore plus joli de près !"],
DECU:["Oh… Ce n'est pas ce que j'avais demandé. Mais bon, va pour ça.","Ah. Bon. On va dire que c'est une surprise."],
CHAPITRES:{
 boulon:[
  ['Le premier tour de roue',["Chez moi, tout le monde construit des barrages. Mon père, ma mère, mes onze frères. Très beaux barrages.","Moi, un jour, j'ai trouvé une roue dans la rivière. Une seule. Je l'ai regardée tourner jusqu'au soir. J'ai su que je ne ferais jamais de barrage."]],
  ['La grande route',["La route qui fait le tour de l'île, c'est moi. Six mois de pelle. Barnabé m'apportait des sandwichs et des critiques.","Il disait : « Une route qui revient au point de départ, à quoi ça sert ? » Je lui ai répondu : « Justement. À rentrer chez soi. »"]],
  ['Onze frères',["Mes frères sont venus dimanche. Les onze. J'avais préparé onze vélos, tous de la même taille. Erreur de débutant.","Ils ont fait le tour de l'île en criant, {moi}. Le soir, mon père a touché le guidon et il a dit : « C'est du bon travail. » C'est aussi long à construire qu'un barrage, une phrase comme ça."]]],
 frise:[
  ['Ciseaux d\'or',["Assieds-toi, assieds-toi ! Frisette, coiffeuse, coloriste et bavarde diplômée.","J'ai coiffé trois générations de moutons. Quand on sait faire un mouton, mon trésor, on sait tout faire."]],
  ['La mèche ratée',["Mon premier client, je lui ai fait un trou. Là, sur le côté. J'avais huit ans, c'était mon père.","Il l'a gardé un mois. Il disait à tout le monde : « C'est ma fille qui m'a coiffé. » Avec le trou bien en avant."]],
  ['Devant le miroir',["Les gens croient qu'ils viennent changer de tête. Ils viennent surtout qu'on les regarde cinq minutes sans leur demander d'aller plus vite.","Alors je regarde. Et je te le dis, {moi} : tu étais déjà très bien en entrant."]]],
 gasp:[
  ['Le passeur',["J'ai transporté de tout dans cette barque : des lettres, des chèvres, un piano. Le piano ramait mieux que les chèvres.","Je ne vais jamais loin. Je préfère les petites traversées : on a juste le temps de se dire une chose vraie."]],
  ['La place vide',["Tu vois ce banc, à l'avant ? Je le garde libre.","C'était la place de mon frère. Il est parti sur un grand bateau, un vrai, avec des cheminées. Il écrit à chaque Noël. Moi, je garde le banc au sec."]],
  ['Un équipage',["J'ai repeint le banc. En rouge. Avec ton prénom dessous, là où personne ne le voit.","Mon frère a écrit. Il dit qu'une place vide, c'est surtout une place qui attend. Il est malin, mon frère. Il tient ça de moi."]]],
 tico:[
  ['L\'écho',["Tout le monde croit que je répète pour embêter. Pas du tout !","Quand j'étais petit, j'étais le seul oiseau de l'îlot. Alors je répétais ce que je disais, pour que quelqu'un réponde."]],
  ['La voix des autres',["J'ai une collection. Pas des plumes : des voix. Je sais faire la pluie, le bateau de Gaspard et ma grand-mère fâchée.","Il me manque la mienne. Je l'ai tellement prêtée que je ne sais plus où je l'ai mise."]],
  ['Cric-crac',["Écoute ça : cric-crac ! Tu l'as déjà entendu quelque part ? Non ? Moi non plus !","C'est à moi. C'est mon bruit à moi. Mollo l'a répété ce matin. Il m'a répété, MOI ! Tiens, je t'offre ce totem, il a mon bec."]]],
 mollo:[
  ['Avant, je courais',["Tu ne vas pas me croire… J'étais… facteur.","Le plus rapide de la côte. Je courais tellement que je ne lisais jamais les adresses en entier. Un jour, j'ai livré une lettre d'amour au mauvais frère."]],
  ['Le mauvais frère',["Ils se sont mariés, remarque. Avec le mauvais. Ils sont très heureux.","Mais l'autre, le bon… il a attendu longtemps près de la boîte. C'est là que j'ai décidé de ralentir."]],
  ['La bonne adresse',["J'ai retrouvé l'autre frère. Il pêche, il chante, il a trois chats. Il m'a dit : « Quelle lettre ? »","Tout ce temps… Il ne savait même pas. J'ai ri… pendant deux jours. Doucement. Garde ce hamac, il m'a bien porté."]]],
 celeste:[
  ['La carte du ciel',["Je dessine le ciel, mon étoile. Toutes les nuits, sur du papier givré.","Les manchots ne volent pas, on me l'a assez répété. Alors j'ai appris le chemin par cœur, au cas où."]],
  ['L\'étoile qui manque',["Il y a un trou dans ma carte, juste au-dessus de la mer. Une étoile devrait s'y trouver.","Mes collègues disent que je me suis trompée. Une astronome qui se trompe, c'est une rêveuse avec un crayon."]],
  ['Elle était là',["Je l'ai trouvée ! Elle ne brille qu'une minute, quand tout le monde dort. Il fallait juste rester.","On m'a laissé choisir son nom. Je l'ai appelée {moi}, parce que tu étais là quand je doutais. Prends cette sculpture : c'est la même, en glace."]]],
 bulle:[
  ['Le grand plongeon',["Glou ! Pardon. Je remonte tout juste. J'étais champion de plongeon artistique, tu sais.","Mon meilleur numéro : la triple vrille avec sourire. Le jury a pleuré. Il était éclaboussé."]],
  ['Le silence du fond',["Un jour, je suis descendu trop bas. Il n'y avait plus ni haut ni bas. Juste mon cœur, boum, boum.","Je suis remonté grâce à une lumière. Une petite lanterne, au bord du trou. C'était Céleste, qui regardait ses étoiles."]],
  ['La lanterne',["Depuis, j'allume une lanterne chaque soir au bord de la glace. Pour quelqu'un, on ne sait jamais.","Hier, un petit poisson perdu l'a suivie jusqu'au trou. J'étais fier comme une baleine. Tiens, celle-ci est pour ta maison."]]],
 cendre:[
  ['La forge',["Bienvenue à la forge la plus chaude du monde ! Étincelle par-ci, étincelle par-là !","Je fabrique des clous, des cloches et des casseroles. Les casseroles, c'est surtout pour le bruit."]],
  ['Trop chaude',["Je vais te dire un truc idiot. Je n'ai jamais touché de neige. Dès que j'approche, elle s'en va.","Je brûle un peu tout ce que j'aime. Alors je forge : le métal, lui, il ne part pas."]],
  ['Un flocon',["Bulle m'a envoyé un colis. Un flocon, enfermé dans du cristal. Il n'a pas fondu !","Je l'ai tenu dans ma main, {moi}. Dans MA main. J'ai fait cette lampe pour fêter ça. Elle est chaude, mais elle ne brûle personne."]]],
 roca:[
  ['Cent quarante-deux ans',["Assieds-toi, petit. Les histoires longues demandent des genoux confortables.","Je suis arrivée ici sur une vague. Le volcan toussait encore. Je lui ai chanté une berceuse, et il s'est rendormi."]],
  ['La berceuse',["Je la chante toujours, le soir. Je suis la seule à la connaître.","Si un jour je l'oublie, qui endormira la montagne ? C'est une grosse question pour une petite voix."]],
  ['La relève',["Cendre a tout entendu. Elle écoutait derrière la porte de sa forge depuis des années.","Elle la chante faux. Très faux. Mais la montagne a souri, je l'ai vue. Je peux vieillir tranquille. Prends cette lanterne, petit."]]]},

SCENES:[
 {id:'echo',t:'Bonjour, bonjour',a:'tico',b:'mollo',l:["a|Bonjour, Mollo !","b|Bon…","a|Bon quoi ? Bon matin ? Bon appétit ? Bonbon ?","b|…jour.","a|Tu vois, moi je répète tout, et toi tu ne finis rien. On devrait se mettre ensemble."]},
 {id:'silence',t:'Le jeu du silence',a:'mollo',b:'tico',si:['echo'],l:["a|On joue… au silence ?","b|Facile ! Je suis très fort ! Je ne dis plus rien ! Rien du tout ! Regarde, je me tais !","a|…","b|…","b|Mollo ? J'entends un drôle de bruit. Cric-crac. Ça vient d'où ?","a|De toi. C'est ton bec, quand tu réfléchis. C'est joli."]},
 {id:'lanterne2',t:'La lumière au bord du trou',a:'celeste',b:'bulle',l:["a|Bulle, tu as encore laissé une lanterne allumée. Elle gêne mes étoiles !","b|C'est pour ceux qui remontent.","a|Qui remontent d'où ?","b|De tout en bas. Un soir, c'était la tienne, de lanterne. Tu ne l'as jamais su.","a|…Laisse-la. Je regarderai de l'autre côté."]},
 {id:'constel',t:'Le nom d\'une étoile',a:'bulle',b:'celeste',si:['lanterne2'],l:["a|Pourquoi tu restes toutes les nuits, si personne ne te croit ?","b|Parce qu'une étoile ne sait pas que les autres sont partis se coucher.","a|Je reste avec toi. Je ne vois rien, j'ai de l'eau dans les yeux, mais je reste.","b|Ça aide beaucoup, tu sais."]},
 {id:'faux',t:'Fausse note',a:'cendre',b:'roca',l:["a|Rocaille ! Cette chanson, le soir… c'est toi ?","b|Tu l'entends donc ?","a|Tout le monde l'entend. Même le volcan bat la mesure.","b|Le volcan ne bat pas la mesure, petite. Il digère."]},
 {id:'berceuse',t:'Apprendre la berceuse',a:'roca',b:'cendre',si:['faux'],l:["a|Encore une fois. Plus doucement.","b|LAAA LA LAAA !","a|Doucement, j'ai dit. On endort une montagne, on ne la réveille pas.","b|la… la… laaa…","a|Voilà. C'est faux. C'est parfait."]}],

/* La petite histoire facultative. dem : ce qu'il faut apporter. */
TITRE_QUETE:'La carte de Joséphine',
QUETE:[
 {qui:'gasp',il:0,but:'Va voir le marin, au ponton du sud',dem:{k:'bois',n:5},
  l:["Ohé ! Gaspard, passeur de père en fils. Il y a trois îlots au large, et personne pour y aller. Tu as une tête à aimer les bateaux.","J'ai trouvé ça, coincé sous ma coque : un coin de vieille carte. Il est signé « Joséphine ». Le reste a été déchiré en trois.","Ma barque prend l'eau. Apporte-moi 5 morceaux de bois, et je t'emmène chercher la suite !"],
  attend:"Il me faut 5 morceaux de bois pour réparer la barque. Une hache et un arbre, et le tour est joué !",
  ok:["Du beau bois, ça ! Toc, toc, toc… Voilà. Elle flotte. Presque droite.","Le premier îlot, c'est la Canopée. Demande Tico, l'oiseau qui parle trop. Il ramasse tout ce qui traîne."]},
 {qui:'tico',il:3,but:'Prends le bateau pour l\'Îlot Canopée et parle à Tico',dem:{k:'mangue',n:3},
  l:["Une carte ? Une carte ! J'en ai un bout, j'en ai un bout ! Il me sert de rideau.","Je te l'échange contre 3 mangues. J'adore ça, mais avec ce bec, je les fais toutes tomber à l'eau."],
  attend:"3 mangues, 3 mangues, 3 mangues ! Secoue les arbres de l'îlot !",
  ok:["Miam ! Cric-crac ! Voilà ton bout de carte. Il y a une tache, c'est du jus.","On y voit un dessin de flocon. Montre-le à Gaspard !"]},
 {qui:'gasp',but:'Montre le premier morceau à Gaspard',
  l:["Un flocon… C'est l'Îlot Givre, ça. J'y vais peu, ma moustache gèle.","Mets un pull et cherche Bulle. Il plonge partout, il a forcément vu quelque chose."]},
 {qui:'bulle',il:2,but:'Va sur l\'Îlot Givre et parle à Bulle',dem:{k:'omble',n:1},
  l:["Un bout de papier ? Glou ! Oui ! Il est dans une bouteille, au fond de l'étang.","Je veux bien plonger, mais pas le ventre vide. Pêche-moi un omble arctique, il y en a dans l'étang gelé."],
  attend:"Un omble arctique, s'il te plaît ! L'étang gelé en est plein.",
  ok:["Merveilleux ! Bouge pas. Plouf !","…Voilà la bouteille ! Le papier est sec. Il y a une flamme dessinée dessus. Ça ne me dit rien de frais."]},
 {qui:'gasp',but:'Montre le deuxième morceau à Gaspard',
  l:["Une flamme. L'Îlot Braise, évidemment. J'espérais presque que ce serait un dessin de sandwich.","Rocaille, la vieille tortue, vit là-bas depuis toujours. Si quelqu'un a connu Joséphine, c'est elle."]},
 {qui:'roca',il:1,but:'Va sur l\'Îlot Braise et parle à Rocaille',dem:{k:'obsi',n:3},
  l:["Joséphine… Une oie cendrée, avec un rire de trompette. Elle a dormi chez moi, une nuit de tempête.","Elle m'a confié un papier. Je l'ai scellé dans la pierre. Pour l'ouvrir, il me faut 3 éclats d'obsidienne : frappe les rochers avec ta pelle."],
  attend:"3 éclats d'obsidienne, petit. Les rochers de l'îlot en cachent.",
  ok:["Crac. Voilà. Il a attendu trente ans, il pouvait bien attendre que tu arrives.","Elle disait : « Ce sera pour celui qui prendra le temps de demander à tout le monde. » La carte est complète. Montre-la au vieux canard."]},
 {qui:'anat',il:0,but:'Montre la carte complète à Anatole',
  l:["C'est son écriture. Mille sardines… C'est son écriture.","« À vingt pas du grand arbre, là où le capitaine ne creusera jamais, parce qu'il dira qu'il a mal au dos. » Ha ! Elle me connaissait bien.","Une grande croix rouge, au sud du mimosa. Prends ta pelle, moussaillon. J'ai mal au dos."]},
 {creuse:1,il:0,but:'Creuse sous la grande croix rouge, au sud du mimosa'},
 {qui:'anat',il:0,but:'Raconte ta trouvaille à Anatole',
  l:["La cloche de La Mimosa ! Je la croyais au fond de l'eau. Elle l'a sauvée. Elle l'a cachée pour qu'on la trouve ensemble.","Il y a un mot : « Un bateau n'est jamais perdu tant que quelqu'un sonne la cloche. » …J'ai une poussière dans l'œil. Dans les deux.","Garde-la chez toi, {moi}. Et sonne-la de temps en temps. Qu'elle sache qu'il y a du monde à la maison."]}],

REVES:["Tu as rêvé que Moka ouvrait une boulangerie sous-marine. Les croissants flottaient.","Tu as rêvé d'une vieille voix qui disait : « Les poissons rares se lèvent tôt et se couchent tard. »","Tu as rêvé que tu volais. Tico te corrigeait la posture.","Tu as rêvé d'un orage. Au matin, tu te souviens d'une chose : sous la pluie, ça mord mieux.","Tu as rêvé que Mollo gagnait une course. Tout le monde dormait.","Tu as rêvé d'une aurore boréale qui sentait la mangue.","Tu as rêvé que Biscotte te présentait ses quarante-trois frères et sœurs. Tu as serré quatre-vingt-six pattes.","Tu as rêvé d'un scarabée doré, posé la nuit sur un tronc de la Canopée.","Tu as rêvé que le volcan chantait. Faux, mais avec cœur.","Tu as rêvé d'une fleur rouge et d'une fleur jaune qui se tenaient par la feuille. Au matin, tu penses à l'orange.","Tu as rêvé que ta maison avait des pattes et partait faire les courses.","Tu as rêvé de la mer. Juste de la mer. C'était très bien."]
};
Object.assign(HISTOIRES.CHAPITRES,ARCHIPEL.CHAPITRES);
HISTOIRES.SCENES.push(...ARCHIPEL.SCENES);
HISTOIRES.PAROLES.push("Tu as pris le bateau de Gaspard ? Il chante en ramant. Personne n'ose lui dire.","Il paraît qu'à l'aube et au crépuscule, les poissons rares sont plus curieux.");
