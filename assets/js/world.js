/* Abhishek Jain SEO: the 3D scene. It follows native scroll and adapts its resolution to the device. */
const mouse={x:0,y:0,sx:0,sy:0};
if(FINE&&!REDUCED){
  addEventListener('pointermove',e=>{
    mouse.x=e.clientX/innerWidth*2-1;
    mouse.y=e.clientY/innerHeight*2-1;
  },{passive:true});
}

/* Cached section offsets -> smooth 5-stage progress with zero ScrollTrigger reflow/pinning jitter */
const stageIds = HOME ? ['reviews','services','results','contact'] : ['main','cta'];
let stageBounds = [];
let svcBounds = {start:0, end:1};
let workBounds = {start:0, end:1};

function measureStages(){
  const vh = Math.max(1, window.innerHeight);
  const sy = window.scrollY;
  stageBounds = stageIds.map(id=>{
    const el = $('#'+id);
    if(!el) return {start:0, end:1};
    const top = el.getBoundingClientRect().top + sy;
    /* Never start before the visitor scrolls, or short pages open halfway through the camera move */
    const start = Math.max(24, top - vh * 0.92);
    return { start, end: Math.max(start + vh * 0.6, top - vh * 0.12) };
  });
  if(HOME){
    const sEl=$('#services'), iEl=$('#industries'), rEl=$('#reviews');
    if(sEl&&iEl){
      const sTop=sEl.getBoundingClientRect().top+sy;
      const iBot=iEl.getBoundingClientRect().bottom+sy;
      svcBounds={start:sTop, end:Math.max(sTop+1, iBot-vh)};
    }
    if(rEl){
      const rTop=rEl.getBoundingClientRect().top+sy;
      const rBot=rEl.getBoundingClientRect().bottom+sy;
      workBounds={start:rTop, end:Math.max(rTop+1, rBot-vh)};
    }
  } else {
    const mEl=$('#main');
    if(mEl){
      const mTop=mEl.getBoundingClientRect().top+sy;
      const mBot=mEl.getBoundingClientRect().bottom+sy;
      workBounds={start:mTop, end:Math.max(mTop+1, mBot-vh)};
    }
  }
}

function spanProgress(b, sy){
  const len = Math.max(1, b.end - b.start);
  return clamp((sy - b.start) / len);
}

