import { T, group, rbox, sphere, cyl, torus, mat, canvasTex, mergeInto } from './kit.mjs';


const wine='#76313e', silk='#ae4856', blush='#d99997', ivory='#f5dfbf', gold='#c7a15d', oak='#6a4444', ebony='#332c3b', jade='#34706a';
const brass=mat(gold,{metalness:.48,roughness:.33});
let surfaceCache;
function surfaces(){
 if(surfaceCache)return surfaceCache;
 const noise=canvasTex(256,256,(c,w,h)=>{let seed=713;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);c.fillStyle='#b0a99f';c.fillRect(0,0,w,h);for(let i=0;i<6500;i++){const v=100+Math.floor(rnd()*110);c.fillStyle='rgba('+v+','+v+','+v+',.15)';c.fillRect(rnd()*w,rnd()*h,1+rnd()*4,1+rnd()*3);}for(let i=0;i<14;i++){let x=rnd()*w,y=rnd()*h;c.beginPath();c.moveTo(x,y);for(let j=0;j<6;j++){x+=(rnd()-.5)*22;y+=rnd()*13;c.lineTo(x,y);}c.strokeStyle='rgba(47,35,39,.55)';c.lineWidth=.8;c.stroke();}},{srgb:false});
 const fabric=canvasTex(128,128,(c,w,h)=>{c.fillStyle='#aaa';c.fillRect(0,0,w,h);for(let i=0;i<w;i+=3){c.fillStyle='#777';c.fillRect(i,0,1,h);c.fillRect(0,i,w,1);}},{srgb:false,repeat:[3,3]});
 const porcelain=mat('#e0cbbc',{physical:true,roughness:.29,clearcoat:.8,clearcoatRoughness:.22});porcelain.bumpMap=noise;porcelain.bumpScale=.022;
 const redPorcelain=mat('#bc8e8e',{physical:true,roughness:.29,clearcoat:.8,clearcoatRoughness:.22});redPorcelain.bumpMap=noise;redPorcelain.bumpScale=.022;
 const fabricM=new Map();
 return surfaceCache={noise,fabric,porcelain,redPorcelain,fabricM};
}
function clothMaterial(color){const a=surfaces();if(!a.fabricM.has(color)){const m=mat(color,{roughness:.91,side:T.DoubleSide});m.bumpMap=a.fabric;m.bumpScale=.018;a.fabricM.set(color,m);}return a.fabricM.get(color);}
function seam(parent,points,color='#403039',radius=.007){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));const m=new T.Mesh(new T.TubeGeometry(curve,16,radius,5,false),mat(color,{roughness:.7}));parent.add(m);return m;}
const glow=c=>mat(c,{emissive:c,emissiveIntensity:.7});
const box=(p,x,y,z,w,h,d,c)=>rbox(p,x,y,z,w,h,d,c,.045,2);
function ring(p,x,y,z,rad,tube,color=brass){return torus(p,x,y,z,rad,tube,color,24);}
function rose(p,x,y,z,s=.12){
  const g=group(p,x,y,z);
  for(let j=0;j<5;j++){const a=j*2.4;const petal=sphere(g,Math.cos(a)*s*.5,j*.013,Math.sin(a)*s*.5,s*.68,s*.68,s*.36,j%2?silk:wine,10);petal.rotation.y=-a;}
  sphere(g,0,s*.5,0,s*.46,s*.5,s*.46,blush,10);return g;
}
function candle(p,x,y,z,h,flames){
  cyl(p,x,y+.035,z,.12,.16,.07,brass);cyl(p,x,y+h/2,z,.07,.08,h,ivory);
  const f=sphere(p,x,y+h+.09,z,.065,.13,.065,glow('#ffc46f'),10);f.userData.dyn=true;flames.push(f);
}
function textile(label,bg,fg){
  return canvasTex(256,256,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=3;c.strokeRect(10,10,236,236);c.strokeRect(18,18,220,220);
    c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='bold 142px "Microsoft YaHei",serif';c.fillText(label,128,134);});
}
function panel(p,x,y,z,w,h,map){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.8}));m.position.set(x,y,z);p.add(m);}
function drape(p,x,y,z,w,h,col){
  const g=new T.PlaneGeometry(w,h,28,12);const pos=g.attributes.position;
  for(let i=0;i<pos.count;i++){const u=pos.getX(i)/w+.5,v=pos.getY(i)/h+.5;pos.setZ(i,.09*Math.cos(u*Math.PI*10));pos.setX(i,(u-.5)*w*(.68+.32*Math.abs(2*v-1)));pos.setY(i,pos.getY(i)+.08*Math.cos(u*10*Math.PI)*(1-v));}
  g.computeVertexNormals();const m=new T.Mesh(g,clothMaterial(col));m.position.set(x,y,z);p.add(m);return m;
}
function windowBay(p,x,t){
  const g=group(p,x,0,-.38),ch=t.id==='chapel',jp=t.id==='kyoto';
  box(g,0,1.33,0,2.35,1.97,.16,t.wood);
  const pane=mat(t.light,{emissive:t.light,emissiveIntensity:.55});
  box(g,0,1.36,.105,2.12,1.68,.05,pane);
  if(t.id==='lagoon'){
    for(const k of [-.65,0,.65]){
      cyl(g,k,1.25,.18,.08,.11,1.42,t.trim,8);const a=ring(g,k,1.90,.16,.31,.05,brass);a.scale.y=1.32;
      sphere(g,k,1.22,.15,.21,.4,.03,mat('#366f80',{emissive:'#235d70',emissiveIntensity:.7}),12);
    }
  }else if(ch){
    for(let i=0;i<5;i++)for(let j=0;j<3;j++){
      const col=['#6664aa','#ae617b','#488790','#9a7c55'][(i+j*2)%4];
      box(g,(i-2)*.42,.84+j*.52,.15,.38,.47,.04,mat(col,{emissive:col,emissiveIntensity:.8}));
    }
    const outline=new T.Shape();outline.moveTo(-1.1,0);outline.quadraticCurveTo(-.99,.59,0,1.04);outline.quadraticCurveTo(.99,.59,1.1,0);outline.closePath();
    const arch=new T.Mesh(new T.ShapeGeometry(outline),mat('#7275a0',{emissive:'#5b598f',emissiveIntensity:.76}));arch.position.set(0,2.08,.13);g.add(arch);
    const rosette=ring(g,0,2.42,.17,.23,.029,brass);for(let j=0;j<4;j++){const bar=box(g,0,2.42,.18,.025,.44,.034,t.trim);bar.rotation.z=j*Math.PI/4;}
    for(const x of [-.72,.72])box(g,x,1.35,.17,.09,1.8,.09,t.wood);
  }else{
    for(let j=1;j<(jp?7:4);j++)box(g,-1.06+j*2.12/(jp?7:4),1.36,.15,.045,1.68,.06,t.wood);
    for(let j=1;j<(jp?4:2);j++)box(g,0,.52+j*1.68/(jp?4:2),.15,2.12,.042,.06,t.wood);
    if(!jp)for(const sign of [-1,1]){drape(g,sign*1.17,1.45,.28,.56,1.86,wine);const l=sphere(g,sign*1.39,1.68,.33,.19,.25,.19,glow('#c1493e'));cyl(g,l.position.x,1.39,.33,.045,.025,.16,brass);}
  }
}
function regionalProp(p,f,t,flames){
  const w=f.w-.14,d=f.d-.16;
  if(f.kind==='masquerade'){
    box(p,0,.18,0,w,.35,d,t.wood);
    for(const k of [-.8,0,.8]){cyl(p,k,.77,0,.04,.07,.94,brass);
      sphere(p,k,1.15,0,.24,.27,.11,k===0?t.trim:'#c9bdab',16);
      for(const sign of [-1,1])sphere(p,k+sign*.09,1.19,.103,.054,.025,.014,'#2a2531',10);}
  }else if(f.kind==='mooring'){
    box(p,0,.08,0,w,.14,d,'#365561');
    for(const k of [-.48,.48]){cyl(p,k,.69,k*.7,.16,.19,1.35,t.wood);
      for(let j=0;j<4;j++)cyl(p,k,.24+j*.3,k*.7,.19,.19,.11,t.accent);sphere(p,k,1.39,k*.7,.17,.13,.17,brass);}
  }else if(f.kind==='velvet'){
    box(p,0,.29,0,w,.44,d,t.wood);box(p,0,.56,.06,w,.2,d*.86,t.accent);
    for(const k of [-1,1])sphere(p,k*(w/2-.13),.75,0,.14,.28,d*.46,t.trim);
    box(p,0,.9,-d*.41,w,.6,.17,t.accent);
  }else if(f.kind==='pew'){
    box(p,0,.48,.03,w,.17,.68,t.wood);box(p,0,.81,-.31,w,.61,.14,t.wood);
    for(const x of [-1,1])box(p,x*(w/2-.12),.39,0,.2,.78,.79,t.trim);
  }else if(f.kind==='organ'){
    box(p,0,.51,0,w,.96,d,t.wood);
    for(let i=-4;i<=4;i++){const h=1.25-.15*Math.abs(i);cyl(p,i*.27,1+h/2,-.35,.095,.095,h,brass);}
    for(let i=-6;i<=6;i++)box(p,i*.16,1,.48,.146,.08,.42,ivory);
  }else if(f.kind==='font'){
    cyl(p,0,.29,0,.29,.64,.56,t.wood,8);cyl(p,0,.67,0,.82,.30,.38,t.trim,8);
    cyl(p,0,.87,0,.62,.58,.038,mat('#7592a7',{metalness:.35}),16);
  }else if(f.kind==='shoji'){
    box(p,0,.15,0,w,.24,d,t.wood);box(p,0,.86,0,w,1.35,.12,'#ab9c7e');
    for(let i=0;i<=f.w*2;i++)box(p,-w/2+i*w/(f.w*2),.86,.08,.055,1.44,.08,t.wood);
    for(const y of [.25,.71,1.15,1.54])box(p,0,y,.09,w,.065,.085,t.wood);
  }else if(f.kind==='tea'||f.kind==='chest'){
    box(p,0,.22,0,w,.43,d,t.wood);box(p,0,.47,0,w+.035,.1,d+.035,t.accent);
    if(f.kind==='tea'){sphere(p,0,.66,0,.24,.18,.21,'#545b59');ring(p,0,.87,0,.13,.028);for(const x of [-.65,.65])cyl(p,x,.60,.2,.12,.08,.17,ivory);}
    else for(let i=0;i<3;i++){box(p,(i-1)*.84,.25,d/2,.76,.27,.05,'#674b41');box(p,(i-1)*.84,.28,d/2+.04,.22,.045,.05,brass);}
  }else if(f.kind==='bonsai'){
    box(p,0,.29,0,w,.54,d,t.wood);cyl(p,0,.65,0,.48,.32,.22,'#8a7463',8);
    for(let i=0;i<3;i++){const k=(i-1)*.28;const branch=cyl(p,k,.92+.04*i,0,.065,.10,.52,t.wood);branch.rotation.z=-k;
      sphere(p,k*1.6,1.16+.14*(i%2),.02,.46,.21,.35,t.accent,12);}
  }else if(f.kind==='lantern'){
    cyl(p,0,.46,0,.10,.18,.92,t.wood);box(p,0,1.12,0,.51,.52,.50,glow('#d4b386'));
    for(const x of [-.25,.25])box(p,x,1.12,.25,.045,.56,.05,t.wood);
    cyl(p,0,1.45,0,.10,.47,.23,t.wood,4).rotation.y=Math.PI/4;
  }else{
    box(p,0,.19,0,w,.33,d,t.wood);for(const x of [-.55,0,.55])candle(p,x,.37,0,.53-Math.abs(x)*.3,flames);
  }
}
export function buildRoom(scene,level){
  const {theme:t,w,d,door,furniture}=level,stage=group(scene),flames=[],cx=(w-1)/2,cz=(d-1)/2;
  box(stage,cx,-.34,cz,w+.42,.59,d+.42,'#24222c');box(stage,cx,-.095,cz,w+.27,.10,d+.27,t.wood);
  const depth=t.id==='silk'?.75:1,step=t.id==='chapel'?1.9:3.1;
  for(let j=0;j<Math.ceil(d/depth);j++){const dz=Math.min(depth,d-j*depth);
    for(let x=-.5-(j%2)*step/2;x<w-.5;x+=step){const l=Math.max(x,-.5),r=Math.min(w-.5,x+step);if(r-l>.03)box(stage,(l+r)/2,-.04,-.5+j*depth+dz/2,r-l-.018,.081,dz-.016,t.floor[Math.abs(j+Math.round(x*2))%3]);}}
  box(stage,cx,1.12,-.66,w+.4,2.32,.23,t.wall);box(stage,cx,2.30,-.66,w+.52,.12,.29,t.trim);
  for(let x=0;x<w;x+=2)box(stage,x,.68,-.48,.08,1.35,.13,t.wood);
  for(const x of [-.60,w-.40]){box(stage,x,.28,cz,.20,.61,d+.32,t.wood);box(stage,x,.59,cz,.23,.05,d+.35,t.trim);}
  for(let x=1.5;x<w-1;x+=3.9)if(Math.abs(x-door.x)>2.2)windowBay(stage,x,t);
  box(stage,door.x,1.09,-.42,1.83,2.22,.18,t.trim);
  const hinge=group(scene,door.x-.79,0,-.28);box(hinge,.79,1.06,0,1.60,2.12,.16,t.wood);
  const sign=group(hinge,.79,1.38,.10);if(t.id==='silk')sign.rotation.z=Math.PI/4;
  box(sign,0,0,0,.80,.8,.05,t.accent);
  panel(hinge,.79,1.37,.145,.58,.58,textile(t.mark,t.accent,'#ffe1a4'));
  sphere(hinge,1.39,.9,.13,.058,.058,.058,glow('#ffc277'));
  box(stage,door.x,.031,.04,1.65,.057,.71,t.trim);
  const runner=t.id==='silk'?'#612838':t.id==='chapel'?'#393650':'#424e44';
  box(stage,door.x,.013,cz,2.27,.025,d-.6,runner);
  for(const side of [-1,1])box(stage,door.x+side*1.03,.031,cz,.031,.013,d-.7,t.trim);
  for(const f of furniture){
    const p=group(stage,f.x+(f.w-1)/2,0,f.z+(f.d-1)/2);
    if(t.id!=='silk'){regionalProp(p,f,t,flames);}else if(f.kind==='bed'){
      box(p,0,.34,0,2.77,.53,2.9,oak);box(p,0,.66,0,2.68,.27,2.82,ivory);box(p,0,.84,.36,2.71,.16,1.97,silk);
      for(const x of [-.66,.66])box(p,x,.85,-.91,1.05,.23,.53,blush);
      for(const x of [-1.32,1.32])for(const z of [-1.36,1.36]){cyl(p,x,1.14,z,.055,.08,2.28,brass);sphere(p,x,2.31,z,.12,.13,.12,brass);}
      box(p,0,2.22,-1.34,2.78,.11,.12,brass);box(p,0,2.22,1.34,2.78,.11,.12,brass);
      drape(p,0,1.54,-1.32,2.67,1.27,wine);for(const x of [-1.12,1.12])drape(p,x,1.48,1.35,.48,1.5,silk);
    }else if(f.kind==='lanternPair'){
      box(p,0,.12,0,1.85,.21,.74,oak);
      for(const x of [-.55,.55]){cyl(p,x,.74,0,.05,.075,1.32,brass);sphere(p,x,1.27,0,.28,.37,.27,glow('#c44440'));for(const y of [1.02,1.51])cyl(p,x,y,0,.19,.19,.04,brass);
        cyl(p,x,.84,0,.035,.05,.23,silk);}
    }else if(f.kind==='wardrobe'){
      box(p,0,.87,0,2.75,1.74,1.68,oak);box(p,0,1.79,0,2.89,.13,1.8,ebony);
      for(const x of [-.88,0,.88]){box(p,x,.88,.85,.79,1.49,.08,'#754853');box(p,x,.93,.91,.62,1.17,.035,ebony);ring(p,x+.19,.82,.96,.07,.017);}
    }else if(f.kind==='screen'){
      for(let j=0;j<3;j++){const g=group(p,(j-1)*.56,0,(j%2)*.34);g.rotation.y=(j%2?1:-1)*.34;box(g,0,.7,0,.59,1.4,.13,brass);panel(g,0,.74,.075,.51,1.15,textile(j===1?'月':'花','#71414d','#d6a58c'));}
      box(p,0,.13,.25,1.84,.25,1.65,oak);
    }else{
      const w=f.w-.12,d=f.d-.12;
      for(const x of [-1,1])for(const z of [-1,1])box(p,x*(w/2-.12),.33,z*(d/2-.12),.15,.66,.15,oak);
      box(p,0,.7,0,w,.15,d,oak);box(p,0,.79,0,w*.43,.035,d+.02,wine);
      if(f.kind==='vanity'){const mirror=new T.Mesh(new T.CircleGeometry(.52,40),mat('#89a7a8',{metalness:.22,roughness:.25}));mirror.position.set(0,1.35,-.42);p.add(mirror);ring(p,0,1.35,-.41,.54,.045);}
      for(const x of [-1,1])candle(p,x*(w/2-.25),.8,-.13,.40+.08*x,flames);
      if(f.kind==='banquet'){for(const x of [-.85,.85])for(const z of [-.48,.49])cyl(p,x,.81,z,.21,.19,.045,ivory);for(let j=0;j<7;j++)rose(p,Math.sin(j*2)*.23,.91+Math.cos(j)*.07,Math.cos(j*2)*.19);}
    }
  }
  // Dusty framed wedding portraits and hairline wall damage, outside the collision grid.
  for(let x=1;x<w-1;x+=4.6){if(Math.abs(x-door.x)<2)continue;box(stage,x,1.77,-.48,.66,.82,.08,brass);panel(stage,x,1.77,-.425,.55,.71,textile('◇','#302631','#8b7770'));}
  for(let j=0;j<Math.floor(w/2);j++){const x=.4+j*1.9;if(Math.abs(x-door.x)<1.2)continue;seam(stage,[[x,2.17,-.53],[x+.09,1.94,-.53],[x-.05,1.78,-.53],[x+.17,1.58,-.53]],'#241d25',.012);}
  mergeInto(stage);
  return {flames,hinge};
}
export function makePerson(scene,bride,t){
  const root=group(scene), body=group(root);const skin=bride?'#ebe1d0':'#d7a584',hair=bride?'#302536':'#402e33';
  if(bride){
    const pts=[[.11,.06],[.46,.08],[.44,.19],[.3,.54],[.17,.79],[.23,.96],[.15,1.03]].map(([r,y])=>new T.Vector2(r,y));
    const dress=new T.Mesh(new T.LatheGeometry(pts,28),clothMaterial(t.veil));body.add(dress);
    const hem=ring(body,0,.12,0,.432,.025);hem.rotation.x=Math.PI/2;
  }else{box(body,0,.51,0,.44,.52,.34,jade);for(const sign of [-1,1])box(body,sign*.12,.18,.02,.15,.31,.21,ebony);box(body,0,.55,.18,.07,.32,.036,ivory);}
  const head=bride?1.20:.94;
  sphere(body,0,head,0,.25,.27,.23,skin);sphere(body,0,head+.13,-.05,.265,.19,.23,hair);
  for(const sign of [-1,1]){sphere(body,sign*.088,head+.004,.215,.027,.037,.023,hair);sphere(body,sign*.24,head-.43,.04,.084,.19,.09,bride?t.veil:jade);}
  if(bride){
    // Original porcelain automaton bride, with exposed articulated facial plates.
    const face=t.twin?surfaces().redPorcelain:surfaces().porcelain; const faceRig=group(body);faceRig.userData.dyn=true; const headStart=body.children.length;
    const dark=mat('#211b2a',{roughness:.6});
    const chrome=mat('#635564',{metalness:.75,roughness:.27});
    sphere(body,0,1.25,.035,.34,.32,.29,face,40);
    const jaw=group(faceRig,0,1.12,.18);jaw.userData.dyn=true;sphere(jaw,0,-.02,.01,.245,.12,.16,face,32);
    sphere(body,0,1.14,.302,.17,.048,.035,dark,24);
    for(let j=-3;j<=3;j++){box(body,j*.043,1.155,.331,.035,.034,.025,'#e4d8ba');box(jaw,j*.043,-.045,.15,.034,.026,.025,'#c1b19c');}
    const eyes=[];for(const k of [-1,1]){
      sphere(body,k*.135,1.30,.265,.11,.105,.055,dark,24);
      sphere(body,k*.135,1.30,.307,.073,.076,.046,mat('#e6dbcc',{roughness:.16}),24);
      const eye=group(faceRig,k*.135,1.30,.347);eye.userData.dyn=true;eyes.push(eye);
      sphere(eye,0,0,0,.043,.047,.018,glow(t.twin?'#e64a46':'#8abce8'),24);
      sphere(eye,0,0,.014,.022,.026,.012,'#100b16',20);
      sphere(eye,k*.013,.023,.027,.012,.012,.008,'#ffffff',12);
      const lid=sphere(body,k*.135,1.36,.294,.111,.042,.067,face,24);lid.rotation.z=k*(t.twin?.18:-.12);
      seam(body,[[k*.29,1.27,.17],[k*.25,1.19,.24],[k*.21,1.10,.25]]);
      seam(body,[[k*.18,1.48,.17],[k*.15,1.44,.23],[k*.20,1.40,.23]],'#766063',.004);
      sphere(body,k*.22,1.19,.254,.07,.055,.025,mat('#a04b53',{roughness:.45}),20);
      sphere(body,k*.33,1.25,0,.075,.11,.075,chrome);
      sphere(body,k*.24,.76,.04,.095,.095,.095,chrome);
      sphere(body,k*.28,.54,.04,.073,.073,.073,chrome);
      cyl(body,k*.28,.42,.04,.047,.047,.22,face,12);
      drape(body,k*.30,1.18,-.04,.26,.75,t.veil);
    }
    sphere(body,0,1.23,.306,.058,.047,.063,face);
    sphere(body,0,1.49,-.045,.32,.13,.25,t.veil);
    drape(body,0,1.07,-.20,.91,1.0,t.veil);
    for(let i=-3;i<=3;i++)rose(body,i*.075,1.48+.025*(3-Math.abs(i)),.13,.066);
    for(let j=0;j<12;j++){const a=j*Math.PI/6; sphere(body,Math.cos(a)*.32,.26,Math.sin(a)*.32,.035,.035,.035,brass,10);}
    rose(body,0,.78,.29,.16);for(const m of body.children.slice(headStart)){if(m.position.y>=1.07)faceRig.add(m);}root.userData.faceRig=faceRig;root.userData.eyes=eyes;root.userData.jaw=jaw;
  }else{sphere(body,.32,.53,.18,.104,.13,.1,glow('#ffe29f'));ring(body,.32,.66,.18,.052,.012);}
  const shadow=new T.Mesh(new T.CircleGeometry(bride?.45:.31,24),new T.MeshBasicMaterial({color:'#211a27',transparent:true,opacity:.38,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.046;root.add(shadow);
  mergeInto(body);return {root,body,faceRig:root.userData.faceRig,eyes:root.userData.eyes,jaw:root.userData.jaw};
}
export function makeToken(scene,t){
  const root=group(scene,t.x,.54,t.z);
  if(t.kind==='ring'){ring(root,0,0,0,.23,.054);const gem=new T.Mesh(new T.OctahedronGeometry(.12),mat('#a6e2d4',{emissive:'#62978c',emissiveIntensity:.65}));gem.position.y=.242;root.add(gem);}
  if(t.kind==='key'){ring(root,-.19,.10,0,.105,.034);box(root,.08,.10,0,.38,.065,.06,brass);box(root,.21,.03,0,.055,.16,.061,brass);root.rotation.z=.45;}
  if(t.kind==='flower'){for(let j=0;j<5;j++)rose(root,Math.sin(j*2.4)*.12,.12+Math.cos(j)*.045,Math.cos(j*2.4)*.11,.14);cyl(root,0,-.06,0,.095,.035,.3,jade);}
  const halo=ring(scene,t.x,.06,t.z,.40,.038,mat('#ffe5a0',{emissive:'#ffca50',emissiveIntensity:1.8}));halo.rotation.x=-Math.PI/2;
  const marker=new T.Mesh(new T.OctahedronGeometry(.068),new T.MeshBasicMaterial({color:'#ffe4ab',depthTest:false,depthWrite:false}));marker.position.y=.62;marker.scale.setScalar(1.5);marker.renderOrder=4;root.add(marker);for(let j=0;j<7;j++){const a=j*2.4;const spark=sphere(root,Math.cos(a)*.38,.2+(.12*(j%3)),Math.sin(a)*.38,.025,.045,.025,glow('#ffd37b'),8);spark.castShadow=false;}
  return {root,halo};
}
