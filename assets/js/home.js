/* Abhishek Jain SEO. Home page: card deck, results dashboard, intro. Chart numbers live in the VIEWS block in index.html */
const ROLES=['SEO Executive','Real Estate Ranking Specialist','Home Automation SEO','AI Search and GEO','Local SEO and Google Maps','SEO for Manufacturers'];

/* ---- work: cards fly along Z towards you ---- */
const slots=$$('.slot'), idx=$$('#idx button'), N=slots.length;
function layDeck(p){
  const raw=p*(N-1), k=Math.min(N-1,Math.floor(raw)), pos=k+ease(clamp((raw-k-.28)/.44)), now=Math.round(pos);
  slots.forEach((s,i)=>{ const d=Math.max(-.7,i-pos);   // cards that have passed the camera stay parked just behind it
   
    gsap.set(s, d>=0
      ? { z:-d*210, y:-d*30, rotationX:0, rotationY:d*-1.5, opacity:clamp(1.0-Math.max(0,d-1.6)*.9)*(d>.5?.55+.45*clamp(1.5-d):1), zIndex:N-i }
      : { z:-d*620, y:-d*-50, rotationX:d*16, rotationY:d*-14, opacity:clamp(1+d*2.3), zIndex:N-i });
    s.style.pointerEvents = i===now?'auto':'none'; s.style.visibility = d<-.68||d>2.8?'hidden':'visible';
  });
  idx.forEach((b,i)=>b.setAttribute('aria-current',i===now));
}
const canPinWork = !REDUCED && innerHeight>=540;
if(canPinWork){
  layDeck(0);
  pins.work = ScrollTrigger.create({ trigger:'#work .stage', start:'top top', end:()=>'+='+innerHeight*(N-1)*.8, pin:true, anticipatePin:1, scrub:true, invalidateOnRefresh:true,
    onUpdate:s=>{ S.work=s.progress; layDeck(s.progress); } });
  idx.forEach((b,i)=>b.addEventListener('click',()=>scrollToY(pins.work.start+(pins.work.end-pins.work.start)*i/(N-1))));
} else $('#work').classList.add('flat');

/* ---- performance: scroll steps through the four charts ---- */
const tabs=$$('#tabs button'); let view=-1, chart=null, chartLive=false;
function setView(i,force){ if(i===view&&!force)return; view=i; tabs.forEach((b,j)=>b.setAttribute('aria-selected',j===i)); if(chartLive)drawChart(i); }
const mm=gsap.matchMedia();
mm.add('(min-width:960px) and (min-height:640px) and (prefers-reduced-motion:no-preference)',()=>{
  pins.results = ScrollTrigger.create({ trigger:'#results .stage', start:'top top', end:()=>'+='+innerHeight*3, pin:true, anticipatePin:1, invalidateOnRefresh:true,
    onUpdate:s=>{ S.results=s.progress; setView(Math.min(VIEWS.length-1,Math.floor(s.progress*VIEWS.length))); } });
  return ()=>{ delete pins.results; };
});
tabs.forEach((b,i)=>b.addEventListener('click',()=>{ const p=pins.results; p ? scrollToY(p.start+(p.end-p.start)*(i+.4)/VIEWS.length) : setView(i); }));
$('#tabs').addEventListener('keydown',e=>{ const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key]; if(!d)return; e.preventDefault(); const b=tabs[(view+d+VIEWS.length)%VIEWS.length]; b.focus({preventScroll:true}); b.click(); });

Chart.defaults.font.family='Inter, sans-serif'; Chart.defaults.font.size=14; Chart.defaults.color='#9db0bd';
const notes = { id:'notes', beforeDatasetsDraw(c){ if(VIEWS[view].kind!=='pos')return; const {ctx,chartArea:a,scales:{x}}=c, m=x.getPixelForValue(10); ctx.save();
    ctx.fillStyle='rgba(7,159,230,.07)';ctx.fillRect(a.left,a.top,m-a.left,a.bottom-a.top);ctx.fillStyle='rgba(12,184,124,.1)';ctx.fillRect(m,a.top,a.right-m,a.bottom-a.top); ctx.restore(); },
  afterDatasetsDraw(c){ const v=VIEWS[view],{ctx}=c; ctx.save(); ctx.font='700 '+(v.show.length>9?12:14)+'px "JetBrains Mono", monospace'; ctx.textBaseline='middle'; ctx.fillStyle='#f1f5f9';
    if(v.kind==='stack'){ const m=c.getDatasetMeta(c.data.datasets.length-1).data; ctx.textAlign='left'; m.forEach((b,i)=>ctx.fillText(v.show[i],b.x+10,b.y)); }
    else c.getDatasetMeta(0).data.forEach((b,i)=>{ const inside=v.kind==='pos'; ctx.textAlign=inside?'right':'left'; ctx.fillStyle=inside?'#02120e':'#f1f5f9'; ctx.fillText(v.show[i],inside?c.scales.x.getPixelForValue(v.data[i])-12:b.x+10,b.y); });
    ctx.restore(); } };
