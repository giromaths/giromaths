/* Questions des quiz de cours 3e. Format : [énoncé, bonne réponse, [3 mauvaises réponses], explication]. {a/b} = fraction.
   3e S11 (arithmétique) a déjà son quiz (quiz-arithmetique.html), pas repris ici. */
module.exports=[
{dir:"01-rappels-relatifs-fractions-pythagore",titre:"Rappels : relatifs, fractions, Pythagore",q:[
["Combien font −8 + 4 ?","−4",["−12","4","12"],"Signes contraires : on soustrait les distances à zéro (8 − 4 = 4) et on garde le signe du nombre qui a la plus grande distance à zéro : −."],
["Combien font 5 − (−3) ?","8",["2","−2","−8"],"Soustraire un nombre revient à ajouter son opposé : 5 − (−3) = 5 + 3 = 8."],
["Combien font (−6) × (−5) ?","30",["−30","11","−11"],"Deux nombres de même signe ont un produit positif : 6 × 5 = 30."],
["Combien font −3 − 5 ?","−8",["8","−2","2"],"La règle des signes ne sert que pour × et ÷ : −3 − 5 = −3 + (−5) = −8."],
["Combien vaut A = −3 + 4 × (−5) ?","−23",["−5","23","−17"],"On fait d’abord la multiplication : 4 × (−5) = −20, puis −3 + (−20) = −23."],
["Combien font {−3/4} − {11/4} ?","{−7/2}",["{−14/8}","{−8/4}","{7/2}"],"Même dénominateur : {−3 − 11/4} = {−14/4}, qui se simplifie par 2 en {−7/2}."],
["Diviser par {2/5} revient à multiplier par…","{5/2}",["{2/5}","{−2/5}","{5/5}"],"Diviser par une fraction non nulle revient à multiplier par son inverse."],
["Quels sont les {2/3} de 45 élèves ?","30 élèves",["15 élèves","90 élèves","67,5 élèves"],"« Prendre les {2/3} de » revient à multiplier : {2/3} × 45 = 2 × 15 = 30."],
["ABC est rectangle en B. Quelle égalité donne le théorème de Pythagore ?","AC² = AB² + BC²",["AB² = AC² + BC²","BC² = AB² + AC²","AC = AB + BC"],"Le carré de l’hypoténuse (le côté opposé à l’angle droit, ici [AC]) est égal à la somme des carrés des deux autres côtés."],
["Un triangle ABC a pour côtés AB = 8 cm, BC = 6 cm et AC = 10 cm. Est-il rectangle ?","Oui, en B, car 10² = 8² + 6²",["Oui, en A, car 10² = 8² + 6²","Non, car 10 ≠ 8 + 6","Non, car 8 + 6 = 14"],"AC² = 100 et AB² + BC² = 64 + 36 = 100 : d’après la réciproque de Pythagore le triangle est rectangle, et l’angle droit est opposé au plus grand côté [AC], donc en B."]
]},
{dir:"02-theoreme-de-thales-1-2-le-theoreme",titre:"Théorème de Thalès (1/2)",q:[
["Quelles conditions faut-il pour appliquer le théorème de Thalès avec les points A, B, C, M, N ?","(BM) et (CN) sécantes en A, et (BC) ∥ (MN)",["(BM) et (CN) parallèles, et (BC) et (MN) sécantes","ABC rectangle en A","AM = AN"],"Les deux droites sécantes se coupent en A et les deux autres droites (BC) et (MN) sont parallèles."],
["Si (BM) et (CN) sont sécantes en A et (BC) ∥ (MN), que dit le théorème de Thalès ?","{AM/AB} = {AN/AC} = {MN/BC}",["{AM/AB} = {AN/AC} = {BC/MN}","{AM/AB} = {AC/AN} = {MN/BC}","{AM/BM} = {AN/CN} = {MN/BC}"],"Les numérateurs sont les côtés d’un même triangle (AMN), les dénominateurs les côtés correspondants de l’autre (ABC)."],
["Dans {AM/AB} = {AN/AC} = {MN/BC}, que sont AM, AN et MN ?","les côtés du triangle AMN",["les côtés du triangle ABC","les trois hauteurs du triangle ABC","les côtés du triangle ABM"],"Les numérateurs sont les côtés d’un même triangle ; les dénominateurs sont les côtés correspondants de l’autre."],
["Si (MN) ∥ (BC), que peut-on dire des quotients {AM/AB}, {AN/AC} et {MN/BC} ?","ils sont égaux",["ils sont tous égaux à 1","leur somme vaut 1","ils sont tous différents"],"C’est le théorème de Thalès. Si les droites ne sont pas parallèles, les quotients ne sont pas tous égaux."],
["Dans une configuration de Thalès, comment sont les triangles AMN et ABC ?","leurs côtés ont des longueurs proportionnelles",["leurs côtés ont les mêmes longueurs","ils ont tous les deux un angle droit","ils ont la même aire"],"Les triangles ont la même forme : l’un est un agrandissement ou une réduction de l’autre."],
["(PR) ∥ (DE), les droites (RE) et (PD) sont sécantes en C, CE = 5 cm, PR = 4 cm et DE = 6 cm. Que vaut CR ?","{10/3} cm (environ 3,33 cm)",["7,5 cm","4,8 cm","3 cm"],"{CR/CE} = {PR/DE} donc CR = {5 × 4/6} = {20/6} = {10/3}."],
["(AB) ∥ (DE), les droites (AE) et (BD) sont sécantes en C (configuration « papillon »), CA = 2 cm, CE = 5 cm et DE = 6 cm. Que vaut AB ?","2,4 cm",["15 cm","3,2 cm","1,2 cm"],"{CA/CE} = {AB/DE} donc AB = {2 × 6/5} = 2,4."],
["(MN) ∥ (BC), A, M, B alignés et A, N, C alignés, AM = 3, AB = 5 et AC = 10. Que vaut AN ?","6",["{50/3}","4","8"],"{AM/AB} = {AN/AC} donc AN = {3 × 10/5} = 6."],
["Dans la configuration « papillon », comment sont placés les points M et N par rapport à A ?","de part et d’autre de A : A est entre B et M, et entre C et N",["du même côté de A que B et C","tous alignés sur une même droite","A est le milieu de [BC]"],"Les droites (BM) et (CN) se coupent en A, qui est entre B et M et entre C et N."],
["On sait que (BM) et (CN) sont sécantes en A et que (BC) ∥ (MN). Pour écrire {AM/AB} = {AN/AC} = {MN/BC}, on écrit « Donc, d’après… »","le théorème de Thalès",["la contraposée du théorème de Thalès","le théorème de Pythagore","la réciproque du théorème de Thalès"],"On utilise le théorème direct : le parallélisme est une donnée et on en déduit une égalité de quotients."]
]},
{dir:"03-calcul-litteral-1-3-developpement",titre:"Calcul littéral : développement",q:[
["Développer 3(2x − 7).","6x − 21",["6x − 7","5x − 4","6x + 21"],"k(a − b) = ka − kb : 3 × 2x − 3 × 7."],
["Développer −(3x − 15).","−3x + 15",["−3x − 15","3x + 15","−3x + 3"],"Le signe − est le facteur −1 : −1 × 3x − (−1) × 15 = −3x + 15."],
["Développer (2x + 1)(3x + 2).","6x² + 7x + 2",["6x² + 2","5x² + 7x + 2","6x² + 5x + 2"],"Double distributivité : 6x² + 4x + 3x + 2 = 6x² + 7x + 2."],
["Développer (x + 4)².","x² + 8x + 16",["x² + 16","x² + 4x + 16","x² + 8x + 8"],"(a + b)² = a² + 2ab + b² avec a = x et b = 4 : x² + 2 × x × 4 + 4²."],
["Développer (3x − 4)².","9x² − 24x + 16",["9x² − 16","9x² − 12x + 16","3x² − 24x + 16"],"(a − b)² = a² − 2ab + b² : (3x)² − 2 × 3x × 4 + 4²."],
["Développer (4x + 3)(4x − 3).","16x² − 9",["16x² + 9","16x² − 24x − 9","8x² − 9"],"(a + b)(a − b) = a² − b² : (4x)² − 3²."],
["Que vaut 99² ? (on peut écrire 99 = 100 − 1)","9 801",["9 701","9 901","9 999"],"(100 − 1)² = 100² − 2 × 100 × 1 + 1² = 10 000 − 200 + 1 = 9 801."],
["Que vaut 97 × 103 ? (on peut écrire (100 − 3)(100 + 3))","9 991",["9 909","10 009","9 997"],"(100 − 3)(100 + 3) = 100² − 3² = 10 000 − 9 = 9 991."],
["Réduire 3x² + 5x − 9x² − 10x + 3.","−6x² − 5x + 3",["6x² − 5x + 3","−6x² + 5x + 3","−6x² − 5x − 3"],"On regroupe les termes de même nature : 3x² − 9x² = −6x² et 5x − 10x = −5x."],
["Que vaut (−5x)² ?","25x²",["−25x²","10x²","−5x²"],"(−5x)² = (−5x) × (−5x) = 25x² : le carré d’un nombre est positif."]
]},
{dir:"04-fonctions-1-3-notions",titre:"Fonctions : notions",q:[
["Que signifie f(3) = 9 ?","9 est l’image de 3 et 3 est un antécédent de 9 par f",["3 est l’image de 9 par f","9 est un antécédent de 3 par f","f est égal à 3 × 9"],"Le nombre de départ est l’antécédent, le nombre d’arrivée est l’image."],
["Combien un nombre a-t-il d’images par une fonction ?","une seule",["deux","autant que d’antécédents","une infinité"],"Une fonction associe à chaque nombre un unique nombre : on dit « l’image » mais « un antécédent »."],
["Quels sont les antécédents de 9 par la fonction carré ?","3 et −3",["3 seulement","81 et −81","il n’y en a pas"],"3² = 9 et (−3)² = 9 : 9 a deux antécédents."],
["Combien le nombre −1 a-t-il d’antécédents par la fonction carré ?","aucun",["un seul : 1","deux : 1 et −1","une infinité"],"Un carré n’est jamais négatif : aucun nombre n’a pour carré −1."],
["f(x) = 2(x − 3) + 5. Quelle est l’image de 5 ?","9",["15","7","5"],"f(5) = 2 × (5 − 3) + 5 = 2 × 2 + 5 = 9."],
["f(x) = 2(x − 3) + 5. Quel est l’antécédent de 19 ?","10",["14","20","8"],"On résout 2(x − 3) + 5 = 19 : 2x − 1 = 19, donc x = 10. Vérification : f(10) = 2 × 7 + 5 = 19."],
["D’après ce tableau de valeurs de la fonction A, quels nombres ont pour image 6 ?<div class='tvw'><table class='tv'><tr><th>x</th><td>1</td><td>1,5</td><td>2</td><td>2,5</td><td>3</td><td>3,5</td><td>4</td></tr><tr><th>A(x)</th><td>4</td><td>5,25</td><td>6</td><td>6,25</td><td>6</td><td>5,25</td><td>4</td></tr></table></div>","2 et 3",["6 et 6,25","2 seulement","1 et 4"],"On cherche 6 sur la 2e ligne (celle des images) : A(2) = 6 et A(3) = 6, donc 2 et 3 sont lus sur la 1re ligne."],
["Sur la représentation graphique d’une fonction, sur quel axe lit-on les antécédents ?","l’axe des abscisses (horizontal)",["l’axe des ordonnées (vertical)","la courbe elle-même","aucun axe"],"Les antécédents se lisent en abscisse, les images en ordonnée."],
["Le point M(2 ; 5) appartient à la courbe de f si et seulement si…","f(2) = 5",["f(5) = 2","f(2) = f(5)","f(7) = 0"],"M(a ; b) appartient à la courbe de f si et seulement si f(a) = b."],
["Voici un tableau de valeurs de la fonction f définie par f(v) = 0,005 v² (distance de freinage en m, v en km/h).<div class='tvw'><table class='tv'><tr><th>v (km/h)</th><td>60</td><td>70</td><td>80</td><td>90</td><td>100</td><td>110</td><td>120</td></tr><tr><th>f(v) (m)</th><td>18</td><td>24,5</td><td>32</td><td>40,5</td><td>50</td><td>60,5</td><td>72</td></tr></table></div>Quelle est l’image de 90 et quel est l’antécédent de 32 ?","40,5 et 80",["80 et 40,5","90 et 32","50 et 100"],"L’antécédent est le nombre de départ (1re ligne), l’image le nombre d’arrivée (2e ligne) : f(90) = 40,5 et f(80) = 32. Vérification : 0,005 × 90² = 40,5."]
]},
{dir:"05-theoreme-de-thales-2-2-reciproque-et-contraposee",titre:"Thalès : réciproque et contraposée",q:[
["A, M, B sont alignés, A, N, C aussi, avec AM = 4, AB = 6, AN = 6 et AC = 8. Les droites (MN) et (BC) sont-elles parallèles ?","Non, car {4/6} ≠ {6/8}",["Oui, car {AM/AB} = {AN/AC}","Oui, car AM + AB = AN + AC","Non, car AM ≠ AN"],"{4/6} = {2/3} et {6/8} = {3/4} ; les produits en croix 2 × 4 = 8 et 3 × 3 = 9 sont différents."],
["Quel résultat utilise-t-on pour démontrer que deux droites ne sont pas parallèles ?","la contraposée du théorème de Thalès",["le théorème de Pythagore","la réciproque du théorème de Thalès","le théorème de Thalès direct"],"Si {AM/AB} ≠ {AN/AC}, alors (MN) et (BC) ne sont pas parallèles."],
["Que faut-il vérifier pour utiliser la réciproque du théorème de Thalès ?","l’égalité {AM/AB} = {AN/AC} et le même ordre des points sur les deux droites",["que ABC soit rectangle","que AM = AN","que les deux quotients soient inférieurs à 1"],"Il faut l’égalité des quotients ET que A, B, M soient alignés dans le même ordre que A, C, N."],
["B ∈ [AM] avec AB = 3 et BM = 5 ; C ∈ [AN] avec AC = 6,75 et CN = 11,25. Que peut-on conclure ?","(BC) ∥ (MN), car {AM/AB} = {8/3} et {AN/AC} = {18/6,75} = {8/3}",["(BC) et (MN) ne sont pas parallèles car AM ≠ AN","(BC) et (MN) ne sont pas parallèles car AB ≠ AC","on ne peut rien conclure sans connaître un angle"],"AM = 3 + 5 = 8 et AN = 6,75 + 11,25 = 18. Les quotients sont égaux et les points sont dans le même ordre : réciproque de Thalès."],
["B ∈ [AM], C ∈ [AN], AB = 2,1, BM = 1, AC = 3,5 et CN = 1,5. Les droites (BC) et (MN) sont-elles parallèles ?","Non, car 2,1 × 5 ≠ 3,1 × 3,5",["Oui, car les produits en croix sont proches","Oui, car 2,1 + 1 = 3,1","Non, car 3,5 + 1,5 = 5"],"AM = 3,1 et AN = 5. {2,1/3,1} et {3,5/5} : 2,1 × 5 = 10,5 alors que 3,1 × 3,5 = 10,85. Les quotients ne sont pas égaux."],
["(BC) ∥ (MN), A, B, M alignés et A, C, N alignés, AB = 4, AM = 7,2 et AC = 6. Que vaut AN ?","10,8",["3,33…","5,4","8,4"],"{AB/AM} = {AC/AN}, donc AN = {6 × 7,2/4} = 10,8."],
["M ∈ [CA], N ∈ [CB] et (MN) ∥ (AB). Quelle égalité est vraie ?","{CM/CA} = {CN/CB} = {MN/AB}",["{CM/CA} = {CN/CB} = {AB/MN}","{CA/CM} = {CN/CB} = {MN/AB}","{CM/CA} = {CB/CN} = {MN/AB}"],"Le point d’intersection C est dans les deux premiers quotients, avec les côtés du petit triangle au numérateur."],
["M ∈ [CA], N ∈ [CB], (MN) ∥ (AB), CM = 4,5, MA = 3 et CN = 3. Que vaut BN ?","2",["5","3","1,5"],"CA = 4,5 + 3 = 7,5 ; {CM/CA} = {CN/CB} donne CB = {3 × 7,5/4,5} = 5 ; BN = CB − CN = 5 − 3 = 2."],
["Avec CM = 4,5 et CA = 7,5, le triangle CMN est une réduction du triangle CAB. Quel est le coefficient ?","0,6",["1,6","{5/3}","0,45"],"{CM/CA} = {4,5/7,5} = 0,6 = {3/5} : c’est un nombre inférieur à 1, donc une réduction."],
["B ∈ [AM], AB = 3 et BM = 5. Que vaut AM ?","8",["2","15","3"],"B est entre A et M : AM = AB + BM = 3 + 5 = 8. C’est la valeur à utiliser dans le quotient {AM/AB}."]
]},
{dir:"06-statistiques-moyenne-etendue-mediane",titre:"Statistiques",q:[
["Dans la série de notes 7 ; 12 ; 13 ; 6 ; 7 ; 17 ; 11 ; 20 ; 9 ; 9 ; 10 ; 9 ; 11 ; 12 ; 14 ; 10 ; 13 ; 10 ; 11 ; 10, quel est l’effectif de la valeur 10 ?","4",["10","20","3"],"La note 10 apparaît 4 fois dans la série."],
["Cette série contient combien de données et combien de valeurs différentes ?","20 données et 10 valeurs différentes",["10 données et 20 valeurs différentes","20 données et 20 valeurs différentes","10 données et 10 valeurs différentes"],"Une donnée est un résultat relevé (une note par élève) ; une valeur est un résultat possible : 6, 7, 9, 10, 11, 12, 13, 14, 17, 20."],
["L’effectif de la valeur 10 est 4 et l’effectif total est 20. Quelle est sa fréquence ?","{4/20} = 0,2 = 20 %",["4 %","40 %","2 %"],"fréquence = effectif ÷ effectif total."],
["Effectifs : 19, 37, 46, 28 selon la tranche horaire. Quel est l’effectif cumulé croissant de la 3e tranche ?","102",["46","56","130"],"19 + 37 + 46 = 102."],
["Que représente le dernier effectif cumulé croissant ?","l’effectif total",["l’effectif de la dernière valeur","la moyenne","la médiane"],"On a cumulé tous les effectifs : 19 + 37 + 46 + 28 = 130 = effectif total."],
["Les 7 salaires sont 760 ; 825 ; 915 ; 990 ; 1 065 ; 1 160 ; 1 296 (en €). Quelle est la moyenne, arrondie à l’unité ?","1 002 €",["990 €","1 296 €","7 011 €"],"La somme est 7 011 et il y a 7 salaires : 7 011 ÷ 7 ≈ 1 002. (990 € est la médiane.)"],
["Dépenses de 25 € (3 jours), 30 € (1 jour), 35 € (4 jours), 40 € (1 jour), 50 € (2 jours), 70 € (3 jours). Quelle est la moyenne par jour ?","42,5 €",["41,7 €","595 €","14 €"],"Moyenne pondérée : (25×3 + 30×1 + 35×4 + 40×1 + 50×2 + 70×3) ÷ 14 = 595 ÷ 14 = 42,5."],
["Quelle est l’étendue d’une série dont la plus petite valeur est 25 et la plus grande 70 ?","45",["95","25","70"],"étendue = plus grande valeur − plus petite valeur = 70 − 25."],
["Quelle est la médiane de 13 ; 16 ; 17 ; 5 ; 4 ; 5 ; 7 ; 59 ; 12 ?","12",["7","16","15,3"],"On range : 4 ; 5 ; 5 ; 7 ; 12 ; 13 ; 16 ; 17 ; 59. Il y a 9 données, la médiane est la 5e : 12."],
["Quelle est la médiane de 13 ; 6 ; 19 ; 7 ; 15 ; 14 ?","13,5",["13","14","12,3"],"On range : 6 ; 7 ; 13 ; 14 ; 15 ; 19. Il y a 6 données : la médiane est entre la 3e et la 4e, soit (13 + 14) ÷ 2 = 13,5."]
]},
{dir:"07-trigonometrie-1-2-cah-soh-toa",titre:"Trigonométrie (1/2)",q:[
["Dans un triangle rectangle, qu’est-ce que l’hypoténuse ?","le côté opposé à l’angle droit",["le côté adjacent à l’angle droit","le plus petit côté","le côté opposé à l’angle considéré"],"L’hypoténuse est opposée à l’angle droit ; c’est le plus grand côté."],
["Dans un triangle rectangle, que vaut le cosinus d’un angle aigu ?","{côté adjacent/hypoténuse}",["{côté opposé/hypoténuse}","{côté opposé/côté adjacent}","{hypoténuse/côté adjacent}"],"CAH : Cosinus = Adjacent ÷ Hypoténuse."],
["Dans un triangle rectangle, que vaut la tangente d’un angle aigu ?","{côté opposé/côté adjacent}",["{côté adjacent/côté opposé}","{côté opposé/hypoténuse}","{hypoténuse/côté adjacent}"],"TOA : Tangente = Opposé ÷ Adjacent."],
["RTL est rectangle en R. Que vaut cos(^{RLT}) ?","{LR/LT}",["{TR/LT}","{TR/LR}","{LT/LR}"],"Pour l’angle L, le côté adjacent est [LR] et l’hypoténuse est [LT]."],
["Pour un angle aigu α, que peut-on dire de cos α ?","il est strictement compris entre 0 et 1",["il est supérieur à 1","il est négatif","il est égal à 1"],"L’hypoténuse est le plus grand côté : le quotient adjacent ÷ hypoténuse est inférieur à 1."],
["Laquelle de ces valeurs ne peut pas être le sinus d’un angle aigu ?","1,3",["0,5","0,99","0,02"],"Le sinus d’un angle aigu est strictement compris entre 0 et 1."],
["Avant d’utiliser cos, sin ou tan avec des angles en degrés, que vérifie-t-on sur la calculatrice ?","qu’elle est en mode degré (D ou DEG)",["qu’elle est en mode radian (R)","qu’elle est en mode statistiques","que la mémoire est vide"],"Un mauvais mode donne des résultats faux."],
["RTL est rectangle en R, ^{RLT} = 43° et RL = 6 cm. Que vaut RT, arrondi au millimètre ?","5,6 cm",["6,4 cm","4,4 cm","4,1 cm"],"RT est le côté opposé à 43° et RL le côté adjacent : tan 43° = {RT/RL}, donc RT = 6 × tan 43° ≈ 5,6."],
["On connaît un angle aigu et le côté adjacent, et on cherche l’hypoténuse. Quelle formule utilise-t-on ?","le cosinus",["le sinus","la tangente","le théorème de Thalès"],"Le cosinus relie le côté adjacent et l’hypoténuse."],
["Que vaut tan 45° ?","1",["0,5","0","45"],"Pour 45°, le côté opposé et le côté adjacent sont égaux : tan 45° = 1 (valeur exacte)."]
]},
{dir:"08-fonctions-2-3-fonctions-lineaires",titre:"Fonctions linéaires",q:[
["Un DVD coûte 3,50 € à la location. Quelle fonction donne le prix de x DVD ?","f(x) = 3,5x",["f(x) = x + 3,5","f(x) = {x/3,5}","f(x) = 3,5x + 1"],"Le prix est proportionnel au nombre de DVD, le coefficient est 3,5."],
["Laquelle de ces fonctions est linéaire ?","x ↦ −5x",["x ↦ 2x²","x ↦ 2x + 3","x ↦ {1/x}"],"Une fonction linéaire s’écrit « un nombre × x »."],
["La fonction x ↦ {−x/7} est linéaire. Quel est son coefficient ?","{−1/7}",["7","−7","{1/7}"],"{−x/7} = {−1/7} × x."],
["f(x) = 7x. Quelle est l’image de −8 ?","−56",["56","−15","8"],"f(−8) = 7 × (−8) = −56."],
["f(x) = 7x. Quel est l’antécédent de −70 ?","−10",["10","−490","490"],"On résout 7x = −70, donc x = {−70/7} = −10."],
["g est linéaire et g(5) = −12. Que vaut g(x) ?","g(x) = {−12/5} x",["g(x) = −60x","g(x) = −7x","g(x) = {12/5} x"],"g(x) = ax et g(5) = 5a = −12, donc a = {−12/5}."],
["Quelle est la représentation graphique d’une fonction linéaire ?","une droite qui passe par l’origine du repère",["une droite qui ne passe jamais par l’origine","une parabole","une courbe quelconque"],"Les points (x ; y) vérifient y = ax : la droite passe par O."],
["Pour f(x) = −1,5x, comment est la droite représentative ?","elle descend (le coefficient est négatif)",["elle monte","elle est verticale","elle ne passe pas par l’origine"],"Si a > 0 la droite monte, si a < 0 elle descend."],
["Diminuer un prix de 15 % revient à le multiplier par…","0,85",["0,15","1,15","15"],"x − {15/100}x = 0,85x."],
["Un article à 80 € baisse de 20 %. Quel est son nouveau prix ?","64 €",["60 €","16 €","96 €"],"Baisser de 20 % revient à multiplier par 0,8 : 80 × 0,8 = 64 €."]
]},
{dir:"09-agrandissement-et-reduction-solides-et-volumes",titre:"Agrandissement et réduction",q:[
["Une figure est transformée avec un rapport k = 0,8. De quoi s’agit-il ?","d’une réduction",["d’un agrandissement","d’une reproduction à l’identique","d’une déformation"],"Si 0 < k < 1 c’est une réduction ; si k > 1, un agrandissement."],
["Lors d’un agrandissement de rapport k, par combien les aires sont-elles multipliées ?","k²",["k","2k","k³"],"Les longueurs sont multipliées par k, les aires par k², les volumes par k³."],
["Lors d’un agrandissement de rapport k, par combien les volumes sont-ils multipliés ?","k³",["k","k²","3k"],"Pour k = 2, un volume est multiplié par 8."],
["Que deviennent les mesures d’angles lors d’un agrandissement ou d’une réduction ?","elles sont conservées",["elles sont multipliées par k","elles sont multipliées par k²","elles sont divisées par k"],"Seules les longueurs changent, les angles restent les mêmes."],
["KI = 3 cm devient K′I′ = 4,5 cm dans un agrandissement. Quel est le rapport k ?","1,5",["{2/3}","7,5","1,35"],"k = {4,5/3} = 1,5."],
["Un cône contient 15 cL de crème glacée. Un mini-cône en est une réduction de rapport 80 %. Quelle est sa contenance ?","76,8 mL",["120 mL","96 mL","7,68 mL"],"V = 0,8³ × 15 = 0,512 × 15 = 7,68 cL, soit 76,8 mL."],
["Une éponge sèche de 100 cm³ gonfle : ses dimensions sont multipliées par {11/10}. Quel est son nouveau volume ?","133,1 cm³",["110 cm³","121 cm³","133 cm³"],"k = 1,1 et V = 1,1³ × 100 = 1,331 × 100 = 133,1 cm³."],
["Les longueurs d’un solide sont multipliées par 3. Par combien son volume est-il multiplié ?","27",["3","9","6"],"3³ = 27."],
["Un salon de 40 m² est représenté sur un plan par un rectangle de 4 cm sur 2,5 cm. Quelle est l’échelle du plan ?","{1/200}",["{1/40 000}","{1/20}","{1/2 000}"],"40 m² = 400 000 cm² et l’aire sur le plan est 10 cm² : k² = {10/400 000} = {1/40 000}, donc k = {1/200}."],
["On réduit une figure avec k = {1/2}. Par combien son aire est-elle multipliée ?","{1/4}",["{1/2}","{1/8}","2"],"Les aires sont multipliées par k² = {1/4}."]
]},
{dir:"10-calcul-litteral-2-3-factorisation-et-equation-produit-nul",titre:"Factorisation et équation produit nul",q:[
["Factoriser une expression, c’est…","l’écrire sous la forme d’un produit",["la développer","l’écrire sous la forme d’une somme","la réduire"],"Factoriser est l’opération inverse de développer : on passe d’une somme à un produit de facteurs."],
["Parmi ces expressions, laquelle est factorisée ?","(x + 2)(x − 5)",["(x + 2) + (x − 5)","(x + 2)(x − 5) + 1","x² − 3x − 10"],"Une expression est factorisée quand la dernière opération à effectuer est une multiplication. Les autres sont des sommes."],
["Quelle est la factorisation de 7x + 21 ?","7(x + 3)",["7(x + 21)","21(x + 7)","7x(1 + 3)"],"7x = 7 × x et 21 = 7 × 3 : le facteur commun est 7, donc 7x + 21 = 7(x + 3)."],
["Quel est le facteur commun de (x + 4)(2x − 1) + (x + 4)(x + 5) ?","(x + 4)",["(2x − 1)","(x + 5)","x"],"La parenthèse (x + 4) apparaît dans les deux termes : on la met en facteur."],
["Quelle est la factorisation de (x + 4)(2x − 1) + (x + 4)(x + 5) ?","(x + 4)(3x + 4)",["(x + 4)(3x + 6)","(x + 4)(x − 6)","(x + 4)(2x + 4)"],"(x + 4)[(2x − 1) + (x + 5)] = (x + 4)(2x − 1 + x + 5) = (x + 4)(3x + 4)."],
["Quelle est la factorisation de x² − 10x + 25 ?","(x − 5)²",["(x + 5)²","(x − 5)(x + 5)","(x − 25)²"],"x² − 10x + 25 = x² − 2 × x × 5 + 5² : c’est a² − 2ab + b² = (a − b)² avec a = x et b = 5."],
["Quelle est la factorisation de 9x² − 16 ?","(3x − 4)(3x + 4)",["(3x − 4)²","(9x − 4)(x + 4)","(3x + 4)²"],"9x² − 16 = (3x)² − 4² : c’est a² − b² = (a − b)(a + b) avec a = 3x et b = 4."],
["Un produit de facteurs est nul si, et seulement si…","l’un au moins de ses facteurs est nul",["tous ses facteurs sont nuls","l’un de ses facteurs est égal à 1","la somme de ses facteurs est nulle"],"C’est la propriété du produit nul : A × B = 0 équivaut à A = 0 ou B = 0."],
["Quelles sont les solutions de (x − 3)(2x + 5) = 0 ?","3 et {−5/2}",["−3 et {5/2}","3 et {5/2}","{−5/2} seulement"],"x − 3 = 0 donne x = 3 ; 2x + 5 = 0 donne 2x = −5, donc x = {−5/2}."],
["Combien de solutions l’équation x² = 5x a-t-elle ?","2 : 0 et 5",["1 : 5","1 : 0","aucune"],"x² − 5x = 0, soit x(x − 5) = 0, donc x = 0 ou x = 5. Diviser par x ferait perdre la solution 0."]
]},
{dir:"14-probabilites-experiences-a-une-ou-deux-epreuves",titre:"Probabilités",q:[
["Quelle condition ne fait PAS partie de la définition d’une expérience aléatoire ?", "le résultat doit être toujours le même", ["on connaît tous les résultats possibles", "le résultat n’est pas prévisible", "elle peut être répétée"], "Une expérience aléatoire a des résultats possibles connus mais un résultat imprévisible : si le résultat était toujours le même, elle ne serait pas aléatoire."],
["On lance un dé cubique. Combien l’univers Ω a-t-il d’issues ?", "6", ["1", "3", "12"], "Ω = {1 ; 2 ; 3 ; 4 ; 5 ; 6} : 6 issues."],
["Quelle est la probabilité d’un événement certain ?", "1", ["0", "0,5", "100"], "Un événement certain se produit toujours : sa probabilité est égale à 1."],
["Un nombre peut-il être la probabilité d’un événement ?", "oui : {3/8}", ["oui : 1,2", "oui : −0,5", "oui : {7/4}"], "Une probabilité est comprise entre 0 et 1 : {3/8} convient ; 1,2, −0,5 et {7/4} sortent de [0 ; 1]."],
["On lance un dé équilibré. Quelle est la probabilité d’obtenir un multiple de 3 ?", "{1/3}", ["{1/6}", "{1/2}", "{3/6}"], "Les multiples de 3 sur le dé sont 3 et 6 : 2 issues favorables sur 6, donc {2/6} = {1/3}."],
["Une roue équilibrée a 8 secteurs : 4 T, 3 M et 1 A. Quelle est la probabilité d’obtenir une consonne (T ou M) ?", "{7/8}", ["{1/8}", "{4/8}", "{3/8}"], "p(T) + p(M) = {4/8} + {3/8} = {7/8}."],
["Si p(A) = {3/12}, que vaut la probabilité de l’événement contraire de A ?", "{3/4}", ["{1/4}", "{9/4}", "{3/12}"], "p(non A) = 1 − {3/12} = {9/12} = {3/4}."],
["Dans un jeu de 32 cartes, « obtenir un roi » et « obtenir un as » sont…", "incompatibles", ["contraires", "égaux", "compatibles"], "Une carte ne peut pas être à la fois un roi et un as : ils sont incompatibles (mais pas contraires)."],
["Dans un arbre, que fait-on pour obtenir la probabilité d’une issue ?", "on multiplie les probabilités le long du chemin", ["on additionne les probabilités le long du chemin", "on prend la plus grande probabilité du chemin", "on prend la dernière branche seulement"], "La probabilité d’une issue est le produit des probabilités rencontrées le long du chemin."],
["Une urne contient 3 boules rouges et 7 bleues. On tire 2 boules en remettant la première. Probabilité de deux boules rouges ?", "{9/100}", ["{3/10}", "{6/90}", "{6/100}"], "{3/10} × {3/10} = {9/100}. Sans remise, on aurait {3/10} × {2/9} = {1/15}."]
]}
];
