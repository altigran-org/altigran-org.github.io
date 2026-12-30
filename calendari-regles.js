/* Altigran · calcul de les dates dels anys seguents (24/12/2026). previst(e, any, opcions) -> [{y,m,d,d2}] + regla, o null si no es repeteix. */
(function(G){
var DIA=864e5;
function T(y,m,d){return Date.UTC(y,m-1,d)}
function P(t){var x=new Date(t);return {y:x.getUTCFullYear(),m:x.getUTCMonth()+1,d:x.getUTCDate(),w:x.getUTCDay()}}
function pasqua(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=b>>2,e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return T(y,Math.floor(n/31),n%31+1)}
function pasquaOrt(y){var a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,n=d+e+114;return T(y,Math.floor(n/31),n%31+1)+13*DIA}
var RAM={2025:[3,1],2026:[2,19],2027:[2,8],2028:[1,28],2029:[1,16],2030:[1,6],2031:[12,15],2032:[12,4],2033:[11,23]};
function nt(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’`]/g,"'").toLowerCase()}
var UNIC=/\bbatejos?\b|bateig|bapteme|bautizo|presentacio (del?|de la|cartell)|presentacio cartell|inauguracio|ciutat gegantera|anniversaire|\baniversari\b|jubile\b|\d+ (ans|anys) (de|des|du|del|d')|estrena|comiat|homenatge/;
var ANUAL=/jakarta|reuzenstoet|reuzenoptocht|cavalcade|festin|grand cortege|vot de la vila|mati gegant|carna.t|carna[vb]|trobada|festa major|festa de |festes de |ducasse|kermesse|\bfete (des|de|du|communale)|annuel|fira |cortege du feureu|foire/;
var MOB=/\bbandes? (de|des|du|enfantine)\b|avant.bande|carna[vb]|vastenavond|mardi.?gras|mi.?careme|laetare|\bpasqua|\bpascua|\bpaques|\bpasen\b|\bpaas|rameaux|\brams\b|pentecot|pentecost|pinkster|pasqua granada|\bcorpus|fete.?dieu|setmana santa|semana santa|ascens|hemelvaart|trinit(e|at)\b|dijous gras|dijous llarder|grand feu|feureu|quaresma/;
var FORT={'1/1':1,'5/1':1,'6/1':1,'23/4':1,'23/6':1,'24/6':1,'15/8':1,'1/11':1,'24/12':1,'25/12':1,'26/12':1,'31/12':1};
var NOMFIX=[[/sant antoni abat|tres tombs/,17,1],[/sant sebastia/,20,1],[/candelera/,2,2],[/santa eulalia/,12,2],[/sant jordi|jordiada/,23,4],[/sant joan/,24,6],[/sant pere/,29,6],[/sant jaume|santiago/,25,7],[/assumpcio|mare de deu d'agost|assomption/,15,8],[/diada/,11,9],[/la merce/,24,9],[/sant miquel/,29,9],[/sant marti|saint.martin/,11,11],[/sant nicolau|saint.nicolas|sinterklaas/,6,12],[/santa llucia/,13,12]];
var ORD={primer:1,primera:1,premier:1,'1er':1,'1r':1,segon:2,segona:2,segundo:2,deuxieme:2,'2n':2,'2e':2,tercer:3,tercera:3,troisieme:3,'3r':3,'3e':3,quart:4,cuarto:4,quatrieme:4,'4t':4,'4e':4,ultim:-1,ultima:-1,ultimo:-1,dernier:-1,darrer:-1};
var DW={diumenge:0,domingo:0,dimanche:0,dilluns:1,lunes:1,lundi:1,divendres:5,viernes:5,vendredi:5,dissabte:6,sabado:6,samedi:6};
var MES={gener:1,enero:1,janvier:1,febrer:2,febrero:2,fevrier:2,marc:3,marzo:3,mars:3,abril:4,avril:4,maig:5,mayo:5,mai:5,juny:6,junio:6,juin:6,juliol:7,julio:7,juillet:7,agost:8,agosto:8,aout:8,setembre:9,septiembre:9,septembre:9,octubre:10,octobre:10,novembre:11,noviembre:11,desembre:12,diciembre:12,decembre:12};
var K=function(o){return Object.keys(o).join('|')};
var R1=new RegExp('\\b('+K(ORD)+')\\s+('+K(DW)+")\\s+(?:de |d'|del mes de |du mois de )?("+K(MES)+')\\b'),R2=new RegExp('\\b('+K(DW)+")\\s+abans\\s+del?\\s+(\\d{1,2})\\s+(?:de |d')("+K(MES)+')\\b');
function nessim(y,m,w,n){if(n>0){var f=P(T(y,m,1)).w;return T(y,m,1+(w-f+7)%7+7*(n-1))}var u=P(T(y,m+1,0));return T(y,m,u.d-(u.w-w+7)%7)}
function prop(t,w){var x=P(t).w,df=(w-x+7)%7;if(df>3)df-=7;return t+df*DIA}
function parts(t,len){var o=[],e=t+len*DIA;while(t<=e){var a=P(t),fi=Math.min(e,T(a.y,a.m+1,0)),b=P(fi);o.push({y:a.y,m:a.m,d:a.d,d2:b.d>a.d?b.d:undefined});t=fi+DIA}return o}
function previst(e,y,op){op=op||{};
 if(!e.d)return {regla:'mes',dates:[{y:y,m:e.m}]};
 var s=nt(e.n),len=e.d2&&e.d2>e.d?e.d2-e.d:0,q,by=e.y&&e.y>1900?e.y:null,r=function(g,t){return {regla:g,dates:parts(t,len)}};
 if(UNIC.test(s)&&!ANUAL.test(s))return null;
 if(q=R1.exec(s))return r('text',nessim(y,MES[q[3]],DW[q[2]],ORD[q[1]]));
 if(q=R2.exec(s)){var tt=T(y,MES[q[3]],+q[2])-DIA;while(P(tt).w!==DW[q[1]])tt-=DIA;return r('text',tt)}
 if(/thanksgiving/.test(s))return r('text',nessim(y,11,4,4));
 if(/calendari lunar|nine emperor/.test(s))return {regla:'mes',dates:[{y:y,m:e.m}]};
 if(!by)return FORT[e.d+'/'+e.m]||!e.n?r('fix',T(y,e.m,e.d)):(MOB.test(s)?{regla:'mobil sense any',dates:[{y:y,m:e.m}]}:r('fix',T(y,e.m,e.d)));
 var t0=T(by,e.m,e.d),w=P(t0).w;
 if(/lundi de paques|dilluns de pasqua|lunes de pascua|paasmaandag|easter monday/.test(s))return r('pasqua',pasqua(y)+DIA);
 if(/ramad/.test(s)&&RAM[by]&&RAM[y])return r('ramada',T(y,RAM[y][0],RAM[y][1])+(t0-T(by,RAM[by][0],RAM[by][1])));
 if(/maslen/.test(s))return r('pasqua ortodoxa',pasquaOrt(y)+(t0-pasquaOrt(by)));
 if(/meyboom/.test(s)&&/planta/.test(s))return r('fix',T(y,8,9));
 if(/gayant\b/.test(s)&&e.m===7){var ga=function(z){var t=T(z,7,6);while(P(t).w)t+=DIA;return t};return r('regla coneguda',ga(y)+(t0-ga(by)))}
 if(/fete nationale|14 juillet|flambeaux.*(juillet|nationale)|nationale.*flambeaux/.test(s)||(e.d===1&&e.m===5)||/saint.jean\b|sant joan|san juan/.test(s)&&e.m===6&&(e.d===23||e.d===24))return r('fix',T(y,e.m,e.d));
 if(/doudou|lumecon|ducasse a baudets?/.test(s)&&Math.abs(Math.round((t0-pasqua(by))/DIA)-56)<4)return r('pasqua',pasqua(y)+(t0-pasqua(by)));
 var off=Math.round((t0-pasqua(by))/DIA),lin={'-48':1,'-47':1,'-46':1,'-3':1,'-2':1,1:1,39:1,49:1,50:1,60:1};
 if(MOB.test(s)&&off>=-80&&off<=70||(lin[off]&&!FORT[e.d+'/'+e.m]&&!op.senseLin))return r('pasqua',pasqua(y)+off*DIA);
 if(FORT[e.d+'/'+e.m])return r('fix',T(y,e.m,e.d));
 for(var i=0;i<NOMFIX.length;i++)if(NOMFIX[i][0].test(s)&&NOMFIX[i][1]===e.d&&NOMFIX[i][2]===e.m)return r('fix',T(y,e.m,e.d));
 var wk=op.wk||(/maandag|\blundi\b|dilluns|vendredi|divendres|vrijdag/.test(s)?[0,1,5,6]:[0,6]);
 if(wk.indexOf(w)>=0){if(op.met==='prop')return r('cap de setmana',prop(T(y,e.m,e.d),w));var n=Math.ceil(e.d/7),ld=P(T(by,e.m+1,0)).d,ult=op.ult?e.d>ld-7:n===5;return r('cap de setmana',nessim(y,e.m,w,ult?-1:n))}
 return r('fix',T(y,e.m,e.d))}
/* ---- llista d'un any: primer les dates confirmades; la resta, calculades (a:true) a partir de la mes recent. Una data confirmada treu la calculada de la mateixa festa. ---- */
var BUIT=/^(avec|geants?|geantes?|locaux|leurs?|invites?|gegants?|gegantera?|geganters?|festa|festes|major|trobada|cercavila|colla|sadones|acgc|gigantes?|fiestas?|fete|fetes|reuzen|reus|amics|ville|sortie|participation|participacio|locales?|les|des|del|dels|amb|pour|dans|sera|seront|dimanche|samedi|lundi|diumenge|dissabte)$/;
function nk(s){return nt(s).replace(/\(.*?\)/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function mots(e){if(e._w)return e._w;var pb=' '+nk(e.p)+' ';return e._w=nk(e.n).split(' ').filter(function(w){return w.length>3&&!/^\d+$/.test(w)&&!BUIT.test(w)&&pb.indexOf(' '+w+' ')<0})}
function sembla(a,b){if(!a.n||!b.n)return false;var x=mots(a),y=mots(b);if(!x.length&&!y.length)return true;return x.some(function(w){return y.indexOf(w)>=0})}
function net(n){return String(n||'').replace(/\s*\((Sadones|Acgc)\)\s*$/i,'').replace(/^\s*(\d+\s?(a|e|è|é|ª|º|r|n|t|ème|er)\.?|[XVILC]{2,}(è|a|e|é)?)\s+(?=\S)/i,'').replace(/\s+20\d\d\b/g,'').trim()}
function neta(n){var p=net(n).split(/\.\s+/),q=p.filter(function(z){return !UNIC.test(nt(z))});return q.length&&q.length<p.length?net(q.join('. ')):net(n)}
function dies(e){return T(e.y,e.m,e.d)/DIA}
function llista(src,Y){var out=[],per={};
 function posa(o){out.push(o);var k=nk(o.p);(per[k]=per[k]||[]).push(o)}
 function mateix(o,f){return (per[nk(o.p)]||[]).some(function(z){return z.m===o.m&&(z.d||0)===(o.d||0)&&f(z)})}
 function si(){return true}
 src.forEach(function(e){if(e.t&&e.y===Y&&!mateix(e,function(z){return nk(z.n)===nk(e.n)}))posa(e)});
 src.forEach(function(e){if(!e.t&&e.y===Y&&!mateix(e,si))posa(e)});
 var g={};src.forEach(function(e){if(e.y===Y||(e.t&&e.y>Y))return;var k=e.y||0;(g[k]=g[k]||[]).push(e)});
 Object.keys(g).map(Number).sort(function(a,b){return b-a}).forEach(function(by){var c=[];
  g[by].forEach(function(e){var r=previst(e,Y);if(!r)return;r.dates.forEach(function(q){var o={};for(var k in e)if(k!=='_w')o[k]=e[k];o.y=q.y;o.m=q.m;o.d=q.d;o.d2=q.d2;o.n=neta(e.n);o.a=true;o.calc=1;o.r=r.regla;o.b=by&&e.d?{y:by,m:e.m,d:e.d}:null;c.push(o)})});
  /* la mateixa festa pot venir de dues llistes (calendari oficial i base de dades): nomes una */
  var v={};c=c.filter(function(o){return o.t}).concat(c.filter(function(o){return !o.t})).filter(function(o){var k=[nk(o.p),o.y,o.m,o.d||0].join('|'),u=v[k]=v[k]||[];if(u.length&&(!o.t||u.indexOf(nk(o.n))>=0))return false;u.push(nk(o.n));return true});
  var par=[];c.forEach(function(o,i){(per[nk(o.p)]||[]).forEach(function(z){if((z.y===o.y)&&z.m===o.m&&(z.d||0)===(o.d||0)){o.fora=1;return}
   if(!o.d||!z.d){if(z.y===o.y&&z.m===o.m&&sembla(z,o))o.fora=1;return}
   var df=Math.abs(dies(z)-dies(o));if(!o.n&&!by&&df<=7){o.fora=1;return}if(df<=14&&sembla(z,o))par.push([df+(nk(z.n)===nk(o.n)?-20:0),i,z])})});
  par.sort(function(a,b){return a[0]-b[0]});var us=[];par.forEach(function(p){if(c[p[1]].fora||us.indexOf(p[2])>=0)return;c[p[1]].fora=1;us.push(p[2])});
  c.forEach(function(o){if(!o.fora)posa(o)})});
 return out}
G.llista=llista;G.previst=previst;G.unic=function(n){return UNIC.test(nt(n))};G.pasqua=function(y){return P(pasqua(y))};G.pasquaOrt=function(y){return P(pasquaOrt(y))};
})(typeof module!=='undefined'?module.exports:(window.ALT_REGLES={}));
