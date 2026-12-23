'use strict';
// Each sprite uses a local, indexed palette. Its origin is the character's feet.
const ink='#070c20';
function pixels(rows,pal){
 return sheet(max(...rows.map(r=>r.length)),rows.length,()=>{
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])dot(x,y,pal[ch])}))
 })
}
const silver={x:ink,s:'#344569',b:'#627ea3',m:'#9ab9d2',w:'#eefbff',c:'#4aefff',e:'#d8ffff',g:'#ffa328',y:'#ffe577',r:'#e92b45',d:'#901b40',h:'#ff7950'};
const helmet=pixels([
 '       xxxxxxx',
 '     xxwwwwwwwxx',
 '   xxmmwwwwwwbmmxx',
 '  xsbmmwwwwwmbgwmmx',
 '  xsbbmmmmmmmbymmmx',
 ' xbsbbbbmmmmmbywmmmx',
 ' xssbbbbbbbbmbymbbbx',
 ' xsssbmmmmmmmbgbmmmx',
 ' xssbmwwwwwwwwwwwwwx',
 'xxsbbssxxxxxxxxxxxxx',
 'xsxsbsxxxcceexxcccex',
 'xsxssbxxxcceexxcccex',
 ' xsxsbmxxxxxxxxbxxxx',
 ' xssxsbmmxsbmbsbsbx',
 '  xxssxbmxsbmbsbsbx',
 '    xxssbxxbmbsbbx',
 '      xxxxxxxxxxx'
],silver);
const plate=pixels([
 '     xxxxxxxxxx',
 '   xxdrrrrhhrrrx',
 ' xxmxxddrrrrddxx',
 'xmwmmxxxxddxgbmx',
 'xbbbbxmbwwwmywmx',
 'xssssxsbmmmbbbbx',
 ' xxbbxssbbbbbssx',
 '  xssbxxxxggxxxx',
 '   xxssbsxygxsx',
 '    xxxbmxssbbx',
 '      xxxxxxxx'
],silver);
const skull=pixels([
 '    xxxxxxxx',
 '  xxwwwwwyyyxx',
 ' xwwwwwwwwyyyax',
 ' xwwwwwwwwyyyax',
 'xwwwwwwyyyyyyax',
 'xaxxxxxxyyxxxax',
 'xaxrrrrxyxrrrxx',
 'xyxrrrrxyxrrrxx',
 ' xyxxxxyaaxxxax',
 ' xyywwyxxayyaxx',
 '  xaxwyyyywyax',
 '  xxxyxyxyxyx',
 '     xxxxxxx'
],{x:ink,w:'#fff4ce',y:'#d3c6b0',a:'#897991',r:'#ff3c30'});
const slimePic=pixels([
 '        xxxxxxx',
 '      xxpppppppxx',
 '    xxphhhhjjjjppxx',
 '   xphwwhhjjjjjjpppx',
 '  xphwhhjjjjjjjjjpppx',
 '  xphhjjjjjjjjjjjpppx',
 ' xphjjjjjjjjjjjjjpppvx',
 ' xpjxxxjjjjjjjjxxxppvx',
 'xppjxwwxxxjjxxxwwxppvvx',
 'xppjxwwwwxxxxwwwwxppvvx',
 'xpppxxyyyxppxyyyxxppvvx',
 'xvppppxxxxppxxxxpppvvvx',
 'xvvpppppppppppppppvvvsx',
 'xsvvvppppppppppvvvvvssx',
 ' xssvvvvvvvvvvvvvvsssx',
 '  xxxxxxxxxxxxxxxxxxx'
],{x:ink,s:'#34205e',v:'#6326a1',p:'#953be7',j:'#be5bfb',h:'#e394ff',w:'#fff2fa',y:'#ffba65'});
const batHead=pixels([
 'xx          xx',
 'xpxx      xxpx',
 'xphhxxxxxxhhpx',
 'xphpppppppphpx',
 ' xppppppppppx',
 ' xxxxxxxxxxxx',
 ' xxffxxxxffxx',
 ' xxfyxxxxfyxx',
 ' xxxxxxxxxxxx',
 '  xwxxxxxxwx',
 '  xxxppppxxx',
 '     xxxx'
],{x:ink,p:'#593187',h:'#bb6bcc',f:'#ff4027',y:'#ffcd5f',w:'#ffefda'});
const sword=pixels([
 '    x','   xwx','  xwwx','  xwmx','  xwmx','  xwmx','  xwmx','  xwmx','  xwmx','  xwmx','  xwmx','  xmbx','  xmbx',
 'xxxbmxxx','xyyggyxx',' xxxgxx','   xdx','   xdx','   xdx','   xyx','    x'
],silver);
const axe=pixels([
 '       xx',
 '     xxwwx    xx',
 ' xx xccmmx  xxwx',
 ' xwxxbbgsxxxccwx',
 ' xwccmxysxmcccwx',
 ' xwcmxbybxxmccwx',
 ' xwcmxsysx xmccwx',
 ' xcmx xgx  xxmcwx',
 'xmxx  xgx    xmcx',
 'xx    xgx     xmx',
 '      xdx      xx',
 '      xgx',
 '      xdx',
 '      xgx',
 '      xdx',
 '      xgx',
 '      xdx',
 '      xgx',
 '      xdx',
 '      xgx',
 '      xdx',
 '      xyx',
 '       x'
],silver);
const spear=pixels(['    x','   xyx','   xyx','  xywyx','  xywyx',' xywwwyx',' xywgw yx'.replace(' ',''),' xygbgyx','xxgxbxgxx','xgxxbxxgx','xx xrxx x'.replace('r','r'),'   xrx','   xrx','   xrx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xgx','   xdx','   xdx','   xdx','   xdx','   xyx','    x'],silver);
const bow=pixels([
 '  xx','  xgxx','  xdygx','  xdxygx','  xd xyx','  xd  xgx','  xd  xgx','  xd   xyx','  xd   xyx','  xd   xrx','  xd   xrx','  xd   xrx','  xd   xyx','  xd   xyx','  xd  xgx','  xd  xgx','  xd xyx','  xdxygx','  xdygx','  xgxx','  xx'
],silver);
const weapons=[{name:'Iron Sword',pic:sword,color:'#b9edff',handle:17,reach:40,power:2,time:.32},
 {name:'Frost Axe',pic:axe,color:'#48f9ff',handle:18,reach:45,power:4,time:.50},
 {name:'Ember Bow',pic:bow,color:'#ff9b46',handle:10,reach:190,power:3,time:.36},
 {name:'Sun Spear',pic:spear,color:'#fff084',handle:28,reach:63,power:4,time:.37}];
