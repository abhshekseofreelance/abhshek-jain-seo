/* Abhishek Jain SEO: home page. Loader, results showcase, role line and hero parallax. */
const ROLES=[
  'Technical SEO',
  'On-page and off-page SEO',
  'Local SEO and Google Maps',
  'AEO and GEO for AI search',
  'B2B and e-commerce SEO'
];

/* ---- Results Dashboard: Native Sticky Scroll Sync + Click + Prev/Next ---- */
const tabs=$$('#tabs button');
const resTrack=$('#results .results-track');
const resStep=$('#resStep');
const resRailFill=$('#resRailFill');
const resPrev=$('#resPrev');
const resNext=$('#resNext');
let view=-1, chart=null, chartLive=false;

function isStickyMode(){
  return !REDUCED && window.innerWidth >= 1024 && window.innerHeight >= 650 && !!resTrack;
}

function setView(i,force){
  const idx = clamp(i, 0, VIEWS.length - 1);
  if(idx===view&&!force) return;
  view=idx;
  tabs.forEach((b,j)=>b.setAttribute('aria-selected',String(j===idx)));
  if(resStep) resStep.textContent = `0${idx+1} / 0${VIEWS.length}`;
  if(resRailFill && !isStickyMode()){
    resRailFill.style.transform=`scaleX(${((idx+1)/VIEWS.length).toFixed(3)})`;
  }
  if(chartLive) drawChart(idx);
  $$('.m-dots i').forEach((d,k)=>d.classList.toggle('on',k===idx));
  /* Keep active tab visible in horizontal pill bar on mobile */
  if(window.innerWidth < 960 && tabs[idx]){
    /* move only the tab strip, never the page */
    const strip=$('#tabs'), b=tabs[idx];
    strip.scrollTo({left:b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2, behavior:'smooth'});
  }
}

function jumpToView(i){
  const idx = (i + VIEWS.length) % VIEWS.length;
  if(isStickyMode()){
    const rect=resTrack.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const travel = Math.max(1, resTrack.offsetHeight - window.innerHeight);
    const targetP = (idx + 0.35) / VIEWS.length;
    setView(idx);
    scrollToY(trackTop + travel * targetP);
  } else {
    setView(idx);
  }
}

tabs.forEach((b,i)=>b.addEventListener('click',()=>jumpToView(i)));
resPrev?.addEventListener('click',()=>jumpToView(view - 1));
resNext?.addEventListener('click',()=>jumpToView(view + 1));

$('#tabs')?.addEventListener('keydown',e=>{
  const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];
  if(!d) return;
  e.preventDefault();
  const next=(view+d+VIEWS.length)%VIEWS.length;
  tabs[next]?.focus({preventScroll:true});
  jumpToView(next);
});

/* Native rAF Scroll Tracker for Sticky #results Track (60fps, Zero ScrollTrigger Pinning Bugs!) */
let resTick=false;
function syncResultsScroll(){
  resTick=false;
  if(!resTrack) return;
  if(!isStickyMode()){
    S.results = VIEWS.length > 1 ? view / (VIEWS.length - 1) : 0;
    return;
  }
  const rect = resTrack.getBoundingClientRect();
  const travel = Math.max(1, resTrack.offsetHeight - window.innerHeight);
  const p = clamp(-rect.top / travel);
  S.results = p;
  if(resRailFill) resRailFill.style.transform=`scaleX(${Math.max(0.06, p).toFixed(4)})`;

  /* Only update active tab while user is inside or passing through the sticky track */
  if(rect.top <= window.innerHeight * 0.15 && rect.bottom >= window.innerHeight * 0.4){
    const targetIdx = Math.min(VIEWS.length - 1, Math.floor(p * VIEWS.length));
    if(targetIdx !== view) setView(targetIdx);
  }
}
addEventListener('scroll',()=>{
  if(!resTick){ resTick=true; requestAnimationFrame(syncResultsScroll); }
},{passive:true});
addEventListener('resize',()=>{ requestAnimationFrame(syncResultsScroll); },{passive:true});

