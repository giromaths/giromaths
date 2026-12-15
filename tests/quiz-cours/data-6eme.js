/* Questions des quiz de cours 6e. Format : [énoncé, bonne réponse, [3 mauvaises réponses], explication]. {a/b} = fraction. */
module.exports=[
{dir:"01-nombres-entiers",titre:"Nombres entiers",q:[
["Dans le nombre 4 649, quel est le chiffre des centaines ?","6",["46","4","9"],"Le chiffre des centaines est 6. Le <i>nombre</i> de centaines est 46 : il ne faut pas confondre « chiffre des… » et « nombre de… »."],
["Quel est le nombre de dizaines de 4 875 ?","487",["7","48","4 875"],"4 875 = (487 × 10) + 5 : il y a 487 dizaines. Le chiffre des dizaines, lui, est 7."],
["Comment se lit 7 253 419 680 ?","7 milliards 253 millions 419 mille 680",["7 millions 253 mille 419 680","72 milliards 534 millions 196 mille 80","7 milliards 25 millions 3 419 680"],"On lit les groupes de trois chiffres de gauche à droite en nommant la classe : 7 | 253 | 419 | 680 → milliards, millions, mille, unités."],
["Comment s’écrit « vingt-cinq millions trois cent deux mille dix-sept » en chiffres ?","25 302 017",["25 320 017","25 302 170","25 302 000 017"],"25 millions, 302 mille et 17 unités : 25 | 302 | 017."],
["Pour calculer astucieusement 25 × 17 × 4, on regroupe 25 × 4. Quel est le résultat ?","1 700",["170","17 000","1 070"],"25 × 4 = 100, puis 100 × 17 = 1 700."],
["Quand on multiplie 25 871 par 100, le chiffre des unités devient le chiffre des…","centaines",["dizaines","milliers","dizaines de milliers"],"25 871 × 100 = 2 587 100 : le chiffre 1 devient le chiffre des centaines."],
["Dans 4 × 12 = 48, comment s’appelle 48 ?","le produit",["la somme","la différence","un facteur"],"Dans une multiplication, les nombres multipliés sont les facteurs et le résultat est le produit."],
["Quel calcul est égal à 60 × 19 ?","60 × 20 − 60 × 1",["60 × 20 − 1","60 × 20 + 60 × 1","60 × 18 + 1"],"19 = 20 − 1, donc 60 × 19 = 60 × 20 − 60 × 1 = 1 200 − 60 = 1 140."],
["Quel est un ordre de grandeur de 1 243 + 519 + 198 ?","1 900",["1 000","2 900","19 000"],"On remplace par des nombres proches : 1 200 + 500 + 200 = 1 900 (la somme exacte est 1 960)."],
["Pour poser une addition, comment écrit-on les nombres ?","en alignant les chiffres de même rang (unités sous unités, dizaines sous dizaines…)",["en alignant les chiffres tout à gauche","en commençant par le plus grand chiffre de chaque nombre","dans n’importe quel ordre"],"On aligne les chiffres de même rang, puis on calcule de droite à gauche en notant les retenues."]
]},
{dir:"02-droites-et-cercles",titre:"Droites et cercles",q:[
["Que désigne la notation [AB) ?","la demi-droite d’origine A qui passe par B",["le segment d’extrémités A et B","la droite qui passe par A et B","la demi-droite d’origine B qui passe par A"],"Le crochet est du côté de l’origine : [AB) a pour origine A. (AB) est la droite et [AB] le segment."],
["Que représente AB (sans crochet ni parenthèse) ?","la longueur du segment [AB]",["la droite (AB)","le segment [AB]","la demi-droite [AB)"],"AB, sans rien, est un nombre : la distance entre A et B."],
["Quelle est la bonne définition du milieu I d’un segment [AB] ?","I ∈ [AB] et IA = IB",["I ∈ [AB] et IA = AB","IA + IB = AB","I ∈ (AB) et IA = 2 × IB"],"Il faut deux conditions : être sur le segment et être à la même distance des extrémités."],
["Que signifie (d) ∥ (d′) ?","les droites (d) et (d′) sont parallèles",["les droites (d) et (d′) sont perpendiculaires","les droites (d) et (d′) sont sécantes en un point","les droites (d) et (d′) ont la même longueur"],"∥ se lit « est parallèle à » ; ⊥ se lit « est perpendiculaire à »."],
["Comment se lit J ∈ [IK] ?","le point J appartient au segment [IK]",["le point J est le milieu de [IK]","le point J n’appartient pas au segment [IK]","le segment [IK] appartient au point J"],"∈ se lit « appartient à ». Rien n’indique que J soit le milieu."],
["Un point M appartient au cercle de centre O et de rayon r lorsque…","OM = r",["OM ≤ r","OM > r","OM = 2r"],"Le cercle est formé de tous les points situés exactement à la distance r du centre."],
["Quand le point A appartient-il au disque de centre O et de rayon 2 cm ?","lorsque OA ≤ 2 cm",["lorsque OA > 2 cm","lorsque OA = 4 cm","lorsque OA ≥ 2 cm"],"Le disque contient les points situés à 2 cm ou moins du centre (le cercle fait partie du disque)."],
["Un cercle a un rayon de 2 cm. Quel est son diamètre ?","4 cm",["1 cm","2 cm","8 cm"],"Le diamètre est le double du rayon : 2 × 2 = 4 cm."],
["Qu’est-ce qu’une corde d’un cercle ?","un segment dont les deux extrémités sont des points du cercle",["un segment dont les extrémités sont le centre et un point du cercle","une portion de cercle entre deux points","une droite qui passe par le centre"],"Un segment centre–cercle est un rayon. Une corde qui passe par le centre est un diamètre."],
["Parmi toutes les cordes d’un cercle, laquelle est la plus longue ?","un diamètre",["un rayon","une corde qui ne passe pas par le centre","toutes ont la même longueur"],"Le diamètre est la plus longue corde : MN ≤ EF pour toute corde [MN] et tout diamètre [EF]."]
]},
{dir:"03-nombres-decimaux",titre:"Nombres décimaux",q:[
["On partage une unité en 8 parts égales et on en prend 3. Quelle fraction obtient-on ?","{3/8}",["{8/3}","{5/8}","{3/11}"],"Le dénominateur dit en combien de parts l’unité est partagée (8), le numérateur combien on en prend (3)."],
["La fraction {7/4} est…","supérieure à 1",["inférieure à 1","égale à 1","impossible à comparer à 1"],"Le numérateur 7 est supérieur au dénominateur 4 : on prend plus que l’unité."],
["Pour placer {8/5} sur une demi-droite graduée, il faut…","partager l’unité en 5 et reporter 8 fois cette longueur à partir de 0",["partager l’unité en 8 et reporter 5 fois cette longueur","partager l’unité en 5 et reporter 3 fois cette longueur","partager l’unité en 13 parts"],"{8/5} = 1 + {3/5} : le point est à 3 cinquièmes après la graduation 1."],
["Laquelle de ces fractions est une fraction décimale ?","{7/100}",["{7/3}","{1/7}","{5/6}"],"Une fraction décimale a pour dénominateur 1, 10, 100, 1 000…"],
["Combien font {3/10} + {4/10} ?","{7/10}",["{7/20}","{12/10}","{7/100}"],"Même dénominateur : on additionne les numérateurs et on garde le dénominateur."],
["À quelle fraction est égale {70/100} ?","{7/10}",["{7/100}","{70/10}","{7/1000}"],"70 centièmes = 7 dixièmes : {70/100} = {7/10}."],
["La fraction {272/100} est égale à…","2 unités, 7 dixièmes et 2 centièmes",["27 unités et 2 dixièmes","2 unités, 2 dixièmes et 7 centièmes","272 unités"],"{272/100} = 2 + {7/10} + {2/100} = 2,72."],
["Comment s’écrit 7,23 sous forme de fraction décimale ?","{723/100}",["{723/10}","{7/23}","{723/1000}"],"7,23 a deux chiffres après la virgule : le dénominateur est 100."],
["À quel nombre décimal est égal 6 % ?","0,06",["0,6","0,006","6"],"6 % = {6/100} = 6 centièmes = 0,06."],
["Quelle est la partie décimale de 694,81 ?","{81/100} (soit 0,81)",["{694/100}","{8/10}","81"],"694,81 = 694 + {81/100} : partie entière 694, partie décimale {81/100}."]
]},
{dir:"04-angles",titre:"Les angles",q:[
["Dans la notation ^{AOB} de l’angle, quelle lettre désigne le sommet ?","O (la lettre du milieu)",["A","B","aucune des trois"],"Dans la notation à trois lettres, le sommet est toujours la lettre du milieu."],
["Quelle est l’unité de mesure d’angle utilisée au collège ?","le degré (°)",["le centimètre (cm)","le litre (L)","le gramme (g)"],"Les angles se mesurent en degrés. Un angle droit mesure 90°."],
["Un angle de 115° est…","obtus",["aigu","droit","plat"],"Un angle obtus mesure entre 90° et 180°."],
["Un angle de 180° est…","plat",["droit","nul","aigu"],"Un angle plat mesure 180°, un angle droit 90°, un angle nul 0°."],
["Un angle aigu mesure…","plus de 0° et moins de 90°",["exactement 90°","plus de 90° et moins de 180°","exactement 180°"],"Les valeurs 0°, 90° et 180° sont exclues : 90° est un angle droit."],
["Pour mesurer un angle avec un rapporteur, où place-t-on le centre du rapporteur ?","sur le sommet de l’angle",["au milieu d’un des côtés","sur n’importe quel point d’un côté","à l’extrémité d’un côté"],"Le centre du rapporteur va sur le sommet, et un zéro sur un côté de l’angle."],
["Un zéro du rapporteur est placé sur un côté de l’angle. Où lit-on la mesure ?","sur la graduation qui part de ce zéro",["toujours sur la graduation extérieure","toujours sur la graduation intérieure","sur la graduation qui donne le plus grand nombre"],"Il y a deux graduations : on lit celle qui commence par le zéro choisi."],
["Que dit-on de deux angles qui ont la même ouverture ?","ils sont égaux (même mesure)",["ils sont perpendiculaires","ils sont toujours droits","ils ont le même sommet"],"Deux angles de même ouverture sont égaux ; on les code avec le même symbole."],
["Dans l’angle ^{AOB}, que sont [OA) et [OB) ?","les côtés de l’angle",["les sommets de l’angle","les mesures de l’angle","les diamètres de l’angle"],"Deux demi-droites de même origine forment un angle : l’origine est le sommet, les demi-droites sont les côtés."],
["Comment code-t-on sur une figure deux angles égaux ?","avec le même symbole sur chacun",["avec des symboles différents","on ne code jamais les angles","avec un petit carré"],"Le petit carré est réservé à l’angle droit. Les angles égaux ont le même codage."]
]},
{dir:"05-comparer-additionner-et-soustraire-des-nombres-decimaux",titre:"Comparer, additionner, soustraire",q:[
["Quelle comparaison est juste ?","4,57 > 4,507",["4,507 > 4,57","4,57 = 4,507","4,57 < 4,507"],"Mêmes unités, mêmes dixièmes ; aux centièmes 7 > 0. On peut écrire 4,570 > 4,507."],
["Lequel de ces nombres est égal à 23,5 ?","23,50",["23,05","2,35","235"],"On peut ajouter des zéros à la fin de la partie décimale sans changer le nombre."],
["Quel est le rangement dans l’ordre croissant de 0,7 ; 0,67 ; 0,6 ; 0,699 ?","0,6 < 0,67 < 0,699 < 0,7",["0,6 < 0,7 < 0,67 < 0,699","0,7 < 0,699 < 0,67 < 0,6","0,67 < 0,6 < 0,699 < 0,7"],"On compare les dixièmes puis les centièmes : 0,600 < 0,670 < 0,699 < 0,700."],
["Quel est l’encadrement de 6,27 au dixième ?","6,2 < 6,27 < 6,3",["6,3 < 6,27 < 6,4","6,1 < 6,27 < 6,2","6 < 6,27 < 7"],"Au dixième : le dixième juste en dessous (6,2) et le dixième juste au-dessus (6,3). L’encadrement 6 < 6,27 < 7 est à l’unité."],
["Quel est l’arrondi de 3,689 au dixième ?","3,7",["3,6","3,69","3,8"],"Le chiffre des centièmes est 8 (5 ou plus) : on prend la valeur supérieure, 3,7."],
["Quel est l’arrondi de 19,96 au dixième ?","20,0",["19,9","19,10","19,0"],"19,96 est tout près de 20 : le chiffre des centièmes est 6, donc on passe à la valeur supérieure, 20,0."],
["Combien font 7,08 + 15,9 ?","22,98",["8,67","22,89","21,98"],"On aligne les virgules : 7,08 + 15,90 = 22,98. Ordre de grandeur : 7 + 16 = 23."],
["Combien font 361,6 − 48,35 ?","313,25",["313,35","312,25","313,15"],"On écrit 361,60 avant de poser : 361,60 − 48,35 = 313,25. Vérification : 313,25 + 48,35 = 361,6."],
["Combien font 2,6 + 7,3 + 0,4 + 2,7 ? (on peut regrouper)","13",["12,9","14","13,1"],"(2,6 + 0,4) + (7,3 + 2,7) = 3 + 10 = 13."],
["Quel est un ordre de grandeur de 49,8 + 20,3 ?","70",["7","700","30"],"50 + 20 = 70. Cela permet de vérifier la virgule du résultat (70,1)."]
]},
{dir:"06-construction-de-triangles-et-proprietes",titre:"Triangles",q:[
["Avec quelles longueurs peut-on construire un triangle (en cm) ?","4 ; 5 et 6",["2 ; 3 et 5","1 ; 2 et 4","2 ; 3,5 et 6"],"Il faut que le plus grand côté soit plus petit que la somme des deux autres : 6 < 4 + 5. Avec 2 ; 3 et 5, on a 5 = 2 + 3 : triangle aplati, les trois points sont alignés."],
["Comment s’appelle le côté opposé à l’angle droit dans un triangle rectangle ?","l’hypoténuse",["la base","le sommet principal","la médiane"],"L’hypoténuse est le plus grand côté d’un triangle rectangle."],
["Dans un triangle, que vaut la somme des mesures des trois angles ?","180°",["90°","360°","100°"],"La somme des angles d’un triangle est toujours égale à 180°."],
["Dans le triangle ABC, ^{A} = 50° et ^{B} = 70°. Combien mesure l’angle ^{C} ?","60°",["120°","70°","50°"],"180° − (50° + 70°) = 180° − 120° = 60°."],
["Peut-on construire un triangle IJK avec ^{I} = 95° et ^{J} = 90° ?","Non : 95° + 90° = 185° dépasse 180°",["Oui : un angle obtus et un angle droit conviennent","Oui : 95° + 90° = 185°, donc le triangle existe","Non : un triangle ne peut pas avoir d’angle obtus"],"La somme de deux angles d’un triangle doit être inférieure à 180°."],
["RST est isocèle en R et l’angle ^{R} mesure 40°. Combien mesure l’angle ^{S} ?","70°",["140°","40°","80°"],"S + T = 180° − 40° = 140° ; les angles à la base sont égaux : 140° ÷ 2 = 70°."],
["Un triangle isocèle a un angle de 100°. Quelles sont les mesures des deux autres angles ?","40° et 40°",["50° et 30°","80° et 80°","100° et 100°"],"100° ne peut pas être un angle à la base (100° + 100° > 180°). Les angles à la base mesurent (180° − 100°) ÷ 2 = 40°."],
["Combien mesure chaque angle d’un triangle équilatéral ?","60°",["90°","45°","180°"],"180° ÷ 3 = 60° : les trois angles sont égaux."],
["EFG est rectangle en E et l’angle ^{F} mesure 32°. Combien mesure l’angle ^{G} ?","58°",["148°","32°","68°"],"Les deux angles aigus d’un triangle rectangle ont pour somme 90° : 90° − 32° = 58°."],
["Quelles sont les mesures des angles d’un triangle rectangle isocèle ?","90° ; 45° et 45°",["90° ; 60° et 30°","60° ; 60° et 60°","90° ; 40° et 50°"],"L’angle droit mesure 90° et les deux autres sont égaux : 90° ÷ 2 = 45°."]
]},
{dir:"07-multiplier-des-nombres-decimaux-problemes",titre:"Multiplier des décimaux",q:[
["Dans 3 × 4,2 = 12,6, comment s’appelle 12,6 ?","le produit",["la somme","la différence","un facteur"],"Les nombres multipliés sont les facteurs ; le résultat est le produit."],
["Combien font 3,2 × 4 ?","12,8",["128","1,28","12,08"],"32 × 4 = 128 sans la virgule ; 3,2 × 4 est proche de 3 × 4 = 12, donc 12,8."],
["Combien font 0,3 × 7 ?","2,1",["21","0,21","0,37"],"3 × 7 = 21 ; 0,3 est un dixième de 3, donc 0,3 × 7 = 2,1."],
["Combien font 21,783 × 100 ?","2 178,3",["217,83","21 783","2,1783"],"Multiplier par 100 décale les chiffres de deux rangs vers la gauche."],
["Multiplier un nombre par 0,1 revient à le…","diviser par 10",["multiplier par 10","diviser par 100","multiplier par 0,01"],"Par exemple 32,4 × 0,1 = 3,24."],
["Quand on multiplie un nombre positif non nul par 0,5, le résultat est…","plus petit que ce nombre",["plus grand que ce nombre","égal à ce nombre","toujours un nombre entier"],"Multiplier par un nombre inférieur à 1 diminue : 8 × 0,5 = 4."],
["Combien font 34,7 × 2,6 ?","90,22",["902,2","9,022","90,2"],"347 × 26 = 9 022 ; il y a 1 + 1 = 2 chiffres après la virgule : 90,22. Ordre de grandeur : 30 × 3 = 90."],
["Combien font 8,4 × 0,25 ?","2,1",["21","0,21","2,01"],"84 × 25 = 2 100 ; 1 + 2 = 3 chiffres après la virgule : 2,100 = 2,1. Ordre de grandeur : 8 × 0,25 = 2."],
["Combien font 25 × 34 × 4 ? (on regroupe un joli couple)","3 400",["340","34 000","3 004"],"25 × 4 = 100, puis 100 × 34 = 3 400."],
["Emma achète 3 cahiers à 1,95 € et 4 stylos à 1,20 € et paie avec 20 €. Combien lui rend-on ?","9,35 €",["10,65 €","9,65 €","8,35 €"],"3 × 1,95 = 5,85 ; 4 × 1,20 = 4,80 ; dépense : 10,65 € ; monnaie : 20 − 10,65 = 9,35 €."]
]},
{dir:"08-raisonner-avec-des-droites-et-des-mediatrices",titre:"Médiatrice",q:[
["(d₁) ⊥ (d₃) et (d₂) ⊥ (d₃). Que peut-on en déduire ?","(d₁) ∥ (d₂)",["(d₁) ⊥ (d₂)","(d₁) et (d₂) sont confondues","on ne peut rien dire"],"Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles entre elles."],
["(d₁) ∥ (d₂) et (d₃) ⊥ (d₁). Que peut-on en déduire ?","(d₃) ⊥ (d₂)",["(d₃) ∥ (d₂)","(d₁) ⊥ (d₂)","on ne peut rien dire"],"Si deux droites sont parallèles et si une troisième est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre."],
["(d₁) ∥ (d₃) et (d₂) ∥ (d₃). Que peut-on en déduire ?","(d₁) ∥ (d₂)",["(d₁) ⊥ (d₂)","(d₁) ⊥ (d₃)","(d₁) et (d₂) sont sécantes"],"Si deux droites sont parallèles à une même droite, alors elles sont parallèles entre elles."],
["Qu’est-ce que la médiatrice d’un segment ?","la droite perpendiculaire au segment qui passe par son milieu",["la droite parallèle au segment qui passe par son milieu","la droite perpendiculaire au segment qui passe par une extrémité","le segment qui joint les milieux de deux côtés"],"Elle est perpendiculaire au segment ET passe par son milieu."],
["Pour construire la médiatrice de [AB] au compas, on trace deux arcs de même écartement, centrés en A et en B. Cet écartement doit être…","supérieur à la moitié de AB",["inférieur à la moitié de AB","égal à la moitié de AB","quelconque, même très petit"],"Si l’écartement est trop petit, les arcs ne se coupent pas ; s’il est égal à la moitié de AB, ils se touchent seulement au milieu."],
["P appartient à la médiatrice de [AB] et AP = 2 cm. Combien mesure BP ?","2 cm",["4 cm","1 cm","on ne peut pas savoir"],"Tout point de la médiatrice est à égale distance des extrémités : PB = PA = 2 cm."],
["JE = JF = 3 cm. Que peut-on dire du point J ?","J appartient à la médiatrice de [EF]",["J est le milieu de [EF]","J appartient au segment [EF]","J est le centre du segment"],"Un point équidistant de E et F est sur la médiatrice de [EF], mais pas forcément au milieu."],
["AB = 7 cm et I est le milieu de [AB]. Combien mesure AI ?","3,5 cm",["7 cm","14 cm","2 cm"],"AI = AB ÷ 2 = 7 ÷ 2 = 3,5 cm."],
["La médiatrice d’un segment est l’ensemble des points qui sont…","équidistants des extrémités du segment",["alignés avec les extrémités du segment","à une distance fixée de A","du même côté du segment"],"Équidistant veut dire « à la même distance » de A et de B."],
["La médiatrice de [AB] coupe [AB] en son milieu. Quel angle forme-t-elle avec (AB) ?","un angle droit (90°)",["un angle de 45°","un angle de 60°","un angle plat (180°)"],"La médiatrice est perpendiculaire au segment."]
]},
{dir:"09-division-euclidienne",titre:"Division euclidienne",q:[
["Quel est le résultat de la division euclidienne de 637 par 15 ?","quotient 42 et reste 7",["quotient 41 et reste 22","quotient 7 et reste 42","quotient 40 et reste 37"],"637 = (15 × 42) + 7 avec 7 < 15. Dans les autres égalités, le reste n’est pas inférieur au diviseur."],
["75 = (6 × 11) + 9 n’est pas la division euclidienne de 75 par 6. Pourquoi ?","le reste 9 est supérieur au diviseur 6",["le quotient 11 est trop grand","l’égalité est fausse","on ne peut pas diviser 75 par 6"],"L’égalité est vraie (66 + 9 = 75) mais le reste doit être plus petit que le diviseur. Ici, 75 = (6 × 12) + 3."],
["Quel est le quotient de la division euclidienne de 1 642 par 8 ?","205",["25","215","250"],"1 642 = (8 × 205) + 2. Attention au zéro dans le quotient : 8 × 25 = 200 est bien trop petit."],
["On distribue équitablement 52 cartes entre 6 joueurs. Combien de cartes reçoit chaque joueur ?","8",["9","6","4"],"52 = (6 × 8) + 4 : chaque joueur reçoit 8 cartes, il en reste 4."],
["On range 52 œufs dans des boîtes de 6 œufs. Combien de boîtes faut-il pour ranger tous les œufs ?","9",["8","10","6"],"52 = (6 × 8) + 4 : 8 boîtes pleines et 4 œufs restants, qui demandent une 9e boîte."],
["230 élèves prennent des cars de 52 places. Combien de cars faut-il réserver ?","5",["4","6","22"],"230 = (52 × 4) + 22 : 4 cars pleins, et les 22 autres élèves ont besoin d’un car de plus."],
["Puisque 126 = 9 × 14, que peut-on affirmer ?","126 est un multiple de 9 et 9 est un diviseur de 126",["9 est un multiple de 126","126 est un diviseur de 9","9 est divisible par 126"],"Le reste est nul : 126 est divisible par 9, multiple de 9, et 9 divise 126."],
["Quels sont tous les diviseurs de 36 ?","1 ; 2 ; 3 ; 4 ; 6 ; 9 ; 12 ; 18 ; 36",["1 ; 2 ; 3 ; 4 ; 6 ; 12 ; 18 ; 36","1 ; 2 ; 3 ; 4 ; 6 ; 8 ; 9 ; 12 ; 18 ; 36","2 ; 3 ; 4 ; 6 ; 9 ; 12 ; 18"],"36 = 1 × 36 = 2 × 18 = 3 × 12 = 4 × 9 = 6 × 6. Le nombre 1 et 36 lui-même sont toujours des diviseurs."],
["Lequel de ces nombres est divisible par 9 ?","5 958",["2 571","7 285","3 418"],"5 + 9 + 5 + 8 = 27, divisible par 9. Les autres sommes de chiffres valent 15, 22 et 16."],
["Que peut-on dire du nombre 0 ?","c’est un multiple de tous les nombres entiers",["il n’est multiple d’aucun nombre","il n’est pas divisible par 1","c’est un diviseur de tous les entiers"],"n × 0 = 0 pour tout nombre n : 0 est un multiple de tous les entiers. Par contre, on ne divise jamais par 0."]
]}
];
