const $=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
// fotos + skeleton
$('.foto').forEach(f=>{if(!f.dataset.img)return;const i=new Image;i.alt=f.dataset.alt;f.classList.add('load');
i.onload=()=>{f.classList.remove('load');f.classList.add('ok')};i.onerror=()=>{f.classList.remove('load');i.remove()};
if(f.dataset.imgM){const pic=document.createElement('picture'),s=document.createElement('source');s.media='(orientation:portrait) and (max-width:1100px)';s.srcset=IMGS[f.dataset.imgM];pic.append(s,i);f.append(pic)}else f.append(i);i.src=IMGS[f.dataset.img]});
// menu
const m=document.querySelector('#menu'),nav=document.querySelector('#nav'),menu=o=>{nav.classList.toggle('aberto',o);m.setAttribute('aria-expanded',o)};
m.onclick=()=>menu(!nav.classList.contains('aberto'));nav.onclick=()=>menu(false);addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
// entradas e contadores
function count(el){const n=+el.dataset.count,from=n>100?n-60:0,t0=performance.now();(function f(t){const p=Math.max(0,Math.min(1,(t-t0)/1800));el.textContent=Math.round(from+(n-from)*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.dataset.count?calm||count(t):t.classList.add('in')}),{threshold:.15});
$('.up,.fade,[data-count]').forEach(e=>io.observe(e));
// texto preenchido na rolagem (opacidade contínua, palavra a palavra)
const p=document.querySelector('.fill');let words=[];
if(!calm){const txt=p.textContent;p.textContent='';words=txt.split(' ').map(w=>{const s=document.createElement('span');s.textContent=w+' ';p.append(s);return s})}
const fillWords=()=>{if(!words.length)return;const r=p.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=(innerHeight*.85-r.top)/(r.height+innerHeight*.3)*words.length;words.forEach((s,i)=>s.style.opacity=(.16+.84*Math.min(1,Math.max(0,(k-i)/2.5))).toFixed(2))};
// filtros com FLIP
const items=$('.grid li'),btns=$('[data-f]');
function filtrar(f){const a=new Map(items.map(li=>[li,li.hidden?null:li.getBoundingClientRect()]));
btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));items.forEach(li=>li.hidden=f!=='all'&&li.dataset.c!==f);
if(!calm)items.filter(li=>!li.hidden).forEach(li=>{const o=a.get(li),n=li.getBoundingClientRect();li.animate(o?[{transform:`translate(${o.left-n.left}px,${o.top-n.top}px)`},{transform:'none'}]:[{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:560,easing:'cubic-bezier(.23,1,.32,1)'})})}
btns.forEach(b=>b.onclick=()=>filtrar(b.dataset.f));$('[data-go]').forEach(a=>a.addEventListener('click',()=>filtrar(a.dataset.go)));
// sanfona
$('.faq button').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.parentElement.nextElementSibling.classList.toggle('open',o)});
// arraste com inércia (mouse; no toque a rolagem nativa já desacelera)
const r=document.querySelector('.rail');let down=false,x=0,v=0,raf;
r.onpointerdown=e=>{if(e.pointerType!=='mouse')return;down=true;r.classList.add('drag');x=e.clientX;v=0;cancelAnimationFrame(raf);r.setPointerCapture(e.pointerId)};
r.onpointermove=e=>{if(!down)return;v=x-e.clientX;x=e.clientX;r.scrollLeft+=v};
r.onpointerup=r.onpointercancel=()=>{if(!down)return;down=false;r.classList.remove('drag');if(!calm)(function g(){r.scrollLeft+=v;v*=.93;if(Math.abs(v)>.5)raf=requestAnimationFrame(g)})()};
// duplica a esteira para o laço
const q=document.querySelector('.marquee>div');q.append(...[...q.children].map(c=>c.cloneNode(true)));

// ===== movimento: hero, rolagem, entradas em cascata =====
const ready=()=>document.body.classList.add('ready'),hero=document.querySelector('.hero'),wide=matchMedia('(min-width:801px)');
if(!calm)document.querySelectorAll('.hero h1').forEach(h=>[...h.childNodes].forEach(n=>{const t=n.textContent;if(!t.trim())return;const ln=document.createElement('span');ln.className='ln';ln.innerHTML='<span></span>';ln.firstChild.textContent=t;if(n.nodeType===3)n.replaceWith(ln);else{n.textContent='';n.append(ln)}}));
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>requestAnimationFrame(()=>requestAnimationFrame(ready)));setTimeout(ready,1500);
items.forEach((li,i)=>{li.classList.add('up');li.style.setProperty('--d',[0,110,60,170][i%4]+'ms');io.observe(li)});
$('dl>div').forEach((d,i)=>{d.classList.add('up');d.style.setProperty('--d',i*110+'ms');io.observe(d)});
$('.rail li').forEach(li=>io.observe(li));
const prog=document.createElement('i');prog.className='prog';document.querySelector('header').append(prog);
const bar=document.createElement('div');bar.className='rail-bar';bar.setAttribute('aria-hidden','true');bar.innerHTML='<i></i>';r.after(bar);
const rp=()=>bar.firstChild.style.transform='scaleX('+Math.min(1,(r.scrollLeft+r.clientWidth)/r.scrollWidth).toFixed(3)+')';
r.addEventListener('scroll',rp,{passive:true});addEventListener('resize',rp);rp();
const cols=$('.col article>div');let tk=0;
function frame(){tk=0;const y=scrollY,H=innerHeight,mx=document.documentElement.scrollHeight-H;prog.style.transform='scaleX('+(mx>0?Math.min(1,y/mx):0).toFixed(4)+')';
if(!calm){const im=hero.querySelector('.foto img');if(im&&y<H*1.3)im.style.translate='0 '+(y*.16).toFixed(1)+'px';
cols.forEach(d=>{const b=d.parentElement.getBoundingClientRect();d.style.translate=!wide.matches||b.bottom<0||b.top>H?'':'0 '+(((b.top+b.height/2)-H/2)/H*-36).toFixed(1)+'px'})}
fillWords()}
const onS=()=>{if(!tk)tk=requestAnimationFrame(frame)};addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);frame();
