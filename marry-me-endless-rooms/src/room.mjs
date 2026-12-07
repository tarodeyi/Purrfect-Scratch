export const themes = [
  {id:'silk',name:'江南 · 喜堂',bride:'红盖头新娘',mark:'囍',wake:8,speed:2.6,seconds:82,w:19,d:15,count:15,
   wall:'#42202c',wood:'#59343b',accent:'#ae3443',veil:'#961e32',trim:'#c69959',light:'#a6b3e8',floor:['#654646','#6e4b48','#594049'],line:'绣鞋停在帘后。是谁在替她哭？'},
  {id:'chapel',name:'山城 · 钟楼教堂',bride:'白纱新娘',mark:'✧',wake:6,speed:2.92,seconds:73,w:21,d:16,count:19,
   wall:'#343444',wood:'#49404a',accent:'#636a8e',veil:'#ddd8d7',trim:'#ae9a79',light:'#99b5ff',floor:['#535361','#646071','#494756'],line:'风琴停了，长椅尽头的白纱还在呼吸。'},
  {id:'kyoto',name:'京都 · 雨夜町屋',bride:'白无垢新娘',mark:'結',wake:5,speed:3.16,seconds:65,w:23,d:17,count:23,
   wall:'#344341',wood:'#463e3b',accent:'#516758',veil:'#e5e1cd',trim:'#c0a478',light:'#9accc1',floor:['#6b6956','#5a604e','#79755c'],line:'雨敲着纸窗。白色角隐下面，传来另一阵呼吸。'},
  {id:'lagoon',name:'威尼斯 · 潮汐舞厅',bride:'金面新娘',mark:'◇',wake:7,speed:2.82,seconds:78,w:21,d:17,count:19,
   wall:'#233d50',wood:'#49394a',accent:'#357e81',veil:'#46767c',trim:'#c3a46e',light:'#8bcdd3',floor:['#466063','#635765','#56626a'],line:'潮水拍着门槛。半张金面具在镜廊里转了过来。'}
];
export const same=(a,b)=>a.x===b.x&&a.z===b.z;
const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
export function makeLevel(index,rng=Math.random){
  const theme=themes[index],{w,d}=theme,n=w*d,grid=new Uint8Array(n),furniture=[];
  const rand=(a,b)=>a+Math.floor(rng()*(b-a+1));
  const start={x:rand(2,w-3),z:d-1},door={x:rand(3,w-4),z:0};
  const altar={x:start.x<w/2?w-3:2,z:2};
  const id=(x,z)=>z*w+x, open=(x,z)=>x>=0&&z>=0&&x<w&&z<d&&!grid[id(x,z)];
  function flood(a,stop=-1){
    const prev=new Int16Array(n).fill(-1),dist=new Int16Array(n).fill(-1),q=new Int16Array(n);
    let head=0,end=1;q[0]=id(a.x,a.z);prev[q[0]]=q[0];dist[q[0]]=0;
    while(head<end){
      const cur=q[head++];if(cur===stop)break;
      for(const [dx,dz] of dirs){const x=cur%w+dx,z=Math.floor(cur/w)+dz,v=id(x,z);
        if(!open(x,z)||prev[v]>=0)continue;prev[v]=cur;dist[v]=dist[cur]+1;q[end++]=v;}
    }
    return {prev,dist,count:end};
  }
  function route(a,b){if(!open(b.x,b.z)||same(a,b))return [];
    let v=id(b.x,b.z);const from=id(a.x,a.z),{prev}=flood(a,v),out=[];
    if(prev[v]<0)return [];while(v!==from){out.push({x:v%w,z:Math.floor(v/w)});v=prev[v];}return out.reverse();}
  const plans=[
    [['bed',3,3],['screen',2,2],['wardrobe',3,2],['vanity',2,2],['banquet',3,2],['altar',2,1]],
    [['organ',3,2],['pew',4,1],['pew',3,1],['font',2,2],['pew',3,1],['candles',2,1]],
    [['shoji',3,1],['tea',3,2],['shoji',2,1],['bonsai',2,2],['chest',3,2],['lantern',1,1]],
    [['masquerade',3,1],['mooring',2,2],['velvet',3,2],['candles',2,1],['font',2,2]]
  ][index];let area=0;
  for(let j=0;j<theme.count;j++){
    let [kind,fw,fd]=j<plans.length?plans[j]:plans[rand(0,plans.length-1)];
    if(j>=plans.length&&kind==='bed'){kind='lanternPair';fw=2;fd=1;}
    if(j>=plans.length&&kind==='organ'){kind='pew';fw=4;fd=1;}
    for(let attempt=0;attempt<110;attempt++){
      const x=rand(0,w-fw),z=rand(1,d-fd-1);
      if([start,door,altar].some(p=>p.x>=x-1&&p.x<=x+fw&&p.z>=z-1&&p.z<=z+fd))continue;
      let overlap=false;for(let zz=z;zz<z+fd;zz++)for(let xx=x;xx<x+fw;xx++)if(grid[id(xx,zz)])overlap=true;
      if(overlap)continue;
      function paint(value){for(let zz=z;zz<z+fd;zz++)grid.fill(value,id(x,zz),id(x,zz)+fw);}
      paint(1);if(flood(start).count!==n-area-fw*fd){paint(0);continue;}
      furniture.push({kind,x,z,w:fw,d:fd});area+=fw*fd;break;
    }
  }
  const references=[start,door,altar].map(p=>flood(p).dist);
  const tokens=[['ring','婚戒'],['flower','捧花'],['key','铜钥匙']].map(([kind,name])=>{
    let best=-Infinity,p;
    for(let z=1;z<d-1;z++)for(let x=0;x<w;x++){
      if(!open(x,z)||dirs.filter(([dx,dz])=>open(x+dx,z+dz)).length<2)continue;
      const v=id(x,z),clearance=Math.min(...references.map(dist=>dist[v]));
      if(clearance<2)continue;const score=clearance+rng()*5;
      if(score>best){best=score;p={x,z};}
    }
    references.push(flood(p).dist);return {...p,kind,name};
  });
  return {theme,w,d,door,start,altar,furniture,tokens,open,route};
}
