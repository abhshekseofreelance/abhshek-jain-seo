/* Abhishek Jain SEO. Shared engine: smooth scroll, menu, text effects, buttons, forms */
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const ROOT = document.documentElement, HOME = document.body.dataset.page==='home';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);
gsap.registerPlugin(ScrollTrigger);

/* Links use clean addresses (/services/local-seo). When the files are opened from a
   folder or a local server without clean URLs, point them at the .html files instead. */
if(location.protocol==='file:'||/^(localhost|127\.|192\.168\.)/.test(location.hostname)){
  const up=document.body.dataset.root||'';
  $$('a[href^="/"]:not([data-raw])').forEach(a=>{ const [p,h]=a.getAttribute('href').split('#'); a.setAttribute('href',up+(p==='/'?'index':p.slice(1))+'.html'+(h?'#'+h:'')); });
}
let lenis=null;
if(!REDUCED){
  lenis = new Lenis({ lerp:.095, wheelMultiplier:1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));
  gsap.ticker.lagSmoothing(0);
  if(HOME) lenis.stop();
}
const S = { work:0, results:0 };                    // scroll state read by the 3D world
const pins = {};                                   // section id -> pinned ScrollTrigger
const scrollToY = y => lenis ? lenis.scrollTo(y,{duration:1.3}) : scrollTo(0,y);
function goTo(id){ const el=$('#'+id); scrollToY(pins[id]?pins[id].start+2 : el.getBoundingClientRect().top+scrollY-(id==='work'?0:10)); }
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{ const id=a.getAttribute('href').slice(1); if(!$('#'+id))return; e.preventDefault(); closeMenu(); goTo(id); history.replaceState(null,'','#'+id); }));
if(HOME) $$('[data-home]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); closeMenu(); scrollToY(0); }));

/* ---- nav ---- */
const nav=$('.nav'), burger=$('#burger');
function closeMenu(){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open')));
addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeMenu(); $$('.dd.show').forEach(d=>d.classList.remove('show')); } });
$$('.dd button').forEach(b=>b.addEventListener('click',()=>{ const d=b.closest('.dd'), on=d.classList.toggle('show'); b.setAttribute('aria-expanded',on); $$('.dd.show').forEach(x=>x!==d&&x.classList.remove('show')); }));
addEventListener('scroll',()=>nav.classList.toggle('on',scrollY>40),{passive:true});

const GLYPH='0123456789#%&/<>+=';
function scramble(el,final,ms,digitsOnly){ if(REDUCED){el.textContent=final;return} cancelAnimationFrame(el._r); const t0=performance.now(), chars=[...final];
  (function f(t){ const p=clamp((t-t0)/ms), done=Math.floor(p*(chars.length+1)); el.textContent=chars.map((c,i)=>i<done||c===' '||(digitsOnly&&/[.,+]/.test(c))?c:(digitsOnly?(Math.random()*10|0):GLYPH[Math.random()*GLYPH.length|0])).join(''); if(p<1)el._r=requestAnimationFrame(f); else el.textContent=final; })(t0); }
/* links */
if(FINE) $$('[data-scramble]').forEach(a=>{ const w=a.textContent; a.setAttribute('aria-label',w); a.addEventListener('mouseenter',()=>{ a.style.width=a.offsetWidth+'px'; a.style.display='inline-block'; a.style.overflow='hidden'; a.style.whiteSpace='nowrap'; scramble(a,w,420); }); });
/* counters */
$$('[data-kpi]').forEach((b,i)=>{ b.setAttribute('aria-label',b.dataset.kpi); ScrollTrigger.create({trigger:b,start:'top 95%',onEnter:()=>setTimeout(()=>scramble(b,b.dataset.kpi,1300,true),i*140)}); });
/* section titles: masked lines */
function maskSplit(el){ el.setAttribute('aria-label',el.textContent); const s=new SplitType(el,{types:'lines,words'}); s.lines.forEach(l=>{l.style.overflow='hidden';l.style.paddingBottom='.14em';l.style.marginBottom='-.14em'}); return s; }
/* section titles */
function titles(){ if(REDUCED)return; $$('[data-split]').forEach(el=>{ const s=maskSplit(el); gsap.set(s.words,{yPercent:120});
  gsap.to(s.words,{yPercent:0,duration:1,ease:'power4.out',stagger:.055,scrollTrigger:{trigger:el,start:'top 84%'},onComplete:()=>s.revert()}); }); }
