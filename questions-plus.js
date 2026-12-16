/* Des questions en plus, pour s'entraîner plusieurs jours sur le même chapitre.
   Q(id du chapitre, [ ["question", ["bonne","fausse","fausse"], "indice", "explication", "par cœur (facultatif)"] ])
   La bonne réponse est toujours la première ; l'appli mélange. */
window.Q_PLUS={};
function Q(id,l){window.Q_PLUS[id]=(window.Q_PLUS[id]||[]).concat(l.map(x=>({q:x[0],choix:x[1],bonne:0,indice:x[2],ex:x[3],coeur:x[4]||""})))}

/* ---------- MATHS ---------- */
Q("m01",[
 ["(−2) × 3 × (−5) = ?",["30","−30","−10"],"Compte les signes moins : combien y en a-t-il ?","Deux signes moins : le résultat est positif. 2 × 3 × 5 = 30.","Nombre pair de « − » : résultat positif"],
 ["−7 − 4 = ?",["−11","−3","11"],"On part de −7 et on recule encore de 4.","−7 − 4 = −11."],
 ["5/8 − 1/4 = ?",["3/8","4/4","4/8"],"1/4, c'est combien de huitièmes ?","1/4 = 2/8, donc 5/8 − 2/8 = 3/8."],
 ["Les 2/5 de 30 = ?",["12","15","6"],"Prendre une fraction d'un nombre, c'est multiplier.","30 ÷ 5 = 6, puis 6 × 2 = 12."],
 ["(3 + 5) × 2 − 4 = ?",["12","9","−2"],"Les parenthèses d'abord.","3 + 5 = 8, 8 × 2 = 16, 16 − 4 = 12.","Parenthèses, puis × et ÷, puis + et −"]]);
Q("m02",[
 ["Une figure d'aire 20 cm² est réduite avec k = 0,5. Nouvelle aire :",["5 cm²","10 cm²","2,5 cm²"],"Les aires sont multipliées par k².","0,5² = 0,25 et 20 × 0,25 = 5 cm²."],
 ["Un cube de volume 8 cm³ est agrandi avec k = 3. Nouveau volume :",["216 cm³","24 cm³","72 cm³"],"Les volumes sont multipliés par k³.","3³ = 27 et 8 × 27 = 216 cm³."],
 ["Un segment passe de 4 cm à 10 cm. Le coefficient est…",["2,5","6","0,4"],"Par combien faut-il multiplier 4 pour avoir 10 ?","10 ÷ 4 = 2,5."],
 ["Une carte au 1/25 000 : 4 cm sur la carte font…",["1 km","100 m","10 km"],"4 × 25 000 cm, puis en km.","4 × 25 000 = 100 000 cm = 1 000 m = 1 km."],
 ["Si l'aire est multipliée par 16, les longueurs sont multipliées par…",["4","16","8"],"Aire × k². Quel nombre au carré donne 16 ?","k² = 16, donc k = 4."]]);
Q("m03",[
 ["La moyenne de 12 ; 15 ; 9 est…",["12","36","15"],"Somme, puis division par 3.","12 + 15 + 9 = 36 et 36 ÷ 3 = 12."],
 ["La médiane de 3 ; 7 ; 8 ; 12 est…",["7,5","7","8"],"Il y a 4 valeurs : on prend les deux du milieu.","(7 + 8) ÷ 2 = 7,5."],
 ["Sur 40 élèves, 10 font du foot. La fréquence est…",["0,25","0,4","4"],"10 sur 40.","10 ÷ 40 = 0,25, soit 25 %."],
 ["Une moyenne de 12 sur 4 notes : la somme des notes est…",["48","16","3"],"Moyenne × nombre de notes = somme.","12 × 4 = 48."],
 ["Dans un diagramme circulaire, 25 % correspond à un angle de…",["90°","25°","180°"],"Le cercle entier fait 360°.","25 % de 360° = 90°."]]);
