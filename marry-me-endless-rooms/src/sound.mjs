// The room tone and voice are synthesized locally. Each sob follows a different breath contour.
export function soundtrack(){
  let ctx,bus,echo,active=false,enabled=true,nextNote=0,nextSob=0,nextDraft=0,beat=0;
  const voices=new Set(),rand=(a,b)=>a+Math.random()*(b-a);
  function ensure(){
    if(!ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
      ctx=new Audio();bus=ctx.createGain();bus.gain.value=.0001;bus.connect(ctx.destination);
      echo=ctx.createDelay(.9);echo.delayTime.value=.32;const wet=ctx.createGain();wet.gain.value=.23;echo.connect(wet);wet.connect(bus);}
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }
  function live(){return enabled&&active&&ctx;}
  function send(o,g,filter,pan){
    const p=ctx.createStereoPanner?ctx.createStereoPanner():ctx.createGain();if(p.pan)p.pan.value=pan;
    if(filter){o.connect(filter);filter.connect(g);}else o.connect(g);
    g.connect(p);p.connect(bus);p.connect(echo);voices.add(o);
    o.onended=()=>{voices.delete(o);o.disconnect();filter?.disconnect();g.disconnect();p.disconnect();};
  }
  function tone(freq,duration,volume=.05,delay=0,type='sine',pan=0){
    if(!live())return;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay;
    o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+Math.min(.22,duration*.14));
    g.gain.exponentialRampToValueAtTime(.0001,t+duration);send(o,g,null,pan);o.start(t);o.stop(t+duration+.02);
  }
  function breath(base,pan){
    const t=ctx.currentTime+.02,len=3.8,o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();
    o.type='sawtooth';o.frequency.setValueAtTime(base,t);o.frequency.exponentialRampToValueAtTime(base*.974,t+len);
    f.type='bandpass';f.Q.value=4.5;f.frequency.setValueAtTime(230,t);f.frequency.exponentialRampToValueAtTime(680,t+1.8);f.frequency.exponentialRampToValueAtTime(189,t+len);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+1.7);g.gain.exponentialRampToValueAtTime(.0001,t+len);
    send(o,g,f,pan);o.start(t);o.stop(t+len+.02);
  }
  function sob(level,near){
    const base=rand(242,295),pan=rand(-.82,.82),at=ctx.currentTime+.02;
    let offset=0;for(let i=0;i<3;i++){
      const t=at+offset,len=rand(.48,.88),pitch=base*rand(.92,1.1);offset+=len+rand(.08,.24);
      // Two moving vocal formants shape the rising intake and falling voiced exhale.
      for(const [hz,vol] of [[730,.065],[1260,.036]]){
        const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();o.type='sawtooth';
        o.frequency.setValueAtTime(pitch*.73,t);o.frequency.exponentialRampToValueAtTime(pitch*1.19,t+.16);
        for(let n=1;n<=8;n++)o.frequency.linearRampToValueAtTime(pitch*(1.17-.041*n+.034*Math.sin(2.5*n)),t+.16+(len-.16)*n/8);
        f.type='bandpass';f.Q.value=5;f.frequency.setValueAtTime(hz,t);f.frequency.linearRampToValueAtTime(hz*.69,t+len);
        g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*(near?1.25:1),t+.14);g.gain.exponentialRampToValueAtTime(.0001,t+len);
        send(o,g,f,pan);o.start(t);o.stop(t+len+.02);
      }
    }
  }
  function setActive(value){
    active=value;if(!ctx)return;
    const now=ctx.currentTime;bus.gain.cancelScheduledValues(now);bus.gain.setTargetAtTime(live()?.67:.0001,now,.025);
    if(!value||!enabled)for(const o of voices)try{o.stop(now+.07);}catch{}
  }
  return {
    start(){if(enabled)ensure();setActive(true);},
    pause(){setActive(false);},
    toggle(){enabled=!enabled;if(enabled)ensure();setActive(active);return enabled;},
    reset(){setActive(false);nextNote=0;nextDraft=1;nextSob=rand(4.5,8);beat=0;},tone,
    tick(time,level,near,remaining,progress=0,twinGap=Infinity,exitDistance=Infinity,ghostPan=0,twinPan=0){
      if(!live())return;
      if(time>=nextNote){
        const base=[110,98,123.47,103.83,82.41,92.5][level%6],notes=[[0,7,1,5],[0,3,7,1],[0,5,1,7],[0,1,6,3],[0,6,1,3],[0,2,6,1]][level%6];
        if(beat%4===0){tone(base/2,4,.105);tone(base*.505,3.6,.065,.12);tone(base*.707,3.4,.045,.2,'triangle');}
        tone(base*2**(notes[beat%4]/12),1.7,.037,.12,'triangle',(beat%2-.5)*.6);
        if(beat%4===2){
          const timbre=['triangle','sine','triangle','sine'][level%4],f=base*[2.12,3.01,1.887,2.828][level%4];
          tone(f,2.9,.033,.22,timbre,-.62);tone(f*.992,3.1,.023,.45,'sine',.62);
        }
        const bells=[0,3,7,6,1,8,3,1];const bell=base*4*2**(bells[beat%8]/12);tone(bell,.9,.055,.04,'sine');tone(bell*2.013,.45,.018,.04,'sine');if(progress>=2){tone(43,.85,.09,0,'triangle');tone(137+Math.random()*15,.16,.025,.12,'sawtooth');}if(twinGap<5){tone(83,.20,.06,0,'triangle',twinPan);tone(62,.22,.055,.32,'triangle',ghostPan);}if(near||remaining<=15||progress===3){tone(59,.19,.12);tone(51,.21,.07,.23);}
        if(near){tone(107,.12,.035,0,'triangle',ghostPan);tone(79,.18,.03,.22,'triangle',ghostPan);} if(progress===3&&exitDistance<8){tone(191+Math.random()*12,.35,.025,0,'sawtooth');tone(48,.4,.055,.12,'triangle');} nextNote=time+(progress===3?.48+.22*Math.min(1,exitDistance/10):near?.80:progress===2?1.10:remaining<=15?1.05:1.76);beat++;
      }
      if(time>=nextDraft){breath([57,49,62,52][level%4],rand(-.8,.8));nextDraft=time+rand(5.6,9.2);}
      if(time>=nextSob){sob(level,near);nextSob=time+(near?rand(4.8,8):rand(8,15));}
    },
    caught(){tone(66,1.45,.19);tone(70,1.1,.105,.03,'triangle');tone(390,.72,.04,.08);}
  };
}