function drawChart(i){
  const v=VIEWS[i]; $('#cTitle').textContent=v.title; $('#cNote').textContent=v.note; chart?.destroy();
  const cv=$('#chart'); cv.setAttribute('aria-label', v.title+': '+v.labels.map((l,j)=>l+' '+v.show[j]).join(', '));
  const grad=c=>{ const a=c.chart.chartArea; if(!a)return '#06aeb0'; const g=c.chart.ctx.createLinearGradient(a.left,0,a.right,0); g.addColorStop(0,'#079fe6');g.addColorStop(.5,'#06aeb0');g.addColorStop(1,'#22cf90'); return g; };
  const grid={color:'rgba(157,176,189,.1)'}, tip={backgroundColor:'#0a1a2a',borderColor:'rgba(7,159,230,.5)',borderWidth:1,padding:12,titleColor:'#f1f5f9',bodyColor:'#d5e0e8',displayColors:false};
  const base={responsive:true,maintainAspectRatio:false,animation:REDUCED?false:{duration:900,easing:'easeOutQuart'},plugins:{legend:{display:false},tooltip:tip}};
  let cfg;
  if(v.kind==='stack') cfg={type:'bar',data:{labels:v.labels,datasets:v.sets.map(([label,data,color])=>({label,data,backgroundColor:color,borderRadius:3,barPercentage:.7,categoryPercentage:.9}))},
    options:{...base,indexAxis:'y',scales:{y:{stacked:true,grid:{display:false},ticks:{color:'#d5e0e8',font:{size:innerWidth<600?12:14}}},x:{stacked:true,max:v.max*(innerWidth<600?1.2:1),grid,ticks:{maxTicksLimit:5,includeBounds:false}}},plugins:{legend:{display:true,position:'bottom',labels:{usePointStyle:true,boxHeight:8,padding:14}},tooltip:tip}}};
  else { const pos=v.kind==='pos';
    cfg={type:'bar',data:{labels:v.labels,datasets:[{data:pos?v.data.map(d=>[20,d]):v.data,backgroundColor:grad,hoverBackgroundColor:'#4cc3f7',borderRadius:7,borderSkipped:false,barPercentage:.68,categoryPercentage:.9,minBarLength:4}]},
    options:{...base,indexAxis:'y',interaction:{mode:'index',axis:'y',intersect:false},scales:{y:{grid:{display:false},ticks:{color:'#d5e0e8',font:{size:innerWidth<600?12:14}}},x:pos?{reverse:true,min:1,max:20,grid,ticks:{stepSize:1,autoSkip:false,maxRotation:0,callback:t=>({1:'No. 1',5:'5',10:'Page 2 | Page 1',15:'15',20:'20'})[t]||''}}:{max:v.max*(innerWidth<600?1.28:1),grid,ticks:{maxTicksLimit:5,includeBounds:false}}},
      plugins:{legend:{display:false},tooltip:{...tip,callbacks:{label:c=>pos?'Average position '+v.show[c.dataIndex]:v.show[c.dataIndex]+' '+v.unit}}}}}; }
  cfg.plugins=[notes]; chart=new Chart(cv,cfg);
}
setView(0);
$('#cTitle').textContent=VIEWS[0].title; $('#cNote').textContent=VIEWS[0].note;
ScrollTrigger.create({ trigger:'#panel', start:'top 78%', once:true, onEnter:()=>{ chartLive=true; drawChart(view); } });

/* role ticker */
(function(){ const el=$('#type'); if(REDUCED)return; let r=0,n=ROLES[0].length,dir=-1,first=true;
  (function step(){ let wait=dir>0?55:28; if(dir<0&&n===ROLES[r].length){wait=first?3200:2000;first=false} n+=dir;
    setTimeout(()=>{ if(n<0){r=(r+1)%ROLES.length;n=0;dir=1} else if(n>ROLES[r].length){n=ROLES[r].length;dir=-1} el.textContent=ROLES[r].slice(0,n)||'\u200b'; step(); },wait); })(); })();

if(!REDUCED){
  gsap.to('#heroCopy',{yPercent:-28,opacity:0,ease:'none',scrollTrigger:{trigger:'#home',start:'20% top',end:'85% top',scrub:true}});
  gsap.from('#work .cols>div:last-child',{y:140,opacity:0,ease:'none',scrollTrigger:{trigger:'#work',start:'top 85%',end:'top 15%',scrub:true}});
  $$('.cell').forEach((c,i)=>gsap.from(c,{rotationX:-38,y:120,z:-260,opacity:0,transformOrigin:'50% 0%',ease:'none',clearProps:'transform',scrollTrigger:{trigger:c,start:'top 100%',end:'top 62%',scrub:.6}}));
}

function openSite(){
  const root=document.documentElement; if(root.classList.contains('ready'))return; root.classList.add('ready'); lenis?.start(); titles(); ScrollTrigger.refresh();
  if(REDUCED){ $('#loader').remove(); return; }
  const h=$('#home h1'), s=new SplitType(h,{types:'words,chars'});
  gsap.timeline({defaults:{ease:'power4.out'}})
    .to('#loader svg',{scale:7,opacity:0,duration:.8,ease:'power3.in'})
    .to('#loader',{opacity:0,duration:.35,onComplete:()=>$('#loader').remove()},'-=.3')
    .from(s.chars,{yPercent:90,rotationX:-80,opacity:0,transformOrigin:'50% 100%',duration:.9,stagger:.022,onComplete:()=>s.revert()},'-=.3')
    .from('#heroCopy>.role,#heroCopy>.lede,#heroCopy .acts>*',{y:24,opacity:0,duration:.8,stagger:.08,clearProps:'transform,opacity'},'-=.75');
}