Q("m09",[
 ["Développer 3(x − 4).",["3x − 12","3x − 4","x − 12"],"Le 3 multiplie chaque terme de la parenthèse.","3 × x − 3 × 4 = 3x − 12."],
 ["(x − 3)² = ?",["x² − 6x + 9","x² − 9","x² + 9"],"(a − b)² = a² − 2ab + b².","x² − 2 × x × 3 + 9 = x² − 6x + 9.","(a − b)² = a² − 2ab + b²"],
 ["Factoriser x² + 5x.",["x(x + 5)","5x(x + 1)","x²(1 + 5)"],"Quel facteur commun dans x² et 5x ?","x est dans les deux termes : x(x + 5)."],
 ["Pour x = −2, 3x² vaut…",["12","−12","36"],"Le carré d'abord, puis × 3.","(−2)² = 4, puis 3 × 4 = 12."],
 ["Résoudre 2x + 6 = 0.",["x = −3","x = 3","x = −6"],"Enlève 6 des deux côtés, puis divise par 2.","2x = −6, donc x = −3."]]);
Q("m11",[
 ["1 h 45 min, en heures décimales :",["1,75 h","1,45 h","1,4 h"],"45 minutes, c'est quelle part d'une heure ?","45 ÷ 60 = 0,75, donc 1,75 h."],
 ["0,2 h, en minutes :",["12 min","20 min","2 min"],"Une heure fait 60 minutes.","0,2 × 60 = 12 min."],
 ["Un robinet débite 12 L en 3 min. Le débit est…",["4 L/min","36 L/min","0,25 L/min"],"Un débit, ce sont des litres PAR minute.","12 ÷ 3 = 4 L/min."],
 ["20 m/s, en km/h :",["72 km/h","5,6 km/h","200 km/h"],"Des m/s vers des km/h : × 3,6.","20 × 3,6 = 72 km/h."],
 ["À 60 km/h, combien de temps pour faire 15 km ?",["15 min","4 min","25 min"],"60 km/h, c'est 1 km par minute.","t = d ÷ v = 15 ÷ 60 = 0,25 h = 15 min."]]);
Q("m15",[
 ["Dans Thalès, si AM/AB = 2/3 et AC = 9 cm, alors AN = ?",["6 cm","3 cm","13,5 cm"],"AN/AC = 2/3.","AN = 9 × 2 ÷ 3 = 6 cm."],
 ["Pour utiliser Thalès, les points doivent être…",["alignés deux à deux (A, M, B et A, N, C)","sur un cercle","tous sur une même droite"],"Regarde la figure : deux droites qui se coupent en A.","A, M, B alignés et A, N, C alignés, avec deux droites parallèles."],
 ["AM = 4, AB = 10, MN = 3. BC = ?",["7,5","1,2","12"],"MN/BC = AM/AB.","BC = 3 × 10 ÷ 4 = 7,5."],
 ["Pour prouver que deux droites NE sont PAS parallèles, on utilise…",["la contraposée de Thalès","le théorème de Pythagore","la réciproque de Thalès"],"Les rapports ne sont pas égaux : quelle propriété ?","Rapports différents : d'après la contraposée, les droites ne sont pas parallèles."],
 ["Dans un agrandissement de Thalès, le coefficient est…",["le rapport AM/AB (ou son inverse)","AM + AB","toujours 2"],"Les longueurs du petit et du grand triangle sont proportionnelles.","Le coefficient est le rapport des longueurs."]]);
Q("m16",[
 ["Le volume d'une boule de rayon r est…",["4/3 × π × r³","π × r²","4 × π × r²"],"Un volume : r au cube.","4/3 × π × r³ ; 4 × π × r² est l'aire de la sphère.","Boule : V = 4/3 × π × r³"],
 ["1 dm³ = ?",["1 L","1 mL","10 L"],"Un cube de 10 cm de côté.","1 dm³ = 1 L = 1 000 cm³."],
 ["L'aire d'un triangle de base 6 cm et de hauteur 4 cm est…",["12 cm²","24 cm²","10 cm²"],"Base × hauteur, divisé par… ?","6 × 4 ÷ 2 = 12 cm²."],
 ["Un pavé de 5 cm × 4 cm × 3 cm a un volume de…",["60 cm³","12 cm³","60 cm²"],"On multiplie les trois dimensions.","5 × 4 × 3 = 60 cm³."],
 ["250 mL = ?",["250 cm³","2,5 L","25 L"],"1 mL = 1 cm³.","250 mL = 250 cm³ = 0,25 L."]]);

