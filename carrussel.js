/* CARRUSSEL de fotos per a les pagines de colles i col·laboradors d'Altigran (com el de la portada).
   Us: <script src="/carrussel.js" defer></script>. Agafa sol cada .galeria o .fotos amb 2 figures o mes.
   NORMA: les fotos sempre senceres, mai retallades (object-fit:contain). */
(function(){
var TX={ca:['Foto anterior','Foto següent','Tanca'],es:['Foto anterior','Foto siguiente','Cerrar'],en:['Previous photo','Next photo','Close'],fr:['Photo précédente','Photo suivante','Fermer'],pt:['Foto anterior','Foto seguinte','Fechar'],nl:['Vorige foto','Volgende foto','Sluiten']};
function tx(i){return (TX[(document.documentElement.lang||'').slice(0,2)]||TX.en)[i]}
var css='.crs{position:relative;margin-top:14px}'
+'.crs .crs-t{display:flex!important;gap:16px;margin:0!important;overflow-x:auto;scroll-snap-type:x proximity;scroll-behavior:smooth;padding:4px 2px 12px;scrollbar-width:none;align-items:stretch;position:relative}.crs .crs-t::-webkit-scrollbar{display:none}'
+'.crs .crs-t>figure{flex:0 0 min(300px,82%);min-width:0;box-sizing:border-box;scroll-snap-align:start;margin:0!important}'
+'.crs .crs-t img,.crs .crs-t video{width:100%!important;height:260px!important;max-height:none!important;object-fit:contain!important;background:#eef2f8;border-radius:4px;display:block}'
+'.crs .crs-t img{cursor:zoom-in}'
+'.crs-b{position:absolute;top:118px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#1F3A5F;font:26px/1 Arial,sans-serif;cursor:pointer;z-index:2;box-shadow:0 3px 12px rgba(0,0,0,.28)}'
+'.crs-b:hover,.crs-b:focus-visible{background:#1F3A5F;color:#fff}.crs-b[hidden]{display:none}.crs-p{left:-8px}.crs-n{right:-8px}'
+'.crs-g{height:4px;background:rgba(31,58,95,.14);border-radius:4px;overflow:hidden}.crs-g[hidden]{display:none}.crs-g i{display:block;height:100%;width:0;background:#1F3A5F}'
+'.crs-l{position:fixed;inset:0;z-index:1000;background:rgba(10,18,30,.93);display:none;flex-direction:column;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}.crs-l.o{display:flex}'
+'.crs-l img{max-width:100%;max-height:calc(100% - 90px);min-height:0;object-fit:contain}.crs-l .c{color:#fff;font:16px/1.4 Arial,sans-serif;text-align:center;margin-top:12px}.crs-l .c b{display:block}.crs-l .c a{color:#fff}'
+'.crs-l .crs-b{top:50%;margin-top:-22px}.crs-l .crs-p{left:12px}.crs-l .crs-n{right:12px}.crs-l .crs-x{top:12px;right:12px;margin:0}'
+'@media(prefers-reduced-motion:reduce){.crs .crs-t{scroll-behavior:auto}}';
function btn(c,s){var b=document.createElement('button');b.type='button';b.className='crs-b '+c;b.textContent=s;return b}
var lb,li,lc,xs,cur=[],ix=0,back=null;
function labels(){document.querySelectorAll('.crs-p').forEach(function(b){b.setAttribute('aria-label',tx(0))});document.querySelectorAll('.crs-n').forEach(function(b){b.setAttribute('aria-label',tx(1))});if(xs)xs.setAttribute('aria-label',tx(2))}
function close(){lb.classList.remove('o');li.removeAttribute('src');if(back)back.focus()}
function open(n){ix=(n+cur.length)%cur.length;var f=cur[ix],im=f.querySelector('img'),a=im.closest('a'),cp=f.querySelector('figcaption');
 li.src=(a&&/\.(jpe?g|png|webp|gif)$/i.test(a.pathname))?a.href:im.src;li.alt=im.alt;lc.innerHTML=(ix+1)+' / '+cur.length+'<br>'+(cp?cp.innerHTML:'');lb.classList.add('o')}
function box(){lb=document.createElement('div');lb.className='crs-l';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');li=document.createElement('img');li.alt='';lc=document.createElement('div');lc.className='c';
 var p=btn('crs-p','‹'),n=btn('crs-n','›'),x0=0;xs=btn('crs-x','×');[li,lc,p,n,xs].forEach(function(e){lb.appendChild(e)});document.body.appendChild(lb);
 p.onclick=function(){open(ix-1)};n.onclick=function(){open(ix+1)};xs.onclick=close;lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('o'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')open(ix-1);else if(e.key==='ArrowRight')open(ix+1)});
 lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)open(ix+(d<0?1:-1))})}
function make(g){var fs=[].filter.call(g.children,function(e){return e.tagName==='FIGURE'});if(fs.length<2)return;
 var w=document.createElement('div');w.className='crs';g.parentNode.insertBefore(w,g);w.appendChild(g);g.classList.add('crs-t');
 var p=btn('crs-p','‹'),n=btn('crs-n','›'),bar=document.createElement('div'),fill=document.createElement('i');bar.className='crs-g';bar.appendChild(fill);w.appendChild(p);w.appendChild(n);w.appendChild(bar);
 function step(s){g.scrollBy({left:s*Math.max(fs[0].offsetWidth+16,g.clientWidth*.8)})}
 p.onclick=function(){step(-1)};n.onclick=function(){step(1)};
 function upd(){var m=g.scrollWidth-g.clientWidth,no=m<4;bar.hidden=no;p.hidden=no||g.scrollLeft<4;n.hidden=no||g.scrollLeft>m-4;fill.style.width=(no?100:Math.max(6,g.scrollLeft/m*100))+'%'}
 g.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});window.addEventListener('resize',upd);window.addEventListener('load',upd);upd();
 var ph=fs.filter(function(f){return f.querySelector('img')});
 ph.forEach(function(f,i){var im=f.querySelector('img'),a=im.closest('a');function go(e){e.preventDefault();cur=ph;back=a||im;open(i);xs.focus()}
  if(!a){im.tabIndex=0;im.setAttribute('role','button');im.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' ')go(e)})}
  (a||im).addEventListener('click',go)})}
function start(){var gs=document.querySelectorAll('.galeria,.fotos');if(!gs.length)return;var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);box();gs.forEach(make);labels();
 new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
