/* « Mes cours » : les leçons vues en classe depuis septembre, résumées et faciles à retrouver.
   Écrit d'après le programme de 3e et les fiches de révision : ne pas copier ici les documents des professeurs, ce dépôt est public.
   L(matière, titre, dates dans le cahier de textes, chapitre d'exercices ou "", mots pour la recherche, [l'essentiel], [par cœur]) */
window.COURS=[];
function L(mat,titre,quand,chap,mots,essentiel,coeur){window.COURS.push({id:"l"+window.COURS.length,mat,titre,quand,chap,mots,essentiel,coeur:coeur||[]})}

/* ---------- MATHS ---------- */
L("Maths","Relatifs, fractions et priorités","du 3 au 14 septembre","m01","nombres négatifs calcul numérique addition multiplication division inverse",
 ["Additionner deux relatifs : même signe, on ajoute et on garde le signe ; signes contraires, on soustrait et on prend le signe du plus grand sans son signe.","Multiplier ou diviser : même signe donne plus, signes contraires donnent moins.","Additionner des fractions : il faut le même dénominateur. 2/3 + 5/6 = 4/6 + 5/6 = 9/6 = 3/2.","Multiplier : haut × haut, bas × bas. Diviser : multiplier par l'inverse.","Priorités : parenthèses, puis × et ÷, puis + et −."],
 ["Diviser par a/b, c'est multiplier par b/a"]);
L("Maths","Agrandissement et réduction","du 10 au 17 septembre","m02","coefficient k longueurs aires volumes angles échelle",
 ["On multiplie toutes les longueurs par le même nombre k.","k plus grand que 1 : agrandissement. k entre 0 et 1 : réduction.","Les angles ne changent pas.","Exemple : k = 3. Les longueurs sont × 3, les aires × 9, les volumes × 27."],
 ["Longueurs × k · aires × k² · volumes × k³"]);
L("Maths","Statistiques","du 17 septembre au 8 octobre","m03","moyenne médiane étendue fréquence effectif série",
 ["Fréquence = effectif ÷ effectif total.","Moyenne = somme de toutes les valeurs ÷ nombre de valeurs.","Médiane : on range les valeurs dans l'ordre ; elle partage la série en deux moitiés.","Étendue = plus grande valeur − plus petite valeur.","La moyenne et la médiane donnent une position, l'étendue donne la dispersion."],
 ["Toujours ranger dans l'ordre avant de chercher la médiane"]);
L("Maths","Calcul littéral","du 1er octobre au 10 novembre","m09","développer réduire factoriser identités remarquables distributivité double x",
 ["Développer : enlever les parenthèses. k(a + b) = ka + kb.","Double distributivité : (a + b)(c + d) = ac + ad + bc + bd.","Factoriser : l'inverse, on met en produit. 6x + 9 = 3(2x + 3).","Identité remarquable : x² − 25 = (x + 5)(x − 5)."],
 ["(a + b)(a − b) = a² − b²"]);
L("Maths","Grandeurs composées et vitesse","du 5 au 12 novembre","m11","débit km/h m/s conversion durée distance heures décimales",
 ["Vitesse = distance ÷ durée. Débit = volume ÷ durée.","1 h 30 = 1,5 h, et non 1,30 h : on divise les minutes par 60.","De km/h à m/s, on divise par 3,6. De m/s à km/h, on multiplie par 3,6.","Exemple : 72 km/h = 20 m/s."],
 ["v = d ÷ t · d = v × t · t = d ÷ v"]);
L("Maths","Théorème de Thalès et parallèles","du 12 novembre au 8 décembre","m15","réciproque contraposée longueurs triangle proportionnalité",
 ["Il sert à calculer une longueur quand deux droites sont parallèles.","A, M, B alignés et A, N, C alignés, avec (MN) parallèle à (BC) : AM/AB = AN/AC = MN/BC.","Réciproque : si AM/AB = AN/AC, avec les points dans le même ordre, alors (MN) et (BC) sont parallèles.","Si les deux quotients sont différents, les droites ne sont pas parallèles."],
 ["AM/AB = AN/AC = MN/BC"]);
L("Maths","Homothéties","du 26 novembre au 8 décembre","m15","rapport centre transformation agrandir",
 ["Une homothétie agrandit ou réduit une figure à partir d'un centre O et d'un rapport k.","Rapport positif : la figure et son image sont du même côté de O.","Rapport négatif : elles sont de part et d'autre de O.","Les longueurs sont multipliées par k sans son signe ; les angles et le parallélisme sont conservés."],
 ["Un centre + un rapport = une homothétie"]);
L("Maths","Aires et volumes","du 19 au 26 novembre","m16","cylindre cône pyramide boule prisme pavé disque formules",
 ["Disque : π × r². Triangle : base × hauteur ÷ 2.","Prisme et cylindre : aire de la base × hauteur.","Pyramide et cône : aire de la base × hauteur ÷ 3.","Boule : 4/3 × π × r³.","1 L = 1 dm³ et 1 m³ = 1 000 L."],
 ["Pointu (pyramide, cône) : on divise par 3"]);
