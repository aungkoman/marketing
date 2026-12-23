import {useEffect,useState} from 'react';
import {AbsoluteFill, Audio, Composition, OffthreadVideo, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import dawn from '../content/ep02.json';
import parallel from '../content/ep03.json';

const range = (n:number)=>Array.from({length:n},(_,i)=>i);
const tau = Math.PI*2;

function Valley({time:t}:{time:number}){
  return <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        {['#17263e','#945269','#ffab69','#ffe6ab','#ae5861','#192038'].map((c,i)=>
          <stop key={c} offset={[0,.23,.38,.5,.7,1][i]} stopColor={c}/>)}
      </linearGradient>
      <radialGradient id="halo">
        <stop stopColor="#ffefac"/><stop offset="1" stopColor="#ffbc64" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#sky)"/>
    <g transform={'translate(670 '+(800-12*t)+')'}>
      <circle r="480" fill="url(#halo)"/><circle r="130" fill="#fff4ce"/>
    </g>
    {['#d47a62','#b15d57','#814356','#542f4c','#342840','#171f34'].map((fill,i)=>{
      const points=range(121).map(k=>{
        const x=k*16-100-t*(i+1)**2;
        const y=940+i*114+95*Math.sin(k*.074+i*2)+29*Math.sin(k*.213+i)+7*Math.cos(k*4);
        return x+','+y;
      });
      return <polygon key={i} fill={fill} points={points.join(' ')+' 1500,1920 -900,1920'}/>;
    })}
    {range(7).map(i=>{
      const flap=12*Math.sin(t*tau*1.4+i);
      return <path key={i} transform={'translate('+(50+t*54+i*52)+' '+(622+Math.abs(i-3)*31-t*8)+')'}
        d={'M-19 '+flap+' Q-7 -4 0 5 Q7 -4 19 '+flap} fill="none" stroke="#412f42" strokeWidth="4"/>;
    })}
  </svg>;
}

// Hospital display and phone share one frame clock, including skipped numbers.
function Split({frame,tokens}:{frame:number;tokens:number[]}){
  const index=Math.min(2,Math.floor(frame/120));
  const token=tokens[index];
  const pulse=Math.exp(-(frame%120)/12);
  return <AbsoluteFill style={{background:'#061422'}}>
    {['CLINIC   /   OPD','HOME   /   MOBILE'].map((label,i)=>
      <AbsoluteFill key={label} style={{top:i*960,height:960,alignItems:'center',
        background:'radial-gradient(ellipse at '+(45+15*Math.sin(frame/80+i))+'% 50%,'+(i?'#274478':'#095b61')+',#061422 80%)'}}>
        <div style={{position:'absolute',top:i?82:282,color:i?'#b9d0ff':'#94f6dc',fontSize:31,letterSpacing:7}}>{label}</div>
        <div style={{position:'absolute',top:i?137:360,width:i?448:760,height:i?380:380,
          background:i?'#e2ecff':'#052730',color:i?'#142749':'#8affdc',border:i?'14px solid #090f23':'6px solid #4d9e9a',
          borderRadius:i?68:24,boxShadow:'0 24px 65px #02081080'}}>
          {i===1 && <div style={{margin:'16px auto',width:115,height:23,borderRadius:40,background:'#090f23'}}/>}
          <div style={{fontSize:32,marginTop:i?0:34,letterSpacing:6}}>TOKEN</div>
          <div style={{fontSize:190,lineHeight:1.4,transform:'scale('+(1+pulse*.12)+')'}}>{token}</div>
        </div>
      </AbsoluteFill>)}
    <div style={{position:'absolute',top:959,width:1080,height:2,background:'#90e9ec'}}/>
    <div style={{position:'absolute',top:925,alignSelf:'center',background:'#b5f9ee',color:'#08223a',
      fontSize:29,letterSpacing:4,borderRadius:60,padding:'10px 32px'}}>● LIVE · DEMO</div>
  </AbsoluteFill>;
}

type Props={scenes:string[][];narration:string;tokens?:number[];footage?:string;focus?:number};
function Film({scenes,tokens,narration,footage,focus=50}:Props){
  const frame=useCurrentFrame();
  const {delayRender,continueRender,cancelRender}=useDelayRender();
  const [handle]=useState(()=>delayRender('Load Burmese titles'));
  useEffect(()=>{
    document.fonts.load('700 68px "Noto Sans Myanmar"', 'အချိန် Dr. Token 123')
      .then(()=>continueRender(handle)).catch(cancelRender);
  },[handle,continueRender,cancelRender]);
  if(scenes.length!==4 || (tokens && (tokens.length!==3 || !tokens.every(Number.isSafeInteger))))
    throw new Error('Expected four scenes and, for Parallel, three integer tokens');
  const beat=Math.floor(frame/120);
  const local=frame%120;
  const fade=Math.min(1,(local+4)/16,(120-local)/12);
  const end=beat===3;
  const name=tokens?'Parallel':'Dawn';
  return <AbsoluteFill style={{background:'#091528',color:'#fffcf2',textAlign:'center',
    fontFamily:'"Noto Sans Myanmar",sans-serif',fontWeight:700}}>
    <Audio src={staticFile('private/'+name+'.wav')} volume={narration ? 0.25 : 0.85}/>
    {narration && <Audio src={staticFile(narration)}/>}
    {tokens?<Split frame={frame} tokens={tokens}/>:footage?
      <OffthreadVideo muted src={staticFile(footage)} style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:focus+'% center'}}/>:
      <Valley time={frame/30}/>}
    <AbsoluteFill style={{background:end?'#051328':'linear-gradient(#05091470,transparent 35%,transparent 56%,#071329c9 84%)',
      opacity:end?Math.min(.95,local/15):1}}/>
    <div style={{position:'absolute',top:146,width:'100%',letterSpacing:4,fontSize:43}}>Dr. Token</div>
    <div style={{position:'absolute',top:end?718:tokens?1510:1200,width:'100%',opacity:fade,
      transform:'translateY('+(1-fade)*26+'px)',fontSize:end?76:tokens?47:68,lineHeight:1.8,textShadow:'0 3px 20px #020619'}}>
      {tokens&&!end?scenes[beat].join(' '):scenes[beat].map((line,i)=><div key={i}>{line}</div>)}
      {end && <div style={{marginTop:80,fontSize:46,letterSpacing:2,color:tokens?'#92ffde':'#ffd69a'}}>www.drtoken.live</div>}
    </div>
  </AbsoluteFill>;
}

const settings={width:1080,height:1920,fps:30,durationInFrames:480};
export const Cinema=()=> <>
  <Composition {...settings} id="Dawn" component={Film} defaultProps={dawn}/>
  <Composition {...settings} id="Parallel" component={Film} defaultProps={parallel}/>
</>;
