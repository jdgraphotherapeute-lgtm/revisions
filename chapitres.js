/* Les chapitres ajoutés le 7 décembre 2026, d'après les fiches du dossier SASHA.
   Format court :
   C(id, matière, titre, fiche, guide ou null, questions)
   guide = {e:"énoncé", s:[ ["question", "bonne réponse", ["fausse","pourquoi"], ["fausse","pourquoi"], "note après la bonne réponse (facultatif)"] ], f:"phrase de fin"}
   question = ["question", ["bonne", "fausse", "fausse"], "indice", "explication", "par cœur (facultatif)"]  — la bonne réponse est toujours la première, l'appli mélange. */
window.CH_PLUS=[];
function C(id,mat,titre,fiche,g,q){
  window.CH_PLUS.push({id,mat,titre,fiche,
    guide:g?{enonce:g.e,fin:g.f,etapes:g.s.map(s=>({q:s[0],ok:s[4]||"",choix:[{t:s[1],ok:true},{t:s[2][0],fb:s[2][1]},{t:s[3][0],fb:s[3][1]}]}))}:null,
    quiz:q.map(x=>({q:x[0],choix:x[1],bonne:0,indice:x[2],ex:x[3],coeur:x[4]||""}))});
}

/* ---------- MATHS ---------- */
C("m01","Maths","Relatifs et fractions","Maths 01",
 {e:"Calculer A = 2/3 + 5/6 et donner le résultat simplifié.",s:[
  ["Pour additionner deux fractions, il faut d'abord…","le même dénominateur",["additionner les numérateurs et les dénominateurs","2/3 + 5/6 ne fait pas 7/9 : on n'additionne jamais les dénominateurs."],["les multiplier","On veut une somme, pas un produit."]],
  ["2/3, avec 6 en dénominateur, c'est…","4/6",["2/6","Si on multiplie le bas par 2, on multiplie aussi le haut par 2."],["5/6","Le numérateur ne se devine pas : 2 × 2 = 4."]],
  ["4/6 + 5/6 = ?","9/6",["9/12","Le dénominateur reste 6 : on ajoute des sixièmes à des sixièmes."],["20/36","On a multiplié au lieu d'additionner."]],
  ["9/6 simplifié, c'est…","3/2",["4/3","Divise 9 et 6 par le même nombre : lequel les divise tous les deux ?"],["1,5/1","Une fraction simplifiée garde des nombres entiers : divise 9 et 6 par 3."]]],
  f:"A = 3/2. Réflexe : toujours chercher si la fraction se simplifie."},
 [["(−3) × (−4) = ?",["12","−12","−7"],"Moins fois moins donne… ?","Deux nombres négatifs multipliés donnent un résultat positif : 12.","Moins × moins = plus"],
  ["−5 + 8 = ?",["3","−13","13"],"Sur une droite graduée, tu pars de −5 et tu avances de 8.","De −5, on avance de 8 : on arrive à 3."],
  ["3/4 × 2/5 = ?",["3/10","5/9","6/9"],"Pour multiplier deux fractions : haut × haut, bas × bas.","3 × 2 = 6 et 4 × 5 = 20 : 6/20, qui se simplifie en 3/10."],
  ["2/3 ÷ 4/5 = ?",["5/6","8/15","6/8"],"Diviser par une fraction, c'est multiplier par son inverse.","2/3 × 5/4 = 10/12 = 5/6.","Diviser par a/b = multiplier par b/a"],
  ["2 + 3 × 4 = ?",["14","20","24"],"Qui passe en premier : l'addition ou la multiplication ?","La multiplication d'abord : 3 × 4 = 12, puis 2 + 12 = 14."]]);

C("m02","Maths","Agrandissement et réduction","Maths 02",
 {e:"Un triangle rectangle a des côtés de 3 cm, 4 cm et 5 cm. On l'agrandit avec un coefficient k = 2,5.",s:[
  ["k = 2,5, c'est…","un agrandissement",["une réduction","Une réduction a un coefficient plus petit que 1. Ici, 2,5 est plus grand que 1."],["ni l'un ni l'autre","Avec k = 1, la figure ne changerait pas. Ici, k vaut 2,5."]],
  ["Le côté de 3 cm devient…","3 × 2,5 = 7,5 cm",["3 + 2,5 = 5,5 cm","Un agrandissement multiplie les longueurs, il n'ajoute pas."],["3 ÷ 2,5 = 1,2 cm","Diviser donnerait une figure plus petite."]],
  ["L'aire est multipliée par…","k² = 6,25",["k = 2,5","Les longueurs sont multipliées par k, mais les aires par k²."],["k³ = 15,625","k³, c'est pour les volumes."]],
  ["L'aire de départ est 3 × 4 ÷ 2 = 6 cm². La nouvelle aire est…","6 × 6,25 = 37,5 cm²",["6 × 2,5 = 15 cm²","Les aires se multiplient par k², pas par k."],["37,5 cm","Une aire s'écrit en cm²."]]],
  f:"Longueurs × k, aires × k², volumes × k³."},
 [["Avec un coefficient k = 0,5, la figure est…",["réduite de moitié","agrandie","inchangée"],"0,5 est-il plus grand ou plus petit que 1 ?","k plus petit que 1 : réduction. Les longueurs sont divisées par 2."],
  ["Si les longueurs sont multipliées par 3, l'aire est multipliée par…",["9","3","27"],"Pour les aires, on utilise k, k² ou k³ ?","Aire × k² = 3² = 9.","Longueurs × k · aires × k² · volumes × k³"],
  ["Si les longueurs sont multipliées par 2, le volume est multiplié par…",["8","2","4"],"Pour les volumes, c'est k³.","2³ = 2 × 2 × 2 = 8."],
  ["Sur un plan à l'échelle 1/100, 1 cm représente…",["1 m","10 cm","100 m"],"1 cm × 100 = combien de cm ? Et en mètres ?","1 × 100 = 100 cm = 1 m."],
  ["Une maquette au 1/50 mesure 20 cm. Le vrai objet mesure…",["10 m","2,5 m","70 cm"],"Le vrai objet est 50 fois plus grand.","20 × 50 = 1 000 cm = 10 m."]]);

C("m03","Maths","Statistiques","Maths 03",
 {e:"Les notes de Tom : 8 ; 12 ; 15 ; 10 ; 15. Calculer la moyenne, la médiane et l'étendue.",s:[
  ["La moyenne, c'est…","la somme ÷ le nombre de notes",["la note du milieu","Ça, c'est la médiane."],["la note la plus fréquente","Ce n'est pas la moyenne : la moyenne utilise toutes les notes."]],
  ["La somme fait 60. La moyenne est…","60 ÷ 5 = 12",["60 ÷ 2 = 30","On divise par le nombre de notes : il y en a 5."],["15","15 est la note qui revient le plus, pas la moyenne."]],
  ["Pour la médiane, on commence par…","ranger les notes dans l'ordre",["prendre la 3e note de la liste","Sans les ranger, la 3e note ne veut rien dire."],["faire la moyenne","La médiane ne se calcule pas comme la moyenne."]],
  ["Rangées : 8 ; 10 ; 12 ; 15 ; 15. La médiane est…","12",["15","Il y a 5 notes : la médiane est celle du milieu, la 3e."],["11","Avec un nombre impair de notes, la médiane est une vraie note de la série."]],
  ["L'étendue est…","15 − 8 = 7",["15 + 8 = 23","L'étendue est un écart : on soustrait."],["15","L'étendue compare la plus grande et la plus petite note."]]],
  f:"Moyenne 12, médiane 12, étendue 7."},
 [["Pour une série de 6 valeurs rangées, la médiane est…",["la moyenne de la 3e et de la 4e","la 3e valeur","la 6e valeur divisée par 2"],"Avec 6 valeurs, il n'y a pas une seule valeur au milieu.","Avec un nombre pair de valeurs, on prend la moyenne des deux du milieu."],
  ["6 élèves sur 24 viennent à vélo. La fréquence est…",["25 %","6 %","4 %"],"6 sur 24, c'est quelle fraction ? Puis en pourcentage ?","6/24 = 1/4 = 0,25 = 25 %."],
  ["L'étendue d'une série, c'est…",["la plus grande valeur moins la plus petite","la valeur du milieu","le nombre de valeurs"],"Le mot « étendue » parle d'un écart.","Étendue = maximum − minimum.","Étendue = max − min"],
  ["La moyenne de 4 ; 6 ; 8 ; 10 est…",["7","28","8"],"Somme, puis division par le nombre de valeurs.","4 + 6 + 8 + 10 = 28, et 28 ÷ 4 = 7."],
  ["Dans 8 ; 10 ; 12 ; 15 ; 15, on remplace le dernier 15 par 20. La médiane…",["reste 12","devient 13","devient 20"],"La valeur du milieu a-t-elle changé ?","La 3e valeur est toujours 12 : la médiane ne bouge pas. La moyenne, elle, augmente."]]);

C("m16","Maths","Aires et volumes","Maths 16",
 {e:"Calculer le volume d'un cylindre de rayon 3 cm et de hauteur 10 cm, puis l'écrire en litres.",s:[
  ["Quelle formule ?","V = π × r² × h",["V = 2 × π × r × h","Ça, c'est l'aire du tour du cylindre, pas son volume."],["V = π × r × h","Le rayon doit être au carré : l'aire du disque est π × r²."]],
  ["r² = ?","3 × 3 = 9",["3 × 2 = 6","Au carré, c'est le nombre multiplié par lui-même."],["3","r² n'est pas r."]],
  ["V = π × 9 × 10 ≈ ?","282,7 cm³",["94,2 cm³","Tu as oublié de multiplier par la hauteur, ou utilisé r au lieu de r²."],["282,7 cm²","Un volume s'écrit en cm³, pas en cm²."]],
  ["En litres, ça fait…","0,2827 L",["2,827 L","1 L = 1 000 cm³ : on divise par 1 000."],["282,7 L","1 cm³ est beaucoup plus petit qu'un litre."]]],
  f:"V ≈ 282,7 cm³ ≈ 0,28 L. Rappel : 1 L = 1 dm³ = 1 000 cm³."},
 [["1 m³ = ?",["1 000 L","100 L","10 L"],"1 L = 1 dm³. Combien de dm³ dans 1 m³ ?","1 m³ = 1 000 dm³ = 1 000 L.","1 L = 1 dm³ · 1 m³ = 1 000 L"],
  ["L'aire d'un disque de rayon r est…",["π × r²","2 × π × r","π × r"],"Une aire, c'est des unités au carré.","π × r² ; 2 × π × r est le périmètre du cercle.","Aire du disque = π × r²"],
  ["Le volume d'un pavé droit est…",["longueur × largeur × hauteur","longueur + largeur + hauteur","longueur × largeur"],"Un volume a trois dimensions.","On multiplie les trois dimensions."],
  ["Le volume d'une pyramide ou d'un cône est…",["aire de la base × hauteur ÷ 3","aire de la base × hauteur","aire de la base × hauteur ÷ 2"],"Une pyramide remplit une partie seulement du prisme qui l'entoure. Quelle part ?","Pyramide et cône : base × hauteur ÷ 3.","Pyramide, cône : B × h ÷ 3"],
  ["1 m² = ?",["10 000 cm²","100 cm²","1 000 cm²"],"1 m = 100 cm, donc 1 m² = 100 cm × 100 cm.","100 × 100 = 10 000 cm²."]]);