L("Maths","Notion de fonction","du 10 au 17 décembre","m17","image antécédent courbe graphique tableau f(x) abscisse ordonnée",
 ["Une fonction associe à un nombre x un seul nombre f(x).","f(2) = 7 : 7 est l'image de 2, et 2 est un antécédent de 7.","Sur un graphique, les antécédents se lisent sur l'axe horizontal, les images sur l'axe vertical.","Une fonction se donne par une formule, un tableau ou une courbe."],
 ["Image = résultat · antécédent = nombre de départ"]);
L("Maths","Théorème de Pythagore (révision de 4e)","le 17 décembre","m18","triangle rectangle hypoténuse racine carrée réciproque",
 ["Dans un triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.","Pour trouver un petit côté, on soustrait les carrés.","Réciproque : si l'égalité est vraie, le triangle est rectangle."],
 ["Rectangle en A : BC² = AB² + AC²"]);
L("Maths","Scratch","début novembre","","algorithme programme boucle variable lutin livret informatique",
 ["Un programme commence par un bloc « événement », comme le drapeau vert.","« Répéter 4 fois » est une boucle : elle évite de recopier les mêmes blocs.","« Si… alors… » est une condition.","Une variable garde un nombre en mémoire.","Carré : répéter 4 fois « avancer, tourner de 90° »."],
 ["Polygone régulier à n côtés : tourner de 360 ÷ n"]);

/* ---------- FRANÇAIS ---------- */
L("Français","L'autobiographie","du 2 septembre au 8 octobre","f08","se raconter regards sur soi pacte Rousseau Sand Perec Proust Pline Persepolis Kahlo mémoires journal",
 ["Un récit où une personne réelle raconte sa propre vie : auteur, narrateur et personnage sont la même personne.","Le pacte autobiographique : l'auteur promet de dire la vérité sur sa vie.","On distingue le « je » qui raconte, adulte, et le « je » raconté, souvent enfant.","Pourquoi se raconter : se connaître, témoigner, se justifier, garder ses souvenirs.","Œuvres vues : Rousseau, George Sand, Perec, Proust, Pline le Jeune, Persepolis, Les Deux Fridas."],
 ["Auteur = narrateur = personnage"]);
L("Français","Classes grammaticales","du 4 au 8 septembre","f02","nature nom verbe adjectif déterminant pronom adverbe préposition conjonction",
 ["La classe, c'est ce que le mot est. Elle se trouve dans le dictionnaire.","Variables : nom, déterminant, adjectif, pronom, verbe.","Invariables : adverbe, préposition, conjonction de coordination, conjonction de subordination, interjection.","« leur » devant un nom est un déterminant ; devant un verbe, c'est un pronom."],
 ["mais, ou, et, donc, or, ni, car"]);
L("Français","Fonctions","du 4 au 9 septembre","f03","sujet COD COI attribut épithète complément circonstanciel",
 ["La fonction, c'est le rôle du mot dans la phrase.","Sujet : qui est-ce qui ? COD : verbe + qui ou quoi. COI : verbe + à qui, de quoi.","Attribut du sujet : après être, sembler, devenir.","Complément circonstanciel : où, quand, comment, pourquoi. On peut souvent le déplacer.","Épithète : adjectif placé à côté du nom."],
 ["Classe = ce que c'est · fonction = ce que ça fait"]);
L("Français","Réécriture","le 9 septembre","f01","changer personne temps singulier pluriel brevet accord",
 ["On change une chose dans le texte, par exemple « je » en « nous », puis tout ce qui en dépend.","À vérifier : les verbes, les participes, les adjectifs, les déterminants et les pronoms.","On recopie le reste sans faute."],
 ["Souligner d'abord tout ce qui doit changer"]);
L("Français","Valeurs des temps et verbes pronominaux","du 30 septembre au 6 octobre","","imparfait passé simple présent récit se laver accord participe",
 ["Passé simple : action principale, courte, qui fait avancer le récit.","Imparfait : décor, description, habitude, action qui dure.","Présent : moment où l'on parle, vérité générale, ou récit rendu vivant.","Un verbe pronominal se conjugue avec « se » : se souvenir, se laver.","« Elle s'est lavée », mais « elle s'est lavé les mains » : le COD est placé après."],
 ["Imparfait = décor · passé simple = action"]);
L("Français","La bande dessinée","du 1er octobre au 11 décembre","","planche vignette case bulle phylactère cartouche Persepolis exposé plan plongée",
 ["Planche : la page entière. Vignette : une case. Bande : une ligne de cases.","Bulle : paroles ou pensées. Cartouche : texte du narrateur.","Plongée : vue d'en haut, le personnage paraît petit. Contre-plongée : vue d'en bas.","Pour un exposé : présenter l'œuvre, le contexte historique, une planche, puis son avis."],
 ["Planche > bande > vignette > bulle"]);
