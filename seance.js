/* « Mon étude » : une séance guidée d'1 h 30, qui marche même sans photo de cours et sans devoirs reçus.
   Les devoirs viennent d'un lien préparé par maman (page #maman) ou sont ajoutés par l'élève.
   Ils restent sur l'appareil : ne jamais les écrire dans ce dépôt, qui est public. */
window.creerSeance=function(A){
const {CH,ORDRE,P,save,esc,mix,app,pc,chapitre,cartes,quiz}=A;
const $=s=>document.querySelector(s);
const URL_APPLI="https://jdgraphotherapeute-lgtm.github.io/revisions/";
const MATS=[...ORDRE,"Autre"];
P.dv=P.dv||[];P.cours=P.cours||{};P.coursD=P.coursD||{};

/* min = durée prévue ; mini = durée la plus courte quand on a pris du retard */
const ETAPES=[
 {n:"Je prépare",min:5,mini:3},{n:"Pour demain",min:25,mini:5},{n:"Pause",min:5,mini:3},
 {n:"Mon chapitre",min:25,mini:5},{n:"Pause",min:5,mini:3},{n:"Questions",min:20,mini:5},{n:"Bilan",min:5,mini:3}];
const TOTAL=ETAPES.reduce((s,e)=>s+e.min,0);

/* ---------- dates, en heure locale ---------- */
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const auj=()=>iso(new Date());
const jour=s=>{if(!s)return"sans date";const [a,m,j]=s.split("-").map(Number);return new Date(a,m-1,j).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})};
const heure=t=>new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
const dans=s=>{const [a,m,j]=s.split("-").map(Number),n=new Date();return Math.round((new Date(a,m-1,j)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)};

/* ---------- les devoirs ---------- */
const GENRES={devoir:"Devoir à faire",controle:"Contrôle",cours:"Leçon vue en classe"};
const sansHash=()=>{try{history.replaceState(null,"",location.pathname+(P.cle?"#k="+P.cle:""))}catch(e){location.hash=""}};
const cle=d=>[d.mat,d.txt,d.pour].join("|");
function propre(d){
  if(!d||typeof d!=="object")return null;
  const txt=String(d.txt||"").trim().slice(0,300);if(!txt)return null;
  return {mat:MATS.includes(d.mat)?d.mat:"Autre",txt,pour:/^\d{4}-\d\d-\d\d$/.test(d.pour)?d.pour:"",g:GENRES[d.g]?d.g:"devoir",chap:CH.some(c=>c.id===d.chap)?d.chap:"",...(d.moi?{moi:1}:d.auto?{auto:1}:{})};
}
function ajouter(l){let n=0;for(const x of l){const d=propre(x);if(d&&!P.dv.some(y=>cle(y)===cle(d))){P.dv.push(d);n++;if(d.g==="cours"&&d.chap&&d.mat!=="Autre"&&(d.pour||"")>=(P.coursD[d.mat]||"")){P.cours[d.mat]=d.chap;P.coursD[d.mat]=d.pour||""}}}save();return n}
/* La lecture du jour remplace la précédente. Ce que l'élève a ajouté lui-même reste. */
function remplacer(l){
  const n=l.map(d=>propre({...d,auto:1,moi:0})).filter(Boolean);
  P.dv=P.dv.filter(d=>d.moi||!d.auto&&!n.some(x=>x.mat===d.mat&&x.pour===d.pour));ajouter(n);
}
/* Le soir, ce qui était à rendre aujourd'hui est passé : on propose d'abord la suite */
const proposes=()=>{const l=devoirs(),f=l.filter(d=>!d.pour||d.pour>auj());return (f.length?f:l).slice(0,3).map(cle)};
const tri=(a,b)=>(a.pour||"9")<(b.pour||"9")?-1:1;
const devoirs=()=>P.dv.filter(d=>d.g==="devoir"&&(!d.pour||d.pour>=auj())).sort(tri);
const controles=()=>P.dv.filter(d=>d.g==="controle"&&d.pour&&d.pour>=auj()).sort(tri);
const MAIL=/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/;
const recevoir=r=>{if(r.m)P.mail=r.m;return ajouter(r.l)};
const coder=(l,m)=>{const o=new TextEncoder().encode(JSON.stringify({l,m}));let s="";o.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
function decoder(t){
  try{const m=String(t).match(/#d=([\w-]+)/),c=m?m[1]:String(t).trim();
    const s=atob(c.replace(/-/g,"+").replace(/_/g,"/")),l=JSON.parse(new TextDecoder().decode(Uint8Array.from(s,x=>x.charCodeAt(0))));
    const o=Array.isArray(l)?{l}:l;return o&&Array.isArray(o.l)?{l:o.l.slice(0,60),m:MAIL.test(o.m)?o.m:""}:null}catch(e){return null}}

/* ---------- lire un texte copié depuis Pronote ---------- */
/* Pronote abrège les mois : janv., févr., avr., juil., sept., oct., nov., déc. */
const long=s=>s.replace(/\b(\d{1,2}(?:er)? )(janv|fevr|avr|juil|sept|oct|nov|dec)\.?(?=\s|$)/g,(x,a,m)=>a+MOIS.find(y=>y.startsWith(m)));
const sans=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const ALIAS=[["Maths",/^(mathematiques|maths?)\b/],["Français",/^francais\b/],["Histoire-Géo-EMC",/^(histoire|geographie|hist\.?|hg|emc|enseignement moral|ens\. ?moral)\b/],
 ["Physique-chimie",/^(physique|phys\.?)\b/],["SVT",/^(svt|s\.v\.t|sciences (de la )?vie|sciences vie)/],["Technologie",/^(techno|technologie)\b/],["Anglais",/^(anglais|lv1)\b/],["Espagnol",/^(espagnol|lv2)\b/],
 ["Autre",/^(education musicale|musique|arts plastiques|ed\.? ?physique|eps|latin|grec)\b/]];
const MOIS=["janvier","fevrier","mars","avril","mai","juin","juillet","aout","septembre","octobre","novembre","decembre"];
function lireDate(t){
  const s=long(sans(t));let j,m,a,k;
  if(k=s.match(/\b(\d{1,2})(?:er)? (janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)(?: (\d{4}))?/)){j=+k[1];m=MOIS.indexOf(k[2]);a=+k[3]||0}
  else if(k=s.match(/\bpour .{0,14}?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/)||s.match(/^\D{0,12}(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\s*$/)){j=+k[1];m=+k[2]-1;a=+k[3]||0;if(a&&a<100)a+=2000}
  else return null;
  if(m<0||m>11||j<1||j>31)return null;
  if(!a){const n=new Date();a=n.getFullYear();if(new Date(a,m,j)<new Date(n-60*864e5))a++}
  return iso(new Date(a,m,j));
}
const estControle=t=>/\b(controle|evaluations?|eval|interro\w*|ds|devoir surveille|devoir sur table|brevet blanc)\b/.test(sans(t));
let bloc="devoir";
const genre=t=>estControle(t)&&bloc!=="cours"?"controle":bloc;
/* Une ligne « Contenu » ou « Travail à faire » change la nature de ce qui suit. Une ligne de date vaut pour tout ce qui suit ; une ligne qui commence par une matière ouvre un devoir */
function lirePronote(t){
  const out=[];let pour="",cur=null;bloc="devoir";
  const pousse=()=>{if(cur){cur.txt=cur.txt.trim();if(cur.txt){cur.g=genre(cur.txt);out.push(cur)}}cur=null};
  for(const brut of t.split(/\r?\n/)){
    const l=brut.trim();if(!l||/^(non fait|fait|voir (le|plus).*|répondre au qcm|(m|mme|mlle)\.? [A-ZÉÈ' -]+\.?|\d{1,2}h\d\d( à \d{1,2}h\d\d)?|total|lu|cours|correction)$/i.test(l))continue;
    if(/^(contenus?|contenu et ressources|contenu des? cours|cours du .*|vu en (classe|cours))\s*:?$/.test(sans(l))||/^cours du /.test(sans(l))){pousse();bloc="cours";pour=lireDate(l)||"";continue}
    if(/^(travail (a faire|personnel).*|devoirs?|a faire)\s*:?$/.test(sans(l))||/^(travail a faire )?pour (le )?(lundi|mardi|mercredi|jeudi|vendredi|samedi|\d)/.test(sans(l))){pousse();bloc="devoir";pour=lireDate(l)||pour;continue}
    const a=ALIAS.find(x=>x[1].test(sans(l))),d=lireDate(l);
    if(!a&&d&&l.length<45){pousse();pour=d;continue}
    if(a){pousse();const i=l.search(/[:–]| - /);cur={mat:a[0],txt:i>0?l.slice(i+1).replace(/^[\s:–-]+/,""):"",pour:d||pour};
      if(i<0&&sans(l).replace(a[1],"").trim().split(/\s+/).length>3)cur.txt=l;continue}
    if(cur)cur.txt+=(cur.txt?" ":"")+l;else out.push({mat:"Autre",txt:l,pour:d||pour,g:genre(l)});
  }
  pousse();return out.map(propre).filter(Boolean);
}

/* Propose un chapitre quand le texte du professeur partage des mots avec son titre */
const VIDES=/^(les?|la|des?|du|et|une?|en|sur|au|aux|dans|pour|leur|methode|cours|verbes?|forme)$/;
const mots=t=>sans(t).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!VIDES.test(w)).map(w=>w.replace(/s$/,""));
function devine(d){
  if(d.chap)return d;const t=mots(d.txt);let best=null,n=0;
  for(const c of CH.filter(c=>c.mat===d.mat)){const m=mots(c.titre),k=m.filter(w=>t.includes(w)).length/m.length;if(k>n){n=k;best=c}}
  return n>=.4?{...d,chap:best.id}:d;
}

/* Du contenu des cours, on garde les deux dernières leçons reconnues par matière */
function recentes(l){const n={};return [...l.filter(d=>d.g!=="cours"),...l.filter(d=>d.g==="cours"&&d.chap).sort((a,b)=>tri(b,a)).filter(d=>(n[d.mat]=(n[d.mat]||0)+1)<=2)]}

/* ---------- quel chapitre travailler ? ---------- */
const chapDe=id=>CH.find(c=>c.id===id);
function choisir(sauf){
  const ok=c=>c&&!sauf.includes(c.id);
  for(const d of controles())if(dans(d.pour)<=10&&ok(chapDe(d.chap)))return {c:chapDe(d.chap),pq:"Contrôle "+jour(d.pour)+"."};
  for(const id of (P.se&&P.se.vus)||[])if(ok(chapDe(id)))return {c:chapDe(id),pq:"Tu l'as vu en cours aujourd'hui."};
  const enCours=Object.values(P.cours).map(chapDe).filter(ok).sort((a,b)=>pc(a)-pc(b))[0];
  if(enCours&&pc(enCours)<100)return {c:enCours,pq:"C'est un chapitre vu récemment en classe."};
  const commence=CH.filter(c=>ok(c)&&c.quiz.some(x=>P.vu[x.k])&&pc(c)<100).sort((a,b)=>pc(a)-pc(b))[0];
  if(commence)return {c:commence,pq:"Tu l'as commencé, il n'est pas encore fini."};
  const c=mix(CH.filter(ok)).sort((a,b)=>pc(a)-pc(b))[0]||CH[0];
  return {c,pq:"Chapitre du programme du brevet. Pas encore vu en classe ? Choisis-en un autre."};
}
/* Dix questions : les ratées d'abord, puis le chapitre du soir, puis des questions déjà sues pour ne pas les oublier */
function serie(){
  const tout=CH.flatMap(c=>c.quiz.map(x=>({...x,src:c}))),pris=new Set(),l=[];
  const prend=(qs,n)=>{for(const x of mix(qs)){if(n<=0||l.length>=10)break;if(!pris.has(x.k)){pris.add(x.k);l.push(x);n--}}};
  const soir=[P.se.c1,P.se.c2].filter(Boolean);
  prend(tout.filter(x=>P.vu[x.k]&&!P.su[x.k]),5);
  prend(tout.filter(x=>soir.includes(x.src.id)&&!P.vu[x.k]),4);
  prend(tout.filter(x=>P.su[x.k]),3);
  prend(tout.filter(x=>soir.includes(x.src.id)),10);
  return l.length?l:mix(tout).slice(0,10);
}

/* ---------- la séance ---------- */
const recente=()=>!!(P.se&&P.se.debut&&Date.now()-P.se.debut<3*36e5);
const active=()=>recente()&&!P.se.close;
const bande=document.createElement("div");bande.className="bande";bande.hidden=true;document.body.prepend(bande);
let tic=null;
/* plan = vrai quand l'élève regarde la page du plan ; ok = étapes faites, qu'on peut toujours décocher */
function demarrer(garde){P.se={debut:Date.now(),fin:Date.now()+TOTAL*6e4,i:0,plan:true,ok:[],vus:[],nouveaux:[],faits:[],soir:null,su0:Object.keys(P.su).length,vu0:Object.keys(P.vu).length,...garde};save();montrer()}
function aller(i){
  const e=ETAPES[i],s=P.se,reste=s.fin-Date.now()-(i<6?ETAPES[6].min*6e4:0);
  s.i=i;s.plan=false;s.limite=Date.now()+Math.max(e.mini*6e4,Math.min(e.min*6e4,reste));save();montrer();
}
const fait=i=>(P.se.ok||[]).includes(i);
function cocher(i,v){const s=P.se;s.ok=(s.ok||[]).filter(x=>x!==i);if(v)s.ok.push(i);save()}
const voirPlan=()=>{P.se.plan=true;save();montrer()};
/* Terminer ne perd rien : la séance peut être rouverte depuis l'accueil */
function finir(){cocher(6,true);P.se.close=true;save();majBande();A.accueil()}
function majBande(){
  clearInterval(tic);
  if(!active()){bande.hidden=true;return}
  const s=P.se,e=ETAPES[s.i];bande.hidden=false;
  bande.innerHTML=`<div class="bande-in">${s.plan?`<strong class="ici">Mon étude</strong>`:`<button class="retour" id="bM"><span>Étape ${s.i+1} sur 7</span> <strong>${esc(e.n)}</strong></button>`}<span class="reste" id="bT"></span>${s.plan?"":`<button class="btn" id="bP">Voir mon plan</button>`}</div><div class="bar"><i id="bB"></i></div>`;
  if(!s.plan){$("#bM").onclick=montrer;$("#bP").onclick=voirPlan}
  const maj=()=>{if(!active()){majBande();return}
    const r=(s.plan?s.fin:s.limite)-Date.now(),t=$("#bT");t.textContent=r>0?(s.plan?"Encore ":"")+Math.ceil(r/6e4)+" min":s.plan?"L'heure et demie est finie":"C'est l'heure de passer à la suite";t.classList.toggle("fini",r<=0);
    $("#bB").style.width=Math.min(100,Math.max(0,(Date.now()-s.debut)/(s.fin-s.debut)*100))+"%"};
  maj();tic=setInterval(maj,5000);
}
const page=h=>{app.innerHTML=h;window.scrollTo({top:0});majBande()};
const suite=t=>`<div class="row"><button class="btn go" id="suite">${t}</button></div>`;
const brancherSuite=()=>{$("#suite").onclick=()=>{cocher(P.se.i,true);voirPlan()}};
const FINI="J'ai fini cette étape";
function montrer(){if(!active()){if(!recente()){P.se=null;save()}majBande();A.accueil();return}if(P.se.plan){plan();return}[prepare,demain,pause,()=>monChapitre("c2"),pause,questions,bilan][P.se.i]()}

/* ---------- le plan : toute la séance sur une page ---------- */
const duSoir=()=>(P.se.soir||[]).map(k=>devoirs().find(d=>cle(d)===k)).filter(Boolean);
function plan(){
  const s=P.se,l=duSoir(),t=k=>chapDe(s[k])?chapDe(s[k]).titre:"";if(!s.soir){s.soir=proposes();save();return plan()}
  const quoi=["Je choisis ce que je fais ce soir et je note ce que j'ai vu en cours.",
    l.length?"":t("c1")?"Rien pour demain : "+t("c1"):"Rien de noté pour demain : on prend un chapitre d'avance.",
    "Je me lève, je bois, sans écran.",t("c2")||"L'appli me propose un chapitre, et je peux en changer.","Je me lève, je bois, sans écran.",
    "Dix questions mélangées.","Je vérifie ce que j'ai fait et je prépare mon sac."];
  const proch=ETAPES.findIndex((e,i)=>!fait(i));
  page(`<header><h1>Mon étude</h1><p class="lead">${proch<0?"Tout est fait. Bravo.":"Tout ce que tu as à faire est sur cette page. Coche quand c'est fait, décoche si ce n'est pas fini."}</p></header>
  <section class="copie"><ol class="deroule">${ETAPES.map((e,i)=>`<li class="${fait(i)?"faite":i===proch?"proch":""}"><input type="checkbox" data-ok="${i}" aria-label="${esc(e.n)}, étape ${i+1} : fait" ${fait(i)?"checked":""}>
    <div><strong>${i+1}. ${esc(e.n)}</strong> <small>${e.min} min</small>${quoi[i]?`<p>${esc(quoi[i])}</p>`:""}${i===1?l.map((d,k)=>`<label class="dv"><input type="checkbox" data-f="${k}" ${s.faits.includes(cle(d))?"checked":""}> <span><strong>${esc(d.mat)}</strong> ${esc(d.txt)}<small>${d.pour?"Pour "+esc(jour(d.pour)):"Sans date"}</small></span></label>`).join(""):""}</div>
    <button class="btn ${i===proch?"go":""}" data-va="${i}" aria-label="${fait(i)?"Revoir":"Commencer"} l'étape ${i+1}">${fait(i)?"Revoir":"Commencer"}</button></li>`).join("")}</ol></section>
  <div class="row"><button class="btn" id="zero">Recommencer au début</button><button class="btn" data-sac>Mon sac</button><button class="btn" id="acc">Aller à l'accueil</button></div><div id="sur"></div>`);
  app.querySelectorAll("[data-va]").forEach(b=>b.onclick=()=>aller(+b.dataset.va));
  app.querySelectorAll("[data-ok]").forEach(b=>b.onchange=()=>{const i=+b.dataset.ok;cocher(i,b.checked);if(i===1)s.faits=b.checked?l.map(cle):[];save();garder(plan)});
  app.querySelectorAll("[data-f]").forEach(b=>b.onchange=()=>{const k=cle(l[b.dataset.f]);s.faits=s.faits.filter(x=>x!==k);if(b.checked)s.faits.push(k);cocher(1,l.every(d=>s.faits.includes(cle(d))));garder(plan)});
  $("#acc").onclick=()=>{A.accueil();majBande()};A.sac().brancher(voirPlan);
  $("#zero").onclick=()=>{$("#sur").innerHTML=`<section class="copie"><p>Toutes les cases seront décochées et l'heure et demie repart à zéro. Tes devoirs et tes résultats aux questions sont gardés.</p><div class="row"><button class="btn go" id="oui">Oui, recommencer</button><button class="btn" id="non">Non</button></div></section>`;
    $("#oui").onclick=()=>demarrer({soir:s.soir,vus:s.vus,nouveaux:s.nouveaux});$("#non").onclick=()=>$("#sur").innerHTML="";$("#sur").scrollIntoView({block:"nearest"})};
}

function ligneDevoir(d,i,s){return `<label class="dv"><input type="checkbox" data-d="${i}" ${s.soir.includes(cle(d))?"checked":""}> <span><strong>${esc(d.mat)}</strong> ${esc(d.txt)}<small>${d.pour?"Pour "+esc(jour(d.pour)):"Sans date"}</small></span></label>`}
function prepare(){
  const s=P.se,l=devoirs();
  if(!s.soir)s.soir=proposes();
  page(`<section class="copie"><h2>Qu'est-ce qu'il y a à faire ce soir ?</h2>${A.sac().fraicheur()}
   ${l.length?`<div class="grille">${l.map((d,i)=>ligneDevoir(d,i,s)).join("")}</div><p class="note">Garde trois choses au plus.</p>`:`<p>Aucun devoir noté ici. Regarde ton agenda ou Pronote, et ajoute ce que tu dois faire. S'il n'y a rien, passe à la suite.</p>`}
   ${controles().map(d=>`<p class="enonce">Contrôle ${esc(jour(d.pour))} : ${esc(d.mat)}, ${esc(d.txt)}</p>`).join("")}
   <details><summary>Ajouter un devoir ou un contrôle</summary>${formulaire()}</details>
   <details><summary>Coller depuis Pronote</summary><div class="form"><label>Copie le texte du cahier de textes, puis colle-le ici<textarea id="colE" rows="4"></textarea></label><button class="btn" id="okCol">Ajouter</button><p class="note" id="msgCol" role="status"></p></div></details>
   <details><summary>J'ai reçu un lien de maman</summary><div class="form"><label>Colle le lien ici<input id="lien"></label><button class="btn" id="okLien">Ajouter</button><p class="note" id="msgLien" role="status"></p></div></details></section>
  <section class="copie"><h2>Qu'as-tu vu en cours aujourd'hui ?</h2><p class="note">Touche les matières, puis le chapitre. Pas besoin de photo.</p>
   <div class="choices">${ORDRE.map(m=>`<button class="choice" data-m="${esc(m)}" aria-expanded="${s.ouvert===m}">${esc(m)}</button>`).join("")}</div>
   ${s.ouvert?`<div class="etape"><h3>${esc(s.ouvert)}</h3><div class="choices">${CH.filter(c=>c.mat===s.ouvert).map(c=>`<button class="choice ${s.vus.includes(c.id)?"ok":""}" aria-pressed="${s.vus.includes(c.id)}" data-c="${c.id}">${esc(c.titre)}</button>`).join("")}</div>
     <div class="form"><label>Il n'est pas dans la liste ? Écris juste le titre de la leçon<input id="nouv" maxlength="80"></label><button class="btn" id="okN">Noter</button><label>Tu as deux minutes ? Prends ta page en photo<input type="file" id="ph" accept="image/*" multiple></label><div class="row"><button class="btn" id="env" hidden></button><a class="btn lien" id="envM" hidden>Ouvrir un mail à maman</a></div><p class="note" id="msgPh" role="status"></p></div></div>`:""}
   ${s.nouveaux.length?`<p>Leçons à ajouter dans l'appli : <strong>${s.nouveaux.map(esc).join(" ; ")}</strong></p>`:""}</section>${suite("C'est prêt")}`);
  brancherSuite();brancherFormulaire(d=>{const x=propre(d);if(ajouter([{...d,moi:1}])&&x.g==="devoir"&&s.soir.length<3)s.soir.push(cle(x));save();prepare()});
  app.querySelectorAll("[data-d]").forEach(b=>b.onchange=()=>{const k=cle(l[b.dataset.d]);s.soir=b.checked?[...s.soir,k]:s.soir.filter(x=>x!==k);save()});
  $("#okLien").onclick=()=>{const r=decoder($("#lien").value);if(!r){$("#msgLien").textContent="Ce lien n'est pas complet. Copie-le en entier, puis réessaie.";return}recevoir(r);s.soir=null;prepare()};
  app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{s.ouvert=s.ouvert===b.dataset.m?null:b.dataset.m;save();garder(prepare)});
  app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const c=chapDe(b.dataset.c);if(s.vus.includes(c.id))s.vus=s.vus.filter(x=>x!==c.id);else{s.vus.push(c.id);P.cours[c.mat]=c.id;P.coursD[c.mat]=auj()}save();garder(prepare)});
  $("#okCol").onclick=()=>{const r=lirePronote($("#colE").value).map(devine);if(!r.length){$("#msgCol").textContent="Je n'ai rien reconnu. Mets une ligne par devoir, en commençant par la matière.";return}ajouter(recentes(r));s.soir=null;prepare()};
  if(s.ouvert)brancherPhotos(s.ouvert);
  if(s.ouvert)$("#okN").onclick=()=>{const v=$("#nouv").value.trim();if(v){s.nouveaux.push(s.ouvert+" : "+v);save();garder(prepare)}};
}
/* L'appli n'a pas de serveur : les photos partent par le menu de partage de l'iPad, ou par un mail à compléter */
function brancherPhotos(m){
  const objet="Cours "+m,a=$("#envM");a.href=`mailto:${P.mail||""}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent("Mes pages de cours sont jointes.")}`;
  $("#ph").onchange=()=>{const f=[...$("#ph").files],b=$("#env"),msg=$("#msgPh");if(!f.length)return;
    const ok=navigator.canShare&&navigator.canShare({files:f});b.hidden=!ok;a.hidden=ok;
    b.textContent=`Envoyer ${f.length} photo${f.length>1?"s":""}`;
    msg.textContent=ok?`Touche Envoyer, puis choisis Mail. Objet : ${objet}.`:"Ouvre le mail, puis joins tes photos.";
    b.onclick=async()=>{try{await navigator.share({files:f,title:objet,text:objet});msg.textContent="Si ton mail est parti, c'est bon."}catch(e){if(e.name!=="AbortError"){a.hidden=false;msg.textContent="Le partage n'a pas marché. Ouvre le mail, puis joins tes photos."}}}};
}
const garder=f=>{const y=scrollY;f();window.scrollTo({top:y})};

function demain(){
  const s=P.se,l=duSoir();
  if(!l.length){monChapitre("c1");return}
  const reste=l.filter(d=>!s.faits.includes(cle(d))),d=reste[0];
  page(`<section class="copie"><h2>${d?"Une chose à la fois":"Tout est fait"}</h2>
   ${d?`<p class="note">${l.length-reste.length+1} sur ${l.length}</p><div class="enonce">${esc(d.mat)} : ${esc(d.txt)}</div><p>Travaille sur ta feuille ou ton cahier. Commence par sortir ce qu'il te faut, puis lis la consigne en entier.</p>
   <div class="row"><button class="btn go" id="fait">C'est fait</button>${reste.length>1?`<button class="btn" id="tard">Plutôt l'autre d'abord</button>`:""}</div>
   <details><summary>Je suis bloqué</summary><ol class="recap"><li>Relis la consigne et entoure le verbe : c'est ce qu'on te demande.</li><li>Cherche dans ton cours l'exemple qui ressemble le plus.</li><li>Écris ce que tu sais déjà, même si c'est incomplet.</li><li>Toujours bloqué au bout de 5 minutes : note ta question pour la poser demain, et passe à la suite.</li></ol></details>`
   :`<div class="bravo">Tes devoirs sont faits.</div><p>L'un d'eux n'est pas fini ? Décoche-le dans ton plan.</p>${suite(FINI)}`}</section>`);
  if(!d){brancherSuite();return}
  $("#fait").onclick=()=>{s.faits.push(cle(d));save();demain()};
  if($("#tard"))$("#tard").onclick=()=>{s.soir=[...s.soir.filter(k=>k!==cle(d)),cle(d)];save();demain()};
}
function pause(){
  page(`<section class="copie"><h2>Pause</h2><p>Lève-toi, bois un verre d'eau, étire-toi. Pas d'écran pendant 5 minutes : pose l'appareil.</p>${suite("Je reprends")}</section>`);brancherSuite();
}
function monChapitre(k){
  const s=P.se,autre=k==="c1"?s.c2:s.c1;
  if(!s[k]){const r=choisir([autre].filter(Boolean));s[k]=r.c.id;s["pq"+k]=r.pq;save()}
  const c=chapDe(s[k]);
  page(`<section class="copie">${k==="c1"?`<p class="note">Rien à faire pour demain : on prend de l'avance.</p>`:""}<h2>${esc(c.titre)}</h2><p class="note">${esc(c.mat)} · ${pc(c)} % · ${esc(s["pq"+k])}</p>
   <ol class="recap">${c.guide?"<li>L'exercice guidé, une étape après l'autre.</li>":""}<li>Les questions de cours, à voix basse.</li><li>Une série de questions.</li></ol>
   <p class="note">Ta fiche : ${esc(c.fiche)}. Garde-la à côté de toi.</p>
   <div class="row"><button class="btn go" id="ouvre">Commencer</button><button class="btn" id="autre">Choisir un autre chapitre</button><button class="btn" id="suite">${FINI}</button></div></section>`);
  brancherSuite();
  $("#ouvre").onclick=()=>chapitre(c);
  $("#autre").onclick=()=>{
    page(`<button class="retour" id="ret">← Garder ${esc(c.titre)}</button>${ORDRE.filter(m=>CH.some(x=>x.mat===m)).map(m=>`<section class="mat"><h2>${esc(m)}</h2><div class="choices">${CH.filter(x=>x.mat===m).map(x=>`<button class="choice" data-c="${x.id}">${esc(x.titre)}</button>`).join("")}</div></section>`).join("")}`);
    $("#ret").onclick=montrer;
    app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{s[k]=b.dataset.c;s["pq"+k]="Tu l'as choisi.";save();monChapitre(k)})};
}
function questions(){
  page(`<section class="copie"><h2>Dix questions mélangées</h2><p>D'abord celles que tu as ratées, puis ton chapitre du soir, puis quelques-unes que tu sais déjà, pour ne pas les oublier.</p>
   <div class="row"><button class="btn go" id="lance">Commencer les 10 questions</button></div><p class="note">Quand tu as fini, tu peux en refaire dix ou passer au bilan.</p><div class="row"><button class="btn" id="suite">${FINI}</button></div></section>`);
  brancherSuite();
  $("#lance").onclick=()=>quiz({id:"mix",mat:"",titre:"Mélange du soir",fiche:"plusieurs fiches",quiz:serie()},10);
}
function texteBilan(){
  const s=P.se,l=devoirs().filter(d=>(s.soir||[]).includes(cle(d))),q=Object.keys(P.su).length-s.su0,t=[];
  const f=l.filter(d=>s.faits.includes(cle(d))),n=l.filter(d=>!s.faits.includes(cle(d)));
  if(f.length)t.push("Fait : "+f.map(d=>d.mat+", "+d.txt).join(" ; "));
  if(n.length)t.push("Pas fini : "+n.map(d=>d.mat+", "+d.txt).join(" ; "));
  const c=[s.c1,s.c2].filter(Boolean).map(chapDe);if(c.length)t.push("Travaillé : "+c.map(x=>x.titre+" ("+pc(x)+" %)").join(" ; "));
  t.push("Nouvelles questions sues : "+q);
  if(s.vus.length)t.push("Vu en cours aujourd'hui : "+s.vus.map(i=>chapDe(i)).map(x=>x.mat+", "+x.titre).join(" ; "));
  if(s.nouveaux.length)t.push("Leçons à ajouter dans l'appli : "+s.nouveaux.join(" ; "));
  if(s.mot)t.push("Mon mot : "+s.mot);
  return t;
}
function bilan(){
  const s=P.se,r=Math.round((s.fin-Date.now())/6e4)-5;
  page(`<section class="copie"><h2>Bilan</h2><ul class="recap" id="lb">${texteBilan().map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
   <div class="form"><label>Une chose que tu as comprise ce soir, ou une question à poser demain<input id="mot" maxlength="200" value="${esc(s.mot||"")}"></label></div>
   ${r>=5?`<p class="enonce">Il te reste ${r} minutes d'étude. Tu peux refaire dix questions, ou lire.</p><div class="row"><button class="btn" id="encore">Dix questions de plus</button></div>`:""}
   <p>Prépare ton sac : coche chaque chose quand elle est dedans. Ensuite, envoie ton bilan.</p><div class="enSac" id="monSac"></div><div class="row"><button class="btn" data-sac>Corriger la liste</button></div>
   <div class="row"><a class="btn go lien" id="mail">Envoyer mon bilan à maman</a><button class="btn" id="fini">Terminer la séance</button></div></section>`);
  const maj=()=>{$("#mail").href=`mailto:${P.mail||""}?subject=${encodeURIComponent("Mon étude du "+jour(auj()))}&body=${encodeURIComponent(texteBilan().join("\n"))}`};maj();
  $("#mot").oninput=()=>{s.mot=$("#mot").value.trim();save();maj()};
  if($("#encore"))$("#encore").onclick=()=>quiz({id:"mix",mat:"",titre:"Mélange du soir",fiche:"plusieurs fiches",quiz:serie()},10);
  $("#fini").onclick=finir;A.sac().poser($("#monSac"));A.sac().brancher(montrer);
}

/* ---------- formulaire commun ---------- */
const optsG=v=>Object.entries(GENRES).map(([k,t])=>`<option value="${k}" ${k===v?"selected":""}>${t}</option>`).join("");
function formulaire(){return `<div class="form" id="fd"><label>Matière<select id="fM">${MATS.map(m=>`<option>${esc(m)}</option>`).join("")}</select></label>
  <label>Quoi ?<input id="fT" maxlength="300"></label><label>Pour quand ?<input type="date" id="fP"></label>
  <label>C'est<select id="fC">${optsG()}</select></label><label>Chapitre de l'appli<select id="fH"></select></label>
  <button class="btn" id="fO">Ajouter</button><p class="note" id="fMsg" role="status"></p></div>`}
const optsChap=(m,v)=>`<option value="">Aucun</option>`+CH.filter(c=>c.mat===m).map(c=>`<option value="${c.id}" ${c.id===v?"selected":""}>${esc(c.titre)}</option>`).join("");
function brancherFormulaire(cb){
  const maj=()=>$("#fH").innerHTML=optsChap($("#fM").value);maj();$("#fM").onchange=maj;
  $("#fO").onclick=()=>{const d={mat:$("#fM").value,txt:$("#fT").value,pour:$("#fP").value,g:$("#fC").value,chap:$("#fH").value};
    if(!d.txt.trim()){$("#fMsg").textContent="Écris ce qu'il y a à faire.";return}
    if(d.g==="controle"&&!d.pour){$("#fMsg").textContent="Pour un contrôle, il faut la date.";return}cb(d)}}

/* ---------- la page de maman ---------- */
let L=[],monMail="";
function maman(){
  page(`<button class="retour" id="ret">← L'appli</button><header><h1>Préparer la semaine</h1><p class="lead">Copiez le cahier de textes depuis Pronote (travail à faire et contenu des cours), vérifiez la liste, puis envoyez le lien à votre enfant. Rien n'est publié : les devoirs voyagent seulement dans le lien.</p></header>
  <section class="copie"><h2>1. Coller le cahier de textes</h2><div class="form"><label>Texte copié depuis Pronote<textarea id="col" rows="7" placeholder="Pour lundi 4 janvier&#10;Anglais : verbes irréguliers à savoir&#10;SVT : contrôle sur la réponse immunitaire&#10;Contenu des cours&#10;Maths : les fonctions, image et antécédent"></textarea></label><button class="btn go" id="lire">Lire le texte</button><p class="note" id="msg" role="status"></p></div>
   <details><summary>Ajouter à la main</summary>${formulaire()}</details></section>
  <section class="copie" ${L.length?"":"hidden"}><h2>2. Vérifier</h2><p class="note">Pour un contrôle ou une leçon, vérifiez le chapitre : la séance s'en sert pour choisir quoi réviser.</p>
   ${L.map((d,i)=>`<div class="ligne" data-i="${i}"><div class="form"><label>Matière<select data-k="mat">${MATS.map(m=>`<option ${m===d.mat?"selected":""}>${esc(m)}</option>`).join("")}</select></label><label>Quoi<input data-k="txt" value="${esc(d.txt)}"></label><label>Pour le<input type="date" data-k="pour" value="${d.pour}"></label><label>Chapitre<select data-k="chap">${optsChap(d.mat,d.chap)}</select></label><label>C'est<select data-k="g">${optsG(d.g)}</select></label><button class="btn" data-x="${i}">Retirer</button></div></div>`).join("")}</section>
  <section class="copie" ${L.length?"":"hidden"}><h2>3. Envoyer</h2><div class="form"><label>Votre adresse mail, pour que ses photos et ses bilans vous arrivent (facultatif)<input type="email" id="mm" value="${esc(monMail)}"></label></div><div class="row"><a class="btn go lien" id="env">Envoyer par mail</a><button class="btn" id="cop">Copier le lien</button></div><p class="note" id="copMsg" role="status"></p><div class="form"><label>Le lien<input id="url" readonly></label></div></section>`);
  const lien=()=>{const u=(location.hostname.endsWith("github.io")?location.href.split("#")[0]:URL_APPLI)+"#d="+coder(L.map(propre).filter(Boolean),MAIL.test(monMail)?monMail:"");$("#url").value=u;$("#env").href=`mailto:?subject=${encodeURIComponent("Ton étude")}&body=${encodeURIComponent("Ouvre ce lien au début de ton étude, tes devoirs y sont déjà :\n"+u)}`};lien();$("#mm").oninput=()=>{monMail=$("#mm").value.trim();lien()};
  $("#ret").onclick=()=>{sansHash();A.accueil()};
  $("#lire").onclick=()=>{const r=lirePronote($("#col").value);if(!r.length){$("#msg").textContent="Je n'ai rien reconnu. Mettez une ligne par devoir, en commençant par la matière.";return}L=[...L,...recentes(r.map(devine))];maman()};
  brancherFormulaire(d=>{L.push(propre(d));maman()});
  app.querySelectorAll("[data-k]").forEach(b=>b.onchange=()=>{const d=L[b.closest(".ligne").dataset.i],k=b.dataset.k;d[k]=b.value;if(k==="mat"){d.chap="";garder(maman)}else lien()});
  app.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{L.splice(b.dataset.x,1);garder(maman)});
  $("#cop").onclick=async()=>{try{await navigator.clipboard.writeText($("#url").value);$("#copMsg").textContent="Lien copié."}catch(e){$("#url").select();$("#copMsg").textContent="Le lien est sélectionné : copiez-le."}};
}

/* ---------- l'accueil et l'ouverture ---------- */
function carte(){const c=controles()[0];return `<section class="copie"><h2>Mon étude d'1 h 30</h2><p>Tout ton travail sur une page : devoirs, pause, chapitre, pause, questions, bilan. Tu coches, et tu peux revenir en arrière.</p>${c?`<p class="enonce">Prochain contrôle ${esc(jour(c.pour))} : ${esc(c.mat)}, ${esc(c.txt)}</p>`:""}<div class="row"><button class="btn go" id="etude">${active()?"Reprendre ma séance":"Commencer ma séance"}</button>${!active()&&recente()?`<button class="btn" id="rouvre">Rouvrir la séance terminée</button>`:""}</div></section>`}
function brancher(){$("#etude").onclick=()=>active()?montrer():demarrer();if($("#rouvre"))$("#rouvre").onclick=()=>{P.se.close=false;voirPlan()};$("#pMaman").onclick=maman;majBande()}
function ouvrir(){
  if(location.hash==="#maman"){maman();return}
  if(location.hash.startsWith("#d=")){const r=decoder(location.hash);if(r){recevoir(r);if(active()&&P.se.i===0)P.se.soir=null}sansHash()}
  if(!active()&&P.dv.length){P.dv=P.dv.filter(d=>!d.pour||dans(d.pour)>=-7);save()}
  active()?montrer():A.accueil();
}
window.addEventListener("hashchange",()=>{if(/^#(maman$|d=)/.test(location.hash))ouvrir()});
return {auj,jour,cle,devoirs,remplacer,recentes,propre,devine,active,montrer,carte,brancher,ouvrir,maison:()=>active()?montrer():A.accueil(),lirePronote,coder,decoder};
};