/* ---------- FRANÇAIS ---------- */
C("f01","Français","La réécriture","Français 01",
 {e:"Réécrire en remplaçant « il » par « elles » : « Il est arrivé en retard. Il s'est assis sans un mot. »",s:[
  ["Que faut-il souligner d'abord ?","Tout ce qui dépend de « il » : verbes, participes, pronoms",["Seulement le mot « il »","Si tu ne changes que « il », tu oublies les verbes et les participes qui s'accordent avec lui."],["Tout le texte","On souligne seulement ce qui dépend du mot à changer : sinon on change trop de choses."]],
  ["« Il est arrivé » devient…","« Elles sont arrivées »",["« Elles sont arrivés »","Avec l'auxiliaire être, le participe s'accorde avec le sujet : féminin pluriel."],["« Elles est arrivées »","Le verbe aussi passe au pluriel : sont."]],
  ["« Il s'est assis » devient…","« Elles se sont assises »",["« Elles s'est assises »","Le verbe passe au pluriel, et le pronom s' devient se."],["« Elles se sont assis »","Le participe s'accorde : assises, féminin pluriel."]],
  ["« en retard » et « sans un mot »…","ne changent pas",["deviennent « en retards » et « sans des mots »","Ces mots ne dépendent pas de « il » : les changer coûte des points."],["s'accordent au féminin","Ils ne dépendent pas du sujet."]],
  ["À la fin, on recopie…","tout le texte, même les mots qui ne bougent pas",["seulement les mots changés","Un texte incomplet est compté faux."],["seulement la première phrase","Il faut recopier tout le passage."]]],
  f:"« Elles sont arrivées en retard. Elles se sont assises sans un mot. »"},
 [["Une modification en trop…",["coûte des points, autant qu'un oubli","ne compte pas","rapporte un bonus"],"Le correcteur vérifie que tu n'as changé QUE ce qui était demandé.","Changer un mot qui ne devait pas bouger est une erreur."],
  ["« Je prends » avec « il », au passé simple :",["il prit","il prenait","il prena"],"Le passé simple de prendre : je pris, tu pris, il…","Il prit. « Il prenait » est l'imparfait."],
  ["« Ils sont contents » au singulier :",["Il est content","Il est contents","Il sont content"],"Le verbe et l'adjectif changent tous les deux.","Il est content : le verbe et l'adjectif passent au singulier."],
  ["« Le professeur l'a regardé », si « l' » désigne « les nouvelles » :",["Le professeur les a regardées","Le professeur les a regardé","Le professeur l'a regardées"],"Avec avoir, le participe s'accorde avec le COD s'il est placé avant.","« les » (les nouvelles) est placé avant : regardées.","Avoir : accord avec le COD placé avant"],
  ["La réécriture vaut, au brevet…",["10 points sur 50","2 points","rien, c'est un bonus"],"C'est la partie la plus rentable du sujet de français.","10 points pour environ dix minutes : elle demande seulement une méthode."]]);

C("f02","Français","Classes grammaticales","Français 02",
 {e:"« Il marche rapidement vers la gare. » Quelle est la classe du mot « rapidement » ?",s:[
  ["Peut-on mettre « rapidement » au féminin ou au pluriel ?","Non, il ne change jamais",["Oui : « rapidements »","Ce mot ne s'accorde pas : il est invariable."],["Oui : « rapidemente »","Ce mot ne s'accorde pas : il est invariable."]],
  ["À quel mot apporte-t-il une précision ?","Au verbe « marche »",["Au nom « gare »","Il dit COMMENT il marche : il précise le verbe."],["Au pronom « il »","Il dit COMMENT il marche : il précise le verbe."]],
  ["Alors, c'est…","un adverbe",["un adjectif","Un adjectif s'accorde avec un nom. Celui-ci est invariable et précise un verbe."],["une préposition","Une préposition introduit un complément (vers, à, de…)."]]],
  f:"« Rapidement » est un adverbe : invariable, il précise le verbe. Beaucoup d'adverbes finissent en -ment."},
 [["« vers » dans « vers la gare » est…",["une préposition","un adverbe","un nom"],"Il introduit un groupe de mots.","Vers, à, de, dans, pour, sur… sont des prépositions."],
  ["« belle » dans « une belle journée » est…",["un adjectif","un adverbe","un déterminant"],"Il dit comment est la journée, et il s'accorde avec elle.","Il qualifie le nom et s'accorde : adjectif."],
  ["« mais » est…",["une conjonction de coordination","une préposition","un adverbe"],"Mais, ou, et, donc, or, ni, car…","C'est une conjonction de coordination : elle relie deux éléments.","mais, ou, et, donc, or, ni, car"],
  ["« leur » dans « je leur parle » est…",["un pronom","un déterminant","un adjectif"],"Est-il placé devant un nom, ou devant un verbe ?","Devant un verbe, il remplace un nom : pronom. Dans « leur maison », ce serait un déterminant."],
  ["« qui » dans « l'homme qui parle » est…",["un pronom relatif","un pronom interrogatif","une conjonction"],"Pose-t-on une question ? Ou « qui » reprend-il « l'homme » ?","Il reprend « l'homme » et introduit une proposition : pronom relatif."]]);

C("f03","Français","Fonctions","Français 03",
 {e:"« Le chien de Paul mange sa pâtée. » Quelle est la fonction de « sa pâtée » ?",s:[
  ["Quel est le verbe ?","mange",["chien","« Chien » est un nom. Le verbe se conjugue."],["Paul","« Paul » est un nom propre."]],
  ["Qui mange ?","Le chien de Paul : c'est le sujet",["Sa pâtée","La pâtée ne mange pas : elle est mangée."],["Paul","Ce n'est pas Paul qui mange, mais son chien."]],
  ["Il mange quoi ? Sa pâtée. Pas de préposition entre le verbe et ce groupe. Donc…","COD",["COI","Un COI est introduit par une préposition (à, de). Ici, il n'y en a pas."],["Attribut du sujet","Un attribut suit un verbe d'état (être, sembler…). « Manger » n'en est pas un."]]],
  f:"« Sa pâtée » est COD : on le trouve avec « mange quoi ? », sans préposition."},
 [["« Paul semble fatigué. » « fatigué » est…",["attribut du sujet","COD","complément du nom"],"« Sembler » est-il un verbe d'état ?","Après un verbe d'état (être, sembler, paraître, devenir, rester), c'est un attribut du sujet."],
  ["« Je parle à ma sœur. » « à ma sœur » est…",["COI","COD","sujet"],"Il y a une préposition entre le verbe et le complément ?","Je parle à qui ? Introduit par « à » : COI."],
  ["« Demain, je pars. » « Demain » est…",["complément circonstanciel de temps","COD","sujet"],"Peut-on le déplacer ou le supprimer ? Que dit-il ?","Il dit quand, et on peut le déplacer : complément circonstanciel de temps."],
  ["« la maison de mon oncle » : « de mon oncle » est…",["complément du nom","COI","complément circonstanciel"],"Il complète un verbe ou un nom ?","Il précise le nom « maison » : complément du nom."],
  ["« Elle le regarde. » « le » est…",["COD","COI","sujet"],"Elle regarde qui ? Y a-t-il une préposition ?","Elle regarde qui ? le, sans préposition : COD."]]);

C("f05","Français","Méthodes du brevet : compréhension","Français 05",
 {e:"Question du brevet : « Pourquoi le personnage a-t-il peur ? Justifiez votre réponse. »",s:[
  ["Comment commencer la réponse ?","En reprenant les mots de la question",["Par une citation","La citation vient après : d'abord, ta réponse."],["Par « Oui » ou « Non »","Ce n'est pas une question fermée : il faut une vraie phrase."]],
  ["Ensuite ?","Donner la réponse : il a peur parce que…",["Raconter tout le texte","On répond seulement à la question posée."],["Dire ce que j'en pense","On demande ce que dit le texte, pas ton avis."]],
  ["« Justifiez », ça veut dire…","citer le texte entre guillemets, avec la ligne",["répéter la réponse","Justifier, c'est prouver avec le texte."],["donner un exemple de ma vie","La preuve doit venir du texte."]],
  ["Et pour finir ?","Expliquer en quoi la citation prouve la réponse",["Rien, la citation suffit","Une citation seule ne rapporte pas tous les points : il faut l'expliquer."],["Une deuxième question","On termine sur ta réponse."]]],
  f:"Reprendre la question, répondre, citer avec la ligne, expliquer la citation."},
 [["« Relevez » veut dire…",["recopier exactement des mots du texte","expliquer avec ses mots","résumer"],"Relever, c'est prendre quelque chose dans le texte.","On recopie mot pour mot, entre guillemets."],
  ["Une citation s'écrit…",["entre guillemets, avec la ligne","en italique, sans ligne","avec ses propres mots"],"Comment le correcteur sait-il que les mots viennent du texte ?","Entre guillemets, avec le numéro de ligne : « … » (l. 12)."],
  ["Un narrateur interne…",["raconte à travers les yeux d'un personnage","sait tout de tous les personnages","ne dit jamais « je »"],"Interne = à l'intérieur de qui ?","Le lecteur voit ce que voit un personnage, et seulement cela."],
  ["Dans une réponse rédigée, on évite…",["de répondre par un seul mot","les phrases complètes","les citations"],"Le correcteur veut des phrases.","Une réponse rédigée est une phrase complète, qui reprend la question."],
  ["« Quel est le registre de ce passage ? » On répond par…",["le registre et un indice du texte","le nom de l'auteur","le résumé du passage"],"Comique, tragique, lyrique… et une preuve.","On nomme le registre, puis on le justifie par le texte."]]);

/* ---------- HISTOIRE-GÉO-EMC ---------- */
C("hg02","Histoire-Géo-EMC","Première Guerre mondiale","Histoire-Géo-EMC 02",null,
 [["L'armistice est signé le…",["11 novembre 1918","28 juin 1914","28 juin 1919"],"C'est le jour férié de novembre.","11 novembre 1918 : arrêt des combats. Le 28 juin 1919, c'est le traité de Versailles.","11 nov. 1918 : armistice"],
  ["La bataille de Verdun a lieu en…",["1916","1914","1918"],"Elle dure de février à décembre, au milieu de la guerre.","Février à décembre 1916.","1916 : Verdun et la Somme"],
  ["Une guerre totale…",["mobilise toutes les ressources du pays et touche aussi les civils","ne concerne que les soldats","dure moins d'un an"],"Le mot « totale » dit que tout le pays est concerné.","Hommes, économie, moral : tout le pays est mobilisé, et les civils sont touchés."],
  ["La guerre de position, c'est…",["un front figé, avec des tranchées","des armées qui avancent vite","une guerre en mer"],"Après la Marne, les armées s'enterrent.","Le front ne bouge plus : on s'enterre dans les tranchées, de fin 1914 à 1918."],
  ["Le génocide des Arméniens commence en…",["1915","1917","1939"],"C'est pendant la guerre, au début.","Le 24 avril 1915, par l'Empire ottoman."],
  ["L'Union sacrée, c'est…",["tous les partis politiques unis pour soutenir la guerre","l'alliance France, Royaume-Uni, Russie","la fin de la guerre"],"« Union » : qui s'unit ?","Les partis oublient leurs désaccords pour soutenir la guerre. L'alliance, c'est la Triple Entente."]]);

C("hg03","Histoire-Géo-EMC","Méthode de l'analyse de document","Histoire-Géo-EMC 03",
 {e:"On te donne une affiche française de 1915. Question : « Présentez le document, puis expliquez son message. »",s:[
  ["Présenter un document, c'est donner…","sa nature, son auteur, sa date",["ce que j'en pense","Ton avis ne fait pas partie de la présentation."],["un résumé de tout le chapitre","On présente seulement le document."]],
  ["Ici, la nature du document est…","une affiche",["un texte","Regarde ce qu'on t'a donné : c'est une image."],["une photographie","C'est une affiche, faite pour être collée sur les murs."]],
  ["Pour trouver le message, on cherche…","ce que l'auteur veut faire penser ou faire",["la couleur dominante seulement","La couleur peut aider, mais ce n'est pas le message."],["qui a imprimé l'affiche","Ça sert à la présentation, pas au message."]],
  ["Pour justifier, on…","décrit ou cite un élément précis du document",["donne la date de l'armistice","La preuve doit venir du document."],["dit que c'est évident","Il faut toujours une preuve tirée du document."]],
  ["Pour aller plus loin, on ajoute…","une connaissance du cours qui explique le document",["une deuxième affiche inventée","On n'invente rien : on utilise le cours."],["rien de plus","Relier au cours rapporte des points."]]],
  f:"Présenter (nature, auteur, date), dire le message, prouver par le document, relier au cours."},
 [["Une affiche de propagande donne un point de vue…",["orienté : elle veut convaincre","neutre et complet","toujours faux"],"Qui l'a faite, et pour quoi faire ?","Elle veut convaincre : il faut garder un regard critique."],
  ["« Relevez deux informations » : on…",["recopie deux éléments précis du document","résume le document","donne son avis"],"Relever = prendre dans le document.","On prend dans le document, entre guillemets pour un texte."],
  ["La date d'un document sert à…",["le situer dans son contexte historique","décorer la réponse","rien"],"Une affiche de 1915 et une de 1918 disent-elles la même chose ?","Elle permet de relier le document à ce qui se passe à ce moment-là."],
  ["Pour une photographie, on décrit d'abord…",["ce qu'on voit, du premier plan à l'arrière-plan","l'appareil photo","ce qu'on imagine hors du cadre"],"On part de ce qui est visible.","On décrit ce qui est visible, avec ordre, avant d'interpréter."],
  ["Dans la réponse, on cite un texte…",["entre guillemets, avec la ligne","sans guillemets","en le recopiant en entier"],"Comment montrer que les mots ne sont pas de toi ?","Une courte citation entre guillemets, avec la ligne."]]);

