// Original bell and pad cues. Generate locally so the public repo needs no binaries.
import {writeFileSync, mkdirSync} from 'node:fs';
mkdirSync('public/private', {recursive:true});
for (const [id, notes] of Object.entries({
  Waiting:[52,59,64,66,55,62,67,71,48,55,64,67,50,57,62,69],
  Scan:[53,60,65,69,57,64,69,72,55,62,67,71,53,60,69,72],
  Dawn:[50,57,62,64,66,69,64,62,59,62,66,69,57,64,62,74],
  Parallel:[48,55,63,67,51,58,65,70,44,51,60,63,48,55,62,67]
})) {
  const rate=24000, length=rate*16;
  const wav=Buffer.alloc(44+length*2);
  wav.write('RIFF'); wav.writeUInt32LE(wav.length-8,4); wav.write('WAVEfmt ',8);
  for(const [i,v] of [[16,16],[24,rate],[28,rate*2],[40,length*2]]) wav.writeUInt32LE(v,i);
  for(const [i,v] of [[20,1],[22,1],[32,2],[34,16]]) wav.writeUInt16LE(v,i);
  wav.write('data',36);
  const samples=new Float32Array(length);
  function tone(note,at,volume,decay,attack) {
    const phase=2*Math.PI*440*2**((note-69)/12);
    for(let i=Math.round(at*rate); i<length; i++) {
      const t=i/rate-at;
      samples[i]+=volume*Math.min(1,t/attack)*Math.exp(-t/decay)*
        (Math.sin(phase*t)+0.28*Math.sin(2.001*phase*t));
    }
  }
  notes.forEach((n,i)=>{
    tone(n,i,0.19,0.9,0.015);
    tone(n,i+0.37,0.04,1,0.04);
    if(i%4===0) for(const p of [-12,-5,0]) tone(n+p,i,0.105,3,0.55);
  });
  samples.forEach((v,i)=>wav.writeInt16LE(Math.round(31000*Math.tanh(v)*Math.min(1,(length-i)/rate)),44+i*2));
  writeFileSync('public/private/'+id+'.wav',wav);
}
