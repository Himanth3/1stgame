'use strict';
// Artwork is painted into small pixel buffers. Only the moving layers are redrawn.
const $ = id=>document.getElementById(id);
const world=$('world'), main=world.getContext('2d',{alpha:false});
const {floor,round,sin,cos,abs,max,min,PI,sqrt,hypot}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)), TAU=PI*2;
let c=main, W=560,H=315,ground=260,view=0,stageWidth=560;
let sky,range,woods,stone,t=0,theme=0,seed=0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const ri=(a,b)=>a+floor(rng()*(b-a+1)),pick=a=>a[floor(rng()*a.length)];
function sheet(w,h,draw){
 const prev=c,can=document.createElement('canvas');can.width=round(w);can.height=round(h);
 c=can.getContext('2d');c.imageSmoothingEnabled=false;draw();c=prev;return can
}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
function dot(x,y,col){box(x,y,1,1,col)}
function line(x0,y0,x1,y1,col,width=1){
 const l=max(abs(x1-x0),abs(y1-y0),1);
 for(let i=0;i<=l;i++)box(x0+(x1-x0)*i/l,y0+(y1-y0)*i/l,width,width,col)
}
function disk(x,y,r,col,squash=1){
 for(let i=-floor(r*squash);i<=r*squash;i++){
  const l=round(sqrt(max(0,r*r-i*i/(squash*squash))));
  box(x-l,y+i,2*l+1,1,col)
 }
}
function glow(x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
 box(x-r,y-r,r*2,r*2,g)
}
function grad(y,h,colors){
 const g=c.createLinearGradient(0,y,0,y+h);
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
}
function cross(x,y,col,n=2){
 box(x-n,y,n*2+1,1,col);box(x,y-n,1,n*2+1,col);dot(x,y,'#ffffed')
}
function flip(x,y,dir,draw){
 c.save();c.translate(round(x),round(y));c.scale(dir,1);draw();c.restore()
}
const skies=[
 ['#0a112d','#172458','#294580','#327bb0','#5ad1d9','#fce2ab'],
 ['#100c2b','#2c1e59','#6c3771','#c65e79','#fa997a','#ffda86'],
 ['#080f27','#112e45','#125164','#138284','#46d7b5','#f8f09d'],
 ['#0f0c2f','#22165c','#462693','#7448bb','#d687ed','#ffe4a4'],
 ['#150b24','#331337','#741d40','#bc3645','#ff802e','#ffcc66']
];
let stars=[],waterfalls=[],lamps=[],motes=[];
function background(){
 seed=736201+theme;stars=[];waterfalls=[];motes=[];
 const h=ground,sw=W+26,moon=round(W*.586),my=round(h*.315),r=round(clamp(h*.128,25,48));
 const tint=skies[theme],warm=theme===1||theme===4;
 sky=sheet(sw,H,()=>{
  box(0,0,sw,H,grad(0,h*.87,tint));
  for(let i=0;i<sw*h/245;i++){
   let x=ri(0,sw),y=ri(1,h*.56);
   if(hypot(x-moon,y-my)<r+2)continue;
   const v=pick(['#a4d7f2','#cdf5ff','#9eb2ff','#ffffff','#ffe9c3']);
   c.globalAlpha=rng()*.65+.22;dot(x,y,v);
   if(rng()<.07){stars.push([x,y,rng()*7]);glow(x,y,5,'#94f8ff4e')}
  }
  c.globalAlpha=1;
  glow(moon,my,r*4,warm?'#ff86476e':'#41e3ff61');
  glow(moon,my,r*2.35,warm?'#ffce7477':'#80faff7f');
  glow(moon,my,r*1.35,'#fffdae9a');
  disk(moon,my,r,warm?'#ffefa9':'#d6fff2');
  disk(moon,my-1,r-1,grad(my-r,2*r,warm?['#fffbd3','#ffed97','#ffc769']:['#ffffe6','#e8ffef','#9deff2']));
  for(let i=0;i<58;i++){
   const x=ri(-r,r),y=ri(-r,r),size=ri(1,round(r*.16));
   if(hypot(x,y)+size<r-1)disk(moon+x,my+y,size,warm?'#ffc86846':'#79dfea38',.77)
  }
  // Tiers of side-lit, ragged clouds.
  function cloud(x,y,size,flipSide){
   c.save();c.translate(x,y);c.scale(flipSide,1);
   const clouds=[];
   for(let a=0;a<size;a+=ri(3,8)){
    const n=sin(a/size*PI),l=round((.45+rng()*.65)*size*.14*n+1);
    clouds.push([a,ri(-2,2),l])
   }
   for(let pass=0;pass<3;pass++){
    const colors=warm?['#ffbe8090','#a9516bd4','#64335eaa']:['#76d9f786','#448ac7af','#2a548fc0'];
    for(const [a,b,l] of clouds)disk(a-pass*2,b+pass,l,colors[pass],.42);
    box(-3,3+pass,size+5,2,colors[pass])
   }
   for(let i=0;i<14;i++)box(ri(-24,size),ri(4,10),ri(4,round(size*.43)),1,warm?'#f799795e':'#8ad7fd58');
   c.restore()
  }
  for(const [x,y,size,side] of [[0,.32,78,1],[.22,.43,112,1],[.49,.47,64,1],[.92,.29,94,-1],[1,.52,122,-1],[.12,.59,110,1],[.75,.60,72,-1]]){
   cloud(round(x*sw),round(y*h),round(size*min(1,W/410)),side)
  }
  for(let i=0;i<38;i++)box(ri(-15,sw),ri(my+.60*r,h*.70),ri(6,53),1,warm?'#ffdd962b':'#c3ffff33')
 });
 range=sheet(sw,H,()=>{
  // Layered ridgelines with directional facets and snow along the crests.
  function mountain(x,top,width,height,shade,light,snow){
   let phase=rng()*6,drift=0;
   for(let j=0;j<height;j++){
    let k=j/height;
    drift=drift*.93+(rng()-.51)*2.7;
    const a=x+k*width*.09+sin(j*.11+phase)*j*.064+drift;
    let left=round(x-(k**.92)*width*.55+sin(j*.3)*3+drift);
    let right=round(x+k*width*.47+sin(j*.31)*2-drift);
    let edge=round(a+sin(j*.26)*j*.08-j*.13);
    if(right<=left)continue;
    box(left,top+j,right-left,1,shade);
    box(edge,top+j,right-edge,1,light);
    for(let z=0;z<5;z++){
     const p=sin(z*9.42+phase)*.16+.14;
     box(a+j*p*width/height+ri(-1,1),top+j,round((.5+sin(j*.13+z)*.5)*j*.15),1,shade)
    }
    if(k<.29+.08*sin(j*.34)){
     box(edge,top+j,(right-edge)*(.7+rng()*.3),1,snow);
     if(rng()<.6)box(left,top+j,(edge-left)*.29,1,light)
    }
   }
  }
  const cols=warm?['#75345e','#bb626f','#ffb785','#512950','#854065','#f28a72']:['#28639a','#448fc0','#87dbec','#193d74','#275d91','#589fc2'];
  for(const [x,y,a] of [[.0,.47,.38],[.17,.39,.37],[.33,.52,.33],[.48,.44,.35],[.60,.56,.35],[.75,.39,.36],[.88,.48,.35],[1,.34,.46]])
    mountain(x*sw,h*y,sw*a,h*(1-y),...cols.slice(0,3));
  box(0,h*.48,sw,h*.43,grad(h*.48,h*.43,[tint[4]+'00',tint[4]+'9a']));
  for(const [x,y,a] of [[.08,.50,.52],[.42,.57,.40],[.68,.62,.32],[.87,.45,.45],[.99,.32,.39]])
    mountain(x*sw,h*y,sw*a,h*(1-y),...cols.slice(3));
  box(0,h*.5,sw,h*.37,grad(h*.5,h*.37,[tint[4]+'00',tint[4]+'c0']));
  castle(round(W*(W<355?.29:.257)),round(h*.551),min(1.17,h/255,W/425),warm);
  if(theme===2||theme===3){c.globalCompositeOperation='source-atop';box(0,0,sw,H,tint[2]+'72');c.globalCompositeOperation='source-over'}
 });
 woods=sheet(sw+24,H,()=>{
  const cl=warm?['#512748','#351b3a','#1d1531','#100e24']:theme===3?['#42347c','#2b2359','#151539','#0a1026']:['#155379','#12375a','#0c2140','#071429'];
  let l=0;
  for(let j=0;j<3;j++){
   const col=cl[j],slope=[.37,.32,.23][j];
   for(let x=0;x<sw+24;x++){
    let d=abs(x/sw-.55)*2;
    l=clamp(l+ri(-1,1),-6,6);
    const bottom=h*(.85+j*.087-slope*d*d)+sin(x*.041+j*2)*4+sin(x*.091)*3+l*.42;
    box(x,bottom,1,H-bottom,col);
    if(rng()<.28)pine(x,bottom+3,ri(9,22)+j*6+floor(d*d*19),col);
   }
   if(j<2)box(0,h*(.68+j*.105),sw+24,h*.23,grad(h*(.68+j*.105),h*.23,[tint[4]+'00',tint[4]+'57']))
  }
  for(let side of [1,-1])for(let j=0;j<10;j++){
   let k=ri(0,round(sw*.18));pine(side>0?k:sw+24-k,h+2,ri(56,108)-k*.38,cl[2])
  }
 });
 for(let i=0;i<82;i++)motes.push([rng()*stageWidth,rng()*ground,rng()*TAU,ri(2,6)])
}
function pine(x,y,h,col){
 const ht=round(h);
 box(x,y-ht,1,ht,col);
 for(let j=3;j<ht*.93;j++){
  const q=(j%max(4,floor(ht*.152)))/(ht*.15);
  const w=j*.19*(.64+q*.53);
  const a=round(w*rng()*.6+w*.6),b=round(w*(rng()*.6+.6));
  box(x-a,y-ht+j,a+b,1,col);
  if(q>.65&&j%2===0){box(x-a-1,y-ht+j+1,2,1,col);dot(x+b,y-ht+j+1,col)}
 }
}
function castle(x,y,s,warm){
 c.save();c.translate(x,y);c.scale(s,s);
 const d=warm?'#351d40':'#152e59',a=warm?'#5d2c51':'#254675',b=warm?'#ae4f67':'#4581aa';
 function tower(x,y,w,h,roof,flag){
  box(x,y,w,h,d);box(x+w*.55,y,w*.45,h,a);box(x+w-2,y,2,h,b);
  for(let j=0;j<h-2;j+=6)box(x+ri(0,w-3),y+j,3,1,'#9bb6cb2e');
  for(let j=0;j<h-7;j+=10)for(let i=3;i<w-2;i+=4){
   const on=rng()<.45;
   box(x+i,y+j+3,2,4,d);box(x+i,y+j+4,1,3,on?'#ffd588':'#101c41');
   if(on)glow(x+i,y+j+5,4,'#ff9b4359')
  }
  box(x-2,y-1,w+4,3,d);box(x-1,y-1,w+2,1,b);
  if(roof){
   const mid=x+floor(w*.5);
   for(let i=0;i<roof;i++){
    let v=round((w*.5+2)*((i/roof)**1.5));
    box(mid-v,y-roof+i,2*v+1,1,d);box(mid+v*.35,y-roof+i,v*.65,1,a);dot(mid+v,y-roof+i,b)
   }
   box(mid,y-roof-6,1,10,d);
   if(flag){box(mid,y-roof-10,1,10,d);for(let i=1;i<14;i++)box(mid-i,y-roof-9+sin(i*.47),1,i<9?5:3,'#be394f')}
  }else for(let i=0;i<w;i+=4)box(x+i,y-4,2,4,d)
 }
 tower(-32,-25,12,36,20);tower(12,-39,11,43,23);tower(-19,-44,9,44,14);
 tower(-9,-64,18,67,30,true);tower(-20,-32,38,40,0);tower(-14,-37,9,49,21);
 tower(6,-31,10,40,23);tower(25,-17,14,31,27,true);tower(-45,-9,11,25,20);
 tower(-33,-9,65,22,0);tower(-6,-15,14,25,10);
 for(let i=0;i<3;i++){
  let ax=-73+i*13;box(ax,3,14,3,d);box(ax,5,3,26,d);box(ax+2,5,2,5,d);box(ax+12,5,2,5,d)
 }
 for(let i=0;i<90;i++){
  const left=-44-i*.74+sin(i*.27)*3+ri(-2,2),right=38+i*.79+sin(i*.32)*4+ri(-2,2);
  box(left,5+i,right-left,1,d);
  for(let j=0;j<6;j++)box(right-(j*9+ri(-2,1)+i*.26),5+i,ri(1,6),1,a);
  box(right-3,5+i,3,1,b)
 }
 for(let j=0;j<2;j++){let ax=18+j*9;box(ax,17,7,60,b);box(ax,17,2,60,'#7ac6d3');box(ax+4,17,1,50,'#6aadcf');waterfalls.push([round(x+ax*s),round(y+17*s),s])}
 c.restore()
}
function drawSky(){
 const par=view/max(stageWidth-W,1),dx=-round(par*14),lx=-round(par*35);
 c.drawImage(sky,0,0);
 for(let [x,y,k] of stars){c.globalAlpha=.6+.4*sin(t*2+k);cross(x,y,'#b7f6ff',1)}
 c.globalAlpha=1;
 c.drawImage(range,dx,0);
 for(const [x,y,s] of waterfalls)for(let i=0;i<16;i++){box(x+dx+(i%5)*s,y+((t*23+i*8.29)%(42*s)),1,3,'#b0ffff70')}
 for(let i=0;i<6;i++){
  let x=(W*.4+i*12-t*4+W*10)%(W+35)-16,y=ground*.38+sin(i*9.4+1.2)*8+i*4+sin(t*.6+i)*3;
  let b=sin(t*4+i)*1.7;line(x-3,y+b,x,y,'#192e52');line(x,y,x+3,y+b,'#192e52')
 }
 c.drawImage(woods,lx,0)
}

