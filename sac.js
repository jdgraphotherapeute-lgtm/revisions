/* « Mon sac » et l'arrivée automatique des devoirs.
   donnees.txt est chiffré (AES-GCM, 256 bits). La clé n'est jamais dans ce dépôt : elle arrive une fois par le lien #k=, puis reste sur l'appareil.
   Contenu déchiffré : {maj:ms, l:[devoirs], edt:{"2027-01-04":["Maths",…]}, plus:{"2027-01-04":{"SVT":["la feuille à coller"]}}, cours:[leçons]} */
window.creerSac=function(A){
const {P,save,esc,app,SE,CO}=A,$=s=>document.querySelector(s);
P.edt=P.edt||{};P.plus=P.plus||{};P.mat=P.mat||{};P.sac=P.sac||{};
/* Une liste de départ, à corriger dans l'appli : elle ne vient pas du collège */
const BASE={"Maths":["Cahier de maths","Manuel de maths","Calculatrice","Règle, équerre, compas, rapporteur"],"Français":["Cahier ou classeur de français","Le livre étudié"],"Histoire-Géo-EMC":["Cahier d'histoire-géo","Manuel d'histoire-géo","Crayons de couleur"],
 "Physique-chimie":["Cahier de physique-chimie","Calculatrice"],"SVT":["Cahier de SVT","Crayon à papier et crayons de couleur"],"Technologie":["Classeur de technologie"],"Anglais":["Cahier d'anglais"],"Espagnol":["Cahier d'espagnol"],
 "EPS":["Tenue de sport","Baskets","Gourde"],"Musique":["Cahier de musique"],"Arts plastiques":["Cahier d'arts plastiques","Matériel de dessin"]};
const TOUJOURS={c:["Trousse complète","Agenda","Feuilles"],e:["iPad chargé","Trousse complète","Feuilles de brouillon"]};
const affaires=m=>P.mat[m]||BASE[m]||[];
const {auj,jour,cle}=SE,uniq=l=>[...new Set(l)];
const quand=t=>new Date(t).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})+" à "+new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
const cours=j=>(P.edt[j]||[]).filter(m=>m!=="Étude");
const jours=()=>Object.keys(P.edt).sort();
/* Avant 8 h, les cours du jour comptent encore */
const prochain=()=>jours().find(j=>cours(j).length&&(j>auj()||(j===auj()&&new Date().getHours()<8)));
const etude=()=>jours().find(j=>P.edt[j].includes("Étude")&&(j>auj()||(j===auj()&&new Date().getHours()<19)));

