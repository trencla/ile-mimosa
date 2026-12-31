/* Île Mimosa : tout ce qui compose le personnage du joueur (peau, visage, cheveux).
   Chaque forme suit le format de geo() : [forme, couleur, x, y, z, lx, ly, lz, rx, ry, rz, motif].
   La tête est une boule de 1 × 0,94 × 0,92 centrée en 0 ; le visage regarde vers +z. */
const PERSONNAGE=(()=>{
const {sin,cos,PI,abs}=Math,Y=new THREE.Vector3(0,1,0),q=new THREE.Quaternion(),e=new THREE.Euler();
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
/* mélange de deux couleurs, t de 0 à 1 */
const mel=(a,b,t)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
/* point du crâne : a tourne autour de la tête (0 devant), h monte (PI/2 au sommet) */
const crane=(a,h,r=1)=>[.53*r*cos(h)*sin(a),.05+.5*r*sin(h),-.05+.5*r*cos(h)*cos(a)];
/* petites formes : moins de facettes, invisibles à cette taille */
const bille=w=>w<=.13?'o':w<=.3?'m':'s';
/* forme allongée reliant deux points */
const brin=(c,a,b,w,tx=0,f='s')=>{const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length();e.setFromQuaternion(q.setFromUnitVectors(Y,d.normalize()));return[f==='s'?bille(w):f,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,l*(f==='s'?1.25:1)+(f==='s'?w*.3:0),w,e.x,e.y,e.z,tx]};
const suite=(c,P,w,tx)=>P.slice(1).map((p,i)=>brin(c,P[i],p,w,tx));
const N=(n,f)=>[...Array(n)].flatMap((_,i)=>f(i)),S2=f=>[1,-1].flatMap(f);
const boule=(c,p,w,h=w,d=w,tx=0)=>[bille(w),c,p[0],p[1],p[2],w,h,d,0,0,0,tx];
/* motifs de surface : 2 mèches lisses, 5 cheveux crépus */
const LISSE=2,CREPU=5;
/* calottes : cheveux plaqués sur le crâne */
const calotte=(c,tx=0,r=1)=>['s',c,0,.13,-.1,1.12*r,.92*r,.96*r,0,0,0,tx];
const ras=(c,p)=>['s',mel(c,p,.22),0,.075,-.06,1.035,.92,.93,0,0,0,CREPU];
/* rideaux de cheveux partant d'une raie au milieu */
const rideau=(c,tx,bas,w)=>S2(s=>[brin(c,[.02*s,.53,.1],[s*.42,.2,.33],.24,tx),brin(c,[s*.44,.3,.22],[s*.53,bas,.1],w,tx),brin(c,[s*.47,.25,.02],[s*.5,bas-.06,-.12],w*1.15,tx)]);
const frangeDroite=(c,tx)=>N(9,i=>[brin(c,crane((i-4)*.19,1.15,1.03),crane((i-4)*.2,.4,1.06),.17,tx)]);
const nappe=(c,bas,tx,w=.2)=>N(9,i=>{const a=PI+(i-4)*.33;return[brin(c,crane(a,.35,.98),[.5*sin(a),bas+.05*abs(i-4),-.06+.42*cos(a)],w,tx)]});
/* locks ou tresses qui tombent : tout le tour sauf le visage */
const tombantes=(c,n,bas,w,bout)=>N(n,i=>{const a=.95+(2*PI-1.9)*i/(n-1),j=i%2*.07,r=i%3*.012,A=crane(a,.5,1.0),B=[(.55+r)*sin(a),bas+j,-.05+(.47+r)*cos(a)];const M=[(.57+r)*sin(a),.05,-.05+(.53+r)*cos(a)],k=5,L=N(k,m=>[[0,1,2].map(d=>M[d]+(B[d]-M[d])*(m+1)/k+(d===1?0:.018*(m%2?1:-1)))]);return[...suite(c,[A,M,...L],w,CREPU),...(bout?bout(B,i):[])]});
const rayons=(c,n,w)=>N(n,i=>{const a=i*2*PI/n;return cos(a)>.75?[]:suite(c,[crane(a,1.4,1.05),crane(a,.95,1.09),crane(a,.45,1.07)],w,CREPU)});
/* petites boucles posées en spirale sur le crâne */
const spirale=(c,n,r,w,h0,tx,garde=()=>true)=>N(n,i=>{const h=Math.asin(1-(i+.5)/n*(1-sin(h0))),a=i*2.4;if(cos(a)*cos(h)>.55&&h<.72||!garde(a,h))return[];return[boule(c,crane(a,h,r),w*(.9+i%3*.1),w*.95,w,tx)]});
const perles=['#ffd23f','#f2604c','#35ad9c'];

/* nom, formes(cheveux, chapeau porté, peau), famille, sans la base ni la mèche habituelles */
const COIFFURES={
 lisseLong:['Long et lisse',c=>[calotte(c,LISSE),...rideau(c,LISSE,-.62,.17),...nappe(c,-.72,LISSE)],'lisses'],
 frangeD:['Carré à frange',c=>[calotte(c,LISSE,1.02),...frangeDroite(c,LISSE),...nappe(c,-.3,LISSE,.24),...S2(s=>[brin(c,[s*.48,.25,.2],[s*.52,-.28,.16],.2,LISSE),brin(c,[s*.51,.25,0],[s*.54,-.3,-.04],.22,LISSE)])],'lisses'],
 raie:['Court, raie au milieu',c=>[calotte(c,LISSE,1.01),...S2(s=>[brin(c,[.03*s,.54,.08],[s*.34,.27,.38],.24,LISSE),brin(c,[.05*s,.5,.18],[s*.2,.33,.41],.15,LISSE),brin(c,[s*.4,.34,.24],[s*.5,.06,.16],.17,LISSE)])],'lisses'],
 pics:['Court en pétard',(c,x)=>[calotte(c,LISSE,1.01),...N(24,i=>{const h=.35+i/24*1.1,a=i*2.4;if(x&&h>.55||cos(a)>.35&&h<.6)return[];return[brin(c,crane(a,h,.95),crane(a+.15,h+.05,1.32),.17,LISSE,'k')]}),...(x?[]:N(5,i=>[brin(c,crane((i-2)*.32,1,1),crane((i-2)*.36+.12,.52,1.08),.16,LISSE)]))],'lisses'],
 coteLisse:['Peigné sur le côté',c=>[calotte(c,LISSE),...N(6,i=>[brin(c,[-.3+i*.03,.42-.02*i,.28-.1*i],[.32,.5-.03*i,.32-.12*i],.2,LISSE)]),brin(c,[-.3,.4,.27],[.1,.42,.4],.17,LISSE)],'lisses'],
 ondCourt:['Ondulé court',(c,x)=>[calotte(c,LISSE,1.02),...N(5,i=>suite(c,[crane((i-2)*.36-.1,1.25,1.02),crane((i-2)*.36+.12,.95,1.12),crane((i-2)*.42,.6,1.07)],.19,LISSE)),...(x?[]:N(10,i=>{const a=1+(2*PI-2)*i/9;return suite(c,[crane(a,1.1,1.02),crane(a+.15,.6,1.1),crane(a,.12,1.04)],.2,LISSE)}))],'ondulés'],
 ondLong:['Ondulé long',c=>[calotte(c,LISSE),...S2(s=>suite(c,[[.02*s,.53,.1],[s*.4,.3,.34],[s*.57,.02,.2],[s*.48,-.24,.17],[s*.58,-.5,.12],[s*.5,-.72,.12]],.2,LISSE)),...N(8,i=>{const a=PI+(i-3.5)*.37,z=i%2?.06:-.06;return suite(c,[crane(a,.4,1),[.56*sin(a+z),-.05,-.06+.5*cos(a)],[.5*sin(a-z),-.32,-.06+.44*cos(a)],[.56*sin(a+z),-.58,-.06+.46*cos(a)],[.48*sin(a),-.8,-.05+.4*cos(a)]],.21,LISSE)})],'ondulés'],
 bouclettes:['Bouclettes longues',(c,x)=>[calotte(c),...spirale(c,46,1.12,.23,-.1,0,(a,h)=>!x||h<.45),...N(30,i=>{const a=1+(2*PI-2)*((i*7)%30)/29,y=-.12-.5*(i%5)/4;return[boule(c,[(.56+.05*(i%2))*sin(a),y,-.06+(.5+.04*(i%2))*cos(a)],.24,.22,.24)]})],'bouclés'],
 bouclesHaut:['Boucles, côtés courts',(c,x,p)=>[ras(c,p),...(x?[]:N(28,i=>{const a=i*2.4,r=Math.sqrt((i+.5)/28);return[boule(c,[.36*r*sin(a),.56-.14*r*r+.05*(i%2),-.02+.4*r*cos(a)],.22,.2,.22)]}))],'bouclés'],
 frisesMi:['Boucles aux épaules',(c,x)=>[calotte(c),...spirale(c,40,1.16,.25,-.2,0,(a,h)=>!x||h<.45),...N(16,i=>{const a=1.05+(2*PI-2.1)*i/15;return[boule(c,[.6*sin(a),-.2-.1*(i%2),-.06+.54*cos(a)],.27,.25,.27)]})],'bouclés'],
 ras:['Rasé court',(c,x,p)=>[ras(c,p)],'crépus'],
 afroCourt:['Afro court',(c,x)=>[calotte(c,CREPU,.99),...spirale(c,60,1.06,.2,-.15,CREPU,(a,h)=>!x||h<.45)],'crépus'],
 afroRond:['Grand afro',(c,x)=>x?[calotte(c,CREPU),...spirale(c,50,1.35,.36,-.3,CREPU,(a,h)=>h<.35)]:[['s',c,0,.24,-.2,1.62,1.42,1.2,0,0,0,CREPU],...spirale(c,80,1.42,.3,-.35,CREPU,(a,h)=>cos(a)<.3||h>.62)],'crépus'],
 degrade:['Dégradé carré',(c,x,p)=>[ras(c,p),...(x?[]:[['c',c,0,.53,-.06,.9,.34,.8,0,0,0,CREPU],['s',c,0,.69,-.06,.9,.14,.8,0,0,0,CREPU]])],'crépus'],
 puffs:['Deux puffs',(c,x)=>[calotte(c,CREPU,.97),...S2(s=>[...N(16,i=>{const h=Math.asin(1-(i+.5)/8),a=i*2.4;return[boule(c,[s*(x?.56:.46)+.17*cos(h)*sin(a),(x?.05:.55)+.17*sin(h),-.1+.17*cos(h)*cos(a)],.2,.2,.2,CREPU)]}),['t','#ffd23f',s*(x?.47:.35),x?.07:.42,-.09,.25,.25,.9,1.57,s*.75,0]])],'crépus'],
 puff:['Puff haut',(c,x)=>[calotte(c,CREPU,.97),...(x?[]:[...N(26,i=>{const h=Math.asin(1-(i+.5)/13),a=i*2.4;return[boule(c,[.26*cos(h)*sin(a),.76+.2*sin(h),-.1+.26*cos(h)*cos(a)],.26,.24,.26,CREPU)]}),['t','#f2604c',0,.56,-.09,.44,.44,1.3,1.57]])],'crépus'],
 locks:['Locks longues',(c,x)=>[calotte(c,CREPU,.98),...rayons(c,15,.15),...tombantes(c,16,-.68,.15)],'locks et tresses'],
 locksCourtes:['Locks courtes',(c,x)=>[calotte(c,CREPU,.98),...N(26,i=>{const h=Math.asin(1-(i+.5)/26),a=i*2.4;if(x&&h>.5)return[];const k=cos(a)*cos(h);if(k>.62&&h<.55)return[];const A=crane(a,h,1),B=crane(a,h-.28,1.3);return[brin(c,A,[B[0],Math.max(B[1],k>.2?.27:-.3),B[2]],.14,CREPU)]})],'locks et tresses'],
 locksHaut:['Locks attachées',(c,x)=>[calotte(c,CREPU,.98),...rayons(c,15,.13),...(x?[]:[['t','#35ad9c',0,.57,-.1,.32,.32,1.2,1.57],...N(11,i=>{const a=i*2*PI/11;return suite(c,[[.05*sin(a),.56,-.1+.05*cos(a)],[.2*sin(a),.84,-.12+.18*cos(a)],[.36*sin(a),.66-.1*(i%2),-.14+.3*cos(a)]],.12,CREPU)})])],'locks et tresses'],
 collees:['Tresses collées',(c,x,p)=>[['s',mel(p,c,.45),0,.055,-.05,1.02,.93,.92],...N(7,i=>{const u=(i-3)*.145;return[...N(9,j=>{const t=.55+j*.29,k=Math.sqrt(1-(u/.53)**2);return[boule(c,[u,.05+.49*k*sin(t),-.05+.5*k*cos(t)],.12,.12,.13,CREPU)]}),...suite(c,[[u,-.05,-.5],[u*1.1,-.3,-.46],[u*1.15,-.5-.05*(i%2),-.4]],.1,CREPU)]})],'locks et tresses'],
 box:['Longues tresses perlées',(c,x)=>[calotte(c,CREPU,.98),...rayons(c,19,.11),...tombantes(c,21,-.72,.092,(B,i)=>[boule(perles[i%3],[B[0],B[1]-.03,B[2]],.12,.11,.12)])],'locks et tresses'],
 chauve:['Crâne nu',()=>[],'autres']};

/* yeux : [nom, largeur, hauteur, inclinaison] */
const YEUX={ronds:['Ronds',.11,.17,0],grands:['Grands',.145,.205,0],amande:['En amande',.165,.125,.26],fins:['Fins',.175,.085,.16],doux:['Doux',.15,.13,-.24],rieurs:['Rieurs',0,0,0]};
const IRIS=[['#1d1a24','noir'],['#5a3420','brun foncé'],['#8a5228','brun'],['#a8743a','noisette'],['#c8902e','ambre'],['#4f8a4a','vert'],['#8fb84a','vert clair'],['#2fa39a','turquoise'],['#3f86c0','bleu'],['#6fb7ea','bleu clair'],['#7f97a3','gris'],['#8a5ac0','violet']];
const SOURCILS={aucun:['Sans',()=>[]],fins:['Fins',c=>S2(s=>[['s',c,s*.2,.135,.425,.17,.035,.05,-.1,s*.35,s*.1]])],epais:['Épais',c=>S2(s=>[['s',c,s*.2,.14,.425,.2,.065,.06,-.1,s*.35,s*.12]])],arques:['Arqués',c=>S2(s=>[['s',c,s*.155,.15,.435,.11,.04,.05,-.1,s*.2,s*.35],['s',c,s*.245,.147,.405,.12,.038,.05,-.1,s*.5,-s*.4]])],droits:['Droits',c=>S2(s=>[['b',c,s*.2,.13,.425,.17,.045,.05,-.1,s*.35,0]])]};
const NEZ={petit:['Petit',c=>[['s',c,0,-.09,.46,.1,.08,.08]]],rond:['Rond',c=>[['s',c,0,-.09,.46,.14,.125,.12]]],large:['Large',c=>[['s',c,0,-.085,.46,.13,.11,.11],...S2(s=>[['s',c,s*.065,-.105,.45,.1,.085,.09]])]],long:['Long',c=>[['s',c,0,-.045,.45,.085,.2,.1,-.15],['s',c,0,-.115,.47,.105,.09,.1]]],busque:['Busqué',c=>[['s',c,0,-.02,.46,.085,.14,.12],['s',c,0,-.09,.47,.1,.13,.13],...S2(s=>[['s',c,s*.045,-.125,.45,.07,.055,.07]])]],retrousse:['Retroussé',c=>[['s',c,0,-.085,.47,.1,.09,.11,-.5],...S2(s=>[['s',c,s*.045,-.1,.45,.065,.055,.07]])]]};
const BOUCHES={discrete:['Discrète',(c,m)=>[['s',c,0,-.22,.41,m?.16:.13,m?.055:.035,.05]]],
 sourire:['Sourire',c=>N(5,i=>{const u=(i-2)/2;return[['s',c,u*.09,-.235+.035*u*u,.415-.012*u*u,.065,.036,.04,0,0,u*.6]]})],
 pulpeuse:['Pulpeuse',c=>[...S2(s=>[['s',c,s*.04,-.2,.418,.1,.05,.06,0,0,-s*.2]]),['s',mel(c,'#ffffff',.12),0,-.24,.41,.15,.065,.07]]],
 fine:['Fine',c=>[['s',c,0,-.22,.415,.19,.024,.04]]],
 rire:['Grand sourire',c=>[['s','#7a2430',0,-.225,.4,.24,.13,.07],['s','#ffffff',0,-.19,.418,.19,.05,.05],['s','#f08a8a',0,-.262,.41,.11,.045,.04]]],
 moue:['Petite moue',c=>[['s',c,0,-.21,.42,.075,.042,.05],['s',c,0,-.245,.415,.06,.036,.05]]]};
const machoire=(c,w,tx)=>N(13,i=>{const a=(i-6)*.235,h=-.9+.1*abs(i-6);return[boule(c,[.49*cos(h)*sin(a),.94*.5*sin(h)-.02,.455*cos(h)*cos(a)],w,w,w,tx)]});
const BARBES={aucune:['Sans',()=>[]],
 naissante:['Naissante',(c,p)=>machoire(mel(p,c,.38),.2,CREPU)],
 collier:['Collier',c=>machoire(c,.15,CREPU)],
 courte:['Courte',c=>machoire(c,.23,CREPU)],
 pleine:['Pleine',c=>[...machoire(c,.28,CREPU),...N(5,i=>[boule(c,[(i-2)*.11,-.47,.27-.02*abs(i-2)],.24,.24,.24,CREPU)])]],
 longue:['Longue',c=>[...machoire(c,.28,CREPU),...N(5,i=>[brin(c,[(i-2)*.12,-.42,.28-.02*abs(i-2)],[(i-2)*.05,-.78+.05*abs(i-2),.27],.2,CREPU)])]],
 bouc:['Bouc',c=>[['s',c,0,-.36,.33,.17,.18,.15,0,0,0,CREPU]]],
 mouche:['Mouche',c=>[['s',c,0,-.295,.385,.075,.07,.06,0,0,0,CREPU]]]};
/* la moustache se choisit à part et va avec toutes les barbes */
const MOUSTACHES={aucune:['Sans',()=>[]],
 crayon:['Crayon',c=>S2(s=>[['s',c,s*.06,-.172,.432,.13,.022,.045,0,s*.2,-s*.14]])],
 classique:['Classique',c=>S2(s=>[['s',c,s*.075,-.165,.43,.17,.06,.06,0,0,-s*.25]])],
 fournie:['Fournie',c=>S2(s=>[['s',c,s*.07,-.16,.435,.18,.095,.08,0,0,-s*.2,CREPU],['s',c,s*.14,-.185,.41,.1,.07,.06,0,0,-s*.5,CREPU]])],
 guidon:['En guidon',c=>S2(s=>suite(c,[[s*.01,-.16,.455],[s*.1,-.185,.445],[s*.18,-.165,.415],[s*.215,-.115,.4]],.055,0))],
 tombante:['Tombante',c=>S2(s=>suite(c,[[s*.01,-.155,.455],[s*.1,-.175,.44],[s*.135,-.25,.405],[s*.14,-.33,.36]],.055,0))]};
const DETAILS={rousseurs:'Taches de rousseur',beaute:'Grain de beauté'};

/* yeux, joues, nez, bouche, sourcils, barbe */
function visage(peau,ch,t){const y=YEUX[t.yx]||YEUX.ronds,ir=t.cY||'#1d1a24',noir='#1d1a24',L=[];
 for(const s of[1,-1]){
  if(t.yx==='rieurs')for(let i=0;i<5;i++){const u=(i-2)/2;L.push(['s',noir,s*.19+u*.07,.025-.05*u*u,.435-.012*abs(u),.066,.032,.05,0,0,-u*.75])}
  else if(ir===noir){const [,w,h,a]=y;L.push(['s',noir,s*.19,-.02,.43,w,h,.07,0,0,s*a]);
   if(a)L.push(['s',noir,s*(.19+w*.44*Math.cos(a)),-.02+w*.5*sin(a)+.012,.405,.06,.028,.05,0,s*.5,s*(a+.3)]);
   L.push(['s','#ffffff',s*.19+.02,-.02+h*.26,.46,.036,Math.min(.05,h*.4),.03])}
  /* yeux de couleur : l'iris remplit l'œil en hauteur et regarde un peu vers le nez, la paupière le coupe en haut ;
     le blanc ne se voit que sur les côtés, sinon le regard paraît écarquillé */
  else{const [,w0,h0,a]=y,w=w0*(a?1.16:1.3),h=h0*(a>0?1.22:1.04),A=s*a*.42,q=Math.min(w*.8,h*(h<.12?1.25:.96)),v=h,X=s*.185,Y=-.02,I=X-s*w*.05,cil='#241a1e',cx=Math.cos(A),sx=sin(A);
   L.push(['s','#fbf7f2',X,Y,.426,w,h,.06,0,s*.2,A],
    ['s',mel(ir,'#1d1a24',.45),I,Y,.436,q,v,.056,0,s*.12],['s',mel(ir,'#1d1a24',.08),I,Y-v*.09,.441,q*.86,v*.76,.053,0,s*.12],['s',mel(ir,'#ffffff',.3),I,Y-v*.25,.4475,q*.6,v*.32,.043,0,s*.12],
    ['s','#17141c',I,Y+v*.02,.4485,q*.52,v*.54,.047,0,s*.12],
    /* paupière : un arc de trois traits, et un cil au coin */
    ...[-1,0,1].map(u=>{const x=u*w*.33,y_=h*(.475-.12*u*u);return['s',cil,X+x*cx-y_*sx,Y+x*sx+y_*cx,.437-.013*u*s-.006*abs(u),w*.46,.036+h*.05,.062,-.1,s*.2,A-u*.5]}),
    ['s',cil,X+s*w*.55*cx,Y+s*w*.55*sx+h*.3,.4,.055,.024,.05,0,s*.5,A+s*.5],
    ['s','#ffffff',I+q*.16,Y+v*.17,.466,q*.27,v*.21,.024],['s','#ffffff',I-q*.17,Y-v*.2,.464,q*.12,v*.09,.018])}
  L.push(['s',t.mJ||mel(peau,'#ff6a6a',.32),s*.33,-.18,.35,t.mJ?.19:.14,t.mJ?.11:.08,.06])}
 const sc=ch==='#fff8ea'?'#b9b2a4':mel(ch,'#1d1a24',.3);
 L.push(...(NEZ[t.nz]||NEZ.petit)[1](mel(peau,'#8a2f1c',.13)),...(BOUCHES[t.bc]||BOUCHES.discrete)[1](t.mL||mel(peau,'#9c2836',.55),!!t.mL),...(SOURCILS[t.sc]||SOURCILS.aucun)[1](sc),...(BARBES[t.bb]||BARBES.aucune)[1](ch,peau),...(MOUSTACHES[t.ms]||MOUSTACHES.aucune)[1](ch,peau));
 return L}
const tete=peau=>[['s',peau,0,0,0,1,.94,.92],['s',peau,.5,-.06,0,.15,.2,.14],['s',peau,-.5,-.06,0,.15,.2,.14]];
/* base et mèche avant des coiffures d'origine */
const base=ch=>[['s',ch,0,.13,-.1,1.12,.92,.96]],meche=c=>[['s',c,-.22,.36,.24,.62,.3,.46,.3,0,.25],['s',c,.27,.35,.24,.48,.28,.44,.3,0,-.3]];

const COUVRE={
 voile:['Voile',0,c=>[['s',c,0,.04,-.09,1.25,1.12,1.0],['s',c,0,-.42,-.02,1.02,.5,.86],['s',mel(c,'#ffffff',.1),0,-.6,.05,.98,.42,.8],['s',c,0,-.55,-.26,.96,.8,.5]]],
 foulard:['Foulard noué',0,c=>[['s',c,0,.17,-.09,1.17,.94,1.02],...S2(s=>[brin(mel(c,'#ffffff',.16),[s*.5,.18,.08],[0,.42,.4],.15)]),['s',c,0,.58,.26,.26,.24,.24],...S2(s=>[['s',c,s*.17,.68,.24,.3,.18,.14,0,0,s*.6]])]],
 turban:['Turban',0,c=>[['s',c,0,.3,-.09,1.22,.82,1.1],...N(3,i=>S2(s=>[brin(mel(c,i%2?'#ffffff':'#000000',.1),[s*.46,.2+.1*i,.2-.04*i],[-s*.04,.42+.1*i,.4-.08*i],.18)])),['s','#ffd23f',0,.42,.47,.1,.12,.06]]]};
const CACHE=['voile','foulard','turban'];

const PEAUX=[['#ffe6d6','porcelaine'],['#ffdcc0','très claire'],['#f5c39a','claire'],['#f0cd9f','ivoire dorée'],['#e2b07e','miel'],['#d99a6c','dorée'],['#c28a58','olive'],['#a86a42','brune'],['#8b5434','noisette'],['#6f4229','foncée'],['#54301f','ébène'],['#3e2318','ébène profond']];
const TEINTS=[['#2a2028','noir'],['#46291a','brun foncé'],['#6b3f22','brun'],['#91603a','châtain'],['#c9782e','roux'],['#a8432a','auburn'],['#f0c255','blond'],['#f6e0a8','blond clair'],['#a3a6ab','gris'],['#fff8ea','blanc'],['#e0569a','rose'],['#4c7bd0','bleu'],['#35ad9c','turquoise'],['#8a5ac0','violet'],['#c8322c','rouge']];
/* apparence au hasard : chaque trait est tiré seul, tout se mélange */
const hasard=libres=>{const p=L=>L[Math.floor(Math.random()*L.length)],k=o=>p(Object.keys(o));return{peau:p(PEAUX)[0],ch:p(TEINTS.slice(0,Math.random()<.85?9:15))[0],t:{coif:p(libres),yx:k(YEUX),cY:p(IRIS)[0],sc:p(['fins','epais','arques','droits']),nz:k(NEZ),bc:k(BOUCHES),bb:Math.random()<.22?p(Object.keys(BARBES).slice(1)):'aucune',ms:Math.random()<.16?p(Object.keys(MOUSTACHES).slice(1)):'aucune',mM:Math.random()<.2?p(Object.keys(DETAILS)):'aucun'}}};
return{brin,COIFFURES,COUVRE,CACHE,YEUX,IRIS,SOURCILS,NEZ,BOUCHES,BARBES,MOUSTACHES,DETAILS,PEAUX,TEINTS,visage,tete,base,meche,hasard,mel}})();
