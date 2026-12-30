/* Abhishek Jain SEO — Studio-Grade Animation, Zero-Glitch Header, Native Scroll, Direct Forms & 5s Popup */
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const ROOT = document.documentElement, HOME = document.body.dataset.page==='home';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);

/* Local folder / localhost clean-URL fallback */
if(location.protocol==='file:'||/^(localhost|127\.|192\.168\.)/.test(location.hostname)){
  const up=document.body.dataset.root||'';
  $$('a[href^="/"]:not([data-raw])').forEach(a=>{
    const [p,h]=a.getAttribute('href').split('#');
    a.setAttribute('href',up+(p==='/'?'index':p.slice(1))+'.html'+(h?'#'+h:''));
  });
}

const S = { work:0, results:0 };
const pins = {};
function scrollToY(y){
  window.scrollTo({ top: Math.max(0, y), behavior: REDUCED ? 'auto' : 'smooth' });
}
function goTo(id){
  const el=$('#'+id);
  if(!el) return;
  const navH = ($('.nav')?.offsetHeight || 72) + 8;
  scrollToY(el.getBoundingClientRect().top + window.scrollY - navH);
}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const id=a.getAttribute('href').slice(1);
  if(!id || !$('#'+id)) return;
  e.preventDefault();
  closeMenu();
  goTo(id);
  try{ history.replaceState(null,'','#'+id); }catch(_){}
}));
if(HOME) $$('[data-home]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  closeMenu();
  scrollToY(0);
}));

/* ---- Zero-Glitch Navigation, Hover-Intent Desktop Dropdowns & Animated Mobile Drawer ---- */
const nav=$('.nav'), burger=$('#burger');
function closeDropdowns(except){
  $$('.dd.show').forEach(d=>{
    if(d===except) return;
    d.classList.remove('show');
    $('button',d)?.setAttribute('aria-expanded','false');
  });
}
function closeMenu(){
  if(!nav||!burger) return;
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded','false');
  ROOT.classList.remove('menu-open');
  closeDropdowns();
}
if(burger&&nav){
  burger.addEventListener('click',()=>{
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',String(open));
    ROOT.classList.toggle('menu-open',open);
    if(open && window.gsap && !REDUCED){
      gsap.fromTo('#links > *',
        {y:14,opacity:0},
        {y:0,opacity:1,duration:.36,stagger:.045,ease:'power2.out',clearProps:'transform,opacity'}
      );
    }
  });
}