/* ---- Chart.js Configuration ---- */
if(window.Chart){
  Chart.defaults.font.family='Inter, sans-serif';
  Chart.defaults.font.size=13;
  Chart.defaults.color='#cbd7e3';
}
const notes = {
  id:'notes',
  beforeDatasetsDraw(c){
    if(VIEWS[view].kind!=='pos') return;
    const {ctx,chartArea:a,scales:{x}}=c, m=x.getPixelForValue(10);
    ctx.save();
    ctx.fillStyle='rgba(7,159,230,.08)'; ctx.fillRect(a.left,a.top,m-a.left,a.bottom-a.top);
    ctx.fillStyle='rgba(12,184,124,.12)'; ctx.fillRect(m,a.top,a.right-m,a.bottom-a.top);
    ctx.restore();
  },
  afterDatasetsDraw(c){
    const v=VIEWS[view], {ctx}=c;
    ctx.save();
    ctx.font='700 '+(v.show.length>9?11.5:13)+'px "JetBrains Mono", monospace';
    ctx.textBaseline='middle';
    ctx.fillStyle='#f8fafc';
    if(v.kind==='stack'){
      const m=c.getDatasetMeta(c.data.datasets.length-1).data;
      ctx.textAlign='left';
      m.forEach((b,i)=>ctx.fillText(v.show[i],b.x+10,b.y));
    } else {
      c.getDatasetMeta(0).data.forEach((b,i)=>{
        const inside=v.kind==='pos';
        ctx.textAlign=inside?'right':'left';
        ctx.fillStyle=inside?'#02120e':'#f8fafc';
        ctx.fillText(v.show[i],inside?c.scales.x.getPixelForValue(v.data[i])-12:b.x+10,b.y);
      });
    }
    ctx.restore();
  }
};

/* ---- Phones: the same data as a readable list. Label and value on one line, a full-width bar under it. ---- */
const PHONE=matchMedia('(max-width:760px)');
const HEAD=[['191.7K','clicks from Google Search across 12 websites'],['12 of 12','websites average inside Google\u2019s top 20'],['778.8K','impressions in AI search across 8 websites'],['9,954','calls, chats, directions and clicks from 7 profiles'],['240.8K','users across 15 Analytics properties']];
function phoneChart(i){
  const v=VIEWS[i], box=$('#mchart'); if(!box) return;
  const el=(t,c,x)=>{ const n=document.createElement(t); if(c) n.className=c; if(x!=null) n.textContent=x; return n; };
  const top=el('p','m-head'); top.append(el('b','',HEAD[i][0]),el('span','',HEAD[i][1]));
  const list=el('ol','m-list'), n=Math.min(6,v.labels.length);
  const totals=v.kind==='stack'?v.labels.map((_,k)=>v.sets.reduce((s,d)=>s+d[1][k],0)):v.data;
  const max=Math.max(...totals.slice(0,n));
  for(let k=0;k<n;k++){
    const li=el('li'), bar=el('i','m-bar');
    li.style.setProperty('--n',k);
    li.append(el('span','',v.labels[k]),el('b','',v.show[k]),bar);
    const part=(w,c)=>{ const s=el('u'); s.style.width=w.toFixed(2)+'%'; if(c) s.style.background=c; bar.append(s); };
    if(v.kind==='stack') v.sets.forEach(([,d,c])=>part(d[k]/max*100,c));
    else part(v.kind==='pos'?(21-v.data[k])/20*100:Math.max(1.5,v.data[k]/max*100));
    list.append(li);
  }
  $('#cNote').textContent=v.note.split(/[.,]/)[0];   /* values already carry their unit */
  box.replaceChildren(top);
  if(v.kind==='stack'){ const key=el('p','m-key'); v.sets.forEach(([t,,c])=>{ const s=el('span','',t); s.style.setProperty('--c',c); key.append(s); }); box.append(key); }
  box.append(list);
  if(v.kind==='pos') box.append(el('p','m-note','A longer bar means closer to position 1.'));
}
PHONE.addEventListener('change',()=>{ if(chartLive) drawChart(view); });