L("Français","Compréhension et réflexion au brevet","du 4 au 13 novembre","f05","méthode rédaction sujet argument exemple questions",
 ["Question de compréhension : une phrase complète, une citation entre guillemets, une explication.","Sujet de réflexion : une introduction qui pose la question, deux ou trois paragraphes, une conclusion qui répond.","Un paragraphe = une idée + une explication + un exemple précis (livre, film, histoire, vie).","Relire à la fin pour les accords."],
 ["Répondre, citer, expliquer"]);
L("Français","Paroles de poilus","du 4 novembre au 9 décembre","","lettres soldats première guerre mondiale témoignage Barbusse Le Feu censure",
 ["Un recueil de vraies lettres et carnets de soldats de la Première Guerre mondiale.","On y lit la peur, l'attente, le froid, la mort, mais aussi l'amour de la famille.","La censure surveillait le courrier : les soldats ne pouvaient pas tout dire.","Le Feu, d'Henri Barbusse, est un roman écrit par un ancien combattant.","Ces textes témoignent et rendent hommage : ils peuvent servir d'exemple dans une rédaction."],
 ["Poilu = soldat français de 14-18"]);
L("Français","Les figures de style","du 18 novembre au 1er décembre","f04","comparaison métaphore personnification antithèse hyperbole anaphore",
 ["Comparaison : deux éléments rapprochés avec un outil (comme, tel).","Métaphore : le même rapprochement, sans outil.","Personnification : on prête une action humaine à une chose.","Hyperbole : exagération. Antithèse : deux idées opposées. Anaphore : même début répété.","Il faut toujours dire l'effet produit."],
 ["Nommer la figure, la citer, dire son effet"]);
L("Français","Les discours rapportés","du 25 au 27 novembre","f06","direct indirect libre guillemets paroles transposer",
 ["Direct : paroles exactes, deux-points et guillemets.","Indirect : un verbe de parole suivi de que, si, où…, sans guillemets.","Indirect libre : paroles ou pensées glissées dans le récit, sans guillemets ni « que ».","Après un verbe au passé : présent → imparfait, futur → conditionnel, passé composé → plus-que-parfait."],
 ["demain → le lendemain · hier → la veille"]);
L("Français","Le vocabulaire des émotions et de la guerre","du 8 octobre au 9 décembre","","lexique sentiments peur souvenir tranchée obus",
 ["Du plus faible au plus fort : inquiétude, peur, frayeur, effroi, terreur.","Tristesse : chagrin, mélancolie, désespoir. Joie : gaieté, allégresse.","Guerre : tranchée, obus, assaut, front, permission, arrière, no man's land.","Ces mots précis enrichissent une rédaction."],
 []);
L("Français","Les arts pour témoigner de la guerre","du 11 au 16 décembre","","histoire des arts Otto Dix Gromaire Ravel tableau concerto oral",
 ["Otto Dix, La Guerre : un grand triptyque montrant l'horreur, par un peintre qui a combattu.","Marcel Gromaire, La Guerre (1925) : des soldats aux formes géométriques, comme des machines.","Maurice Ravel, Concerto pour la main gauche : écrit pour Paul Wittgenstein, pianiste qui a perdu le bras droit à la guerre.","Pour l'oral : présenter, décrire, expliquer le lien avec la guerre, donner son avis."],
 ["Triptyque = œuvre en trois panneaux"]);
L("Français","Point de vue et narration","le 17 décembre","f07","focalisation interne externe zéro omniscient narrateur",
 ["Narrateur personnage : il dit « je ». Narrateur extérieur : il raconte à la 3e personne.","Focalisation interne : dans la tête d'un personnage.","Focalisation externe : comme une caméra, sans les pensées.","Focalisation zéro : le narrateur sait tout."],
 ["Interne = une tête · externe = une caméra · zéro = tout savoir"]);

/* ---------- HISTOIRE-GÉO-EMC ---------- */
L("Histoire-Géo-EMC","La Première Guerre mondiale","du 4 au 21 septembre","hg02","guerre totale tranchées Verdun civils génocide arméniens 1914 1918 14-18",
 ["De 1914 à 1918, deux alliances s'affrontent en Europe, puis dans le monde.","Trois phases : guerre de mouvement, guerre de position (tranchées), retour au mouvement en 1918.","Verdun, 1916 : symbole de la violence de masse, environ 300 000 morts.","Guerre totale : les civils, l'économie et les esprits sont mobilisés.","1915 : début du génocide des Arméniens dans l'Empire ottoman."],
 ["Août 1914 : début","1916 : Verdun","11 novembre 1918 : armistice"]);
L("Histoire-Géo-EMC","Révolutions russes et traités de paix","du 15 septembre au 5 octobre","hg09","conséquences Lénine tsar bolcheviks Versailles 1917 1919 SDN",
 ["Février 1917 : le tsar Nicolas II abdique. Octobre 1917 : Lénine et les bolcheviks prennent le pouvoir.","La Russie signe la paix avec l'Allemagne en mars 1918.","Traité de Versailles, 28 juin 1919 : l'Allemagne est jugée responsable, perd des territoires et doit payer.","Les empires disparaissent et de nouveaux États naissent.","La Société des Nations est créée pour garder la paix."],
 ["1917 : révolutions russes","28 juin 1919 : traité de Versailles"]);
