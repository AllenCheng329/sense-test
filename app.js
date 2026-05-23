(function() {
'use strict';

var currentMode = 'color';
var actx = null, masterGain = null;

/* ============ AUDIO ENGINE ============ */
function getCtx() {
  if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
  if (actx.state === 'suspended') actx.resume();
  if (!masterGain) { masterGain = actx.createGain(); masterGain.gain.value = 0.8; masterGain.connect(actx.destination); }
  return actx;
}
var SFX = {
  click: function() { try { var c=getCtx(),t=c.currentTime,f0=330,ms=c.createGain();ms.gain.setValueAtTime(0,t);ms.gain.linearRampToValueAtTime(0.22,t+0.008);ms.gain.linearRampToValueAtTime(0.16,t+0.05);ms.gain.exponentialRampToValueAtTime(0.001,t+0.22);ms.connect(masterGain);[1,2,3,4,6,8].forEach(function(h,i){var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f0*h,t+i*0.003);g.gain.setValueAtTime([0.4,0.3,0.2,0.12,0.07,0.04][i],t+i*0.003);g.gain.exponentialRampToValueAtTime(0.001,t+[0.22,0.16,0.12,0.08,0.06,0.04][i]);o.connect(g);g.connect(ms);o.start(t+i*0.003);o.stop(t+0.26);});}catch(e){} },
  clickClose: function() { try { var c=getCtx(),t=c.currentTime,f0=220,ms=c.createGain();ms.gain.setValueAtTime(0,t);ms.gain.linearRampToValueAtTime(0.18,t+0.01);ms.gain.linearRampToValueAtTime(0.12,t+0.05);ms.gain.exponentialRampToValueAtTime(0.001,t+0.2);var lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;lp.Q.value=0.6;ms.connect(lp);lp.connect(masterGain);[1,2,3,4,5].forEach(function(h,i){var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f0*h,t);o.frequency.exponentialRampToValueAtTime(f0*h*0.88,t+0.15);g.gain.setValueAtTime([0.4,0.3,0.18,0.1,0.06][i],t);g.gain.exponentialRampToValueAtTime(0.001,t+[0.2,0.15,0.1,0.07,0.05][i]);o.connect(g);g.connect(ms);o.start(t);o.stop(t+0.24);});}catch(e){} },
  submit: function() { try { var c=getCtx(),t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(880,t);g.gain.setValueAtTime(0.14,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.12);o.connect(g);g.connect(masterGain);o.start(t);o.stop(t+0.14);}catch(e){} },
  scoreTick: function(prog) { try { var c=getCtx(),t=c.currentTime,f=523*Math.pow(2,prog*2),o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.setValueAtTime(f*1.01,t+0.04);g.gain.setValueAtTime(0.09,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.08);o.connect(g);g.connect(masterGain);o.start(t);o.stop(t+0.1);}catch(e){} },
  scoreLand: function() { try { var c=getCtx(),t=c.currentTime;[1046,1318,1568].forEach(function(f,i){var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f,t+i*0.02);g.gain.setValueAtTime(0.1,t+i*0.02);g.gain.linearRampToValueAtTime(0.08,t+i*0.02+0.08);g.gain.exponentialRampToValueAtTime(0.001,t+i*0.02+0.2);o.connect(g);g.connect(masterGain);o.start(t+i*0.02);o.stop(t+i*0.02+0.55);});}catch(e){} },
  hardOn: function() { try { var c=getCtx(),t=c.currentTime,ms=c.createGain();ms.gain.setValueAtTime(0,t);ms.gain.linearRampToValueAtTime(0.16,t+0.02);ms.gain.linearRampToValueAtTime(0.12,t+0.15);ms.gain.exponentialRampToValueAtTime(0.001,t+0.45);var lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=1.5;lp.frequency.setValueAtTime(400,t);lp.frequency.linearRampToValueAtTime(2200,t+0.15);lp.frequency.linearRampToValueAtTime(600,t+0.4);ms.connect(lp);lp.connect(masterGain);[110,110.8,165,166,220,277].forEach(function(f,i){var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f*0.85,t);o.frequency.linearRampToValueAtTime(f,t+0.08);o.frequency.linearRampToValueAtTime(f*1.02,t+0.25);g.gain.setValueAtTime([0.32,0.28,0.22,0.18,0.12,0.08][i],t);o.connect(g);g.connect(ms);o.start(t);o.stop(t+0.5);});}catch(e){} },
  hardOff: function() { try { var c=getCtx(),t=c.currentTime,ms=c.createGain();ms.gain.setValueAtTime(0,t);ms.gain.linearRampToValueAtTime(0.13,t+0.02);ms.gain.linearRampToValueAtTime(0.08,t+0.12);ms.gain.exponentialRampToValueAtTime(0.001,t+0.35);var lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=1;lp.frequency.setValueAtTime(1800,t);lp.frequency.linearRampToValueAtTime(400,t+0.2);ms.connect(lp);lp.connect(masterGain);[220,220.6,165,165.5,110,82.4].forEach(function(f,i){var o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*0.9,t+0.2);g.gain.setValueAtTime([0.3,0.26,0.22,0.18,0.14,0.1][i],t);o.connect(g);g.connect(ms);o.start(t);o.stop(t+0.4);});}catch(e){} }
};

/* ============ CANVAS WAVES ============ */
var waveCanvases = {}, waveAnims = {};
function initWaveCanvas(id, blur) { var c=document.getElementById(id); if(!c)return; var ctx=c.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2); waveCanvases[id]={canvas:c,ctx:ctx,dpr:dpr,blur:blur,phase:Math.random()*Math.PI*2,t:0}; }
function resizeWaves() { Object.keys(waveCanvases).forEach(function(k){ var wc=waveCanvases[k],w=innerWidth,h=innerHeight; wc.canvas.width=w*wc.dpr;wc.canvas.height=h*wc.dpr;wc.canvas.style.width=w+'px';wc.canvas.style.height=h+'px';wc.w=w;wc.h=h;wc.ctx.setTransform(wc.dpr,0,0,wc.dpr,0,0); }); }
function drawWaveFrame(wc) {
  if(!wc||wc.canvas.style.display==='none')return;
  var ctx=wc.ctx,ww=wc.w,h=wc.h,t=wc.t,phase=wc.phase;
  ctx.clearRect(0,0,ww,h);ctx.lineWidth=wc.blur?2:1;
  ctx.strokeStyle=wc.blur?'rgba(255,255,255,0.08)':'rgba(255,255,255,0.12)';
  for(var row=0;row<3;row++){ctx.beginPath();var baseY=h*(0.3+row*0.25),amp=h*(0.06+row*0.04);
    for(var x=0;x<=ww;x+=3){var nx=x/ww,ny=baseY+Math.sin(nx*10+t*0.001+phase+row)*amp*0.5+Math.sin(nx*5+t*0.0006+phase*2+row)*amp+Math.sin(nx*20+t*0.002+phase*0.3)*amp*0.3;
      if(x===0)ctx.moveTo(x,ny);else ctx.lineTo(x,ny);}ctx.stroke();}
  if(!wc.blur){ctx.beginPath();ctx.fillStyle='rgba(255,255,255,0.016)';
    for(var x=0;x<=ww;x+=6){var nx=x/ww,ny=h*0.55+Math.sin(nx*8+t*0.0008+phase)*h*0.12+Math.sin(nx*3+t*0.0004+phase)*h*0.08;
      if(x===0)ctx.moveTo(x,ny);else ctx.lineTo(x,ny);}ctx.lineTo(ww,h);ctx.lineTo(0,h);ctx.closePath();ctx.fill();}wc.t+=16;
}
function startWave(id){stopWave(id);var wc=waveCanvases[id];if(!wc)return;wc.canvas.style.display='';function frame(){if(!waveAnims[id])return;drawWaveFrame(wc);waveAnims[id]=requestAnimationFrame(frame);}waveAnims[id]=requestAnimationFrame(frame);}
function stopWave(id){if(waveAnims[id]){cancelAnimationFrame(waveAnims[id]);waveAnims[id]=null;}var wc=waveCanvases[id];if(wc)wc.canvas.style.display='none';}
function stopAllWaves(){Object.keys(waveAnims).forEach(function(k){stopWave(k);});}

