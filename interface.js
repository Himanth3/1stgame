'use strict';
// Small bitmap alphabet keeps text crisp at the same scale as the game.
const glyphs={
 A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101311110f',H:'1111111f111111',I:'07020202020207',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191515131111',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'111111110a0a04',W:'11111115151b11',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
 a:'00000e010f110f',b:'10101e1111111e',c:'00000f1010100f',d:'01010f1111110f',e:'00000e111f100e',f:'0304040e040404',g:'000f11110f010e',h:'10101e11111111',i:'02000602020207',j:'01000301010502',k:'10101214181412',l:'06020202020207',m:'00001a15151515',n:'00001e11111111',o:'00000e1111110e',p:'001e11111e1010',q:'000f11110f0101',r:'00001619101010',s:'00000f100e011e',t:'04040e04040403',u:'0000111111110f',v:'00001111110a04',w:'0000111115150a',x:'0000110a040a11',y:'001111110f010e',z:'00001f0204081f',
 0:'0e11131519110e',1:'02060202020207',2:'0e11010204081f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010204080808',8:'0e11110e11110e',9:'0e11110f01010e','!':'02020202020002','/':'01010204081010','+':'0004041f040400','-':'0000000e000000',' ':'00000000000000'
};
const fontCache=new Map();
function lettering(label,col='#fff4db',bold=false){
 const key=label+col+bold;
 if(fontCache.has(key))return fontCache.get(key);
 let width=0;
 const list=[...String(label)].map(ch=>{
  const data=(glyphs[ch]||glyphs[' ']).match(/../g).map(h=>parseInt(h,16));
  let w=max(3,Math.ceil(Math.log2(max(...data)+1)));
  width+=w+1+Number(bold);return {data,w}
 });
 const result=sheet(width-1,7,()=>{
  let offset=0;
  for(let {data,w} of list){
   for(let j=0;j<7;j++)for(let i=0;i<w;i++)if(data[j]&(1<<(w-i-1)))box(offset+i,j,1+Number(bold),1,col);
   offset+=w+1+Number(bold)
  }
 });
 fontCache.set(key,result);return result
}
function label(str,x,y,col='#fff5de',size=1,align='left',bold=false,shadow=true){
 const a=lettering(str,col,bold),w=round(a.width*size),h=round(7*size);
 x=round(x-(align==='center'?w/2:align==='right'?w:0));y=round(y);
 if(shadow){
  const s=lettering(str,'#050a1b',bold);
  for(let [u,v] of [[0,2],[1,1],[-1,1],[0,-1]])c.drawImage(s,x+u,y+v,w,h)
 }
 c.drawImage(a,x,y,w,h);return w
}
const heartRows=['  xxxx   xxxx  ',' xwwrrx xrrrrx ','xwwwrrrxrrrrrrx','xwwrrrrrrrrrrrx','xrrrrrrrrrrrrdx','xrrrrrrrrrrrddx',' xdrrrrrrrrddx ','  xdrrrrrrddx  ','   xddrrdddx   ','    xdddddx    ','     xdddx     ','      xdx      ','       x       '];
const heartIcon=pixels(heartRows,{x:'#190d26',w:'#ffc3ad',r:'#ff3549',d:'#bc163a'});
const emptyHeart=pixels(heartRows,{x:'#060b1a',w:'#627491',r:'#283758',d:'#1d213f'});
function heart(x,y,full){c.drawImage(full?heartIcon:emptyHeart,round(x)-7,round(y)-6)}
const countIcon=pixels(['   xxxxxxx   ',' xxwwwwwwwxx ',' xwwwwwwwwmx ','xwwwwwwwwwmmx','xwwwwwwwwwmmx','xwxxxwwwxxxmx','xmxxxwmwxxxmx','xmxxxmmmxxxmx',' xmmmxxxmmmx ','  xxmmmmmxx  ','   xmxmxmx   ','   xxxxxxx   '],{x:ink,w:'#fff5d9',m:'#baa7a3'});
function frame(x,y,w,h,selected=false){
 const col=selected?'#ffc450':'#6787a2';
 box(x+2,y,w-4,h,ink);box(x,y+2,w,h-4,ink);box(x+1,y+1,w-2,h-2,ink);
 box(x+3,y+1,w-6,h-2,col);box(x+1,y+3,w-2,h-6,col);box(x+2,y+2,w-4,h-4,col);
 box(x+2,y+3,w-4,h-6,'#14213b');box(x+3,y+2,w-6,h-4,'#14213b');
 box(x+3,y+2,w-6,2,selected?'#96603a':'#344566');
 box(x+3,y+h-4,w-6,2,'#0b142c');box(x+4,y+1,w-8,1,selected?'#fff3aa':'#acc6d7')
}
function buttonPic(name){
 return sheet(24,24,()=>{
  frame(0,0,24,24);
  const white='#fcf6db';
  if(name==='pause'){box(7,7,3,10,white);box(14,7,3,10,white)}
  if(name==='play')for(let i=-5;i<=5;i++)box(9,12+i,11-abs(i)*2,1,white);
  if(name==='audio'||name==='mute'){
   box(5,10,4,5,white);for(let j=0;j<4;j++)box(8+j,10-j,1,5+2*j,white);
   if(name==='audio'){
    box(13,10,1,5,white);box(14,11,1,3,white);box(17,9,1,7,white);box(18,10,1,5,white);
    box(16,8,1,2,white);box(16,15,1,2,white)
   }else{line(14,10,18,14,white,2);line(14,14,18,10,white,2)}
  }
  if(name==='screen'||name==='shrink'){
   for(let u of [-1,1])for(let v of [-1,1]){
    let x=u<0?6:13,y=v<0?6:13,s=name==='screen'?1:-1;
    box(x,y+(v*s>0?3:0),5,2,white);box(x+(u*s>0?3:0),y,2,5,white)
   }
  }
  if(name==='attack')weapon(0,9,15,.7,.84);
  if(name==='jump'){line(6,12,11,7,white,2);line(12,7,17,12,white,2);box(11,8,3,10,white)}
  if(name==='left'||name==='right'||name==='dash'){
   flip(12,12,name==='left'?-1:1,()=>{
    for(let x of name==='dash'?[-5,0]:[-3]){line(x,-5,x+4,-1,white,2);line(x+4,-1,x,3,white,2)}
   })
  }
  if(name==='swap'){
   box(5,9,13,2,white);box(6,14,13,2,white);line(14,6,17,9,white,2);line(5,14,8,17,white,2)
  }
 })
}
function updateButtons(){
 for(const [id,icon,title] of [['audio',muted?'mute':'audio',muted?'Enable sound (M)':'Mute sound (M)'],['screen',document.fullscreenElement?'shrink':'screen',document.fullscreenElement?'Exit full screen (F)':'Full screen (F)'],['pause',mode==='paused'?'play':'pause',mode==='paused'?'Resume (Esc)':'Pause (Esc)']]){
  const b=$(id);b.replaceChildren(buttonPic(icon));b.title=title;b.setAttribute('aria-label',title)
 }
}
function keycap(x,y,key,txt){
 let w=max(14,lettering(key).width+7);
 box(x,y+1,w,13,'#090c1b');box(x+1,y,w-2,14,'#8c99b2');box(x,y+1,w,12,'#8c99b2');
 box(x+1,y+1,w-2,11,'#222e47');box(x+2,y+1,w-4,1,'#495876');
 label(key,x+w/2,y+3,'#fffdf0',1,'center',false,false);
 if(txt)label(txt,x+w+5,y+3,'#c4d0df');
 return w+5+(txt?lettering(txt).width+12:0)
}
function hud(){
 const small=W<385,mid=round(W/2),x=small?9:14,y=small?10:13;
 let scale=small?.78:1;
 if(W<310)scale=.68;
 c.save();c.translate(x,y);c.scale(scale,scale);
 let spacing=run.max>5?15:17;
 for(let k=0;k<run.max;k++)heart(7+k*spacing,6,k<run.hp);
 coin(6,25,1.17);const goldWidth=label(''+run.gold,17,21,'#ffdc62',1.28,'left',true);
 let skullX=max(42,24+goldWidth);
 c.drawImage(countIcon,skullX,19);label(kills+'/'+total,skullX+17,21,'#fff5dc',1.15,'left',true);
 c.restore();
 let headingY=W<318?y+34:y;
 let w=label('LEVEL '+run.level,mid,headingY,'#ffe197',small?1.2:1.65,'center',true);
 if(W>=355)for(let d of [-1,1])flip(mid+d*(w/2+10),headingY+5,d,()=>{
  box(0,0,24,1,'#bb8747');box(1,-1,15,1,'#f5c26a');disk(0,0,3,'#5b3832');disk(0,0,2,'#ffcd66');dot(0,0,'#fff5c4');dot(26,0,'#ffcf71')
 });
 label(places[theme],mid,headingY+(small?14:18),'#faf0d9',1,'center');
 if(toastTime>0){
  let width=lettering(toast).width+18,ty=headingY+34;
  box(mid-width/2,ty,width,17,'#090f25e8');label(toast,mid,ty+5,'#ffdf86',1,'center')
 }
 if(!touch){
  let y0=H-19;
  const hints=[['A',''],['D','Move'],['Space','Jump'],['J','Attack'],['K','Dash'],['Q','Swap']];
  if(W<469)hints.pop();
  let rowWidth=hints.reduce((a,[k,txt])=>a+max(14,lettering(k).width+7)+5+(txt?lettering(txt).width+12:0),-12);
  let u=mid-round(rowWidth/2);
  for(let [key,txt] of hints)u+=keycap(u,y0-7,key,txt);
  if(W>=408){
   frame(x-1,y0-14,29,28,true);
   if(p.weapon===2)weapon(2,x+12,y0,.44);
   else weapon(p.weapon,x+8,y0+6,.76,p.weapon===3?.78:1.12);
   if(W>=520){
    label(weapons[p.weapon].name,x+34,y0-4,'#fff2d2');
   }
   const barX=W-65;
   for(let i=0;i<2;i++){line(barX+i*5,y0-5,barX+i*5+4,y0-1,'#75e6f9',2);line(barX+i*5+4,y0-1,barX+i*5,y0+3,'#75e6f9',2)}
   box(barX+15,y0-3,37,7,'#39506a');box(barX+16,y0-2,35,5,'#122036');
   box(barX+16,y0-2,35*(1-p.recharge/1.05),5,'#2dbed9');box(barX+16,y0-2,35*(1-p.recharge/1.05),2,'#93fff4')
  }
 }else{
  let yy=ground+11;
  label(weapons[p.weapon].name,mid,yy,'#ffdf90',1,'center');
  box(mid-20,yy+11,40,2,'#283951');box(mid-20,yy+11,40*(1-p.recharge/1.05),2,'#7aeeff')
 }
 // Direction markers for enemies outside a scrolling viewport.
 for(let dir of [-1,1]){
  const outside=enemies.filter(e=>dir<0?e.x<view-5:e.x>view+W+5);
  if(outside.length||dir>0&&kills===total&&gateX>view+W){
   flip(dir>0?W-9:9,ground-40,dir,()=>{
    for(let i=0;i<6;i++)box(i,-5+i,1,11-2*i,outside.length?'#ff8864':'#76ffcc')
   })
  }
 }
}