/* ---------- FRANÇAIS ---------- */
Q("f01",[
 ["« Elle était partie » avec « ils » :",["Ils étaient partis","Ils était partis","Ils étaient parties"],"Auxiliaire être : le participe s'accorde avec le sujet.","Ils étaient partis : masculin pluriel."],
 ["« Je finis » avec « nous » :",["nous finissons","nous finons","nous finisons"],"Finir est du 2e groupe.","Nous finissons : -issons au pluriel."],
 ["« Il voit » à l'imparfait :",["il voyait","il voiyait","il vit"],"Imparfait : radical de « nous voyons ».","Il voyait. « Il vit » est le passé simple."],
 ["« Tu es venu » avec « vous » (plusieurs filles) :",["vous êtes venues","vous êtes venus","vous est venues"],"Être s'accorde avec le sujet : féminin pluriel.","Vous êtes venues."],
 ["« Il aperçoit sa sœur » au passé composé :",["il a aperçu sa sœur","il est aperçu sa sœur","il a aperçut sa sœur"],"Apercevoir se conjugue avec avoir.","Il a aperçu. Le participe finit par -u, sans t."]]);
Q("f02",[
 ["« ce » dans « ce livre » est…",["un déterminant","un pronom","un adverbe"],"Il est devant un nom.","Devant un nom : déterminant démonstratif."],
 ["« courir » est…",["un verbe à l'infinitif","un nom","un adjectif"],"Il finit par -ir et exprime une action.","C'est un verbe à l'infinitif."],
 ["« parce que » est…",["une conjonction de subordination","une préposition","une conjonction de coordination"],"Il introduit une proposition subordonnée.","Parce que, quand, si, comme, que… : conjonctions de subordination."],
 ["« très » dans « très grand » est…",["un adverbe","un adjectif","un déterminant"],"Il modifie un adjectif et ne s'accorde pas.","Très est un adverbe."],
 ["« nous » dans « nous partons » est…",["un pronom personnel","un déterminant","un nom"],"Il remplace des personnes, devant un verbe.","Pronom personnel sujet."]]);
Q("f03",[
 ["« Le ciel devient gris. » « gris » est…",["attribut du sujet","COD","complément du nom"],"« Devenir » est un verbe d'état.","Après un verbe d'état : attribut du sujet."],
 ["« Il mange dans la cuisine. » « dans la cuisine » est…",["complément circonstanciel de lieu","COI","COD"],"Il dit où, et on peut le déplacer.","Complément circonstanciel de lieu."],
 ["« Je pense à mes vacances. » « à mes vacances » est…",["COI","COD","attribut"],"Je pense à quoi ? Il y a une préposition.","Introduit par « à » : COI."],
 ["« Hier, mes amis sont venus. » Le sujet est…",["mes amis","hier","venus"],"Qui est venu ?","Mes amis sont venus : sujet."],
 ["« Il parle avec douceur. » « avec douceur » est…",["complément circonstanciel de manière","COD","complément du nom"],"Il dit comment il parle.","Il dit comment : complément circonstanciel de manière."]]);
Q("f04",[
 ["« Il pleut des cordes. »",["Métaphore","Comparaison","Litote"],"Y a-t-il un outil de comparaison ?","La pluie est vue comme des cordes, sans outil : métaphore."],
 ["« Le vent hurlait dans la nuit. »",["Personnification","Hyperbole","Oxymore"],"Qui hurle, d'habitude ?","Hurler est prêté au vent : personnification."],
 ["« Je l'ai dit mille fois ! »",["Hyperbole","Litote","Antithèse"],"Est-ce exactement mille ?","Une exagération : hyperbole."],
 ["« Il nous a quittés », pour dire qu'il est mort.",["Euphémisme","Hyperbole","Métaphore"],"On adoucit une réalité dure.","On adoucit pour ne pas choquer : euphémisme."],
 ["« Je ne te hais point », pour dire « je t'aime ».",["Litote","Euphémisme","Oxymore"],"On dit moins pour faire comprendre plus.","Dire moins pour faire entendre plus : litote (Le Cid)."]]);
Q("f05",[
 ["La question « Quels sentiments éprouve le personnage ? » demande…",["de nommer les sentiments et de citer le texte","de raconter la suite","de donner son avis"],"Nommer, puis prouver.","On nomme (peur, colère…) puis on cite le texte."],
 ["Pour la question de réflexion, on écrit…",["une introduction, des arguments avec des exemples, une conclusion","une seule phrase","une liste de mots"],"C'est un petit texte organisé.","Une réponse organisée, avec des arguments et des exemples."],
 ["Un connecteur logique sert à…",["relier les idées (d'abord, de plus, enfin)","décorer le texte","remplacer les citations"],"Pense à « d'abord, ensuite, enfin ».","Il montre l'ordre et le lien entre les idées."],
 ["Pour montrer une opposition, on utilise…",["cependant, mais, pourtant","donc, ainsi","d'abord, ensuite"],"On dit le contraire de ce qui précède.","Cependant, mais, pourtant, en revanche."],
 ["Avant de rendre, on relit pour…",["corriger l'orthographe et les accords","ajouter des dessins","raccourcir les citations"],"L'orthographe compte aussi.","Relire les accords, les terminaisons, la ponctuation."]]);

