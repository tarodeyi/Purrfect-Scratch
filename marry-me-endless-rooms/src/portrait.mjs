// A layered paper-theatre portrait for each bride. Canvas coordinates are shared by all three costumes.
export function paintPortrait(canvas,t){
  canvas.width=800;canvas.height=680;const c=canvas.getContext('2d'),silk=t.id==='silk',white=t.id==='chapel';
  function shape(col,draw,stroke,width=1){c.beginPath();draw();c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
  const line=(col,width,draw)=>{c.beginPath();draw();c.strokeStyle=col;c.lineWidth=width;c.stroke();};
  const oval=(x,y,rx,ry,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();};
  function grad(x,y,x2,y2,stops){const g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([n,v])=>g.addColorStop(n,v));return g;}
  const bg=c.createRadialGradient(400,294,20,400,320,460);bg.addColorStop(0,silk?'#593236':'#434352');bg.addColorStop(.70,'#16141d');bg.addColorStop(1,'#07080d');c.fillStyle=bg;c.fillRect(0,0,800,680);
  for(let i=0;i<37;i++){const x=(i*97)%800,y=(i*71)%600;oval(x,y,1+i%3,1+i%3,i%2?'#a396884a':'#b36b6952');}
  const moon=c.createRadialGradient(400,312,110,400,312,229);moon.addColorStop(0,'#aaa79900');moon.addColorStop(.94,'#b7ab9923');moon.addColorStop(1,'#b7ab9900');oval(400,312,232,232,moon);
  shape(grad(200,500,564,700,[[0,'#16141e'],[.41,silk?'#67313b':'#716f72'],[1,'#191722']]),()=>{c.moveTo(68,680);c.quadraticCurveTo(144,555,293,505);c.lineTo(395,458);c.lineTo(512,502);c.quadraticCurveTo(678,544,748,680);});
  oval(400,314,151,193,'#16121b');
  const skin=grad(285,232,533,388,[[0,'#655964'],[.33,'#c3b8aa'],[.59,'#dad0bd'],[1,'#605963']]);
  shape(skin,()=>{c.moveTo(290,241);c.bezierCurveTo(305,162,494,153,516,248);c.bezierCurveTo(527,360,478,445,413,479);c.quadraticCurveTo(398,486,379,476);c.bezierCurveTo(319,447,278,333,290,241);});
  for(const side of [-1,1]){
    c.save();c.translate(400+side*54,310);c.rotate(side*-.13);
    const sh=c.createRadialGradient(0,0,4,0,0,47);sh.addColorStop(0,'#191624');sh.addColorStop(.5,'#493a48de');sh.addColorStop(1,'#51444c00');oval(0,0,48,34,sh);
    shape('#211923',()=>{c.moveTo(-30,1);c.quadraticCurveTo(0,-19,30,-1);c.quadraticCurveTo(1,15,-30,1);});oval(-side*3,0,4.4,4.8,'#dfc7ad');oval(-side*3-1,-1,1.5,1.5,'#fff4d8');
    for(let i=0;i<2;i++)line('#65535caa',2-i*.5,()=>{c.moveTo(i*6,8);c.bezierCurveTo(i*6-2,20,2+i*7,32,i*7-1,41+i*9);});c.restore();
  }
  line('#75636b',2,()=>{c.moveTo(405,315);c.quadraticCurveTo(395,347,392,359);c.quadraticCurveTo(399,365,410,359);});
  shape('#49313d',()=>{c.moveTo(369,391);c.quadraticCurveTo(385,397,400,393);c.quadraticCurveTo(420,396,433,384);c.quadraticCurveTo(408,422,386,406);});
  line('#b18b86',2,()=>{c.moveTo(386,406);c.quadraticCurveTo(403,414,415,403);});
  const cloth=grad(200,200,610,400,[[0,silk?'#341721':'#4c505c'],[.26,silk?'#a03945':'#d2cabe'],[.54,silk?'#6a2632':'#a49fa1'],[.78,silk?'#923740':'#ded8c8'],[1,silk?'#311824':'#565664']]);
  for(const side of [-1,1]){c.save();c.translate(400,0);c.scale(side,1);
    shape(cloth,()=>{c.moveTo(40,130);c.quadraticCurveTo(172,112,181,282);c.quadraticCurveTo(185,413,264,629);c.lineTo(152,581);c.lineTo(111,621);c.quadraticCurveTo(163,417,106,267);c.lineTo(47,210);});
    for(let j=0;j<5;j++)line(silk?'#c9806766':'#f6e6cd66',1.5,()=>{c.moveTo(104+j*8,216);c.quadraticCurveTo(142+j*8,350,147+j*13,555+j*5);});
    c.restore();}
  if(silk){
    shape(cloth,()=>{c.moveTo(223,281);c.quadraticCurveTo(227,144,303,98);c.quadraticCurveTo(406,44,509,102);c.quadraticCurveTo(564,154,578,271);c.lineTo(530,319);c.quadraticCurveTo(479,300,433,274);c.quadraticCurveTo(341,289,270,343);c.lineTo(223,281);},'#c5916c',2);
    for(let i=0;i<23;i++){let x=267+i*12,y=x<433?340-(x-267)*.39:275+(x-433)*.37;line('#c59a70',1.5,()=>{c.moveTo(x,y-6);c.lineTo(x,y+8+i%4*2);});oval(x,y+10+i%4*2,2,3,'#dfb482');}
    c.save();c.translate(400,177);c.rotate(Math.PI/4);c.strokeStyle='#d2a06c';c.lineWidth=2;c.strokeRect(-29,-29,58,58);c.restore();c.textAlign='center';c.fillStyle='#ddb88b';c.font='32px SimSun,serif';c.fillText('囍',400,188);
  }else if(t.id==='lagoon'){
    for(const k of [-1,1]){c.save();c.translate(400,310);c.scale(k,1);
      c.beginPath();c.moveTo(0,-12);c.quadraticCurveTo(48,-62,116,-43);c.quadraticCurveTo(99,18,46,26);c.lineTo(0,9);c.closePath();
      c.moveTo(28,0);c.bezierCurveTo(44,-14,65,-15,83,-4);c.bezierCurveTo(62,9,43,13,28,0);c.closePath();
      c.fillStyle=grad(0,-50,95,35,[[0,'#e4cc96'],[.55,'#b18d53'],[1,'#5d654e']]);c.fill('evenodd');
      for(let j=0;j<5;j++)oval(83+j*4,-28-j,2.2,2.2,'#e6d5ad');c.restore();}
    for(let j=0;j<6;j++){c.save();c.translate(475+j*7,210);c.rotate(.22+j*.11);oval(0,-24,9,47,'#476c6d');line('#bdad81',1,()=>{c.moveTo(0,-62);c.lineTo(0,12);});c.restore();}
  }else if(white){
    for(let i=0;i<13;i++){const x=273+i*21,y=205-49*Math.sin(i*Math.PI/12);for(let j=0;j<5;j++)oval(x+7*Math.cos(j*1.26),y+7*Math.sin(j*1.26),8,6,j%2?'#c6b9b4':'#a69ba5');oval(x,y,4,4,'#e4c7a1');}
    line('#c9bec0',2,()=>{c.moveTo(270,203);c.quadraticCurveTo(394,264,529,207);});
    for(let i=0;i<15;i++){const x=270+i*18.5;oval(x,209+26*Math.sin(i*Math.PI/14),2,3,'#c4bec1');}
  }else{
    shape(cloth,()=>{c.moveTo(246,250);c.bezierCurveTo(233,123,312,64,397,67);c.bezierCurveTo(500,60,559,151,555,252);c.quadraticCurveTo(419,188,252,261);});
    shape('#d2ccba',()=>{c.moveTo(250,239);c.quadraticCurveTo(395,171,550,235);c.lineTo(539,264);c.quadraticCurveTo(406,208,260,275);},'#998f87',2);
    for(const s of [-1,1]){c.save();c.translate(400,0);c.scale(s,1);shape('#cfc9bc',()=>{c.moveTo(90,483);c.lineTo(129,513);c.lineTo(-41,678);c.lineTo(-62,673);},'#9c6865',3);c.restore();}
  }
  // Glossy articulated doll face; original design, not a licensed character.
  const rim=c.createRadialGradient(360,235,20,400,330,190);
  rim.addColorStop(0,'#f4ddc8');rim.addColorStop(.48,'#bba39c');rim.addColorStop(.8,'#77586e');rim.addColorStop(1,'#2d2033');
  oval(400,326,138,161,rim);
  for(const side of [-1,1]){
    const x=400+side*55;
    oval(x,301,49,51,'#281923');oval(x,301,38,39,'#82747a');
    const glass=c.createRadialGradient(x-10,287,3,x,301,34);
    glass.addColorStop(0,'#fff8da');glass.addColorStop(.56,silk?'#d28163':'#c6d9ec');glass.addColorStop(1,'#6c728e');
    oval(x,301,29,31,glass);oval(x+side*3,303,15,19,silk?'#5d151a':'#25476a');
    oval(x+side*3,303,8,12,'#09060d');oval(x-8,289,5,5,'#fff8dc');
    oval(400+side*91,366,29,20,'#96515d');
    line('#54404d',3,()=>{c.moveTo(400+side*125,344);c.quadraticCurveTo(400+side*107,399,400+side*80,420);});
    oval(400+side*134,344,8,10,'#6b6570');
  }
  oval(400,356,20,16,'#c6a3a0');oval(400,403,64,24,'#291720');
  for(let j=-3;j<=3;j++)shape('#d9c7ad',()=>{c.rect(400+j*15-6,387,12,13);},'#89726c',1);
  line('#635060',3,()=>{c.moveTo(335,422);c.quadraticCurveTo(400,465,465,422);});
  const red=c.createLinearGradient(550,0,400,0);red.addColorStop(0,'#e94a3028');red.addColorStop(1,'#e94a3000');c.fillStyle=red;c.fillRect(400,0,400,680);
  const shade=c.createLinearGradient(0,470,0,680);shade.addColorStop(0,'#0b0a1100');shade.addColorStop(1,'#0b0a11');c.fillStyle=shade;c.fillRect(0,465,800,215);
}