/* Smooth hover-intent dropdowns on desktop (> 1080px) + tap accordion on mobile (<= 1080px) */
$$('.dd').forEach(d=>{
  const btn=$('button',d);
  let closeT=0;

  d.addEventListener('pointerenter',()=>{
    if(window.innerWidth <= 1080) return;
    clearTimeout(closeT);
    closeDropdowns(d);
    d.classList.add('show');
    btn?.setAttribute('aria-expanded','true');
  });
  d.addEventListener('pointerleave',()=>{
    if(window.innerWidth <= 1080) return;
    clearTimeout(closeT);
    closeT=setTimeout(()=>{
      d.classList.remove('show');
      btn?.setAttribute('aria-expanded','false');
    },160);
  });

  btn?.addEventListener('click',e=>{
    e.preventDefault();
    e.stopPropagation();
    const willOpen = !d.classList.contains('show');
    closeDropdowns(willOpen ? d : null);
    d.classList.toggle('show', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
  });
});

/* Close dropdowns / mobile drawer cleanly on outside tap or Escape */
document.addEventListener('click',e=>{
  if(!e.target.closest('.dd')) closeDropdowns();
  if(nav?.classList.contains('open') && !e.target.closest('.nav')) closeMenu();
});
addEventListener('keydown',e=>{
  if(e.key==='Escape'){ closeMenu(); closeDropdowns(); }
});
addEventListener('resize',()=>{
  if(window.innerWidth > 1080 && nav?.classList.contains('open')) closeMenu();
},{passive:true});

let navOn=false;
function syncNav(){
  const next = window.scrollY > 28;
  if(next !== navOn){
    navOn = next;
    nav?.classList.toggle('on', next);
  }
}
addEventListener('scroll',syncNav,{passive:true});
syncNav();

/* ---- Sleek Top Reading Progress Bar (All 78 Pages, GPU scaleX) ---- */
(function initScrollMeter(){
  const bar=document.createElement('div');
  bar.className='scroll-meter';
  bar.setAttribute('aria-hidden','true');
  bar.innerHTML='<span></span>';
  document.body.appendChild(bar);
  const fill=bar.firstElementChild;
  let sTick=false;
  function paintBar(){
    sTick=false;
    const max=Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p=clamp(window.scrollY / max);
    fill.style.transform=`scaleX(${p.toFixed(4)})`;
    const cue=$('.scroll-cue');
    if(cue) cue.classList.toggle('hide', window.scrollY > 85);
  }
  addEventListener('scroll',()=>{
    if(!sTick){ sTick=true; requestAnimationFrame(paintBar); }
  },{passive:true});
  paintBar();
})();

/* ---- Digit Scramble ONLY for KPI Counters (Never mutates nav link widths!) ---- */
function scrambleDigits(el,final,ms){
  if(REDUCED){ el.textContent=final; return; }
  cancelAnimationFrame(el._r);
  const t0=performance.now(), chars=[...final];
  (function f(t){
    const p=clamp((t-t0)/ms), done=Math.floor(p*(chars.length+1));
    el.textContent=chars.map((c,i)=>i<done||!/\d/.test(c)?c:(Math.random()*10|0)).join('');
    if(p<1) el._r=requestAnimationFrame(f);
    else el.textContent=final;
  })(t0);
}

/* ---- Rich Choreographed GSAP Scroll Animations (Headings, Cards, Lists, Proofs) ---- */
function titles(){
  const revealHeadings = $$('[data-split], .sec h2:not([data-split]), .rev-pill, .perf-eyebrow');
  const revealGroups = $$('.rev-grid, .bento, .inds, .kpis, .grid, .flow4, .faq, .sums');
  const revealSingles = $$('.proof, .answer, .tbox, form[data-enquiry], .social-pills');

  if(REDUCED || !('IntersectionObserver' in window)){
    return;
  }

  const vh = window.innerHeight || 800;

  /* 1. Headings: Crisp GSAP blur-clear upward rise */
  const headIO = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(!en.isIntersecting) return;
      const el=en.target;
      headIO.unobserve(el);
      if(window.gsap){
        gsap.to(el,{
          y:0, opacity:1, filter:'blur(0px)',
          duration:.75, ease:'power3.out',
          clearProps:'transform,opacity,filter'
        });
      } else {
        el.style.opacity='1'; el.style.transform='none'; el.style.filter='none';
      }
    });
  },{rootMargin:'0px 0px -6% 0px', threshold:0.05});

  revealHeadings.forEach(el=>{
    if(el.dataset.animInit) return;
    el.dataset.animInit='1';
    if(el.getBoundingClientRect().top < vh * 0.92) return;
    if(window.gsap) gsap.set(el,{y:24,opacity:0,filter:'blur(5px)'});
    headIO.observe(el);
  });

  /* 2. Grid / List Groups: Choreographed GSAP Cascade */
  const groupIO = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(!en.isIntersecting) return;
      const grp=en.target;
      groupIO.unobserve(grp);
      const kids=[...grp.children].filter(c=>c.offsetParent!==null);
      if(window.gsap && kids.length){
        gsap.to(kids,{
          y:0, opacity:1, scale:1,
          duration:.65, stagger:.055, ease:'power3.out',
          clearProps:'transform,opacity'
        });
      } else {
        kids.forEach(k=>{ k.style.opacity='1'; k.style.transform='none'; });
      }
    });
  },{rootMargin:'0px 0px -4% 0px', threshold:0.04});

  revealGroups.forEach(grp=>{
    if(grp.dataset.animInit) return;
    grp.dataset.animInit='1';
    if(grp.getBoundingClientRect().top < vh * 0.94) return;
    const kids=[...grp.children];
    if(window.gsap && kids.length){
      gsap.set(kids,{y:26,opacity:0,scale:.975});
      groupIO.observe(grp);
    }
  });

  /* 3. Single Showcase Blocks (Proofs, Tables, Forms) */
  const singleIO = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(!en.isIntersecting) return;
      const el=en.target;
      singleIO.unobserve(el);
      if(window.gsap){
        gsap.to(el,{y:0,opacity:1,duration:.7,ease:'power3.out',clearProps:'transform,opacity'});
      }
    });
  },{rootMargin:'0px 0px -5% 0px', threshold:0.05});

  revealSingles.forEach(el=>{
    if(el.dataset.animInit || el.closest('.lead-modal')) return;
    el.dataset.animInit='1';
    if(el.getBoundingClientRect().top < vh * 0.94) return;
    if(window.gsap){
      gsap.set(el,{y:24,opacity:0});
      singleIO.observe(el);
    }
  });

  /* Failsafe sweep so rapid scrolling never leaves an element invisible */
  let sweepT=0;
  function sweepMissed(){
    const h = window.innerHeight || 800;
    $$('[data-anim-init]').forEach(node=>{
      const r=node.getBoundingClientRect();
      if(r.top < h * 1.05){
        if(node.matches('.rev-grid,.bento,.inds,.kpis,.grid,.flow4,.faq,.sums')){
          [...node.children].forEach(k=>{
            if(parseFloat(getComputedStyle(k).opacity) < 0.2 && window.gsap){
              gsap.to(k,{y:0,opacity:1,scale:1,duration:.45,clearProps:'transform,opacity'});
            }
          });
        } else if(parseFloat(getComputedStyle(node).opacity) < 0.2 && window.gsap){
          gsap.to(node,{y:0,opacity:1,filter:'blur(0px)',duration:.45,clearProps:'transform,opacity,filter'});
        }
      }
    });
  }
  addEventListener('scroll',()=>{ clearTimeout(sweepT); sweepT=setTimeout(sweepMissed,200); },{passive:true});
}