/* ============ MODE SWITCHING ============ */
var modeContainers = { color: 'game-color', sound: 'game-sound', time: 'game-time' };
function cleanupAllModes() {
  stopAllWaves();
  if (snd && snd._inited) {
    if (snd._stopTone) snd._stopTone(true);
    if (snd.timerInterval) { clearInterval(snd.timerInterval); snd.timerInterval = null; }
    snd.gameActive = false;
  }
  if (clr && clr._inited) {
    if (clr.pickerTimerInterval) { clearInterval(clr.pickerTimerInterval); clr.pickerTimerInterval = null; }
    clr.gameActive = false;
  }
  if (tme && tme._inited) {
    tme.gameActive = false;
    if (tme.timerInterval) { clearInterval(tme.timerInterval); tme.timerInterval = null; }
    var h = document.getElementById('tme-hold-screen');
    if (h && h._holdCleanup) h._holdCleanup();
  }
}
function switchMode(mode) {
  if (currentMode === mode && document.getElementById(modeContainers[mode]).classList.contains('active')) return;
  cleanupAllModes();
  Object.keys(modeContainers).forEach(function(m) {
    var el = document.getElementById(modeContainers[m]);
    if (m === mode) {
      el.classList.add('active');
      el.classList.remove('hidden');
    } else {
      el.classList.remove('active');
      el.classList.add('hidden');
    }
  });
  document.querySelectorAll('.desk-tab').forEach(function(t) {
    t.classList.toggle('active', t.getAttribute('data-mode') === mode);
  });
  currentMode = mode;
  if (mode === 'color') colorInit();
  else if (mode === 'sound') soundInit();
  else if (mode === 'time') timeInit();
}
document.querySelectorAll('.desk-tab').forEach(function(tab) {
  tab.addEventListener('click', function(e) { e.preventDefault(); switchMode(tab.getAttribute('data-mode')); });
});

