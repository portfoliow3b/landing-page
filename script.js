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
if(!calm&&!(window.gsap&&window.ScrollTrigger)){const im=hero.querySelector('.foto img');if(im&&y<H*1.3)im.style.translate='0 '+(y*.16).toFixed(1)+'px';
cols.forEach(d=>{const b=d.parentElement.getBoundingClientRect();d.style.translate=!wide.matches||b.bottom<0||b.top>H?'':'0 '+(((b.top+b.height/2)-H/2)/H*-36).toFixed(1)+'px'})}
fillWords()}
const onS=()=>{if(!tk)tk=requestAnimationFrame(frame)};addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);frame();

/* Maison Vértice — camada de scroll cinematográfico (GSAP + ScrollTrigger)
   Roda depois de script.js. Sem GSAP ou com prefers-reduced-motion, o comportamento anterior é mantido. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,$=(s,r=document)=>[...r.querySelectorAll(s)],
gs=window.gsap,ST=window.ScrollTrigger,hero=document.querySelector('.hero'),can=!!(gs&&ST)&&!calm;

/* ===== HERO: fundo estático + relógio em camada própria ===== */
const alt=(hero.querySelector('.foto')||{dataset:{}}).dataset.alt||'';
const stage=document.createElement('div');stage.className='hero-stage';
stage.innerHTML='<div class="hs-box"><img class="hs-bg" src="'+IMGS.herofundo+'" alt="" width="1344" height="756" fetchpriority="high" decoding="async"><div class="hs-shadow"></div><div class="hs-anchor"><div class="hs-spin"><img class="hs-watch" src="'+IMGS.herorelogio+'" alt="" width="574" height="907" decoding="async"></div></div></div><div class="hs-veil"></div>';
const first=hero.querySelector('.foto');first?first.after(stage):hero.prepend(stage);hero.classList.add('has-stage');
const box=stage.firstChild,bg=$('.hs-bg',stage)[0],anchor=$('.hs-anchor',stage)[0],spin=$('.hs-spin',stage)[0],shadow=$('.hs-shadow',stage)[0],veil=$('.hs-veil',stage)[0],track=hero.parentElement,txt=$('.hero-t',hero)[0],h1=$('h1',hero)[0],watch=$('.hs-watch',stage)[0];
watch.alt=alt;bg.alt='';
// enquadramento "cover" idêntico ao da foto original (16:9, centralizada)
const fit=()=>{const w=hero.clientWidth,h=hero.clientHeight,bw=Math.max(w,h*16/9),bh=bw*9/16;
box.style.cssText+=`;width:${bw}px;height:${bh}px;left:${(w-bw)/2}px;top:${(h-bh)/2}px;--bw:${bw}px`};
fit();new ResizeObserver(fit).observe(hero);
const POSE={rx:11,ry:-15,rz:-77},FROM=1.06;
if(can){gs.set(anchor,{rotationX:POSE.rx,rotationY:POSE.ry});gs.set(spin,{rotation:POSE.rz});gs.set(box,{scale:FROM,opacity:0})}
else{box.style.scale=FROM}
let shown=false;const show=()=>{if(shown)return;shown=true;
if(can)gs.timeline().fromTo(box,{scale:1.16},{scale:FROM,duration:2.4,ease:'expo.out'},0).to(box,{opacity:1,duration:1,ease:'power2.out'},0);
else box.style.opacity=1};
(bg.decode?bg.decode():Promise.resolve()).catch(()=>{}).then(show);setTimeout(show,3000);