/* KPI Counters via IntersectionObserver */
(function initKpis(){
  const kpis=$$('[data-kpi]');
  if(!kpis.length || REDUCED || !('IntersectionObserver' in window)) return;
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const b=en.target;
        b.setAttribute('aria-label',b.dataset.kpi);
        scrambleDigits(b,b.dataset.kpi,1050);
        io.unobserve(b);
      }
    });
  },{threshold:0.2});
  kpis.forEach(b=>io.observe(b));
})();

/* ---- GSAP Custom Cursor + Magnetic Buttons + VanillaTilt 3D Cards ---- */
if(FINE&&!REDUCED){
  const dotEl=$('#dot'), ringEl=$('#ring');
  if(dotEl&&ringEl&&window.gsap){
    ROOT.classList.add('has-cursor');
    const dx=gsap.quickTo('#dot','x',{duration:.08,ease:'power3'});
    const dy=gsap.quickTo('#dot','y',{duration:.08,ease:'power3'});
    const rx=gsap.quickTo('#ring','x',{duration:.3,ease:'power3'});
    const ry=gsap.quickTo('#ring','y',{duration:.3,ease:'power3'});
    let moved=false, curScale=1;
    addEventListener('pointermove',e=>{
      if(!moved){ moved=true; ROOT.classList.add('moved'); }
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
    },{passive:true});
    document.addEventListener('pointerover',e=>{
      const useNative=!!e.target.closest('input,textarea,select,.lead-modal,dialog');
      ROOT.classList.toggle('native-cur',useNative);
      if(!useNative){
        const nextScale=e.target.closest('a,button,summary')?1.48:1;
        if(nextScale!==curScale){
          curScale=nextScale;
          gsap.to('#ring',{scale:nextScale,duration:.25,overwrite:'auto'});
        }
      }
    },{passive:true});
  }

  /* Smooth GSAP per-button magnetic interaction */
  if(window.gsap){
    $$('[data-magnetic]').forEach(b=>{
      const s=b.firstElementChild;
      const ax=gsap.quickTo(b,'x',{duration:.38,ease:'power3'});
      const ay=gsap.quickTo(b,'y',{duration:.38,ease:'power3'});
      const sx=s?gsap.quickTo(s,'x',{duration:.38,ease:'power3'}):null;
      const sy=s?gsap.quickTo(s,'y',{duration:.38,ease:'power3'}):null;
      b.addEventListener('pointermove',e=>{
        const r=b.getBoundingClientRect();
        const X=e.clientX-(r.left+r.width/2), Y=e.clientY-(r.top+r.height/2);
        ax(X*.22); ay(Y*.26);
        sx?.(X*.09); sy?.(Y*.11);
      },{passive:true});
      b.addEventListener('pointerleave',()=>{ ax(0); ay(0); sx?.(0); sy?.(0); });
    });
  }

  /* Interactive 3D tilt & specular glare on cards and service illustrations */
  if(window.VanillaTilt){
    const tiltCards=$$('[data-tilt-card]');
    if(tiltCards.length) VanillaTilt.init(tiltCards,{max:6,speed:650,glare:true,'max-glare':.14,scale:1.015,gyroscope:false});
    const pics=$$('.cell .pic');
    if(pics.length) VanillaTilt.init(pics,{max:11,speed:550,scale:1.04,gyroscope:false});
  }

  /* Spotlight tracking on interactive cards & bordered trace buttons */
  $$('.b-trace,.cell,.rev-card,.kpi,.inds a,.box').forEach(el=>el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect();
    el.style.setProperty('--mx',(e.clientX-r.left)+'px');
    el.style.setProperty('--my',(e.clientY-r.top)+'px');
  },{passive:true}));
}