C("hg05","Histoire-Géo-EMC","EMC, les règles démocratiques","Histoire-Géo-EMC 05",null,
 [["La loi de séparation des Églises et de l'État (la laïcité) date de…",["1905","1789","1958"],"Début du XXe siècle.","1905 : l'État est neutre et garantit la liberté de croire ou de ne pas croire.","1905 : laïcité"],
  ["Les femmes obtiennent le droit de vote en…",["1944","1848","1974"],"À la fin de la Seconde Guerre mondiale.","1944. En 1848, c'est le suffrage universel masculin.","1944 : vote des femmes"],
  ["La séparation des pouvoirs, ce sont trois pouvoirs confiés à des personnes différentes :",["faire les lois, les appliquer, juger","voter, manifester, pétitionner","l'armée, la police, la justice"],"Le Parlement, le Gouvernement, les juges.","Législatif (lois), exécutif (appliquer), judiciaire (juger)."],
  ["Le Parlement, c'est…",["l'Assemblée nationale et le Sénat","le Président et le Premier ministre","le Conseil constitutionnel"],"Les députés et les sénateurs.","Le Parlement vote les lois : Assemblée nationale + Sénat."],
  ["Depuis 1962, le président est élu…",["au suffrage universel direct","par les députés","par les maires"],"Ce sont tous les citoyens qui votent pour lui.","Tous les citoyens votent directement pour lui.","1962 : président élu au suffrage universel direct"],
  ["La majorité et le droit de vote passent à 18 ans en…",["1974","1958","2000"],"Sous Valéry Giscard d'Estaing.","1974. En 2000, c'est le passage du mandat présidentiel à 5 ans."]]);

C("hg07","Histoire-Géo-EMC","La Ve République","Histoire-Géo-EMC 07",null,
 [["La Ve République naît en…",["1958","1946","1962"],"Avec le général de Gaulle.","1958 : nouvelle Constitution, toujours en vigueur.","1958 : Ve République"],
  ["La première alternance de la Ve République, c'est…",["1981, l'élection de François Mitterrand","1958, le retour de de Gaulle","1969, le départ de de Gaulle"],"La gauche arrive au pouvoir pour la première fois.","1981 : la gauche remplace la droite au pouvoir.","1981 : alternance"],
  ["Une cohabitation, c'est…",["un président et un Premier ministre de camps opposés","deux présidents en même temps","un référendum"],"Ils doivent « habiter ensemble » au pouvoir.","Le président et la majorité des députés ne sont pas du même camp. Première fois en 1986."],
  ["Un référendum, c'est…",["le peuple qui vote directement sur une question","l'élection des députés","un débat au Sénat"],"Le peuple répond par oui ou par non.","Les citoyens répondent eux-mêmes à une question."],
  ["Depuis 2000, le mandat du président dure…",["5 ans","7 ans","4 ans"],"On l'appelle le quinquennat.","5 ans : le quinquennat. Avant, c'était 7 ans."],
  ["Un développement construit fait environ…",["une quinzaine de lignes, avec introduction, paragraphes et conclusion","trois lignes","une liste de dates"],"C'est un petit texte organisé.","Une quinzaine de lignes, organisées, avec des exemples et des dates."]]);

/* ---------- PHYSIQUE-CHIMIE ---------- */
C("pc02","Physique-chimie","Les états de la matière","Physique-chimie 02",null,
 [["La fusion, c'est le passage…",["de solide à liquide","de liquide à gaz","de liquide à solide"],"Un glaçon qui fond.","Solide → liquide. Liquide → solide, c'est la solidification.","Fusion · solidification · vaporisation · liquéfaction"],
  ["Pendant un changement d'état, la masse…",["ne change pas","augmente","diminue"],"Des molécules disparaissent-elles ?","Les molécules sont les mêmes, simplement rangées autrement : la masse est conservée."],
  ["Quand l'eau gèle, son volume…",["augmente","diminue","ne change pas"],"Une bouteille pleine au congélateur peut éclater.","L'eau est une exception : la glace prend plus de place que l'eau liquide."],
  ["Sous pression normale, l'eau pure bout à…",["100 °C","0 °C","37 °C"],"À 0 °C, elle gèle.","100 °C pour l'ébullition, 0 °C pour la solidification."],
  ["Pendant le changement d'état d'un corps pur, la température…",["reste constante (un palier)","monte sans s'arrêter","descend"],"Sur le graphique, la courbe devient plate.","Un palier : la température ne change pas tant que le changement d'état n'est pas fini."]]);

C("pc04","Physique-chimie","Les mélanges","Physique-chimie 04",null,
 [["Un mélange homogène…",["ne laisse voir qu'une seule phase","laisse voir plusieurs phases","est toujours un solide"],"Eau salée ou eau boueuse ?","On ne distingue pas ses constituants à l'œil nu, comme l'eau salée."],
  ["Dans l'eau salée, le sel est…",["le soluté","le solvant","la solution"],"Le solvant est celui qui dissout.","Le sel est dissous : soluté. L'eau est le solvant."],
  ["La masse d'une solution est égale à…",["masse du soluté + masse du solvant","masse du solvant seulement","masse du soluté seulement"],"Le sel disparaît-il vraiment ?","Rien ne disparaît : la masse se conserve."],
  ["Pour séparer du sable de l'eau, on peut…",["filtrer","chauffer jusqu'à 37 °C","ajouter du sel"],"Le filtre retient ce qui n'est pas dissous.","La filtration retient le solide non dissous."],
  ["Une solution saturée…",["ne peut plus dissoudre de soluté","contient seulement de l'eau","est toujours colorée"],"On ajoute du sucre, il en reste au fond.","Au-delà d'une certaine quantité, le soluté ne se dissout plus."]]);

C("pc05","Physique-chimie","Atomes et molécules","Physique-chimie 05",null,
 [["La molécule d'eau H₂O contient…",["2 atomes d'hydrogène et 1 d'oxygène","1 atome d'hydrogène et 2 d'oxygène","2 molécules"],"Le petit chiffre se rapporte à l'atome placé juste avant.","H₂ : deux hydrogènes. O seul : un oxygène."],
  ["La molécule CO₂ contient…",["1 atome de carbone et 2 d'oxygène","2 atomes de carbone et 1 d'oxygène","1 carbone et 1 oxygène"],"Le 2 suit le O.","C : un carbone. O₂ : deux oxygènes. C'est le dioxyde de carbone."],
  ["Un atome est formé…",["d'un noyau et d'électrons","seulement d'électrons","de molécules"],"Au centre, il y a quelque chose, et autour aussi.","Un noyau au centre, des électrons autour."],
  ["Un atome est électriquement…",["neutre","positif","négatif"],"Autant de charges positives que négatives.","Il a autant de charges + dans le noyau que d'électrons : il est neutre."],
  ["O₂ s'appelle…",["le dioxygène","l'ozone","le dioxyde"],"« Di » veut dire deux.","Deux atomes d'oxygène : dioxygène, le gaz qu'on respire."]]);

C("pc06","Physique-chimie","Les transformations chimiques","Physique-chimie 06",
 {e:"Ajuster l'équation : H₂ + O₂ → H₂O",s:[
  ["Combien d'atomes d'oxygène à gauche, et à droite ?","2 à gauche, 1 à droite",["1 à gauche, 1 à droite","O₂ : le 2 compte deux atomes."],["2 à gauche, 2 à droite","Dans H₂O, il n'y a qu'un O."]],
  ["Pour avoir 2 O à droite, on écrit…","2 H₂O",["H₂O₂","On ne change jamais les petits chiffres : ce serait une autre molécule."],["H₂O + O","On ne rajoute pas d'atome isolé : on met un nombre devant la molécule."]],
  ["Maintenant, combien d'hydrogène à droite ?","4",["2","2 H₂O : deux molécules, chacune avec 2 H."],["1","2 × 2 = 4."]],
  ["L'équation ajustée est…","2 H₂ + O₂ → 2 H₂O",["H₂ + O₂ → 2 H₂O","À gauche, il n'y a que 2 H. Il en faut 4."],["2 H₂ + 2 O₂ → 2 H₂O","À gauche, il y aurait 4 O, à droite seulement 2."]]],
  f:"2 H₂ + O₂ → 2 H₂O : autant d'atomes de chaque sorte des deux côtés."},
 [["Dans une transformation chimique…",["les réactifs disparaissent et des produits apparaissent","rien ne change","seul l'état change"],"Ce n'est pas comme un changement d'état.","De nouvelles espèces se forment : les produits."],
  ["Au cours d'une transformation chimique, les atomes…",["se conservent","disparaissent","se transforment en d'autres atomes"],"On ajuste une équation pour quoi ?","Les atomes se réarrangent, mais ils sont tous conservés."],
  ["La masse totale, avant et après…",["est la même","augmente","diminue"],"Si les atomes sont conservés…","Les atomes sont conservés, donc la masse aussi.","Conservation des atomes et de la masse"],
  ["Dans une équation, on ne change jamais…",["les petits chiffres des formules","les nombres devant les molécules","le sens de la flèche"],"Changer H₂O en H₂O₂, c'est changer de molécule.","On ajuste seulement avec les nombres placés devant."],
  ["C + O₂ → CO₂ : les réactifs sont…",["le carbone et le dioxygène","le dioxyde de carbone","le carbone seulement"],"Ils sont à gauche de la flèche.","Réactifs à gauche, produits à droite."]]);

C("pc07","Physique-chimie","Combustions et gaz à effet de serre","Physique-chimie 07",null,
 [["Une combustion a besoin…",["d'un combustible et d'un comburant (le dioxygène)","seulement d'un combustible","seulement de chaleur"],"Une bougie sous un verre s'éteint. Pourquoi ?","Il faut un combustible et du dioxygène, plus une source de chaleur pour démarrer."],
  ["La combustion du carbone produit…",["du dioxyde de carbone","de l'eau","du dioxygène"],"C + O₂ → ?","C + O₂ → CO₂."],
  ["On reconnaît le dioxyde de carbone car…",["il trouble l'eau de chaux","il rallume une bûchette","il fait une détonation"],"Le test avec un liquide clair.","L'eau de chaux devient trouble.","CO₂ : l'eau de chaux se trouble"],
  ["Une combustion incomplète peut produire…",["du monoxyde de carbone, très toxique","de l'oxygène pur","rien de dangereux"],"Un chauffage mal réglé dans une pièce fermée.","Le monoxyde de carbone est un gaz toxique et sans odeur."],
  ["Le dioxyde de carbone est…",["un gaz à effet de serre","un gaz qui refroidit la Terre","un métal"],"Il est lié au réchauffement climatique.","Il retient la chaleur dans l'atmosphère : gaz à effet de serre."]]);

C("pc08","Physique-chimie","Ions, acides et bases","Physique-chimie 08",null,
 [["Une solution de pH 3 est…",["acide","neutre","basique"],"Le pH neutre est 7. 3 est plus petit ou plus grand ?","pH inférieur à 7 : acide.","pH < 7 acide · = 7 neutre · > 7 basique"],
  ["Un ion, c'est…",["un atome qui a perdu ou gagné des électrons","un atome neutre","une molécule d'eau"],"Ce n'est plus neutre.","Il a gagné ou perdu des électrons : il est chargé."],
  ["L'ion Na⁺ a…",["perdu un électron","gagné un électron","gagné un proton"],"Le + veut dire qu'il manque une charge négative.","Il a perdu un électron, qui est négatif : il devient positif."],
  ["Les ions responsables de l'acidité sont…",["les ions H⁺","les ions OH⁻","les ions Na⁺"],"H comme hydrogène.","Plus il y a d'ions H⁺, plus la solution est acide."],
  ["Si on dilue un acide avec de l'eau, son pH…",["se rapproche de 7","descend vers 0","ne change pas"],"L'eau est neutre.","Dilué, l'acide est moins acide : son pH monte vers 7."]]);

