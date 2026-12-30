/* Île Mimosa : petites voix des habitants. Le texte français est découpé en syllabes, chacune
   est chantée très vite par une « bouche » calculée (formants des voyelles, souffle des consonnes). */
const VOIX=(()=>{
/* résonances de la bouche pour chaque voyelle */
const V={a:[760,1350,2650],é:[400,2150,2850],è:[580,1850,2650],i:[300,2400,3150],o:[460,900,2600],u:[300,1850,2450],ou:[320,780,2400],an:[640,1000,2500],in:[620,1550,2600],on:[440,750,2500],eu:[420,1450,2450],oi:[600,1100,2550]};
const SONS=[[/^(eau|au|ô|o(?![iun]))/,'o'],[/^(ou|où|oû)/,'ou'],[/^oi/,'oi'],[/^(ain|ein|in|im|un|yn)(?![aeiouyéèêhnm])/,'in'],[/^(an|am|en|em)(?![aeiouyéèêhnm])/,'an'],[/^(on|om)(?![aeiouyéèêhnm])/,'on'],[/^(œu|eu|œ)/,'eu'],[/^(ai|ei|è|ê|ë)/,'è'],[/^(é|er(?![a-zà-ÿ])|ez(?![a-zà-ÿ]))/,'é'],[/^[aàâ]/,'a'],[/^[iîïy]/,'i'],[/^[uùûü]/,'u'],[/^o/,'o'],[/^e(?=s?(?![a-zà-ÿ]))/,''],[/^e/,'eu']];
const type=c=>/[ptkcqbdg]/.test(c)?'p':/[sfzjvçx]/.test(c)?'s':/[mn]/.test(c)?'m':/[lr]/.test(c)?'l':'';
/* liste de syllabes : i = position dans le texte, v = voyelle, c = consonne d'attaque, m = mélodie */
function decoupe(txt){const t=txt.toLowerCase(),L=[];let c='',i=0,debut=0;
 while(i<t.length){const r=t.slice(i);let q=null;
  if(/^qu/.test(r)){c='p';i+=2;continue}
  for(const [re,v]of SONS){const m=re.exec(r);if(m){q=[m[0].length,v];break}}
  if(q){if(q[1]){L.push({i,v:q[1],c,m:0});c=''}i+=q[0]}
  else{const l=t[i];if(/[a-zç]/.test(l))c=type(l)||c;else{c='';if(/[.!?…]/.test(l)){const f=L.slice(debut);if(f.length){f[f.length-1].fin=1;if(l==='?')f.slice(-2).forEach((s,k,A)=>s.m=(k+1)*5/A.length);else if(l==='!')f.forEach((s,k)=>s.m=k%2?1:3);else f[f.length-1].m=-3}debut=L.length}else if(l===','&&L.length)L[L.length-1].m=2}i++}}
 return L}
let bruit=null;
function souffle(AC){if(bruit&&bruit.sampleRate===AC.sampleRate)return bruit;const n=AC.sampleRate*.25|0;bruit=AC.createBuffer(1,n,AC.sampleRate);const d=bruit.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return bruit}
/* fait entendre une syllabe à l'instant t ; ton : hauteur de l'habitant (42 grave, 78 aigu) */
function syllabe(AC,sortie,s,ton,vol,t){
 const u=Math.max(0,Math.min(1,(ton-42)/36)),k=.84+.46*u,h=48+24*u+s.m+(Math.random()*3-1.5),f=440*2**((h-69)/12),d=s.fin?.15:.095,F=V[s.v],G=AC.createGain();
 G.gain.setValueAtTime(.0001,t);G.gain.linearRampToValueAtTime(vol,t+(s.c==='p'?.006:.018));G.gain.setValueAtTime(vol,t+d*.55);G.gain.exponentialRampToValueAtTime(.0001,t+d);G.connect(sortie);
 const o=AC.createOscillator();o.type=ton%3===0?'square':'sawtooth';o.frequency.setValueAtTime(f*1.05,t);o.frequency.linearRampToValueAtTime(f*(s.m>3?1.22:.95),t+d);
 F.forEach((q,i)=>{const b=AC.createBiquadFilter(),g=AC.createGain();b.type='bandpass';b.Q.value=[4,7,8][i];b.frequency.setValueAtTime(Math.min(9000,q*k*(s.c==='l'&&i===1?.75:s.c==='m'&&i===0?.6:1)),t);b.frequency.linearRampToValueAtTime(Math.min(9000,q*k),t+d*.45);g.gain.value=[1.5,1.1,.5][i];o.connect(b).connect(g).connect(G)});
 const w=AC.createBiquadFilter();w.type='lowpass';w.frequency.value=f*1.6;o.connect(w);const wg=AC.createGain();wg.gain.value=.3;w.connect(wg).connect(G);
 o.start(t);o.stop(t+d+.02);
 if(s.c==='p'||s.c==='s'){const n=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),l=s.c==='s'?.05:.016;n.buffer=souffle(AC);b.type='bandpass';b.frequency.value=s.c==='s'?5200:2300*k;b.Q.value=.9;g.gain.setValueAtTime(vol*(s.c==='s'?.32:.5),t);g.gain.exponentialRampToValueAtTime(.0001,t+l);n.connect(b).connect(g).connect(sortie);n.start(t,Math.random()*.15);n.stop(t+l+.01)}}
return{decoupe,syllabe}})();