if(!can)return;
gs.registerPlugin(ST);ST.config({ignoreMobileResize:true});
const root=document.documentElement,handled=[],tl=[];
const take=el=>{if(typeof io!=='undefined')io.unobserve(el);el.classList.remove('up','fade','in');handled.push(el)};
const k=()=>innerWidth>800?1:.55;
try{
root.classList.add('gsap-on');

/* hero · sticky storytelling: o hero fica fixo por ~75vh; o texto se retira em camadas, o relógio avança,
   gira de frente para o visitante. Depois o hero sai normalmente. */
const stageOn=()=>getComputedStyle(stage).display!=='none',
extra=()=>stageOn()?parseFloat(getComputedStyle(track,'::after').height)||0:0,
stick=()=>{hero.style.setProperty('--stick',Math.min(0,innerHeight-hero.offsetHeight)+'px')};
stick();ST.addEventListener('refreshInit',stick);
/* html{scroll-behavior:smooth} torna assíncrono o "scroll para 0" que o ScrollTrigger faz ao medir (resize, F11):
   as medidas saíam deslocadas pela posição de rolagem. Durante o refresh a rolagem é instantânea; a suave dos links âncora permanece. */
ST.addEventListener('refreshInit',()=>root.style.scrollBehavior='auto');ST.addEventListener('refresh',()=>root.style.scrollBehavior='');
const END={x:()=>-innerWidth*.15*(innerWidth>1100?1:.6),s:1.32,rx:0,ry:7,rz:-62};
/* UMA única timeline controla todo o hero (história sticky + saída), com valores explícitos de início e fim:
   nada concorre pelo mesmo elemento, então a cena é determinística em qualquer sequência de rolagem.
   r = fração da rolagem que ocorre durante o sticky; é recalculada a cada refresh (resize). */
const tl=gs.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:track,start:'top top',end:'bottom top',scrub:1,invalidateOnRefresh:true}});
const build=()=>{const e=extra(),r=e/(e+hero.offsetHeight),st=r>0,x=r>0?r:1;tl.clear();
if(st)tl.fromTo(txt,{autoAlpha:1,y:0},{autoAlpha:0,y:-70,duration:.55*r,ease:'power1.in'},0)
.fromTo(h1,{y:0},{y:-46,duration:.55*r},0)
.fromTo(hero,{'--vg':1},{'--vg':0,duration:.6*r},0)
.fromTo(stage,{scale:1},{scale:1.16,transformOrigin:'66% 49%',duration:r},0)
.fromTo(anchor,{x:0,y:0,scale:1,rotationX:POSE.rx,rotationY:POSE.ry},{x:END.x,y:()=>-innerHeight*.015,scale:END.s,rotationX:END.rx,rotationY:END.ry,ease:'power2.inOut',duration:r},0)
.fromTo(spin,{rotation:POSE.rz},{rotation:END.rz,ease:'power2.inOut',duration:r},0)
.fromTo(shadow,{scale:1,opacity:.6,y:0,x:0},{scale:.7,opacity:0,y:()=>innerHeight*.03,x:()=>END.x()*.5,duration:.7*r},0)
.fromTo(veil,{opacity:0},{opacity:1,duration:.8*r},.2*r);
/* saída: o relógio segue em leve deriva enquanto o hero rola para fora */
const o={immediateRender:!st,duration:1-r};
tl.fromTo(anchor,st?{y:()=>-innerHeight*.015,scale:END.s,rotationX:END.rx,rotationY:END.ry}:{y:0,scale:1,rotationX:POSE.rx,rotationY:POSE.ry},
st?{y:()=>-innerHeight*.1,scale:END.s+.1,rotationX:-8,rotationY:END.ry+9,...o}:{y:()=>-innerHeight*.11*k(),scale:1.13,rotationX:()=>POSE.rx-10*k(),rotationY:()=>POSE.ry+17*k(),...o},r);
if(!st)tl.fromTo(spin,{rotation:POSE.rz},{rotation:()=>POSE.rz+9*k(),immediateRender:true,duration:1},0)
.fromTo(shadow,{scale:1,opacity:.6,y:0},{scale:.72,opacity:.16,y:()=>innerHeight*.03,duration:1},0)}
build();ST.addEventListener('refreshInit',build);

/* nossa história: números em sequência (a escrita palavra a palavra continua em script.js) */
const dls=$('.maison dl>div');dls.forEach(d=>{take(d);const t=d.querySelector('dt');if(t&&typeof io!=='undefined')io.unobserve(t)});
const t1=gs.timeline({scrollTrigger:{trigger:'.maison dl',start:'top 88%',once:true}});
dls.forEach((d,i)=>{const dt=$('dt',d)[0],dd=$('dd',d)[0],at=i*.2;
t1.fromTo(d,{opacity:0,y:44},{opacity:1,y:0,duration:1.3,ease:'expo.out',clearProps:'transform,opacity'},at)
.add(()=>count(dt),at+.1).fromTo(dd,{opacity:0,y:14},{opacity:1,y:0,duration:1,ease:'expo.out',clearProps:'transform,opacity'},at+.4)});

/* títulos de seção */
$('h2.up').forEach(h=>{take(h);gs.fromTo(h,{opacity:0,y:48},{opacity:1,y:0,duration:1.3,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:h,start:'top 88%',once:true}})});

