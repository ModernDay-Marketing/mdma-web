import * as THREE from 'three';

const palette = { paper: '#efefeb', ink: '#181a17', orange: '#ec5b32', acid: '#c7dd3d' };
const clamp = THREE.MathUtils.clamp;

// Six original print studies. The same mark travels across both practices.
function mark(ctx, edition, x, y, size, color) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = color; ctx.strokeStyle = color;
  const s = size;
  if (edition === 0) {
    for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(i * Math.PI / 4); ctx.fillRect(-s * .09, -s * .48, s * .18, s * .96); ctx.restore(); }
  } else if (edition === 1) {
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { ctx.beginPath(); ctx.ellipse(a*s*.205, b*s*.205, s*.24, s*.24, 0, 0, Math.PI*2); ctx.fill(); }
    ctx.clearRect(-s*.035, -s*.035, s*.07, s*.07);
  } else if (edition === 2) {
    for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) if ((row+col)%2===0) ctx.fillRect(-s*.46+col*s*.23, -s*.46+row*s*.23, s*.23, s*.23);
  } else if (edition === 3) {
    ctx.lineWidth = s*.075;
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(0, 0, s*(.1+i*.11), s*(.1+i*.11), 0, 0, Math.PI*2); ctx.stroke(); }
  } else if (edition === 4) {
    ctx.rotate(-Math.PI/4);
    for (let i = 0; i < 5; i++) ctx.fillRect(-s*.45+i*s*.19, -s*(.22+Math.sin(i/4*Math.PI)*.25), s*.12, s*(.44+Math.sin(i/4*Math.PI)*.5));
  } else {
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i*Math.PI/2); ctx.translate(s*.04,s*.04); ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,s*.43,0,Math.PI/2); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
  ctx.restore();
}

function printCanvas(edition, kind, digital) {
  const canvas = document.createElement('canvas');
  canvas.width = 640; canvas.height = kind === 'poster' || kind === 'screen' ? 960 : 640;
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const accent = digital ? palette.acid : palette.orange;
  const dark = kind === 'box' || kind === 'screen';
  const bg = dark ? palette.ink : palette.paper;
  const fg = dark ? (digital ? palette.acid : palette.paper) : palette.ink;
  ctx.fillStyle = bg; ctx.fillRect(0,0,w,h);
  if (kind === 'box') {
    mark(ctx,edition,w/2,h*.49,w*.66,fg);
    ctx.fillStyle=fg; ctx.font='500 25px Manrope, sans-serif';ctx.fillText('A little unusual.',40,h-43);
  } else if (kind === 'poster') {
    ctx.fillStyle=fg;ctx.font='600 91px Manrope, sans-serif';
    ['Good','things','ahead.'].forEach((word,i)=>ctx.fillText(word,52,127+i*97));
    mark(ctx,edition,w/2,h*.66,w*.57,accent);
    ctx.fillStyle=fg;ctx.font='500 23px Manrope, sans-serif';ctx.fillText('A different point of view.',52,h-52);
  } else if (kind === 'screen') {
    ctx.fillStyle=fg;ctx.font='500 24px Manrope, sans-serif';ctx.fillText('Good things ahead.',45,86);
    mark(ctx,edition,w/2,h*.43,w*.75,fg);
    ctx.fillStyle=fg;ctx.font='600 78px Manrope, sans-serif';ctx.fillText('Make',45,h*.76);ctx.fillText('some moves.',45,h*.85);
    ctx.fillRect(45,h-63,120,4);
  } else if (kind === 'pattern') {
    ctx.fillStyle=accent;ctx.fillRect(0,0,w,h);
    for(let y=0;y<3;y++) for(let x=0;x<3;x++) mark(ctx,edition,108+x*214,108+y*214,170,palette.ink);
  } else {
    mark(ctx,edition,w/2,h/2,w*.7,palette.ink);
  }
  return canvas;
}