L("Histoire-Géo-EMC","Préparer le brevet : documents et développement construit","du 28 septembre au 4 décembre","hg03","méthode analyse de document DNB rédiger plan introduction conclusion",
 ["Document : présenter (titre, auteur, nature, date, idée, source), prélever, puis expliquer avec le cours.","Développement construit : entourer les mots-clés du sujet et chercher la partie du cours qui y répond.","Faire un plan en deux ou trois parties avant d'écrire.","Une partie = une idée + une explication + un exemple.","La conclusion répond à la question posée dans l'introduction."],
 ["Mots-clés → partie du cours → plan → rédaction"]);
L("Histoire-Géo-EMC","L'URSS de Staline","du 9 au 13 octobre","hg04","totalitarisme goulag collectivisation propagande culte de la personnalité communisme",
 ["Un régime totalitaire contrôle toute la vie : parti unique, chef, propagande, terreur.","Staline impose la collectivisation des terres : l'État prend les fermes.","1932-1933 : grande famine en Ukraine.","1936-1938 : Grande Terreur. Des opposants, vrais ou supposés, sont exécutés ou envoyés au goulag."],
 ["Totalitaire = parti unique + chef + propagande + terreur"]);
L("Histoire-Géo-EMC","L'Allemagne nazie","du 13 octobre au 2 novembre","hg04","Hitler nazisme antisémitisme Nuremberg Gestapo SS jeunesses totalitarisme",
 ["Hitler devient chancelier le 30 janvier 1933, porté par la crise économique.","Il supprime les libertés : parti unique, Gestapo, SS, camps de concentration.","La jeunesse est embrigadée, la propagande est partout.","Le nazisme est raciste et antisémite : lois de Nuremberg (1935), Nuit de cristal (novembre 1938)."],
 ["30 janvier 1933 : Hitler chancelier","1935 : lois de Nuremberg"]);
L("Histoire-Géo-EMC","Le Front populaire et la marche à la guerre","du 6 au 9 novembre","hg04","Léon Blum congés payés 1936 40 heures ligues Matignon",
 ["6 février 1934 : émeute des ligues d'extrême droite à Paris. La gauche s'unit.","1936 : le Front populaire gagne les élections, Léon Blum dirige le gouvernement.","Réformes : deux semaines de congés payés, semaine de 40 heures, hausse des salaires.","Hitler annexe l'Autriche en 1938, puis envahit la Pologne le 1er septembre 1939."],
 ["1936 : Front populaire","1er septembre 1939 : invasion de la Pologne"]);
L("Histoire-Géo-EMC","EMC : les valeurs et les règles de la République","du 13 novembre au 11 décembre","hg05","laïcité liberté égalité fraternité devise principes citoyen 1905 démocratie",
 ["Devise : liberté, égalité, fraternité. Chaque valeur est garantie par des lois.","Laïcité : l'État est neutre et ne favorise aucune religion ; chacun est libre de croire ou de ne pas croire.","Liberté : s'exprimer, croire, voter. Égalité : les mêmes droits et la même loi pour tous. Fraternité : solidarité et respect.","La République est indivisible, laïque, démocratique et sociale (article 1er de la Constitution)."],
 ["1905 : séparation des Églises et de l'État","2004 : loi sur les signes religieux à l'école"]);
L("Histoire-Géo-EMC","EMC : la Constitution et la QPC","du 7 au 11 décembre","hg07","Ve République 1958 Conseil constitutionnel question prioritaire de constitutionnalité loi pouvoirs",
 ["La Constitution de 1958 est la règle la plus haute : elle fonde la Ve République et garantit les droits.","Pouvoir exécutif : président et gouvernement. Législatif : Assemblée nationale et Sénat. Judiciaire : les juges.","Le Conseil constitutionnel vérifie que les lois respectent la Constitution.","QPC : pendant un procès, un citoyen peut demander si une loi respecte ses droits. Elle existe depuis 2010."],
 ["QPC = question prioritaire de constitutionnalité"]);
L("Histoire-Géo-EMC","Géographie : les aires urbaines","le 14 décembre","hg08","ville banlieue périurbain métropole étalement migrations pendulaires",
 ["Une aire urbaine : une ville-centre, des banlieues, une couronne périurbaine.","Les villes s'étalent : c'est la périurbanisation.","Migrations pendulaires : trajets quotidiens entre le domicile et le travail.","Les métropoles concentrent les habitants, les emplois et les décisions."],
 ["Ville-centre + banlieues + couronne périurbaine"]);

/* ---------- PHYSIQUE-CHIMIE ---------- */
L("Physique-chimie","Mouvement et vitesse","du 7 septembre au 9 novembre","pc10","trajectoire rectiligne circulaire uniforme accéléré ralenti référentiel tp",
 ["Décrire un mouvement : sa trajectoire (rectiligne, circulaire, curviligne) et sa vitesse.","Vitesse constante : uniforme. Elle augmente : accéléré. Elle diminue : ralenti.","Le mouvement dépend de l'objet de référence.","v = d ÷ t, en m/s si d est en mètres et t en secondes."],
 ["v = d ÷ t · km/h ÷ 3,6 = m/s"]);
