/* Control d'acces d'Altigran: guarda el nivell de qui entra amb codi (Worker altigran-acces). Una sola entrada per a tota la web: nivells.html#acces */
(function(){
var W='https://altigran-acces.jaumevgn.workers.dev',K='altigran-acces';
function ld(){try{return JSON.parse(localStorage.getItem(K)||'null')}catch(e){return null}}
function sv(o){try{if(o)localStorage.setItem(K,JSON.stringify(o));else localStorage.removeItem(K)}catch(e){}}
function apply(o){window.ALT_NIVELL=(o&&o.nivell)?o.nivell:0;window.ALT_NOM=(o&&o.nom)||'';if(window.altUpd){try{window.altUpd()}catch(e){}}try{document.dispatchEvent(new CustomEvent('altacces'))}catch(e){}}
async function check(codi){try{var r=await fetch(W+'/acces/nivell',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({codi:codi})});if(r.status!==200)return {ok:false,s:r.status};var j=await r.json();return j&&j.ok?{ok:true,nom:j.nom,nivell:j.nivell}:{ok:false,s:403}}catch(e){return {ok:false,s:0}}}
window.altEntra=async function(c){c=String(c||'').trim();if(!c)return {ok:false,s:0};var o=await check(c);if(!o.ok&&o.s===403&&c!==c.toUpperCase()){c=c.toUpperCase();o=await check(c)}if(o.ok){sv({codi:c,nom:o.nom,nivell:o.nivell});apply(o)}return o};
window.altSurt=function(){sv(null);apply(null)};
window.altEstat=function(){return {nivell:window.ALT_NIVELL||0,nom:window.ALT_NOM||''}};
var s=ld();if(s&&s.codi){apply(s);check(s.codi).then(function(o){if(o.ok){sv({codi:s.codi,nom:o.nom,nivell:o.nivell});apply(o)}else if(o.s===403){sv(null);apply(null)}})}
})();
