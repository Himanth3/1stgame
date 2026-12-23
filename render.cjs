const fs=require('node:fs');
let input=fs.readFileSync('../.emberfall-check/smoke.cjs','utf8').split('test(\x60')[0];
input=input.replace('const env=',"const {createCanvas}=require('C:/Users/himan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@napi-rs/canvas');let canvas=createCanvas(560,315); canvas.addEventListener=()=>{};em.set('world',canvas);document.createElement=t=>t==='canvas'?createCanvas(1,1):new Element();const env=");
eval(input+[
"for(const [w,h,n] of [[1366,768,1],[390,840,1],[1280,580,1],[1300,770,5]]){",
"env.innerWidth=w;env.innerHeight=h;test('run=cleanRun();run.level='+n+';levelStart();frameLoop(15);');",
"const target=createCanvas(w,h),ctx=target.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(canvas,0,0,w,h);",
"const unit=w<580?32:Math.round(w*.0355),pad=Math.round(.024*w);",
"for(const [j,k] of ['pause','screen','audio'].entries())ctx.drawImage(em.get(k).children[0],w-pad-(j+1)*unit-j*Math.round(w*.0085),Math.round(.0375*h),unit,unit);",
"fs.writeFileSync('../.emberfall-check/game'+w+'.png',target.toBuffer('image/png'));console.log('Rendered',w);",
"}"].join('\n'))
