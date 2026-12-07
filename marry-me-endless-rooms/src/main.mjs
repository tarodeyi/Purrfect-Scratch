import { T, group, mat, sphere, disposeTree } from './kit.mjs';
import { buildRoom, makePerson, makeToken } from './art.mjs';
import { makeLevel, themes, same } from './room.mjs';
import { soundtrack } from './sound.mjs';
import { paintPortrait } from './portrait.mjs';
const $=id=>document.getElementById(id);
const canvas=$('stage');
function boot(){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-8,8,7,-7,.1,60);
  const ambient=new T.HemisphereLight('#a9b6d2','#484052',.52);scene.add(ambient);
  const fill=new T.DirectionalLight('#bdafc3',.39);fill.position.set(-4,8,15);scene.add(fill);
  const moon=new T.DirectionalLight('#97b4ed',1.05);scene.add(moon,moon.target);
  moon.castShadow=true;Object.assign(moon.shadow.camera,{left:-17,right:17,top:17,bottom:-17});moon.shadow.mapSize.set(1024,1024);moon.shadow.normalBias=.04;
  const lamp=new T.PointLight('#ffbd78',18,6.5,2),aura=new T.PointLight('#c18dab',4,4,2),portal=new T.PointLight('#ffbe84',12,6,2);scene.add(lamp,aura,portal);
  const sound=soundtrack(),chime=(...args)=>sound.tone(...args);
  let prints=[],printAt=0,stepSide=1;
  let index=0,roomNumber=1,upcoming,remainingThemes=[],level,world,room,hero,ghost,pickups,theme;
  const pathDots=group(scene);
  const motes=new T.BufferGeometry(),dustCount=95,dust=new Float32Array(dustCount*3);
  for(let i=0;i<dustCount;i++){dust[i*3]=Math.sin(i*4.19)*.5+.5;dust[i*3+1]=.3+(i%9)*.13;dust[i*3+2]=Math.cos(i*2.57)*.5+.5;}
  motes.setAttribute('position',new T.BufferAttribute(dust.slice(),3));
  const air=new T.Points(motes,new T.PointsMaterial({color:'#d7cada',size:.035,transparent:true,opacity:.36,depthWrite:false}));air.frustumCulled=false;scene.add(air);
  for(let i=0;i<40;i++)sphere(pathDots,0,.067,0,.057,.026,.057,mat('#ddca94',{emissive:'#aa824a',emissiveIntensity:.55}),8);
  const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0),target=new T.Vector3();
  const keys=new Map([['arrowup',[0,-1]],['w',[0,-1]],['arrowdown',[0,1]],['s',[0,1]],['arrowleft',[-1,0]],['a',[-1,0]],['arrowright',[1,0]],['d',[1,0]]]);
  const held=new Set(),collected=new Set();let path=[],mode='title',elapsed=0,last=performance.now(),noticeUntil=0,anim=0,scareTime=0,soundOn=true;
  $('sound').onclick=()=>{soundOn=sound.toggle();$('sound').textContent='声音 · '+(soundOn?'开':'关');$('sound').setAttribute('aria-pressed',String(soundOn));};
  function drawTheme(){
    if(!remainingThemes.length)remainingThemes=themes.map((_,i)=>i);
    const choices=remainingThemes.filter(i=>i!==index);
    const pool=choices.length?choices:remainingThemes;
    const choice=pool[Math.floor(Math.random()*pool.length)];
    remainingThemes=remainingThemes.filter(i=>i!==choice);return choice;
  }
  function loadLevel(i){
    if(world){scene.remove(world);disposeTree(world);}
    index=i;level=makeLevel(i);theme=level.theme;world=group(scene);
    room=buildRoom(world,level);hero=makePerson(world,false,theme);ghost=makePerson(world,true,theme);pickups=level.tokens.map(t=>makeToken(world,t));
    prints=Array.from({length:12},()=>{
      const mark=new T.Mesh(new T.CircleGeometry(.14,12),new T.MeshBasicMaterial({color:theme.id==='lagoon'?'#90c6cb':'#bc94a1',transparent:true,depthWrite:false}));
      mark.rotation.x=-Math.PI/2;mark.scale.set(.56,1,1);mark.visible=false;world.add(mark);return mark;});
    printAt=0;stepSide=1;
    const x=(level.w-1)/2,z=(level.d-1)/2;
    camera.position.set(x,22,z+15);camera.lookAt(x,0,z-.55);
    moon.color.set(theme.light);moon.position.set(x-8,13,z-10);moon.target.position.set(x,0,z);
    portal.position.set(level.door.x,1.4,.6);
    $('chapter').textContent='第 '+roomNumber+' 间';$('location').textContent=theme.name;
    document.querySelector('.seal').textContent=theme.mark;
    $('game').dataset.theme=theme.id;paintPortrait($('portrait'),theme);
    reset();layout();
  }
  function resetActor(a,p){a.cell={...p};a.dest=null;a.progress=0;a.root.position.set(p.x,0,p.z);a.body.rotation.set(0,0,0);}
  function showPath(){pathDots.children.forEach((dot,i)=>{dot.visible=i<path.length;if(dot.visible)dot.position.set(path[i].x,.067,path[i].z);});}
  function message(text,seconds=2){$('status').textContent=text;$('status').hidden=false;noticeUntil=elapsed+seconds;}
  function layout(){const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);const aspect=w/Math.max(h,1),size=Math.max(level.d*.83+4.9,(level.w+2.3)/aspect);
    camera.top=size/2;camera.bottom=-size/2;camera.left=-size*aspect/2;camera.right=size*aspect/2;camera.updateProjectionMatrix();}
  new ResizeObserver(layout).observe(canvas.parentElement);
  function overlay(show){$('card').hidden=!show;$('game').classList.toggle('play',!show);$('hud').hidden=show;$('guide').hidden=show;layout();}
  function card(title,story,task,action,over){$('heading').textContent=title;$('story').textContent=story;$('task').textContent=task;$('action').textContent=action+' →';$('eyebrow').textContent=over;$('status').hidden=true;overlay(true);}
  function reset(){
    elapsed=0;path=[];held.clear();showPath();collected.clear();room.hinge.rotation.y=0;
    resetActor(hero,level.start);resetActor(ghost,level.altar);pickups.forEach(p=>{p.root.visible=p.halo.visible=true;});document.querySelectorAll('.tokens span').forEach(el=>el.classList.remove('found'));
    sound.reset();$('game').classList.remove('near','urgent');$('scare').hidden=true;$('clock').textContent=formatTime(theme.seconds);last=performance.now();
  }
  function formatTime(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
  function startGame(){$('startChoice').hidden=true;sound.start();mode='play';last=performance.now();overlay(false);message(theme.line,3.4);canvas.focus();}
  function pause(){if(mode!=='play')return;mode='paused';sound.pause();held.clear();card('钟声暂歇','你屏住呼吸，婚房安静下来。','继续后，倒计时和追逐会从原处恢复。','继续逃脱','暂停');}
  function resume(){sound.start();mode='play';last=performance.now();overlay(false);message('继续寻找出口。',1.3);}
  function finish(result){mode=result;held.clear();path=[];showPath();$('game').classList.remove('near');
    const left=Math.max(0,Math.ceil(theme.seconds-elapsed)),got=collected.size;
    if(result==='win'){
      sound.tone(659,.9);
      upcoming=drawTheme();card('门后还有门','门闩松了，门外传来的喜乐却换了调。','你已逃过 '+roomNumber+' 间婚房，还剩 '+left+' 秒。下一扇门通往「'+themes[upcoming].name+'」。','穿过下一扇门','第 '+roomNumber+' 间 · 生还');
    }else if(result==='caught'){
      mode='scare';scareTime=0;sound.caught();$('hud').hidden=$('guide').hidden=$('status').hidden=true;
      $('scareTitle').textContent=['盖头掀起了一角。','白纱碰到了你的脸。','她抬起了头。','面具后面，有人在笑。'][index];
      $('scareName').textContent=theme.bride;$('scare').hidden=false;
    }else card('午夜已至','钟响尽了，门闩缓缓落下。','你带回了 '+got+' / 3 件信物。重试会换一间布局。','重试本房','第 '+roomNumber+' 间 · 超时');
  }
  function endScare(){if(mode!=='scare')return;mode='caught';$('scare').hidden=true;card('她找到你了',theme.line,'你找到了 '+collected.size+' / 3 件信物。她会沿通道追来，穿过家具间的岔路甩开她。','重试本房','第 '+roomNumber+' 间 · 被捕');}
  $('skip').onclick=endScare;
  $('action').onclick=()=>{if(mode==='paused'){resume();return;}
    if(mode==='win'){roomNumber++;loadLevel(upcoming);}else if(mode==='caught'||mode==='timeout')loadLevel(index);
    startGame();};
  $('pause').onclick=pause;
  function arrive(){
    level.tokens.forEach((t,i)=>{if(same(hero.cell,t)&&!collected.has(i)){collected.add(i);pickups[i].halo.visible=pickups[i].root.visible=false;document.querySelectorAll('.tokens span')[i].classList.add('found');chime(530+i*110,.65);message(collected.size===3?'锁开了！她在加速，快去后墙亮着灯的门。':'收好'+t.name+' · '+collected.size+'/3');}});
    if(same(hero.cell,level.door)){if(collected.size===3)finish('win');else message('门闩上还有 '+(3-collected.size)+' 处空位。');}
  }
  function walk(a,dt,speed,choose,onArrival){
    if(!a.dest){a.dest=choose();a.progress=0;}
    if(!a.dest)return;
    a.progress=Math.min(1,a.progress+dt*speed);const k=a.progress;
    a.root.position.x=T.MathUtils.lerp(a.cell.x,a.dest.x,k);a.root.position.z=T.MathUtils.lerp(a.cell.z,a.dest.z,k);
    a.body.rotation.y=Math.atan2(a.dest.x-a.cell.x,a.dest.z-a.cell.z);
    if(k>=1){a.cell=a.dest;a.dest=null;onArrival?.();}
  }
  function heroNext(){if(held.size){const delta=keys.get([...held].at(-1));const x=hero.cell.x+delta[0],z=hero.cell.z+delta[1];return level.open(x,z)?{x,z}:null;}
    const next=path.shift();if(next)showPath();return next;}
  document.addEventListener('keydown',e=>{const key=e.key.toLowerCase();if(key==='escape'){if(mode==='scare'){endScare();return;}if(mode==='play')pause();else if(mode==='paused')resume();return;}
    if(mode==='play'&&keys.has(key)){e.preventDefault();if(!held.has(key)){held.add(key);path=[];showPath();}}});
  document.addEventListener('keyup',e=>held.delete(e.key.toLowerCase()));
  window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  canvas.addEventListener('pointerdown',e=>{if(mode!=='play')return;const rect=canvas.getBoundingClientRect();
    ray.setFromCamera({x:(e.clientX-rect.left)/rect.width*2-1,y:1-(e.clientY-rect.top)/rect.height*2},camera);
    if(!ray.ray.intersectPlane(floor,target))return;
    const to={x:Math.round(target.x),z:Math.round(target.z)};
    // The visible doorway and floating props are also tap targets.
    const pickable=pickups.filter(p=>p.root.visible).map(p=>p.root);
    const obj=ray.intersectObjects([room.hinge,...pickable],true)[0]?.object;
    for(let m=obj;m;m=m.parent){if(m===room.hinge){Object.assign(to,level.door);break;}const i=pickups.findIndex(p=>p.root===m);if(i>=0){Object.assign(to,level.tokens[i]);break;}}
    if(level.open(to.x,to.z)){held.clear();path=level.route(hero.dest||hero.cell,to);showPath();}});
  function update(dt){
    const prev=elapsed;elapsed+=dt;
    if(elapsed>=theme.seconds){finish('timeout');return;}
    if(prev<theme.wake&&elapsed>=theme.wake){message(theme.bride+'醒了。',2.5);chime(156,.8);}
    const motion=Math.min(dt,.08);
    walk(hero,motion,4.7,heroNext,arrive);if(mode!=='play')return;
    if(elapsed>=theme.wake)walk(ghost,motion,theme.speed+(collected.size===3?.32:0)+(theme.seconds-elapsed<20?.27:0),  ()=>level.route(ghost.cell,hero.dest||hero.cell)[0],()=>{
      const mark=prints[printAt++%prints.length],r=ghost.body.rotation.y;
      mark.position.set(ghost.cell.x+.12*stepSide*Math.cos(r),.054,ghost.cell.z-.12*stepSide*Math.sin(r));
      mark.rotation.z=-r;stepSide*=-1;mark.userData.born=elapsed;mark.visible=true;
    });
    for(const mark of prints)if(mark.visible){const age=elapsed-mark.userData.born;mark.material.opacity=Math.max(0,.48-age*.18);mark.visible=age<2.67;}
    const gap=ghost.root.position.distanceTo(hero.root.position);
    if(elapsed>=theme.wake&&gap<.55){finish('caught');return;}
    const near=elapsed>=theme.wake&&gap<3.2;$('game').classList.toggle('near',near);
    if(elapsed>=noticeUntil)$('status').hidden=true;
    const left=Math.ceil(theme.seconds-elapsed);$('clock').textContent=formatTime(left);
    $('game').classList.toggle('urgent',left<=15);sound.tick(elapsed,index,near,left);
  }
  function frame(now){const dt=Math.max(0,(now-last)/1000);last=now;if(mode==='play')update(dt);else if(mode==='scare'){scareTime+=Math.min(dt,.2);if(scareTime>=2.35)endScare();}
    if(mode!=='paused'){anim+=Math.min(.06,dt);room.flames.forEach((f,i)=>f.scale.y=.13*(1+.12*Math.sin(anim*7+i)));
      ghost.body.position.y=.07+.054*Math.sin(anim*2.2);hero.body.position.y=hero.dest?.065*Math.sin(hero.progress*Math.PI):0;
      pickups.forEach((p,i)=>{p.root.rotation.y=anim*1.25+i;p.root.position.y=.51+.09*Math.sin(anim*2+i);p.halo.scale.setScalar(1+.11*Math.sin(anim*3+i));});
      if(collected.size===3)room.hinge.rotation.y=Math.max(-1.45,room.hinge.rotation.y-Math.min(.06,dt)*3.3);
    }lamp.position.copy(hero.root.position);lamp.position.y=1.40;lamp.position.z+=.25;lamp.intensity=12+Math.sin(anim*5)*.58;
    const points=motes.attributes.position;
    for(let i=0;i<dustCount;i++){const k=i*3;points.setXYZ(i,dust[k]*(level.w-1)+.20*Math.sin(anim*.34+i),dust[k+1]+Math.sin(anim*.75+i)*.14,dust[k+2]*(level.d-1)+.13*Math.cos(anim*.32+i));}
    points.needsUpdate=true;
    portal.intensity=collected.size===3?18+2*Math.sin(anim*2.8):12;
    aura.position.copy(ghost.root.position);aura.position.y=1.85;aura.position.z+=.85;
    renderer.render(scene,camera);requestAnimationFrame(frame);}
  const select=$('firstTheme');
  for(const [i,t] of themes.entries())select.add(new Option(t.name,String(i)));
  function preview(){const choice=select.value==='random'?Math.floor(Math.random()*themes.length):Number(select.value);
    remainingThemes=themes.map((_,i)=>i).filter(i=>i!==choice);loadLevel(choice);$('story').textContent=theme.line;}
  select.onchange=preview;preview();requestAnimationFrame(frame);
}
try{boot();}catch(error){$('story').textContent='婚房需要 WebGL 2。请用启用图形加速的 Edge 或 Chrome 打开。';$('action').disabled=true;console.error(error);}
