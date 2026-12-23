const fs=require('fs');
const input=fs.readFileSync('../.emberfall-check/smoke.cjs','utf8').split('test(\x60')[0];
const code=`
let wait=(seconds)=>{for(let i=0;i<Math.round(seconds*120);i++)if(mode==='play')step(1/120)};
function gotoX(x) {
 const key=x>p.x?'right':'left',dir=x>p.x?1:-1;
 press(key);
 for(let i=0;i<540&&mode==='play'&&(x-p.x)*dir>5;i++)wait(1/120);
 keys.delete(key);wait(.23);
 console.log('At',round(p.x),round(p.y),run.hp,'hearts',run.gold,'gold','weapon',p.weapon,'foes',enemies.map(e=>[e.kind,round(e.x),round(e.y),e.hp]))
}
press('attack');press('jump');gotoX(152);
press('jump');gotoX(269);
gotoX(410);wait(.9);gotoX(320);wait(.6);gotoX(198);wait(.9);
gotoX(511);wait(.76);console.log(mode,run);
assert.equal(mode,'shop');$('options').querySelector().onclick();assert.equal(run.level,2);
`;
eval(input+'test(code)');