/* ---------- HISTOIRE-GÉO-EMC ---------- */
Q("hg02",[
 ["L'attentat de Sarajevo a lieu le…",["28 juin 1914","11 novembre 1918","28 juin 1919"],"C'est l'étincelle qui déclenche la guerre.","28 juin 1914 : l'héritier d'Autriche-Hongrie est tué."],
 ["La Triple Entente réunit…",["la France, le Royaume-Uni et la Russie","l'Allemagne, l'Autriche-Hongrie et l'Italie","la France, l'Allemagne et la Russie"],"Les alliés de la France.","France, Royaume-Uni, Russie, face aux Empires centraux."],
 ["Le « bourrage de crâne », c'est…",["la propagande pour garder le moral","un entraînement des soldats","une arme chimique"],"Les journaux cachent la réalité.","La propagande donne des informations orientées."],
 ["Les mutineries de 1917, ce sont…",["des soldats qui refusent d'obéir aux ordres","des grèves d'ouvriers","des batailles navales"],"Après le Chemin des Dames.","Des soldats refusent d'attaquer après des offensives meurtrières."],
 ["Les États-Unis entrent en guerre en…",["1917","1914","1918"],"La même année que les mutineries.","Avril 1917."],
 ["Pendant la guerre, beaucoup de femmes…",["remplacent les hommes dans les usines et les champs","partent combattre au front","n'ont aucun rôle"],"On les appelle les « munitionnettes ».","Elles travaillent dans les usines d'armement, les champs, les hôpitaux."]]);
Q("hg03",[
 ["La nature d'un document, c'est…",["son type : texte, affiche, photo, carte…","son auteur","sa date"],"« Quel genre de document ? »","Texte, affiche, caricature, photographie, carte, graphique…"],
 ["Une caricature…",["exagère les traits pour critiquer ou faire rire","est une photo exacte","est toujours neutre"],"Elle déforme volontairement.","Elle grossit les traits pour faire passer un message."],
 ["« Montrez que… » demande…",["de prouver une idée avec le document","de résumer le document","de donner son avis"],"On démontre.","On prouve l'idée avec des éléments du document."],
 ["Pour une carte, on regarde d'abord…",["le titre et la légende","les couleurs seulement","l'échelle seulement"],"La légende explique les couleurs et les symboles.","Le titre dit de quoi parle la carte, la légende l'explique."],
 ["Un témoignage…",["donne un point de vue personnel, à croiser avec d'autres sources","dit toujours toute la vérité","n'a aucune valeur"],"Un seul témoin voit tout ?","Il est précieux mais partiel : on le compare avec d'autres sources."]]);
Q("hg04",[
 ["Les lois de Nuremberg (1935)…",["excluent les Juifs de la société allemande","créent les congés payés","fondent l'URSS"],"Une étape des persécutions.","Elles privent les Juifs de leurs droits de citoyens."],
 ["Les camps de travail en URSS s'appellent…",["le goulag","la Gestapo","le kolkhoze"],"Un système de camps.","Le goulag ; le kolkhoze est une ferme collective."],
 ["La Gestapo est…",["la police politique nazie","un parti politique","une loi"],"Elle arrête les opposants.","La police politique du régime nazi."],
 ["La propagande d'un régime totalitaire…",["contrôle l'information et glorifie le chef","laisse la presse libre","n'existe pas"],"Affiches, radio, films, jeunesse…","Elle encadre les esprits et construit le culte du chef."],
 ["Léon Blum est…",["le chef du gouvernement du Front populaire","le dirigeant de l'URSS","un général de la Grande Guerre"],"1936, en France.","Président du Conseil du Front populaire en 1936."]]);
