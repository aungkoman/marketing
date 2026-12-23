import {spawn} from 'node:child_process';
import './score.mjs';
const jobs = process.argv.slice(2);
if (!jobs.length || jobs.some(id=>!['Parallel','Dawn','Waiting','Scan'].includes(id))) throw Error('Choose Parallel, Dawn, Waiting or Scan');
await Promise.all([...new Set(jobs)].map(id=>new Promise((resolve,reject)=>{
  const args=['node_modules/@remotion/cli/remotion-cli.js','render','src/index.tsx',id,
    'out/'+id+'.mp4','--concurrency=1'];
  if(process.env.CHROME_PATH) args.push('--browser-executable='+process.env.CHROME_PATH);
  const child=spawn(process.execPath,args,{stdio:'inherit'});
  child.on('error',reject);
  child.on('exit',code=>{if(code!==0){console.error(id+' failed');process.exitCode=1;}resolve();});
})));