/* ============ COLOR GAME ============ */
var clr = {};
function colorInit() {
  if (clr._inited) { colorResetIntro(); return; }
  clr._inited = true;
  clr.ROUNDS = 5;
  clr.MODE_LABELS = { easy:'Easy', hard:'Hard', brutal:'Brutal' };
  clr.MODE_CYCLE = ['easy','hard','brutal'];
  clr.state = { round:0, totalScore:0, currentHsb:[0,0,0], pickerHsb:[180,80,90], roundScores:[], playerColors:[], targetColors:[] };
  clr.gameMode = 'easy';
  clr.hardMode = false;
  clr.gameActive = false;
  clr.pickerTimer = 500;
  clr.pickerTimerInterval = null;
  clr._cdSeq = 0;
  clr._stroopSeq = 0;
  clr.screens = [];

  function clrQ(id) { return document.getElementById('clr-'+id); }

  function setClrMode(m) {
    var prev = clr.gameMode;
    clr.gameMode = m; clr.hardMode = (m !== 'easy');
    clrQ('mode-label').textContent = clr.MODE_LABELS[m];
    if (m === 'brutal' && prev !== 'brutal') SFX.hardOn();
    else if (prev === 'brutal' && m !== 'brutal') SFX.hardOff();
  }

  function hsbToRgb(h,s,b){var hh=h/60,c=(b/100)*(s/100),x=c*(1-Math.abs((hh%2)-1)),m=(b/100)-c;var r1,g1,b1;if(hh<1){r1=c;g1=x;b1=0;}else if(hh<2){r1=x;g1=c;b1=0;}else if(hh<3){r1=0;g1=c;b1=x;}else if(hh<4){r1=0;g1=x;b1=c;}else if(hh<5){r1=x;g1=0;b1=c;}else{r1=c;g1=0;b1=x;}return[Math.round((r1+m)*255),Math.round((g1+m)*255),Math.round((b1+m)*255)];}
  function rgbToLab(r,g,b){var rr=r/255,gg=g/255,bb=b/255;rr=rr>0.04045?Math.pow((rr+0.055)/1.055,2.4):rr/12.92;gg=gg>0.04045?Math.pow((gg+0.055)/1.055,2.4):gg/12.92;bb=bb>0.04045?Math.pow((bb+0.055)/1.055,2.4):bb/12.92;var x=(rr*0.4124564+gg*0.3575761+bb*0.1804375)/0.95047,y=(rr*0.2126729+gg*0.7151522+bb*0.0721750),z=(rr*0.0193339+gg*0.1191920+bb*0.9503041)/1.08883;var f=function(t){return t>0.008856?Math.cbrt(t):7.787*t+16/116;};return[116*f(y)-16,500*(f(x)-f(y)),200*(f(y)-f(z))];}
  function deltaE2000(l1,l2){var L1=l1[0],a1=l1[1],b1=l1[2],L2=l2[0],a2=l2[1],b2=l2[2],kL=1,kC=1,kH=1,dLp=L2-L1,Lb=(L1+L2)/2,C1=Math.sqrt(a1*a1+b1*b1),C2=Math.sqrt(a2*a2+b2*b2),Cb=(C1+C2)/2,Cb7=Math.pow(Cb,7),G=0.5*(1-Math.sqrt(Cb7/(Cb7+Math.pow(25,7)))),a1p=a1*(1+G),a2p=a2*(1+G),C1p=Math.sqrt(a1p*a1p+b1*b1),C2p=Math.sqrt(a2p*a2p+b2*b2),Cbp=(C1p+C2p)/2,dCp=C2p-C1p,h1p=Math.atan2(b1,a1p)*180/Math.PI;if(h1p<0)h1p+=360;var h2p=Math.atan2(b2,a2p)*180/Math.PI;if(h2p<0)h2p+=360;var dhp;if(Math.abs(h1p-h2p)<=180)dhp=h2p-h1p;else if(h2p<=h1p)dhp=h2p-h1p+360;else dhp=h2p-h1p-360;var dHp=2*Math.sqrt(C1p*C2p)*Math.sin(dhp*Math.PI/360),Hbp;if(Math.abs(h1p-h2p)<=180)Hbp=(h1p+h2p)/2;else if(h1p+h2p<360)Hbp=(h1p+h2p+360)/2;else Hbp=(h1p+h2p-360)/2;var T=1-0.17*Math.cos((Hbp-30)*Math.PI/180)+0.24*Math.cos(2*Hbp*Math.PI/180)+0.32*Math.cos((3*Hbp+6)*Math.PI/180)-0.20*Math.cos((4*Hbp-63)*Math.PI/180),SL=1+0.015*Math.pow(Lb-50,2)/Math.sqrt(20+Math.pow(Lb-50,2)),SC=1+0.045*Cbp,SH=1+0.015*Cbp*T,Cbp7b=Math.pow(Cbp,7),RT=-2*Math.sqrt(Cbp7b/(Cbp7b+Math.pow(25,7)))*Math.sin(60*Math.exp(-Math.pow((Hbp-275)/25,2))*Math.PI/180);return Math.sqrt(Math.pow(dLp/(kL*SL),2)+Math.pow(dCp/(kC*SC),2)+Math.pow(dHp/(kH*SH),2)+RT*(dCp/(kC*SC))*(dHp/(kH*SH)));}
  function scoreHsb(h1,s1,b1,h2,s2,b2){var rgb1=hsbToRgb(h1,s1,b1),rgb2=hsbToRgb(h2,s2,b2),lab1=rgbToLab(rgb1[0],rgb1[1],rgb1[2]),lab2=rgbToLab(rgb2[0],rgb2[1],rgb2[2]),dE=deltaE2000(lab1,lab2),base=10/(1+Math.pow(dE/25.25,1.55)),hueDiff=Math.min(Math.abs(h1-h2),360-Math.abs(h1-h2)),avgSat=(s1+s2)/2,hueAcc=Math.max(0,1-Math.pow(hueDiff/25,1.5)),satWeightR=Math.min(1,avgSat/30),recovery=(10-base)*hueAcc*satWeightR*0.25,huePenFactor=Math.max(0,(hueDiff-30)/150),satWeightP=Math.min(1,avgSat/40),penalty=base*huePenFactor*satWeightP*0.15,raw=base+recovery-penalty,jitter=raw<9.8?(Math.random()-0.5)*0.08:0;return Math.max(0,Math.min(10,Math.round((raw+jitter)*100)/100));}
  function luminance(r,g,b){return(0.2126*(r/255)+0.7152*(g/255)+0.0722*(b/255));}

  function clrShow(id) { clr.screens.forEach(function(s){s.classList.remove('active');});var el=document.getElementById(id);if(el)el.classList.add('active'); }
  function randomHsb(){var h=Math.floor(Math.random()*360),s=50+Math.floor(Math.random()*45),b=25+Math.floor(Math.random()*40);return[h,s,b];}

  /* Strips */
  var strips = { h:{value:180}, s:{value:80}, b:{value:90} };
  var activeStrip = null;

  function initStrips() {
    ['h','s','b'].forEach(function(ch) {
      var se=clrQ(ch+'-strip'), he=clrQ(ch+'-handle');
      strips[ch].el=se; strips[ch].handle=he;
      function getFrac(e){var r=se.getBoundingClientRect();return 1-Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));}
      se.addEventListener('pointerdown',function(e){activeStrip=ch;setStrip(ch,getFrac(e));try{he.setPointerCapture(e.pointerId);}catch(ex){}});
      se.addEventListener('pointermove',function(e){if(activeStrip!==ch)return;setStrip(ch,getFrac(e));});
    });
    document.addEventListener('pointerup',function(){activeStrip=null;});
    document.addEventListener('pointercancel',function(){activeStrip=null;});
  }

  function setStrip(ch,frac) {
    var v=ch==='h'?Math.round(frac*360):Math.round(frac*100);
    strips[ch].value=v; strips[ch].handle.style.top=((1-frac)*100)+'%';
    var h=strips.h.value,s=strips.s.value,b=strips.b.value;
    clr.state.pickerHsb=[h,s,b];
    var rgb=hsbToRgb(h,s,b);
    clrQ('picker-bg').style.background='rgb('+rgb.join(',')+')';
    if(ch==='h'){
      clrQ('s-strip').style.background='linear-gradient(to bottom,rgb('+rgb.join(',')+'),#888)';
      clrQ('b-strip').style.background='linear-gradient(to bottom,rgb('+hsbToRgb(h,s,100).join(',')+'),#000)';}
    else if(ch==='s'){clrQ('s-strip').style.background='linear-gradient(to bottom,rgb('+rgb.join(',')+'),#888)';}
    else if(ch==='b'){clrQ('b-strip').style.background='linear-gradient(to bottom,rgb('+hsbToRgb(h,s,100).join(',')+'),#000)';}
    clrQ('picker-values').textContent='H'+h+' S'+s+' B'+b;
    var lum=luminance(rgb[0],rgb[1],rgb[2]),tc=lum>0.45?'#000':'#fff';
    clrQ('picker-label').style.color=tc; clrQ('picker-values').style.color=tc; clrQ('picker-channel-label').style.color=tc;
  }

  function clrStartGame() {
    clr.state.round=0;clr.state.totalScore=0;clr.state.roundScores=[];clr.state.playerColors=[];clr.state.targetColors=[];
    clr.gameActive=true;
    if(clr.gameMode==='brutal')clr.pickerTimer=250;else if(clr.gameMode==='hard')clr.pickerTimer=200;else clr.pickerTimer=500;
    stopWave('clr-intro-wave-back'); stopWave('clr-intro-wave-canvas');
    clrShow('clr-countdown-screen'); clrRunCountdown();
  }

  function clrRunCountdown() {
    clr._cdSeq++; var seq=clr._cdSeq, words=['Ready','Set','Go'], idx=0;
    var cdScreen=clrQ('countdown-screen');
    clrQ('countdown-round').textContent='Color '+(clr.state.round+1)+'/'+clr.ROUNDS;
    var target = randomHsb();
    clr.state.currentHsb = target;
    clr.state.targetColors.push([].concat(target));
    var rgb=hsbToRgb(target[0],target[1],target[2]);
    cdScreen.style.background='rgb('+rgb.join(',')+')';
    function next(){if(seq!==clr._cdSeq)return;if(idx>=3){clrShow('clr-picker-screen');clrOpenPicker();return;}
      clrQ('countdown-word').textContent=words[idx];clrQ('countdown-word').style.opacity='1';
      setTimeout(function(){if(seq!==clr._cdSeq)return;clrQ('countdown-word').style.opacity='0';idx++;setTimeout(next,300);},600);}
    next();
  }

  function clrOpenPicker() {
    setStrip('h', 180/360);
    setStrip('s', 80/100);
    setStrip('b', 90/100);
    clrQ('picker-round').textContent='Color '+(clr.state.round+1)+'/'+clr.ROUNDS;
    clrQ('picker-channel-label').textContent=''; clrQ('picker-label').textContent='Your selection';
    if(clr.gameMode==='brutal'){clrQ('picker-timer-value').classList.add('active');clrQ('picker-timer-label').classList.add('active');startClrTimer();
      var bf=document.getElementById('brutal-flash');bf.classList.remove('flash');void bf.offsetWidth;bf.classList.add('flash');
      clrStroop(clr.state.currentHsb);}
  }

  function startClrTimer(){clrQ('picker-timer-int').textContent=String(clr.pickerTimer);clrQ('picker-timer-dec').textContent='00';
    if(clr.pickerTimerInterval)clearInterval(clr.pickerTimerInterval);
    clr.pickerTimerInterval=setInterval(function(){clr.pickerTimer--;clrQ('picker-timer-int').textContent=String(clr.pickerTimer);
      if(clr.pickerTimer<=0){clearInterval(clr.pickerTimerInterval);clrSubmitPick();}},1000);}

  function clrStroop(target){var h=target[0],s=target[1],b=target[2];clr._stroopSeq++;var seq=clr._stroopSeq;var name;if(b<20)name='black';else if(s<12&&b>85)name='white';else if(h<15||h>=345)name='red';else if(h<45&&h>=15)name='orange';else if(h<70)name='yellow';else if(h<150)name='green';else if(h<195)name='cyan';else if(h<250)name='blue';else if(h<290)name='purple';else name='pink';
    var wr=['red','blue','green','yellow','orange','purple','pink','cyan','brown','white','magenta','teal'].filter(function(n){return n!==name;});
    var wn=wr[Math.floor(Math.random()*wr.length)],cr=hsbToRgb(Math.floor(Math.random()*360),60+Math.floor(Math.random()*40),50+Math.floor(Math.random()*40));
    var tc=luminance(cr[0],cr[1],cr[2])>0.45?'#000':'#fff';if(seq!==clr._stroopSeq)return;
    clrQ('picker-channel-label').textContent=wn;clrQ('picker-channel-label').style.color=tc;}

  clrQ('picker-go').addEventListener('click',function(){if(!clr.gameActive)return;SFX.submit();clrSubmitPick();});

  function clrSubmitPick(){
    if(!clr.gameActive)return;if(clr.pickerTimerInterval){clearInterval(clr.pickerTimerInterval);clr.pickerTimerInterval=null;}
    if(clr.gameMode==='brutal'){clrQ('picker-timer-value').classList.remove('active');clrQ('picker-timer-label').classList.remove('active');}
    var ph=strips.h.value,ps=strips.s.value,pb=strips.b.value,playerHsb=[ph,ps,pb];
    clr.state.playerColors.push([].concat(playerHsb));
    var target=clr.state.targetColors[clr.state.round],sc=scoreHsb(target[0],target[1],target[2],ph,ps,pb);
    clr.state.roundScores.push(sc);clr.state.totalScore=Math.round((clr.state.totalScore+sc)*100)/100;
    clrShowResult(target,playerHsb,sc);
  }

  function clrShowResult(tHsb,pHsb,sc){
    var tRgb=hsbToRgb(tHsb[0],tHsb[1],tHsb[2]),pRgb=hsbToRgb(pHsb[0],pHsb[1],pHsb[2]);
    clrQ('result-round').textContent=(clr.state.round+1)+'/'+clr.ROUNDS;
    var se=clrQ('result-score');se.querySelector('.score-int').textContent=Math.floor(sc);
    se.querySelector('.score-dec').textContent=String(Math.round((sc-Math.floor(sc))*100)).padStart(2,'0');
    var dE=deltaE2000(rgbToLab(tRgb[0],tRgb[1],tRgb[2]),rgbToLab(pRgb[0],pRgb[1],pRgb[2]));
    var fb=clrQ('result-feedback');
    if(dE<2)fb.textContent='Incredible.';else if(dE<5)fb.textContent='Great eye.';else if(dE<10)fb.textContent='Pretty close.';else if(dE<18)fb.textContent='Not bad.';else fb.textContent='Way off.';
    var pL=luminance(pRgb[0],pRgb[1],pRgb[2]),tL=luminance(tRgb[0],tRgb[1],tRgb[2]);
    clrQ('result-top').style.background='rgb('+pRgb.join(',')+')';clrQ('result-bottom').style.background='rgb('+tRgb.join(',')+')';
    clrQ('result-top-hsb').textContent='H'+pHsb[0]+' S'+pHsb[1]+' B'+pHsb[2];
    clrQ('result-bottom-hsb').textContent='H'+tHsb[0]+' S'+tHsb[1]+' B'+tHsb[2];
    var tc=pL>0.45?'#000':'#fff';clrQ('result-top').style.color=tc;clrQ('result-top-hsb').style.color=tc;clrQ('result-top').querySelector('.result-label').style.color=tc;
    var bc=tL>0.45?'#000':'#fff';clrQ('result-bottom').style.color=bc;clrQ('result-bottom-hsb').style.color=bc;clrQ('result-bottom').querySelector('.result-label').style.color=bc;
    clrAnimateScore(se,sc);clrShow('clr-result-screen');
  }

  function clrAnimateScore(el,ts){var ie=el.querySelector('.score-int'),de=el.querySelector('.score-dec'),st=performance.now(),si=0,lastInt=-1;
    function tick(now){var p=Math.min(1,(now-st)/600),e=1-Math.pow(1-p,3),c=ts*e,ip=Math.floor(c),dp=String(Math.round((c-ip)*100)).padStart(2,'0');
      if(ip!==lastInt){SFX.scoreTick(c/10);lastInt=ip;}ie.textContent=ip;de.textContent=dp;
      if(p<1)requestAnimationFrame(tick);else{ie.textContent=Math.floor(ts);de.textContent=String(Math.round((ts-Math.floor(ts))*100)).padStart(2,'0');SFX.scoreLand();}}
    requestAnimationFrame(tick);}

  clrQ('result-go').addEventListener('click',function(){SFX.submit();clr.state.round++;if(clr.state.round>=clr.ROUNDS)clrEndGame();else{clrShow('clr-countdown-screen');clrRunCountdown();}});

  function clrEndGame(){clr.gameActive=false;if(clr.pickerTimerInterval){clearInterval(clr.pickerTimerInterval);clr.pickerTimerInterval=null;}
    clr.state.totalScore=Math.round(clr.state.roundScores.reduce(function(a,b){return a+b;},0)*100)/100;
    clrSaveScore(clr.state.totalScore);clrShowTotal();}

  function clrShowTotal(){
    clrQ('total-score').querySelector('.score-int').textContent=Math.floor(clr.state.totalScore);
    clrQ('total-score').querySelector('.score-dec').textContent=String(Math.round((clr.state.totalScore-Math.floor(clr.state.totalScore))*100)).padStart(2,'0');
    var desc;if(clr.state.totalScore>=48)desc='You have perfect color vision.';else if(clr.state.totalScore>=42)desc='Amazing. Your color memory is in the top 1%.';else if(clr.state.totalScore>=35)desc='Great eye. Artists would be jealous.';else if(clr.state.totalScore>=25)desc='Pretty good. Better than most people.';else if(clr.state.totalScore>=15)desc='Not bad. Keep practicing.';else desc='Maybe calibrate your monitor?';
    clrQ('total-description').textContent=desc;
    var sw=clrQ('total-swatches');sw.innerHTML='';
    for(var i=0;i<clr.state.targetColors.length;i++){var t=clr.state.targetColors[i],p=clr.state.playerColors[i]||t,s=clr.state.roundScores[i];
      var tR=hsbToRgb(t[0],t[1],t[2]),pR=hsbToRgb(p[0],p[1],p[2]),pLm=luminance(pR[0],pR[1],pR[2]);
      var card=document.createElement('div');card.className='swatch-card';
      var ta=document.createElement('div');ta.className='swatch-target';ta.style.background='rgb('+tR.join(',')+')';
      var pl=document.createElement('div');pl.className='swatch-player';pl.style.background='rgb('+pR.join(',')+')';
      var lb=document.createElement('div');lb.className='swatch-score';lb.textContent=s.toFixed(2);lb.style.color=pLm>0.45?'#000':'#fff';
      card.appendChild(ta);card.appendChild(pl);card.appendChild(lb);sw.appendChild(card);}
    clrShow('clr-total-screen');
  }

  function clrSaveScore(sc){var scores=[];try{var d=localStorage.getItem('dialed_color_scores');if(d)scores=JSON.parse(d);}catch(e){}
    scores.push({name:'YOU',score:Math.round(sc*100)/100,date:Date.now()});scores.sort(function(a,b){return b.score-a.score;});scores=scores.slice(0,50);
    try{localStorage.setItem('dialed_color_scores',JSON.stringify(scores));}catch(e){}}

  function colorResetIntro(){
    clrShow('clr-intro-screen');resizeWaves();startWave('clr-intro-wave-back');startWave('clr-intro-wave-canvas');
    clrQ('countdown-screen').style.background='#000';
  }

  /* Event bindings */
  clrQ('intro-solo').addEventListener('click',function(){SFX.click();clrStartGame();});
  clrQ('intro-multi').addEventListener('click',function(){var b=clrQ('intro-multi');if(b.classList.contains('shaking'))return;b.classList.add('shaking');setTimeout(function(){b.classList.remove('shaking');},750);});
  clrQ('intro-daily').addEventListener('click',function(){SFX.click();stopWave('clr-intro-wave-back');stopWave('clr-intro-wave-canvas');clrShow('clr-daily-intro-screen');});
  clrQ('daily-play').addEventListener('click',function(){SFX.click();clrStartGame();});
  clrQ('daily-close').addEventListener('click',function(){SFX.clickClose();clrShow('clr-intro-screen');resizeWaves();startWave('clr-intro-wave-back');startWave('clr-intro-wave-canvas');});
  clrQ('mode-toggle').addEventListener('click',function(){var idx=clr.MODE_CYCLE.indexOf(clr.gameMode);idx=(idx+1)%clr.MODE_CYCLE.length;SFX.click();setClrMode(clr.MODE_CYCLE[idx]);});
  clrQ('total-close').addEventListener('click',function(){SFX.clickClose();colorResetIntro();});
  clrQ('play-again').addEventListener('click',function(){SFX.click();colorResetIntro();});

  initWaveCanvas('clr-intro-wave-back',true); initWaveCanvas('clr-intro-wave-canvas',false);
  initStrips();
  clr.screens = Array.from(document.querySelectorAll('#game-color .screen'));
  resizeWaves();
  colorResetIntro();
}