/* ---- Enquiry Forms: Direct Background Email via FormSubmit AJAX ---- */
function bindEnquiryForm(f, onSuccess){
  if(!f || f.dataset.bound) return;
  f.dataset.bound='1';
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!f.reportValidity()) return;
    const honey=f.querySelector('input[name="_honey"]');
    if(honey&&honey.value.trim()) return;
    const btn=f.querySelector('button[type="submit"]'), status=$('[role=status]',f);
    const prevHtml=btn?btn.innerHTML:'';
    if(btn){ btn.disabled=true; btn.classList.add('is-loading'); btn.textContent='Sending Enquiry...'; }
    if(status){ status.className='form-status full loading'; status.textContent='Sending your enquiry directly to Abhishek Jain...'; }

    const d=new FormData(f), fields={};
    for(const [k,v] of d){ if(k!=='_honey'&&String(v).trim()) fields[k]=String(v).trim(); }
    try{
      const res=await fetch('https://formsubmit.co/ajax/abhijain9873776693@gmail.com',{
        method:'POST',
        headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({
          _subject:(f.dataset.enquiry||'Website SEO Enquiry')+(fields.Name?' — '+fields.Name:''),
          _template:'table',
          _captcha:'false',
          ...(fields.Email?{_replyto:fields.Email}:{}),
          ...fields,
          'Submitted From':location.href
        })
      });
      const data=await res.json().catch(()=>({}));
      if(!res.ok||data.success==='false'||data.success===false) throw new Error(data.message||'Failed');
      f.reset();
      try{ localStorage.setItem('ajseo_popup_submitted','1'); }catch(_){}
      if(status){ status.className='form-status full success'; status.textContent='Enquiry sent! Abhishek has received your details and will reply within 24 hours.'; }
      if(typeof onSuccess==='function') onSuccess();
    }catch(err){
      if(status){ status.className='form-status full error'; status.innerHTML='Could not send right now. Please try again or call <a href="tel:+919873776693" style="text-decoration:underline">+91 98737 76693</a>.'; }
    }finally{
      if(btn){ btn.disabled=false; btn.classList.remove('is-loading'); btn.innerHTML=prevHtml; }
    }
  });
}
$$('form[data-enquiry]').forEach(f=>bindEnquiryForm(f));