C("pc09","Physique-chimie","L'Univers et l'origine de la matière","Physique-chimie 09",null,
 [["La lumière va à environ…",["300 000 km/s","340 m/s","300 km/h"],"340 m/s, c'est le son.","300 000 km par seconde dans le vide.","Lumière : 300 000 km/s"],
  ["Une année-lumière est…",["une distance","une durée","une vitesse"],"C'est le chemin parcouru par la lumière en un an.","La distance parcourue par la lumière en un an."],
  ["Le Soleil est…",["une étoile","une planète","une galaxie"],"Il produit sa propre lumière.","Une étoile : il produit de la lumière. Les planètes la renvoient."],
  ["Les atomes plus lourds que l'hydrogène se sont formés surtout…",["dans les étoiles","dans les océans","dans les volcans"],"« Nous sommes des poussières d'étoiles. »","Ils sont fabriqués au cœur des étoiles."],
  ["L'Univers a environ…",["13,8 milliards d'années","4,5 milliards d'années","6 000 ans"],"4,5 milliards, c'est l'âge de la Terre.","13,8 milliards d'années depuis le Big Bang."]]);

C("pc10","Physique-chimie","Le mouvement et la vitesse","Physique-chimie 10",null,
 [["Un mouvement en ligne droite à vitesse constante est…",["rectiligne uniforme","circulaire accéléré","rectiligne ralenti"],"Deux mots : la forme de la trajectoire, puis la vitesse.","Rectiligne (ligne droite) et uniforme (vitesse constante)."],
  ["Sur une chronophotographie, des points de plus en plus espacés montrent un mouvement…",["accéléré","ralenti","uniforme"],"Entre deux photos, l'objet parcourt plus de distance.","Plus de distance dans le même temps : la vitesse augmente."],
  ["Un passager assis dans un train qui roule est immobile par rapport…",["au train","au quai","aux arbres"],"Le mouvement dépend de ce qu'on prend comme repère.","Par rapport au train, il ne bouge pas ; par rapport au quai, il bouge. C'est le référentiel."],
  ["La formule de la vitesse est…",["v = d ÷ t","v = d × t","v = t ÷ d"],"Des km PAR heure.","v = d ÷ t.","v = d ÷ t"],
  ["Une roue qui tourne a, pour un point du bord, un mouvement…",["circulaire","rectiligne","immobile"],"Quelle forme dessine ce point ?","Il décrit un cercle : mouvement circulaire."]]);

C("pc11","Physique-chimie","Actions et forces","Physique-chimie 11",null,
 [["Une force s'exprime en…",["newtons (N)","kilogrammes (kg)","joules (J)"],"Le kilogramme, c'est pour la masse.","En newtons.","Force en newtons (N)"],
  ["On mesure une force avec…",["un dynamomètre","une balance","un thermomètre"],"Un appareil avec un ressort.","Le dynamomètre ; la balance mesure une masse."],
  ["Les caractéristiques d'une force sont…",["direction, sens, valeur, point d'application","couleur, forme, taille","masse, volume, vitesse"],"On la représente par une flèche.","La flèche montre la direction, le sens, la valeur et le point d'application."],
  ["Un aimant qui attire un clou sans le toucher : c'est une action…",["à distance","de contact","impossible"],"Il y a un contact ?","Sans contact : action à distance, comme le poids."],
  ["Si A exerce une force sur B, alors B exerce sur A…",["une force de même valeur et de sens opposé","rien","une force deux fois plus grande"],"Pousse un mur : tu sens qu'il te repousse.","Les deux forces ont la même valeur, en sens opposé."]]);

C("pc12","Physique-chimie","Le poids et la gravitation","Physique-chimie 12",
 {e:"Un astronaute a une masse de 60 kg. Calculer son poids sur Terre (g = 9,8 N/kg), puis dire ce que devient sa masse sur la Lune.",s:[
  ["Quelle formule ?","P = m × g",["P = m ÷ g","Le poids est un produit : masse fois g."],["P = m + g","On multiplie, on n'additionne pas."]],
  ["P = 60 × 9,8 = ?","588 N",["588 kg","Un poids est une force : il s'écrit en newtons."],["6,1 N","Ça, c'est 60 ÷ 9,8. On multiplie."]],
  ["Sur la Lune, sa masse…","reste 60 kg",["devient 10 kg","La masse, c'est la quantité de matière : elle ne change pas d'un endroit à l'autre."],["devient 96 kg","La masse ne dépend pas de l'astre."]],
  ["Et son poids sur la Lune (g = 1,6 N/kg) ?","60 × 1,6 = 96 N",["588 N","Le poids, lui, dépend de g : sur la Lune, g est plus petit."],["96 kg","Un poids s'écrit en newtons."]]],
  f:"Poids sur Terre 588 N, sur la Lune 96 N. La masse reste 60 kg partout."},
 [["Le poids s'exprime en…",["newtons","kilogrammes","litres"],"Le poids est une force.","Le poids est une force : en newtons. La masse est en kilogrammes.","P = m × g (P en N, m en kg)"],
  ["La masse d'un objet, sur la Lune…",["est la même que sur Terre","est six fois plus petite","est nulle"],"La masse, c'est la quantité de matière.","La quantité de matière ne change pas : la masse non plus."],
  ["Sur Terre, g vaut environ…",["9,8 N/kg","1,6 N/kg","300 000 N/kg"],"1,6 N/kg, c'est sur la Lune.","9,8 N/kg sur Terre, 1,6 N/kg sur la Lune."],
  ["Le poids est dirigé…",["verticalement vers le bas","horizontalement","vers le haut"],"Lâche un stylo.","Vers le centre de la Terre : verticalement vers le bas."],
  ["Quand la distance entre deux objets augmente, la gravitation…",["diminue","augmente","ne change pas"],"Dans la formule, d² est au dénominateur.","Plus ils sont loin, plus l'attraction est faible."]]);

C("pc13","Physique-chimie","Formes d'énergie et conversions","Physique-chimie 13",null,
 [["Un panneau solaire convertit l'énergie…",["lumineuse en énergie électrique","électrique en énergie lumineuse","chimique en énergie thermique"],"Il reçoit la lumière du Soleil.","Il reçoit de la lumière et donne de l'électricité."],
  ["Une pile convertit l'énergie…",["chimique en énergie électrique","électrique en énergie chimique","lumineuse en énergie électrique"],"À l'intérieur, il y a des réactions chimiques.","Énergie chimique → énergie électrique."],
  ["Dans une conversion, l'énergie totale…",["se conserve, mais une partie est perdue en chaleur","disparaît","augmente"],"Un moteur chauffe. Pourquoi ?","Rien ne se perd vraiment : une partie devient de la chaleur, souvent inutile."],
  ["Une source d'énergie renouvelable est…",["le vent","le charbon","le pétrole"],"Elle ne s'épuise pas à notre échelle.","Le vent, le soleil, l'eau ; le charbon et le pétrole s'épuisent."],
  ["L'énergie s'exprime en…",["joules (J)","newtons (N)","watts (W)"],"Le watt, c'est la puissance.","En joules (ou en kWh pour l'électricité).","Énergie en J · puissance en W"]]);

C("pc14","Physique-chimie","Énergie cinétique et sécurité routière","Physique-chimie 14",
 {e:"Une voiture de 1 000 kg roule à 20 m/s. Calculer son énergie cinétique.",s:[
  ["Quelle formule ?","Ec = ½ × m × v²",["Ec = m × v","Il manque le ½, et la vitesse doit être au carré."],["Ec = ½ × m × v","La vitesse doit être au carré."]],
  ["v² = ?","20 × 20 = 400",["20 × 2 = 40","Au carré : le nombre multiplié par lui-même."],["20","v² n'est pas v."]],
  ["Ec = 0,5 × 1 000 × 400 = ?","200 000 J",["10 000 J","Tu as utilisé v au lieu de v²."],["400 000 J","Il manque le ½."]],
  ["Si la vitesse double, l'énergie cinétique est multipliée par…","4",["2","La vitesse est au carré : 2² = 4."],["8","Ce serait vrai avec v³. Ici, c'est v²."]]],
  f:"Ec = 200 000 J. Rouler deux fois plus vite, c'est quatre fois plus d'énergie au moment du choc."},
 [["Dans Ec = ½ × m × v², la vitesse est en…",["m/s","km/h","km"],"Pour avoir des joules, il faut les unités du système international.","En m/s, la masse en kg, et Ec sort en joules.","Ec = ½ × m × v² (kg, m/s → J)"],
  ["La distance d'arrêt est égale à…",["distance de réaction + distance de freinage","distance de freinage seulement","vitesse × 2"],"Deux moments : le temps de réagir, puis le freinage.","On ajoute ce qu'on parcourt avant de freiner et pendant le freinage.","Arrêt = réaction + freinage"],
  ["La fatigue, l'alcool, le téléphone augmentent surtout…",["la distance de réaction","la masse de la voiture","l'adhérence"],"Ils agissent sur le conducteur.","Le conducteur réagit plus tard : la distance de réaction augmente."],
  ["Si la masse double (même vitesse), Ec…",["double","quadruple","ne change pas"],"La masse n'est pas au carré.","Ec est proportionnelle à m : elle double."],
  ["Une route mouillée augmente surtout…",["la distance de freinage","la distance de réaction","la vitesse"],"Les pneus accrochent moins.","Les pneus adhèrent moins : on freine sur une plus longue distance."]]);

C("pc15","Physique-chimie","Circuits en série et en dérivation","Physique-chimie 15",null,
 [["Dans un circuit en série, l'intensité…",["est la même partout","s'additionne","est nulle"],"Il n'y a qu'un seul chemin pour le courant.","Une seule boucle : la même intensité partout.","Série : même I · dérivation : même U"],
  ["Dans un circuit en dérivation, les tensions aux bornes des branches…",["sont égales","s'additionnent","sont nulles"],"Les branches sont branchées entre les deux mêmes points.","Même tension aux bornes de chaque branche."],
  ["En dérivation, l'intensité dans la branche principale…",["est la somme des intensités des branches","est la même que dans chaque branche","est nulle"],"Le courant se partage, puis se regroupe.","I = I₁ + I₂ : c'est la loi d'additivité des intensités."],
  ["Un ampèremètre se branche…",["en série","en dérivation","n'importe comment"],"Le courant doit le traverser.","En série ; le voltmètre, lui, se branche en dérivation."],
  ["En série, si une lampe grille…",["toutes les lampes s'éteignent","seule cette lampe s'éteint","les autres brillent plus"],"Le circuit est ouvert à un endroit.","Le circuit est coupé : plus de courant nulle part."]]);

C("pc17","Physique-chimie","Puissance et énergie électriques","Physique-chimie 17",
 {e:"Une bouilloire de 2 000 W fonctionne 3 minutes. Calculer l'énergie consommée en kWh.",s:[
  ["Quelle formule ?","E = P × t",["E = P ÷ t","L'énergie augmente avec le temps : on multiplie."],["E = U × I","Ça, c'est la puissance P."]],
  ["Pour avoir des kWh, P s'écrit…","2 kW",["2 000 kW","1 kW = 1 000 W : on divise par 1 000."],["0,2 kW","2 000 ÷ 1 000 = 2."]],
  ["Et 3 minutes, en heures ?","0,05 h",["0,03 h","Une heure a 60 minutes : 3 ÷ 60."],["3 h","Ce sont des minutes, pas des heures."]],
  ["E = 2 × 0,05 = ?","0,1 kWh",["6 kWh","Tu as utilisé 3 h au lieu de 0,05 h."],["0,06 kWh","Tu as utilisé 0,03 h au lieu de 0,05 h."]]],
  f:"E = 0,1 kWh. Les quatre lignes : formule, valeurs dans les bonnes unités, résultat, phrase."},
 [["La puissance électrique se calcule par…",["P = U × I","P = U ÷ I","P = R × I"],"Tension et intensité.","P = U × I, en watts si U est en volts et I en ampères.","P = U × I · E = P × t"],
  ["1 kWh = ?",["3 600 000 J","1 000 J","3 600 J"],"1 kW pendant 1 h : 1 000 W × 3 600 s.","1 000 × 3 600 = 3 600 000 J."],
  ["Une lampe de 60 W allumée 10 h consomme…",["0,6 kWh","600 kWh","6 kWh"],"60 W = 0,06 kW.","0,06 × 10 = 0,6 kWh."],
  ["La puissance s'exprime en…",["watts (W)","joules (J)","volts (V)"],"Les appareils l'affichent : 60 W, 2 000 W.","En watts."],
  ["La facture d'électricité compte l'énergie en…",["kWh","kW","V"],"On paie ce qu'on a consommé.","En kilowattheures."]]);