/* ============ SOUND GAME ============ */
var snd = {};
function soundInit() {
  if (snd._inited) { soundResetIntro(); return; }
  snd._inited = true;
  snd.ROUNDS = 5; snd.MEMORIZE_MS = 2500; snd.FREQ_EASY = [80,1200]; snd.FREQ_HARD = [60,1400]; snd.TOTAL_TIME = 300;
  snd.hardMode = false; snd.gameActive = false; snd.currentRound = 0; snd.targets = []; snd.picks = []; snd.roundScores = [];
  snd.totalScore = 0; snd.timerSeconds = 300; snd.timerInterval = null; snd.playPhase = ''; snd.playNorm = 0.5;
  snd.dragIntensity = 0; snd._cdSeq = 0; snd._tuneSeq = 0; snd.actx = null;
  snd.toneVoices = null; snd.toneMaster = null; snd.dragging = false; snd.lastY = 0;
  snd.screens = [];

  function sndQ(id) { return document.getElementById('snd-'+id); }

  function minFreq(){return snd.hardMode?snd.FREQ_HARD[0]:snd.FREQ_EASY[0];}
  function maxFreq(){return snd.hardMode?snd.FREQ_HARD[1]:snd.FREQ_EASY[1];}
  function fromNorm(t){var lo=minFreq(),hi=maxFreq();return lo*Math.pow(hi/lo,t);}

  function playTone(freq,vol){var c=getCtx();stopTone();var v=vol||0.25,t=c.currentTime;snd.toneMaster=c.createGain();snd.toneMaster.gain.setValueAtTime(0,t);snd.toneMaster.gain.linearRampToValueAtTime(v*0.15,t+0.15);snd.toneMaster.gain.linearRampToValueAtTime(v*0.6,t+0.4);snd.toneMaster.gain.linearRampToValueAtTime(v,t+0.8);var lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(freq*4,3000),t);lp.Q.value=0.3;snd.toneMaster.connect(lp);lp.connect(masterGain);var vib=c.createOscillator(),vibG=c.createGain();vib.type='sine';vib.frequency.setValueAtTime(3.8,t);vibG.gain.setValueAtTime(0,t);vibG.gain.linearRampToValueAtTime(freq*0.004,t+0.5);vib.connect(vibG);vib.start(t);snd.toneVoices=[{osc:vib,gain:vibG}];
    var vo=[[1,0.30,0],[1,0.10,4],[1,0.10,-4],[1.5,0.08,0],[1.5,0.03,3],[2,0.07,0],[2,0.03,5],[3,0.015,0],[0.5,0.06,0],[0.5,0.03,5]];
    vo.forEach(function(vc){var m=vc[0],a=vc[1],d=vc[2],o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(freq*m,t);o.detune.setValueAtTime(d,t);vibG.connect(o.frequency);g.gain.setValueAtTime(a,t);o.connect(g);g.connect(snd.toneMaster);o.start(t);snd.toneVoices.push({osc:o,gain:g,mult:m,detune:d});});}

  function updateToneFreq(freq){if(!snd.toneVoices)return;var c=getCtx(),t=c.currentTime;snd.toneVoices.forEach(function(v){if(v.mult!=null)v.osc.frequency.setValueAtTime(freq*v.mult,t);});if(snd.toneVoices[0])snd.toneVoices[0].gain.gain.setValueAtTime(freq*0.003,t);}

  function stopTone(fast){if(snd.toneVoices){try{var c=getCtx(),t=c.currentTime;if(snd.toneMaster){if(fast)snd.toneMaster.gain.linearRampToValueAtTime(0,t+0.3);else{snd.toneMaster.gain.linearRampToValueAtTime(snd.toneMaster.gain.value*0.3,t+0.4);snd.toneMaster.gain.linearRampToValueAtTime(0,t+1.2);}}var voices=snd.toneVoices;setTimeout(function(){voices.forEach(function(v){try{v.osc.stop();}catch(e){}});},fast?400:1400);}catch(e){}}snd.toneVoices=null;snd.toneMaster=null;}
  snd._stopTone = stopTone;

  function erb(f){return 21.4*Math.log10(4.37*(f/1000)+1);}
  function scoreRound(tn,pn){var tF=fromNorm(tn),pF=fromNorm(pn),ed=Math.abs(erb(tF)-erb(pF));return 10*(1/(1+ed));}

  function sndShow(id){snd.screens.forEach(function(s){s.classList.remove('active');});var el=document.getElementById(id);if(el)el.classList.add('active');}

  function sndStartGame(){
    snd.hardMode=!document.getElementById('snd-intro-easy').classList.contains('easy');
    snd.currentRound=0;snd.picks=[];snd.roundScores=[];snd.totalScore=0;snd.timerSeconds=snd.TOTAL_TIME;
    snd.targets=[];for(var i=0;i<snd.ROUNDS;i++){var n;do{n=0.05+Math.random()*0.9;}while(snd.targets.some(function(e){return Math.abs(e-n)<0.08;}));snd.targets.push(n);}
    snd.gameActive=true;stopWave('snd-intro-wave-back');stopWave('snd-intro-wave-canvas');
    sndShow('snd-countdown-screen');sndRunCountdown();
  }

  function sndRunCountdown(){snd._cdSeq++;var seq=snd._cdSeq,words=['Ready','Set','Go'],idx=0;
    sndQ('countdown-round').textContent='Tone '+(snd.currentRound+1)+'/'+snd.ROUNDS;
    function next(){if(seq!==snd._cdSeq)return;if(idx>=3){if(seq!==snd._cdSeq)return;sndShow('snd-play-screen');sndStartListening();return;}
      sndQ('countdown-word').textContent=words[idx];sndQ('countdown-word').style.opacity='1';
      setTimeout(function(){if(seq!==snd._cdSeq)return;sndQ('countdown-word').style.opacity='0';idx++;setTimeout(next,300);},600);}
    next();}

  function sndStartListening(){snd._tuneSeq++;var seq=snd._tuneSeq;snd.playPhase='listen';var ps=sndQ('play-screen');
    ps.classList.remove('tuning');ps.classList.add('listening');sndQ('play-round').textContent='Tone '+(snd.currentRound+1)+'/'+snd.ROUNDS;
    sndQ('timer-int').textContent=String(snd.timerSeconds);sndQ('timer-dec').textContent='00';sndStartTimer();
    getCtx();var freq=fromNorm(snd.targets[snd.currentRound]);playTone(freq,0.25);sndQ('play-hz-num').textContent='';
    startWave('snd-play-canvas-back');startWave('snd-play-canvas-front');
    setTimeout(function(){if(seq!==snd._tuneSeq)return;if(snd.playPhase!=='listen')return;sndTransitionTune();},snd.MEMORIZE_MS);}

  function sndStartTimer(){sndQ('timer-int').textContent=String(snd.timerSeconds);sndQ('timer-dec').textContent='00';
    if(snd.timerInterval)clearInterval(snd.timerInterval);
    snd.timerInterval=setInterval(function(){snd.timerSeconds--;sndQ('timer-int').textContent=String(snd.timerSeconds);if(snd.timerSeconds<=0){clearInterval(snd.timerInterval);sndEndGame();}},1000);}

  function sndTransitionTune(){stopTone(true);var seq=snd._tuneSeq;
    setTimeout(function(){if(seq!==snd._tuneSeq)return;snd.playPhase='tune';snd.dragIntensity=0;
      var target=snd.targets[snd.currentRound],minDist=snd.hardMode?0.3:0.15,startN;do{startN=0.05+Math.random()*0.9;}while(Math.abs(startN-target)<minDist);snd.playNorm=startN;
      var ps=sndQ('play-screen');ps.classList.remove('listening');ps.classList.add('tuning');
      sndQ('play-hz-num').textContent=snd.hardMode?'':fromNorm(snd.playNorm).toFixed(2);sndQ('play-hz-unit').style.opacity=snd.hardMode?'0':'';
      playTone(fromNorm(snd.playNorm),0.2);},400);}

  function decayIntensity(){if(snd.dragIntensity>0.005){snd.dragIntensity*=0.94;requestAnimationFrame(decayIntensity);}else snd.dragIntensity=0;}

  function setupDrag(){var ps=sndQ('play-screen');
    ps.addEventListener('pointerdown',function(e){if(snd.playPhase!=='tune')return;if(e.target.closest('.go-btn'))return;snd.dragging=true;snd.lastY=e.clientY;try{ps.setPointerCapture(e.pointerId);}catch(ex){}});
    ps.addEventListener('pointermove',function(e){if(!snd.dragging||snd.playPhase!=='tune')return;var dy=snd.lastY-e.clientY;snd.lastY=e.clientY;var sens=1.2/innerHeight;snd.playNorm=Math.max(0,Math.min(1,snd.playNorm+dy*sens));if(!snd.hardMode)sndQ('play-hz-num').textContent=fromNorm(snd.playNorm).toFixed(2);updateToneFreq(fromNorm(snd.playNorm));snd.dragIntensity=Math.min(1,snd.dragIntensity+0.04);});
    ps.addEventListener('pointerup',function(){snd.dragging=false;decayIntensity();});
    ps.addEventListener('pointercancel',function(){snd.dragging=false;decayIntensity();});}

  sndQ('play-go').addEventListener('click',function(){if(snd.playPhase!=='tune')return;SFX.submit();stopTone(true);stopWave('snd-play-canvas-back');stopWave('snd-play-canvas-front');snd.dragIntensity=0;
    var pick=snd.playNorm;snd.picks.push(pick);var target=snd.targets[snd.currentRound],sc=scoreRound(target,pick);
    snd.roundScores.push(sc);snd.totalScore=Math.round((snd.totalScore+sc)*100)/100;sndShowResult(target,pick,sc);});

  function sndShowResult(tn,pn,sc){var tF=fromNorm(tn),pF=fromNorm(pn);
    sndQ('result-round').textContent=(snd.currentRound+1)+'/'+snd.ROUNDS;
    var se=sndQ('result-score');se.querySelector('.score-int').textContent=Math.floor(sc);
    se.querySelector('.score-dec').textContent=String(Math.round((sc-Math.floor(sc))*100)).padStart(2,'0');
    var ed=Math.abs(erb(tF)-erb(pF));var fb=sndQ('result-feedback');
    if(ed<0.05)fb.textContent='Incredible.';else if(ed<0.15)fb.textContent='Great ear.';else if(ed<0.3)fb.textContent='Pretty close.';else if(ed<0.5)fb.textContent='Not bad.';else fb.textContent='Way off.';
    sndQ('result-target-num').textContent=tF.toFixed(2);sndQ('result-pick-num').textContent=pF.toFixed(2);
    startWave('snd-result-canvas-back');startWave('snd-result-canvas-front');
    sndAnimateScore(se,sc);sndShow('snd-result-screen');}

  function sndAnimateScore(el,ts){var ie=el.querySelector('.score-int'),de=el.querySelector('.score-dec'),st=performance.now(),si=0,lastInt=-1;
    function tick(now){var p=Math.min(1,(now-st)/600),e=1-Math.pow(1-p,3),c=ts*e,ip=Math.floor(c),dp=String(Math.round((c-ip)*100)).padStart(2,'0');
      if(ip!==lastInt){SFX.scoreTick(c/10);lastInt=ip;}ie.textContent=ip;de.textContent=dp;
      if(p<1)requestAnimationFrame(tick);else{ie.textContent=Math.floor(ts);de.textContent=String(Math.round((ts-Math.floor(ts))*100)).padStart(2,'0');SFX.scoreLand();}}
    requestAnimationFrame(tick);}

  sndQ('result-go').addEventListener('click',function(){SFX.submit();stopWave('snd-result-canvas-back');stopWave('snd-result-canvas-front');
    snd.currentRound++;if(snd.currentRound>=snd.ROUNDS)sndEndGame();else{sndShow('snd-countdown-screen');sndRunCountdown();}});

  function sndEndGame(){snd.gameActive=false;stopTone(true);if(snd.timerInterval)clearInterval(snd.timerInterval);
    stopAllWaves();while(snd.picks.length<snd.ROUNDS){snd.picks.push(0.5);snd.roundScores.push(0);}
    snd.totalScore=Math.round(snd.roundScores.reduce(function(a,b){return a+b;},0)*100)/100;sndSaveScore(snd.totalScore);sndShowTotal();}

  function sndShowTotal(){
    sndQ('total-score').querySelector('.score-int').textContent=Math.floor(snd.totalScore);
    sndQ('total-score').querySelector('.score-dec').textContent=String(Math.round((snd.totalScore-Math.floor(snd.totalScore))*100)).padStart(2,'0');
    var desc;if(snd.totalScore>=48)desc='You have perfect pitch.';else if(snd.totalScore>=42)desc='Amazing. Top 1%.';else if(snd.totalScore>=35)desc='Great ear.';else if(snd.totalScore>=25)desc='Pretty good.';else if(snd.totalScore>=15)desc='Not bad.';else desc='Try with headphones.';
    sndQ('total-description').textContent=desc;
    var rh='';for(var i=0;i<snd.ROUNDS;i++){rh+='<div class="round-col" style="opacity:1;transform:none"><div class="round-col-label">Tone '+(i+1)+'</div><div class="round-col-score">'+snd.roundScores[i].toFixed(2)+'</div></div>';}
    sndQ('total-rounds').innerHTML=rh;sndShow('snd-total-screen');
  }

  function sndSaveScore(sc){var scores=[];try{var d=localStorage.getItem('dialed_sound_scores');if(d)scores=JSON.parse(d);}catch(e){}
    scores.push({name:'YOU',score:Math.round(sc*100)/100,date:Date.now()});scores.sort(function(a,b){return b.score-a.score;});scores=scores.slice(0,50);
    try{localStorage.setItem('dialed_sound_scores',JSON.stringify(scores));}catch(e){}}

  function soundResetIntro(){stopAllWaves();sndShow('snd-intro-screen');resizeWaves();startWave('snd-intro-wave-back');startWave('snd-intro-wave-canvas');}

  sndQ('intro-solo').addEventListener('click',function(){SFX.click();sndStartGame();});
  sndQ('intro-multi').addEventListener('click',function(){var b=sndQ('intro-multi');if(b.classList.contains('shaking'))return;b.classList.add('shaking');setTimeout(function(){b.classList.remove('shaking');},750);});
  var sndEasy=document.getElementById('snd-intro-easy');
  sndEasy.addEventListener('click',function(){SFX.click();sndEasy.classList.toggle('easy');var kn=sndEasy.querySelector('.toggle-knob'),lb=sndEasy.querySelector('.toggle-label'),ie=sndEasy.classList.contains('easy');snd.hardMode=!ie;lb.textContent=ie?'Easy':'Hard';kn.classList.add(ie?'spring-right':'spring-left');setTimeout(function(){kn.classList.remove('spring-right','spring-left');},600);});
  sndQ('total-close').addEventListener('click',function(){SFX.clickClose();soundResetIntro();});
  sndQ('play-again').addEventListener('click',function(){SFX.click();soundResetIntro();});

  initWaveCanvas('snd-intro-wave-back',true); initWaveCanvas('snd-intro-wave-canvas',false);
  initWaveCanvas('snd-play-canvas-back',true); initWaveCanvas('snd-play-canvas-front',false);
  initWaveCanvas('snd-result-canvas-back',true); initWaveCanvas('snd-result-canvas-front',false);
  setupDrag();
  snd.screens = Array.from(document.querySelectorAll('#game-sound .screen'));
  resizeWaves();
  soundResetIntro();
}

