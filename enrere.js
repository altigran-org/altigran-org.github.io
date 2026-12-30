/* TORNAR ENRERE. NORMA d'en Jaume (22/12/2026): arreu, tornar enrere porta a la pagina d'on s'ha vingut.
   Us: <script src="/enrere.js" defer></script>. Botons: .enrere-altigran, #back, #bk, #b o qualsevol [data-enrere].
   - Si es ve d'una pagina d'Altigran, el boto hi torna (amb la mateixa seleccio i posicio).
   - Si s'hi entra directament (correu, cercador), el boto fa el que diu el seu enllac.
   - Canviar d'idioma no compta com un pas enrere. */
(function(){
var SEL='.enrere-altigran,a#back,a#bk,a#b,a[data-enrere]',IG=['l','lang','sel','x','v'];
var TX={ca:'Enrere',es:'Atrás',en:'Back',fr:'Retour',pt:'Voltar',nl:'Terug',tl:'Bumalik'};
function host(h){return h.replace(/^www\./,'')}
function key(u){try{u=new URL(u,location.href)}catch(e){return ''}if(host(u.host)!==host(location.host))return '';
 var q=[];u.searchParams.forEach(function(v,k){if(IG.indexOf(k)<0&&k.indexOf('utm_')!==0)q.push(k+'='+v)});
 return u.pathname.replace(/index\.html$/,'').replace(/\.html$/,'').replace(/(.)\/$/,'$1')+(q.length?'?'+q.sort().join('&'):'')}
var me=key(location.href),K='altigran-enrere:'+me,from='',rk=document.referrer?key(document.referrer):'';
try{if(rk&&rk!==me){from=document.referrer;sessionStorage.setItem(K,from)}
 else if(rk===me)from=sessionStorage.getItem(K)||'';
 else sessionStorage.removeItem(K)}catch(e){if(rk&&rk!==me)from=document.referrer}
function label(a){if(!from||key(from)===key(a.getAttribute('href')||''))return;var t='\u2190 '+(TX[(document.documentElement.lang||'ca').slice(0,2)]||TX.en);if(a.textContent!==t)a.textContent=t}
function labels(){document.querySelectorAll(SEL).forEach(label)}
function plain(e){return !(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!plain(e))return;
 if(a.matches(SEL)){if(!from)return;e.preventDefault();if(history.length>1)history.back();else{window.close();setTimeout(function(){location.replace(from)},300)}return}
 if(a.target&&a.target!=='_self')return;
 var u;try{u=new URL(a.href)}catch(_){return}
 if(u.origin===location.origin&&key(u.href)===me&&u.search!==location.search&&!u.searchParams.has('sel')){e.preventDefault();location.replace(u.href)}});
/* pestanya de la portada i posicio: es desen en marxar i es recuperen si el navegador ha hagut de recarregar la pagina */
var KP='altigran-pos:'+me,nt=(performance.getEntriesByType('navigation')[0]||{}).type;
addEventListener('pagehide',function(){try{var b=[].filter.call(document.querySelectorAll('.tabs button.on'),function(x){return x.offsetParent})[0];sessionStorage.setItem(KP,JSON.stringify({y:Math.round(scrollY),t:b&&b.dataset.t||''}))}catch(e){}});
function pos(){if(nt!=='back_forward')return;var o;try{o=JSON.parse(sessionStorage.getItem(KP)||'null')}catch(e){}if(!o)return;if(o.t&&typeof window.tab==='function')window.tab(o.t);if(!o.y)return;
 var n=0,stop=false;['wheel','touchstart','keydown','mousedown'].forEach(function(k){addEventListener(k,function(){stop=true},{once:true,passive:true})});
 (function f(){if(stop)return;scrollTo({top:o.y,behavior:'instant'});if(Math.abs(scrollY-o.y)>2&&n++<40)setTimeout(f,150)})()}
function start(){labels();setTimeout(pos,0);if(from)new MutationObserver(labels).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['lang','href']})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* PORTADA. NORMA d'en Jaume (26/12/2026): a dalt de totes les pagines (portatil i mobil) hi ha un enllac directe a la portada. */
(function(){
var TX={ca:'Portada',es:'Portada',en:'Home',fr:'Accueil',pt:'In\u00edcio',nl:'Start',tl:'Home'};
function lang(){return (document.documentElement.lang||'ca').slice(0,2)}
function put(){
 if(/^\/(index(\.html)?)?$/.test(location.pathname)||document.querySelector('.portada-altigran'))return;
 var a=document.createElement('a');a.className='portada-altigran';
 a.style.cssText='display:inline-block;margin:0 0 0 12px;padding:6px 14px;border:2px solid #e98a5f;border-radius:20px;color:#e98a5f;background:transparent;font:bold 16px/1.2 Arial,sans-serif;text-decoration:none;white-space:nowrap;vertical-align:middle';
 function txt(){a.textContent='\u2302 '+(TX[lang()]||TX.en);a.href='/'+(lang()==='ca'?'':'?l='+lang())}
 txt();new MutationObserver(txt).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 var b=document.querySelector('.top > a, a.enrere-altigran, a#back');
 if(b){var w=document.createElement('span');w.style.cssText='display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px 0';b.parentNode.insertBefore(w,b);w.appendChild(b);w.appendChild(a)}
 else{var d=document.createElement('div');d.style.cssText='padding:10px 12px;text-align:left';a.style.marginLeft='0';d.appendChild(a);document.body.insertBefore(d,document.body.firstChild)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
})();
