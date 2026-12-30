/* Île Mimosa : véhicules du garage et cadeaux à code.
   Un véhicule : c(couleur) = formes fixes, roues = [x, y, z, rayon, épaisseur], assise = hauteur du personnage,
   jambes / bras = angles, v = vitesse (courir : 6), acc = accélération. L'avant est vers +z. */
const GARAGE=(()=>{
const brin=PERSONNAGE.brin,noir='#2b2d33',gris='#aab6bd',tube=(c,a,b,w)=>brin(c,a,b,w,0,'c');
const S2=f=>[1,-1].flatMap(f);
const scooter=(c,d='#fff6e2')=>[['b',d,0,.27,.08,.36,.09,.62],['s',c,0,.45,-.4,.54,.46,.82],['s',c,0,.35,-.62,.4,.3,.4],['s','#33363d',0,.67,-.32,.4,.15,.66],['b',c,0,.56,.4,.5,.66,.1,-.24],['b',d,0,.6,.455,.2,.4,.06,-.24],
 tube(gris,[0,.72,.36],[0,1.06,.26],.08),tube(noir,[-.34,1.06,.26],[.34,1.06,.26],.055),...S2(s=>[tube(gris,[s*.26,1.06,.26],[s*.36,1.24,.24],.025),['s',gris,s*.37,1.27,.24,.15,.13,.04]]),
 ['s',c,0,.93,.38,.3,.26,.24],['s','#fff3b8',0,.93,.49,.17,.17,.08],['s',c,0,.36,.62,.24,.2,.46],['s','#e23d36',0,.5,-.8,.2,.1,.08],['b','#33363d',0,.62,-.78,.34,.04,.24],['c',gris,.23,.2,-.5,.09,.5,.09,1.57]];
const L={
 trott:{n:'Trottinette',prix:3500,v:7.6,acc:3,assise:.17,bras:-1.25,d:'Légère et pratique. On pousse du pied et ça file.',roues:[[0,.11,.5,.11,1],[0,.11,-.46,.11,1]],
  c:c=>[['b','#33363d',0,.17,0,.26,.06,.86],['b',c,0,.205,-.05,.2,.02,.56],tube(c,[0,.16,.46],[0,1.02,.36],.07),tube(noir,[-.27,1.02,.36],[.27,1.02,.36],.055),['s',c,0,.24,-.48,.12,.06,.24,.3],['s','#fff3b8',0,.86,.43,.1,.1,.06]]},
 velo:{n:'Vélo',prix:8000,v:9.2,acc:2.4,assise:.42,bras:-1.2,pedale:1,d:'Un panier à l\'avant, une sonnette, et le vent dans les cheveux.',roues:[[0,.31,.62,.31,.7],[0,.31,-.56,.31,.7]],
  c:c=>[tube(c,[0,.31,-.05],[0,.72,-.22],.06),tube(c,[0,.68,-.2],[0,.8,.42],.06),tube(c,[0,.31,-.05],[0,.72,.44],.06),tube(c,[0,.31,-.56],[0,.31,-.05],.045),tube(c,[0,.31,-.56],[0,.68,-.2],.045),tube(gris,[0,.31,.62],[0,1,.38],.06),tube(noir,[-.28,1.02,.34],[.28,1.02,.34],.055),['s','#33363d',0,.76,-.24,.26,.1,.32],
   ['b','#c98d4e',0,.86,.68,.42,.26,.28],...[-.12,0,.12].map((x,i)=>['s',['#e0569a','#ffd23f','#ffffff'][i],x,1.02,.68,.14,.12,.14]),['s','#e23d36',0,.6,-.66,.08,.08,.05],['c',gris,0,.31,-.05,.2,.05,.2,0,0,1.57]]},
 scoot:{n:'Scooter',prix:22000,v:11.8,acc:1.9,assise:.42,bras:-1.05,assis:1,moteur:1,d:'Il ronronne, il brille, et il fait le tour de l\'île en un rien de temps.',roues:[[0,.21,.62,.21,1.5],[0,.21,-.55,.21,1.5]],c:c=>scooter(c)},
 dore:{n:'Scooter Mimosa d\'or',prix:0,secret:1,v:13.2,acc:2.4,assise:.42,bras:-1.05,assis:1,moteur:1,d:'Il n\'est pas à vendre. Personne ne sait d\'où il vient.',roues:[[0,.21,.62,.21,1.5],[0,.21,-.55,.21,1.5]],
  c:()=>[...scooter('#f3b51e','#fff8e2'),...[0,1,2,3,4,5].map(i=>['s',i%2?'#ffd23f':'#ffe88a',.27+.01*(i%2),.42+.1*Math.sin(i*1.05),-.42+.12*Math.cos(i*1.05),.09,.11,.11]),...[0,1,2,3,4,5].map(i=>['s',i%2?'#ffd23f':'#ffe88a',-.27-.01*(i%2),.42+.1*Math.sin(i*1.05),-.42+.12*Math.cos(i*1.05),.09,.11,.11])]}};
const roue=(r,e)=>[['t',noir,0,0,0,2*r,2*r,e,0,1.571,0],['c',gris,0,0,0,.05,r*1.7,.05],['c',gris,0,0,0,.05,r*1.7,.05,1.571],['s',gris,0,0,0,.09,.1,.1]];
/* cadeaux : seule l'empreinte du code est écrite ici, car ce fichier est lisible par tous */
const CADEAUX={
 scoot:{e:'368a6b75f50645ac',t:'Un scooter tout neuf',veh:'scoot'},
 velo:{e:'06ab80dd591d35b9',t:'Un vélo tout neuf',veh:'velo'},
 trott:{e:'39cd097ffc3698b9',t:'Une trottinette toute neuve',veh:'trott'},
 dore:{e:'cfd59bd68e1d6833',t:'Le scooter Mimosa d\'or',veh:'dore'},
 perles:{e:'0d5a8786e78e021d',t:'25 000 perles',perles:25000},
 style:{e:'ff1a57491b37b5db',t:'Une garde-robe de star',garde:['chap_couronne','haut_gala','haut_robe','acc_ailes']},
 bouquet:{e:'452d04f0af8c0c5b',t:'Un bouquet et 5 000 perles',perles:5000,inv:{f_rose:6,f_violet:6,f_rouge:6}}};
const propre=t=>String(t).normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,40);
function empreinte(t){let a=0xdeadbeef,b=0x41c6ce57;t='mimosa|'+propre(t);for(let n=0;n<4000;n++)for(let i=0;i<t.length;i++){const c=t.charCodeAt(i)+n%7;a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);a^=b>>>15;b^=a>>>13}return(a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')}
return{L,roue,CADEAUX,propre,empreinte}})();
