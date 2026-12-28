/* Abhishek Jain SEO. The 3D world behind every page */
/* Scroll stages. Home: hero, work, services, results, contact. Inner pages: hero, content, closing call. */
const stages=(HOME?['work','services','results','contact']:['main','cta']).map((id,i)=>ScrollTrigger.create({trigger:'#'+id,start:'top 95%',end:'top 12%'}));
const svcST=HOME?ScrollTrigger.create({trigger:'#services',start:'top top',endTrigger:'#industries',end:'bottom bottom'}):{progress:0};
const workFlat=HOME?(canPinWork?null:ScrollTrigger.create({trigger:'#work',start:'top top',end:'bottom bottom'})):ScrollTrigger.create({trigger:'#main',start:'top top',end:'bottom bottom'});
const mouse={x:0,y:0,sx:0,sy:0};
addEventListener('pointermove',e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=e.clientY/innerHeight*2-1},{passive:true});
let renderWorld=()=>{};
function buildWorld(T){
  const small=innerWidth<760, COUNT=HOME?(small?1700:3600):(small?1000:2200), LAST=HOME?4:2, MZ=HOME?-125:-70;
  const renderer=new T.WebGLRenderer({canvas:$('#world'),antialias:!small,powerPreference:'high-performance'});
  renderer.setClearColor(0x050609,1);
  const scene=new T.Scene(); scene.fog=new T.Fog(0x050609,14,46);
  const cam=new T.PerspectiveCamera(45,1,.1,90);
  const BLUE=new T.Color('#079fe6'), TEAL=new T.Color('#06aeb0'), GREEN=new T.Color('#16cf8c');
  const brand=t=>t<.5?BLUE.clone().lerp(TEAL,t*2):TEAL.clone().lerp(GREEN,t*2-1);
  const rnd=(a=1,b=0)=>b+Math.random()*(a-b);

  /* ---- logo geometry, traced from the logo file (px to world units) ---- */
  const K=3.1/133, P=(x,y)=>[(x-196)*K,(162-y)*K];
  const paint=g=>{ const p=g.attributes.position,c=new Float32Array(p.count*3); for(let i=0;i<p.count;i++) brand(clamp((p.getX(i)+p.getY(i)+6)/12)).toArray(c,i*3); g.setAttribute('color',new T.BufferAttribute(c,3)); return g; };
  const mat=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.15,transparent:true});
  const shape=pts=>{ const s=new T.Shape(); pts.forEach((p,i)=>s[i?'lineTo':'moveTo'](...P(...p))); return s; };
  const ext=s=>paint(new T.ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelSize:.035,bevelThickness:.05,bevelSegments:2}).translate(0,0,-.21));
  function handle(m){ const g=new T.CapsuleGeometry(.46,1.55,6,18); const [ax,ay]=P(94,266),[bx,by]=P(28,330); g.rotateZ(-Math.PI/4); g.translate((ax+bx)/2,(ay+by)/2,0); return new T.Mesh(paint(g),m); }
  function ringMesh(m,gap){ const g=new T.TorusGeometry(3.1,.3,18,120,gap?Math.PI*2-.52:Math.PI*2); g.scale(1,1,.8); if(gap)g.rotateZ(.855); return new T.Mesh(paint(g),m); }

  /* ---- hero lens ---- */
  const lens=new T.Group(), lm=mat(); lens.add(ringMesh(lm,false),handle(lm)); scene.add(lens);
  /* ---- inner pages: the page's own icon, built as a solid 3D tube from its SVG paths ---- */
  const icon=new T.Group(), im=mat(), pts0=[]; if(!HOME){
    const lines=[]; $$('#icon3d *').forEach(el=>{ if(!el.getTotalLength)return; let len=0; try{len=el.getTotalLength()}catch(e){} const n=Math.max(2,Math.ceil(len/.45)); let run=[],px,py;
      for(let k=0;k<=n;k++){ const q=el.getPointAtLength(len*k/n); if(run.length&&Math.hypot(q.x-px,q.y-py)>1.1){lines.push(run);run=[]} run.push(new T.Vector3((q.x-12)*.186,(12-q.y)*.186,0)); px=q.x;py=q.y; } lines.push(run); });
    lines.forEach(l=>{ if(l.length<2||l[0].distanceTo(l[l.length-1])<.01&&l.length<4){ const s=new T.Mesh(paint(new T.SphereGeometry(.17,14,10).translate(l[0].x,l[0].y,0)),im); icon.add(s); return; }
      const shut=l[0].distanceTo(l[l.length-1])<.05; if(shut)l.pop(); icon.add(new T.Mesh(paint(new T.TubeGeometry(new T.CatmullRomCurve3(l,shut,'catmullrom',.05),Math.max(16,l.length*3),.135,10,shut)),im));
      if(!shut)[l[0],l[l.length-1]].forEach(p=>icon.add(new T.Mesh(paint(new T.SphereGeometry(.135,12,8).translate(p.x,p.y,0)),im))); l.forEach(p=>pts0.push(p)); });
    icon.traverse(m=>{ if(m.geometry){ const c=m.geometry.attributes.color,p=m.geometry.attributes.position; for(let i=0;i<c.count;i++) brand(clamp((p.getX(i)+p.getY(i)+3.6)/7.2)).toArray(c.array,i*3); } }); lens.add(icon); }
  const orbits=[4.15,4.75].map((r,i)=>{ const g=new T.BufferGeometry(),v=[]; for(let k=0;k<180;k++){const a=k/180*Math.PI*2,L=k%5?.0:.16;v.push(Math.cos(a)*r,Math.sin(a)*r,0,Math.cos(a+.035)*(r+L),Math.sin(a+.035)*(r+L),0)} g.setAttribute('position',new T.Float32BufferAttribute(v,3)); const m=new T.LineSegments(g,new T.LineBasicMaterial({color:i?0x0cb87c:0x079fe6,transparent:true,opacity:.6})); m.rotation.set(1.15+i*.35,i?.5:-.35,0); lens.add(m); return m; });

  /* ---- finale: the solid logo mark ---- */
  const mark=new T.Group(), mm2=mat(); mark.add(ringMesh(mm2,true),handle(mm2));
  mark.add(new T.Mesh(ext(shape([[78,202],[177,104],[222,150],[340,34],[362,56],[222,194],[177,146],[98,226]])),mm2));
  mark.add(new T.Mesh(ext(shape([[387,5],[307,25],[367,87]])),mm2));
  [[[122,230],[159,193],[159,252],[138,244]],[[176,173],[217,212],[217,262],[176,262]],[[235,204],[276,166],[276,224],[256,244],[235,254]]].forEach(s=>mark.add(new T.Mesh(ext(shape(s)),mm2)));
  scene.add(mark);

  scene.add(new T.HemisphereLight(0xcfeaff,0x04252a,1.7)); const key=new T.DirectionalLight(0xffffff,2.0); key.position.set(-3,5,7); scene.add(key,key.target); 

  /* ---- floating data rings along the route ---- */
  const hoops=[]; for(let i=0;i<14;i++){ const z=-9-i*7.6, tick=[],R=rnd(5.2,8.4),n=90; for(let k=0;k<n;k++){ if(k%15>11)continue; const a=k/n*6.283,b=(k+.8)/n*6.283; tick.push(Math.cos(a)*R,Math.sin(a)*R,0,Math.cos(b)*R,Math.sin(b)*R,0); if(k%6===0)tick.push(Math.cos(a)*R,Math.sin(a)*R,0,Math.cos(a)*(R+.4),Math.sin(a)*(R+.4),0);} const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(tick,3)); const h=new T.LineSegments(g,new T.LineBasicMaterial({color:brand(Math.random()),transparent:true,opacity:HOME?.62:.34})); h.position.set(rnd(1,-1),rnd(.7,-.7),z); h.rotation.set(rnd(.25,-.25),rnd(.25,-.25),0); h.userData.s=(i%2?1:-1)*rnd(.22,.08); scene.add(h); hoops.push(h); }

  /* ---- light strands spiralling down the data tunnel ---- */
  const strands=new T.Group(); for(let i=0;i<6;i++){ const pts=[]; for(let k=0;k<=40;k++){ const z=-3-k*1.5,a=i/6*6.283+z*.13; pts.push(new T.Vector3(Math.cos(a)*7.6,Math.sin(a)*5.2,z)); }
    const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts),160,.035,5), n=g.attributes.position.count, c=new Float32Array(n*3), col=brand(i/5); for(let k=0;k<n;k++)col.toArray(c,k*3); g.setAttribute('color',new T.BufferAttribute(c,3));
    strands.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:HOME?.34:.38}))); } scene.add(strands);

  /* ---- solid bars that rise behind the results dashboard ---- */
  const BARS=[2.6,3.8,3.3,5.4,6.6,8.2,10,12], tower=new T.Group();
  BARS.forEach((h,i)=>{ const b=new T.Group(), g=new T.BoxGeometry(1.5,h,1.5).translate(0,h/2,0), c=brand(i/7); b.add(new T.Mesh(g,new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.18,roughness:.5,transparent:true,opacity:.42}))); b.add(new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:c,transparent:true,opacity:.9}))); b.position.x=(i-3.5)*2.45; tower.add(b); }); scene.add(tower);

  /* ---- glass planes for the services stage ---- */
  const planes=new T.Group(); [[-7.5,2.6,-66,4.6,3],[7.6,3.2,-68,4.2,5],[-8.2,-2.6,-70,4,3.4],[8.3,-2.4,-65,3.4,2.6],[0,4.9,-72,7,2.6]].forEach(([x,y,z,w,h],i)=>{ const p=new T.Group(), g=new T.PlaneGeometry(w,h,6,4); p.add(new T.LineSegments(new T.WireframeGeometry(g),new T.LineBasicMaterial({color:i%2?0x0cb87c:0x079fe6,transparent:true,opacity:.28}))); p.add(new T.Mesh(g,new T.MeshBasicMaterial({color:0x07304a,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}))); p.position.set(x,y,z); p.userData={x,y,i}; planes.add(p); }); scene.add(planes);

  /* ---- five target shapes ---- */
  const A=[0,1,2,3,4].map(()=>new Float32Array(COUNT*3)), seed=new Float32Array(COUNT), size=new Float32Array(COUNT);
  const bars=BARS, HUB=small?80:130;
  const arrow=[[88,213],[177,122],[222,172],[352,43]].map(p=>P(...p));
  for(let i=0;i<COUNT;i++){ const j=i*3; seed[i]=Math.random(); size[i]=i<HUB?rnd(7.5,4.2):rnd(2.9,1.2);
    { const y=1-2*(i<HUB?(i+.5)/HUB:Math.random()),a=i<HUB?i*2.39996:rnd(6.283),r=i<HUB?2.45:2.45*(Math.random()<.72?1:Math.cbrt(Math.random())),q=Math.sqrt(1-y*y); A[0].set([Math.cos(a)*q*r,y*r,Math.sin(a)*q*r],j); }
    { const s=i%6,z=-rnd(62,8),a=s/6*6.283+z*.13+rnd(.22,-.22),r=rnd(7.2,5.4); A[1].set([Math.cos(a)*r*1.25,Math.sin(a)*r*.85,z],j); }
    { const c=72,x=i%c,y=Math.floor(i/c),R=Math.ceil(COUNT/c); A[2].set([(x/(c-1)-.5)*34,0,(y/R-.5)*30],j); }
    { const b=i%8,h=bars[b],w=1.7,f=Math.random(); let x=rnd(.5,-.5)*w,y=rnd(h),z=rnd(.5,-.5)*w; if(f<.3)y=Math.round(y/h*(h/.55|0))*.55; else if(f<.65)x=Math.sign(x)*w/2; else if(f<.9)z=Math.sign(z)*w/2; else y=h; A[3].set([(b-3.5)*2.45+x,y,z],j); }
    { const f=Math.random(); let x,y; if(f<.55){const a=rnd(6.283),r=rnd(4.9,3.6);x=Math.cos(a)*r;y=Math.sin(a)*r}else{const s=Math.random()*3|0,t=Math.random();x=mix(arrow[s][0],arrow[s+1][0],t)+rnd(.5,-.5);y=mix(arrow[s][1],arrow[s+1][1],t)+rnd(.5,-.5)} A[4].set([x,y,rnd(1.5,-1.5)],j); } }
  if(!HOME){ A[2]=A[4]; for(let i=0;i<COUNT;i++){ const j=i*3; if(i%3&&pts0.length){ const p=pts0[Math.random()*pts0.length|0]; A[0].set([p.x+rnd(.3,-.3),p.y+rnd(.3,-.3),rnd(.45,-.45)],j); size[i]=rnd(1.9,.8); } else { const a=rnd(6.283),q=rnd(2.75,1.9); A[0].set([Math.cos(a)*q,Math.sin(a)*q,rnd(1,-1)],j); size[i]=rnd(2.6,1); } } }

  const U={ uStage:{value:0},uTime:{value:0},uPx:{value:1},uRot:{value:0},uGrow:{value:0},uS:{value:1},uOff:{value:[0,0,0,0,0].map(()=>new T.Vector3())},uM:{value:1},uIn:{value:HOME?0:1} };
  const VERT=`attribute vec3 p1,p2,p3,p4;attribute float aSeed,aSize;uniform float uStage,uTime,uPx,uRot,uGrow,uS,uM,uIn;uniform vec3 uOff[5];varying float vT,vFade,vSeed;
    vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
    vec3 at(int k){ if(k==0) return ry(position,uIn>.5?uRot*.18:uRot)*uS+uOff[0]; if(k==1) return p1+uOff[1];
      if(k==2&&uIn>.5){ vec3 p=p2; p.xy+=.08*vec2(sin(uTime+aSeed*30.),cos(uTime*.8+aSeed*20.)); return p*uM+uOff[2]; }
      if(k==2){ vec3 p=p2; p.y+=sin(p.x*.38+uTime*.7)*.55+cos(p.z*.42+uTime*.5)*.5; return p+uOff[2]; }
      if(k==3){ vec3 p=p3; p.y*=uGrow; return p+uOff[3]; } vec3 p=p4; p.xy+=.08*vec2(sin(uTime+aSeed*30.),cos(uTime*.8+aSeed*20.)); return p*uM+uOff[4]; }
    void main(){ float s=clamp(uStage,0.,4.); int k=int(min(floor(s),uIn>.5?1.:3.)); float f=s-float(k); float e=smoothstep(aSeed*.35,aSeed*.35+.65,f);
      vec3 a=at(k),b=at(k+1),p=mix(a,b,e); float m=sin(e*3.14159); p.xy+=m*vec2(sin(aSeed*60.+f*5.),cos(aSeed*47.+f*4.))*1.7;
      vec3 la=k==0?position:k==1?p1*.6:k==2?p2*.35:p3; vec3 lb=k==0?p1*.6:k==1?p2*.35:k==2?p3:p4; vec3 l=mix(la,lb,e); vT=clamp((l.x+l.y)/8.+.5,0.,1.); vSeed=aSeed;
      vec4 mv=modelViewMatrix*vec4(p,1.); float d=-mv.z; vFade=smoothstep(.4,3.5,d)*(1.-smoothstep(20.,44.,d)); gl_Position=projectionMatrix*mv; gl_PointSize=min(aSize*uPx*15./max(d,.5),uPx*26.);`;
  const COL=`vec3 br(float t){vec3 a=vec3(.05,.64,.96),b=vec3(.05,.76,.78),c=vec3(.14,.88,.58);return t<.5?mix(a,b,t*2.):mix(b,c,t*2.-1.);}`;
  const geo=new T.BufferGeometry(); geo.setAttribute('position',new T.BufferAttribute(A[0],3)); [1,2,3,4].forEach(k=>geo.setAttribute('p'+k,new T.BufferAttribute(A[k],3))); geo.setAttribute('aSeed',new T.BufferAttribute(seed,1)); geo.setAttribute('aSize',new T.BufferAttribute(size,1));
  const cloud=new T.Points(geo,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:VERT+'}',
    fragmentShader:`varying float vT,vFade,vSeed;${COL} void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;if(r>1.)discard;float core=smoothstep(.62,.42,r),glow=pow(1.-r,2.)*.5;vec3 col=mix(br(vT),vec3(1.),core*(1.-r)*.55);gl_FragColor=vec4(col,(core*.85+glow)*vFade);}`})); cloud.frustumCulled=false; scene.add(cloud);

  /* ---- graph edges between the hubs, fading out as the graph dissolves ---- */
  const E=[]; for(let i=0;i<HUB;i++){ const d=[]; for(let k=0;k<HUB;k++)if(k!==i){const x=A[0][i*3]-A[0][k*3],y=A[0][i*3+1]-A[0][k*3+1],z=A[0][i*3+2]-A[0][k*3+2];d.push([x*x+y*y+z*z,k])} d.sort((a,b)=>a[0]-b[0]); d.slice(0,4).forEach(([,k])=>i<k&&E.push(i,k)); if(i%5===0)E.push(i,(i*37+11)%HUB); }
  const eg=new T.BufferGeometry(); Object.entries(geo.attributes).forEach(([n,a])=>eg.setAttribute(n,a)); eg.setIndex(E);
  if(HOME){ const edges=new T.LineSegments(eg,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:VERT+'}',fragmentShader:`varying float vT,vFade,vSeed;uniform float uStage;${COL} void main(){gl_FragColor=vec4(br(vT),.42*vFade*(1.-smoothstep(0.,.5,uStage)));}`})); edges.frustumCulled=false; scene.add(edges); }

  /* ---- ambient field for the whole route ---- */
  const dn=small?500:1100, dv=new Float32Array(dn*3); for(let i=0;i<dn;i++)dv.set([rnd(20,-20),rnd(12,-12),rnd(8,-136)],i*3);
  const dg=new T.BufferGeometry(); dg.setAttribute('position',new T.BufferAttribute(dv,3)); const dot=document.createElement('canvas'); dot.width=dot.height=32; const dx=dot.getContext('2d'),rg=dx.createRadialGradient(16,16,1,16,16,15); rg.addColorStop(0,'#fff');rg.addColorStop(.4,'rgba(255,255,255,.7)');rg.addColorStop(1,'rgba(255,255,255,0)'); dx.fillStyle=rg; dx.fillRect(0,0,32,32);
  const dust=new T.Points(dg,new T.PointsMaterial({map:new T.CanvasTexture(dot),color:0x6fc9dc,size:.11,transparent:true,opacity:.65,depthWrite:false})); scene.add(dust);

  /* ---- layout + camera ---- */
  let L={}; function resize(){ const w=document.documentElement.clientWidth,h=innerHeight,tall=w/h<.95; renderer.setPixelRatio(Math.min(devicePixelRatio,small?1.5:1.75)); renderer.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); U.uPx.value=renderer.getPixelRatio()*h/900;
    L=tall?{x:0,y:4.15,back:8,s:.55,my:2.1,ms:.64,tall:true}:{x:clamp((w/h)*2.15,2.3,4.1),y:-.05,back:0,s:clamp(w/h/1.6,.72,1)*.92,ms:clamp(w/h/1.6,.72,1)*.8};
    const o=U.uOff.value; o[0].set(L.x,L.y,0); o[2].set(0,-4.2,-68); o[3].set(tall?0:1,-5.8,-99); o[4].set(L.x,L.my??L.y,-125); if(!HOME)o[2].set(L.x,L.my??L.y,MZ); U.uS.value=L.s; U.uM.value=L.ms;
    tower.position.copy(o[3]); lens.position.copy(o[0]); lens.scale.setScalar(L.s); mark.position.copy(o[LAST]); mark.scale.setScalar(L.ms||L.s); }
  addEventListener('resize',resize); resize();

  let stage=0,work=0,res=0,t0=performance.now(),spin=0;
  renderWorld=(dt,snap)=>{ const time=(performance.now()-t0)/1000, q=snap||REDUCED?1:1-Math.exp(-dt*7);
    const target=stages.reduce((a,s)=>a+s.progress,0); stage+=(target-stage)*q; work+=((workFlat?workFlat.progress:S.work)-work)*q; res+=((HOME&&pins.results?S.results:clamp((stage-2.6)/.4))-res)*q;
    mouse.sx+=(mouse.x-mouse.sx)*q*.5; mouse.sy+=(mouse.y-mouse.sy)*q*.5; if(!REDUCED)spin+=dt*.12;
    const Z=HOME?[11+L.back,-8-work*34,-54-svcST.progress*4,-83+res*-1.5,-114+L.back]:[11+L.back,-8-work*30,MZ+11+L.back], k=Math.min(LAST-1,Math.floor(stage)), f=ease(stage-k);
    cam.position.z=mix(Z[k],Z[k+1],f); const bend=Math.sin(f*Math.PI);
    /* fly through the middle of the lens on the way out of the hero */
    if(L.tall){ const over=Math.max(0,scrollY-stages[LAST-1].end)/innerHeight*2*Math.tan(Math.PI/8)*19; mark.position.y=L.my+over; U.uOff.value[LAST].y=L.my+over; }
    cam.position.x=(k===0?bend*L.x:0)+mouse.sx*.55; cam.position.y=(k===0?bend*L.y:0)-mouse.sy*.4+(k===1?bend*1.2:0);
    cam.rotation.set(mouse.sy*-.03,mouse.sx*-.045,(HOME&&(k===1||k===2)?bend*.22:0)+(stage>.6&&stage<1.6?Math.sin(work*6.283)*.09:0));
    key.position.set(cam.position.x-3,5,cam.position.z+4); key.target.position.set(0,0,cam.position.z-12);
    U.uStage.value=stage; U.uTime.value=REDUCED?0:time; U.uRot.value=spin+stage*2.4+mouse.sx*.35; U.uGrow.value=.3+.7*ease(clamp((stage-2.35)/.65))*(.65+.35*res);
    lens.visible=stage<1.05; lens.rotation.set(mouse.sy*.22+Math.sin(time*.5)*.04,mouse.sx*.3+Math.sin(time*.4)*.07,-stage*.7); lm.opacity=1-ease(clamp((stage-.6)/.14)); orbits.forEach((o,i)=>{o.rotation.z=(i?-1:1)*(spin*1.6+stage*2);o.material.opacity=.6*(1-clamp(stage*1.8))});
    icon.rotation.y=Math.sin(time*.55)*.5+mouse.sx*.35; im.opacity=lm.opacity;
    const g=ease(clamp((stage-(HOME?3.3:1.3))/.7)); mark.visible=g>.001; mark.scale.setScalar((L.ms||L.s)*(.5+.5*g)); mm2.opacity=g; mark.rotation.set(mouse.sy*.2,(1-g)*-2.6+mouse.sx*.35+Math.sin(time*.5)*.12,0);
    strands.visible=stage>.3&&stage<(HOME?2.2:1.5); strands.rotation.z=(REDUCED?0:time*.05)+work*1.2; tower.visible=HOME&&stage>2.1&&stage<3.8; tower.children.forEach((b,i)=>b.scale.y=Math.max(.001,ease(clamp((stage-2.2)*1.5-i*.05))*(.7+.3*res)*(1-ease(clamp((stage-3.1)/.6)))));
    hoops.forEach(h=>h.rotation.z=h.userData.s*(time*(REDUCED?0:1)+stage*6));
    const pv=clamp(stage-1.1)*clamp(3-stage+.2); planes.visible=HOME&&pv>0; planes.children.forEach(p=>{const {x,y,i}=p.userData,e=ease(clamp(pv*1.4-i*.08));p.position.x=x*(2.2-1.2*e);p.position.y=y+Math.sin(time*.5+i)*.12;p.rotation.set((1-e)*1.6,(1-e)*(x>0?-1.4:1.4)+(x>0?-.35:x<0?.35:0),0)});
    dust.rotation.z=time*.006; renderer.render(scene,cam); };
  let last=performance.now(); gsap.ticker.add(()=>{ if(document.hidden)return; const n=performance.now(),dt=Math.min(.05,(n-last)/1000); last=n; renderWorld(dt); });
}
/* Load Three.js. Home waits for it behind the logo loader; inner pages show their text first and add the 3D when idle. */
const THREE_CDN='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js', THREE_LOCAL=new URL('../vendor/three-0.160.0/three.module.min.js',document.currentScript.src).href;
/* own copy first; the CDN is the backup, and is used when the files are opened straight from a folder */
const loadWorld=()=>(location.protocol==='file:'?import(THREE_CDN):import(THREE_LOCAL).catch(()=>import(THREE_CDN))).then(buildWorld).then(()=>ROOT.classList.add('live')).catch(err=>{ console.warn('3D scene unavailable, showing the page without it.',err); $('#world').style.background='radial-gradient(60% 60% at 75% 40%,#073049,#050609)'; ROOT.classList.add('live'); });
if(HOME){
  const fonts=Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]);
  Promise.all([fonts,Promise.race([loadWorld(),new Promise(r=>setTimeout(r,4000))]),new Promise(r=>setTimeout(r,REDUCED?0:1200))]).then(openSite);
} else {
  ROOT.classList.add('ready'); titles(); (window.requestIdleCallback||(f=>setTimeout(f,300)))(loadWorld,{timeout:1500});
}
addEventListener('load',()=>ScrollTrigger.refresh());