C("pc18","Physique-chimie","La lumière","Physique-chimie 18",null,
 [["Dans un milieu homogène, la lumière se propage…",["en ligne droite","en zigzag","en cercle"],"Un rayon de laser.","En ligne droite."],
  ["La lumière peut se propager…",["dans le vide","seulement dans l'air","seulement dans l'eau"],"Elle nous arrive du Soleil, à travers l'espace.","Elle traverse le vide de l'espace, contrairement au son."],
  ["La lumière blanche est…",["un mélange de couleurs","une seule couleur","sans couleur"],"Un prisme, un arc-en-ciel.","Le prisme la décompose en couleurs."],
  ["La lumière met environ … pour venir du Soleil à la Terre.",["8 minutes","1 seconde","1 an"],"150 millions de km à 300 000 km/s.","Environ 8 minutes."],
  ["Sa vitesse dans le vide est…",["300 000 km/s","340 m/s","1 500 m/s"],"340 m/s, c'est le son dans l'air.","300 000 km/s.","Lumière : 300 000 km/s"]]);

C("pc19","Physique-chimie","Le son et le signal","Physique-chimie 19",
 {e:"Un sonar envoie un son vers le fond de la mer. L'écho revient au bout de 2 s. Le son va à 1 500 m/s dans l'eau. Calculer la profondeur.",s:[
  ["Le son a parcouru…","l'aller et le retour",["seulement l'aller","L'écho est un son qui revient : il a fait le chemin deux fois."],["la moitié de l'aller","Il est allé jusqu'au fond, puis revenu."]],
  ["Quelle formule ?","d = v × t ÷ 2",["d = v × t","Avec v × t, tu as l'aller ET le retour."],["d = v ÷ t","La distance, c'est vitesse × temps."]],
  ["d = 1 500 × 2 ÷ 2 = ?","1 500 m",["3 000 m","C'est l'aller-retour. La profondeur, c'est la moitié."],["750 m","1 500 × 2 = 3 000, puis ÷ 2."]]],
  f:"Profondeur : 1 500 m. Pour un écho, on divise toujours par 2."},
 [["Le son peut-il se propager dans le vide ?",["Non","Oui","Seulement la nuit"],"Dans l'espace, on n'entend pas les explosions.","Il a besoin de matière (air, eau, solide) pour se propager."],
  ["Dans l'air, le son va à environ…",["340 m/s","300 000 km/s","1 500 m/s"],"1 500 m/s, c'est dans l'eau.","340 m/s dans l'air.","Son : 340 m/s dans l'air"],
  ["La fréquence s'exprime en…",["hertz (Hz)","décibels (dB)","mètres (m)"],"Le décibel mesure le niveau sonore.","En hertz ; le niveau sonore, lui, en décibels."],
  ["L'oreille humaine entend de…",["20 Hz à 20 000 Hz","0 Hz à 100 Hz","20 000 Hz à 100 000 Hz"],"Au-dessus, ce sont les ultrasons.","De 20 Hz à 20 000 Hz. Au-delà : ultrasons."],
  ["Le son va plus vite…",["dans l'eau que dans l'air","dans l'air que dans l'eau","dans le vide"],"Compare 340 m/s et 1 500 m/s.","1 500 m/s dans l'eau, 340 m/s dans l'air."]]);

/* ---------- SVT ---------- */
C("svt01","SVT","La réponse immunitaire","SVT 01",
 {e:"Expérience : une souris vaccinée et une souris non vaccinée (le témoin) reçoivent le même microbe. La souris vaccinée survit, la souris témoin meurt.",s:[
  ["« Je constate… » :","la souris vaccinée survit",["les souris sont malades","Trop vague : dis ce qui arrive à la souris vaccinée."],["le vaccin est efficace","Ça, c'est la conclusion. D'abord, on constate."]],
  ["« … alors que le témoin… » :","la souris non vaccinée meurt",["la souris vaccinée survit","Le témoin, c'est la souris non vaccinée."],["n'a rien reçu","Le témoin a reçu le microbe, mais pas le vaccin."]],
  ["« J'en déduis que… » :","le vaccin protège contre ce microbe",["les souris n'aiment pas les microbes","La déduction répond à la question de l'expérience : le rôle du vaccin."],["le microbe est sans danger","Le témoin est mort : le microbe est dangereux."]]],
  f:"Je constate, alors que le témoin, j'en déduis : la méthode de l'expérience en SVT."},
 [["La phagocytose, c'est…",["une cellule qui englobe et digère un microbe","la fabrication d'anticorps","une barrière de la peau"],"« Phago » veut dire manger.","Un phagocyte englobe le microbe et le digère. C'est une réaction rapide."],
  ["Les anticorps sont produits par…",["les lymphocytes B","les globules rouges","les lymphocytes T"],"B comme… ?","Les lymphocytes B fabriquent les anticorps ; les T détruisent les cellules infectées."],
  ["Un vaccin…",["prépare la mémoire immunitaire","tue directement les virus","remplace les globules blancs"],"Pourquoi est-on protégé avant d'être malade ?","Il crée des cellules mémoire : la réponse sera plus rapide la fois suivante."],
  ["Les antibiotiques agissent sur…",["les bactéries, pas les virus","les virus, pas les bactéries","les deux"],"Le slogan : « les antibiotiques, c'est pas automatique ».","Ils sont inefficaces contre les virus (rhume, grippe)."],
  ["La première barrière contre les microbes est…",["la peau et les muqueuses","les anticorps","le vaccin"],"Avant même d'entrer dans le corps.","La peau et les muqueuses empêchent la plupart des microbes d'entrer."]]);

C("svt02","SVT","Le système nerveux et la santé","SVT 02",
 {e:"Le ballon arrive, tu tends les mains. Retrouve le trajet du message nerveux.",s:[
  ["Ce qui capte la stimulation (le ballon qui arrive) :","l'œil, le récepteur",["le cerveau","Le cerveau analyse. Qui VOIT le ballon ?"],["les muscles du bras","Ils répondent, à la fin."]],
  ["Le message part ensuite par…","le nerf sensitif (nerf optique)",["le nerf moteur","Le nerf moteur part du cerveau vers les muscles : c'est plus tard."],["la synapse seulement","La synapse est le contact entre deux neurones, pas un nerf."]],
  ["Qui analyse et décide ?","le cerveau, le centre nerveux",["l'œil","L'œil capte, il ne décide pas."],["le ballon","Le ballon est la stimulation."]],
  ["Le message repart par… vers…","le nerf moteur, vers les muscles du bras",["le nerf optique, vers l'œil","Le nerf optique apporte le message au cerveau, il ne va pas aux muscles."],["la moelle épinière, vers l'œil","La réponse se fait avec les muscles du bras."]]],
  f:"Récepteur → nerf sensitif → centre nerveux → nerf moteur → effecteur."},
 [["Une synapse, c'est…",["la zone de contact entre deux neurones","un nerf","une partie de l'œil"],"Le message passe d'un neurone à un autre.","La zone de contact entre deux neurones.","Synapse = contact entre deux neurones"],
  ["Le long d'un neurone, le message est…",["électrique","chimique","sonore"],"À la synapse, il change de nature.","Électrique le long du neurone, chimique à la synapse."],
  ["À la synapse, le message passe grâce à…",["un neurotransmetteur","un globule rouge","un anticorps"],"Une molécule chimique.","Un neurotransmetteur traverse l'espace entre les deux neurones."],
  ["Un réflexe (retirer la main du feu) est commandé par…",["la moelle épinière","le cerveau","l'œil"],"C'est involontaire et très rapide.","Le réflexe passe par la moelle épinière ; le mouvement volontaire, par le cerveau."],
  ["L'alcool et certaines drogues…",["perturbent la transmission du message nerveux","accélèrent les réflexes","n'ont pas d'effet sur le cerveau"],"Pourquoi est-ce dangereux au volant ?","Ils agissent sur les synapses : les réflexes sont ralentis."]]);

/* ---------- TECHNOLOGIE ---------- */
C("t01","Technologie","La fusée à eau : liaisons et exigences","Technologie 01",null,
 [["Une liaison pivot permet…",["une rotation autour d'un axe","une translation","aucun mouvement"],"Une roue sur son axe, une charnière.","Une seule rotation.","Pivot : 1 rotation · glissière : 1 translation"],
  ["Une liaison glissière permet…",["une translation","une rotation","aucun mouvement"],"Un tiroir.","Un seul mouvement en ligne droite."],
  ["Un encastrement permet…",["aucun mouvement","une rotation","une translation"],"Un aileron collé sur la fusée.","Les deux pièces sont fixées ensemble."],
  ["La fusée enfilée sur le tube de lancement : c'est une liaison…",["pivot glissant","pivot","encastrement"],"Elle peut tourner ET glisser autour du même axe.","Une rotation et une translation autour du même axe."],
  ["Dans un diagramme de contexte, on place…",["le système au centre, les éléments extérieurs autour","les exigences en liste","les pièces et leurs liaisons"],"« Contexte » : ce qui entoure le système.","Le système au centre, reliés par des traits aux éléments extérieurs."],
  ["Une exigence, c'est…",["ce que le système doit faire, ou une règle à respecter","une pièce","un mouvement"],"Dans le diagramme des exigences, chacune a un numéro.","Ce que le système doit faire ou respecter."]]);

/* ---------- ANGLAIS ---------- */
C("a01","Anglais","Verbes irréguliers","Anglais 01",
 {e:"Traduire : « Hier, j'ai perdu mes clés. » puis : « Je n'ai pas perdu mes clés. »",s:[
  ["« Hier » : quel temps ?","le prétérit",["le présent","« Yesterday » demande un temps du passé."],["le futur","C'est hier : c'est passé."]],
  ["Le prétérit de lose :","lost",["losed","Lose est irrégulier : il ne prend pas -ed."],["loose","Loose veut dire « desserré » : c'est un autre mot."]],
  ["La phrase :","I lost my keys yesterday.",["I losed my keys yesterday.","Le prétérit de lose est lost."],["I lose my keys yesterday.","Avec yesterday, il faut le prétérit."]],
  ["À la négation :","I didn't lose my keys.",["I didn't lost my keys.","Après didn't, on revient à la base : lose."],["I not lost my keys.","La négation au prétérit se fait avec didn't."]]],
  f:"Après did ou didn't, jamais le prétérit : on revient à la base verbale."},
 [["build → prétérit :",["built","builded","build"],"« They like [T] » : ça finit par -t.","build, built, built."],
  ["meet → prétérit :",["met","meeted","meat"],"Deux lettres en moins.","meet, met, met."],
  ["read → prétérit :",["read (prononcé « red »)","readed","red"],"Les trois formes s'écrivent pareil.","read, read, read : seule la prononciation change."],
  ["leave → prétérit :",["left","leaved","leaf"],"Le piège numéro un de ta fiche.","leave, left, left (quitter, partir)."],
  ["La bonne question :",["Did you meet him?","Did you met him?","Do you met him?"],"Après did, on revient à la base.","Did + base verbale : Did you meet him?","Après did / didn't : la base verbale"]]);