L("Physique-chimie","Poids et masse","du 9 au 30 novembre","pc12","newton kilogramme P = mg dynamomètre balance intensité pesanteur",
 ["La masse (kg) mesure la quantité de matière. Elle ne change pas sur la Lune.","Le poids (N) est la force d'attraction de la planète. Il change selon le lieu.","P = m × g, avec g = 9,8 N/kg environ sur Terre et 1,6 N/kg sur la Lune.","Le poids est proportionnel à la masse : le graphique est une droite qui passe par l'origine."],
 ["P = m × g"]);
L("Physique-chimie","La gravitation universelle","du 16 au 30 novembre","pc12","attraction force distance masses Newton planètes satellite",
 ["Deux objets qui ont une masse s'attirent toujours.","La force augmente avec les masses et diminue quand la distance augmente.","Elle explique le mouvement des planètes autour du Soleil et de la Lune autour de la Terre.","F = G × mA × mB ÷ d², avec d en mètres. La valeur de G est donnée dans l'énoncé."],
 ["Plus lourd : force plus grande · plus loin : force plus petite"]);
L("Physique-chimie","L'énergie cinétique","du 7 au 14 décembre","pc14","vitesse masse joule sécurité routière freinage Ec",
 ["C'est l'énergie que possède un objet en mouvement.","Ec = 1/2 × m × v², en joules, avec m en kg et v en m/s.","Si la vitesse double, l'énergie cinétique est multipliée par 4.","Exemple : 1 000 kg à 10 m/s donne 50 000 J."],
 ["Ec = 1/2 × m × v²"]);
L("Physique-chimie","Les formes d'énergie et les conversions","depuis le 14 décembre","pc13","potentielle chimique électrique thermique renouvelable chaîne conservation",
 ["Formes : cinétique, potentielle, chimique, thermique, électrique, lumineuse, nucléaire.","Un objet convertit une forme en une autre : une éolienne, du cinétique en électrique.","L'énergie totale se conserve ; une partie part souvent en chaleur.","Renouvelables : soleil, vent, eau, biomasse, géothermie."],
 ["Énergie reçue = énergie utile + énergie perdue"]);

/* ---------- SVT ---------- */
L("SVT","Le système nerveux","du 3 septembre au 8 octobre","svt02","neurone cerveau nerf synapse message sommeil drogue santé",
 ["Les organes des sens envoient un message au cerveau, qui commande les muscles.","Le message circule dans les nerfs, faits de prolongements de neurones.","Entre deux neurones, à la synapse, le message devient chimique.","Le manque de sommeil, l'alcool et les drogues perturbent ces messages."],
 ["Organe des sens → nerf → cerveau → nerf → muscle"]);
L("SVT","La réponse immunitaire","du 8 octobre au 17 décembre","svt01","immunité microbe anticorps lymphocyte phagocytose vaccin septicémie antigène",
 ["Contamination : les microbes entrent. Infection : ils se multiplient.","Réaction rapide : inflammation et phagocytose (adhésion, ingestion, digestion, rejet).","Réaction lente : les lymphocytes B fabriquent des anticorps, les lymphocytes T détruisent les cellules infectées.","Des cellules mémoire restent : c'est le principe du vaccin.","Septicémie : les microbes envahissent le sang."],
 ["B fabrique des anticorps · T tue les cellules infectées","Antibiotique : contre les bactéries, jamais contre les virus"]);
L("SVT","Diversité et stabilité génétique","depuis le 17 décembre","svt03","chromosome gène allèle ADN caryotype hérédité caractère",
 ["Les chromosomes, dans le noyau, sont faits d'ADN. L'être humain en a 46, soit 23 paires.","Un gène est une portion d'ADN ; un allèle est une version d'un gène.","Stabilité : avant la division, l'ADN est copié, donc chaque cellule reçoit la même information.","Diversité : chaque enfant reçoit au hasard la moitié des chromosomes de chaque parent."],
 ["Chromosome > gène > allèle"]);

/* ---------- TECHNOLOGIE ---------- */
L("Technologie","Contexte et exigences de la base de lancement","du 4 au 11 septembre","t01","fusée à eau diagramme contexte cahier des charges besoin séquence 1",
 ["Diagramme de contexte : le système au centre, autour tout ce qui agit avec lui (utilisateur, sol, eau, énergie…).","Diagramme des exigences : ce que le système doit faire et respecter.","Une exigence a un critère mesurable, par exemple une distance ou une pression."],
 ["Contexte = avec quoi · exigences = ce qu'il doit faire"]);
