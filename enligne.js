/* Île Mimosa en ligne : chacun envoie son île dans Firestore, les amis la lisent avec un code court.
   Sans bibliothèque : on parle directement à Firebase. Cette configuration est publique par nature,
   ce sont les règles de firestore.rules qui protègent les îles. */
const ENLIGNE=(()=>{
const F={cle:'AIzaSyDkJlOQIwq8TIx1qGVR273QRAlb1p976QQ',projet:'ile-mimosa'},CLE='ile-mimosa-enligne',LET='ABCDEFGHJKMNPQRSTUVWXYZ',ALPHA=LET+'23456789';
/* essais en local : ?emu utilise les émulateurs Firebase */
const emu=location.hostname==='localhost'&&/[?&]emu/.test(location.search),A=emu?'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1':'https://identitytoolkit.googleapis.com/v1',J=emu?'http://127.0.0.1:9099/securetoken.googleapis.com/v1':'https://securetoken.googleapis.com/v1',B=(emu?'http://127.0.0.1:8080':'https://firestore.googleapis.com')+'/v1/projects/'+F.projet+'/databases/(default)/documents',N='projects/'+F.projet+'/databases/(default)/documents/';
let E={};try{E=JSON.parse(localStorage.getItem(CLE))||{}}catch(e){}
E.amis=(Array.isArray(E.amis)?E.amis:[]).filter(a=>a&&estCode(a.code)).slice(0,60);if(!E.app)E.app=tire(12);
const range=()=>{try{localStorage.setItem(CLE,JSON.stringify(E))}catch(e){}};
function tire(n,L=ALPHA){const b=new Uint8Array(n*4);crypto.getRandomValues(b);return[...b].filter(v=>v<256-256%L.length).slice(0,n).map(v=>L[v%L.length]).join('').padEnd(n,'A')}
function estCode(c){return/^[A-Z]{3}-[A-Z2-9]{4}$/.test(c)}
/* tolérant : minuscules, espaces, tiret oublié */
const lisCode=t=>{const c=String(t).toUpperCase().replace(/[^A-Z0-9]/g,'');return c.length===7?c.slice(0,3)+'-'+c.slice(3):null};
const lisCle=t=>{const c=String(t).toUpperCase().replace(/[^A-Z0-9]/g,'');return c.length===23&&estCode(c.slice(0,3)+'-'+c.slice(3,7))?{code:c.slice(0,3)+'-'+c.slice(3,7),s:c.slice(7)}:null};
class Souci extends Error{constructor(m,k){super(m);this.k=k}}
async function va(u,o={}){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);let r;try{r=await fetch(u,{...o,signal:c.signal})}catch(e){throw new Souci('Pas de connexion. Vérifie Internet, puis réessaie.','reseau')}finally{clearTimeout(t)}const d=await r.json().catch(()=>({}));if(!r.ok)throw new Souci('Le service en ligne ne répond pas bien. Réessaie dans un moment.',(d.error&&d.error.status)||String(r.status));return d}
let jeton=null,fin=0,cours=null;
async function connexion(){if(jeton&&Date.now()<fin)return jeton;return cours||(cours=(async()=>{
  if(E.r)try{const d=await va(J+'/token?key='+F.cle,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(E.r)});jeton=d.id_token;E.r=d.refresh_token;E.uid=d.user_id;fin=Date.now()+(+d.expires_in-120)*1000;range();return jeton}catch(e){if(e.k==='reseau')throw e}
  const d=await va(A+'/accounts:signUp?key='+F.cle,{method:'POST',headers:{'content-type':'application/json'},body:'{"returnSecureToken":true}'});jeton=d.idToken;E.r=d.refreshToken;E.uid=d.localId;fin=Date.now()+(+d.expiresIn-120)*1000;range();
  /* compte neuf alors qu'on a déjà une île : la clé personnelle redonne le droit d'écrire */
  if(E.code&&E.s)await prouve(E.code,E.s).catch(()=>{});return jeton})().finally(()=>cours=null))}
const ecrit=async(W,garde)=>va(B+':commit',{method:'POST',keepalive:!!garde,headers:{'content-type':'application/json',authorization:'Bearer '+await connexion()},body:JSON.stringify({writes:W})});
const prouve=(code,s)=>ecrit([{update:{name:N+'iles/'+code+'/prive/'+E.uid,fields:{s:{stringValue:s}}},currentDocument:{exists:false}}]);
const doc=(code,p,d)=>({update:{name:N+'iles/'+code,fields:{p:{stringValue:p},nom:{stringValue:d.nom},ile:{stringValue:d.ile},jour:{integerValue:String(d.jour)},app:{stringValue:E.app}}},updateTransforms:[{fieldPath:'maj',setToServerValue:'REQUEST_TIME'}]});
const heure=r=>{const t=r.writeResults&&r.writeResults[0].transformResults;return t?Date.parse(t[0].timestampValue):Date.now()};
/* première mise en ligne : on tire un code libre */
async function cree(d){await connexion();const l=(d.nom.normalize('NFD').toUpperCase().replace(/[^A-Z]/g,'')+tire(3,LET)).slice(0,3),s=tire(16);
  for(let i=0;i<6;i++){const code=l+'-'+tire(4);try{const r=await ecrit([{...doc(code,E.uid,d),currentDocument:{exists:false}},{update:{name:N+'iles/'+code+'/prive/cle',fields:{s:{stringValue:s}}},currentDocument:{exists:false}}]);Object.assign(E,{code,s,p:E.uid,maj:heure(r)});range();return code}catch(e){if(!['ALREADY_EXISTS','FAILED_PRECONDITION'].includes(e.k)&&!(e.k==='PERMISSION_DENIED'&&i<2))throw e}}
  throw new Souci('La mise en ligne n\'est pas encore ouverte. Réessaie plus tard.','PERMISSION_DENIED')}