/* ---------- ESPAGNOL ---------- */
C("e01","Espagnol","L'imparfait","Espagnol 01",
 {e:"Conjuguer hablar à l'imparfait, avec nosotros.",s:[
  ["Le radical de hablar :","habl-",["hablar-","On enlève la terminaison -ar."],["ha-","On enlève seulement -ar."]],
  ["La terminaison pour nosotros, en -ar :","-ábamos",["-abamos","Il manque l'accent : c'est le seul accent des verbes en -ar."],["-íamos","-íamos, c'est pour les verbes en -er et -ir."]],
  ["Donc :","nosotros hablábamos",["nosotros hablabamos","Attention à l'accent sur le á."],["nosotros hablíamos","Hablar est en -ar : -ábamos."]]],
  f:"Nosotros hablábamos. En -ar, le seul accent est sur -ábamos."},
 [["comer, avec yo :",["comía","comaba","comí"],"-er et -ir : terminaisons en -ía.","comía (avec l'accent sur le í)."],
  ["ser, avec nosotros :",["éramos","seríamos","sabamos"],"Ser est l'un des trois irréguliers.","era, eras, era, éramos, erais, eran.","ser, ir, ver : les trois irréguliers"],
  ["ir, avec ellos :",["iban","irían","iraban"],"Ir à l'imparfait : iba…","iba, ibas, iba, íbamos, ibais, iban."],
  ["ver, avec tú :",["veías","vías","verabas"],"Ver garde le « e » : ve-.","veía, veías, veía…"],
  ["« Cuando era niño, ___ al fútbol todos los días. »",["jugaba","jugué","juego"],"Une habitude dans le passé : quel temps ?","Une habitude passée (todos los días) : imparfait, jugaba."]]);


/* ---------- 16 décembre 2026 : leçons vues en classe en décembre, sans fiche SASHA (contenu : programme de 3e) ---------- */
C("m17","Maths","Les fonctions","ton cours de décembre sur les fonctions",
 {e:"On donne la fonction f définie par f(x) = 3x − 5. Calculer l'image de 4, puis trouver l'antécédent de 10.",s:[
  ["Pour calculer l'image de 4, on…","remplace x par 4",["cherche x pour que f(x) = 4","Là, tu chercherais un antécédent de 4. Pour une image, on connaît x."],["multiplie 3x − 5 par 4","4 prend la place de x, il ne multiplie pas toute l'expression."]],
  ["f(4) = ?","3 × 4 − 5 = 7",["34 − 5 = 29","3x veut dire 3 × x, pas un 3 collé à un 4."],["3 × (4 − 5) = −3","Il n'y a pas de parenthèses : la multiplication passe d'abord, puis on enlève 5."]],
  ["Pour trouver l'antécédent de 10, on écrit…","3x − 5 = 10",["f(10) = 3 × 10 − 5","Ça, c'est l'image de 10. Ici, 10 est le résultat."],["3x − 5 = 4","4 servait à la première question. Le résultat voulu est 10."]],
  ["On résout 3x − 5 = 10.","3x = 15, donc x = 5",["3x = 5, donc x = 5/3","Pour faire partir −5, on ajoute 5 des deux côtés : 10 + 5."],["3x = 15, donc x = 12","x est multiplié par 3 : on divise par 3, on n'enlève pas 3."]]],
  f:"f(4) = 7 et l'antécédent de 10 est 5. Pour vérifier : 3 × 5 − 5 = 10."},
 [["f(x) = 2x + 3. Quelle est l'image de 5 ?",["13","16","1"],"Remplace x par 5. La multiplication passe d'abord.","f(5) = 2 × 5 + 3 = 13. Le nombre 1, lui, est l'antécédent de 5."],
  ["f(2) = 7. Comment dit-on cela en français ?",["7 est l'image de 2 par f","2 est l'image de 7 par f","7 est un antécédent de 2 par f"],"Le nombre de départ est dans la parenthèse. L'image, c'est le résultat.","On part de 2, la fonction donne 7 : 7 est l'image de 2.","f(antécédent) = image"],
  ["f(2) = 7. Comment appelle-t-on le nombre 2 ?",["un antécédent de 7","l'image de 7","l'ordonnée de 7"],"« Anté » veut dire avant.","2 est le nombre de départ, avant la fonction : c'est un antécédent de 7."],
  ["g(x) = x². Quelle est l'image de −3 ?",["9","−9","−6"],"(−3)², c'est (−3) × (−3).","(−3) × (−3) = 9 : moins fois moins donne plus."],
  ["Par une fonction, combien d'images un nombre peut-il avoir, au maximum ?",["une seule","deux","autant qu'on veut"],"Si tu calcules f(4) deux fois, trouves-tu deux résultats différents ?","Un nombre a au plus une image. Par contre, un nombre peut avoir plusieurs antécédents.","Une seule image, mais parfois plusieurs antécédents"],
  ["g(x) = x². Quels sont les antécédents de 16 ?",["4 et −4","4 seulement","256"],"Quels nombres, multipliés par eux-mêmes, donnent 16 ?","4 × 4 = 16 et (−4) × (−4) = 16 : il y a deux antécédents. 256 est l'image de 16."],
  ["Dans un tableau : f(0) = 5, f(1) = 3 et f(2) = 1. Quelle est l'image de 1 ?",["3","2","5"],"Cherche le 1 parmi les nombres de départ, dans la parenthèse.","f(1) = 3, donc l'image de 1 est 3. Le nombre 2, lui, est l'antécédent de 1."],
  ["Sur le graphique d'une fonction, sur quel axe lit-on les images ?",["l'axe vertical (les ordonnées)","l'axe horizontal (les abscisses)","les deux axes à la fois"],"On part de x en bas, on va jusqu'à la courbe. Et après ?","On part de l'antécédent sur l'axe horizontal, on rejoint la courbe, puis on lit l'image sur l'axe vertical.","Antécédents : axe horizontal · images : axe vertical"],
  ["h(x) = 4x − 1. Quel est l'antécédent de 11 ?",["3","43","2,5"],"On cherche x pour que 4x − 1 soit égal à 11.","4x − 1 = 11, donc 4x = 12 et x = 3. Le nombre 43 est l'image de 11."],
  ["La courbe de f passe par le point de coordonnées (3 ; 8). Que peut-on écrire ?",["f(3) = 8","f(8) = 3","f(3) = 11"],"Dans des coordonnées, l'abscisse vient en premier.","L'abscisse 3 est l'antécédent, l'ordonnée 8 est l'image : f(3) = 8.","Point de la courbe : (x ; f(x))"]]);

C("f06","Français","Les discours rapportés","ton cours de décembre sur les discours rapportés",
 {e:"Réécrire au discours indirect : Le soldat a dit : « Je partirai demain. »",s:[
  ["La phrase de départ est au discours…","direct",["indirect","Il y a des guillemets : on entend les paroles exactes du soldat."],["indirect libre","Le discours indirect libre n'a ni guillemets ni verbe de parole juste devant."]],
  ["Le début de la nouvelle phrase :","Le soldat a dit que…",["Le soldat a dit : que…","Au discours indirect, il n'y a plus ni deux-points ni guillemets."],["Le soldat a dit si…","« Si » sert à rapporter une question. Ici, c'est une affirmation."]],
  ["« Je » devient…","il",["je","Si tu gardes « je », c'est toi qui pars, et non le soldat."],["tu","On parle du soldat à quelqu'un d'autre : c'est la 3e personne."]],
  ["« partirai » devient, après « a dit »…","partirait",["partait","L'imparfait remplace un présent. Ici, le verbe de départ est au futur."],["est parti","Le soldat n'est pas encore parti quand il parle."],"Après un verbe au passé, le futur devient le conditionnel présent."],
  ["« demain » devient…","le lendemain",["la veille","La veille, c'est le jour d'avant."],["hier","« Hier » est le jour d'avant, et il se compte à partir d'aujourd'hui."]]],
  f:"Le soldat a dit qu'il partirait le lendemain. On a changé la ponctuation, la personne, le temps et le repère de temps."},
 [["Paul dit : « J'ai froid. » À quel discours sont ces paroles ?",["au discours direct","au discours indirect","au discours indirect libre"],"Regarde la ponctuation.","Deux-points et guillemets : les paroles sont rapportées telles quelles, au discours direct."],
  ["Paul dit qu'il a froid. À quel discours sont ces paroles ?",["au discours indirect","au discours direct","au discours indirect libre"],"Y a-t-il des guillemets ? Quel petit mot suit le verbe « dit » ?","Les paroles sont dans une subordonnée introduite par « que » : discours indirect."],
  ["« Il s'arrêta. Comment tenir jusqu'au soir ? Il n'avait plus de forces. » Comment sont rapportées les pensées du personnage ?",["au discours indirect libre","au discours direct","au discours indirect"],"Il n'y a ni guillemets, ni « il se demanda si ».","La question du personnage se glisse dans le récit, sans guillemets ni verbe de parole : discours indirect libre."],
  ["Quels signes de ponctuation annoncent souvent le discours direct ?",["les deux-points et les guillemets","les parenthèses","les points de suspension"],"Ils ouvrent et ferment les paroles.","Les deux-points annoncent les paroles, les guillemets les entourent. Dans un dialogue, un tiret marque le changement de personne.","Discours direct = « : » et guillemets"],
  ["Elle demande : « Est-ce que le train arrive ? » Quelle est la phrase au discours indirect ?",["Elle demande si le train arrive.","Elle demande est-ce que le train arrive ?","Elle demande que le train arrive."],"On peut répondre à la question par oui ou par non. Quel petit mot faut-il ?","Une question à laquelle on répond par oui ou non est introduite par « si ». Le point d'interrogation disparaît."],
  ["Il a dit : « Je suis fatigué. » Au discours indirect, après un verbe au passé, que devient le présent ?",["l'imparfait","le futur","le passé simple"],"Essaie : il a dit qu'il…","Il a dit qu'il était fatigué : le présent devient l'imparfait.","Après un verbe au passé : présent → imparfait"],
  ["Il a dit : « J'ai perdu mon casque. » Au discours indirect, après un verbe au passé, que devient le passé composé ?",["le plus-que-parfait","l'imparfait","le conditionnel présent"],"Il a dit qu'il… son casque. La perte a eu lieu avant.","Il a dit qu'il avait perdu son casque : plus-que-parfait.","Après un verbe au passé : passé composé → plus-que-parfait"],
  ["Ils ont promis : « Nous écrirons. » Quelle est la phrase au discours indirect ?",["Ils ont promis qu'ils écriraient.","Ils ont promis qu'ils écrivaient.","Ils ont promis que nous écrirons."],"« Écrirons » est au futur. Que devient le futur après un verbe au passé ?","Le futur devient le conditionnel présent : écriraient. Et « nous » devient « ils ».","Après un verbe au passé : futur → conditionnel présent"],
  ["Dans un récit au passé, quand on passe au discours indirect, que devient « hier » ?",["la veille","le lendemain","ce jour-là"],"« Hier », c'est le jour d'avant.","Hier → la veille. Demain → le lendemain. Aujourd'hui → ce jour-là.","Hier → la veille · demain → le lendemain · aujourd'hui → ce jour-là"],
  ["L'officier ordonne au soldat : « Sors ! » Quelle est la phrase au discours indirect ?",["L'officier ordonne au soldat de sortir.","L'officier ordonne au soldat si sortir.","L'officier ordonne au soldat : sortir."],"L'impératif disparaît. Par quelle forme du verbe peut-on le remplacer ?","Un ordre se rapporte souvent avec « de » et l'infinitif : de sortir."]]);