Q("hg05",[
 ["La Déclaration des droits de l'homme et du citoyen date de…",["1789","1905","1958"],"La Révolution française.","1789.","1789 : Déclaration des droits de l'homme"],
 ["La devise de la République est…",["Liberté, Égalité, Fraternité","Travail, Famille, Patrie","Un pour tous, tous pour un"],"Elle est sur les mairies et les écoles.","Liberté, Égalité, Fraternité. « Travail, Famille, Patrie » était celle du régime de Vichy."],
 ["L'État de droit, c'est…",["tout le monde, même l'État, doit respecter la loi","l'État fait ce qu'il veut","seuls les citoyens respectent la loi"],"« De droit » : soumis au droit.","Personne n'est au-dessus de la loi."],
 ["Le pluralisme, c'est…",["plusieurs partis et opinions ont le droit d'exister","un seul parti","le vote obligatoire"],"Le contraire d'un régime à parti unique.","Plusieurs partis, plusieurs journaux, plusieurs opinions."],
 ["Qui vérifie que les lois respectent la Constitution ?",["le Conseil constitutionnel","le Sénat","le maire"],"Son nom contient le mot « Constitution ».","Le Conseil constitutionnel."]]);
Q("hg07",[
 ["Le général de Gaulle quitte le pouvoir en…",["1969","1958","1981"],"Après un référendum perdu.","1969, après l'échec de son référendum."],
 ["Sous de Gaulle, la France se dote…",["de l'arme nucléaire","du droit de vote des femmes","de la laïcité"],"Une politique d'indépendance.","La bombe atomique, pour l'indépendance de la France."],
 ["La première cohabitation a lieu en…",["1986","1981","1958"],"Mitterrand et Jacques Chirac.","1986 : Mitterrand président, Chirac Premier ministre."],
 ["L'abolition de la peine de mort en France date de…",["1981","1958","1944"],"Robert Badinter, sous Mitterrand.","1981."],
 ["Sous la Ve République, le président…",["a des pouvoirs importants et peut dissoudre l'Assemblée","n'a aucun pouvoir","est nommé par le roi"],"De Gaulle voulait un exécutif fort.","Un président fort : il nomme le Premier ministre, peut dissoudre l'Assemblée, recourir au référendum."]]);

/* ---------- SVT (8 décembre 2026) ---------- */
Q("svt01",[
 ["Dans les étapes de la réponse immunitaire, l'infection, c'est…",["la multiplication des microbes dans le corps","l'entrée des microbes dans le corps","la fabrication des anticorps"],"Il y a d'abord la contamination, puis l'infection. Laquelle vient en premier ?","L'entrée des microbes, c'est la contamination. L'infection, c'est quand ils se multiplient dans le corps.","Contamination = entrée · infection = multiplication"],
 ["Un antigène, c'est…",["une molécule reconnue comme étrangère par le corps","une protéine en forme de Y fabriquée par le corps","un médicament contre les bactéries"],"Ce n'est pas le corps qui le fabrique : il le reconnaît.","L'antigène est la molécule étrangère, par exemple à la surface d'une bactérie. La protéine en Y, c'est l'anticorps.","Antigène = molécule reconnue comme étrangère"],
 ["Un anticorps agit contre…",["un seul antigène","tous les microbes","les bactéries seulement, comme un antibiotique"],"Pense à une clé et à une serrure.","Chaque anticorps a une forme qui va avec un seul antigène. L'anticorps du tétanos ne fait rien contre la diphtérie.","Un anticorps = un seul antigène (clé et serrure)"],
 ["Les 4 étapes de la phagocytose, dans l'ordre :",["adhésion, ingestion, digestion, rejet","ingestion, adhésion, digestion, rejet","digestion, adhésion, ingestion, rejet"],"Avant d'avaler le microbe, le phagocyte doit d'abord le toucher.","Le phagocyte se colle au microbe, l'avale, le digère, puis rejette les déchets.","Adhésion, ingestion, digestion, rejet"],
 ["Au 2e contact avec le même microbe, la réponse du corps est…",["plus rapide et plus forte","plus lente et plus faible","exactement la même qu'au 1er contact"],"Qu'est-ce qui reste dans le corps après le 1er contact ?","Des lymphocytes mémoire sont restés : les anticorps arrivent plus vite et en plus grande quantité. C'est le principe du rappel de vaccin."]]);