let audioCtx,muted=false;
try{muted=localStorage.getItem('emberfall-audio')==='off'}catch{}
function enableAudio(){
 if(muted)return;
 try{
  if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})
 }catch{}
}
function sfx(name){
 if(muted||!audioCtx)return;
 const tones={
  gold:[1046,1568],jump:[260,460],cut:[193,89],hit:[150,70],hurt:[224,134,83],dash:[460,146],
  fall:[360,240,150],weapon:[523,659,784,1046],win:[392,523,659,784,1046,1318],gate:[440,660,880],
  swap:[392,523],bow:[799,382],buy:[659,988,1318]
 }[name];
 const quick=['cut','hit','jump','dash','bow'].includes(name);
 tones.forEach((freq,i)=>{
  let osc=audioCtx.createOscillator(),gain=audioCtx.createGain(),start=audioCtx.currentTime+i*(quick?.035:.078);
  osc.type=['gold','buy','gate','weapon','win'].includes(name)?'sine':'triangle';
  osc.frequency.setValueAtTime(freq,start);osc.frequency.exponentialRampToValueAtTime(quick?freq*.56:freq*1.01,start+.08);
  gain.gain.setValueAtTime(.00001,start);gain.gain.exponentialRampToValueAtTime(.065,start+.005);gain.gain.exponentialRampToValueAtTime(.00001,start+(quick?.095:.24));
  osc.connect(gain);gain.connect(audioCtx.destination);osc.start(start);osc.stop(start+.25)
 })
}
function mute(){
 muted=!muted;try{localStorage.setItem('emberfall-audio',muted?'off':'on')}catch{}
 enableAudio();sfx('gold');updateButtons()
}
let previousMode='ready';
function openDialog(which){
 clearInput();mode=which;
 const shop=mode==='shop',dead=mode==='dead',reset=mode==='reset';
 const heading=shop?'Level clear!':dead?'Knight fallen':reset?'New run?':'Paused';
 $('tag').textContent='Emberfall  /  Level '+run.level;
 const title=lettering(heading.toUpperCase(),'#fff2c9',true);
 const clone=document.createElement('canvas');clone.width=title.width;clone.height=7;clone.getContext('2d').drawImage(title,0,0);
 $('heading').replaceChildren(clone);$('heading').setAttribute('aria-label',heading);
 $('dialog').hidden=false;$('options').replaceChildren();
 const button=(txt,fn,primary=false,cost=null,disabled=false)=>{
  let b=document.createElement('button');b.innerText=txt;
  if(cost!==null){let span=document.createElement('strong');span.innerText=cost+' gold';b.append(span)}
  if(primary)b.className='primary';b.disabled=disabled;
  b.addEventListener('click',()=>{enableAudio();fn()});$('options').append(b)
 };
 const retry=()=>{run=JSON.parse(JSON.stringify(checkpoint));levelStart()};
 const stats='<p><b>'+run.gold+' gold</b> &nbsp; '+run.hp+'/'+run.max+' hearts &nbsp; +'+run.strength+' damage</p>';
 if(shop){
  $('info').innerHTML=stats+'<p>Spend gold here or save it. You recover one heart on the next level.</p>';
  const buy=(cost,fn)=>()=>{if(run.gold>=cost){run.gold-=cost;fn();sfx('buy');openDialog('shop')}};
  let price=14+run.strength*8;
  button('Upgrade damage +1',buy(price,()=>run.strength++),false,price,run.gold<price);
  button(run.max>=8?'Max hearts reached':'Add a heart slot',buy(24,()=>{run.max++;run.hp++}),false,24,run.max>=8||run.gold<24);
  button('Restore all hearts',buy(6,()=>run.hp=run.max),false,6,run.hp>=run.max||run.gold<6);
  button('Start level '+(run.level+1),()=>{run.hp=min(run.max,run.hp+1);run.level++;levelStart()},true)
 }else if(dead){
  $('info').innerHTML='<p>You defeated <b>'+kills+' of '+total+'</b> enemies.</p><p>Retry with the equipment and gold you had at the start of this level.</p>';
  button('Retry level',retry,true);
  if(run.level>1)button('New run',()=>openDialog('reset'))
 }else if(reset){
  $('info').innerHTML='<p>This clears your checkpoint, coins and weapons and starts again at level 1.</p>';
  button('Keep progress',()=>openDialog(run.hp>0?'paused':'dead'),true);
  button('Start again',()=>{run=cleanRun();levelStart()})
 }else{
  $('info').innerHTML='<p>Defeat every enemy and enter the glowing gate on the right.</p>'+stats+
   '<div>Move <b>A D / Arrows</b></div><div>Double jump <b>Space / W</b></div><div>Hold to attack <b>J / Click</b></div><div>Dash <b>K / Shift</b></div><div>Swap weapon <b>Q</b></div>';
  button('Resume',resume,true);button('Retry level',retry);
  if(run.level>1)button('New run',()=>openDialog('reset'))
 }
 updateButtons();$('options').querySelector('.primary').focus({preventScroll:true})
}
function resume(){
 mode=previousMode;$('dialog').hidden=true;clearInput();updateButtons()
}
function pause(){
 if(mode==='paused')resume();
 else if(mode==='ready'||mode==='play'){previousMode=mode;openDialog('paused')}
 else if(mode==='reset')openDialog(run.hp>0?'paused':'dead')
}
async function fullscreen(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
  else throw Error()
 }catch{notify('Full screen unavailable')}
}
$('pause').onclick=()=>{enableAudio();pause()};
$('screen').onclick=()=>{fullscreen();$('screen').blur()};
$('audio').onclick=()=>{mute();$('audio').blur()};
document.addEventListener('fullscreenchange',updateButtons);
const bindings={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',KeyW:'jump',ArrowUp:'jump',KeyJ:'attack',KeyX:'attack',KeyK:'dash',ShiftLeft:'dash',ShiftRight:'dash',KeyQ:'swap'};
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(['Escape','KeyP','KeyM','KeyF'].includes(e.code)){
  e.preventDefault();if(e.repeat)return;
  if(e.code==='KeyM')mute();else if(e.code==='KeyF')fullscreen();else pause();
  return
 }
 if(!['play','ready'].includes(mode))return;
 if(e.target.tagName==='BUTTON'&&e.code==='Space')return;
 const act=bindings[e.code];if(!act)return;
 e.preventDefault();if(e.repeat)return;
 enableAudio();press(act)
});
window.addEventListener('keyup',e=>keys.delete(bindings[e.code]));
function connectInput(el,act){
 el.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  e.preventDefault();el.setPointerCapture(e.pointerId);enableAudio();el.classList.add('pressed');press(act)
 });
 const up=()=>{keys.delete(act);el.classList.remove('pressed')};
 el.addEventListener('lostpointercapture',up);el.addEventListener('pointercancel',up);
}
for(let b of document.querySelectorAll('[data-input]')){b.replaceChildren(buttonPic(b.dataset.input));connectInput(b,b.dataset.input)}
connectInput(world,'attack');
window.addEventListener('blur',()=>{clearInput();if(mode==='play')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
function resize(){
 const aspect=innerWidth/innerHeight;
 touch=matchMedia('(pointer: coarse)').matches||innerWidth<740||aspect<.86;
 document.body.classList.toggle('mobile',touch);
 W=round(min(560,aspect*394));
 if(aspect<.74)W=round(max(215,aspect*410));
 H=round(W/aspect);
 if(H<252)H=252;
 ground=H-(touch?max(62,round(H*.20)):max(47,round(H*.17)));
 world.width=W;world.height=H;main.imageSmoothingEnabled=false;
 view=clamp(p.x-W*.43,0,stageWidth-W);
 background();terrain();draw()
}
window.addEventListener('resize',resize);
function draw(){
 drawSky();
 c.save();
 c.translate(-round(view),0);
 if(!prefersCalm&&shake>0)c.translate(round((Math.random()-.5)*shake),round((Math.random()-.5)*shake));
 gate();c.drawImage(stone,0,0);
 for(let a of lamps)flame(...a);
 for(let [u,v,z,f] of motes){
  const x=u+sin(t*.7+z)*6,y=ground-((v+t*f)%ground);
  if(y<ground*.46)continue;
  c.globalAlpha=.56+.38*sin(z+t*1.8);dot(x,y,'#fff9a6');glow(x,y,4,'#ffda7073')
 }
 c.globalAlpha=1;c.translate(0,ground);
 for(let it of items)loot(it);
 for(let e of enemies)foe(e);
 for(let a of trails)knight(a,true);
 knight(p);
 if(mode==='ready'){
  const y=p.y-52+round(sin(t*4)*1.5);
  for(let i=0;i<5;i++)box(p.x-4+i,y+i,9-i*2,1,'#fff4bf')
 }
 for(let s of shots){
  if(s.friendly){
   const a=Math.atan2(s.vy,s.vx);
   c.save();c.translate(round(s.x),round(s.y));c.rotate(a);
   glow(0,0,10,'#ff6b0077');box(-13,0,14,2,'#ff9a25');box(-5,0,6,1,'#fffaaa');box(-2,-1,2,4,'#ffe063');c.restore()
  }else{glow(s.x,s.y,14,'#ff285d9e');disk(s.x,s.y,4,'#fb235d');disk(s.x,s.y,2,'#ffe7b4')}
 }
 for(let q of fx){c.globalAlpha=clamp(q.life*6,0,1);box(q.x,q.y,q.size,q.size,q.col)}
 c.globalAlpha=1;for(let f of floats)label(f.label,f.x,f.y,f.col,1,'center',true);
 c.restore();
 if(p.inv>1.12)box(0,0,W,H,'#ff2d3b17');
 hud()
}
let prev=0,carry=0;
function frameLoop(now){
 let dt=min((now-prev)/1000,.05);prev=now;
 if(mode==='play'||mode==='ready'){
  t+=dt;toastTime-=dt;shake=max(0,shake-dt*14);
  carry+=dt;
  while(carry>=1/120){
   if(mode==='play')step(1/120);
   carry-=1/120
  }
  for(let a of fx){a.x+=a.vx*dt;a.vy+=158*dt;a.y+=a.vy*dt;a.life-=dt}
  for(let a of floats){a.y-=dt*26;a.life-=dt}
  for(let a of trails)a.life-=dt;
  fx=fx.filter(a=>a.life>0);floats=floats.filter(a=>a.life>0);trails=trails.filter(a=>a.life>0);
  draw()
 }
 requestAnimationFrame(frameLoop)
}
readSave();levelStart();requestAnimationFrame(frameLoop);