/* ---------- 31 décembre 2026 : leçons vues en classe en décembre (contenu : programme du collège, pas le cours du professeur) ---------- */
C("f07","Français","Point de vue et narration","ton cours sur les focalisations et les types de narrateur",
 {e:"« Le soldat serra son fusil. Il avait froid, il pensait à sa mère et se demandait s'il la reverrait. » Trouver le narrateur et la focalisation.",s:[
  ["Le narrateur dit « il ». Est-il un personnage de l'histoire ?","non, il raconte de l'extérieur",["oui, c'est le soldat","Si le soldat racontait, il dirait « je »."],["oui, c'est sa mère","La mère est seulement citée dans les pensées du soldat."],"C'est un récit à la 3e personne."],
  ["Connaît-on les pensées du soldat ?","oui",["non","Relis : « il pensait à sa mère »."],["on ne peut pas savoir","Le texte les donne : cherche le verbe « pensait »."]],
  ["Connaît-on les pensées d'autres personnages ?","non, seulement les siennes",["oui, celles de sa mère","On sait qu'il pense à elle, pas ce qu'elle pense."],["oui, celles de tout le monde","Cherche un autre personnage dont on lit les pensées : il n'y en a pas."]],
  ["La focalisation est donc…","interne",["externe","En focalisation externe, on ne lirait aucune pensée."],["zéro","En focalisation zéro, le narrateur sait tout de tous les personnages."]]],
  f:"Narrateur extérieur à l'histoire, focalisation interne : on suit la scène à travers un seul personnage."},
 [["Que voit-on en focalisation externe ?",["seulement les gestes, les paroles et le décor","les pensées d'un personnage","les pensées de tous les personnages"],"Imagine une caméra posée dans la pièce.","Le narrateur montre ce qu'une caméra filmerait, sans les pensées.","Externe = une caméra"],
  ["Que voit-on en focalisation interne ?",["ce que voit et pense un seul personnage","ce que pensent tous les personnages","seulement des gestes"],"Interne : on est à l'intérieur de quelqu'un.","On suit un personnage : ce qu'il voit, ressent et pense.","Interne = dans la tête d'un personnage"],
  ["Comment appelle-t-on la focalisation où le narrateur sait tout ?",["la focalisation zéro","la focalisation externe","la focalisation interne"],"On dit aussi que le narrateur est omniscient.","Le narrateur omniscient connaît le passé, l'avenir et les pensées de tous.","Zéro = le narrateur sait tout"],
  ["« J'avançais dans la tranchée. » Quel est le narrateur ?",["un personnage de l'histoire","un narrateur extérieur","forcément l'auteur"],"Qui dit « je » ?","Le narrateur dit « je » : il est personnage du récit. L'auteur, lui, est la personne réelle qui écrit."],
  ["« Un homme entra. Il posa son casque sur la table et ne dit rien. » Quelle est la focalisation ?",["externe","interne","zéro"],"Lis-tu une pensée ou un sentiment ?","Aucune pensée, et l'homme n'est même pas nommé : on voit la scène de l'extérieur."],
  ["« Il ignorait que, dix kilomètres plus loin, son frère vivait ses dernières heures. » Quelle est la focalisation ?",["zéro","interne","externe"],"Le personnage peut-il savoir cela ?","Le narrateur en sait plus que le personnage : il est omniscient."],
  ["Tu écris en focalisation interne. Quel verbe t'aide le plus ?",["il ressentait","il marchait","il portait"],"Cherche un verbe qui montre l'intérieur du personnage.","Les verbes de pensée, de sensation et de sentiment montrent l'intérieur du personnage."],
  ["Tu réécris une scène en focalisation externe. Que dois-tu enlever ?",["les pensées et les sentiments","les dialogues","la description du décor"],"Une caméra ne peut pas les filmer.","On garde les gestes, les paroles et le décor. La peur, par exemple, se montre par des mains qui tremblent."]]);

C("m18","Maths","Théorème de Pythagore","tes révisions de 4e sur Pythagore",
 {e:"ABC est un triangle rectangle en A, avec AB = 6 cm et AC = 8 cm. Calculer BC.",s:[
  ["Quel côté est l'hypoténuse ?","BC",["AB","AB touche l'angle droit en A. L'hypoténuse est en face."],["AC","AC touche l'angle droit en A. L'hypoténuse est en face."]],
  ["L'égalité de Pythagore s'écrit…","BC² = AB² + AC²",["BC = AB + AC","Il manque les carrés."],["AB² = BC² + AC²","L'hypoténuse doit être seule d'un côté."]],
  ["BC² = ?","36 + 64 = 100",["12 + 16 = 28","6² veut dire 6 × 6, pas 6 × 2."],["(6 + 8)² = 196","On met chaque longueur au carré, puis on additionne."]],
  ["BC = ?","10 cm",["100 cm","100, c'est BC². Quel nombre au carré donne 100 ?"],["50 cm","On cherche la racine carrée, pas la moitié."]]],
  f:"BC = 10 cm. Pense à écrire d'abord : « Le triangle ABC est rectangle en A, donc d'après le théorème de Pythagore… »"},
 [["Dans quel triangle peut-on utiliser le théorème de Pythagore ?",["un triangle rectangle","un triangle isocèle","n'importe quel triangle"],"Il faut un angle particulier.","Le théorème parle seulement des triangles rectangles."],
  ["Où se trouve l'hypoténuse ?",["en face de l'angle droit","à côté de l'angle droit","toujours en bas"],"C'est aussi le côté le plus long.","L'hypoténuse est le côté opposé à l'angle droit.","Hypoténuse = en face de l'angle droit, le plus long côté"],
  ["RST est rectangle en S. Quelle égalité est vraie ?",["RT² = RS² + ST²","RS² = RT² + ST²","ST² = RS² + RT²"],"L'hypoténuse ne contient pas la lettre S.","L'angle droit est en S, donc l'hypoténuse est RT."],
  ["L'hypoténuse mesure 13 cm et un côté 5 cm. Quel calcul donne le carré du troisième côté ?",["13² − 5²","13² + 5²","13 − 5"],"On cherche un petit côté.","Pour un petit côté, on soustrait : 169 − 25 = 144, donc il mesure 12 cm."],
  ["Un triangle a des côtés de 9, 12 et 15 cm. Est-il rectangle ?",["oui, car 15² = 9² + 12²","non, car 15 n'est pas égal à 9 + 12","on ne peut pas savoir"],"Compare le carré du plus grand avec la somme des deux autres carrés.","225 = 81 + 144 : d'après la réciproque de Pythagore, il est rectangle."],
  ["Un triangle a des côtés de 4, 5 et 6 cm. Est-il rectangle ?",["non, car 36 n'est pas égal à 41","oui, car les nombres se suivent","oui, car 6 est le plus grand"],"Calcule 6², puis 4² + 5².","6² = 36 et 4² + 5² = 16 + 25 = 41 : l'égalité est fausse, il n'est pas rectangle."],
  ["AB² = 49 et AB est une longueur. AB = ?",["7","24,5","49"],"Quel nombre positif multiplié par lui-même donne 49 ?","7 × 7 = 49, donc AB = √49 = 7."],
  ["À quoi sert la réciproque du théorème de Pythagore ?",["à prouver qu'un triangle est rectangle","à calculer une longueur","à calculer une aire"],"On part des trois longueurs.","Le théorème calcule une longueur, la réciproque prouve l'angle droit."]]);

C("svt03","SVT","Diversité et stabilité génétique","ton cours sur la génétique, et la fiche de ta professeure sur Pronote",
 {e:"Voici un caryotype humain : 46 chromosomes rangés en 23 paires, la dernière paire est XY. Que peut-on en dire ?",s:[
  ["Un caryotype, c'est…","l'ensemble des chromosomes d'une cellule, rangés par paires",["la liste des gènes d'une personne","On voit des chromosomes, pas les gènes un par un."],["une photo de la cellule entière","On ne garde que les chromosomes, classés."]],
  ["46 chromosomes, c'est…","le nombre habituel dans l'espèce humaine",["un nombre trop élevé","23 paires × 2 = 46, c'est le nombre habituel."],["un nombre propre à cet individu","Il est le même chez presque tous les humains."]],
  ["La paire XY indique…","un caryotype de sexe masculin",["un caryotype de sexe féminin","Pour le sexe féminin, la paire est XX."],["une anomalie","XY est une des deux paires sexuelles habituelles."]]],
  f:"C'est un caryotype humain habituel, de sexe masculin : 22 paires communes, plus la paire XY."},
 [["Où se trouvent les chromosomes ?",["dans le noyau des cellules","dans la membrane","dans le sang, hors des cellules"],"C'est là que se trouve l'information génétique.","Les chromosomes sont dans le noyau de la cellule."],
  ["De quoi un chromosome est-il fait ?",["d'ADN","de sucre","de globules rouges"],"Trois lettres.","Un chromosome contient une très longue molécule d'ADN.","Chromosome → ADN"],
  ["Qu'est-ce qu'un gène ?",["une portion de chromosome qui porte une information pour un caractère","un chromosome entier","une cellule"],"C'est plus petit qu'un chromosome.","Un gène est un morceau d'ADN qui intervient dans un caractère héréditaire.","Gène = portion d'ADN qui porte une information"],
  ["Qu'est-ce qu'un allèle ?",["une version d'un gène","une paire de chromosomes","un caractère visible"],"Pense au groupe sanguin : A, B ou O.","Un même gène existe en plusieurs versions : les allèles.","Allèle = version d'un gène"],
  ["Combien de chromosomes contient un spermatozoïde ou un ovule humain ?",["23","46","92"],"La fécondation doit redonner 46.","Chaque cellule reproductrice apporte 23 chromosomes : 23 + 23 = 46."],
  ["Une cellule du corps se divise. Que contiennent les deux nouvelles cellules ?",["la même information génétique que la première","la moitié de l'information chacune","une information différente"],"C'est le mot « stabilité » du titre.","L'ADN est copié avant la division : chaque cellule reçoit les 46 chromosomes."],
  ["Pourquoi des frères et sœurs sont-ils différents ?",["chacun reçoit une combinaison différente des allèles des parents","ils n'ont pas le même nombre de chromosomes","ils n'ont pas les mêmes gènes humains"],"C'est le mot « diversité » du titre.","Les cellules reproductrices sont toutes différentes, et la fécondation se fait au hasard."],
  ["Lequel de ces caractères n'est pas héréditaire ?",["une cicatrice","le groupe sanguin","la couleur naturelle des yeux"],"Lequel vient de la vie, et non des parents ?","Une cicatrice vient d'un évènement : elle ne se transmet pas aux enfants."]]);

C("hg08","Histoire-Géo-EMC","Les aires urbaines en France","ton cours de géographie de décembre",
 null,
 [["De quoi se compose une aire urbaine ?",["d'une ville-centre, de ses banlieues et d'une couronne périurbaine","d'une ville-centre seulement","de champs et de forêts seulement"],"Pars du centre et éloigne-toi.","Du centre vers l'extérieur : ville-centre, banlieues, couronne périurbaine.","Ville-centre + banlieues + couronne périurbaine"],
  ["Qu'est-ce que la périurbanisation ?",["l'extension de la ville sur les campagnes autour","la destruction des villes","le départ des habitants vers l'étranger"],"« Péri » veut dire autour.","Des habitants s'installent autour de la ville, dans des communes auparavant rurales."],
  ["Comment appelle-t-on les trajets quotidiens entre le domicile et le travail ?",["les migrations pendulaires","les migrations internationales","l'exode rural"],"Comme le balancier d'une horloge : aller, retour.","Les migrations pendulaires sont les allers-retours quotidiens domicile-travail.","Migrations pendulaires = domicile-travail, chaque jour"],
  ["Pourquoi beaucoup de familles s'installent-elles en couronne périurbaine ?",["le logement y est moins cher et plus grand","il y a plus d'emplois qu'au centre","il n'y a pas besoin de voiture"],"Compare le prix d'une maison au centre et à la campagne.","On y trouve plus d'espace pour moins cher, mais on dépend souvent de la voiture."],
  ["Qu'est-ce que l'étalement urbain ?",["la ville qui s'étend en surface","la ville qui gagne en hauteur","la ville qui perd des habitants"],"Pense à une tache qui s'étale.","L'étalement urbain est l'extension de la surface de la ville, souvent sur des terres agricoles."],
  ["Quelle est la plus grande aire urbaine de France ?",["Paris","Lyon","Marseille"],"C'est la capitale.","L'aire urbaine de Paris est de loin la plus peuplée. On parle de macrocéphalie parisienne."],
  ["Qu'est-ce qu'une métropole ?",["une grande ville qui concentre population, emplois et pouvoirs de décision","n'importe quelle ville","une ville sans banlieue"],"Pense à Lyon, Lille ou Toulouse.","Une métropole concentre des habitants et des fonctions importantes : entreprises, universités, administrations."],
  ["Quel problème les trajets quotidiens posent-ils ?",["les embouteillages et la pollution","le manque de routes à la campagne","la baisse du prix de l'essence"],"Tout le monde part à la même heure.","Les migrations pendulaires en voiture créent des bouchons, de la pollution et de la fatigue."]]);