/* ---------- MATHS, homothétie (8 décembre 2026, soir) ---------- */
Q("m15",[
 ["Homothétie de centre O et de rapport 2 : si OM = 3 cm, combien mesure OM' ?",["6 cm","5 cm","1,5 cm"],"Rapport 2 : deux fois plus loin de O.","OM' = k × OM = 2 × 3 = 6 cm.","OM' = k × OM"],
 ["Une figure d'aire 4 cm² subit une homothétie de rapport 3. Quelle est sa nouvelle aire ?",["36 cm²","12 cm²","7 cm²"],"Les longueurs sont multipliées par k. Et les aires ?","Les aires sont multipliées par k² = 3² = 9 : 4 × 9 = 36 cm².","Longueurs × k · aires × k² · volumes × k³"],
 ["Un solide de volume 5 cm³ subit une homothétie de rapport 2. Quel est son nouveau volume ?",["40 cm³","10 cm³","20 cm³"],"Pour un volume, k est élevé à quelle puissance ?","Les volumes sont multipliés par k³ = 2³ = 8 : 5 × 8 = 40 cm³."],
 ["Par une homothétie de rapport 2, que devient un angle de 40° ?",["il reste 40°","il devient 80°","il devient 20°"],"La figure grandit, mais change-t-elle de forme ?","Une homothétie ne change pas les angles : la figure garde sa forme.","Les angles ne changent pas"],
 ["Dans une homothétie de centre O, si le rapport k est négatif, où se trouve l'image M' ?",["de l'autre côté de O par rapport à M","du même côté que M","toujours sur le point O"],"Le signe moins fait changer de sens.","Avec k négatif, M' passe de l'autre côté du centre O."]]);

/* ---------- PHYSIQUE-CHIMIE, poids et gravitation (9 décembre 2026) ---------- */
Q("pc12",[
 ["Un objet pèse 49 N sur Terre (g = 9,8 N/kg). Quelle est sa masse ?",["5 kg","480,2 kg","0,2 kg"],"On cherche m. Dans P = m × g, il faut donc diviser.","m = P ÷ g = 49 ÷ 9,8 = 5 kg.","m = P ÷ g"],
 ["Avec quel appareil mesure-t-on un poids ?",["un dynamomètre","une balance","un chronomètre"],"Le poids est une force. La balance, elle, mesure une masse.","Le dynamomètre mesure une force, en newtons. La balance mesure une masse, en kilogrammes.","Poids : dynamomètre · masse : balance"],
 ["Sur un graphique, que forment les points qui donnent le poids en fonction de la masse ?",["une droite qui passe par l’origine","une courbe qui descend","une droite horizontale"],"Si la masse double, que devient le poids ?","Le poids et la masse sont proportionnels. Les points sont donc alignés avec l’origine."],
 ["Un objet a un poids de 37 N sur Mars, et une masse de 10 kg. Combien vaut g sur Mars ?",["3,7 N/kg","370 N/kg","9,8 N/kg"],"g, ce sont des newtons PAR kilogramme.","g = P ÷ m = 37 ÷ 10 = 3,7 N/kg. La valeur 9,8 N/kg ne vaut que sur Terre."],
 ["Si la distance entre deux objets est multipliée par 2, la force de gravitation est…",["divisée par 4","divisée par 2","multipliée par 4"],"Dans la formule, on divise par la distance au carré.","La force est divisée par 2² = 4. Plus la distance est grande, plus la force est faible."]]);

/* 15 décembre 2026 : m16, aucune source nouvelle, chapitre en cours en classe */
Q("m16",[
 ["Quel est le volume d'un cône de rayon 3 cm et de hauteur 5 cm, arrondi au cm³ ?",["47 cm³","141 cm³","16 cm³"],"Cône : aire de la base × hauteur ÷ 3. La base est un disque.","π × 3² × 5 ÷ 3 = 15π ≈ 47 cm³. Sans le ÷ 3, on trouverait 141 cm³.","Cône : V = π × r² × h ÷ 3"],
 ["Quel est le volume d'une pyramide à base carrée de 6 cm de côté et de 5 cm de hauteur ?",["60 cm³","180 cm³","10 cm³"],"Calcule d'abord l'aire du carré de base.","Base : 6 × 6 = 36 cm². Puis 36 × 5 ÷ 3 = 60 cm³."],
 ["Combien de litres font 2,5 m³ ?",["2 500 L","250 L","25 000 L"],"1 m³ = 1 000 L.","2,5 × 1 000 = 2 500 L."],
 ["Quelle est l'aire d'un disque de 10 cm de diamètre, arrondie au dixième ?",["78,5 cm²","314,2 cm²","31,4 cm²"],"Le rayon est la moitié du diamètre.","r = 5 cm, donc π × 5² = 25π ≈ 78,5 cm². 31,4 est le périmètre du cercle."],
 ["Quel est le volume d'un prisme droit dont la base a une aire de 12 cm² et la hauteur mesure 10 cm ?",["120 cm³","40 cm³","60 cm³"],"Un prisme est un « solide droit », comme le pavé et le cylindre : pas de division.","Prisme droit : base × hauteur = 12 × 10 = 120 cm³.","Prisme, cylindre : V = aire de la base × h"]]);

