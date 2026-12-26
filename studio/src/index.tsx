import {TokenQuiz} from "./series/TokenQuiz";
import {Series} from "./series/Series";
import {Shorts} from "./Shorts";
import {Cinema} from "./Cinema";
import {useEffect, useState, type ReactNode} from 'react';
import {AbsoluteFill, Composition, Sequence, interpolate, registerRoot, spring,
  useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';
import '@fontsource/noto-sans-myanmar/700.css';
import sample from '../content/ep01.json';

type Episode = typeof sample;
const ink = '#062b39';
const mint = '#79f4cb';
const white = '#f6fffb';
const center = {alignItems:'center', justifyContent:'center'} as const;

function Reveal({children}: {children: ReactNode}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame:frame+2, fps, config:{damping:18, stiffness:120}});
  return <div style={{opacity:Math.min(1,p), transform:'translateY('+((1-p)*70)+'px)'}}>
    {children}
  </div>;
}

function Lines({lines, size}: {lines:string[]; size:number}) {
  return <div style={{fontSize:size, lineHeight:1.85}}>
    {lines.map((line,i)=><div key={i}>{line}</div>)}
  </div>;
}

function Phone({tokens, caption, benefit}:Episode) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const step = Math.floor(frame * tokens.length / durationInFrames);
  return <AbsoluteFill style={{...center,gap:60}}>
    <Reveal>
      <div style={{background:white,color:ink,width:546,borderRadius:86,
        padding:'28px 26px 58px',border:'12px solid #154c56',
        boxShadow:'0 35px 85px #001c27'}}>
        <div style={{width:145,height:30,margin:'0 auto 68px',borderRadius:30,background:ink}}/>
        <div style={{fontSize:30,letterSpacing:6,color:'#136251'}}>DEMO</div>
        <div style={{fontSize:52,marginTop:36}}>{caption}</div>
        <div style={{background:mint,borderRadius:50,marginTop:28,fontSize:216,lineHeight:1.6}}>
          <Sequence layout="none" from={Math.ceil(step * durationInFrames / tokens.length)}>
            <Reveal>{tokens[step]}</Reveal>
          </Sequence>
        </div>
      </div>
    </Reveal>
    <Lines lines={benefit} size={76}/>
  </AbsoluteFill>;
}

function LiveToken(props:Episode) {
  const {delayRender,continueRender,cancelRender} = useDelayRender();
  const [handle] = useState(()=>delayRender('Load bundled Myanmar and Latin fonts'));
  useEffect(()=>{
    document.fonts.load('700 72px "Noto Sans Myanmar"', 'တိုကင် Dr. Token 123')
      .then(()=>continueRender(handle)).catch(cancelRender);
  },[handle,continueRender,cancelRender]);
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  if (!Array.isArray(props.tokens) || !props.tokens.length || !props.tokens.every(Number.isSafeInteger))
    throw new Error('tokens must be a nonempty array of integers');
  const glow = interpolate(frame,[0,durationInFrames],[15,85]);
  return <AbsoluteFill style={{fontFamily:'"Noto Sans Myanmar", sans-serif',fontWeight:700,
    textAlign:'center',color:white,background:'radial-gradient(circle at '+glow+'% 30%,#105855,'+ink+' 63%)'}}>
    <div style={{position:'absolute',top:164,width:'100%',fontSize:56,color:mint}}>✚ {props.brand}</div>
    <Sequence durationInFrames={120} style={center}>
      <Reveal><Lines lines={props.hook} size={96}/></Reveal>
    </Sequence>
    <Sequence from={120} durationInFrames={180}><Phone {...props}/></Sequence>
    <Sequence from={300} style={center}>
      <Reveal>
        <Lines lines={props.action} size={78}/>
        <div style={{fontSize:54,color:mint,marginTop:52}}>{props.note}</div>
        <div style={{fontSize:54,background:mint,color:ink,borderRadius:80,padding:'18px 52px',marginTop:96}}>
          {props.website}
        </div>
      </Reveal>
    </Sequence>
    <div style={{position:'absolute',left:120,right:120,bottom:290,height:10,background:'#ffffff33'}}>
      <div style={{height:'100%',background:mint,width:(frame+1)/durationInFrames*100+'%'}}/>
    </div>
  </AbsoluteFill>;
}

const Root = ()=><><Cinema/><Shorts/><Series/><TokenQuiz/><Composition id="LiveToken" component={LiveToken} defaultProps={sample}
  width={1080} height={1920} fps={30} durationInFrames={450}/></>;
registerRoot(Root);
