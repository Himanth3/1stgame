const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const em=new Map(),noop=()=>{};
class Element{
 constructor(){this.classList={add:noop,remove:noop,toggle:noop};this.children=[];this.dataset={}}
 append(b){this.children.push(b)}
 replaceChildren(...b){this.children=b}
 setAttribute(){}
 focus(){}
 querySelector(){return this.children.find(b=>b.className==='primary')}
 addEventListener(k,fn){this['on'+k]=fn}
 getContext(){return new Proxy({},{get:(p,k)=>()=>({addColorStop:noop})})}
}
const document={getElementById(id){if(!em.has(id))em.set(id,new Element());return em.get(id)},createElement:()=>new Element(),querySelectorAll:()=>[],addEventListener:noop,body:new Element()};
const env={document,console,assert,window:{addEventListener:noop},localStorage:{setItem:noop,getItem:()=>null},matchMedia:()=>({matches:false}),innerWidth:1366,innerHeight:768,requestAnimationFrame:noop};
vm.createContext(env);
const test=src=>vm.runInContext(src,env,{timeout:45000});
for(const name of ['art','sprites','game','interface'])test(fs.readFileSync('dist/'+name+'.js','utf8'));
test(`
 console.log('Scene ready',mode, W,H,total,items.length);
 let sim=sec=>{for(let i=0;i<Math.round(120*sec);i++)if(mode==='play')step(1/120)};
 assert.equal(total,4);assert.equal(run.hp,5);
 press('right');sim(.58);assert(run.gold>=2);press('attack');sim(.78);assert(kills>=1);
 console.log('First encounter',p.x,run.gold,kills,run.hp);
 levelStart();press('jump');press('right');sim(.84);assert.equal(p.y,-58);assert(run.gold>=2);
 press('jump');sim(.83);assert.equal(p.y,-107);assert.equal(run.weapon,1);
 console.log('Jumped to axe',p.x,p.y,run.gold);
 keys.clear();press('swap');assert.equal(p.weapon,0);press('dash');sim(.10);assert(p.dash>0&&p.inv===0);
 let hp=run.hp;takeHit(-1);assert.equal(run.hp,hp);
 pause();assert.equal(mode,'paused');pause();assert.equal(mode,'play');
 for(let a of [1,2,3,4,5,6,7,8,9,10]){
  run=cleanRun();run.level=a;levelStart();mode='play';
  assert(enemies.every(e=>e.x>0&&e.x<stageWidth));
  assert.equal(enemies.some(e=>e.boss),a%5===0);
  draw();for(let e of enemies)wound(e,999,1);assert.equal(kills,total);assert(gateDelay>0);
  p.x=gateX;sim(.56);assert.equal(mode,'shop');
  const shop=$('options');assert(run.gold>=total*3);
  const purchase=shop.children[0];if(!purchase.disabled){purchase.onclick();assert.equal(run.strength,1)}
  shop.querySelector().onclick();assert.equal(run.level,a+1);assert.equal(mode,'ready');
  mode='play';for(let i=0;i<run.max;i++){p.inv=0;takeHit(1)}assert.equal(mode,'dead');
  $('options').querySelector().onclick();assert.equal(run.level,a+1);assert(run.hp>0)
 }
 for(let [w,h] of [[375,812],[896,414],[1536,864],[768,1024],[2560,1080]]){
  innerWidth=w;innerHeight=h;resize();console.log('Viewport',w,h,'canvas',W,H,'ground',ground);frameLoop(16)
 }
 console.log('Progression, shop, death, retry, pause and viewport smoke checks passed.')
`);
