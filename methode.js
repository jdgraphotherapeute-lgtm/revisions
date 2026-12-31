/* « Réussir un développement construit » : cinq réflexes, un par écran, puis la rédaction morceau par morceau.
   Trois sujets préparés (SUJETS) et une page « Mon sujet » qui suit les mêmes réflexes avec n'importe quel devoir.
   Pour ajouter un sujet, copier un bloc de SUJETS :
   mots   : le sujet découpé ; ["texte"] = mot sans intérêt ici, ["texte",1,"ce que ça veut dire"] = mot-clé, ["texte",0,"pourquoi non"] = piège
   etapes : [question, [bonne réponse, commentaire], [fausse, pourquoi], [fausse, pourquoi]]
   idees  : ["idée", numéro de la partie (0 = hors sujet), "pourquoi"] */
window.creerMethode=function(A){
const {P,save,esc,mix,app,etapes,maison,retour}=A;
const $=s=>document.querySelector(s);
P.m=P.m||{};
const REFLEXES=["Les mots-clés","La partie du cours","Le tri","Le plan","La question et la réponse","J'écris","Je vérifie"];

const SUJETS=[
{id:"laicite",mat:"EMC",chap:"hg05",titre:"La Constitution et la laïcité",
 mots:[["Montrez comment",0,"C'est la consigne : elle demande d'expliquer avec des preuves. Cherche maintenant de quoi parle le sujet."],["la Constitution",1,"Le texte qui fixe les règles de la République. Celle d'aujourd'hui date de 1958."],["garantit",1,"Garantir, c'est protéger, assurer. Il faut donc dire ce que la Constitution protège, et comment."],["les valeurs de la République",1,"Elles sont dans la devise : liberté, égalité, fraternité."],["à travers l'exemple de",0,"Ces mots annoncent l'exemple. C'est juste après que se trouve le mot-clé."],["la laïcité.",1,"L'exemple imposé. Tout ton devoir doit parler d'elle."]],
 demande:["Avec des mots simples, que demande ce sujet ?",["Expliquer comment la laïcité, inscrite dans la Constitution, protège la liberté, l'égalité et la fraternité","Garde cette phrase en tête : elle va te servir à trier."],["Dire tout ce que je sais sur la République","C'est le piège de la récitation. Le sujet donne un seul exemple : la laïcité."],["Raconter l'histoire des religions en France","Le sujet parle des valeurs de la République, pas de l'histoire des religions."]],
 cours:[["Dans ton cours, quelle partie répond au sujet ?",["Celle qui montre comment la Constitution garantit les valeurs, avec l'exemple de la laïcité","Les mots-clés du sujet se retrouvent presque tous dans ce titre : c'est le bon signe."],["Celle sur les symboles : le drapeau, l'hymne, Marianne","Les symboles représentent la République. Ils n'expliquent pas la laïcité."],["Le chapitre entier","Un sujet correspond presque toujours à une seule partie. Cherche celle qui contient les mots-clés."]],
  ["La définition complète de la laïcité, c'est…",["l'État est neutre, il ne favorise aucune religion, et chacun est libre de croire ou de ne pas croire","Il y a deux morceaux : la neutralité de l'État ET la liberté de chacun."],["chacun a le droit d'avoir une religion","C'est vrai mais incomplet : il manque la neutralité de l'État, et le droit de ne pas croire."],["les religions sont interdites","C'est le contraire : la laïcité protège la liberté de croire."]],
  ["Où la laïcité est-elle écrite dans la Constitution ?",["Dans l'article 1er : « La France est une République indivisible, laïque, démocratique et sociale »","C'est la preuve à citer dans ton devoir."],["Nulle part, seulement dans la loi de 1905","La loi de 1905 sépare les Églises et l'État. Mais le mot « laïque » est aussi dans la Constitution."],["Dans la devise","La devise, c'est liberté, égalité, fraternité. La laïcité aide à les protéger."]]],
 idees:[["Chacun peut croire, ne pas croire ou changer de religion.",1,"C'est la liberté de conscience."],["La loi de 1905 garantit le libre exercice des cultes : chacun peut pratiquer sa religion, dans le respect de l'ordre public.",1,"Pouvoir pratiquer, c'est une liberté."],["Le président est élu au suffrage universel direct.",0,"C'est vrai, mais c'est la démocratie. Il n'y a aucun lien avec la laïcité."],["La loi est la même pour tous, sans distinction de religion.",2,"La même loi pour tous : c'est l'égalité."],["L'État est neutre : il ne favorise et ne paie aucune religion.",2,"Aucune religion n'est avantagée : c'est l'égalité."],["La Marseillaise est l'hymne national.",0,"C'est un symbole. Il ne dit rien sur la laïcité."],["À l'école publique, des élèves de croyances différentes apprennent ensemble.",3,"Vivre ensemble : c'est la fraternité."],["La laïcité demande de respecter les croyances et les opinions des autres.",3,"Le respect des autres, c'est la fraternité."],["La séparation des pouvoirs : faire les lois, les appliquer, juger.",0,"C'est dans le chapitre, mais dans une autre partie. Le sujet parle de la laïcité."]],
 plan:["Quel plan répond au sujet ?",["1. Liberté. 2. Égalité. 3. Fraternité.","Le sujet dit « les valeurs de la République » : les parties sont dans ses mots."],["1. Tout ce que je sais, dans l'ordre où j'y pense.","Une seule grande partie : le lecteur se perd. Il faut un thème par partie."],["1. Le drapeau. 2. L'hymne. 3. La devise.","Ce sont des symboles : ce plan répond à un autre sujet."]],
 parties:["La liberté","L'égalité","La fraternité"],
 question:["Quelle question poser à la fin de l'introduction ?",["Comment la laïcité, inscrite dans la Constitution, protège-t-elle les valeurs de la République ?","Tu as repris les mots-clés et tu en as fait une question."],["Quelles sont les religions en France ?","Aucun mot-clé du sujet n'y est : ni la Constitution, ni les valeurs, ni la laïcité."],["La laïcité est-elle une bonne chose ?","On te demande de montrer « comment », pas de donner ton avis."]],
 fin:["Quelle conclusion répond à cette question ?",["Ainsi, en imposant un État neutre, la laïcité permet à chacun d'être libre, égal aux autres et respecté.","Elle répond à la question, et elle rappelle les trois parties."],["Pour conclure, la France a un président et un Parlement.","Relis la question : elle parle de la laïcité. Cette phrase n'y répond pas."],["Voilà, j'ai parlé de la laïcité.","Il faut donner la réponse, pas dire que c'est fini."]],
 debuts:["La Constitution de 1958 dit que la France est une République laïque. La laïcité, c'est… On peut se demander comment…","D'abord, la laïcité garantit la liberté. En effet… Par exemple…","Ensuite, la laïcité garantit l'égalité. En effet… Par exemple…","Enfin, la laïcité favorise la fraternité. En effet… Par exemple…","Ainsi, la laïcité… (réponds à la question de ton introduction)"],
 modele:["La Constitution de 1958 affirme, dans son article 1er, que la France est une République laïque. La laïcité signifie que l'État est neutre, qu'il ne favorise aucune religion, et que chacun est libre de croire ou de ne pas croire. Comment la laïcité protège-t-elle les valeurs de la République ?",
  "D'abord, la laïcité garantit la liberté. Chacun peut croire, ne pas croire ou changer de religion : c'est la liberté de conscience. Par exemple, la loi de 1905 garantit le libre exercice des cultes, dans le respect de l'ordre public.",
  "Ensuite, la laïcité garantit l'égalité. La loi est la même pour tous, sans distinction de religion. L'État est neutre : il ne favorise et ne paie aucune religion. Par exemple, un agent d'un service public traite tous les usagers de la même façon.",
  "Enfin, la laïcité favorise la fraternité. Elle demande de respecter les croyances et les opinions des autres. Par exemple, à l'école publique, des élèves de croyances différentes apprennent ensemble.",
  "Ainsi, la laïcité inscrite dans la Constitution protège les trois valeurs de la devise : grâce à un État neutre, chacun est libre, égal aux autres et respecté."]},

{id:"civils",mat:"Histoire",chap:"hg02",titre:"Les civils dans la Première Guerre mondiale",
 mots:[["Montrez que",0,"C'est la consigne : elle demande de prouver. Cherche de qui et de quoi parle le sujet."],["les civils",1,"Les personnes qui ne sont pas soldats : femmes, enfants, ouvriers, paysans…"],["sont mobilisés",1,"On les fait participer à la guerre, sans être au front."],["et",0,"Petit mot, mais il annonce une deuxième idée : regarde ce qui suit."],["touchés",1,"Ils souffrent de la guerre : la faim, les violences, la mort."],["pendant",0,"Il annonce la période. Touche plutôt la période elle-même."],["la Première Guerre mondiale.",1,"1914-1918. Tout ce qui est hors de ces dates est hors sujet."]],
 demande:["Avec des mots simples, que demande ce sujet ?",["Prouver que les gens qui ne se battent pas participent à la guerre et en souffrent","Deux verbes, deux idées : participer et souffrir."],["Raconter les grandes batailles","Les batailles, ce sont les soldats. Le sujet parle des civils."],["Expliquer pourquoi la guerre a commencé","Le sujet porte sur ce que vivent les civils pendant la guerre, pas sur ses causes."]],
 cours:[["Dans ton cours, quelle partie répond au sujet ?",["Celle sur l'arrière et les violences contre les civils","L'« arrière », c'est la zone loin du front, où vivent les civils."],["Celle sur les tranchées et Verdun","C'est la vie des soldats, au front."],["Celle sur les traités de paix","C'est après la guerre : 1919."]],
  ["Une guerre totale, c'est…",["une guerre qui mobilise toute la société : soldats, économie, esprits","Cette notion explique pourquoi les civils sont concernés."],["une guerre dans le monde entier","Ça, c'est « mondiale ». « Totale », c'est toute la société."],["une guerre où tout le monde meurt","Totale veut dire que toutes les forces du pays sont utilisées."]]],
 idees:[["Des femmes fabriquent des obus dans les usines : les munitionnettes.",1,"Elles travaillent pour la guerre."],["Les poilus vivent dans les tranchées.",0,"C'est vrai, mais les poilus sont des soldats."],["Les civils prêtent de l'argent à l'État : les emprunts de guerre.",1,"Leur argent sert à payer la guerre."],["Les affiches et les journaux poussent à soutenir la guerre : la propagande.",2,"On agit sur ce que les gens pensent."],["La censure cache les mauvaises nouvelles.",2,"On contrôle ce que les gens savent."],["En 1915, l'Empire ottoman commence le génocide des Arméniens.",3,"Des civils sont tués en masse."],["La bataille de Verdun dure de février à décembre 1916.",0,"C'est une bataille de soldats."],["Des civils manquent de nourriture et de charbon.",3,"Ils souffrent de la guerre."],["Le traité de Versailles est signé en 1919.",0,"La guerre est finie : c'est hors de la période."]],
 plan:["Quel plan répond au sujet ?",["1. Les civils travaillent et paient. 2. On contrôle ce qu'ils pensent. 3. Ils sont victimes.","Les parties 1 et 2 répondent à « mobilisés », la partie 3 à « touchés »."],["1. 1914. 2. 1916. 3. 1918.","Raconter les années ne prouve rien sur les civils."],["1. Les soldats. 2. Les armes. 3. Les batailles.","Aucune de ces parties ne parle des civils."]],
 parties:["Ils travaillent et paient","On contrôle ce qu'ils pensent","Ils sont victimes"],
 question:["Quelle question poser à la fin de l'introduction ?",["Comment les civils participent-ils à la guerre, et comment en souffrent-ils ?","Les deux idées du sujet y sont : mobilisés et touchés."],["Pourquoi la guerre éclate-t-elle en 1914 ?","C'est un autre sujet : les causes de la guerre."],["Comment vivent les soldats au front ?","Le mot-clé « civils » a disparu."]],
 fin:["Quelle conclusion répond à cette question ?",["Ainsi, les civils participent à l'effort de guerre par leur travail et leur argent, et ils en sont aussi les victimes : c'est une guerre totale.","Elle répond aux deux moitiés de la question."],["Pour conclure, l'armistice est signé le 11 novembre 1918.","La date est juste, mais elle ne répond pas à la question sur les civils."],["Ainsi, les soldats ont été très courageux.","La question porte sur les civils."]],
 debuts:["De 1914 à 1918, la Première Guerre mondiale… Les civils sont… On peut se demander comment…","D'abord, les civils travaillent et paient pour la guerre. En effet… Par exemple…","Ensuite, on contrôle ce qu'ils pensent. En effet… Par exemple…","Enfin, les civils sont victimes de la guerre. En effet… Par exemple…","Ainsi, les civils… (réponds à la question de ton introduction)"],
 modele:["De 1914 à 1918, la Première Guerre mondiale est une guerre totale : elle mobilise toute la société. Les civils sont les personnes qui ne sont pas soldats. Comment participent-ils à la guerre, et comment en souffrent-ils ?",
  "D'abord, les civils travaillent et paient pour la guerre. Les usines fabriquent des armes. Par exemple, les munitionnettes sont des femmes qui fabriquent des obus. Les civils prêtent aussi de l'argent à l'État avec les emprunts de guerre.",
  "Ensuite, les États contrôlent ce que les civils pensent. La propagande, avec les affiches et les journaux, pousse à soutenir la guerre. La censure cache les mauvaises nouvelles.",
  "Enfin, les civils sont victimes de la guerre. Beaucoup manquent de nourriture et de charbon. Certains sont tués : à partir de 1915, l'Empire ottoman commet le génocide des Arméniens.",
  "Ainsi, les civils participent à la guerre par leur travail et leur argent, et ils en souffrent aussi. C'est pour cela qu'on parle de guerre totale."]},

{id:"mobilites",mat:"Géographie",chap:"hg08",titre:"Les déplacements dans les aires urbaines",
 mots:[["Expliquez",0,"C'est la consigne : elle demande de donner des raisons. Cherche de quoi parle le sujet."],["pourquoi",1,"Il annonce la première chose à donner : les causes."],["les habitants des aires urbaines",1,"Ceux qui vivent dans une ville, sa banlieue ou les communes autour."],["se déplacent chaque jour",1,"Ce sont les mobilités quotidiennes. « Chaque jour » : donc pas les vacances."],["et",0,"Il annonce une deuxième idée : regarde ce qui suit."],["quels problèmes cela pose.",1,"La deuxième chose à donner : les conséquences."]],
 demande:["Avec des mots simples, que demande ce sujet ?",["Donner les raisons des trajets de tous les jours, puis les problèmes qu'ils créent","Deux demandes : les raisons, puis les problèmes."],["Décrire une grande ville","Décrire ne suffit pas : le sujet demande « pourquoi » et « quels problèmes »."],["Expliquer pourquoi les gens voyagent","Le sujet dit « chaque jour » : les voyages ne comptent pas."]],
 cours:[["Dans ton cours, quelle partie répond au sujet ?",["Celle sur l'étalement urbain et les mobilités","Les gens habitent loin de leur travail : c'est la clé du sujet."],["Celle sur les espaces agricoles","Le sujet parle des aires urbaines."],["Celle sur la France et l'Union européenne","Le sujet se passe à l'échelle d'une ville."]],
  ["Les mobilités pendulaires, ce sont…",["les trajets de chaque jour entre la maison et le travail","Comme un pendule : aller le matin, retour le soir."],["tous les voyages en train","Ce qui compte, c'est le trajet répété chaque jour, pas le transport."],["les déménagements","Un déménagement ne se fait pas tous les jours."]]],
 idees:[["Beaucoup d'habitants vivent en périphérie, où les logements coûtent moins cher.",1,"C'est une raison : ils habitent loin du centre."],["Beaucoup d'emplois sont dans la ville-centre et sa banlieue.",1,"C'est une raison : il faut aller y travailler."],["Les touristes visitent les monuments l'été.",0,"Ce ne sont pas les habitants, et ce n'est pas chaque jour."],["Les routes sont embouteillées le matin et le soir.",2,"C'est un problème causé par les trajets."],["Les voitures polluent l'air.",2,"C'est un problème causé par les trajets."],["Certaines régions agricoles sont peu peuplées.",0,"Le sujet parle des aires urbaines."],["Les zones commerciales sont souvent loin des logements.",1,"C'est une raison : il faut se déplacer pour les achats."],["Les longs trajets coûtent cher et fatiguent.",2,"C'est un problème pour les habitants."]],
 plan:["Quel plan répond au sujet ?",["1. Les raisons des déplacements. 2. Les problèmes.","Le sujet pose deux demandes : deux parties suffisent. Le nombre de parties dépend du sujet."],["1. La voiture. 2. Le train. 3. Le vélo.","Une liste de transports ne dit ni pourquoi, ni quels problèmes."],["1. Paris. 2. Lyon. 3. Marseille.","Une liste de villes ne répond pas au « pourquoi »."]],
 parties:["Les raisons des déplacements","Les problèmes"],
 question:["Quelle question poser à la fin de l'introduction ?",["Pourquoi les habitants se déplacent-ils chaque jour, et quels problèmes cela crée-t-il ?","Les deux demandes du sujet y sont."],["Quelle est la plus grande ville de France ?","Aucun lien avec les déplacements."],["Faut-il interdire les voitures ?","On te demande d'expliquer, pas de donner ton avis."]],
 fin:["Quelle conclusion répond à cette question ?",["Ainsi, les habitants se déplacent parce qu'ils vivent loin de leur travail, et ces trajets créent des embouteillages, de la pollution et de la fatigue.","Elle répond aux deux moitiés de la question."],["Pour conclure, les villes sont de plus en plus belles.","Ce n'est pas la réponse à la question."],["Ainsi, il y a beaucoup de villes en France.","Relis la question : elle parle des déplacements."]],
 debuts:["Une aire urbaine, c'est… Chaque jour, ses habitants… On peut se demander pourquoi…","D'abord, les habitants se déplacent parce que… Par exemple, à… (la ville étudiée en classe)","Ensuite, ces déplacements posent des problèmes. En effet… Par exemple…","Ainsi, les habitants… (réponds à la question de ton introduction)"],
 modele:["Une aire urbaine est formée d'une ville, de sa banlieue et des communes autour, dont beaucoup d'habitants vont travailler en ville. Pourquoi les habitants se déplacent-ils chaque jour, et quels problèmes cela crée-t-il ?",
  "D'abord, les habitants vivent souvent loin de leur travail. Beaucoup s'installent en périphérie, où les logements coûtent moins cher : c'est l'étalement urbain. Mais beaucoup d'emplois restent dans la ville-centre et sa banlieue. Ils font donc chaque jour l'aller-retour : ce sont les mobilités pendulaires. Les zones commerciales sont aussi souvent loin des logements.",
  "Ensuite, ces déplacements posent des problèmes. Matin et soir, les routes sont embouteillées. Les voitures polluent l'air. Les longs trajets coûtent cher et fatiguent les habitants.",
  "Ainsi, les habitants se déplacent chaque jour parce qu'ils vivent loin de leur travail et des commerces. Ces trajets créent des embouteillages, de la pollution et de la fatigue."]}
];

/* ---------- outils ---------- */
const doux=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";
const voir=el=>el&&el.scrollIntoView({behavior:doux(),block:"nearest"});
const enEtape=([q,ok,...non])=>({q,ok:ok[1],choix:[{t:ok[0],ok:true},...non.map(n=>({t:n[0],fb:n[1]}))]});
const sujetTexte=s=>s.mots.map(m=>m[0]).join(" ");
const etat=id=>P.m[id]=P.m[id]||{e:0,t:{}};
const morceaux=n=>["Introduction",...n.map((p,i)=>`Partie ${i+1} : ${p}`),"Conclusion"];
const mailto=(titre,corps)=>`mailto:?subject=${encodeURIComponent(titre)}&body=${encodeURIComponent(corps)}`;

/* Le cadre commun : où j'en suis, le sujet toujours visible, un seul réflexe à la fois */
let ouvert=null; /* { m, revoir } : le devoir en cours, pour revenir à une étape déjà passée */
const loin=m=>Math.max(m.e,m.max||0);
function cadre(titre,sujet,i,corps){
  const m=ouvert.m;m.max=loin(m);
  app.innerHTML=`<button class="retour" id="ret">← ${esc(retour())}</button>
  <section class="copie"><p class="note">${esc(titre)}</p><nav class="choices pas-a-pas" aria-label="Mes étapes">${REFLEXES.map((n,k)=>`<button class="choice" data-e="${k}" ${k===i?'aria-current="step"':""} ${k>m.max?"disabled":""}>${k<m.max&&k!==i?"✓ ":""}${k+1}. ${esc(n)}</button>`).join("")}</nav><p class="note">Touche une étape déjà faite pour la revoir. Ton travail est gardé.</p>
  <h2>${esc(REFLEXES[i])}</h2>${sujet?`<div class="enonce">${esc(sujet)}</div>`:""}<div id="mc" class="mc">${corps}</div><div id="ms" class="mc"></div></section>`;
  $("#ret").onclick=maison;
  app.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{m.e=+b.dataset.e;save();ouvert.revoir()});window.scrollTo({top:0});
}
function continuer(texte,f,html){
  $("#ms").innerHTML=`${html||""}<div class="row"><button class="btn go" id="suite">${esc(texte)}</button></div>`;
  $("#suite").onclick=f;voir($("#suite"));
}
function passer(s,i){const m=etat(s.id);m.max=Math.max(loin(m),i);m.e=i;save();ouvrirSujet(s)}