function drawChart(i){
  if(!window.Chart&&!PHONE.matches) return;
  const v=VIEWS[i];
  $('#cTitle').textContent=v.title;
  $('#cNote').textContent=v.note;
  if(PHONE.matches){ chart?.destroy(); chart=null; phoneChart(i); return; }
  chart?.destroy();
  const cv=$('#chart');
  if(!cv) return;
  cv.setAttribute('aria-label', v.title+': '+v.labels.map((l,j)=>l+' '+v.show[j]).join(', '));
  const grad=c=>{
    const a=c.chart.chartArea;
    if(!a) return '#06aeb0';
    const g=c.chart.ctx.createLinearGradient(a.left,0,a.right,0);
    g.addColorStop(0,'#079fe6'); g.addColorStop(.5,'#06aeb0'); g.addColorStop(1,'#22cf90');
    return g;
  };
  const grid={color:'rgba(148,163,184,.12)'};
  const tip={backgroundColor:'#0a1a2a',borderColor:'rgba(56,189,248,.45)',borderWidth:1,padding:12,titleColor:'#f8fafc',bodyColor:'#d5e0e8',displayColors:false};
  const base={responsive:true,maintainAspectRatio:false,animation:REDUCED?false:{duration:520,easing:'easeOutQuart'},plugins:{legend:{display:false},tooltip:tip}};
  let cfg;
  if(v.kind==='stack'){
    cfg={
      type:'bar',
      data:{labels:v.labels,datasets:v.sets.map(([label,data,color])=>({label,data,backgroundColor:color,borderRadius:3,barPercentage:.7,categoryPercentage:.9}))},
      options:{...base,indexAxis:'y',scales:{y:{stacked:true,grid:{display:false},ticks:{color:'#e2ebf3',font:{size:innerWidth<600?11.5:13}}},x:{stacked:true,max:v.max*(innerWidth<600?1.24:1.08),grid,ticks:{maxTicksLimit:5,includeBounds:false}}},plugins:{legend:{display:true,position:'bottom',labels:{usePointStyle:true,boxHeight:8,padding:12}},tooltip:tip}}
    };
  } else {
    const pos=v.kind==='pos';
    cfg={
      type:'bar',
      data:{labels:v.labels,datasets:[{data:pos?v.data.map(d=>[20,d]):v.data,backgroundColor:grad,hoverBackgroundColor:'#4cc3f7',borderRadius:7,borderSkipped:false,barPercentage:.68,categoryPercentage:.9,minBarLength:4}]},
      options:{...base,indexAxis:'y',interaction:{mode:'index',axis:'y',intersect:false},scales:{y:{grid:{display:false},ticks:{color:'#e2ebf3',font:{size:innerWidth<600?11:12.5}}},x:pos?{reverse:true,min:1,max:20,grid,ticks:{stepSize:1,autoSkip:false,maxRotation:0,callback:t=>({1:'No. 1',5:'5',10:'Page 2 | Page 1',15:'15',20:'20'})[t]||''}}:{max:v.max*(innerWidth<600?1.3:1.08),grid,ticks:{maxTicksLimit:5,includeBounds:false}}},plugins:{legend:{display:false},tooltip:{...tip,callbacks:{label:c=>pos?'Average position '+v.show[c.dataIndex]:v.show[c.dataIndex]+' '+v.unit}}}}
    };
  }
  cfg.plugins=[notes];
  chart=new Chart(cv,cfg);
}

/* Dots between the arrows, and swipe left or right on the panel */
{ const ctr=$('.panel-ctrls'), panel=$('#panel');
  if(ctr&&panel){
    const dots=document.createElement('span'); dots.className='m-dots'; dots.setAttribute('aria-hidden','true');
    VIEWS.forEach(()=>dots.append(document.createElement('i'))); ctr.insertBefore(dots,resNext);
    let x=0,y=0;
    panel.addEventListener('touchstart',e=>{ x=e.touches[0].clientX; y=e.touches[0].clientY; },{passive:true});
    panel.addEventListener('touchend',e=>{ if(!PHONE.matches) return; const dx=e.changedTouches[0].clientX-x, dy=e.changedTouches[0].clientY-y; if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6) jumpToView(view+(dx<0?1:-1)); },{passive:true});
  }
}
setView(0);
$('#cTitle').textContent=VIEWS[0].title;
$('#cNote').textContent=VIEWS[0].note;

/* Lazy-draw Chart.js when #results approaches viewport */
(function initChartObserver(){
  const panel=$('#panel');
  if(!panel) return;
  if(!('IntersectionObserver' in window)){ chartLive=true; drawChart(view); return; }
  const io=new IntersectionObserver((entries)=>{
    if(entries[0].isIntersecting){
      chartLive=true;
      drawChart(view);
      syncResultsScroll();
      io.disconnect();
    }
  },{rootMargin:'220px 0px'});
  io.observe(panel);
})();