/* 15 décembre 2026 (soir) : svt02, aucune source nouvelle, chapitre vu en classe et parmi les moins fournis */
Q("svt02",[
 ["Quelle est la différence entre un nerf et un neurone ?",["le nerf est un câble fait de milliers de prolongements de neurones","le nerf est une seule cellule, le neurone est un câble","il n'y en a pas, ce sont deux mots pour la même chose"],"L'un des deux est une cellule. Lequel ?","Le neurone est la cellule nerveuse. Le nerf est un câble qui réunit des milliers de prolongements de neurones.","Neurone = cellule nerveuse"],
 ["Que fait un nerf moteur ?",["il porte le message du centre nerveux vers les muscles","il porte le message de l'organe des sens vers le centre nerveux","il analyse le message et décide"],"Moteur, comme mouvement : où doit arriver le message ?","Le message moteur part du centre nerveux et va vers l'effecteur, souvent un muscle. Le message sensitif, lui, va vers le centre nerveux.","Sensitif : vers le centre nerveux · moteur : vers le muscle"],
 ["Une personne bouge la main droite. Quel côté du cerveau commande ce mouvement ?",["le côté gauche","le côté droit","les deux côtés, à égalité"],"Les commandes se croisent.","Le côté gauche du cerveau commande le côté droit du corps, et l'inverse.","Les commandes se croisent : gauche ↔ droite"],
 ["Comment s'appelle le long prolongement du neurone qui conduit le message vers les terminaisons ?",["l'axone","la dendrite","le noyau"],"Les petites branches autour du corps cellulaire ont un autre nom.","L'axone est le long prolongement. Les dendrites sont les petites branches autour du corps cellulaire."],
 ["Temps de réaction moyen : 0,20 s après une nuit de 9 h (le témoin), 0,32 s après une nuit de 4 h. Que peut-on en déduire ?",["le manque de sommeil ralentit la réaction","le manque de sommeil accélère la réaction","le sommeil ne change rien à la réaction"],"0,32 s, est-ce plus long ou plus court que 0,20 s ?","La réaction prend 0,12 s de plus que chez le témoin : elle est plus lente. Le système nerveux fonctionne moins vite quand on manque de sommeil."]]);


/* 16 décembre 2026 : svt01, évaluation de cours le 17 décembre (d'après la fiche SVT 01) */
Q("svt01",[
 ["Quels sont les quatre signes de la réaction inflammatoire ?",["rougeur, chaleur, gonflement, douleur","fièvre, toux, fatigue, maux de tête","adhésion, ingestion, digestion, rejet"],"Pense à un doigt piqué par une épine : que vois-tu, que sens-tu ?","La réaction inflammatoire est immédiate, et la même contre tous les microbes. Adhésion, ingestion, digestion et rejet sont les étapes de la phagocytose.","Rougeur, chaleur, gonflement, douleur"],
 ["Que fait un lymphocyte T face à un virus ?",["il détruit les cellules infectées par le virus","il fabrique des anticorps","il avale le virus et le digère"],"Trois globules blancs, trois rôles : B, T et phagocyte.","Le lymphocyte T tue les cellules infectées. Le B fabrique les anticorps, le phagocyte avale les microbes.","B : anticorps · T : détruit les cellules infectées"],
 ["Que deviennent les bactéries quand les anticorps se fixent dessus ?",["elles sont collées en amas, puis mangées par les phagocytes","elles se multiplient plus vite","elles deviennent des lymphocytes mémoire"],"L'anticorps ne finit pas le travail tout seul.","Collées en amas, les bactéries ne peuvent plus agir. Ensuite, les phagocytes les mangent."],
 ["Une souris reçoit le sérum d'un animal guéri du tétanos, puis la bactérie de la diphtérie. Que se passe-t-il ?",["elle meurt, car les anticorps du sérum n'agissent que contre le tétanos","elle survit, car un sérum protège de toutes les maladies","elle survit, car la diphtérie est sans danger"],"Un anticorps va avec combien d'antigènes ?","Les anticorps sont spécifiques : ceux du tétanos ne font rien contre la diphtérie."],
 ["Pourquoi un vaccin ne donne-t-il pas la maladie, tout en protégeant ?",["il contient un microbe atténué ou tué, ou un morceau, avec les mêmes antigènes","il contient des antibiotiques qui tuent le microbe","il contient un microbe d'une autre maladie, sans lien"],"Le corps doit reconnaître le microbe, sans tomber malade.","Le corps reconnaît les antigènes et garde des lymphocytes mémoire. Au vrai contact, la réponse est plus rapide et plus forte."]]);