/* ---- 5-Second Non-Intrusive Audit Popup Modal (Once Per Session) ---- */
(function initTimedPopup(){
  const path=(location.pathname||'').toLowerCase();
  const skipPage=/\/(contact|free-seo-audit|privacy-policy)(\.html)?$/.test(path);
  let alreadySeen=false, alreadySubmitted=false;
  try{
    alreadySeen=sessionStorage.getItem('ajseo_popup_seen')==='1';
    alreadySubmitted=localStorage.getItem('ajseo_popup_submitted')==='1';
  }catch(_){}
  if(skipPage||alreadySeen||alreadySubmitted) return;

  const wrap=document.createElement('div');
  wrap.id='auditPopup';
  wrap.className='lead-modal';
  wrap.setAttribute('role','dialog');
  wrap.setAttribute('aria-modal','true');
  wrap.setAttribute('aria-labelledby','leadModalTitle');
  wrap.setAttribute('aria-hidden','true');
  wrap.innerHTML=`
    <div class="lead-backdrop" data-close-popup></div>
    <div class="lead-dialog" role="document">
      <button type="button" class="lead-close" data-close-popup aria-label="Close popup">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
      <div class="lead-head">
        <span class="lead-badge"><i aria-hidden="true"></i>Free 15-Minute Website Audit</span>
        <h2 id="leadModalTitle">See What&rsquo;s Holding Your Google Rankings Back</h2>
        <p>Share your website URL &mdash; I&rsquo;ll inspect it manually and email back your top 3 ranking fixes within 24 hours.</p>
      </div>
      <form class="lead-form" data-enquiry="5-Second Popup SEO Audit Request" novalidate>
        <input type="text" name="_honey" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label>Your name *<input name="Name" autocomplete="name" placeholder="e.g., Rahul Sharma" required></label>
        <label>Email address *<input name="Email" type="email" autocomplete="email" placeholder="you@company.com" required></label>
        <label>Phone number<input name="Phone" type="tel" autocomplete="tel" placeholder="+91 98XXX XXXXX"></label>
        <label>Website or Google Profile *<input name="Website" inputmode="url" placeholder="https://yourwebsite.com" required></label>
        <label class="full">Primary SEO goal
          <select name="Goal">
            <option value="">Select your main priority (Optional)</option>
            <option>More calls from Google Maps</option>
            <option>More enquiries from the website</option>
            <option>More online store sales</option>
            <option>Show up in AI Overviews &amp; ChatGPT</option>
            <option>Recover lost rankings or traffic</option>
            <option>White-label SEO for my agency</option>
          </select>
        </label>
        <div class="full lead-actions">
          <button type="submit" class="btn b-mag" style="width:100%"><span>Get My Free Website Audit <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg></span></button>
          <p class="lead-note">Sent directly to Abhishek Jain &middot; Zero spam &middot; 100% manual review</p>
        </div>
        <p role="status" class="form-status full" aria-live="polite"></p>
      </form>
    </div>`;
  document.body.appendChild(wrap);

  let isOpen=false, prevFocus=null;
  function openPopup(){
    if(isOpen) return;
    if($('#loader')) { setTimeout(openPopup, 700); return; }
    const zoom=$('#zoom');
    if(zoom&&zoom.open) return;
    if(nav&&nav.classList.contains('open')) return;
    isOpen=true;
    prevFocus=document.activeElement;
    wrap.classList.add('open');
    wrap.setAttribute('aria-hidden','false');
    ROOT.classList.add('modal-open');
    document.body.classList.add('modal-open');
    try{ sessionStorage.setItem('ajseo_popup_seen','1'); }catch(_){}
    setTimeout(()=>{ $('input[name="Name"]',wrap)?.focus(); },120);
  }
  function closePopup(){
    if(!isOpen) return;
    isOpen=false;
    wrap.classList.remove('open');
    wrap.setAttribute('aria-hidden','true');
    ROOT.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
    try{ prevFocus?.focus?.(); }catch(_){}
  }

  $$('[data-close-popup]',wrap).forEach(el=>el.addEventListener('click',closePopup));
  addEventListener('keydown',e=>{ if(e.key==='Escape'&&isOpen) closePopup(); });

  const popupForm=$('form[data-enquiry]',wrap);
  bindEnquiryForm(popupForm,()=>{ setTimeout(closePopup,3400); });

  setTimeout(openPopup,5000);
})();

/* Dynamic copyright year */
$$('[data-year]').forEach(el=>{ el.textContent=String(Math.max(2026,new Date().getFullYear())); });

/* Proof gallery filters & full-size modal */
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $$('.shot').forEach(s=>s.hidden=b.dataset.filter!=='all'&&s.dataset.kind!==b.dataset.filter);
}));
const box=$('#zoom');
if(box){
  $$('.shot button').forEach(b=>b.addEventListener('click',()=>{
    const i=$('img',b), t=$('img',box);
    t.src=i.src; t.alt=i.alt;
    box.showModal();
    ROOT.classList.add('modal-open');
    document.body.classList.add('modal-open');
  }));
  box.addEventListener('close',()=>{ ROOT.classList.remove('modal-open'); document.body.classList.remove('modal-open'); });
  box.addEventListener('click',e=>e.target!==$('img',box)&&box.close());
}

/* Wide position chart: start at the page-one end on small screens */
$$('.scroll').forEach(x=>{ if($('svg',x)) x.scrollLeft=x.scrollWidth; });