async function envoie(d,garde){if(!E.code)return;const r=await ecrit([{...doc(E.code,E.p,d),currentDocument:{exists:true}}],garde);E.maj=heure(r);range()}
async function lit(code){let r;try{r=await va(B+'/iles/'+code,{headers:{authorization:'Bearer '+await connexion()}})}catch(e){if(e.k==='NOT_FOUND')throw new Souci('Aucune île avec ce code. Vérifie chaque lettre.','NOT_FOUND');throw e}
  const f=r.fields||{},v=k=>f[k]&&(f[k].stringValue||'');return{code,nom:String(v('nom')||'').slice(0,12),ile:v('ile'),p:v('p'),app:v('app'),jour:+(f.jour&&f.jour.integerValue)||1,maj:Date.parse(f.maj&&f.maj.timestampValue)||0}}
/* retrouver son île ailleurs avec la clé personnelle */
async function recupere(c){await connexion();const d=await lit(c.code);if(d.p!==E.uid)try{await prouve(c.code,c.s)}catch(e){if(e.k==='PERMISSION_DENIED'||e.k==='NOT_FOUND')throw new Souci('Cette clé n\'est pas la bonne. Vérifie chaque lettre.','cle');if(!['ALREADY_EXISTS','FAILED_PRECONDITION'].includes(e.k))throw e}
  Object.assign(E,{code:c.code,s:c.s,p:d.p,maj:d.maj});range();return d}
function ami(code,nom,maj){delete E.non[code];const a=E.amis.find(a=>a.code===code);if(a){if(nom)a.nom=nom;if(maj)a.maj=maj}else E.amis.push({code,nom:nom||code,maj:maj||0});range()}
const oublie=code=>{E.amis=E.amis.filter(a=>a.code!==code);range()};
/* ───── messagerie ───── lus : heure du dernier message lu, par ami */
E.lus=E.lus&&typeof E.lus==='object'?E.lus:{};E.non=E.non&&typeof E.non==='object'?E.non:{};
const conv=c=>[E.code,c].sort().join('_'),ts=f=>Date.parse(f&&f.timestampValue)||0,tx=(f,n)=>String(f&&f.stringValue||'').slice(0,n);
const cloche=(c,nom)=>({update:{name:N+'iles/'+c+'/sonnette/'+E.code,fields:{nom:{stringValue:nom.slice(0,12)}}},updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}]});
const sonne=(c,nom)=>ecrit([cloche(c,nom)]);
const ferme=e=>e.k==='PERMISSION_DENIED'?new Souci('La messagerie n\'est pas encore ouverte.','PERMISSION_DENIED'):e;
async function ecris(c,nom,txt,cad){const id=tire(20),f={de:{stringValue:E.code},nom:{stringValue:nom.slice(0,12)},txt:{stringValue:txt.slice(0,240)}};if(cad)f.cad={stringValue:cad};
  try{const r=await ecrit([{update:{name:N+'convs/'+conv(c)+'/msgs/'+id,fields:f},updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}},cloche(c,nom)]);return{id,de:E.code,nom,txt,cad:cad||'',t:heure(r)}}catch(e){throw ferme(e)}}
async function messages(c){let r;try{r=await va(B+'/convs/'+conv(c)+':runQuery',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+await connexion()},body:JSON.stringify({structuredQuery:{from:[{collectionId:'msgs'}],orderBy:[{field:{fieldPath:'t'},direction:'DESCENDING'}],limit:60}})})}catch(e){throw ferme(e)}
  return r.filter(x=>x.document).map(({document:d})=>({id:d.name.split('/').pop(),de:tx(d.fields.de,8),nom:tx(d.fields.nom,12),txt:tx(d.fields.txt,240),cad:tx(d.fields.cad,20),t:ts(d.fields.t)})).reverse()}
/* qui m'a écrit ou ajouté, et quand */
async function sonnettes(){if(!E.code)return[];const r=await va(B+'/iles/'+E.code+'/sonnette?pageSize=60',{headers:{authorization:'Bearer '+await connexion()}});return(r.documents||[]).map(d=>({de:d.name.split('/').pop(),nom:tx(d.fields.nom,12)||'Un ami',t:ts(d.fields.t)})).filter(s=>estCode(s.de)&&!E.non[s.de])}
const lu=(c,t)=>{if(t>(E.lus[c]||0)){E.lus[c]=t;range()}};
const refuse=c=>{E.non[c]=1;range()};
return{ecris,messages,sonnettes,sonne,lu,refuse,vu:c=>E.lus[c]||0,get code(){return E.code||''},get cle(){return E.code?E.code+'-'+E.s.match(/.{4}/g).join('-'):''},get amis(){return E.amis},get maj(){return E.maj||0},get app(){return E.app},lisCode,lisCle,cree,envoie,lit,recupere,ami,oublie}})();