function buildWorld(T){
  const canvas = $('#world');
  if(!canvas) return;
  const small = innerWidth < 760;
  const COUNT = HOME ? (small ? 1200 : 2600) : (small ? 800 : 1600);
  const LAST = HOME ? 4 : 2;
  const MZ = HOME ? -125 : -70;

  let renderer;
  try{
    renderer = new T.WebGLRenderer({canvas, antialias:!small, powerPreference:'high-performance'});
  }catch(_){
    canvas.style.background='radial-gradient(60% 60% at 75% 40%,#073049,#050810)';
    ROOT.classList.add('live'); dispatchEvent(new Event('world:ready'));
    return;
  }
  renderer.setClearColor(0x050810, 1);

  const scene = new T.Scene();
  scene.fog = new T.Fog(0x050810, 14, 48);
  const cam = new T.PerspectiveCamera(45, 1, .1, 90);
  const BLUE=new T.Color('#079fe6'), TEAL=new T.Color('#06aeb0'), GREEN=new T.Color('#16cf8c');
  const brand=t=>t<.5?BLUE.clone().lerp(TEAL,t*2):TEAL.clone().lerp(GREEN,t*2-1);
  const rnd=(a=1,b=0)=>b+Math.random()*(a-b);

  /* Studio lighting: soft boxes baked once into a small reflection map, so the logo
     and every solid object catches moving highlights like polished metal */
  {
    const st=new T.Scene(); st.background=new T.Color(0x07121d);
    [[0xe6f6ff,4,-4,7.5,4,7,2.4],[0x2bb6ff,5,-8,0,3,3,8],[0x2be0a0,5,8,1,2,3,8],[0xbfeaff,2,3,-7,5,6,1],[0x0b4a66,2,0,0,-9,14,9]].forEach(([c,k,x,y,z,a,b])=>{
      const m=new T.Mesh(new T.PlaneGeometry(a,b),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));
      m.position.set(x,y,z); m.lookAt(0,0,0); st.add(m);
    });
    const pm=new T.PMREMGenerator(renderer);
    scene.environment=pm.fromScene(st,.035).texture; pm.dispose();
    st.traverse(o=>{ if(o.isMesh){ o.geometry.dispose(); o.material.dispose(); } });
  }

  /* ---- Logo Geometry (Exact Abhishek Jain SEO Magnifying-Glass Mark) ---- */
  const K=3.1/133, P=(x,y)=>[(x-196)*K,(162-y)*K];
  const paint=g=>{ const p=g.attributes.position,c=new Float32Array(p.count*3); for(let i=0;i<p.count;i++) brand(clamp((p.getX(i)+p.getY(i)+6)/12)).toArray(c,i*3); g.setAttribute('color',new T.BufferAttribute(c,3)); return g; };
  const mat=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.26,metalness:.38,envMapIntensity:1.3,transparent:true});
  const shape=pts=>{ const s=new T.Shape(); pts.forEach((p,i)=>s[i?'lineTo':'moveTo'](...P(...p))); return s; };
  const ext=s=>paint(new T.ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelSize:.032,bevelThickness:.045,bevelSegments:2}).translate(0,0,-.21));
  function handle(m){ const g=new T.CapsuleGeometry(.46,1.55,5,14); const [ax,ay]=P(94,266),[bx,by]=P(28,330); g.rotateZ(-Math.PI/4); g.translate((ax+bx)/2,(ay+by)/2,0); return new T.Mesh(paint(g),m); }
  function ringMesh(m,gap){ const g=new T.TorusGeometry(3.1,.3,14,88,gap?Math.PI*2-.52:Math.PI*2); g.scale(1,1,.8); if(gap)g.rotateZ(.855); return new T.Mesh(paint(g),m); }

  /* ---- Stage 0: Hero Lens + Inner-Page 3D Icon + Orbit Rings ---- */
  const lens=new T.Group(), lm=mat();
  /* The parts inside the ring, shared by the hero and the closing logo */
  function logoParts(group,m){
    group.add(new T.Mesh(ext(shape([[78,202],[177,104],[222,150],[340,34],[362,56],[222,194],[177,146],[98,226]])),m));
    group.add(new T.Mesh(ext(shape([[387,5],[307,25],[367,87]])),m));
    [[[122,230],[159,193],[159,252],[138,244]],[[176,173],[217,212],[217,262],[176,262]],[[235,204],[276,166],[276,224],[256,244],[235,254]]].forEach(s=>group.add(new T.Mesh(ext(shape(s)),m)));
  }
  lens.add(ringMesh(lm,HOME), handle(lm));
  const sats=[], sm=[];
  if(HOME){
    const inner=new T.Group(); logoParts(inner,lm); inner.position.z=.55; inner.scale.setScalar(.985); lens.add(inner);
    /* Glass in the magnifier */
    const gm=new T.MeshStandardMaterial({color:0x8fdcff,roughness:.06,metalness:.1,envMapIntensity:1.6,transparent:true,opacity:.1,depthWrite:false}); gm.userData.o=.1; sm.push(gm);
    const glass=new T.Mesh(new T.SphereGeometry(2.86,36,18,0,Math.PI*2,0,Math.PI/2),gm); glass.rotation.x=Math.PI/2; glass.scale.y=.32; glass.position.z=.1; glass.renderOrder=3; lens.add(glass);
    /* Small solid objects floating around it: a search result, a chart, a map pin, a spark */
    const M=(color,o={})=>{ const m=new T.MeshStandardMaterial({color,roughness:.28,metalness:.45,envMapIntensity:1.1,transparent:true,...o}); m.userData.o=1; sm.push(m); return m; };
    const navy=M(0x12304a,{roughness:.35,metalness:.3}), blue=M(0x079fe6), green=M(0x16cf8c), pale=M(0xdcecf5,{metalness:.05,roughness:.5});
    const rr=(a,b,r,d)=>{ const s=new T.Shape(), x=-a/2, y=-b/2; s.moveTo(x+r,y); s.lineTo(x+a-r,y); s.quadraticCurveTo(x+a,y,x+a,y+r); s.lineTo(x+a,y+b-r); s.quadraticCurveTo(x+a,y+b,x+a-r,y+b); s.lineTo(x+r,y+b); s.quadraticCurveTo(x,y+b,x,y+b-r); s.lineTo(x,y+r); s.quadraticCurveTo(x,y,x+r,y); return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:5}).translate(0,0,-d/2); };
    const put=(x,y,z,s,rx,ry,...ms)=>{ const o=new T.Group(); ms.forEach(m=>o.add(m)); o.userData={x,y,z,rx,ry,i:sats.length}; o.scale.setScalar(s); lens.add(o); sats.push(o); };
    const at=(g,m,x,y,z)=>{ const o=new T.Mesh(g,m); o.position.set(x,y,z); return o; };
    put(3.0,-3.05,1.1,.95,.05,-.38, at(rr(2.1,1.24,.16,.14),navy,0,0,0), at(rr(1.05,.15,.06,.05),blue,-.36,.34,.13), at(rr(1.6,.1,.04,.05),pale,-.09,.05,.13), at(rr(1.3,.1,.04,.05),pale,-.24,-.18,.13), at(new T.SphereGeometry(.09,12,8),green,.78,.36,.13));
    put(4.05,-.55,.7,.68,.1,-.5, at(new T.BoxGeometry(.36,.7,.36),blue,-.5,-.15,0), at(new T.BoxGeometry(.36,1.1,.36),blue,0,.05,0), at(new T.BoxGeometry(.36,1.6,.36),green,.5,.3,0));
    put(-3.35,2.75,-.2,.95,.05,.4, at(new T.SphereGeometry(.5,22,16),green,0,.42,0), at(new T.ConeGeometry(.4,.95,22).rotateX(Math.PI),green,0,-.25,0), at(new T.SphereGeometry(.2,14,10),pale,0,.44,.4));
    put(.1,-4.05,.8,.85,0,0, at(new T.OctahedronGeometry(.42),blue,0,0,0), at(new T.OctahedronGeometry(.17),green,.62,.42,.1));
  }
  scene.add(lens);

  const icon=new T.Group(), im=mat(), pts0=[];
  if(!HOME){
    const lines=[];
    $$('#icon3d *').forEach(el=>{
      if(!el.getTotalLength) return;
      let len=0; try{len=el.getTotalLength()}catch(_){}
      const n=Math.max(2,Math.ceil(len/.55));
      let run=[],px,py;
      for(let k=0;k<=n;k++){
        const q=el.getPointAtLength(len*k/n);
        if(run.length&&Math.hypot(q.x-px,q.y-py)>1.1){lines.push(run);run=[]}
        run.push(new T.Vector3((q.x-12)*.186,(12-q.y)*.186,0));
        px=q.x; py=q.y;
      }
      lines.push(run);
    });
    lines.forEach(l=>{
      if(l.length<2||(l[0].distanceTo(l[l.length-1])<.01&&l.length<4)){
        icon.add(new T.Mesh(paint(new T.SphereGeometry(.17,10,8).translate(l[0].x,l[0].y,0)),im));
        return;
      }
      const shut=l[0].distanceTo(l[l.length-1])<.05;
      if(shut) l.pop();
      icon.add(new T.Mesh(paint(new T.TubeGeometry(new T.CatmullRomCurve3(l,shut,'catmullrom',.05),Math.max(14,l.length*2),.135,8,shut)),im));
      if(!shut) [l[0],l[l.length-1]].forEach(p=>icon.add(new T.Mesh(paint(new T.SphereGeometry(.135,9,6).translate(p.x,p.y,0)),im)));
      l.forEach(p=>pts0.push(p));
    });
    icon.traverse(m=>{
      if(m.geometry){
        const c=m.geometry.attributes.color,p=m.geometry.attributes.position;
        for(let i=0;i<c.count;i++) brand(clamp((p.getX(i)+p.getY(i)+3.6)/7.2)).toArray(c.array,i*3);
      }
    });
    lens.add(icon);
  }

  const orbits=[4.15,4.75].map((r,i)=>{
    const g=new T.BufferGeometry(), v=[];
    for(let k=0;k<140;k++){
      const a=k/140*Math.PI*2, L=k%5?0:.16;
      v.push(Math.cos(a)*r,Math.sin(a)*r,0,Math.cos(a+.035)*(r+L),Math.sin(a+.035)*(r+L),0);
    }
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));
    const m=new T.LineSegments(g,new T.LineBasicMaterial({color:i?0x0cb87c:0x079fe6,transparent:true,opacity:.6}));
    m.rotation.set(1.15+i*.35,i?.5:-.35,0);
    lens.add(m);
    return m;
  });

  /* ---- Stage 4 Finale: Solid Extruded 3D Logo Mark ---- */
  const mark=new T.Group(), mm2=mat();
  mark.add(ringMesh(mm2,true), handle(mm2));
  logoParts(mark,mm2);
  scene.add(mark);

  scene.add(new T.HemisphereLight(0xcfeaff,0x04252a,1.75));
  const key=new T.DirectionalLight(0xffffff,2.0);
  key.position.set(-3,5,7);
  scene.add(key,key.target);

  /* ---- Stage 1: Floating Data Hoops & Spiralling Tunnel Strands ---- */
  const hoops=[], hoopCount=small?8:12;
  for(let i=0;i<hoopCount;i++){
    const z=-9-i*8.8, tick=[], R=rnd(5.2,8.4), n=72;
    for(let k=0;k<n;k++){
      if(k%12>9) continue;
      const a=k/n*6.283, b=(k+.75)/n*6.283;
      tick.push(Math.cos(a)*R,Math.sin(a)*R,0,Math.cos(b)*R,Math.sin(b)*R,0);
      if(k%6===0) tick.push(Math.cos(a)*R,Math.sin(a)*R,0,Math.cos(a)*(R+.38),Math.sin(a)*(R+.38),0);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(tick,3));
    const h=new T.LineSegments(g,new T.LineBasicMaterial({color:brand(Math.random()),transparent:true,opacity:HOME?.55:.32}));
    h.position.set(rnd(1,-1),rnd(.7,-.7),z);
    h.rotation.set(rnd(.25,-.25),rnd(.25,-.25),0);
    h.userData.s=(i%2?1:-1)*rnd(.2,.08);
    scene.add(h);
    hoops.push(h);
  }

  const strands=new T.Group(), strandCount=small?4:6;
  for(let i=0;i<strandCount;i++){
    const pts=[];
    for(let k=0;k<=32;k++){
      const z=-3-k*1.85, a=i/strandCount*6.283+z*.13;
      pts.push(new T.Vector3(Math.cos(a)*7.6,Math.sin(a)*5.2,z));
    }
    const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts),96,.035,5);
    const n=g.attributes.position.count, c=new Float32Array(n*3), col=brand(i/Math.max(1,strandCount-1));
    for(let k=0;k<n;k++) col.toArray(c,k*3);
    g.setAttribute('color',new T.BufferAttribute(c,3));
    strands.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.36})));
  }
  scene.add(strands);

  /* ---- Stage 3: Rising 3D Bar Towers Behind Results ---- */
  const BARS=[2.6,3.8,3.3,5.4,6.6,8.2,10,12], tower=new T.Group();
  if(HOME){
    BARS.forEach((h,i)=>{
      const b=new T.Group(), g=new T.BoxGeometry(1.5,h,1.5).translate(0,h/2,0), c=brand(i/7);
      b.add(new T.Mesh(g,new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.14,roughness:.3,metalness:.4,transparent:true,opacity:.52})));
      b.add(new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:c,transparent:true,opacity:.85})));
      b.position.x=(i-3.5)*2.45;
      tower.add(b);
    });
    scene.add(tower);
  }

  /* ---- Stage 2: Translucent Wireframe Glass Planes Behind Services ---- */
  const planes=new T.Group();
  if(HOME){
    [[-7.5,2.6,-66,4.6,3],[7.6,3.2,-68,4.2,5],[-8.2,-2.6,-70,4,3.4],[8.3,-2.4,-65,3.4,2.6],[0,4.9,-72,7,2.6]].forEach(([x,y,z,w,h],i)=>{
      const p=new T.Group(), g=new T.PlaneGeometry(w,h,5,3);
      p.add(new T.LineSegments(new T.WireframeGeometry(g),new T.LineBasicMaterial({color:i%2?0x0cb87c:0x079fe6,transparent:true,opacity:.28})));
      p.add(new T.Mesh(g,new T.MeshBasicMaterial({color:0x07304a,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false})));
      p.position.set(x,y,z);
      p.userData={x,y,i};
      planes.add(p);
    });
    scene.add(planes);
  }

  /* ---- 5 Morphing Particle Cloud Formations ---- */
  const A=[0,1,2,3,4].map(()=>new Float32Array(COUNT*3)), seed=new Float32Array(COUNT), size=new Float32Array(COUNT);
  const HUB=small?64:110;
  const arrow=[[88,213],[177,122],[222,172],[352,43]].map(p=>P(...p));
  for(let i=0;i<COUNT;i++){
    const j=i*3; seed[i]=Math.random(); size[i]=i<HUB?rnd(7.2,4.0):rnd(2.8,1.2);
    { const y=1-2*(i<HUB?(i+.5)/HUB:Math.random()),a=i<HUB?i*2.39996:rnd(6.283),r=i<HUB?2.45:2.45*(Math.random()<.72?1:Math.cbrt(Math.random())),q=Math.sqrt(1-y*y); A[0].set([Math.cos(a)*q*r,y*r,Math.sin(a)*q*r],j); }
    { const s=i%6,z=-rnd(62,8),a=s/6*6.283+z*.13+rnd(.22,-.22),r=rnd(7.2,5.4); A[1].set([Math.cos(a)*r*1.25,Math.sin(a)*r*.85,z],j); }
    { const c=64,x=i%c,y=Math.floor(i/c),R=Math.max(1,Math.ceil(COUNT/c)); A[2].set([(x/(c-1)-.5)*34,0,(y/R-.5)*30],j); }
    { const b=i%8,h=BARS[b],w=1.7,f=Math.random(); let x=rnd(.5,-.5)*w,y=rnd(h),z=rnd(.5,-.5)*w; if(f<.3)y=Math.round(y/h*(h/.55|0))*.55; else if(f<.65)x=Math.sign(x)*w/2; else if(f<.9)z=Math.sign(z)*w/2; else y=h; A[3].set([(b-3.5)*2.45+x,y,z],j); }
    { const f=Math.random(); let x,y; if(f<.55){const a=rnd(6.283),r=rnd(4.9,3.6);x=Math.cos(a)*r;y=Math.sin(a)*r}else{const s=Math.random()*3|0,t=Math.random();x=mix(arrow[s][0],arrow[s+1][0],t)+rnd(.5,-.5);y=mix(arrow[s][1],arrow[s+1][1],t)+rnd(.5,-.5)} A[4].set([x,y,rnd(1.5,-1.5)],j); }
  }
  if(!HOME){
    A[2]=A[4];
    for(let i=0;i<COUNT;i++){
      const j=i*3;
      if(i%3&&pts0.length){
        const p=pts0[Math.random()*pts0.length|0];
        A[0].set([p.x+rnd(.3,-.3),p.y+rnd(.3,-.3),rnd(.45,-.45)],j);
        size[i]=rnd(1.9,.8);
      } else {
        const a=rnd(6.283),q=rnd(2.75,1.9);
        A[0].set([Math.cos(a)*q,Math.sin(a)*q,rnd(1,-1)],j);
        size[i]=rnd(2.6,1);
      }
    }
  }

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
      vec4 mv=modelViewMatrix*vec4(p,1.); float d=-mv.z; vFade=smoothstep(.4,3.5,d)*(1.-smoothstep(20.,44.,d)); gl_Position=projectionMatrix*mv; gl_PointSize=min(aSize*uPx*15./max(d,.5),uPx*25.);`;
  const COL=`vec3 br(float t){vec3 a=vec3(.05,.64,.96),b=vec3(.05,.76,.78),c=vec3(.14,.88,.58);return t<.5?mix(a,b,t*2.):mix(b,c,t*2.-1.);}`;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(A[0],3));
  [1,2,3,4].forEach(k=>geo.setAttribute('p'+k,new T.BufferAttribute(A[k],3)));
  geo.setAttribute('aSeed',new T.BufferAttribute(seed,1));
  geo.setAttribute('aSize',new T.BufferAttribute(size,1));
  const cloud=new T.Points(geo,new T.ShaderMaterial({
    uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:VERT+'}',
    fragmentShader:`varying float vT,vFade,vSeed;${COL} void main(){vec2 c=gl_PointCoord-.5;float r=length(c)*2.;if(r>1.)discard;float core=smoothstep(.62,.42,r),glow=pow(1.-r,2.)*.48;vec3 col=mix(br(vT),vec3(1.),core*(1.-r)*.52);gl_FragColor=vec4(col,(core*.84+glow)*vFade);}`
  }));
  cloud.frustumCulled=false;
  scene.add(cloud);

  /* Connected graph edges inside hero sphere */
  if(HOME){
    const E=[];
    for(let i=0;i<HUB;i++){
      const d=[];
      for(let k=0;k<HUB;k++) if(k!==i){
        const x=A[0][i*3]-A[0][k*3],y=A[0][i*3+1]-A[0][k*3+1],z=A[0][i*3+2]-A[0][k*3+2];
        d.push([x*x+y*y+z*z,k]);
      }
      d.sort((a,b)=>a[0]-b[0]);
      d.slice(0,4).forEach(([,k])=>i<k&&E.push(i,k));
    }
    const eg=new T.BufferGeometry();
    Object.entries(geo.attributes).forEach(([n,a])=>eg.setAttribute(n,a));
    eg.setIndex(E);
    const edges=new T.LineSegments(eg,new T.ShaderMaterial({
      uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:VERT+'}',
      fragmentShader:`varying float vT,vFade,vSeed;uniform float uStage;${COL} void main(){gl_FragColor=vec4(br(vT),.42*vFade*(1.-smoothstep(0.,.5,uStage)));}`
    }));
    edges.frustumCulled=false;
    scene.add(edges);
  }

  /* Ambient dust field along the full route */
  const dn=small?320:750, dv=new Float32Array(dn*3);
  for(let i=0;i<dn;i++) dv.set([rnd(20,-20),rnd(12,-12),rnd(8,-136)],i*3);
  const dg=new T.BufferGeometry();
  dg.setAttribute('position',new T.BufferAttribute(dv,3));
  const dot=document.createElement('canvas'); dot.width=dot.height=24;
  const dx=dot.getContext('2d'), rg=dx.createRadialGradient(12,12,1,12,12,11);
  rg.addColorStop(0,'#fff'); rg.addColorStop(.45,'rgba(255,255,255,.7)'); rg.addColorStop(1,'rgba(255,255,255,0)');
  dx.fillStyle=rg; dx.fillRect(0,0,24,24);
  const dust=new T.Points(dg,new T.PointsMaterial({map:new T.CanvasTexture(dot),color:0x6fc9dc,size:.11,transparent:true,opacity:.62,depthWrite:false}));
  scene.add(dust);

  /* Responsive Layout + Width-Safe Mobile Resize */
  let L={}, lastW=0, resizeTimer=0;
  let quality=1;
  function resize(force){
    const w=document.documentElement.clientWidth, h=innerHeight;
    if(!force && small && Math.abs(w-lastW) < 4) return;
    lastW=w;
    const tall = w/h < .95;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.15 : 1.5)*quality);
    renderer.setSize(w, h, false);
    cam.aspect = w/h;
    cam.updateProjectionMatrix();
    U.uPx.value = renderer.getPixelRatio() * h / 900;
    L = tall
      ? {x:0,y:4.55,back:9.5,s:.44,my:3.0,ms:.48,tall:true}
      : {x:clamp((w/h)*(HOME?2.03:2.15),2.3,4.1),y:-.05,back:0,s:clamp(w/h/1.6,.72,1)*(HOME?.8:.92),ms:clamp(w/h/1.6,.72,1)*.8};
    const o=U.uOff.value;
    o[0].set(L.x,L.y,0); o[2].set(0,-4.2,-68); o[3].set(tall?0:1,-5.8,-99); o[4].set(L.x,L.my??L.y,-125);
    if(!HOME) o[2].set(L.x,L.my??L.y,MZ);
    U.uS.value=L.s; U.uM.value=L.ms;
    tower.position.copy(o[3]); lens.position.copy(o[0]); lens.scale.setScalar(L.s);
    mark.position.copy(o[LAST]); mark.scale.setScalar(L.ms||L.s);
    measureStages();
  }
  addEventListener('resize',()=>{
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>resize(false),150);
  },{passive:true});
  addEventListener('load',measureStages,{once:true});
  $$('details').forEach(d=>d.addEventListener('toggle',()=>setTimeout(measureStages,50)));
  resize(true);
  /* Page height changes when images, fonts, tabs or FAQs settle: remeasure once, not on every frame */
  if('ResizeObserver' in window){ let rt=0; new ResizeObserver(()=>{ clearTimeout(rt); rt=setTimeout(measureStages,120); }).observe(document.body); }
  /* Where the hero lens sits on screen, so the loader can hand over to it */
  S.lens=()=>{
    const v=new T.Vector3(L.x,L.y,0), z=11+L.back, ppu=innerHeight/(2*z*Math.tan(cam.fov*Math.PI/360));
    return {x:innerWidth/2+v.x*ppu, y:innerHeight/2-v.y*ppu, r:3.1*L.s*ppu};
  };

  let stage=0, work=0, res=0, t0=performance.now(), spin=0, last=performance.now();
  function renderFrame(){
    if(document.hidden || document.body.classList.contains('modal-open')) return;
    const now=performance.now(), dt=Math.min(.045,(now-last)/1000);
    last=now;
    const time=(now-t0)/1000;
    const q=REDUCED?1:1-Math.exp(-dt*7.5);
    const sy=window.scrollY;

    let target=0;
    for(let i=0;i<stageBounds.length;i++) target+=spanProgress(stageBounds[i], sy);
    stage+=(target-stage)*q;

    const workP=spanProgress(workBounds, sy);
    const svcP=HOME?spanProgress(svcBounds, sy):0;
    work+=(workP-work)*q;
    res+=((HOME?Math.max(S.results, clamp((stage-2.6)/.4)):0)-res)*q;

    mouse.sx+=(mouse.x-mouse.sx)*q*.5;
    mouse.sy+=(mouse.y-mouse.sy)*q*.5;
    if(!REDUCED) spin+=dt*.12;

    const Z=HOME?[11+L.back,-8-work*32,-54-svcP*4,-83+res*-1.5,-114+L.back]:[11+L.back,-8-work*30,MZ+11+L.back];
    const k=Math.min(LAST-1,Math.floor(stage)), f=ease(stage-k);
    cam.position.z=mix(Z[k],Z[k+1],f);
    const bend=Math.sin(f*Math.PI);
    cam.position.x=(k===0?bend*L.x:0)+mouse.sx*.5;
    cam.position.y=(k===0?bend*L.y:0)-mouse.sy*.38+(k===1?bend*1.1:0);
    cam.rotation.set(mouse.sy*-.028,mouse.sx*-.042,(HOME&&(k===1||k===2)?bend*.2:0));
    key.position.set(cam.position.x-3,5,cam.position.z+4);
    key.target.position.set(0,0,cam.position.z-12);

    U.uStage.value=stage; U.uTime.value=REDUCED?0:time; U.uRot.value=spin+stage*2.3+mouse.sx*.32;
    U.uGrow.value=.3+.7*ease(clamp((stage-2.35)/.65))*(.65+.35*res);
    lens.visible=stage<1.05;
    lens.rotation.set(mouse.sy*.26+Math.sin(time*.5)*.06,mouse.sx*.42+Math.sin(time*.45)*(HOME?.3:.12),-stage*.7);
    lm.opacity=1-ease(clamp((stage-.6)/.14));
    if(lens.visible){
      sm.forEach(m=>{ m.opacity=m.userData.o*lm.opacity; });
      const out=1+stage*1.5, calm=REDUCED?0:1;
      sats.forEach(o=>{ const u=o.userData;
        o.position.set(u.x*out,u.y*out+Math.sin(time*.8+u.i*1.7)*.16*calm,u.z+stage*3);
        o.rotation.set(u.rx+Math.sin(time*.6+u.i)*.12*calm,u.i===3?time*.7*calm:u.ry+Math.sin(time*.5+u.i*2)*.3*calm,stage*(u.i%2?1:-1)*.9); });
    }
    orbits.forEach((o,i)=>{o.rotation.z=(i?-1:1)*(spin*1.6+stage*2);o.material.opacity=.58*(1-clamp(stage*1.8));});
    icon.rotation.y=Math.sin(time*.55)*.5+mouse.sx*.32;
    im.opacity=lm.opacity;

    const g=ease(clamp((stage-(HOME?3.35:1.3))/.65));
    mark.visible=g>.001;
    mark.scale.setScalar((L.ms||L.s)*(.5+.5*g));
    mm2.opacity=g;
    mark.rotation.set(mouse.sy*.2,(1-g)*-2.6+mouse.sx*.35+Math.sin(time*.5)*.12,0);

    strands.visible=stage>.3&&stage<(HOME?2.2:1.5);
    strands.rotation.z=(REDUCED?0:time*.05)+work*1.2;
    if(HOME){
      tower.visible=stage>2.05&&stage<3.85;
      tower.children.forEach((b,i)=>b.scale.y=Math.max(.001,ease(clamp((stage-2.2)*1.5-i*.05))*(.7+.3*res)*(1-ease(clamp((stage-3.1)/.6)))));
      const pv=clamp(stage-1.1)*clamp(3-stage+.2);
      planes.visible=pv>0;
      planes.children.forEach(p=>{const {x,y,i}=p.userData,e=ease(clamp(pv*1.4-i*.08));p.position.x=x*(2.2-1.2*e);p.position.y=y+Math.sin(time*.5+i)*.12;p.rotation.set((1-e)*1.6,(1-e)*(x>0?-1.4:1.4)+(x>0?-.35:x<0?.35:0),0);});
    }
    hoops.forEach(h=>h.rotation.z=h.userData.s*(time*(REDUCED?0:1)+stage*5.5));
    dust.rotation.z=time*.006;
    renderer.render(scene,cam);
  }

  /* Warm-up: compile every shader and upload every shape now, behind the loader,
     so nothing has to be prepared in the middle of a scroll */
  const parts=[lens,mark,strands,tower,planes,cloud,dust,...hoops], was=parts.map(o=>[o.visible,o.frustumCulled]);
  scene.traverse(o=>{ o.userData.fc=o.frustumCulled; o.frustumCulled=false; });
  parts.forEach(o=>{ o.visible=true; });
  renderer.compile(scene,cam); renderer.render(scene,cam);
  scene.traverse(o=>{ o.frustumCulled=o.userData.fc; });
  parts.forEach((o,n)=>{ o.visible=was[n][0]; });

  renderFrame();
  ROOT.classList.add('live');
  dispatchEvent(new Event('world:ready'));

  if(REDUCED){
    addEventListener('scroll',()=>requestAnimationFrame(renderFrame),{passive:true});
    return;
  }

  /* Watch the real frame time. If a device cannot keep up, lower the resolution of the
     3D scene step by step. Text and layout always stay at full sharpness. */
  let prev=0, sum=0, n=0, slow=0, tick=0, busy=performance.now(), sy0=-1, mx0=0, my0=0;
  const STEPS=[1,.8,.64,.5]; let step=0;
  function watch(dt){
    if(dt>250) return;                     /* tab was hidden or paused */
    sum+=dt; if(++n<45) return;
    const avg=sum/n; sum=0; n=0;
    if(avg>20.5){ if(++slow>=2&&step<STEPS.length-1){ slow=0; quality=STEPS[++step]; resize(true); } else if(step===STEPS.length-1&&slow>=2){ geo.setDrawRange(0,Math.floor(COUNT*.5)); dust.visible=false; } }
    else slow=0;
  }
  requestAnimationFrame(function loop(now){
    requestAnimationFrame(loop);
    if(document.hidden) { prev=now; return; }
    if(prev) watch(now-prev);
    prev=now;
    /* Idle: when nobody is scrolling or moving the pointer, draw every second frame */
    const sy=window.scrollY;
    if(sy!==sy0||mouse.x!==mx0||mouse.y!==my0){ sy0=sy; mx0=mouse.x; my0=mouse.y; busy=now; }
    if(now-busy>1600&&(++tick&1)) return;
    renderFrame();
  });
}

/* Load Three.js cleanly: starts right after loader exit on home (or idle on inner pages) */
const saveData = navigator.connection && navigator.connection.saveData;
const THREE_CDN='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
const THREE_LOCAL=new URL('../vendor/three-0.160.0/three.module.min.js', document.currentScript.src).href;

let started=false;
const worldT0=performance.now();
function startWorld(){
  if(started) return;
  started=true;
  if(saveData){
    const c=$('#world'); if(c) c.style.background='radial-gradient(60% 60% at 75% 40%,#073049,#050810)';
    ROOT.classList.add('live');
    dispatchEvent(new Event('world:lib')); dispatchEvent(new Event('world:ready'));
    return;
  }
  (location.protocol==='file:'?import(THREE_CDN):import(THREE_LOCAL).catch(()=>import(THREE_CDN)))
    .then(T=>{ dispatchEvent(new Event('world:lib')); /* let the logo finish drawing first, then build during the ring */
      const wait=$('#loader')?Math.max(0,1250-(performance.now()-worldT0)):0;
      return new Promise((r,x)=>setTimeout(()=>requestAnimationFrame(()=>setTimeout(()=>{ try{ r(buildWorld(T)); }catch(e){ x(e); } },0)),wait)); })
    .catch(()=>{
      const c=$('#world'); if(c) c.style.background='radial-gradient(60% 60% at 75% 40%,#073049,#050810)';
      ROOT.classList.add('live'); dispatchEvent(new Event('world:lib')); dispatchEvent(new Event('world:ready'));
    });
}

if(HOME){
  startWorld();   /* builds behind the loader, so the hero opens on a finished scene */
} else {
  ROOT.classList.add('ready');
  titles();
  const schedule = window.requestIdleCallback || (fn => setTimeout(fn, 180));
  schedule(startWorld, {timeout: 750});
}
