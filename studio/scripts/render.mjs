import {spawn} from 'node:child_process';

const series = ['EP06-PhoneHours','EP07-ClinicPlan','EP08-Reception','EP09-TeaTime','EP10-BeforeYouGo'];
const available = ['Parallel','Dawn','Waiting','Scan',...series];
const requested = process.argv.slice(2).flatMap(id=>id==='series'?series:[id]);
const jobs = [...new Set(requested)];
if(!jobs.length || jobs.some(id=>!available.includes(id))) throw Error('Choose '+available.join(', ')+' or series');
const limit=Number(process.env.RENDER_JOBS ?? 2);
if(!Number.isSafeInteger(limit)||limit<1) throw Error('Set RENDER_JOBS to a positive integer');

if(jobs.some(id=>!series.includes(id))) await import('./score.mjs');

function render(id){
  return new Promise((resolve,reject)=>{
    const args=['node_modules/@remotion/cli/remotion-cli.js','render','src/index.tsx',id,
      'out/'+id+'.mp4','--concurrency=1'];
    if(limit>1 && requested.length>1) args.push('--bundle-cache=false');
    if(process.env.CHROME_PATH) args.push('--browser-executable='+process.env.CHROME_PATH);
    const child=spawn(process.execPath,args,{stdio:'inherit'});
    child.on('error',reject);
    child.on('exit',code=>code===0?resolve():reject(Error(id+' failed (exit '+code+')')));
  });
}
async function worker(){
  while(jobs.length){
    try{await render(jobs.shift());}
    catch(error){console.error(error);process.exitCode=1;}
  }
}
await Promise.all(Array.from({length:Math.min(limit,jobs.length)},worker));