L("Technologie","Liaisons mécaniques et schéma cinématique","du 2 octobre au 20 novembre","t01","pivot glissière hélicoïdale encastrement mouvement rotation translation séquence 2",
 ["Encastrement : aucun mouvement. Pivot : une rotation. Glissière : une translation.","Pivot glissant : une rotation et une translation. Hélicoïdale : comme une vis dans un écrou.","Le schéma cinématique montre les pièces qui bougent et leurs liaisons avec des symboles simples.","On colorie d'une même couleur les pièces qui bougent ensemble."],
 ["Pivot = tourne · glissière = glisse · encastrement = fixe"]);
L("Technologie","Chaînes fonctionnelles et capteurs","du 27 novembre au 11 décembre","t02","acquérir traiter communiquer signal logique analogique carte moteur séquence 3",
 ["Chaîne d'information : acquérir, traiter, communiquer.","Chaîne d'énergie : alimenter, distribuer, convertir, transmettre.","Un capteur transforme une grandeur en signal. Signal logique : deux états. Signal analogique : varie de façon continue.","Capteur sur une entrée de la carte, actionneur sur une sortie."],
 ["Acquérir, traiter, communiquer"]);

/* ---------- ANGLAIS ---------- */
L("Anglais","Poser des questions","du 8 au 21 septembre","a02","questions yes no wh what where when why how do does did",
 ["Question fermée : auxiliaire + sujet + base verbale. Did you travel?","Question ouverte : mot en WH- devant. Where did you go?","Mots : what (quoi), who (qui), where (où), when (quand), why (pourquoi), how (comment).","Avec be, pas d'auxiliaire : Were you happy?"],
 ["WH + auxiliaire + sujet + verbe"]);
L("Anglais","Le prétérit simple","du 7 au 22 septembre, puis en novembre","a02","passé last summer vacances ed there was were did",
 ["On l'emploie pour une action passée et terminée : yesterday, last summer, in 2020.","Verbe régulier : + ed. Irrégulier : 2e colonne.","Négation : didn't + base verbale. I didn't go.","There was + singulier, there were + pluriel : il y avait."],
 ["Après did ou didn't : base verbale"]);
L("Anglais","Les verbes irréguliers","toute l'année","a01","irregular verbs liste groupes test",
 ["On apprend trois formes et le sens : keep, kept, kept, garder.","2e forme : prétérit. 3e forme : participe passé, après have.","Apprendre par familles qui se ressemblent, un peu chaque jour.","Cacher les colonnes et réciter à voix haute."],
 ["leave, left, left · lose, lost, lost · go, went, gone"]);
L("Anglais","Le corps et les habitudes","du 29 septembre au 5 octobre","","body parts routine morning evening Paul présent simple vocabulaire",
 ["Corps : head, arm, leg, hand, foot (pluriel feet), knee, shoulder, stomach, brain, heart.","Routine : wake up, get up, have breakfast, brush his teeth, go to bed.","Présent simple : + s avec he, she, it. He wakes up at 7.","Fréquence : always, often, sometimes, never, devant le verbe."],
 ["He, she, it : le s est obligatoire"]);
L("Anglais","Frankenweenie","du 6 au 16 octobre","","film Tim Burton trailer bande annonce webquest Frankenstein",
 ["Film d'animation de Tim Burton, en noir et blanc, sorti en 2012.","Victor, un garçon passionné de science, ramène à la vie son chien Sparky grâce à l'électricité.","C'est un hommage à Frankenstein, le roman de Mary Shelley.","Parler d'un film : it is about…, the main character is…, it takes place in…"],
 []);
L("Anglais","Possibilité, probabilité et conseil","du 2 au 13 novembre","a03","modaux may might must can should shouldn't advice heart brain Paul",
 ["Conseil : should / shouldn't + base verbale. You should sleep more.","Possible : may, might. He might come.","Presque sûr : must. She must be tired.","Impossible : can't. It can't be true.","Un modal ne prend jamais de s, et le verbe qui suit reste à la base verbale."],
 ["Modal + base verbale, sans « to »"]);
L("Anglais","Le présent en be + -ing","du 13 au 17 novembre","","present continuous ing be ving maintenant now",
 ["Action en train de se passer : am, is ou are + verbe-ing. He is running.","Négation : he isn't running. Question : is he running?","Présent simple pour une habitude, be + -ing pour maintenant.","Mots utiles : now, at the moment, look!"],
 ["be + verbe-ing = en ce moment"]);
L("Anglais","The Roaring Twenties et le Cotton Club","du 23 novembre au 4 décembre","","années folles jazz Harlem Gatsby prohibition ségrégation New York",
 ["Les années 1920 aux États-Unis : fête, jazz, voitures et cinéma.","Prohibition, de 1920 à 1933 : l'alcool est interdit, on boit dans des bars cachés, les speakeasies.","Cotton Club, à Harlem : des musiciens noirs, comme Duke Ellington, jouaient pour un public blanc.","C'est l'époque de la ségrégation. The Great Gatsby se passe dans ces années-là."],
 ["Roaring Twenties = années folles"]);