// Foreground ruins, meadow and moss. Collision surfaces use the same ledge list.
const edge='#090e24',rock=['#263453','#334462','#203451','#344768','#182945'];
let leaves;
function brick(x,y,w,h,col,lit=true){
 box(x,y,w,h,edge);box(x+1,y+1,w-2,h-2,col);
 box(x+2,y+1,w-3,1,lit?'#657a94':'#455975');
 box(x+1,y+2,1,h-4,'#526783');box(x+1,y+h-2,w-2,1,'#131d39');
 box(x+w-2,y+2,1,h-4,'#121d364f');
 for(let j=0;j<w/5;j++)box(x+ri(2,w-4),y+ri(2,h-3),ri(1,3),1,pick(['#c4eee61a','#070b1e4f']));
 if(rng()<.45)line(x+3,y+1,x+6,y+4,'#101b33a0')
}
function vine(x,y,h){
 let u=0;
 for(let i=0;i<h;i++){
  if(rng()<.27)u=clamp(u+ri(-1,1),-3,3);
  box(x+u,y+i,1,2,leaves[1]);
  if(i%4===0){let s=pick([1,-1]);box(x+u+s,y+i,2,2,pick([leaves[1],leaves[2]]));dot(x+u+s*2,y+i+1,leaves[3])}
 }
}
function grass(x,y,w,base){
 for(let i=0;i<w;i++){
  const u=x+i,dy=ri(-1,0);
  box(u,y+dy,1,ri(4,9),leaves[0]);
  box(u,y+dy,1,ri(3,6),leaves[1]);
  box(u,y+dy,1,ri(2,4),leaves[2]);
  box(u,y+dy,1,ri(1,2),leaves[3]);
  if(rng()<.65){
   const h=ri(1,5),a=ri(-2,2);
   line(u,y,u+a,y-h,pick([leaves[2],leaves[3]]));
   dot(u+a,y-h,leaves[4])
  }
  if(rng()<.09)vine(u,y+3,ri(6,base?24:19));
  if(rng()<.065){
   const h=ri(3,7);box(u,y-h,1,h,leaves[2]);let col=pick(['#ff8389','#fff0aa','#85eff5','#ffc052']);
   box(u-1,y-h,3,1,col);dot(u,y-h-1,'#ffe5c3')
  }
 }
}
function ledge(x,y,w,base=false){
 let h=base?H-ground+5:16;
 if(!base){
  for(let i=0;i<w-9;i+=ri(6,12)){
   const depth=ri(3,13);brick(x+i,y+9,ri(7,12),depth+4,'#172641',false);
   if(depth>8)vine(x+i+3,y+18,ri(4,12))
  }
 }
 box(x,y,w,h,'#090f23');
 for(let j=0;j<(base?h-7:14);j+=10){
  for(let u=0;u<w;){
   let m=ri(11,23);
   if(u+m>w-8)m=w-u;
   brick(x+u,y+j+2,m,11,pick(rock),j<11);u+=m;
  }
 }
 if(base)box(x,y+5,w,h,grad(y+5,h*.65,['#08112400','#070c20e9','#06091a']));
 else box(x,y+4,w,21,grad(y+4,22,['#050d2400','#060b216b']));
 grass(x,y,w,base)
}
function bush(x,y,r){
 for(let j=0;j<22;j++){
  let xx=ri(-r,r),yy=y-ri(1,round(sqrt(r*r-xx*xx)*.8)),z=ri(2,5);
  disk(x+xx,yy,z,leaves[0]);disk(x+xx,yy-1,z-1,leaves[1]);
  for(let p=0;p<3;p++)box(x+xx+ri(-2,2),yy-z,ri(1,3),1,pick([leaves[1],leaves[2]]))
 }
}
function tree(x,y,dir){
 flip(x,y,dir,()=>{
  pine(11,0,y*.89,'#081830');
  for(let i=0;i<y+9;i++){
   const bend=sin(i*.033)*6,thick=round(16+i*.027+max(0,16-i));
   box(-3+bend,-i,thick,1,'#080e22');
   box(bend+thick-6,-i,3,1,'#16203a');
   if(i%25<18)box(bend+5,-i,2,1,'#141b35')
  }
  for(let j=0;j<7;j++){
   const yy=-y+ri(-12,round(y*.46)),len=ri(32,76)-j*3;
   line(5,yy+25,len*.65,yy+13,'#080e22',7);
   line(len*.55,yy+14,len,yy-3,'#080e22',4);
   for(let i=0;i<28;i++){
    let u=ri(1,len+5),v=yy+ri(-22,7)-u*.19,r=ri(4,13);
    disk(u,v,r,'#0b2740',.79);disk(u-2,v-3,r,'#081932',.75);
    for(let k=0;k<6;k++)box(u+ri(2,12),v+ri(-5,6),ri(2,4),ri(1,3),pick(['#0c2940','#103750','#0b203a']));
    if(rng()<.1){let l=ri(8,32);box(u,v,1,l,'#0c2139');for(let n=0;n<l;n+=4)box(u-1+ri(0,2),v+n,2,2,'#133250')}
   }
  }
  for(let j=0;j<36;j++){let u=ri(-10,58);disk(u,-y+ri(-4,24)-u*.28,ri(12,24),'#060e24')}
 })
}
function arch(x,y){
 for(let j=0;j<2;j++){
  const u=x+(j===0?-25:14);
  for(let k=0;k<4;k++)brick(u,y-11*k-10,12,11,pick(rock));
  brick(u-2,y-7,16,7,'#2c405d');brick(u-2,y-41,16,7,'#4a607b');
  box(u+4,y-31,4,15,'#0d1c36');box(u+5,y-28,2,9,'#ac86e3')
 }
 for(let i=0;i<9;i++){
  c.save();c.translate(x,y-38);c.rotate((i-4)*PI/9);
  brick(-4,-25,9,11,pick(rock));c.restore()
 }
 brick(x-6,y-67,13,13,'#394e70');
 disk(x,y-61,4,'#182041');line(x-2,y-61,x,y-64,'#d68dff');line(x,y-64,x+2,y-61,'#d68dff');line(x-2,y-61,x,y-58,'#af67ff');line(x,y-58,x+2,y-61,'#af67ff');
 vine(x-23,y-47,18);vine(x+23,y-42,25)
}
function terrain(){
 seed=10963+theme;lamps=[];
 leaves=[
 ['#0a2834','#116052','#249059','#70c653','#ceef6c'],
 ['#381c39','#803444','#b9573b','#ee9041','#ffe585'],
 ['#09243a','#075650','#149680','#4bd4a2','#dbfca2'],
 ['#23194e','#483185','#7655c8','#ad7bf3','#ffc4fa'],
 ['#2a1630','#6a2334','#b53728','#fa6b28','#ffc34c']
 ][theme];
 stone=sheet(stageWidth,H,()=>{
  tree(-5,ground,1);tree(stageWidth+4,ground,-1);
  for(let i=0;i<25;i++){
   let x=ri(0,stageWidth);if(abs(x-gateX)>28)bush(x,ground,ri(3,12))
  }
  for(const x of [18,28,stageWidth-20,stageWidth-8]){
   for(let i=0;i<ri(2,6);i++)brick(x-6,ground-10*i-10,13,11,'#1a2b4a',false)
  }
  arch(gateX,ground);
  for(let x of [34,gateX-33,gateX+32]){
   lamps.push([x,ground-29]);
   box(x-2,ground-24,5,25,edge);box(x-1,ground-22,2,22,'#744340');
   for(let j=0;j<3;j++){box(x-4+j,ground-24+j*2,9-j*2,2,'#1c2031');box(x-3+j,ground-24+j*2,6-j*2,1,'#bc7547')}
   brick(x-5,ground-7,11,8,'#283852')
  }
  for(const p of platforms)ledge(p.x,ground+p.y,p.w);
  ledge(0,ground,stageWidth,true)
 })
}
function gate(){
 const x=gateX,y=ground,open=kills===total;
 const s=open?'#45ffdc':'#9f5dfa',m=open?'#acfff5':'#e7acff';
 disk(x,y-36,16,'#10132b');box(x-16,y-36,33,37,'#10132b');
 const middle=y-22;
 for(let i=0;i<4;i++){
  let r=14-i;
  disk(x,middle,r,[s,s+'77','#201943','#0d102a'][i],1.76)
 }
 glow(x,middle,38,s+(open?'a0':'53'));
 for(let j=0;j<20;j++){
  let a=t*(open?2:.57)+j*2.3,r=8+3.3*sin(j*1.93+t);
  box(x+cos(a)*r,middle+sin(a)*r*1.8,1,2,m)
 }
 if(open){glow(x,middle,22,'#68fff8b3');cross(x,middle,m,5)}
 else{
  box(x-4,middle-6,9,8,edge);box(x-3,middle-5,7,6,m);box(x-1,middle-4,3,5,edge);
  box(x-6,middle-1,13,10,edge);box(x-5,middle,11,7,'#ffcc65');box(x-4,middle,9,1,'#fff8b6');box(x-1,middle+2,3,2,'#533553');dot(x,middle+4,'#533553')
 }
}
function flame(x,y){
 const a=sin(t*9+x),l=cos(t*13+x);
 glow(x,y,40,'#ff601b5a');glow(x,y,20,'#ff8d1a91');
 disk(x,y+1,4,'#ff661b');disk(x+a,y-2,3,'#ffa620');disk(x+l,y-5+l*2,2,'#ff9520');
 disk(x,y+2,3,'#ffcd35');disk(x,y+3,2,'#fffaa6');
 for(let i=0;i<4;i++)dot(x+sin(t*2+i*8)*4,y-((t*11+i*4)%15),'#ffdb52')
}