/* modelos (Classic · Noir · Chronograph): parallax, giro 3D e entrada em cascata */
const V=[{ry:[-11,11],rx:[4,-4],y:[6,-6],text:30},{ry:[12,-12],rx:[-3,5],y:[10,-10],text:42},{ry:[-8,9],rx:[-6,6],y:[5,-8],text:24}];
$('.col article').forEach((a,i)=>{take(a);const v=V[i%3],f=$('.foto',a)[0],img=$('img',f)[0],txt=$(':scope>div',a)[0],kids=[...txt.children];
gs.timeline({scrollTrigger:{trigger:a,start:'top 72%',once:true}})
.fromTo(f,{clipPath:'inset(0 0 100% 0)',scale:.92,opacity:0},{clipPath:'inset(0% 0% 0% 0%)',scale:1,opacity:1,duration:1.6,ease:'expo.inOut',clearProps:'clipPath,scale,opacity'},0)
.fromTo(kids,{opacity:0,y:30},{opacity:1,y:0,duration:1.1,ease:'expo.out',stagger:.13,clearProps:'transform,opacity'},.55);
if(img){gs.set(img,{transformPerspective:1100});
gs.fromTo(img,{yPercent:()=>v.y[0]*k(),rotationY:()=>v.ry[0]*k(),rotationX:()=>v.rx[0]*k()},{yPercent:()=>v.y[1]*k(),rotationY:()=>v.ry[1]*k(),rotationX:()=>v.rx[1]*k(),ease:'none',scrollTrigger:{trigger:a,start:'top bottom',end:'bottom top',scrub:.9,invalidateOnRefresh:true}})}
if(innerWidth>800)gs.fromTo(txt,{y:-v.text},{y:v.text,ease:'none',scrollTrigger:{trigger:a,start:'top bottom',end:'bottom top',scrub:1,invalidateOnRefresh:true}})});

/* galeria: entrada em stagger + parallax discreto, grid preservado */
const items=$('.grid li'),gridST=[];
items.forEach((li,i)=>{take(li);const txt=[...li.children].filter(c=>c.tagName!=='FIGURE'),img=$('img',li)[0];
gs.set(li,{opacity:0,y:60,scale:.94});gs.set(txt,{opacity:0,y:18});
gridST.push(ST.create({trigger:li,start:'top 90%',once:true,onEnter:()=>{
gs.to(li,{opacity:1,y:0,scale:1,duration:1.4,ease:'expo.out',delay:(i%2)*.14,clearProps:'transform,opacity'});
gs.to(txt,{opacity:1,y:0,duration:1,ease:'expo.out',stagger:.09,delay:(i%2)*.14+.35,clearProps:'transform,opacity'})}}));
if(img)gs.fromTo(img,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:li,start:'top bottom',end:'bottom top',scrub:.7}})});
// ao filtrar, o FLIP do script.js assume; encerra as entradas pendentes e reajusta os gatilhos
$('[data-f],[data-go]').forEach(b=>b.addEventListener('click',()=>{gridST.forEach(t=>t.kill());
const all=items.flatMap(li=>[li,...li.children]);gs.killTweensOf(all);gs.set(all,{clearProps:'opacity,transform'});
setTimeout(()=>ST.refresh(),700)},true));

/* ateliê: título, texto e itens da esteira em sequência com a linha se preenchendo */
const lead=document.querySelector('.atelier>p');gs.fromTo(lead,{opacity:0,y:24},{opacity:1,y:0,duration:1.1,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:lead,start:'top 92%',once:true}});
const lis=$('.rail li');lis.forEach(li=>{if(typeof io!=='undefined')io.unobserve(li);li.classList.remove('in')});
const io2=new IntersectionObserver(es=>{es.filter(e=>e.isIntersecting).map(e=>e.target).sort((a,b)=>lis.indexOf(a)-lis.indexOf(b)).forEach((li,n)=>{io2.unobserve(li);
const [h,p]=li.children;gs.timeline({delay:n*.22}).to(li,{'--ln':1,duration:1.6,ease:'power3.inOut'},0)
.fromTo(h,{opacity:0,y:20},{opacity:1,y:0,duration:1,ease:'expo.out'},.3).fromTo(p,{opacity:0,y:20},{opacity:1,y:0,duration:1,ease:'expo.out'},.45)})},{threshold:.15});
lis.forEach(li=>io2.observe(li));

/* filosofia: itens entram em cascata (a sanfona é refinada no CSS) */
const fq=$('.faq h3');gs.set(fq,{opacity:0,y:34});
ST.create({trigger:'.faq>div',start:'top 85%',once:true,onEnter:()=>gs.to(fq,{opacity:1,y:0,duration:1.2,ease:'expo.out',stagger:.15,clearProps:'transform,opacity'})});

/* rodapé: entrada discreta */
const fo=[...document.querySelector('footer').children];gs.set(fo,{opacity:0,y:22});
ST.create({trigger:'footer',start:'top 92%',once:true,onEnter:()=>gs.to(fo,{opacity:1,y:0,duration:1.1,ease:'expo.out',stagger:.13,clearProps:'transform,opacity'})});
}catch(e){console.error('animations.js',e);ST.getAll().forEach(t=>t.kill());gs.killTweensOf('*');
root.classList.remove('gsap-on');handled.forEach(el=>{gs.set(el,{clearProps:'all'});typeof io!=='undefined'&&io.observe(el)})}
const rf=()=>ST.refresh();addEventListener('load',rf);document.fonts&&document.fonts.ready.then(rf);
})();