/* ============ TIME GAME ============ */
var tme = {};
function timeInit() {
  if (tme._inited) { timeResetIntro(); return; }
  tme._inited = true;
  tme.ROUNDS = 5; tme.TIME_RANGE = [0.8, 8.0]; tme.TOTAL_TIME = 300;
  tme.state = { round: 0, totalScore: 0, targets: [], picks: [], roundScores: [], holdStart: 0, holdMs: 0, watching: false };
  tme.gameActive = false; tme._cdSeq = 0; tme.screens = [];
  tme.timerSeconds = 300; tme.timerInterval = null;

  function tmeQ(id) { return document.getElementById('tme-' + id); }

  function tmeUpdateTimer() {
    document.getElementById('tme-timer-int').textContent = String(tme.timerSeconds);
    document.getElementById('tme-timer-dec').textContent = '00';
    document.getElementById('tme-timer-int-h').textContent = String(tme.timerSeconds);
    document.getElementById('tme-timer-dec-h').textContent = '00';
  }
  function tmeStartTimer() {
    tmeUpdateTimer();
    if (tme.timerInterval) clearInterval(tme.timerInterval);
    tme.timerInterval = setInterval(function() {
      tme.timerSeconds--;
      tmeUpdateTimer();
      if (tme.timerSeconds <= 0) { clearInterval(tme.timerInterval); tmeEndGame(); }
    }, 1000);
  }

  function scoreTime(target, pick) { var diff = Math.abs(target - pick) / 1000; return Math.max(0, Math.round(10 * (1 / (1 + diff / 0.5)) * 100) / 100); }

  function tmeShow(id) { tme.screens.forEach(function(s) { s.classList.remove('active'); }); var el = document.getElementById(id); if (el) el.classList.add('active'); }

  function tmeStartGame() {
    tme.state.round = 0; tme.state.totalScore = 0; tme.state.roundScores = [];
    tme.state.targets = []; tme.state.picks = [];
    tme.timerSeconds = tme.TOTAL_TIME;
    for (var i = 0; i < tme.ROUNDS; i++) { var d; do { d = tme.TIME_RANGE[0] + Math.random() * (tme.TIME_RANGE[1] - tme.TIME_RANGE[0]); } while (tme.state.targets.some(function(e) { return Math.abs(e - d) < 0.4; })); tme.state.targets.push(d * 1000); }
    tme.gameActive = true;
    stopWave('tme-intro-wave-back'); stopWave('tme-intro-wave-canvas');
    tmeShow('tme-countdown-screen'); tmeRunCountdown();
  }
  function tmeRunCountdown() {
    tme._cdSeq++; var seq = tme._cdSeq, words = ['Ready','Set','Go'], idx = 0;
    tmeQ('countdown-round').textContent = 'Time ' + (tme.state.round + 1) + '/' + tme.ROUNDS;
    function next() { if (seq !== tme._cdSeq) return; if (idx >= 3) { tmeShow('tme-watch-screen'); tmeStartWatch(); return; }
      tmeQ('countdown-word').textContent = words[idx]; tmeQ('countdown-word').style.opacity = '1';
      setTimeout(function() { if (seq !== tme._cdSeq) return; tmeQ('countdown-word').style.opacity = '0'; idx++; setTimeout(next, 300); }, 600); }
    next();
  }
  function tmeStartWatch() {
    if (tme.state.round === 0) tmeStartTimer();
    var ms = tme.state.targets[tme.state.round], secs = (ms / 1000).toFixed(1);
    tmeQ('watch-round').textContent = 'Time ' + (tme.state.round + 1) + '/' + tme.ROUNDS;
    var pulse = tmeQ('watch-pulse');
    pulse.style.setProperty('--pulse-dur', secs + 's');
    pulse.classList.add('pulsing');
    tmeQ('watch-label').textContent = 'Watch the pulse...';
    tme.state.watching = true;
    startWave('tme-watch-canvas-back'); startWave('tme-watch-canvas-front');
    setTimeout(function() {
      if (!tme.gameActive) return;
      pulse.classList.remove('pulsing');
      stopWave('tme-watch-canvas-back'); stopWave('tme-watch-canvas-front');
      tmeShow('tme-hold-screen');
      tmeStartHold();
    }, ms);
  }
  function tmeStartHold() {
    tmeQ('hold-round').textContent = 'Time ' + (tme.state.round + 1) + '/' + tme.ROUNDS;
    tme.state.holdMs = 0; tme.state.holdStart = 0;
    var fill = tmeQ('hold-fill'), circle = tmeQ('hold-circle'), label = tmeQ('hold-label');
    fill.style.height = '0%'; fill.style.transition = 'none';
    circle.classList.remove('holding', 'filled');
    label.textContent = 'Tap and hold';
    startWave('tme-hold-canvas-back'); startWave('tme-hold-canvas-front');
    var holdScreen = tmeQ('hold-screen'), tickTimer = null;
    holdScreen.addEventListener('pointerdown', function holdDown(e) {
      if (!tme.gameActive) return;
      SFX.submit();
      tme.state.holdStart = performance.now();
      circle.classList.add('holding');
      label.textContent = 'Holding...';
      fill.style.transition = 'none';
      var maxMs = tme.TIME_RANGE[1] * 1100;
      tickTimer = setInterval(function() {
        tme.state.holdMs = performance.now() - tme.state.holdStart;
        var pct = Math.min(100, (tme.state.holdMs / maxMs) * 100);
        fill.style.height = pct + '%';
        if (tme.state.holdMs > maxMs) {
          circle.classList.add('filled');
          label.textContent = (tme.state.holdMs / 1000).toFixed(1) + 's — Submit';
        }
      }, 30);
    });
    holdScreen.addEventListener('pointerup', function holdUp() {
      if (!tme.gameActive || !tme.state.holdStart) return;
      if (tickTimer) clearInterval(tickTimer);
      tme.state.holdMs = performance.now() - tme.state.holdStart;
      tme.state.holdStart = 0;
      circle.classList.remove('holding');
      tmeSubmitPick();
    });
    holdScreen._holdCleanup = function() { if (tickTimer) clearInterval(tickTimer); };
  }
  function tmeSubmitPick() {
    if (!tme.gameActive) return;
    var h = tmeQ('hold-screen'); if (h._holdCleanup) h._holdCleanup();
    stopWave('tme-hold-canvas-back'); stopWave('tme-hold-canvas-front');
    var target = tme.state.targets[tme.state.round], pick = tme.state.holdMs;
    tme.state.picks.push(pick);
    var score = scoreTime(target, pick);
    tme.state.roundScores.push(score);
    tme.state.totalScore = Math.round((tme.state.totalScore + score) * 100) / 100;
    tmeShowResult(target, pick, score);
  }
  function tmeShowResult(targetMs, pickMs, score) {
    tmeQ('result-round').textContent = (tme.state.round + 1) + '/' + tme.ROUNDS;
    var se = tmeQ('result-score'); se.querySelector('.score-int').textContent = Math.floor(score);
    se.querySelector('.score-dec').textContent = String(Math.round((score - Math.floor(score)) * 100)).padStart(2, '0');
    var diff = Math.abs(targetMs - pickMs) / 1000, fb = tmeQ('result-feedback');
    if (diff < 0.1) fb.textContent = 'Perfect timing.';
    else if (diff < 0.3) fb.textContent = 'Great clock.';
    else if (diff < 0.7) fb.textContent = 'Pretty close.';
    else if (diff < 1.5) fb.textContent = 'Not bad.';
    else fb.textContent = 'Time is a construct you\'ve rejected entirely.';
    tmeQ('result-target-num').textContent = (targetMs / 1000).toFixed(1);
    tmeQ('result-pick-num').textContent = (pickMs / 1000).toFixed(1);
    startWave('tme-result-canvas-back'); startWave('tme-result-canvas-front');
    tmeAnimateScore(se, score); tmeShow('tme-result-screen');
  }
  function tmeAnimateScore(el, ts) { var ie = el.querySelector('.score-int'), de = el.querySelector('.score-dec'), st = performance.now(), lastInt = -1;
    function tick(now) { var p = Math.min(1, (now - st) / 600), e = 1 - Math.pow(1 - p, 3), c = ts * e, ip = Math.floor(c), dp = String(Math.round((c - ip) * 100)).padStart(2, '0');
      if (ip !== lastInt) { SFX.scoreTick(c / 10); lastInt = ip; } ie.textContent = ip; de.textContent = dp;
      if (p < 1) requestAnimationFrame(tick); else { ie.textContent = Math.floor(ts); de.textContent = String(Math.round((ts - Math.floor(ts)) * 100)).padStart(2, '0'); SFX.scoreLand(); } }
    requestAnimationFrame(tick); }
  tmeQ('result-go').addEventListener('click', function() { SFX.submit(); stopWave('tme-result-canvas-back'); stopWave('tme-result-canvas-front'); tme.state.round++; if (tme.state.round >= tme.ROUNDS) tmeEndGame(); else { tmeShow('tme-countdown-screen'); tmeRunCountdown(); } });
  function tmeEndGame() { tme.gameActive = false; if (tme.timerInterval) { clearInterval(tme.timerInterval); tme.timerInterval = null; } stopAllWaves(); tme.state.totalScore = Math.round(tme.state.roundScores.reduce(function(a, b) { return a + b; }, 0) * 100) / 100; tmeSaveScore(tme.state.totalScore); tmeShowTotal(); }
  function tmeShowTotal() {
    tmeQ('total-score').querySelector('.score-int').textContent = Math.floor(tme.state.totalScore);
    tmeQ('total-score').querySelector('.score-dec').textContent = String(Math.round((tme.state.totalScore - Math.floor(tme.state.totalScore)) * 100)).padStart(2, '0');
    var desc; if (tme.state.totalScore >= 48) desc = 'You are a human stopwatch.'; else if (tme.state.totalScore >= 42) desc = 'Amazing internal clock.'; else if (tme.state.totalScore >= 35) desc = 'Great timing. Musicians would approve.'; else if (tme.state.totalScore >= 25) desc = 'Pretty good sense of time.'; else if (tme.state.totalScore >= 15) desc = 'Not bad. Keep practicing.'; else desc = 'Time is a construct you\'ve rejected entirely.';
    tmeQ('total-description').textContent = desc;
    var rh = ''; for (var i = 0; i < tme.ROUNDS; i++) { rh += '<div class="round-col" style="opacity:1;transform:none"><div class="round-col-label">Dur. ' + (i + 1) + '</div><div class="round-col-score">' + tme.state.roundScores[i].toFixed(2) + '</div></div>'; }
    tmeQ('total-rounds').innerHTML = rh; tmeShow('tme-total-screen');
  }
  function tmeSaveScore(sc) { var scores = []; try { var d = localStorage.getItem('dialed_time_scores'); if (d) scores = JSON.parse(d); } catch (e) {} scores.push({ name: 'YOU', score: Math.round(sc * 100) / 100, date: Date.now() }); scores.sort(function(a, b) { return b.score - a.score; }); scores = scores.slice(0, 50); try { localStorage.setItem('dialed_time_scores', JSON.stringify(scores)); } catch (e) {} }
  function timeResetIntro() { stopAllWaves(); tmeShow('tme-intro-screen'); resizeWaves(); startWave('tme-intro-wave-back'); startWave('tme-intro-wave-canvas'); }

  tmeQ('intro-solo').addEventListener('click', function() { SFX.click(); tmeStartGame(); });
  tmeQ('intro-multi').addEventListener('click', function() { var b = tmeQ('intro-multi'); if (b.classList.contains('shaking')) return; b.classList.add('shaking'); setTimeout(function() { b.classList.remove('shaking'); }, 750); });
  tmeQ('intro-daily').addEventListener('click', function() { SFX.click(); stopWave('tme-intro-wave-back'); stopWave('tme-intro-wave-canvas'); tmeShow('tme-daily-intro-screen'); });
  tmeQ('daily-play').addEventListener('click', function() { SFX.click(); tmeStartGame(); });
  tmeQ('daily-close').addEventListener('click', function() { SFX.clickClose(); tmeShow('tme-intro-screen'); resizeWaves(); startWave('tme-intro-wave-back'); startWave('tme-intro-wave-canvas'); });
  tmeQ('total-close').addEventListener('click', function() { SFX.clickClose(); timeResetIntro(); });
  tmeQ('play-again').addEventListener('click', function() { SFX.click(); timeResetIntro(); });

  initWaveCanvas('tme-intro-wave-back', true); initWaveCanvas('tme-intro-wave-canvas', false);
  initWaveCanvas('tme-watch-canvas-back', true); initWaveCanvas('tme-watch-canvas-front', false);
  initWaveCanvas('tme-hold-canvas-back', true); initWaveCanvas('tme-hold-canvas-front', false);
  initWaveCanvas('tme-result-canvas-back', true); initWaveCanvas('tme-result-canvas-front', false);
  tme.screens = Array.from(document.querySelectorAll('#game-time .screen'));
  resizeWaves();
  timeResetIntro();
}

/* ============ AUDIO GATE ============ */
document.getElementById('gateBtn').addEventListener('click', function() {
  SFX.click();
  getCtx();
  document.getElementById('audio-gate').classList.add('hidden');
  switchMode('color');
});

/* ============ INIT ============ */
function init() {
  resizeWaves();
  window.addEventListener('resize', resizeWaves);
  document.body.classList.add('ready');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
