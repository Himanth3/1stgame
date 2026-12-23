'use strict';
const places=['Moonlit Pass','Crimson Reach','Jade Hollow','Violet Peaks','Ember Keep'];
const saveKey='emberfall-checkpoint-v1';
const cleanRun=()=>({level:1,hp:5,max:5,gold:0,strength:0,weapon:0,owned:[0]});
let run=cleanRun(),checkpoint,p,mode='ready',platforms=[],enemies=[],items=[],shots=[],fx=[],floats=[],trails=[];
let total=0,kills=0,gateX=511,played=0,shake=0,toast='',toastTime=0,gateDelay=0,gateHint=0;
let keys=new Set(),jumpBuffer=0,dashBuffer=0,hitBuffer=0,touch=false;
const prefersCalm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function readSave(){
 try{
  const s=JSON.parse(localStorage.getItem(saveKey));
  if(s&&Number.isInteger(s.level)&&s.level>=1&&s.level<100000&&s.owned?.includes(s.weapon)&&s.owned.every(n=>weapons[n])&&s.max<=8&&s.hp>0)run=s
 }catch{}
}
function storeSave(){
 try{localStorage.setItem(saveKey,JSON.stringify(checkpoint))}catch{}
}
function notify(msg,duration=1.55){
 toast=msg;toastTime=duration;$('announcement').textContent=msg;
}
function clearInput(){
 keys.clear();jumpBuffer=dashBuffer=hitBuffer=0;
 document.querySelectorAll('.pressed').forEach(b=>b.classList.remove('pressed'))
}
function levelStart(){
 const n=run.level;
 theme=(n-1)%5;stageWidth=560+min(4,n-1)*88;
 gateX=stageWidth-49;
 p={x:63,y:0,vx:0,vy:0,dir:1,on:true,jumps:0,coyote:.1,weapon:run.weapon,inv:0,cool:0,swing:0,dash:0,recharge:0,stun:0};
 clearInput();view=kills=shake=gateDelay=gateHint=played=toastTime=0;
 platforms=[];enemies=[];items=[];shots=[];fx=[];floats=[];trails=[];
 const addGold=(x,y,count,gap=19)=>{for(let i=0;i<count;i++)items.push({x:x+i*gap,y,type:'gold'})};
 const spawn=(kind,x,platform=null)=>{
  const boss=kind==='king',flying=kind==='bat',y=flying?-114:platform?platform.y:0;
  let hp=({slime:3,guard:5,bat:2,mage:4,king:26})[kind]+floor((n-1)*.75)*(boss?3:1);
  const h=({slime:16,guard:28,bat:13,mage:31,king:51})[kind];
  enemies.push({id:enemies.length,kind,h,x,y,ox:x,oy:y,dir:-1,platform,hit:0,wind:0,swing:0,boss,hp,maxHP:hp,cool:1+enemies.length*.14,kick:0,ice:0})
 };
 const count=3+min(4,n-1),step=(stageWidth-268)/(count-1);
 for(let i=0;i<count;i++){
  let x=round(122+i*step),w=n===1?96:(i%2?78:84);
  let y=n===1?[-58,-107,-58][i]:-(i%2===0?52+(i*3+n*7)%14:98+((n+3)*5+i*3)%17);
  platforms.push({x:round(x-w/2),y,w})
 }
 const pickup=(n-1)%3+1;
 let lootIndex=n===1?1:1+((n-2)%(count-2));
 platforms.forEach((s,i)=>{
  let mid=s.x+round(s.w/2);
  if(i===lootIndex)items.push({x:mid,y:s.y-20,type:pickup});
  else if(i===count-1){addGold(s.x+15,s.y-20,2);spawn(n%3===0?'mage':'slime',s.x+s.w-22,s)}
  else if(i===0)addGold(mid-30,s.y-19,4,20);
  else if(i%2===0){spawn(n>2?'mage':'slime',mid,s);addGold(mid-14,s.y-49,3,15)}
  else addGold(mid-20,s.y-18,3,20)
 });
 addGold(102,-14,4,19);
 spawn('slime',199);
 spawn('guard',n===1?323:289);
 spawn('bat',n===1?362:344);
 if(n===1)addGold(382,-14,3,19);
 else{
  for(let x=325;x<gateX-65;x+=116)addGold(x,-15,3,18);
  for(let x=411;x<gateX-40;x+=114)spawn(x>480&&n%2?'guard':'slime',x);
  if(n>=3)spawn('bat',gateX-90);
  if(n%5===0)spawn('king',gateX-46);
  if(n>=6)spawn('guard',gateX-105);
  if(n>=8)spawn('mage',platforms[0].x+44,platforms[0])
 }
 for(let e of enemies)if(e.kind==='bat'&&n!==1)e.y=e.oy=-139;
 total=enemies.length;
 checkpoint=JSON.parse(JSON.stringify(run));storeSave();
 document.title='Emberfall • '+places[theme];mode='ready';$('dialog').hidden=true;
 resize();updateButtons();
}
function press(action){
 if(!['ready','play'].includes(mode))return;
 if(action==='swap'){
  if(run.owned.length===1){notify('Find a glowing weapon');return}
  p.weapon=run.weapon=run.owned[(run.owned.indexOf(p.weapon)+1)%run.owned.length];
  p.swing=0;notify(weapons[p.weapon].name,.9);sfx('swap');return
 }
 if(mode==='ready')mode='play';
 if(action==='jump')jumpBuffer=.14;
 if(action==='dash')dashBuffer=.12;
 if(action==='attack')hitBuffer=.13;
 keys.add(action);
}
function burst(x,y,col,n=8,velocity=52){
 for(let i=0;i<n;i++){
  let a=Math.random()*TAU,s=(.25+Math.random())*velocity;
  fx.push({x,y,vx:cos(a)*s,vy:sin(a)*s-20,life:.2+Math.random()*.36,col,size:Math.random()>.5?2:1})
 }
}
function floating(x,y,label,col){floats.push({x,y,label,col,life:.72})}
function takeHit(sign){
 if(p.inv>0||p.dash>0||mode!=='play')return;
 run.hp--;p.inv=1.35;p.stun=.15;p.vx=sign*129;p.vy=-122;p.on=false;p.swing=0;
 shake=4;burst(p.x,p.y-14,'#ff5065',15);sfx('hurt');
 if(run.hp<=0){mode='dead';openDialog('dead')}
}
function wound(e,dmg,dir,frost=false){
 if(e.hp<=0)return;
 e.hp-=dmg;e.hit=.14;e.kick=dir*(e.boss?34:92);
 if(frost)e.ice=.95;
 if(!e.boss){e.wind=e.swing=0;e.cool=max(e.cool,.4)}
 const col=frost?'#82ffff':'#ffe6a1';
 burst(e.x,e.y-e.h*.47,col,7);floating(e.x,e.y-e.h-6,String(dmg),col);
 shake=max(shake,1.45);sfx('hit');
 if(e.hp>0)return;
 kills++;burst(e.x,e.y-10,'#d181fe',16,72);sfx('fall');
 const amount=e.boss?12:3;
 for(let j=0;j<amount;j++)items.push({x:clamp(e.x+(j-1)*5,12,stageWidth-12),y:e.y-9,type:'gold',drop:true,vy:-80-10*j,age:0});
 if(kills===total){
  gateDelay=.48;notify('Gate open! Go right',2.6);sfx('gate');
  shots=shots.filter(s=>s.friendly);
 }
}
function attack(){
 const w=weapons[p.weapon];
 let near=null,dist=w.reach+4;
 for(let e of enemies){
  if(e.hp<=0)continue;
  const d=hypot(e.x-p.x,e.y-e.h*.5-p.y+14);
  if(d<dist&&abs(e.y-e.h*.5-p.y+14)<(p.weapon===2?90:25)){dist=d;near=e}
 }
 if(near&&abs(near.x-p.x)>3&&(!keys.has('left')&&!keys.has('right')||dist<27||p.weapon===2))p.dir=Math.sign(near.x-p.x);
 p.swing=.22;p.cool=w.time;sfx(p.weapon===2?'bow':'cut');
 if(p.weapon===2){
  const a=near?Math.atan2(near.y-near.h*.5-p.y+13,near.x-p.x):p.dir===1?0:PI;
  shots.push({x:p.x,y:p.y-13,vx:cos(a)*310,vy:sin(a)*310,friendly:true,life:1.6,dmg:w.power+run.strength});return
 }
 for(let e of enemies){
  const dx=(e.x-p.x)*p.dir,dy=e.y-e.h*.5-p.y+14;
  if(dx>=-12&&dx<w.reach+(e.boss?10:4)&&abs(dy)<(e.boss?37:24))wound(e,w.power+run.strength,p.dir,p.weapon===1)
 }
}
function heroStep(dt){
 for(let a of ['inv','cool','swing','dash','recharge','stun','coyote'])p[a]=max(0,p[a]-dt);
 const move=Number(keys.has('right'))-Number(keys.has('left'));
 if(p.stun<=0){
  if(p.dash<=0){
   if(move!==0&&p.swing<.13)p.dir=move;
   p.vx+=clamp(move*116-p.vx,-dt*1050,dt*1050);
   if(jumpBuffer>0&&(p.coyote>0||p.jumps<2)){
    const first=p.coyote>0||p.on;
    p.jumps=first?1:2;p.on=false;p.coyote=0;p.vy=first?-270:-245;
    jumpBuffer=0;burst(p.x,p.y,'#a1e8e8',7,34);sfx('jump')
   }
   if(dashBuffer>0&&!p.recharge){p.dash=.145;p.recharge=1.05;dashBuffer=0;sfx('dash')}
   if((keys.has('attack')||hitBuffer>0)&&!p.cool){attack();hitBuffer=0}
  }
  if(p.dash>0){
   p.vx=p.dir*370;p.vy=0;
   if(!trails.length||trails.at(-1).life<.125)trails.push({...p,life:.15})
  }
 }
 jumpBuffer-=dt;dashBuffer-=dt;hitBuffer-=dt;
 p.x=clamp(p.x+p.vx*dt,10,stageWidth-10);
 const prev=p.y;
 if(!p.dash)p.vy=min(355,p.vy+510*dt);
 p.y+=p.vy*dt;p.on=false;
 let floorY=0;
 for(let s of platforms){
  if(p.x>s.x-5&&p.x<s.x+s.w+5&&prev<=s.y+.001&&p.vy>=0&&p.y>=s.y)floorY=min(s.y,floorY)
 }
 if(p.y>=floorY){
  if(p.vy>185)burst(p.x,floorY,'#70af72',5,20);
  p.y=floorY;p.vy=0;p.on=true;p.jumps=0;p.coyote=.1
 }else if(!p.coyote&&!p.jumps)p.jumps=1;
 if(p.y<47-ground){p.y=47-ground;p.vy=max(0,p.vy)}
}
function enemyStep(e,dt){
 if(e.hp<=0)return;
 for(let a of ['hit','cool','ice','swing'])e[a]=max(0,e[a]-dt);
 let dx=p.x-e.x,dy=p.y-e.y,dir=dx<0?-1:1;
 const slow=e.ice>0?.42:1;
 const speed=(e.kind==='slime'?19:e.boss?31:25)+min(31,run.level*2);
 let lo=e.platform?e.platform.x+11:13,hi=e.platform?e.platform.x+e.platform.w-11:stageWidth-14;
 if(e.wind>0){
  e.wind-=dt*slow;
  if(e.wind<=0){
   e.swing=.24;e.cool=e.boss?.82:1.4;
   if(e.kind==='mage'){
    const a=Math.atan2(dy+5,dx);
    shots.push({x:e.x,y:e.y-19,vx:cos(a)*78,vy:sin(a)*78,life:2.8})
   }
  }
 }else if(!e.swing&&e.hit<.09){
  if(e.kind==='bat'){
   let hunt=abs(dx)<112&&abs(dy)<147;
   let tx=hunt?p.x:e.ox+sin(played*1.7)*24,ty=hunt?p.y-8:e.oy+sin(played*3)*7;
   let len=max(1,hypot(tx-e.x,ty-e.y)),v=min(len,dt*(44+min(20,run.level*2))*slow);
   e.x+=v*(tx-e.x)/len;e.y+=v*(ty-e.y)/len;e.dir=dir;
  }else if(e.kind==='mage'){
   e.dir=dir;
   if(abs(dx)<174&&!e.cool)e.wind=.58
  }else{
   const chasing=abs(dx)<(e.boss?175:102)&&abs(dy)<41;
   if(chasing)e.dir=dir;
   if(chasing&&e.kind!=='slime'&&abs(dx)<(e.boss?40:30)&&!e.cool)e.wind=e.boss?.46:.36;
   else if(!chasing||abs(dx)>13){
    if(!chasing){
     if(e.x<=max(e.ox-24,lo)+.2)e.dir=1;
     if(e.x>=min(e.ox+24,hi)-.2)e.dir=-1
    }
    e.x+=e.dir*speed*(chasing?1:.47)*dt*slow
   }
  }
 }
 e.x=clamp(e.x+e.kick*dt,lo,hi);e.kick*=.87;
 dx=p.x-e.x;dy=p.y-e.y;
 if(e.swing>0&&e.kind!=='mage'&&abs(dy)<(e.boss?42:26)&&abs(dx)<(e.boss?47:32)&&dx*e.dir>=-4)takeHit(dir);
 if(abs(dx)<(e.boss?21:15)&&dy>-e.h-2&&dy<27&&e.hit<=0){
  if(p.vy>30&&dy<-e.h+10&&!p.dash){
   p.vy=-190;p.jumps=1;wound(e,2+run.strength,-dir);sfx('jump')
  }else if(!e.wind)takeHit(dir)
 }
}
function collect(dt){
 for(let v of items){
  let d=hypot(p.x-v.x,p.y-13-v.y);
  if(v.drop){
   v.age+=dt;v.vy+=295*dt;v.y=min(-7,v.y+dt*v.vy);
   if(v.age>.32){let a=min(1,dt*max(7,255/max(1,d)));v.x+=(p.x-v.x)*a;v.y+=(p.y-13-v.y)*a}
  }
  if(d>(v.type==='gold'?16:21))continue;
  v.gone=true;
  if(v.type==='gold'){run.gold++;sfx('gold');burst(v.x,v.y,'#ffdb53',5,32)}
  else{
   if(!run.owned.includes(v.type))run.owned.push(v.type);
   else{run.gold+=5;floating(v.x,v.y-15,'+5 GOLD','#ffdb53')}
   p.weapon=run.weapon=v.type;p.swing=p.cool=0;
   burst(v.x,v.y,weapons[v.type].color,19,60);notify(weapons[v.type].name+' equipped');sfx('weapon')
  }
 }
 items=items.filter(v=>!v.gone)
}
function step(dt){
 played+=dt;heroStep(dt);
 for(let e of enemies){enemyStep(e,dt);if(mode==='dead')return}
 for(let s of shots){
  s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;
  if(s.friendly){
   for(let e of enemies)if(e.hp>0&&abs(e.x-s.x)<11&&s.y>e.y-e.h-3&&s.y<e.y+2){
    wound(e,s.dmg,Math.sign(s.vx));s.life=0;break
   }
  }else if(abs(s.x-p.x)<10&&s.y>p.y-29&&s.y<p.y+2){
   takeHit(Math.sign(s.vx));s.life=0;if(mode==='dead')return
  }
 }
 enemies=enemies.filter(e=>e.hp>0);shots=shots.filter(s=>s.life>0);
 collect(dt);gateDelay-=dt;gateHint-=dt;
 if(abs(p.x-gateX)<15&&p.y>-29){
  if(kills===total&&gateDelay<=0){
   run.gold+=items.filter(v=>v.drop).length;mode='shop';sfx('win');openDialog('shop')
  }else if(kills!==total&&gateHint<=0){notify('Defeat all enemies');gateHint=3}
 }
 view=clamp(p.x-W*.43,0,stageWidth-W)
}