/* ---------- recevoir les devoirs ---------- */
const octets=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
let essai="";
function appliquer(d){
  P.maj=d.maj;P.edt=d.edt||{};P.plus=d.plus||{};P.lecons=d.cours||[];SE.remplacer(d.l||[]);CO.recevoir(P.lecons);
  for(const k in P.sac)if(k.slice(2)<auj())delete P.sac[k];
  save();
}
async function actualiser(){
  if(!P.cle)return false;
  try{
    const r=await fetch("donnees.txt?v="+Date.now(),{cache:"no-store"});if(!r.ok)throw 0;
    const b=octets((await r.text()).trim()),k=await crypto.subtle.importKey("raw",octets(P.cle),"AES-GCM",false,["decrypt"]);
    const d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},k,b.slice(12))));
    essai="";if(!(d.maj>(P.maj||0)))return false;
    appliquer(d);return true;
  }catch(e){essai="Je n'arrive pas à lire les nouveautés. Vérifie que l'iPad a Internet.";return false}
}
/* Le lien garde sa clé dans l'adresse : ajouté à l'écran d'accueil, il continue de marcher */
function lireCle(){const m=location.hash.match(/^#k=([\w-]{43})$/);if(m&&m[1]!==P.cle){P.cle=m[1];P.maj=0;save()}}
/* Sasha doit toujours savoir de quand datent les informations */
function fraicheur(){
  if(!P.maj)return P.cle?`<p class="enonce">${esc(essai||"Les devoirs ne sont pas encore arrivés.")}</p>`:"";
  const vieux=Date.now()-P.maj>26*36e5;
  return `<p class="${vieux?"enonce":"note"}">${vieux?"Attention, pas de nouveauté depuis ":"Pronote lu "}${esc(quand(P.maj))}. ${vieux?"Vérifie tes devoirs dans Pronote.":"Un professeur a donné un devoir après ? Ajoute-le dans « Je prépare »."}${essai?" "+esc(essai):""}</p>`;
}

/* ---------- les deux listes, sur une page ---------- */
let choisi="",retour=null;
function ligne(k,t,detail){const l=P.sac[k]||[];return `<label class="dv"><input type="checkbox" data-s="${esc(k)}" value="${esc(t)}" ${l.includes(t)?"checked":""}> <span>${esc(t)}${detail?`<small>${esc(detail)}</small>`:""}</span></label>`}
function liste(k,mats,fixes,devoirs,plus){
  const deja=new Set();
  return `<div class="sac">${ligne2(fixes)}</div>`+mats.map(m=>{
    const dv=devoirs.filter(d=>d.mat===m),it=[...affaires(m),...((plus||{})[m]||[])];
    return `<div class="sac"><h3>${esc(m)}</h3>${ligne2(it,m)}${dv.map(d=>ligne(k,"Devoir : "+d.txt)).join("")}</div>`}).join("");
  function ligne2(l,m){return l.filter(t=>!deja.has(t)&&deja.add(t)).map(t=>ligne(k,t)).join("")}
}
function cases(z){z.querySelectorAll("[data-s]").forEach(b=>b.onchange=()=>{const k=b.dataset.s,l=(P.sac[k]||[]).filter(x=>x!==b.value);if(b.checked)l.push(b.value);P.sac[k]=l;save()})}
/* La liste pour les cours, posée dans la page du sac et directement dans le bilan */
function poser(z,h){
  const js=jours().filter(j=>cours(j).length&&j>=auj()).slice(0,5),jc=js.includes(choisi)?choisi:prochain();
  z.innerHTML=`<${h}>${h==="h2"?"Pour les cours":"Mon sac pour les cours"}${jc?" du "+esc(jour(jc)):""}</${h}>
   ${js.length>1?`<div class="choices">${js.map(j=>`<button class="choice ${j===jc?"ok":""}" aria-pressed="${j===jc}" data-j="${j}">${esc(jour(j).split(" ").slice(0,2).join(" "))}</button>`).join("")}</div>`:""}
   ${jc?liste("c:"+jc,uniq(cours(jc)).filter(m=>m!=="Vie de classe"),TOUJOURS.c,SE.devoirs().filter(d=>d.pour===jc),P.plus[jc]):`<p>L'emploi du temps n'est pas encore arrivé. Regarde-le dans Pronote.</p><div class="sac">${TOUJOURS.c.map(t=>ligne("c:"+auj(),t)).join("")}</div>`}`;
  cases(z);z.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{choisi=b.dataset.j;poser(z,h)});
}
function page(){
  const je=etude();
  const tous=SE.devoirs(),pourE=je?tous.filter(d=>!d.pour||d.pour>je).slice(0,3):tous.slice(0,3);
  app.innerHTML=`<button class="retour" id="ret">← Retour</button><header><h1>Mon sac</h1><p class="lead">Coche ce qui est dans ton sac.</p></header>${fraicheur()}
  <section class="copie"><h2>Pour l'étude${je?(je===auj()?" de ce soir":" du "+esc(jour(je))):" du soir"}</h2>${pourE.length?"":`<p class="note">Pas de devoir noté : prends ce qu'il faut pour réviser ton chapitre.</p>`}
   ${liste("e:"+(je||auj()),uniq(pourE.map(d=>d.mat)).filter(m=>m!=="Autre"),TOUJOURS.e,[])}${pourE.length?`<p class="note">Pour faire : ${pourE.map(d=>esc(d.mat+", "+d.txt)).join(" ; ")}</p>`:""}</section>
  <section class="copie" id="sacC"></section>
  <section class="copie"><details id="modif"><summary>Changer ce qu'il faut prendre pour une matière</summary><div class="form"><label>Matière<select id="sM">${Object.keys(BASE).map(m=>`<option>${esc(m)}</option>`).join("")}</select></label><label>Une chose par ligne<textarea id="sT" rows="5"></textarea></label><div class="row"><button class="btn go" id="sO">Enregistrer</button><button class="btn" id="sR">Remettre la liste de départ</button></div><p class="note" id="sMsg" role="status"></p></div></details></section>`;
  $("#ret").onclick=()=>{choisi="";retour()};
  cases(app);poser($("#sacC"),"h2");
  const remplir=()=>$("#sT").value=affaires($("#sM").value).join("\n");remplir();$("#sM").onchange=remplir;
  const redire=(m,t)=>{garder();$("#modif").open=true;$("#sM").value=m;$("#sT").value=affaires(m).join("\n");$("#sMsg").textContent=t};
  $("#sO").onclick=()=>{const m=$("#sM").value;P.mat[m]=uniq($("#sT").value.split("\n").map(x=>x.trim().slice(0,80)).filter(Boolean));save();redire(m,"C'est noté.")};
  $("#sR").onclick=()=>{const m=$("#sM").value;delete P.mat[m];save();redire(m,"La liste de départ est revenue.")};
}
const garder=()=>{const y=scrollY;page();window.scrollTo({top:y})};
function ouvrir(r){retour=r;page();window.scrollTo({top:0})}
const carte=()=>`<section class="copie"><h2>Mon sac</h2><p>Ce que tu prends pour l'étude du soir et pour les cours du lendemain.</p><div class="row"><button class="btn go" data-sac>Préparer mon sac</button></div>${fraicheur()}</section>`;
const brancher=r=>app.querySelectorAll("[data-sac]").forEach(b=>b.onclick=()=>ouvrir(r));
CO.recevoir(P.lecons||[]);
return {poser,ouvrir,carte,brancher,actualiser,lireCle,fraicheur};
};
