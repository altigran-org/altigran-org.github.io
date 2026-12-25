/* Altigran: una sola pestanya lateral (dreta) que s'obre i recull els botons flotants: Participa, accessos privats (Col·leccionisme, Arxiu CIAG 2010, Contactes), nom i nivell, "Com pujar de nivell", "Veure com a..." i el comptador de visites. Funciona igual al mòbil. */
(function(){
try{
var L={
ca:{a:'Participa i accés',p:'Participa',t:'Obre o tanca el menú lateral',x:'Tanca'},
es:{a:'Participa y acceso',p:'Participa',t:'Abre o cierra el menú lateral',x:'Cerrar'},
en:{a:'Take part · access',p:'Take part',t:'Open or close the side menu',x:'Close'},
fr:{a:'Participer · accès',p:'Participer',t:'Ouvrir ou fermer le menu latéral',x:'Fermer'},
pt:{a:'Participe · acesso',p:'Participe',t:'Abrir ou fechar o menu lateral',x:'Fechar'},
nl:{a:'Doe mee · toegang',p:'Doe mee',t:'Zijmenu openen of sluiten',x:'Sluiten'},
tl:{a:'Makilahok · access',p:'Makilahok',t:'Buksan o isara ang side menu',x:'Isara'}};
function lg(){var n=document.querySelector('nav[aria-label=Language] a.on'),v=document.querySelector('section.lang:not([hidden])');var l=(n&&n.dataset.l)||(v&&v.id&&v.id.slice(2))||new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'ca';l=String(l).slice(0,2);return L[l]?l:'ca'}

var st=document.createElement('style');
st.textContent=
'#altpest{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:99990;writing-mode:vertical-rl;background:#c8501e;color:#fff;font:600 14px Arial,sans-serif;padding:14px 7px;border:0;border-radius:10px 0 0 10px;cursor:pointer;box-shadow:-2px 2px 8px rgba(0,0,0,.35);letter-spacing:.3px;max-height:70vh}'+
'#altpest:hover,#altpest:focus-visible{background:#a63f14}'+
'#altpest[aria-expanded=true]{opacity:0;pointer-events:none}'+
'#altfons{position:fixed;inset:0;z-index:99991;background:rgba(0,0,0,.45);opacity:0;visibility:hidden;transition:opacity .25s,visibility 0s .25s}'+
'#altfons.obert{opacity:1;visibility:visible;transition:opacity .25s}'+
'#altpanell{position:fixed;top:0;right:0;bottom:0;width:min(320px,86vw);z-index:99992;background:#2b201c;color:#fff;font:15px Arial,sans-serif;box-sizing:border-box;padding:54px 16px 18px;display:flex;flex-direction:column;gap:12px;overflow-y:auto;transform:translateX(105%);visibility:hidden;transition:transform .25s,visibility 0s .25s;box-shadow:-4px 0 18px rgba(0,0,0,.5)}'+
'#altpanell.obert{transform:none;visibility:visible;transition:transform .25s}'+
'#altclose{position:absolute;top:8px;right:10px;background:transparent;border:0;color:#e9a24b;font:28px/1 Arial,sans-serif;cursor:pointer;padding:6px 10px}'+
'#altpanell #pt15{position:static;display:block;text-align:center;font-size:16px;padding:12px 14px;border-radius:14px;box-shadow:none;right:auto;bottom:auto}'+
'#altpanell #nivacc{position:static;right:auto;bottom:auto;align-items:stretch;gap:8px}'+
'#altpanell #nivacc a{display:block;text-align:center;font-size:15px;padding:10px 12px}'+
'#altpanell #nivacc small{text-align:center;font-size:13px;background:transparent;color:#e9a24b;padding:4px 0}'+
'#altpanell #nivlink{position:static;display:block;top:auto;right:auto;bottom:auto;text-align:center;font-size:13px;background:transparent;padding:4px 0}'+
'#altpanell #altporta{position:static!important;left:auto!important;top:auto!important;bottom:auto!important;display:block;text-align:center}'+
'@media(max-width:560px){#altpest{font-size:13px;padding:12px 6px}}'+
'@media(prefers-reduced-motion:reduce){#altpanell,#altfons{transition:none!important}}';
document.head.appendChild(st);

var b=document.createElement('button');b.id='altpest';b.type='button';b.setAttribute('aria-controls','altpanell');b.setAttribute('aria-expanded','false');
var f=document.createElement('div');f.id='altfons';
var p=document.createElement('aside');p.id='altpanell';p.setAttribute('role','dialog');p.setAttribute('aria-modal','false');
var x=document.createElement('button');x.id='altclose';x.type='button';x.innerHTML='&times;';
p.appendChild(x);
document.body.appendChild(f);document.body.appendChild(p);document.body.appendChild(b);

function obre(o){p.classList.toggle('obert',o);f.classList.toggle('obert',o);b.setAttribute('aria-expanded',o?'true':'false');if(o)x.focus();else b.focus()}
b.onclick=function(){obre(true)};x.onclick=function(){obre(false)};f.onclick=function(){obre(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&p.classList.contains('obert'))obre(false)});

var IDS=['pt15','nivacc','nivlink','altporta'];
function mou(){IDS.forEach(function(id){var e=document.getElementById(id);if(e&&e.parentNode!==p)p.appendChild(e)});
 var g=document.getElementById('gcv');if(g&&g.parentNode===p)p.appendChild(g)}
function txt(){var t=L[lg()],n=(window.ALT_NIVELL||0);b.textContent=n>=2?t.a:t.p;b.setAttribute('aria-label',t.t);x.setAttribute('aria-label',t.x);x.title=t.x}
mou();txt();
new MutationObserver(function(){mou()}).observe(document.body,{childList:true});
document.addEventListener('altacces',txt);
setInterval(function(){mou();txt()},1500);
}catch(e){}
})();

/* Carrusel «Gegants d'arreu»: ordre invertit perquè es vegi diferent (Jaume, 21/12/2026) */
(function(){function r(){try{var t=document.querySelector('.car .trk');if(!t||t.getAttribute('data-inv'))return;t.setAttribute('data-inv','1');var f=[].slice.call(t.children).reverse();f.forEach(function(x){t.appendChild(x)});t.scrollLeft=0}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',r);else r()})();