export function mountWorld(host, wing, initialEdition) {
  const digital = wing === 'digital';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'low-power' }); }
  catch { return { remix() {}, dispose() {} }; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4,4,3,-3,.1,40); camera.position.set(0,0,15);
  scene.add(new THREE.AmbientLight(0xffffff, 2.4));
  const light = new THREE.DirectionalLight(0xffffff,3.1);light.position.set(-4,7,10);light.castShadow=true;
  light.shadow.mapSize.set(1024,1024);light.shadow.camera.left=-6;light.shadow.camera.right=6;light.shadow.camera.top=6;light.shadow.camera.bottom=-6;
  light.shadow.normalBias=.035;light.shadow.bias=-.0003;light.shadow.radius=4;scene.add(light);
  const root = new THREE.Group();scene.add(root);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:.18}));shadow.position.z=-.85;shadow.receiveShadow=true;scene.add(shadow);
  const textures = [], materials = [], geometries = [], objects = [];
  let edition=initialEdition, frame=0, disposed=false, visible=true, lost=false, lastTime=0;
  const view={x:-.12,y:digital?-.12:.16,z:digital?.035:-.04};
  const goal={...view};
  let activePointer=null, startX=0, startY=0, downX=0, downY=0, moved=false, suppressClick=false;
  let suppressTimer=0, turn=0;
  function texture(kind) {
    const t = new THREE.CanvasTexture(printCanvas(edition,kind,digital));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);textures.push({t,kind});return t;
  }
  function material(color,map) {
    const mat = new THREE.MeshStandardMaterial({color, map, roughness:.8, metalness:0});materials.push(mat);return mat;
  }
  function box(w,h,d,kind,pos,rot) {
    const geometry=new THREE.BoxGeometry(w,h,d);geometries.push(geometry);
    const edge=material(kind==='box'||kind==='screen'?palette.ink:palette.paper);
    const front=material('#ffffff',texture(kind));
    const mesh=new THREE.Mesh(geometry,[edge,edge,edge,edge,front,edge]);mesh.position.set(...pos);mesh.rotation.set(...rot);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
    objects.push({mesh,base:pos,rot:[...rot],target:[...pos],angle:[...rot]});return mesh;
  }
  if (!digital) {
    box(2.12,2.95,.045,'poster',[.72,.12,-.05],[.03,-.08,-.14]);
    box(1.63,1.9,.85,'box',[-1.05,.12,.65],[.2,-.32,.15]);
    box(1.65,.98,.035,'pattern',[-1.22,-1.26,1.1],[.08,-.08,-.16]);
    const geo=new THREE.CylinderGeometry(.49,.49,.07,64);geometries.push(geo);
    const edge=material(palette.paper), face=material('#ffffff',texture('seal'));
    const seal=new THREE.Mesh(geo,[edge,face,edge]);seal.rotation.x=Math.PI/2;seal.position.set(1.58,-1.1,.4);seal.castShadow=true;root.add(seal);
    objects.push({mesh:seal,base:[1.58,-1.1,.4],rot:[Math.PI/2,0,0],target:[1.58,-1.1,.4],angle:[Math.PI/2,0,0]});
  } else {
    box(1.68,2.25,.045,'pattern',[-1.5,-.08,0],[.05,.2,.22]);
    box(1.7,2.5,.045,'poster',[1.45,.15,.03],[.02,-.22,-.18]);
    box(1.61,2.92,.14,'screen',[-.03,.03,.95],[.06,-.12,-.08]);
    const geo=new THREE.BoxGeometry(.28,.045,.015);geometries.push(geo);
    const speaker=new THREE.Mesh(geo,material(palette.paper));speaker.position.set(0,1.38,.079);objects[2].mesh.add(speaker);
    // A content frame, not a simulated live product or invented client work.
  }

  function schedule() { if(!frame&&!disposed&&visible&&!document.hidden&&!lost) frame=requestAnimationFrame(render); }
  function render(time) {
    frame=0;
    if(disposed||!visible||document.hidden||lost) return;
    const dt=Math.min((time-lastTime)/1000 || .016,.05);lastTime=time;
    const ease=reduced.matches?1:1-Math.exp(-dt*9);
    let unsettled=false;
    for(const key of ['x','y','z']) { view[key]+=(goal[key]-view[key])*ease;if(Math.abs(goal[key]-view[key])>.0005) unsettled=true; }
    root.rotation.set(view.x,view.y,view.z);
    for(const item of objects) {
      for(let i=0;i<3;i++) {
        const key=['x','y','z'][i];
        item.mesh.position[key]+=(item.target[i]-item.mesh.position[key])*ease;
        item.mesh.rotation[key]+=(item.angle[i]-item.mesh.rotation[key])*ease;
        if(Math.abs(item.target[i]-item.mesh.position[key])>.0005||Math.abs(item.angle[i]-item.mesh.rotation[key])>.0005) unsettled=true;
      }
    }
    renderer.render(scene,camera);
    if(unsettled) schedule();
  }
  function resize() {
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    renderer.setSize(w,h,false);
    const aspect=w/h, width=aspect<1.15?5.65:6.25;
    const height=Math.max(width/aspect,4.35);
    camera.left=-height*aspect/2;camera.right=height*aspect/2;camera.top=height/2;camera.bottom=-height/2;camera.updateProjectionMatrix();schedule();
  }
  function remix(next) {
    edition=next;
    textures.forEach(({t,kind})=>{ t.image=printCanvas(edition,kind,digital);t.needsUpdate=true; });
    objects.forEach((item,i)=>{
      const phase=edition*Math.PI/3+i*1.6;
      item.target=item.base.map((value,j)=> value+(edition===0?0:j===0?Math.sin(phase)*.21:j===1?Math.cos(phase)*.17:Math.sin(phase)*.1));
      item.angle=[...item.rot];item.angle[2]+=(edition===0?0:Math.sin(phase)*.16);
    });
    schedule();
  }
  function down(event) {
    if(event.button!==0 || activePointer!==null)return;
    host.focus({preventScroll:true});
    activePointer=event.pointerId;startX=event.clientX;startY=event.clientY;downX=goal.y;downY=goal.x;moved=false;
    host.setPointerCapture(event.pointerId);
  }
  function move(event) {
    if(event.pointerId!==activePointer)return;
    const dx=event.clientX-startX,dy=event.clientY-startY;
    if(Math.hypot(dx,dy)>6)moved=true;
    goal.y=clamp(downX+dx*.005,-.65,.65);goal.x=clamp(downY+dy*.003,-.4,.4);schedule();
  }
  function up(event) {
    if(event.pointerId!==activePointer)return;
    if(host.hasPointerCapture(event.pointerId))host.releasePointerCapture(event.pointerId);
    activePointer=null;suppressClick=moved||event.type==='pointercancel';
    clearTimeout(suppressTimer);suppressTimer=setTimeout(()=>{suppressClick=false;},0);
  }
  function click() {
    if(suppressClick) {suppressClick=false;return;}
    turn=(turn+1)%3;goal.y=[digital?-.12:.16,.5,-.5][turn];goal.z=[digital?.035:-.04,-.09,.09][turn];schedule();
  }
  function key(event) {
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(event.key))return;
    event.preventDefault();
    if(event.key==='Home') {goal.x=-.12;goal.y=digital?-.12:.16;goal.z=digital?.035:-.04;turn=0;}
    if(event.key==='ArrowLeft')goal.y=clamp(goal.y-.12,-.65,.65);
    if(event.key==='ArrowRight')goal.y=clamp(goal.y+.12,-.65,.65);
    if(event.key==='ArrowUp')goal.x=clamp(goal.x-.1,-.4,.4);
    if(event.key==='ArrowDown')goal.x=clamp(goal.x+.1,-.4,.4);
    schedule();
  }
  function visibility() { if(document.hidden){cancelAnimationFrame(frame);frame=0;} else schedule(); }
  function contextLost(event) {event.preventDefault();lost=true;cancelAnimationFrame(frame);frame=0;delete host.dataset.ready;}
  function contextRestored() {lost=false;host.dataset.ready='true';schedule();}
  const events=[['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up],['click',click],['keydown',key]];
  events.forEach(([name,listener])=>host.addEventListener(name,listener));
  document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',schedule);
  renderer.domElement.addEventListener('webglcontextlost',contextLost);renderer.domElement.addEventListener('webglcontextrestored',contextRestored);
  const observer=new ResizeObserver(resize);observer.observe(host);
  const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)schedule();else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:'50px'});intersection.observe(host);
  renderer.domElement.setAttribute('aria-hidden','true');host.appendChild(renderer.domElement);host.dataset.ready='true';
  remix(edition);resize();
  document.fonts.ready.then(()=>{if(!disposed)remix(edition);});
  return {
    remix,
    dispose() {
      disposed=true;cancelAnimationFrame(frame);clearTimeout(suppressTimer);observer.disconnect();intersection.disconnect();
      events.forEach(([name,listener])=>host.removeEventListener(name,listener));document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',schedule);
      renderer.domElement.removeEventListener('webglcontextlost',contextLost);renderer.domElement.removeEventListener('webglcontextrestored',contextRestored);
      textures.forEach(({t})=>t.dispose());materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());shadow.geometry.dispose();shadow.material.dispose();
      light.shadow.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();delete host.dataset.ready;
    },
  };
}