/* ---- Role Typewriter ---- */
(function(){
  const el=$('#type');
  if(!el||REDUCED) return;
  let r=0, n=ROLES[0].length, dir=-1, first=true;
  const heroOn=()=>window.scrollY<window.innerHeight&&!document.hidden&&ROOT.classList.contains('hero-in');
  (function step(){
    if(!heroOn()){ setTimeout(step,600); return; }
    let wait=dir>0?52:26;
    if(dir<0&&n===ROLES[r].length){ wait=first?2800:1900; first=false; }
    n+=dir;
    setTimeout(()=>{
      if(n<0){ r=(r+1)%ROLES.length; n=0; dir=1; }
      else if(n>ROLES[r].length){ n=ROLES[r].length; dir=-1; }
      el.textContent=ROLES[r].slice(0,n)||'\u200b';
      step();
    },wait);
  })();
})();

/* ---- Smooth GPU Hero Parallax (Desktop Only) ---- */
if(!REDUCED && innerWidth > 760){
  const heroCopy=$('#heroCopy');
  let hTick=false;
  function updateHeroParallax(){
    hTick=false;
    if(!heroCopy) return;
    const vh=Math.max(1,window.innerHeight);
    const p=clamp(window.scrollY/(vh*0.85));
    heroCopy.style.transform=`translate3d(0,${(-p*46).toFixed(1)}px,0)`;
    heroCopy.style.opacity=String((1-p*0.88).toFixed(3));
  }
  addEventListener('scroll',()=>{
    if(!hTick && ROOT.classList.contains('hero-in')){
      hTick=true;
      requestAnimationFrame(updateHeroParallax);
    }
  },{passive:true});
}

/* ---- Loader: real progress, then the logo mark flies into the 3D lens ---- */
(function initLoader(){
  const loader=$('#loader');
  const begin=()=>{ titles(); };
  if(!loader){ ROOT.classList.remove('is-loading'); begin(); return; }

  const pct=$('#ldrPct'), fill=$('#ldrFill'), mark=$('#ldrMark');
  const MIN=1500, MAX=3600, t0=performance.now();
  const got={fonts:0,lib:0,scene:0};
  Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]).then(()=>{ got.fonts=1; });
  addEventListener('world:lib',()=>{ got.lib=1; },{once:true});
  addEventListener('world:ready',()=>{ got.scene=1; },{once:true});

  let shown=0, last=t0;
  requestAnimationFrame(function tick(now){
    if(ROOT.classList.contains('ready')){ begin(); return; }
    const age=now-t0, real=.25*got.fonts+.4*got.lib+.35*got.scene;
    const goal=Math.min(age/MIN, age>MAX?1:Math.max(real,Math.min(.9,age/MAX)));
    shown+=(goal-shown)*(1-Math.exp(-Math.min(50,now-last)/110)); last=now;
    if(goal>=1&&shown>.985) shown=1;
    fill.style.strokeDashoffset=(100-shown*100).toFixed(1);
    pct.textContent=Math.round(shown*100)+'%';
    if(shown<1){ requestAnimationFrame(tick); return; }
    setTimeout(open,140);
  });

  function open(){
    if(ROOT.classList.contains('ready')) return;
    ROOT.classList.add('ready');
    ROOT.classList.remove('is-loading');
    loader.classList.add('is-done');
    begin();
    dispatchEvent(new Event('site:open'));

    /* Fly the mark onto the 3D lens: same circle, same handle, so one becomes the other */
    const lens=S.lens&&S.lens(), box=mark.getBoundingClientRect(), k=box.width/392;
    const cx=box.left+196*k, cy=box.top+162*k;
    const ease='cubic-bezier(.62,.02,.2,1)';
    mark.style.transformOrigin=(196*k)+'px '+(162*k)+'px';
    const end=lens?`translate(${(lens.x-cx).toFixed(1)}px,${(lens.y-cy).toFixed(1)}px) scale(${(lens.r/(133*k)).toFixed(3)})`:'scale(1.5)';
    mark.animate([{transform:'none',opacity:1},{opacity:1,offset:.6},{transform:end,opacity:0}],{duration:1050,easing:ease,fill:'forwards'});
    $$('.d2,.f',mark).forEach(p=>p.animate([{opacity:1},{opacity:0}],{duration:420,delay:120,fill:'forwards',easing:'ease-out'}));

    if(window.gsap){
      gsap.fromTo('#heroCopy > *',{y:34,opacity:0},{y:0,opacity:1,duration:.95,stagger:.075,delay:.38,ease:'power3.out',clearProps:'transform,opacity',onStart:()=>ROOT.classList.add('hero-in')});
    } else ROOT.classList.add('hero-in');
    setTimeout(()=>loader.remove(),1100);
  }
})();