/* 16 décembre 2026 : pc13, chapitre en cours en classe (QCM pour le 4 janvier), d'après la fiche PC 13 */
Q("pc13",[
 ["Quelle forme d'énergie un objet possède-t-il parce qu'il est en mouvement ?",["l'énergie cinétique","l'énergie potentielle","l'énergie chimique"],"Le même mot grec a donné « cinéma », l'image qui bouge.","L'énergie cinétique est liée au mouvement. L'énergie potentielle est liée à la position.","Cinétique = mouvement · potentielle = position"],
 ["L'eau est retenue en hauteur derrière un barrage, immobile. Quelle forme d'énergie possède-t-elle grâce à sa hauteur ?",["l'énergie potentielle","l'énergie cinétique","l'énergie lumineuse"],"Elle ne bouge pas encore, mais elle est haute.","Grâce à sa hauteur, elle a de l'énergie potentielle. Quand elle tombe, cette énergie devient cinétique."],
 ["Quelle conversion d'énergie une éolienne réalise-t-elle ?",["énergie cinétique en énergie électrique","énergie électrique en énergie cinétique","énergie chimique en énergie électrique"],"Qu'est-ce qui la fait tourner, et que fournit-elle au réseau ?","Elle reçoit l'énergie cinétique du vent et fournit de l'énergie électrique. Une petite partie est perdue en chaleur."],
 ["Un moteur reçoit 500 J et fournit 350 J d'énergie de mouvement. Combien perd-il en chaleur ?",["150 J","850 J","0 J"],"Ce qui entre est égal à tout ce qui sort.","500 − 350 = 150 J. L'énergie perdue n'a pas disparu : elle est partie en chaleur.","E reçue = E utile + E perdue"],
 ["Parmi ces trois sources d'énergie, laquelle n'est pas renouvelable ?",["l'uranium","la géothermie","la biomasse"],"Laquelle vient d'une réserve limitée, dans des mines ?","L'uranium s'épuise, comme le charbon, le pétrole et le gaz. La géothermie (chaleur de la Terre) et la biomasse sont renouvelables."]]);

/* 16 décembre 2026 : a01, verbes irréguliers 1 à 4 à savoir pour le 4 janvier (d'après la liste du professeur) */
Q("a01",[
 ["Quelles sont les trois formes du verbe « enseigner » ?",["teach, taught, taught","teach, teached, teached","think, thought, thought"],"Groupe 4 : la fin en -ght.","teach, taught, taught. « Think, thought, thought » veut dire penser.","teach, taught, taught"],
 ["Quel est le prétérit de « bring » (apporter) ?",["brought","bought","brang"],"Garde le r de bring.","bring, brought, brought. « Bought » vient de buy, acheter : il n'a pas de r.","bring → brought · buy → bought"],
 ["Quelles sont les trois formes du verbe « savoir » ?",["know, knew, known","know, knowed, knowed","know, known, knew"],"Groupe 4 : -ew, puis -own.","know, knew, known, comme grow, grew, grown et throw, threw, thrown.","know, knew, known"],
 ["Quel est le participe passé de « go » ?",["gone","went","goed"],"C'est la troisième colonne, pas la deuxième.","go, went, gone : went est le prétérit, gone est le participe passé.","go, went, gone"],
 ["Comment dit-on « Elle a attrapé la balle » au prétérit ?",["She caught the ball.","She catched the ball.","She catch the ball."],"Catch est dans le groupe 4, avec la fin en -ght.","catch, caught, caught : le verbe est irrégulier, il ne prend pas -ed.","catch, caught, caught"]]);
