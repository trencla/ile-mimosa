/* Île Mimosa : musiques d'arrivée, une par île, calculées par le jeu (aucun fichier à télécharger).
   air : [note MIDI ou 0, temps], acc : un accord par mesure de 4 temps, la première note est la basse. */
const ARRIVEE=(()=>{
const THEMES=[
 {bpm:100,son:'cloche',arp:1,
  acc:[[41,57,60,65],[40,55,60,67],[38,57,62,65],[46,58,62,65],[45,60,65,69],[46,58,65,70],[48,58,64,67],[41,57,60,65]],
  air:[[72,1],[69,.5],[72,.5],[77,2],[76,1],[72,.5],[76,.5],[79,2],[77,.5],[76,.5],[74,1],[69,1],[72,1],[74,3],[0,1],[81,1.5],[79,.5],[77,1],[72,1],[74,.5],[77,.5],[82,1],[81,1],[79,1],[79,1],[76,.5],[79,.5],[84,2],[77,4]],
  court:{acc:[[46,58,65,70],[48,58,64,67],[41,57,60,65]],air:[[74,.5],[77,.5],[82,1],[81,1],[79,1],[79,1],[76,.5],[79,.5],[84,2],[77,4]]}},
 {bpm:112,son:'corde',tambour:1,acc:[[38,57,62,65],[39,58,63,67],[38,57,62,66]],air:[[74,.5],[75,.5],[74,1],[70,.5],[69,.5],[74,1],[79,1],[77,.5],[75,.5],[74,.5],[75,.5],[70,1],[74,4]]},
 {bpm:84,son:'verre',arp:1,acc:[[40,59,64,68],[42,58,64,66],[40,59,64,71]],air:[[83,1],[80,.5],[83,.5],[88,2],[87,.5],[85,.5],[82,1],[78,1],[82,1],[83,4]]},
 {bpm:108,son:'bois',tambour:1,arp:1,acc:[[43,59,62,67],[48,60,64,67],[43,59,62,69]],air:[[79,.5],[74,.5],[76,.5],[79,.5],[83,1],[81,.5],[79,.5],[76,.5],[79,.5],[84,1],[81,.5],[79,.5],[81,1],[79,4]]}];
let echo=null;const freq=n=>440*2**((n-69)/12);
function salle(AC){if(echo&&echo.context===AC)return echo;const n=AC.sampleRate*2.4|0,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}echo=AC.createConvolver();echo.buffer=b;return echo}
/* lance la musique ; renvoie sa durée et de quoi la couper en douceur */
function joue(AC,sortie,z,volume,entiere){
 const T=THEMES[z]||THEMES[0],M=!entiere&&T.court||T,tps=60/T.bpm,t0=AC.currentTime+.12,G=AC.createGain(),R=salle(AC),rg=AC.createGain(),src=[];
 G.gain.value=volume;rg.gain.value=.34;G.connect(sortie);R.disconnect();R.connect(rg).connect(G);
 const osc=(f,t,d,v,type,att=.008,reverb=1)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(G);if(reverb)g.connect(R);o.start(t);o.stop(t+d+.05);src.push(o)};
 const SONS={cloche:(f,t,d)=>{osc(f,t,d+.7,.12,'triangle');osc(f*2,t,d*.6+.3,.035,'sine');osc(f*4.02,t,.22,.018,'sine')},
  corde:(f,t,d)=>{osc(f,t,d*.8+.25,.1,'sawtooth',.004);osc(f/2,t,d+.3,.09,'triangle')},
  verre:(f,t,d)=>{osc(f,t,d+1.3,.1,'sine');osc(f*2.76,t,.7,.025,'sine');osc(f*5.4,t,.25,.012,'sine')},
  bois:(f,t)=>{osc(f,t,.45,.16,'sine',.003);osc(f*3.93,t,.09,.05,'sine',.002)}};
 let t=t0;for(const [n,l]of M.air){if(n)SONS[T.son](freq(n),t,l*tps);t+=l*tps}
 M.acc.forEach((A,m)=>{const a=t0+m*4*tps,fin=m===M.acc.length-1,d=(fin?5:4.2)*tps;
  osc(freq(A[0]),a,d,.17,'sine',.03,0);if(!fin)osc(freq(A[0]),a+2*tps,2*tps,.11,'sine',.03,0);
  A.slice(1).forEach(n=>{osc(freq(n),a,d,.032,'triangle',.35);osc(freq(n)*1.004,a,d,.022,'triangle',.45)});
  if(T.arp&&!fin)for(let i=0;i<8;i++)osc(freq(A[1+[0,1,2,1][i%4]]+12),a+i*tps/2,.4,.03,'triangle');
  if(T.tambour&&!fin)for(const [b,f]of[[0,95],[1.5,120],[2,95],[3,140],[3.5,120]]){osc(f,a+b*tps,.24,.2,'sine',.003);osc(f*.55,a+b*tps,.3,.14,'sine',.003)}});
 const duree=t-t0+.8;
 return{fin:t0+duree,coupe:(d=.8)=>{const n=AC.currentTime;G.gain.cancelScheduledValues(n);G.gain.setValueAtTime(G.gain.value,n);G.gain.linearRampToValueAtTime(0,n+d);src.forEach(o=>{try{o.stop(n+d+.05)}catch(e){}})}}}
return{THEMES,joue,duree:(z,entiere)=>{const T=THEMES[z],M=!entiere&&T.court||T;return M.acc.length*4*60/T.bpm}}})();