function weapon(n,x,y,angle,scale=1){
 c.save();c.translate(round(x),round(y));c.rotate(angle);c.scale(scale,scale);
 const w=weapons[n];c.drawImage(w.pic,-floor(w.pic.width/2),-w.handle);c.restore()
}
function coin(x,y,a=PI/2){
 let w=round(2+abs(sin(a))*3);
 glow(x,y,12,'#ffba3049');
 for(let [k,r,col] of [[0,6,ink],[1,5,'#f58c19'],[1,4,'#ffdc31'],[2,3,'#d77508'],[3,2,'#ffbd10']]){
  if(w<k)continue;
  box(x-w+k,y-r+2,(w-k)*2+1,2*r-3,col);
  box(x-w+k+1,y-r+1,max(1,(w-k)*2-1),2*r-1,col);
  box(x-w+k+2,y-r,max(1,(w-k)*2-3),2*r+1,col)
 }
 box(x-1,y-4,3,1,'#ffffa2');if(w>3){box(x-3,y-3,1,2,'#fffbb6');box(x,y-2,1,4,'#fff584')}
 if(cos(a*2)<-.91)cross(x+3,y-4,'#fffab2')
}
function shoe(x,y,col){
 box(x,y,8,6,ink);box(x+1,y+1,5,3,col);box(x+2,y+3,5,2,'#697793');box(x+1,y+1,4,1,'#b8ccde')
}
function slash(x,y,f,r,col){
 for(let i=0;i<25;i++){
  const p=f*3.3-1.95-i*.06,a=sin(i/25*PI)*3*(1-f*.5);
  box(x+cos(p)*(r-5),y+sin(p)*(r-5),a+1,a+1,col+'99');
  box(x+cos(p)*r,y+sin(p)*r,a,a,'#fffcea')
 }
}
function knight(p,ghost=false){
 let running=abs(p.vx)>9&&p.on,step=running?sin(t*19):0;
 let bob=round(running?abs(step)*2:sin(t*4)*.64);
 let n=p.weapon,w=weapons[n];
 if(!ghost)disk(p.x,p.y,12,'#02091979',.19);
 flip(p.x,p.y,p.dir,()=>{
  if(ghost)c.globalAlpha=.3;
  if(p.inv>0&&!p.dash&&!ghost&&floor(p.inv*12)%2)c.globalAlpha=.56;
  if(p.dash>0){c.rotate(.22);glow(0,-14,26,'#6affff62')}
  const dy=-bob;
  // Plume and wind-blown scarf
  for(let j=0;j<19;j++){
   let y=dy-33-round(sin((j+1)*.18)*4)+round(sin(t*6-j*.19)*1.3)+floor(j*j*.018);
   box(-j,y-1,2,6,ink);box(-j,y,1,4,j<10?'#ff4144':'#d3223f');dot(-j,y,'#ff9960')
  }
  for(let j=0;j<21;j++){
   let y=dy-17+sin(j*.3-t*7)*1.6+j*.15;
   box(-j-3,y-1,1,6,ink);box(-j-3,y,1,4,'#b51540');box(-j-3,y,1,2,'#ff4643')
  }
  shoe(-7+round(step*5),-6-(p.on?max(0,step*3):3),'#324264');shoe(1-round(step*5),-6-(p.on?max(0,-step*3):0),'#405373');
  c.drawImage(plate,-9,dy-15);c.drawImage(helmet,-10,dy-30);
  let f=clamp(1-p.swing/.22,0,1);
  let striking=p.swing>0;
  if(striking&&n!==2)slash(1,-13+dy,f,w.reach-4,w.color);
  let ax=striking?14+sin(PI*f)*4:10,ay=dy-10;
  if(n===2){
   weapon(2,ax,ay-3,0);if(!striking){box(ax-6,ay-3,20,1,'#ffdf84');line(ax+11,ay-5,ax+14,ay-3,'#ffdf84')}
  }else{
   const angle=striking?(-.58+f*3.08):n===1?.42:n===3?.99:.73;
   weapon(n,ax,ay,angle,n===0?1.19:1)
  }
  box(ax-4,ay-2,6,6,ink);box(ax-3,ay-1,4,3,'#788cb0');box(ax-3,ay-1,4,1,'#d7effa');
 })
}
function foe(e){
 let x=round(e.x),y=round(e.y),step=sin(t*10+e.id),bob=round(sin(t*4+e.id)),aa=e.wind>0;
 if(e.kind!=='bat')disk(x,y,e.boss?20:12,'#01001799',.19);
 flip(x,y,e.dir,()=>{
  if(e.hit>.055)c.filter='brightness(2.8)';
  if(e.kind==='slime'){
   c.drawImage(slimePic,-11,-16+bob,23,16-bob);
  }else if(e.kind==='bat'){
   for(let d of [-1,1])flip(5*d,-6,d,()=>{
    const f=sin(t*11+e.id);
    for(let j=0;j<14;j++){
     const h=-5+sin(j*.44)*2+j*f*.8,w=11-floor(j*.44)+sin(j*1.2)*1.2;
     box(j,h,1,w,ink);box(j,h+1,1,w-3,'#582276');box(j,h+1,1,2,'#9a4cc5')
    }
   });
   c.drawImage(batHead,-7,-11)
  }else{
   if(e.boss)c.scale(1.55,1.55);
   if(e.kind==='mage'){
    for(let j=0;j<20;j++){let w=round(4+j*.33);box(-w,j-20,w*2,1,ink);box(1-w,j-20,w*2-2,1,j<17?'#7828a5':'#c244cb')}
    disk(0,-21+bob,10,ink);disk(0,-21+bob,9,'#902dc0');disk(2,-20+bob,7,ink);
    box(0,-20+bob,2,3,'#ffb134');box(5,-20+bob,2,3,'#ffb134');box(10,-18,2,18,'#cf7e39');disk(11,-20,3,'#ff5984');glow(11,-20,11,'#ff226daa')
   }else{
    shoe(-7+round(step*2),-6,'#857881');shoe(1-round(step*2),-6,'#a89d97');
    box(-6,-17,12,13,ink);box(-3,-15,7,8,'#7c4760');
    for(let i=0;i<3;i++)box(-3,-14+i*3,8,2,'#d7b69d');
    box(-8,-17+bob,14,4,'#951e42');box(-7,-16+bob,12,1,'#f74235');
    c.drawImage(skull,-7,-28+bob);
    if(e.boss){box(-8,-29+bob,16,4,'#ffb21a');for(let i=0;i<3;i++)box(-8+i*6,-32+bob,4,4,'#ffe56c');box(-2,-29+bob,4,3,'#ff3021')}
    const off=e.swing>0?1-e.swing/.24:0;
    if(e.swing>0)slash(0,-11,off,26,'#ff6434');
    weapon(e.boss?1:0,9,-10,aa?-.45:off?off*3:.86,.88);
    box(6,-12,6,5,ink);box(7,-11,4,3,'#ebd7be');
    disk(-6,-10,6,ink,1.1);disk(-6,-10,5,'#a38f85',1.1);disk(-6,-10,4,'#5a3444',1.1);box(-7,-13,2,7,'#ffc95b');box(-9,-11,6,2,'#ffc95b')
   }
  }
 });
 let yy=y-e.h-6;
 if(aa){box(x-1,yy-6,3,5,'#ff4734');box(x-1,yy+1,3,2,'#ffcd58');glow(x,yy-2,10,'#ff321a70')}
 if((e.hp<e.maxHP||e.boss)&&!aa){const w=e.boss?42:20;box(x-w/2-1,yy,w+2,4,ink);box(x-w/2,yy+1,w,2,'#532033');box(x-w/2,yy+1,w*e.hp/e.maxHP,2,'#ff4651')}
}
function loot(v){
 const y=v.y+sin(t*3+v.x)*2;
 if(v.type==='gold')coin(v.x,y,t*3+v.x*.045);
 else{
  const col=weapons[v.type].color;
  glow(v.x,y,25,col+'85');glow(v.x,y,15,col+'98');
  disk(v.x,v.y+17,12,col+'70',.17);
  for(let i=0;i<6;i++){let u=(i*7+t*9)%28;dot(v.x+sin(i*3.7)*10,v.y+12-u,'#d7fffc')}
  if(v.type===2)weapon(2,v.x,y,.25,1.08);
  else weapon(v.type,v.x-4,y+(v.type===3?9:6),.63,1.12);
  cross(v.x+10,y-8,col,round(1.4+sin(t*5)))
 }
}
