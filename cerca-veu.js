/* Altigran · cerca per veu (31/12/2026). FASE 1: pagina principal. PROVA: nomes visible al nivell 9 (norma d'en Jaume 31/12/2026, 09:16)
   fins que ell doni l'ok. Sense IA externa ni cost: interpret en JavaScript (que / on / quan) sobre les dades que la web ja te
   (fitxes-publiques.json, festes.json, calendari-2027.json i, al nivell 9, les fitxes privades del Worker). Mai inventa resultats.
   La veu la processa el navegador (Web Speech API); Altigran no la guarda ni l'envia enlloc. */
(function(){
'use strict';
var W='https://altigran-acces.jaumevgn.workers.dev';
var NIVELL_VISIBLE=9;            /* ENDERREDONAR: fins a l'ok d'en Jaume nomes el 9 veu el boto i el requadre */
var NIV_CAL=2;                   /* nivell minim per veure trobades/sortides (calendari) */
var LANGS=['ca','es','en','fr','pt'];
var SRL={ca:'ca-ES',es:'es-ES',en:'en-GB',fr:'fr-FR',pt:'pt-PT',nl:'nl-NL',tl:'fil-PH'};
var MP={"alemania": ["DE", "DEU"], "andorra": ["AD", "AND"], "anglaterra": ["GB", "GBR"], "angola": ["AO", "AGO"], "argelia": ["DZ", "DZA"], "argentina": ["AR", "ARG"], "australia": ["AU", "AUS"], "austria": ["AT", "AUT"], "benin": ["BJ", "BEN"], "bhutan": ["BT", "BTN"], "bolivia": ["BO", "BOL"], "brasil": ["BR", "BRA"], "bulgaria": ["BG", "BGR"], "burkina faso": ["BF", "BFA"], "belgica": ["BE", "BEL"], "cambodja": ["KH", "KHM"], "camboya": ["KH", "KHM"], "camerun": ["CM", "CMR"], "canada": ["CA", "CAN"], "chile": ["CL", "CHL"], "china": ["CN", "CHN"], "colombia": ["CO", "COL"], "costa rica": ["CR", "CRI"], "costa de marfil": ["CI", "CIV"], "cuba": ["CU", "CUB"], "ecuador": ["EC", "ECU"], "el salvador": ["SV", "SLV"], "eslovenia": ["SI", "SVN"], "espana": ["ES", "ESP"], "estados unidos": ["US", "USA"], "estats units": ["US", "USA"], "filipinas": ["PH", "PHL"], "francia": ["FR", "FRA"], "ghana": ["GH", "GHA"], "gran breta": ["GB", "GBR"], "gran bretana": ["GB", "GBR"], "grecia": ["GR", "GRC"], "guatemala": ["GT", "GTM"], "guayana francesa": ["GF", "GUF"], "guinea": ["GN", "GIN"], "guinea bissau": ["GW", "GNB"], "guyana": ["GY", "GUY"], "haiti": ["HT", "HTI"], "holanda": ["NL", "NLD"], "paisos baixos": ["NL", "NLD"], "honduras": ["HN", "HND"], "hungria": ["HU", "HUN"], "india": ["IN", "IND"], "indonesia": ["ID", "IDN"], "irlanda": ["IE", "IRL"], "israel": ["IL", "ISR"], "italia": ["IT", "ITA"], "jamaica": ["JM", "JAM"], "japon": ["JP", "JPN"], "kenia": ["KE", "KEN"], "mali": ["ML", "MLI"], "malta": ["MT", "MLT"], "martinica": ["MQ", "MTQ"], "mongolia": ["MN", "MNG"], "myanmar": ["MM", "MMR"], "mexic": ["MX", "MEX"], "mexico": ["MX", "MEX"], "nepal": ["NP", "NPL"], "nicaragua": ["NI", "NIC"], "nigeria": ["NG", "NGA"], "panama": ["PA", "PAN"], "papua nueva guinea": ["PG", "PNG"], "peru": ["PE", "PER"], "polinesia francesa": ["PF", "PYF"], "polonia": ["PL", "POL"], "portugal": ["PT", "PRT"], "puerto rico": ["PR", "PRI"], "republica checa": ["CZ", "CZE"], "republica dominicana": ["DO", "DOM"], "rumania": ["RO", "ROU"], "rusia": ["RU", "RUS"], "sierra leona": ["SL", "SLE"], "sri lanka": ["LK", "LKA"], "sudafrica": ["ZA", "ZAF"], "suiza": ["CH", "CHE"], "tailandia": ["TH", "THA"], "taiwan": ["TW", "TWN"], "tibet": ["CN", "CHN"], "togo": ["TG", "TGO"], "trinidad y tobago": ["TT", "TTO"], "uganda": ["UG", "UGA"], "uruguay": ["UY", "URY"], "vanuatu": ["VU", "VUT"], "venezuela": ["VE", "VEN"], "vietnam": ["VN", "VNM"]};

/* ---------- utilitats ---------- */
function nk(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\([^)]*\)/g,' ').replace(/[^a-z0-9]+/g,' ').trim()}
function nkAll(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function isoOf(p){var k=nkAll(p);var m=MP[k];return m?m[0]:null}
function lg(){var l=(document.documentElement.lang||'ca').slice(0,2).toLowerCase();return l}
function tl(){var l=lg();return LANGS.indexOf(l)>=0?l:'en'}

/* ---------- textos ---------- */
var T={
ca:{h:'Cerca per veu',ph:'Digues o escriu: «trobades de gegants el 3 de març»',mic:'Cerca per veu: prem i parla',stop:'Para d’escoltar',go:'Cerca',
 esc:'Escoltant… parla ara',noSpeech:'No he sentit res. Torna-ho a provar.',denied:'El navegador no té permís per al micròfon.',errNet:'El reconeixement de veu no ha funcionat (xarxa o servei del navegador). Pots escriure la frase.',errG:'No s’ha pogut fer servir el micròfon. Pots escriure la frase.',
 ent:'Entès',que:'Què',on:'On',quan:'Quan',cap:'—',
 tria:'No sé què vols veure. Tria:',noEnt:'No he entès la frase. Text entès: «{t}». Corregeix-lo i torna a cercar.',noLloc:'No reconec «{x}» a la base d’Altigran. Corregeix el text i torna a cercar.',cal:'Afegeix un lloc o una data (per exemple «de Madrid» o «el 3 de març»).',dataMal:'Aquesta data no existeix: «{x}». Corregeix-la.',any:'El calendari només té dates confirmades del 2027.',
 fitxes:'fitxes',trobades:'trobades',sortides:'sortides',n1:{fitxes:'fitxa',trobades:'trobada',sortides:'sortida'},
 hi:'Hi ha {n} {w}{c}, però no al teu nivell d’accés.',hiNo:'Pot haver-hi fitxes que no són del teu nivell d’accés; encara no es poden comptar per lloc.',pujar:'Com pujar de nivell',
 res:'{n} {w}{c}',cap0:'No he trobat res a la base per a aquesta cerca.',mes:'Mostra’n més',priv:'privada',font27:'confirmada 2027',fontAny:'data d’altres anys (pot canviar)',
 c_on:' a «{x}»',c_quan:' {d}',carrega:'Carregant dades…',errDades:'No s’han pogut carregar les dades.',
 d:function(d,m,M){return d?('el '+d+(/^[aeiou]/.test(M)?' d’':' de ')+M):('al mes de '+M)},
 req:{t:'Com funciona la cerca per veu',com:'Com s’usa',p:['Prem el micròfon i parla amb calma; torna’l a prémer (o espera) per acabar.','Comprova el text que ha entès (el pots corregir amb el teclat).','Prem «Cerca».'],ex:'Exemples',exs:['trobades de gegants el 3 de març','sortides dels gegants de Madrid','fitxes dels gegants de Taiwan'],
  li:'Limitacions',l:['Funciona a Chrome, Edge i Safari; no a Firefox.','Pot equivocar-se amb noms poc comuns: revisa sempre el text.','Només troba llocs i dates que ja són a la base d’Altigran. Si no entén la frase, ho diu: no s’inventa res.','«Sortides» són les activitats i festes del calendari; «trobades», les que ho són per nom.','Només mostra el que permet el teu nivell d’accés; si hi ha dades d’un nivell superior, t’ho diu.','La veu la processa el navegador, que pot enviar-la al seu servei de reconeixement. Altigran no la guarda.'],pr:'Fase de prova: ara només la veuen les persones de nivell 9.'}},
es:{h:'Búsqueda por voz',ph:'Di o escribe: «encuentros de gigantes el 3 de marzo»',mic:'Búsqueda por voz: pulsa y habla',stop:'Dejar de escuchar',go:'Buscar',
 esc:'Escuchando… habla ahora',noSpeech:'No he oído nada. Inténtalo de nuevo.',denied:'El navegador no tiene permiso para el micrófono.',errNet:'El reconocimiento de voz no ha funcionado (red o servicio del navegador). Puedes escribir la frase.',errG:'No se ha podido usar el micrófono. Puedes escribir la frase.',
 ent:'Entendido',que:'Qué',on:'Dónde',quan:'Cuándo',cap:'—',
 tria:'No sé qué quieres ver. Elige:',noEnt:'No he entendido la frase. Texto entendido: «{t}». Corrígelo y vuelve a buscar.',noLloc:'No reconozco «{x}» en la base de Altigran. Corrige el texto y vuelve a buscar.',cal:'Añade un lugar o una fecha (por ejemplo «de Madrid» o «el 3 de marzo»).',dataMal:'Esa fecha no existe: «{x}». Corrígela.',any:'El calendario solo tiene fechas confirmadas de 2027.',
 fitxes:'fichas',trobades:'encuentros',sortides:'salidas',n1:{fitxes:'ficha',trobades:'encuentro',sortides:'salida'},
 hi:'Hay {n} {w}{c}, pero no en tu nivel de acceso.',hiNo:'Puede haber fichas que no son de tu nivel de acceso; todavía no se pueden contar por lugar.',pujar:'Cómo subir de nivel',
 res:'{n} {w}{c}',cap0:'No he encontrado nada en la base para esta búsqueda.',mes:'Mostrar más',priv:'privada',font27:'confirmada 2027',fontAny:'fecha de otros años (puede cambiar)',
 c_on:' en «{x}»',c_quan:' {d}',carrega:'Cargando datos…',errDades:'No se han podido cargar los datos.',
 d:function(d,m,M){return d?('el '+d+' de '+M):('en '+M)},
 req:{t:'Cómo funciona la búsqueda por voz',com:'Cómo se usa',p:['Pulsa el micrófono y habla con calma; púlsalo de nuevo (o espera) para terminar.','Comprueba el texto que ha entendido (puedes corregirlo con el teclado).','Pulsa «Buscar».'],ex:'Ejemplos',exs:['encuentros de gigantes el 3 de marzo','salidas de los gigantes de Madrid','fichas de los gigantes de Taiwan'],
  li:'Limitaciones',l:['Funciona en Chrome, Edge y Safari; no en Firefox.','Puede equivocarse con nombres poco comunes: revisa siempre el texto.','Solo encuentra lugares y fechas que ya están en la base de Altigran. Si no entiende la frase, lo dice: no se inventa nada.','«Salidas» son las actividades y fiestas del calendario; «encuentros», las que lo son por nombre.','Solo muestra lo que permite tu nivel de acceso; si hay datos de un nivel superior, te lo dice.','La voz la procesa el navegador, que puede enviarla a su servicio de reconocimiento. Altigran no la guarda.'],pr:'Fase de prueba: ahora solo la ven las personas de nivel 9.'}},
en:{h:'Voice search',ph:'Say or type: “giant meetings on 3 March”',mic:'Voice search: press and speak',stop:'Stop listening',go:'Search',
 esc:'Listening… speak now',noSpeech:'I heard nothing. Please try again.',denied:'The browser has no permission for the microphone.',errNet:'Speech recognition failed (network or browser service). You can type the phrase.',errG:'The microphone could not be used. You can type the phrase.',
 ent:'Understood',que:'What',on:'Where',quan:'When',cap:'—',
 tria:'I don’t know what you want to see. Choose:',noEnt:'I did not understand the phrase. Text heard: “{t}”. Correct it and search again.',noLloc:'I don’t recognise “{x}” in Altigran’s database. Correct the text and search again.',cal:'Add a place or a date (for example “in Madrid” or “on 3 March”).',dataMal:'That date does not exist: “{x}”. Please correct it.',any:'The calendar only has confirmed dates for 2027.',
 fitxes:'records',trobades:'meetings',sortides:'outings',n1:{fitxes:'record',trobades:'meeting',sortides:'outing'},
 hi:'There are {n} {w}{c}, but not at your access level.',hiNo:'There may be records outside your access level; they cannot be counted by place yet.',pujar:'How to move up a level',
 res:'{n} {w}{c}',cap0:'I found nothing in the database for this search.',mes:'Show more',priv:'private',font27:'confirmed 2027',fontAny:'date from other years (may change)',
 c_on:' in “{x}”',c_quan:' {d}',carrega:'Loading data…',errDades:'The data could not be loaded.',
 d:function(d,m,M){return d?('on '+M+' '+d):('in '+M)},
 req:{t:'How voice search works',com:'How to use it',p:['Press the microphone and speak calmly; press it again (or wait) to finish.','Check the text it understood (you can correct it with the keyboard).','Press “Search”.'],ex:'Examples',exs:['giant meetings on 3 March','outings of the giants of Madrid','records of the giants of Taiwan'],
  li:'Limitations',l:['Works in Chrome, Edge and Safari; not in Firefox.','It can get uncommon names wrong: always check the text.','It only finds places and dates already in Altigran’s database. If it does not understand, it says so: nothing is invented.','“Outings” are the calendar’s activities and festivals; “meetings” are those named as such.','It only shows what your access level allows; if there is data at a higher level, it tells you.','Your voice is processed by the browser, which may send it to its recognition service. Altigran does not store it.'],pr:'Test phase: for now only level 9 people can see it.'}},
fr:{h:'Recherche vocale',ph:'Dites ou écrivez : « rencontres de géants le 3 mars »',mic:'Recherche vocale : appuyez et parlez',stop:'Arrêter l’écoute',go:'Chercher',
 esc:'J’écoute… parlez maintenant',noSpeech:'Je n’ai rien entendu. Réessayez.',denied:'Le navigateur n’a pas l’autorisation d’utiliser le micro.',errNet:'La reconnaissance vocale a échoué (réseau ou service du navigateur). Vous pouvez écrire la phrase.',errG:'Le micro n’a pas pu être utilisé. Vous pouvez écrire la phrase.',
 ent:'Compris',que:'Quoi',on:'Où',quan:'Quand',cap:'—',
 tria:'Je ne sais pas ce que vous voulez voir. Choisissez :',noEnt:'Je n’ai pas compris la phrase. Texte entendu : « {t} ». Corrigez-le et relancez la recherche.',noLloc:'Je ne reconnais pas « {x} » dans la base d’Altigran. Corrigez le texte et relancez la recherche.',cal:'Ajoutez un lieu ou une date (par exemple « de Madrid » ou « le 3 mars »).',dataMal:'Cette date n’existe pas : « {x} ». Corrigez-la.',any:'Le calendrier n’a que des dates confirmées pour 2027.',
 fitxes:'fiches',trobades:'rencontres',sortides:'sorties',n1:{fitxes:'fiche',trobades:'rencontre',sortides:'sortie'},
 hi:'Il y a {n} {w}{c}, mais pas à votre niveau d’accès.',hiNo:'Il peut y avoir des fiches hors de votre niveau d’accès ; elles ne peuvent pas encore être comptées par lieu.',pujar:'Comment monter de niveau',
 res:'{n} {w}{c}',cap0:'Je n’ai rien trouvé dans la base pour cette recherche.',mes:'Afficher plus',priv:'privée',font27:'confirmée 2027',fontAny:'date d’autres années (peut changer)',
 c_on:' à « {x} »',c_quan:' {d}',carrega:'Chargement des données…',errDades:'Les données n’ont pas pu être chargées.',
 d:function(d,m,M){return d?('le '+d+' '+M):('en '+M)},
 req:{t:'Comment fonctionne la recherche vocale',com:'Mode d’emploi',p:['Appuyez sur le micro et parlez calmement ; appuyez de nouveau (ou attendez) pour terminer.','Vérifiez le texte compris (vous pouvez le corriger au clavier).','Appuyez sur « Chercher ».'],ex:'Exemples',exs:['rencontres de géants le 3 mars','sorties des géants de Madrid','fiches des géants de Taïwan'],
  li:'Limites',l:['Fonctionne sur Chrome, Edge et Safari ; pas sur Firefox.','Elle peut se tromper sur les noms peu courants : vérifiez toujours le texte.','Elle ne trouve que des lieux et des dates déjà présents dans la base d’Altigran. Si elle ne comprend pas, elle le dit : rien n’est inventé.','« Sorties » désigne les activités et fêtes du calendrier ; « rencontres », celles qui le sont par leur nom.','Elle n’affiche que ce que permet votre niveau d’accès ; s’il y a des données d’un niveau supérieur, elle vous le dit.','La voix est traitée par le navigateur, qui peut l’envoyer à son service de reconnaissance. Altigran ne la conserve pas.'],pr:'Phase de test : pour l’instant seules les personnes de niveau 9 la voient.'}},
pt:{h:'Pesquisa por voz',ph:'Diga ou escreva: «encontros de gigantes a 3 de março»',mic:'Pesquisa por voz: prima e fale',stop:'Parar de ouvir',go:'Pesquisar',
 esc:'A ouvir… fale agora',noSpeech:'Não ouvi nada. Tente de novo.',denied:'O navegador não tem permissão para o microfone.',errNet:'O reconhecimento de voz falhou (rede ou serviço do navegador). Pode escrever a frase.',errG:'Não foi possível usar o microfone. Pode escrever a frase.',
 ent:'Entendido',que:'O quê',on:'Onde',quan:'Quando',cap:'—',
 tria:'Não sei o que quer ver. Escolha:',noEnt:'Não percebi a frase. Texto entendido: «{t}». Corrija-o e pesquise de novo.',noLloc:'Não reconheço «{x}» na base da Altigran. Corrija o texto e pesquise de novo.',cal:'Acrescente um lugar ou uma data (por exemplo «de Madrid» ou «a 3 de março»).',dataMal:'Essa data não existe: «{x}». Corrija-a.',any:'O calendário só tem datas confirmadas de 2027.',
 fitxes:'fichas',trobades:'encontros',sortides:'saídas',n1:{fitxes:'ficha',trobades:'encontro',sortides:'saída'},
 hi:'Há {n} {w}{c}, mas não no seu nível de acesso.',hiNo:'Pode haver fichas fora do seu nível de acesso; ainda não se podem contar por lugar.',pujar:'Como subir de nível',
 res:'{n} {w}{c}',cap0:'Não encontrei nada na base para esta pesquisa.',mes:'Mostrar mais',priv:'privada',font27:'confirmada 2027',fontAny:'data de outros anos (pode mudar)',
 c_on:' em «{x}»',c_quan:' {d}',carrega:'A carregar dados…',errDades:'Não foi possível carregar os dados.',
 d:function(d,m,M){return d?('a '+d+' de '+M):('em '+M)},
 req:{t:'Como funciona a pesquisa por voz',com:'Como se usa',p:['Prima o microfone e fale com calma; prima-o de novo (ou espere) para terminar.','Confirme o texto que ele entendeu (pode corrigi-lo com o teclado).','Prima «Pesquisar».'],ex:'Exemplos',exs:['encontros de gigantes a 3 de março','saídas dos gigantes de Madrid','fichas dos gigantes de Taiwan'],
  li:'Limitações',l:['Funciona no Chrome, Edge e Safari; não no Firefox.','Pode enganar-se em nomes pouco comuns: confirme sempre o texto.','Só encontra lugares e datas que já estão na base da Altigran. Se não percebe a frase, avisa: nada é inventado.','«Saídas» são as atividades e festas do calendário; «encontros», as que o são pelo nome.','Só mostra o que o seu nível de acesso permite; se houver dados de um nível superior, avisa.','A voz é processada pelo navegador, que pode enviá-la ao seu serviço de reconhecimento. A Altigran não a guarda.'],pr:'Fase de teste: por agora só as pessoas de nível 9 a veem.'}}
};
var MESOS={ca:'gener febrer març abril maig juny juliol agost setembre octubre novembre desembre',es:'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre',en:'January February March April May June July August September October November December',fr:'janvier février mars avril mai juin juillet août septembre octobre novembre décembre',pt:'janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'};
Object.keys(MESOS).forEach(function(k){MESOS[k]=MESOS[k].split(' ')});
/* noms de mesos acceptats en dictat (sense accents) -> numero */
var MES={};
['gener febrer marc abril maig juny juliol agost setembre octubre novembre desembre','enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre','january february march april may june july august september october november december','janvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre','janeiro fevereiro marco abril maio junho julho agosto setembro outubro novembro dezembro','januari februari maart april mei juni juli augustus september oktober november december'].forEach(function(l){l.split(' ').forEach(function(n,i){if(!MES[n])MES[n]=i+1})});MES.setiembre=9;
var MES_RE=Object.keys(MES).sort(function(a,b){return b.length-a.length}).join('|');
var DIM=[31,29,31,30,31,30,31,31,30,31,30,31];

/* paraules de tipus (ja sense accents) */
var TIPUS=[['trobades',/\b(trobad\w*|encuentr\w*|meetings?|rencontr\w*|encontr\w*|bijeenkomst\w*|ontmoeting\w*)/],
           ['sortides',/\b(sortid\w*|salid\w*|outings?|sorties?|saidas?|uitstap\w*|actuaci\w*|cercavil\w*)/],
           ['fitxes',/\b(fitx\w*|fich\w*|records?|fiches?|talaan|ficha\w*)/]];
var STOP={};('de del dels d l la el les els i y e et and the of in on at for a al als an en per para por que quin quina quins quines on hi ha ni un una uns unes dia mes amb con with des du le dans sur pour au aux o os as um uma uns do da dos das em no na nos nas com van het een op voor busca cerca mostra mostrar muestra muestrame vull voldria veure troba trobar dona dame show me find search want see give display list all tots totes todos todas quero quiero ver cherche chercher montre montrer veux voir zoek toon laat zien jour mois dag maand day month jornada quais cuales cuals quels quelles dime dis digues dis moi'.split(' ')).forEach(function(w){if(w)STOP[w]=1});
var STOPRE=/^(gegant|gigant|giant|geant|reuz|geganter|colla|colles|grup|group|festa|festes|fiesta|festival|figura)/;
var JUNK={x:1,'':1,desconegut:1,'no documentat':1,'xxx per confirmar':1};

/* ---------- dades i index ---------- */
var D=null,IDX=null,LOADING=null;
function jget(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(u);return r.json()})}
function codiAcces(){try{var o=JSON.parse(localStorage.getItem('altigran-acces')||'null');return o&&o.codi?o.codi:null}catch(e){return null}}
function carrega(){
  if(D)return Promise.resolve(D);if(LOADING)return LOADING;
  var codi=codiAcces();
  var pub=jget('fitxes-publiques.json').then(function(d){return d.fitxes||[]});
  var pri=(codi&&(window.ALT_REAL||0)>=9&&window.ALT_VEURE==null)?fetch(W+'/acces/fitxa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({codi:codi,id:'0'})}).then(function(r){return r.ok?r.json():null}).then(function(j){return j&&j.ok&&j.camps?j.camps.map(function(x){return x.v}).filter(Boolean):[]}).catch(function(){return []}):Promise.resolve([]);
  var cal=jget('calendari-2027.json').then(function(d){return d.acts||[]}).catch(function(){return []});
  var fes=jget('festes.json').then(function(d){return d.festes||[]}).catch(function(){return []});
  LOADING=Promise.all([pub,pri,cal,fes]).then(function(a){
    var seen={},fx=[];a[0].forEach(function(f){seen[f.id]=1;fx.push(f)});
    a[1].forEach(function(f){var id=+f.id;if(id&&!seen[id]){seen[id]=1;f.__priv=1;fx.push(f)}});
    D={fitxes:fx,acts:a[2],festes:a[3]};IDX=indexa(D);return D}).catch(function(e){LOADING=null;throw e});
  return LOADING;
}
function indexa(d){
  var ix={k:{},provOf:{},iso:{}};
  function put(key,kind,val){if(!key||key.length<3||JUNK[key])return;var e=ix.k[key]||(ix.k[key]={});if(kind==='pais')e.pais=val;else e[kind]=true}
  function isoSet(i){ix.iso[i]=1}
  d.fitxes.forEach(function(f){
    var i=isoOf(f.pais);if(i){isoSet(i)}
    var pob=nk(f.pob),pob2=nkAll(f.pob),prov=nk(f.prov);
    put(pob,'pob');if(pob2!==pob)put(pob2,'pob');var m=/\(([^)]+)\)/.exec(f.pob||'');if(m)put(nkAll(m[1]),'pob');
    put(prov,'prov');
    if(pob&&prov){(ix.provOf[pob]||(ix.provOf[pob]={}))[prov]=1}
    if(!i&&f.pais){var k=nkAll(f.pais);if(k&&!JUNK[k]){put(k,'pais','pais:'+k)}}
  });
  d.acts.forEach(function(a){put(nk(a.p),'pob');if(a.c)isoSet(a.c)});
  d.festes.forEach(function(a){put(nk(a.p),'pob');var i=isoOf(a.pa);if(i)isoSet(i)});
  /* paisos: noms de la BD + tots els idiomes (Intl.DisplayNames) */
  var isos=Object.keys(ix.iso);
  isos.forEach(function(i){
    ['ca','es','en','fr','pt','nl'].forEach(function(l){try{var n=new Intl.DisplayNames([l],{type:'region'}).of(i);if(n&&n!==i)put(nkAll(n),'pais',i)}catch(e){}})
  });
  Object.keys(MP).forEach(function(k){if(ix.iso[MP[k][0]])put(k,'pais',MP[k][0])});
  return ix;
}
/* ---------- interpret ---------- */
function interpreta(text,ix,avui){
  var t=' '+nkAll(String(text||'').replace(/[’‘`´]/g,"'").replace(/'/g,' '))+' ';
  var r={text:String(text||'').trim(),tipus:null,lloc:null,llocTxt:null,d:null,m:null,any:null,dataMal:null,resta:'',ok:false};
  /* tipus: el primer que apareix */
  var best=null;TIPUS.forEach(function(p){var m=p[1].exec(t);if(m&&(!best||m.index<best.i))best={i:m.index,t:p[0],s:m[0]}});
  if(best){r.tipus=best.t;t=t.replace(new RegExp('\\b'+best.s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b'),' ')}
  /* quan */
  var m;
  var rel=/\b(avui|hoy|today|aujourd hui|hoje|vandaag)\b/.exec(t),dem=/\b(dema|manana|tomorrow|demain|amanha|morgen)\b/.exec(t);
  var y=/\b(20\d\d)\b/.exec(t);if(y){r.any=+y[1];t=t.replace(y[0],' ')}
  if(rel&&avui){r.d=avui.getDate();r.m=avui.getMonth()+1;t=t.replace(rel[0],' ')}
  else if(dem&&avui){var z=new Date(avui.getTime()+864e5);r.d=z.getDate();r.m=z.getMonth()+1;t=t.replace(dem[0],' ')}
  else if((m=new RegExp('(?:^|\\s)(\\d{1,2})\\s*(?:st|nd|rd|th|er|o)?\\s+(?:(?:de|del|d|of|du|van|op)\\s+)?('+MES_RE+')(?=\\s)').exec(t))){r.d=+m[1];r.m=MES[m[2]];t=t.replace(m[0],' ')}
  else if((m=new RegExp('(?:^|\\s)('+MES_RE+')\\s+(\\d{1,2})(?:\\s*(?:st|nd|rd|th))?(?=\\s)').exec(t))){r.d=+m[2];r.m=MES[m[1]];t=t.replace(m[0],' ')}
  else if((m=new RegExp('(?:^|\\s)('+MES_RE+')(?=\\s)').exec(t))){r.m=MES[m[1]];t=t.replace(m[0],' ')}
  if(r.m&&r.d&&(r.d<1||r.d>DIM[r.m-1])){r.dataMal=r.d+'/'+r.m;r.d=null;r.m=null}
  /* on: la coincidencia mes llarga amb la base */
  var tk=t.split(/\s+/).filter(Boolean),bst=null;
  for(var n=Math.min(6,tk.length);n>=1&&!bst;n--){
    for(var i=0;i+n<=tk.length;i++){
      if(n===1&&STOP[tk[i]])continue;
      var key=tk.slice(i,i+n).join(' '),e=ix&&ix.k[key];
      if(e){bst={key:key,e:e,i:i,n:n};break}
    }
  }
  var used={};
  if(bst){r.lloc={key:bst.key,pais:bst.e.pais||null,prov:!!bst.e.prov,pob:!!bst.e.pob};r.llocTxt=bst.key;for(var j=bst.i;j<bst.i+bst.n;j++)used[j]=1}
  r.resta=tk.filter(function(w,j){return !used[j]&&!STOP[w]&&!STOPRE.test(w)&&!/^\d+$/.test(w)}).join(' ');
  r.ok=!!(r.tipus||r.lloc||r.m);
  return r;
}
/* ---------- filtres ---------- */
function llocFitxa(f,l){
  if(l.pais){var i=isoOf(f.pais);return (l.pais.indexOf('pais:')===0)?nkAll(f.pais)===l.pais.slice(5):i===l.pais}
  var pb=nk(f.pob),pv=nk(f.prov);
  return (l.prov&&pv===l.key)||(l.pob&&(pb===l.key||(' '+pb+' ').indexOf(' '+l.key+' ')>=0));
}
function llocAct(a,l,ix){
  if(l.pais){var i=a.c||isoOf(a.pa);return i===l.pais}
  var pn=nk(a.p);
  if(l.pob&&(pn===l.key||(' '+pn+' ').indexOf(' '+l.key+' ')>=0))return true;
  if(l.prov){var pv=ix.provOf[pn];if(pv&&pv[l.key])return true;if(pn===l.key)return true}
  return false;
}
function dataAct(a,r){
  if(r.m&&a.m!==r.m)return false;
  if(r.d){var d2=a.d2&&a.d2>a.d?a.d2:a.d;if(!(a.d<=r.d&&r.d<=d2))return false}
  return true;
}
var REX_TROB=/trobad|encuentr|meeting|rencontr|encontr|bijeenkomst|ontmoet/;
function cerca(r,data,ix,nivell){
  var out={visibles:[],ocults:0,nota:null};
  if(r.tipus==='fitxes'){
    data.fitxes.forEach(function(f){
      if(r.lloc&&!llocFitxa(f,r.lloc))return;
      if(r.m){var ok=(f.dates||[]).some(function(x){return x.m===r.m&&(!r.d||x.d===r.d)});if(!ok)return}
      out.visibles.push({k:'f',f:f})});
    out.visibles.sort(function(a,b){return String(a.f.pais).localeCompare(b.f.pais)||String(a.f.pob).localeCompare(b.f.pob)});
    return out;
  }
  var llista=[];
  data.acts.forEach(function(a){if(r.any&&a.y!==r.any)return;if(r.lloc&&!llocAct(a,r.lloc,ix))return;if(!dataAct(a,r))return;llista.push({k:'a',a:a,any:a.y})});
  if(!r.any){
    var vistes={};data.acts.forEach(function(a){vistes[nk(a.p)+'|'+a.m+'|'+a.d]=1});
    data.festes.forEach(function(a){if(r.lloc&&!llocAct(a,r.lloc,ix))return;if(!dataAct(a,r))return;if(vistes[nk(a.p)+'|'+a.m+'|'+a.d])return;llista.push({k:'a',a:a,old:1})});
  }
  if(r.tipus==='trobades')llista=llista.filter(function(x){return REX_TROB.test(nkAll(x.a.n))});
  llista.sort(function(a,b){return (a.a.m-b.a.m)||((a.a.d||0)-(b.a.d||0))||String(a.a.p).localeCompare(b.a.p)});
  if(nivell>=NIV_CAL)out.visibles=llista;else out.ocults=llista.length;
  return out;
}

/* ---------- interficie ---------- */
var UI=null,REC=null,SR=window.SpeechRecognition||window.webkitSpeechRecognition,ESC=false,PAGE=50;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function nivell(){return window.ALT_NIVELL||0}
function visible(){return !!SR&&nivell()===NIVELL_VISIBLE}
function css(){
  var s=el('style');s.textContent='#cvbox{margin:10px auto;max-width:900px;padding:10px 12px;background:var(--bg,#fff);color:var(--fg,#1f1f1f);border:1px solid var(--line,#ccc);border-radius:12px;font:15px/1.4 Arial,sans-serif;box-sizing:border-box}#cvbox[hidden]{display:none}#cvbox *{box-sizing:border-box}'
  +'#cvbox .cvh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 6px}#cvbox .cvh b{font-size:16px}#cvbox .cvp{font-size:12px;background:#7d2f10;color:#fff;border-radius:10px;padding:2px 8px}'
  +'#cvbox .cvr{display:flex;gap:6px;align-items:center}#cvbox input[type=search]{flex:1;min-width:0;height:44px;border:1px solid var(--line,#ccc);border-radius:8px;background:var(--bg,#fff);color:inherit;font:16px Arial;padding:0 10px}'
  +'#cvbox button{height:44px;min-width:44px;border:1px solid var(--ac,#B5451B);border-radius:8px;background:none;color:var(--ac,#B5451B);font:bold 16px Arial;cursor:pointer;padding:0 12px;touch-action:manipulation}#cvbox button.on{background:#c0392b;color:#fff;border-color:#c0392b}#cvbox button.pri{background:var(--ac,#B5451B);color:#fff}'
  +'#cvbox .cvs{min-height:20px;margin:6px 0 0;color:var(--mut,#555);font-size:14px}#cvbox .cvc{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 0}#cvbox .cvc span{background:rgba(181,69,27,.12);border-radius:10px;padding:2px 9px;font-size:13px}#cvbox .cvc b{font-weight:bold}'
  +'#cvbox ul.cvl{list-style:none;margin:8px 0 0;padding:0}#cvbox ul.cvl li{padding:6px 0;border-top:1px solid var(--line,#ddd);font-size:14px}#cvbox ul.cvl a{color:var(--ac,#B5451B);font-weight:bold}#cvbox .cvt{font-size:12px;color:var(--mut,#666);margin-left:6px}'
  +'#cvbox .cvm{margin:8px 0 0;padding:8px 10px;background:rgba(181,69,27,.1);border-radius:8px}#cvbox details{margin:8px 0 0}#cvbox summary{cursor:pointer;font-weight:bold;color:var(--ac,#B5451B)}#cvbox details div{font-size:14px;margin-top:6px}#cvbox details ol,#cvbox details ul{margin:4px 0 8px;padding-left:22px}'
  +'@media (prefers-color-scheme:dark){#cvbox button.pri{color:#1F1F1F}}'
  +'@media print{#cvbox{display:none}}';
  document.head.appendChild(s);
}
function build(){
  if(UI)return;css();
  var b=el('div');b.id='cvbox';b.hidden=true;b.setAttribute('role','search');
  var h=el('div','cvh');h.appendChild(el('b','',''));h.appendChild(el('span','cvp',''));b.appendChild(h);
  var row=el('div','cvr');
  var mic=el('button','','\ud83c\udfa4');mic.type='button';
  var inp=el('input');inp.type='search';inp.autocomplete='off';inp.enterKeyHint='search';
  var go=el('button','pri','');go.type='button';
  row.appendChild(mic);row.appendChild(inp);row.appendChild(go);b.appendChild(row);
  var st=el('div','cvs');st.setAttribute('aria-live','polite');b.appendChild(st);
  var ch=el('div','cvc');b.appendChild(ch);
  var det=el('details');var sm=el('summary');det.appendChild(sm);var dv=el('div');det.appendChild(dv);b.appendChild(det);
  var res=el('div');b.appendChild(res);
  UI={b:b,h:h.firstChild,pr:h.lastChild,mic:mic,inp:inp,go:go,st:st,ch:ch,sm:sm,dv:dv,res:res,det:det};
  mic.onclick=toggle;go.onclick=function(){fer()};
  inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();fer()}};
  inp.oninput=function(){UI.res.textContent='';preview()};
  var main=document.querySelector('main');
  if(main&&main.parentNode)main.parentNode.insertBefore(b,main);else document.body.insertBefore(b,document.body.firstChild);
  textos();
}
function textos(){
  if(!UI)return;var x=T[tl()];
  UI.h.textContent='\ud83c\udfa4 '+x.h;UI.pr.textContent='Nivell 9 · test';
  UI.mic.title=x.mic;UI.mic.setAttribute('aria-label',x.mic);UI.inp.placeholder=x.ph;UI.inp.setAttribute('aria-label',x.h);UI.go.textContent=x.go;
  UI.sm.textContent=x.req.t;var r=x.req,d=UI.dv;d.textContent='';
  function bl(t,items,tag){d.appendChild(el('b','',t));var o=el(tag);items.forEach(function(s){o.appendChild(el('li','',s))});d.appendChild(o)}
  bl(r.com,r.p,'ol');bl(r.ex,r.exs.map(function(s){return '«'+s+'»'}),'ul');bl(r.li,r.l,'ul');d.appendChild(el('p','',r.pr));
}
function est(t){UI.st.textContent=t||''}
function toggle(){
  if(ESC){try{REC.stop()}catch(e){}return}
  var x=T[tl()];
  REC=new SR();REC.lang=SRL[lg()]||SRL.ca;REC.interimResults=true;REC.continuous=false;REC.maxAlternatives=1;
  var fin='';
  REC.onstart=function(){ESC=true;UI.mic.classList.add('on');UI.mic.title=x.stop;est(x.esc);UI.res.textContent=''};
  REC.onresult=function(ev){var s='',f='';for(var i=0;i<ev.results.length;i++){var r=ev.results[i];if(r.isFinal)f+=r[0].transcript;else s+=r[0].transcript}fin=f||fin;UI.inp.value=(f+s).trim();preview()};
  REC.onerror=function(ev){var e=ev&&ev.error;est(e==='not-allowed'||e==='service-not-allowed'?x.denied:e==='no-speech'?x.noSpeech:e==='network'?x.errNet:e==='aborted'?'':x.errG)};
  REC.onend=function(){ESC=false;UI.mic.classList.remove('on');UI.mic.title=x.mic;if(UI.st.textContent===x.esc)est(UI.inp.value?'':x.noSpeech);UI.inp.focus();preview()};
  try{REC.start()}catch(e){est(x.errG)}
}
function etqData(r){var x=T[tl()];return r.m?x.d(r.d,r.m,MESOS[tl()]?MESOS[tl()][r.m-1]:MESOS.en[r.m-1])+(r.any?' '+r.any:''):''}
function etqLloc(r){return r.llocTxt?titol(r.llocTxt):''}
function titol(s){return s.replace(/\b[a-z]/g,function(c){return c.toUpperCase()})}
function chips(r){
  var x=T[tl()];UI.ch.textContent='';if(!UI.inp.value.trim())return;
  [[x.que,r.tipus?x[r.tipus]:x.cap],[x.on,r.lloc?etqLloc(r):x.cap],[x.quan,r.m?etqData(r):x.cap]].forEach(function(p){var s=el('span');s.appendChild(el('b','',p[0]+': '));s.appendChild(document.createTextNode(p[1]));UI.ch.appendChild(s)});
}
function preview(){
  if(!UI||!IDX){if(UI)UI.ch.textContent='';return}
  chips(interpreta(UI.inp.value,IDX,new Date()));
}
function fer(){
  var x=T[tl()],txt=UI.inp.value.trim();UI.res.textContent='';if(!txt){return}
  est(x.carrega);
  carrega().then(function(){
    var r=interpreta(txt,IDX,new Date());chips(r);est('');mostra(r,txt)
  }).catch(function(){est(x.errDades)});
}
function msg(t){var m=el('div','cvm',t);UI.res.appendChild(m);return m}
function mostra(r,txt){
  var x=T[tl()];UI.res.textContent='';
  if(!r.ok){msg(x.noEnt.replace('{t}',txt));return}
  if(r.dataMal){msg(x.dataMal.replace('{x}',r.dataMal));return}
  if(!r.tipus){var m=msg(x.tria);['fitxes','trobades','sortides'].forEach(function(k){var b=el('button','',x[k]);b.type='button';b.style.marginLeft='6px';b.onclick=function(){r.tipus=k;chips(r);mostra(r,txt)};m.appendChild(b)});return}
  if(!r.lloc&&r.resta){msg(x.noLloc.replace('{x}',r.resta));return}
  if(!r.lloc&&!r.m){msg(x.cal);return}
  if(r.any&&r.any!==2027&&r.tipus!=='fitxes'){msg(x.any);return}
  var rs=cerca(r,D,IDX,nivell()),w=x[r.tipus],ctx=(r.lloc?x.c_on.replace('{x}',etqLloc(r)):'')+(r.m?x.c_quan.replace('{d}',etqData(r)):'');
  if(rs.ocults){var h=msg(x.hi.replace('{n}',rs.ocults).replace('{w}',w).replace('{c}',ctx)+' ');var a=el('a','',x.pujar);a.href='nivells.html?l='+tl();h.appendChild(a)}
  if(!rs.visibles.length){if(!rs.ocults)msg(x.cap0+(r.tipus==='fitxes'&&nivell()<9?' '+x.hiNo:''));return}
  if(r.tipus==='fitxes'&&nivell()<9)msg(x.hiNo);
  var n=rs.visibles.length;UI.res.appendChild(el('div','cvm',x.res.replace('{n}',n).replace('{w}',n===1?x.n1[r.tipus]:w).replace('{c}',ctx)));
  var ul=el('ul','cvl');UI.res.appendChild(ul);var mes=el('button','',x.mes);mes.type='button';mes.style.marginTop='8px';UI.res.appendChild(mes);
  var shown=0;function mesFiles(){var e=Math.min(shown+PAGE,rs.visibles.length);for(;shown<e;shown++)ul.appendChild(fila(rs.visibles[shown],x));mes.hidden=shown>=rs.visibles.length}
  mes.onclick=mesFiles;mesFiles();
}
function fila(it,x){
  var li=el('li');
  if(it.k==='f'){var f=it.f,a=el('a','','#'+f.id);a.href='fitxa.html?id='+encodeURIComponent(f.id)+'&l='+tl();li.appendChild(a);
    li.appendChild(document.createTextNode(' '+[f.colla,f.pob&&f.pob!=='X'?f.pob:'',f.prov,f.pais].filter(Boolean).join(' · ')));if(it.f.__priv)li.appendChild(el('span','cvt','\ud83d\udd12 '+x.priv))}
  else{var c=it.a,fd=c.d?(c.d+(c.d2&&c.d2>c.d?'–'+c.d2:'')+'/'+c.m):('/'+c.m);
    li.appendChild(el('b','',fd+' '));li.appendChild(document.createTextNode((c.p||'')+(c.n?' — '+c.n:'')));
    if(c.fitxa){var a2=el('a','','#'+c.fitxa);a2.href='fitxa.html?id='+c.fitxa+'&l='+tl();a2.style.marginLeft='6px';li.appendChild(a2)}
    li.appendChild(el('span','cvt',it.old?x.fontAny:x.font27))}
  return li;
}
function puja(){
  if(!UI)return;var v=visible();UI.b.hidden=!v;if(v&&!IDX)carrega().then(preview).catch(function(){});textos();
}
function ini(){
  if(!SR)return;                  /* sense Web Speech API: ni boto ni requadre */
  build();puja();
  document.addEventListener('altacces',puja);
  setTimeout(puja,1500);setTimeout(puja,4000);
  try{new MutationObserver(textos).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}catch(e){}
}
window.ALTVEU={interpreta:interpreta,cerca:cerca,indexa:indexa,nk:nk};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ini);else ini();
})();
