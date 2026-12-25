/* Cursor numeric de fitxes, com el de l'Access (22/12/2026). Nomes nivell 9 amb codi; no treu res del que ja hi ha.
   |< < [num. fitxa] > >|  registre X de N  [Buscar] : Intro = seguent coincidencia, Majuscules+Intro = anterior. */
(function(){
var o=null;try{o=JSON.parse(localStorage.getItem('altigran-acces')||'null');if(sessionStorage.getItem('altigran-veure')!==null)return}catch(e){return}
if(!o||!o.codi||(o.nivell||0)<9)return;
var W='https://altigran-acces.jaumevgn.workers.dev',K='altigran-cur9',KQ='altigran-cur9q',P=new URLSearchParams(location.search);
var cur=/fitxa(\.html)?$/.test(location.pathname)?parseInt(P.get('id'),10):NaN,LL=[],lang=P.get('l');
function nor(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function mk(t,a,x){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(x)e.textContent=x;return e}
var st=mk('style',{},'#cur9{position:fixed;left:0;right:0;margin:0 auto;width:fit-content;bottom:0;z-index:8;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;max-width:100%;padding:7px 12px;background:var(--card,#fff);color:var(--fg,#1f1f1f);border:1px solid var(--ac,#B5451B);border-bottom:0;border-radius:12px 12px 0 0;box-shadow:0 -2px 10px #0003;font:15px Arial,sans-serif}#cur9 button{min-width:38px;height:36px;border:1px solid var(--line,#ccc);border-radius:7px;background:none;color:var(--ac,#B5451B);font:bold 17px Arial;cursor:pointer}#cur9 button:disabled{opacity:.35;cursor:default}#cur9 input{height:36px;border:1px solid var(--line,#ccc);border-radius:7px;background:var(--bg,#fff);color:inherit;font:15px Arial;padding:0 8px}#cur9n{width:92px;text-align:center}#cur9 #cur9go{background:var(--ac,#B5451B);color:#fff;padding:0 8px}#cur9q{width:170px}#cur9m{color:var(--mut,#555);font-size:13px;white-space:nowrap}body{padding-bottom:110px!important}@media(max-width:700px),(max-height:480px){#cur9{top:0;bottom:auto;width:auto;border:0;border-bottom:1px solid var(--ac,#B5451B);border-radius:0;box-shadow:0 2px 10px #0003;padding:6px 8px;padding-top:max(6px,env(safe-area-inset-top))}#cur9 button{flex:1 1 40px;min-width:40px;height:44px;font-size:21px;touch-action:manipulation}#cur9 input{height:44px;font-size:16px}#cur9n{flex:1 1 78px;width:78px;min-width:0;padding:0 4px}#cur9q{flex:1 1 130px;width:130px;min-width:0}#cur9m{flex:1 1 40%;white-space:normal;line-height:1.25}#cur9 i{flex-basis:100%;height:0}body{padding-top:var(--c9,104px)!important;padding-bottom:0!important}}@media(min-width:701px){#cur9 i{display:none}}@media print{#cur9{display:none}}');
var bx=mk('div',{id:'cur9',role:'navigation','aria-label':'Cursor de fitxes (nivell 9)'});
function bt(x,l,f){var b=mk('button',{type:'button',title:l,'aria-label':l},x);b.disabled=true;b.onclick=f;bx.appendChild(b);return b}
var b1=bt('|\u2039','Primera fitxa',function(){vaI(0)}),b2=bt('\u2039','Fitxa anterior',function(){vaI(ant())});
var n=mk('input',{id:'cur9n',type:'text',inputmode:'numeric',autocomplete:'off',title:'N\u00famero de fitxa + Intro','aria-label':'N\u00famero de fitxa',placeholder:'N\u00ba fitxa',enterkeyhint:'go'});bx.appendChild(n);
var go=mk('button',{type:'button',id:'cur9go',title:'Obre la fitxa d\'aquest n\u00famero','aria-label':'Obre la fitxa'},'V\u00e9s');bx.appendChild(go);
var b3=bt('\u203a','Fitxa seg\u00fcent',function(){vaI(seg())}),b4=bt('\u203a|','\u00daltima fitxa',function(){vaI(LL.length-1)});
var b5=bt('\u2191','Amunt: a dalt de la p\u00e0gina',function(){window.scrollTo({top:0,behavior:'smooth'})});b5.disabled=false;bx.appendChild(mk('i',{}));
var m=mk('span',{id:'cur9m','aria-live':'polite'},'Carregant\u2026');bx.appendChild(m);
var q=mk('input',{id:'cur9q',type:'search',autocomplete:'off',title:'Colla, poblaci\u00f3, prov\u00edncia o pa\u00eds. Intro: seg\u00fcent; Maj\u00fascules+Intro: anterior','aria-label':'Buscar fitxa',placeholder:'Nom, poble o pa\u00eds'});bx.appendChild(q);
if(!isNaN(cur))n.value=cur;try{q.value=sessionStorage.getItem(KQ)||''}catch(e){}
function pos(id){for(var i=0;i<LL.length;i++)if(LL[i][0]===id)return i;return -1}
function seg(){for(var i=0;i<LL.length;i++)if(isNaN(cur)||LL[i][0]>cur)return i;return -1}
function ant(){for(var i=LL.length-1;i>=0;i--)if(!isNaN(cur)&&LL[i][0]<cur)return i;return -1}
function vaI(i){if(i<0||i>=LL.length)return;location.href='fitxa.html?id='+LL[i][0]+(lang?'&l='+encodeURIComponent(lang):'')}
function tros(){var ws=nor(q.value).split(/\s+/).filter(Boolean),r=[];if(ws.length)LL.forEach(function(x,i){if(ws.every(function(z){return x[1].indexOf(z)>=0}))r.push(i)});return r}
function estat(av){var p=pos(cur),s=(p>=0?'registre '+(p+1)+' de ':'')+LL.length+(p>=0?'':' fitxes'),r=tros();if(q.value.trim()){var k=r.indexOf(p);s+=' \u00b7 '+(k>=0?(k+1)+'/':'')+r.length+(r.length===1?' trobada':' trobades')}m.textContent=(av?av+' \u00b7 ':'')+s;b1.disabled=!LL.length||p===0;b4.disabled=!LL.length||p===LL.length-1;b2.disabled=ant()<0;b3.disabled=seg()<0}
n.onfocus=function(){n.select()};
function obre(){if(!LL.length)return;var v=parseInt(n.value.replace(/\D/g,''),10);if(isNaN(v))return;var i=pos(v);if(i>=0){vaI(i);return}var a=null;LL.forEach(function(x){if(a===null||Math.abs(x[0]-v)<Math.abs(a-v))a=x[0]});estat('La '+v+' no hi \u00e9s; la m\u00e9s propera \u00e9s la '+a)}
go.onclick=obre;n.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();obre()}};
q.oninput=function(){try{sessionStorage.setItem(KQ,q.value)}catch(e){}if(LL.length)estat()};
q.onkeydown=function(e){if(e.key!=='Enter'||!LL.length)return;e.preventDefault();var r=tros();if(!r.length){estat();return}var p=pos(cur),t=-1;if(e.shiftKey){for(var i=r.length-1;i>=0;i--)if(r[i]<p){t=r[i];break}if(t<0)t=r[r.length-1]}else{for(var j=0;j<r.length;j++)if(r[j]>p){t=r[j];break}if(t<0)t=r[0]}if(t===p)estat();else vaI(t)};
function posa(l,av){LL=l;estat(av)}
function carrega(){
 try{var c=JSON.parse(sessionStorage.getItem(K)||'null');if(c&&Date.now()-c.t<1200000&&c.l.length){posa(c.l);return}}catch(e){}
 var pub=fetch('fitxes-publiques.json').then(function(r){return r.json()}).then(function(d){return d.fitxes||[]});
 var pri=fetch(W+'/acces/fitxa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({codi:o.codi,id:'0'})}).then(function(r){return r.ok?r.json():null}).then(function(j){return j&&j.ok&&j.camps?j.camps.map(function(x){return x.v}).filter(Boolean):null}).catch(function(){return null});
 Promise.all([pub,pri]).then(function(a){var v={},l=[];a[0].concat(a[1]||[]).forEach(function(f){var id=+f.id;if(!id||v[id])return;v[id]=1;l.push([id,nor([f.colla,f.pob,f.prov,f.pais].join(' '))])});l.sort(function(x,y){return x[0]-y[0]});
  if(a[1])try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),l:l}))}catch(e){}
  posa(l,a[1]?'':'Nom\u00e9s p\u00fabliques')}).catch(function(){m.textContent='No s\u2019ha pogut carregar la llista'})}
function ini(){document.head.appendChild(st);document.body.appendChild(bx);var h9=function(){document.documentElement.style.setProperty('--c9',(getComputedStyle(bx).top==='0px'?bx.offsetHeight:0)+'px')};h9();if(window.ResizeObserver)new ResizeObserver(h9).observe(bx);addEventListener('resize',h9);carrega()}
if(document.body)ini();else document.addEventListener('DOMContentLoaded',ini);
})();