L("Anglais","Prétérit simple ou prétérit en be + -ing","du 7 au 15 décembre","a02","Costello case enquête suspects was were ing continuous crime",
 ["Prétérit simple : action courte et terminée. The phone rang.","was ou were + verbe-ing : action en cours dans le passé. I was sleeping.","Les deux ensemble : I was sleeping when the phone rang.","Interroger un suspect : What were you doing at 9 pm?"],
 ["Décor : was / were + -ing · action soudaine : prétérit simple"]);

/* ---------- ESPAGNOL ---------- */
L("Espagnol","Le passé composé","du 4 au 14 septembre","e02","haber participe pretérito perfecto vacaciones hecho dicho",
 ["haber au présent + participe passé : he hablado, has comido, ha vivido.","Verbes en -ar : -ado. Verbes en -er et -ir : -ido.","Irréguliers : hecho, dicho, visto, puesto, escrito, vuelto, muerto, frito.","L'auxiliaire est toujours haber et le participe ne s'accorde pas."],
 ["he, has, ha, hemos, habéis, han"]);
L("Espagnol","L'imparfait","du 9 au 18 septembre, puis le 9 novembre","e01","imperfecto aba ía ser ir ver antes",
 ["On l'emploie pour décrire et pour les habitudes du passé : antes jugaban.","-ar : aba, abas, aba, ábamos, abais, aban.","-er et -ir : ía, ías, ía, íamos, íais, ían.","Trois irréguliers : ser (era), ir (iba), ver (veía)."],
 ["era · iba · veía"]);
L("Espagnol","La génération Z : décrire et donner son avis","du 14 septembre au 2 octobre","","pantallas redes sociales opinión creo que antes ahora comparar",
 ["Vocabulaire : la pantalla, el móvil, el ordenador, las redes sociales, navegar por internet.","Comparer deux époques : antes + imparfait, ahora + présent.","Donner son avis : creo que, pienso que, me parece que.","Relier ses idées : sin embargo, mientras que, al contrario, para concluir."],
 ["Creo que… · sin embargo… · para concluir…"]);
L("Espagnol","Tierras americanas : décrire un paysage","du 23 au 30 novembre","","naturaleza Amazonia selva río pájaro hay mercado vocabulario",
 ["Vocabulaire : la selva (la forêt vierge), el río (le fleuve), el pájaro (l'oiseau), el mono (le singe), el cielo (le ciel), la barca (la barque), el mercado (le marché).","« Il y a » se dit hay : hay un río.","Situer : a la izquierda, a la derecha, en el centro, al fondo.","Décrire : en la foto veo…, el paisaje es…"],
 ["hay = il y a"]);

/* ---------- ARTS ---------- */
L("Arts et musique","La Marseillaise","du 3 septembre au 15 octobre","","hymne Rouget de Lisle Gainsbourg Django Reinhardt révolution swing musique",
 ["Écrite en avril 1792 à Strasbourg par Rouget de Lisle : c'est d'abord un chant de guerre révolutionnaire.","Des volontaires de Marseille la chantent en marchant vers Paris : d'où son nom.","Elle devient l'hymne national en 1795, puis de nouveau en 1879.","Reprises : Django Reinhardt et Stéphane Grappelli (Echoes of France, jazz manouche, 1946), Serge Gainsbourg (reggae, 1979)."],
 ["1792 : Rouget de Lisle"]);
L("Arts et musique","Le blues","du 5 novembre au 10 décembre","","Robert Johnson Crossroad grille douze mesures guitare musique noire américaine",
 ["Musique née dans le sud des États-Unis, à la fin du XIXe siècle, chez les Afro-Américains.","Elle vient des chants de travail et des chants religieux, et raconte la peine et la vie dure.","Robert Johnson, Cross Road Blues (1936) : une voix et une guitare.","La grille de blues dure 12 mesures et utilise trois accords.","Le blues a nourri le jazz et le rock."],
 ["Grille de blues = 12 mesures, 3 accords"]);
L("Arts et musique","L'art engagé et l'installation","de septembre à décembre","","arts plastiques JR biennale œuvre engagée espace dénoncer",
 ["Une œuvre engagée défend une idée ou dénonce une injustice.","JR colle d'immenses portraits photographiques dans la rue, pour rendre visibles des inconnus.","Une installation occupe un espace, et le spectateur peut souvent y entrer.","Analyser une œuvre : la présenter, la décrire, dire l'effet, dire le message."],
 ["Présenter, décrire, interpréter, donner son avis"]);