if(FINE&&!REDUCED){
  document.documentElement.classList.add('has-cursor');
  const m=(s,d)=>[gsap.quickTo(s,'x',{duration:d,ease:'power3'}),gsap.quickTo(s,'y',{duration:d,ease:'power3'})], [dx,dy]=m('#dot',.08),[rx,ry]=m('#ring',.4);
  addEventListener('pointermove',e=>{document.documentElement.classList.add('moved');dx(e.clientX);dy(e.clientY);rx(e.clientX);ry(e.clientY)});
  document.addEventListener('pointerover',e=>gsap.to('#ring',{scale:e.target.closest('a,button')?1.6:1,duration:.3}));
  $$('[data-magnetic]').forEach(b=>{ const s=b.firstElementChild, a=[gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),gsap.quickTo(b,'y',{duration:.5,ease:'power3'}),gsap.quickTo(s,'x',{duration:.5,ease:'power3'}),gsap.quickTo(s,'y',{duration:.5,ease:'power3'})];
    addEventListener('pointermove',e=>{ const r=b.getBoundingClientRect(),bx=+gsap.getProperty(b,'x'),by=+gsap.getProperty(b,'y'),X=e.clientX-(r.left-bx+r.width/2),Y=e.clientY-(r.top-by+r.height/2),on=Math.abs(X)<r.width/2+60&&Math.abs(Y)<r.height/2+50; a[0](on?X*.3:0);a[1](on?Y*.35:0);a[2](on?X*.12:0);a[3](on?Y*.14:0); }); });
  VanillaTilt.init($$('[data-tilt-card]'),{max:5,speed:700,glare:true,'max-glare':.16,scale:1.01,gyroscope:false});
  VanillaTilt.init($$('.cell .pic'),{max:14,speed:600,scale:1.05,gyroscope:false});
}
$$('.b-trace,.cell').forEach(el=>el.addEventListener('pointermove',e=>{ const r=el.getBoundingClientRect(); el.style.setProperty('--mx',e.clientX-r.left+'px'); el.style.setProperty('--my',e.clientY-r.top+'px'); }));


/* ---- enquiry forms: compose a message and hand it to WhatsApp or email ---- */
$$('form[data-enquiry]').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault(); const via=e.submitter?.value||'whatsapp', d=new FormData(f);
  const text=[f.dataset.enquiry,...[...d].filter(([,v])=>String(v).trim()).map(([k,v])=>k+': '+v)].join('\n');
  const url=via==='email' ? 'mailto:abhijain9873776693@gmail.com?subject='+encodeURIComponent(f.dataset.enquiry)+'&body='+encodeURIComponent(text) : 'https://wa.me/919873776693?text='+encodeURIComponent(text);
  $('[role=status]',f).textContent=via==='email'?'Your email app should open with the message filled in. Press send there.':'WhatsApp should open with the message filled in. Press send there.';
  if(via==='email') location.href=url; else open(url,'_blank','noopener');
}));
/* ---- proof gallery: filters and full-size view ---- */
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{ $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b)); $$('.shot').forEach(s=>s.hidden=b.dataset.filter!=='all'&&s.dataset.kind!==b.dataset.filter); ScrollTrigger.refresh(); }));
const box=$('#zoom'); if(box){ $$('.shot button').forEach(b=>b.addEventListener('click',()=>{ const i=$('img',b), t=$('img',box); t.src=i.src; t.alt=i.alt; box.showModal(); lenis?.stop(); })); box.addEventListener('close',()=>lenis?.start()); box.addEventListener('click',e=>e.target!==$('img',box)&&box.close()); }
/* the floating WhatsApp button steps aside where the page already shows one */
const wa=$('.wa'), last=$('#cta,#contact'); const waCheck=()=>wa?.classList.toggle('off',scrollY<innerHeight*.5||(last&&last.getBoundingClientRect().top<innerHeight*.75)); addEventListener('scroll',waCheck,{passive:true}); waCheck();
/* wide position chart: start at the page-one end on small screens */
$$('.scroll').forEach(x=>{ if($('svg',x)) x.scrollLeft=x.scrollWidth; });
/* late-loading images and opened answers change the page height */
$$('details').forEach(d=>d.addEventListener('toggle',()=>ScrollTrigger.refresh()));