/* ---------- un sujet préparé ---------- */
function ouvrirSujet(s){ouvert={m:etat(s.id),revoir:()=>ouvrirSujet(s)};[motsCles,partieDuCours,tri,plan,question,(x)=>ecrire(x),verifier][Math.min(etat(s.id).e,6)](s)}

function motsCles(s){
  const total=s.mots.filter(m=>m[1]).length;let n=0;
  cadre(s.titre,"",0,`<p>Touche les ${total} mots-clés du sujet. Sur ta feuille, tu les souligneras.</p><div class="enonce mots">${s.mots.map((m,i)=>`<button data-m="${i}">${esc(m[0])}</button>`).join(" ")}</div><p class="note" id="cpt">0 sur ${total}</p><div id="sens" aria-live="polite"></div><ul class="recap" id="liste"></ul>`);
  app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const m=s.mots[b.dataset.m];
    b.disabled=true;b.classList.add(m[1]?"cle":"pas");
    $("#sens").innerHTML=`<p class="fb ${m[1]?"ok":"non"}">${esc(m[2])}</p>`;
    if(m[1]){n++;$("#cpt").textContent=n+" sur "+total;$("#liste").insertAdjacentHTML("beforeend",`<li><strong>${esc(m[0].replace(/\.$/,""))}</strong> : ${esc(m[2])}</li>`);
      if(n===total){$("#sens").innerHTML="";app.querySelectorAll("[data-m]").forEach(x=>x.disabled=true);
        etapes($("#ms"),[enEtape(s.demande)],()=>{const d=document.createElement("div");d.className="row";d.innerHTML=`<button class="btn go">Chercher dans le cours</button>`;d.firstChild.onclick=()=>passer(s,1);$("#ms").append(d);voir(d)})}}});
}
function partieDuCours(s){
  cadre(s.titre,sujetTexte(s),1,`<p>Un sujet correspond à une partie de ton cours. Ouvre ton classeur, et cherche le titre où tu retrouves les mots-clés.</p>`);
  const box=document.createElement("div");$("#mc").append(box);
  etapes(box,s.cours.map(enEtape),()=>continuer("Trier les idées",()=>passer(s,2)));
}
function tri(s){
  cadre(s.titre,sujetTexte(s),2,`<p>Tout ce qui est dans le cours n'est pas dans le sujet. Pour chaque idée, demande-toi : est-ce qu'elle parle des mots-clés ?</p><div id="carte" class="mc"></div>`);
  const file=mix(s.idees),N=file.length;let faits=0,premier=0;const ratees=new Set();
  (function carte(){
    const x=file[0],c=$("#carte");
    if(!x){c.innerHTML=`<div class="bravo">${premier} sur ${N} triées du premier coup.</div><p>Tu gardes :</p><ul class="recap">${s.idees.filter(k=>k[1]).map(k=>`<li>${esc(k[0])}</li>`).join("")}</ul><p class="note">Les idées écartées sont vraies. Elles serviront pour un autre sujet.</p>`;continuer("Faire le plan",()=>passer(s,3));return}
    c.innerHTML=`<p class="note">Idée ${faits+1} sur ${N}</p><h3>${esc(x[0])}</h3><div class="choices"><button class="choice" data-g="1">Je garde</button><button class="choice" data-g="0">Hors sujet</button></div><div class="out" aria-live="polite"></div>`;
    c.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{
      const juste=(b.dataset.g==="1")===!!x[1];c.querySelectorAll("[data-g]").forEach(y=>y.disabled=true);b.classList.add(juste?"ok":"non");
      c.querySelector(".out").innerHTML=`<p class="fb ${juste?"ok":"non"}">${esc(x[2])}${juste?"":" Cette idée va revenir."}</p><div class="row"><button class="btn go" id="nx">Idée suivante</button></div>`;
      file.shift();if(juste){faits++;if(!ratees.has(x))premier++}else{ratees.add(x);file.push(x)}
      $("#nx").onclick=carte;voir($("#nx"))});
  })();
}
function plan(s){
  cadre(s.titre,sujetTexte(s),3,"");
  etapes($("#mc"),[enEtape(s.plan)],()=>{
    const file=mix(s.idees.filter(x=>x[1])),rang=s.parties.map(()=>[]);
    const box=document.createElement("div");box.className="mc";$("#mc").append(box);
    (function carte(){
      const x=file[0],tableau=`<div class="plan"><ol>${s.parties.map((p,i)=>`<li><strong>${esc(p)}</strong>${rang[i].length?`<ul class="recap">${rang[i].map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}</li>`).join("")}</ol></div>`;
      if(!x){box.innerHTML=`<div class="bravo">Ton plan est prêt.</div>${tableau}`;continuer("Trouver la question",()=>passer(s,4));return}
      box.innerHTML=`<p class="note">Range chaque idée dans sa partie. Encore ${file.length}.</p><h3>${esc(x[0])}</h3><div class="choices">${s.parties.map((p,i)=>`<button class="choice" data-p="${i+1}">${i+1}. ${esc(p)}</button>`).join("")}</div><div class="out" aria-live="polite"></div>${tableau}`;
      box.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{
        if(+b.dataset.p===x[1]){rang[x[1]-1].push(x[0]);file.shift();carte()}
        else{b.classList.add("non");b.disabled=true;box.querySelector(".out").innerHTML=`<p class="indice">${esc(x[2])}</p>`}});
      voir(box);
    })();
  });
}
function question(s){
  cadre(s.titre,sujetTexte(s),4,`<p>L'introduction pose une question. La conclusion donne la réponse. Prépare les deux ensemble, avant d'écrire.</p>`);
  const box=document.createElement("div");$("#mc").append(box);
  etapes(box,[enEtape(s.question),enEtape(s.fin)],()=>continuer("Écrire mon texte",()=>passer(s,5)));
}

/* ---------- écrire, un morceau à la fois ; sert aussi à « Mon sujet » ---------- */
function ecrire(s,k=0){
  const m=etat(s.id),noms=morceaux(s.parties),dernier=k===noms.length-1;
  const aide=k===0?["Je présente le sujet et je définis le mot principal.","Je pose ma question."]
    :dernier?["Je relis la question de mon introduction.","J'y réponds en une ou deux phrases. Pas d'idée nouvelle."]
    :s.idees.filter(x=>x[1]===k).map(x=>x[0]);
  cadre(s.titre,s.sujet||sujetTexte(s),5,`<p class="note">Morceau ${k+1} sur ${noms.length}</p><h3>${esc(noms[k])}</h3>
   ${aide.length?`<div class="plan">${k===0||dernier?"":"<p class=\"note\">Tes idées pour cette partie :</p>"}<ul class="recap">${aide.map(a=>`<li>${esc(a)}</li>`).join("")}</ul></div>`:""}
   ${dernier&&m.t[0]?`<p class="note">Ton introduction : ${esc(m.t[0])}</p>`:""}
   ${dernier&&s.q?`<p>Ta question : <strong>${esc(s.q)}</strong></p>`:""}
   <p class="note">Pour démarrer : ${esc(s.debuts[k])}</p>
   <label class="mc"><span>Écris ici, ou dicte avec le micro du clavier. Tu peux aussi écrire sur ta feuille et laisser vide.</span><textarea id="tx" rows="6">${esc(m.t[k]||"")}</textarea></label>`);
  $("#tx").oninput=()=>{m.t[k]=$("#tx").value;save()};
  $("#ms").innerHTML=`<div class="row"><button class="btn go" id="suite">${dernier?"Vérifier mon texte":"Morceau suivant"}</button>${k?`<button class="btn" id="avant">Morceau d'avant</button>`:""}</div>`;
  $("#suite").onclick=()=>{if(!dernier)ecrire(s,k+1);else if(s.id==="mien"){m.e=6;save();mien()}else passer(s,6)};
  if(k)$("#avant").onclick=()=>ecrire(s,k-1);
}

const CONTROLES=["Mon introduction définit le mot principal et pose une question.","Chaque partie a un seul thème, annoncé dans sa première phrase.","J'ai laissé un alinéa ou une ligne entre les parties.","Chaque partie a un exemple précis.","Dans chaque partie, je retrouve au moins un mot-clé du sujet.","Ma conclusion répond à la question de mon introduction."];
function verifier(s){
  const m=etat(s.id),noms=morceaux(s.parties),ecrits=noms.some((_,k)=>(m.t[k]||"").trim());
  cadre(s.titre,s.sujet||sujetTexte(s),6,`${ecrits?`<div class="modele">${noms.map((n,k)=>`<p class="note">${esc(n)}</p><p class="mien">${esc((m.t[k]||"").trim()||"(sur ma feuille)")}</p>`).join("")}</div>`:`<p>Reprends ta feuille et relis ton texte.</p>`}
   <h3>Coche ce qui est vrai</h3><div class="grille">${CONTROLES.map((c,i)=>`<label class="dv"><input type="checkbox" data-c="${i}" ${(m.c||[]).includes(i)?"checked":""}> <span>${esc(c)}</span></label>`).join("")}</div>
   <p class="fb ok" id="bilan"></p>
   ${s.modele?`<details><summary>Comparer avec un texte possible</summary><div class="modele">${s.modele.map((t,k)=>`<p class="note">${esc(noms[k])}</p><p>${esc(t)}</p>`).join("")}</div></details>`:""}
   <div class="row"><a class="btn go lien" id="mail">Envoyer à maman</a><button class="btn" id="corr">Corriger mon texte</button><button class="btn" id="refaire">${s.id==="mien"?"Préparer un autre sujet":"Recommencer ce sujet"}</button></div>`);
  const maj=()=>{m.c=[...app.querySelectorAll("[data-c]:checked")].map(x=>+x.dataset.c);save();const n=m.c.length;
    $("#bilan").textContent=n===CONTROLES.length?"Les six points sont là. Ton devoir est construit.":`${n} sur ${CONTROLES.length}. Choisis un point qui manque, et corrige seulement celui-là.`;
    $("#mail").href=mailto("Développement construit : "+s.titre,`Sujet : ${s.sujet||sujetTexte(s)}\n\n${noms.map((x,k)=>x+"\n"+((m.t[k]||"").trim()||"(sur ma feuille)")).join("\n\n")}\n\nVérifié : ${n} points sur ${CONTROLES.length}.`)};
  app.querySelectorAll("[data-c]").forEach(x=>x.onchange=maj);maj();
  $("#corr").onclick=()=>{m.e=5;save();ouvert.revoir()};
  /* Deux touches pour effacer : un texte ne doit pas disparaître par erreur */
  $("#refaire").onclick=()=>{const b=$("#refaire");if(!b.dataset.sur&&ecrits){b.dataset.sur=1;b.textContent="Oui, effacer mon texte";return}delete P.m[s.id];save();s.id==="mien"?mien():ouvrirSujet(s)};
}

/* ---------- « Mon sujet » : les mêmes réflexes, avec n'importe quel devoir ---------- */
const CHAMPS=[
 [["sujet","Recopie ou dicte le sujet, en entier.",3],["mots","Quels sont les mots-clés ? Sépare-les par des virgules.",2]],
 [["cours","Dans ton classeur, quel titre contient ces mots-clés ? Écris-le.",2],["def","Dans cette partie, quelle est la définition complète du mot principal ?",3]],
 [["idees","Écris les idées de cette partie du cours, une par ligne, en quelques mots.",7]],
 [["parties","Quels sont tes thèmes ? Deux ou trois, un par ligne.",3]],
 [["q","Transforme le sujet en question, avec les mots-clés.",2],["rep","En une phrase, quelle est ta réponse ? Ce sera ta conclusion.",3]]];
const lignes=t=>(t||"").split("\n").map(x=>x.trim()).filter(Boolean);
function mienSujet(m){const d=m.d||{},p=lignes(d.parties).slice(0,3),r=m.r||{};
  return {id:"mien",titre:"Mon sujet",sujet:d.sujet,q:d.q,parties:p,idees:lignes(d.idees).filter(x=>r[x]).map(x=>[x,r[x]]),
   debuts:[`${d.def?"Définis le mot principal, puis pose ta question : ":"Pose ta question : "}${d.q||""}`,...p.map((x,i)=>`${i===0?"D'abord":i===p.length-1?"Enfin":"Ensuite"}, … (${x}). En effet… Par exemple…`),`Ainsi, ${d.rep||"…"}`]}}
function mien(){
  const m=etat("mien");ouvert={m,revoir:mien};m.d=m.d||{};m.r=m.r||{};
  if(m.e===5){ecrire(mienSujet(m));return}
  if(m.e>=6){verifier(mienSujet(m));return}
  const i=m.e,mots=(m.d.mots||"").split(",").map(x=>x.trim()).filter(Boolean);
  cadre("Mon sujet",i?m.d.sujet:"",i,`${i&&mots.length?`<p class="note">Tes mots-clés : ${mots.map(x=>`<strong>${esc(x)}</strong>`).join(", ")}</p>`:""}
   ${CHAMPS[i].map(([k,q,r])=>`<label class="mc"><span>${esc(q)}</span><textarea data-k="${k}" rows="${r}">${esc(m.d[k]||"")}</textarea></label>`).join("")}<div id="zone" class="mc"></div>`);
  const valeur=()=>CHAMPS[i].every(([k])=>(m.d[k]||"").trim());
  const aller=n=>{m.e=n;save();mien()};
  function zone(){
    const z=$("#zone");
    if(i===2){const l=lignes(m.d.idees);z.innerHTML=l.length?`<p>Relis chaque idée avec tes mots-clés. Touche celles qui sont hors sujet pour les écarter.</p><div class="choices">${l.map((x,n)=>`<button class="choice ${m.r[x]===0?"non":""}" data-i="${n}" aria-pressed="${m.r[x]===0}">${esc(x)}</button>`).join("")}</div>`:"";
      z.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const x=l[b.dataset.i];if(m.r[x]===0)delete m.r[x];else m.r[x]=0;save();zone()})}
    if(i===3){const p=lignes(m.d.parties).slice(0,3),l=lignes(m.d.idees).filter(x=>m.r[x]!==0);
      z.innerHTML=p.length>1?`<p>Range chaque idée : touche le numéro de sa partie.</p>${l.map((x,n)=>`<div><p style="margin:0 0 6px">${esc(x)}</p><div class="choices">${p.map((t,j)=>`<button class="choice ${m.r[x]===j+1?"ok":""}" data-i="${n}" data-j="${j+1}" aria-pressed="${m.r[x]===j+1}">${j+1}. ${esc(t)}</button>`).join("")}</div></div>`).join("")}`:`<p class="indice">Regarde les mots du sujet : ils donnent souvent les parties.</p>`;
      z.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{m.r[l[b.dataset.i]]=+b.dataset.j;save();$("#manque").hidden=true;zone()})}
  }
  zone();
  app.querySelectorAll("[data-k]").forEach(t=>{t.oninput=()=>{m.d[t.dataset.k]=t.value;save();$("#manque").hidden=true};t.onchange=zone});
  $("#ms").innerHTML=`<p class="fb non" id="manque" hidden></p><div class="row"><button class="btn go" id="suite">Étape suivante</button>${i?`<button class="btn" id="avant">Étape d'avant</button>`:""}</div>`;
  $("#suite").onclick=()=>{
    const p=lignes(m.d.parties).length,l=lignes(m.d.idees),nb=Math.min(p,3);
    const pb=!valeur()?"Remplis d'abord les cases, même en quelques mots."
      :i===2&&l.every(x=>m.r[x]===0)?"Garde au moins une idée."
      :i===3&&(p<2||p>3)?"Il faut deux ou trois thèmes, un par ligne."
      :i===3&&l.some(x=>m.r[x]!==0&&!(m.r[x]>=1&&m.r[x]<=nb))?"Il reste une idée à ranger.":"";
    if(pb){$("#manque").hidden=false;$("#manque").textContent=pb;zone();return}
    aller(i+1)};
  if(i)$("#avant").onclick=()=>aller(i-1);
}

/* ---------- l'accueil et les chapitres ---------- */
const avance=id=>{const m=P.m[id];return !m?"":loin(m)>=6?"✓":loin(m)?`Étape ${loin(m)+1} sur ${REFLEXES.length}`:""};
const bouton=(id,t,petit)=>`<button class="chap" data-mt="${id}"><strong>${esc(t)}</strong><span class="pc">${avance(id)}</span><small>${esc(petit)}</small></button>`;
function carte(){return `<section class="mat"><h2>Réussir un développement construit</h2><p class="note">Toujours les mêmes étapes : mots-clés, partie du cours, tri, plan, question et réponse. Puis tu écris un morceau à la fois. Tu peux t'arrêter et reprendre plus tard.</p>
  ${SUJETS.map(s=>bouton(s.id,s.titre,`${s.mat} · entraînement guidé`)).join("")}${bouton("mien","Mon sujet à moi","Pour un devoir donné en classe, dans n'importe quel chapitre")}</section>`}
const boutons=c=>SUJETS.filter(s=>s.chap===c.id).map(s=>`<button class="btn" data-mt="${s.id}">Apprendre à rédiger : ${esc(s.titre)}</button>`).join("");
function brancher(){app.querySelectorAll("[data-mt]").forEach(b=>b.onclick=()=>b.dataset.mt==="mien"?mien():ouvrirSujet(SUJETS.find(s=>s.id===b.dataset.mt)))}
return {carte,boutons,brancher};
};