C("t02","Technologie","Capteurs et chaînes fonctionnelles","ta synthèse de la séquence 3, « sécuriser le vol »",
 {e:"Une porte automatique détecte une personne, puis s'ouvre. Suivre l'information, puis l'énergie.",s:[
  ["Qui détecte la personne ?","le capteur",["le moteur","Le moteur agit, il ne détecte rien."],["la carte programmable","La carte décide, mais il faut d'abord lui donner une information."],"C'est la fonction « acquérir » (ou « capter »)."],
  ["Qui décide d'ouvrir ?","l'unité de traitement (la carte programmable)",["le capteur","Le capteur donne l'information, il ne décide pas."],["la porte","La porte est ce qui bouge à la fin."],"C'est la fonction « traiter »."],
  ["L'ordre d'ouvrir part vers la chaîne d'énergie. C'est la fonction…","communiquer",["alimenter","Alimenter, c'est fournir l'énergie."],["acquérir","Acquérir, c'est le rôle du capteur."]],
  ["Qui transforme l'énergie électrique en mouvement ?","le moteur",["la pile","La pile alimente, elle ne crée pas de mouvement."],["le capteur","Le capteur est dans la chaîne d'information."],"C'est la fonction « convertir »."]],
  f:"Information : acquérir, traiter, communiquer. Énergie : alimenter, distribuer, convertir, transmettre."},
 [["Quelles sont les trois fonctions de la chaîne d'information ?",["acquérir, traiter, communiquer","alimenter, distribuer, convertir","ouvrir, fermer, attendre"],"On reçoit, on décide, on envoie.","Acquérir (capteur), traiter (carte), communiquer (fils, ondes, écran).","Acquérir, traiter, communiquer"],
  ["Quelles sont les fonctions de la chaîne d'énergie, dans l'ordre ?",["alimenter, distribuer, convertir, transmettre","acquérir, traiter, communiquer","convertir, alimenter, acquérir, traiter"],"On commence par la source d'énergie.","L'énergie est fournie, envoyée au bon moment, transformée, puis transmise.","Alimenter, distribuer, convertir, transmettre"],
  ["À quoi sert un capteur ?",["à transformer une grandeur physique en signal","à fournir de l'énergie","à produire un mouvement"],"Température, lumière, distance…","Un capteur mesure ou détecte une grandeur, et la transforme en signal utilisable par la carte."],
  ["Quel objet est un actionneur ?",["un moteur","un capteur de lumière","une pile"],"Il agit.","Un actionneur transforme l'énergie reçue en action : moteur, vérin, électroaimant."],
  ["Un bouton-poussoir est appuyé ou non. Quel signal donne-t-il ?",["un signal logique, à deux états","un signal analogique","aucun signal"],"Compte le nombre d'états possibles.","Deux états seulement, 0 ou 1 : c'est un signal logique (tout ou rien)."],
  ["Un capteur de température donne une tension qui varie de façon continue. Quel signal est-ce ?",["un signal analogique","un signal logique","un signal lumineux"],"Il peut prendre toutes les valeurs entre deux limites.","Un signal analogique varie de façon continue."],
  ["Sur une carte programmable, où branche-t-on un capteur ?",["sur une entrée","sur une sortie","sur le moteur"],"L'information entre dans la carte.","Un capteur se branche sur une entrée, un actionneur se commande depuis une sortie.","Capteur → entrée · actionneur → sortie"],
  ["Quel élément distribue l'énergie au moteur quand la carte le demande ?",["un relais ou un transistor","un capteur","une roue"],"Il joue le rôle d'un interrupteur commandé.","Le relais ou le transistor laisse passer l'énergie quand il reçoit l'ordre : c'est « distribuer »."]]);

/* ---------- 31 décembre 2026 : leçons vues depuis septembre qui n'avaient pas d'exercices ---------- */
C("f08","Français","L'autobiographie","ton cours de la séquence 1, « Regards sur soi »",null,
 [["Dans une autobiographie, qui est le personnage principal ?",["l'auteur lui-même","un personnage inventé","un ami de l'auteur"],"« Auto » veut dire soi-même.","L'auteur, le narrateur et le personnage sont la même personne.","Auteur = narrateur = personnage"],
  ["Qu'est-ce que le pacte autobiographique ?",["la promesse de dire la vérité sur sa vie","un contrat avec l'éditeur","la promesse de n'écrire que des poèmes"],"Rousseau le fait au début des Confessions.","L'auteur s'engage devant le lecteur à raconter sincèrement sa vie."],
  ["Quel texte est une autobiographie ?",["Les Confessions, de Rousseau","Le Feu, de Barbusse","un roman policier à la 1re personne"],"Dire « je » ne suffit pas.","Rousseau raconte sa propre vie. Le Feu est un roman."],
  ["Dans « À six ans, je croyais aux fées », combien y a-t-il de « je » ?",["deux : l'adulte qui raconte et l'enfant raconté","un seul","trois"],"Qui écrit ? Qui a six ans ?","Le « je » narrateur est adulte, le « je » personnage est enfant."],
  ["Pour quelle raison écrit-on souvent une autobiographie ?",["pour se connaître et laisser un témoignage","pour raconter la vie d'un roi","pour inventer un monde"],"Pense à ce que gagne celui qui écrit.","On écrit pour se comprendre, témoigner, se justifier ou garder ses souvenirs."],
  ["Quelle est la différence entre une biographie et une autobiographie ?",["la biographie est écrite par quelqu'un d'autre","la biographie est inventée","la biographie est plus courte"],"Que veut dire « auto » ?","Dans une biographie, l'auteur raconte la vie d'une autre personne."],
  ["Persepolis, de Marjane Satrapi, est…",["une bande dessinée autobiographique","un roman historique","une biographie"],"Marjane raconte son enfance en Iran.","L'autrice raconte sa propre vie en bande dessinée."],
  ["Comment appelle-t-on un récit écrit au jour le jour ?",["un journal intime","des mémoires","une biographie"],"On y écrit la date.","Le journal s'écrit au fil des jours ; l'autobiographie s'écrit longtemps après."]]);

C("hg09","Histoire-Géo-EMC","Révolutions russes et traités de paix","ton cours sur les conséquences de la guerre",null,
 [["En quelle année ont lieu les deux révolutions russes ?",["1917","1914","1919"],"La guerre n'est pas encore finie.","Février et octobre 1917.","1917 : révolutions russes"],
  ["Que se passe-t-il en février 1917 en Russie ?",["le tsar Nicolas II abdique","Lénine prend le pouvoir","Staline prend le pouvoir"],"C'est la première des deux révolutions.","Le tsar quitte le pouvoir. Lénine le prend en octobre."],
  ["Qui prend le pouvoir en octobre 1917 ?",["Lénine et les bolcheviks","le tsar","Hitler"],"Ce sont des communistes.","Les bolcheviks, dirigés par Lénine, prennent le pouvoir."],
  ["Quel traité est signé avec l'Allemagne le 28 juin 1919 ?",["le traité de Versailles","le traité de Rome","les accords de Matignon"],"Il est signé dans un château.","Le traité de Versailles fixe la paix avec l'Allemagne.","28 juin 1919 : traité de Versailles"],
  ["Que doit accepter l'Allemagne en 1919 ?",["perdre des territoires et payer des réparations","garder toute son armée","diriger la Société des Nations"],"Elle est jugée responsable de la guerre.","Elle perd l'Alsace-Moselle et d'autres territoires, paie et limite son armée."],
  ["Comment les Allemands appellent-ils ce traité ?",["le Diktat","la Victoire","le Pacte"],"Ils n'ont pas pu le discuter.","Ils le vivent comme une paix imposée. Hitler s'en servira."],
  ["À quoi sert la Société des Nations ?",["à maintenir la paix","à reconstruire les villes","à gouverner l'Allemagne"],"C'est l'ancêtre de l'ONU.","Elle doit régler les conflits par la discussion."],
  ["Que deviennent les empires d'Autriche-Hongrie et ottoman ?",["ils disparaissent et de nouveaux États naissent","ils s'agrandissent","ils ne changent pas"],"La carte de l'Europe change beaucoup.","De nouveaux pays apparaissent, comme la Tchécoslovaquie."]]);

C("a02","Anglais","Questions et prétérit","ton cours d'anglais, de septembre à décembre",null,
 [["Comment dit-on « Où es-tu allé ? »",["Where did you go?","Where did you went?","Where you went?"],"Après did, le verbe reprend sa base.","Where + did + you + go.","WH + auxiliaire + sujet + verbe"],
  ["Mets à la négation : « I saw him. »",["I didn't see him.","I didn't saw him.","I not saw him."],"Après didn't, base verbale.","didn't + see."],
  ["Comment dit-on « Il y avait deux chiens » ?",["There were two dogs.","There was two dogs.","There are two dogs."],"Deux chiens : pluriel, au passé.","There were + pluriel."],
  ["« I was sleeping when the phone rang. » Quelle action était en cours ?",["dormir","le téléphone qui sonne","les deux"],"Cherche was + -ing.","was sleeping : l'action en cours. rang : l'action soudaine."],
  ["Que faisais-tu à 21 h ?",["What were you doing at 9 pm?","What did you doing at 9 pm?","What was you doing at 9 pm?"],"Avec you, on emploie were.","were + you + verbe-ing."],
  ["Quel mot pour demander « pourquoi » ?",["why","when","who"],"La réponse commence par because.","Why…? Because…"],
  ["Quelle phrase est au prétérit simple ?",["She played tennis yesterday.","She plays tennis.","She is playing tennis."],"Cherche -ed et un moment passé.","play + ed, avec yesterday."],
  ["Comment réponds-tu « oui » à « Did you travel last summer? »",["Yes, I did.","Yes, I traveled did.","Yes, I do."],"On reprend l'auxiliaire de la question.","Did → Yes, I did / No, I didn't."]]);

C("a03","Anglais","Modaux : should, may, might, must, can't","ton cours de novembre sur Paul",null,
 [["Donne un conseil : « Tu devrais dormir. »",["You should sleep.","You should to sleep.","You shoulds sleep."],"Après un modal, base verbale sans to.","should + sleep.","Modal + base verbale"],
  ["« He might be late. » Que veut-on dire ?",["il sera peut-être en retard","il est sûrement en retard","il ne peut pas être en retard"],"might = possible.","might exprime une possibilité."],
  ["« She must be tired. » Que veut-on dire ?",["elle est sûrement fatiguée","elle n'est pas fatiguée","elle est peut-être fatiguée"],"On en est presque sûr.","must peut exprimer une forte probabilité."],
  ["Comment dit-on « Ce n'est pas possible que ce soit vrai » ?",["It can't be true.","It mustn't be true.","It shouldn't be true."],"L'impossible se dit avec can.","can't be = c'est impossible."],
  ["Comment dit-on « Paul ne devrait pas manger de frites » ?",["Paul shouldn't eat chips.","Paul doesn't should eat chips.","Paul shouldn't eats chips."],"On colle not au modal.","shouldn't + eat."],
  ["Quelle phrase est correcte ?",["He may come.","He mays come.","He may comes."],"Pas de s, nulle part.","Un modal ne prend jamais de s, et le verbe reste à la base."],
  ["Quel mot est le moins sûr ?",["might","must","can't"],"must et can't sont presque certains.","might laisse un vrai doute."],
  ["Mets à la question : « I should call her. »",["Should I call her?","Do I should call her?","Should call I her?"],"On inverse le modal et le sujet.","Should + I + call."]]);

C("e02","Espagnol","Le passé composé","ton cours d'espagnol de septembre",null,
 [["Comment dit-on « j'ai parlé » ?",["he hablado","ha hablado","soy hablado"],"Première personne de haber.","he + hablado.","he, has, ha, hemos, habéis, han"],
  ["Quel est le participe passé de « comer » ?",["comido","comado","comiendo"],"Verbe en -er.","-er et -ir donnent -ido."],
  ["Quel est le participe passé de « hacer » ?",["hecho","hacido","hizo"],"Il est irrégulier.","hacer → hecho.","hecho, dicho, visto, puesto, escrito"],
  ["Comment dit-on « nous avons vu » ?",["hemos visto","habéis visto","hemos veído"],"ver est irrégulier.","hemos + visto."],
  ["Comment dit-on « elle est allée » ?",["ha ido","es ida","ha ida"],"L'auxiliaire est toujours haber.","ha + ido, sans accord."],
  ["Quel est le participe passé de « decir » ?",["dicho","decido","diciendo"],"Il ressemble à hecho.","decir → dicho."],
  ["« Han escrito una carta. » Qui a écrit ?",["ils ou elles","vous","nous"],"Regarde la fin : -n.","han : 3e personne du pluriel."],
  ["Comment dit-on « tu as vécu » ?",["has vivido","ha vivido","has vivado"],"vivir est en -ir.","has + vivido."]]);