/* ---------- l'écran « Mes cours » ---------- */
window.creerCours=function(A){
const {CH,esc,app,chapitre,maison}=A,$=s=>document.querySelector(s),FIXES=window.COURS;
let C=FIXES;const MATS=[...new Set(C.map(c=>c.mat))],sans=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const indexer=l=>l.forEach(c=>c.cherche=sans([c.mat,c.titre,c.mots,...c.essentiel,...c.coeur].join(" ")));indexer(C);
/* Les nouvelles leçons arrivent avec les devoirs, chiffrées ; une leçon du même titre remplace l'ancienne */
function recevoir(l){
  const t=x=>String(x||""),n=(Array.isArray(l)?l:[]).filter(c=>c&&c.titre&&MATS.includes(c.mat)&&Array.isArray(c.essentiel)).map((c,i)=>({id:"n"+i,mat:c.mat,titre:t(c.titre),quand:t(c.quand),chap:t(c.chap),mots:t(c.mots),essentiel:c.essentiel.map(t),coeur:(c.coeur||[]).map(t)}));
  indexer(n);C=[...FIXES.filter(f=>!n.some(x=>x.mat===f.mat&&x.titre===f.titre)),...n];
}
let mat="",mot="";
/* Tous les mots tapés doivent s'y trouver ; ceux trouvés dans le titre passent devant */
function trouver(){
  const m=sans(mot).split(/\s+/).filter(Boolean);
  return C.filter(c=>(!mat||c.mat===mat)&&m.every(x=>c.cherche.includes(x))).map((c,i)=>({c,i,n:m.filter(x=>sans(c.titre+" "+c.mots).includes(x)).length})).sort((a,b)=>b.n-a.n||a.i-b.i).map(x=>x.c);
}
function liste(){
  const l=trouver(),bouton=c=>`<button class="chap" data-l="${c.id}"><strong>${esc(c.titre)}</strong><small>${esc(c.quand)}</small></button>`;
  $("#lc").innerHTML=l.length?(mot.trim()?`<section class="mat">${l.map(c=>bouton(c).replace("<small>",`<small>${esc(c.mat)} · `)).join("")}</section>`:MATS.filter(m=>l.some(c=>c.mat===m)).map(m=>`<section class="mat"><h2>${esc(m)}</h2>${l.filter(c=>c.mat===m).map(bouton).join("")}</section>`).join("")):`<p>Rien avec ces mots. Essaie un seul mot, plus court.</p>`;
  $("#lc").querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>lecon(C.find(c=>c.id===b.dataset.l),ouvrir));
}
function ouvrir(){
  app.innerHTML=`<button class="retour" id="ret">← Accueil</button><header><h1>Mes cours</h1><p class="lead">Tout ce que tu as vu en classe depuis septembre. Tape un mot, ou choisis une matière.</p></header>
  <div class="form"><label>Chercher<input id="mc" type="search" value="${esc(mot)}" placeholder="Verdun, Thalès, anticorps"></label></div>
  <div class="choices" id="fm">${["",...MATS].map(m=>`<button class="choice ${m===mat?"ok":""}" aria-pressed="${m===mat}" data-m="${esc(m)}">${esc(m||"Toutes")}</button>`).join("")}</div><div id="lc" style="display:grid;gap:16px"></div>`;
  $("#ret").onclick=()=>{mat=mot="";maison()};
  $("#mc").oninput=()=>{mot=$("#mc").value;liste()};
  $("#fm").querySelectorAll("button").forEach(b=>b.onclick=()=>{mat=b.dataset.m;ouvrir()});
  liste();window.scrollTo({top:0});
}
function lecon(c,retour){
  const ch=CH.find(x=>x.id===c.chap);
  app.innerHTML=`<button class="retour" id="ret">← Retour</button><section class="copie"><p class="note">${esc(c.mat)} · vu ${esc(c.quand)}</p><h2>${esc(c.titre)}</h2>
   ${c.coeur.length?`<div>${c.coeur.map(x=>`<p class="coeur" style="margin:0">${esc(x)}</p>`).join("")}</div>`:""}
   <h3>L'essentiel</h3><ul class="recap">${c.essentiel.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
   ${ch?`<div class="row"><button class="btn go" id="ent">M'entraîner sur ce cours</button></div>`:""}</section>
  <section class="copie"><h3>Retrouver le cours du professeur</h3><p>Dans Pronote : Cahier de textes, Contenus et ressources, puis la matière. Cherche ${esc(c.quand)}.</p>${ch&&/^[A-Z][^,]* \d\d/.test(ch.fiche)?`<p>Ta fiche : ${esc(ch.fiche)}, dans le mail « Bibliothèque ».</p>`:""}<p class="note">Ce résumé suit le programme. Si ton cours dit autrement, c'est ton cours qui compte.</p></section>`;
  $("#ret").onclick=retour;if(ch)$("#ent").onclick=()=>chapitre(ch);window.scrollTo({top:0});
}
/* Depuis un chapitre : relire la ou les leçons qui vont avec */
const boutons=id=>C.filter(c=>c.chap===id).map(c=>`<button class="btn" data-lec="${c.id}">Relire : ${esc(c.titre)}</button>`).join("");
const brancher=ch=>app.querySelectorAll("[data-lec]").forEach(b=>b.onclick=()=>lecon(C.find(c=>c.id===b.dataset.lec),()=>chapitre(ch)));
const carte=()=>`<section class="copie"><h2>Mes cours</h2><p>Les ${C.length} leçons vues depuis septembre, avec l'essentiel de chacune.</p><div class="row"><button class="btn go" id="mesCours">Retrouver un cours</button></div></section>`;
return {recevoir,ouvrir,boutons,brancher,carte};
};
