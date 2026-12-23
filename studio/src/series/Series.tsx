import {useEffect,useState} from 'react';
import {AbsoluteFill,Audio,Composition,staticFile,useCurrentFrame,useDelayRender} from 'remotion';
import {Karaoke} from '../Karaoke';
import {ease, mm, sans} from './shared';
import {PhoneHours, ClinicPlan} from './Numbers';
import {Reception} from './Reception';
import {TeaTime} from './TeaTime';
import {BeforeYouGo} from './BeforeYouGo';
import calls from '../../content/ep06.json';
import price from '../../content/ep07.json';
import desk from '../../content/ep08.json';
import tea from '../../content/ep09.json';
import trip from '../../content/ep10.json';

const shows = {
  'EP06-PhoneHours': {data:calls, accent:'#ffb970', ink:'#101327'},
  'EP07-ClinicPlan': {data:price, accent:'#8cffe0', ink:'#082e2a'},
  'EP08-Reception': {data:desk, accent:'#ffd282', ink:'#241e45'},
  'EP09-TeaTime': {data:tea, accent:'#ffd08c', ink:'#301c29'},
  'EP10-BeforeYouGo': {data:trip, accent:'#80edff', ink:'#0a1c37'},
};
type Episode = keyof typeof shows;
type Fields = {episode:Episode;title:string;lines:string[];calls?:number;minutes?:number;days?:number;monthly?:number;annual?:number};
function positive(value:number|undefined,field:string){
  if(typeof value!=='number'||!Number.isInteger(value)||value<=0) throw Error('Expected a positive integer for '+field);
  return value;
}

function Film(props:Fields){
  const {episode,lines}=props;
  const {accent,ink}=shows[episode];
  const f=useCurrentFrame(), beat=Math.floor(f/120), t=f%120;
  const shot={accent,beat,t,f};
  let art, values:Record<string,number>={};
  switch(episode) {
    case 'EP06-PhoneHours': {
      const calls=positive(props.calls,'calls'), minutes=positive(props.minutes,'minutes'), days=positive(props.days,'days');
      values={calls,minutes,days,hours:calls*minutes/60,total:calls*minutes*days/60};
      art=<PhoneHours {...shot} {...{calls,minutes,days}}/>;break;
    }
    case 'EP07-ClinicPlan': {
      const monthly=positive(props.monthly,'monthly'), annual=positive(props.annual,'annual');
      if(annual>monthly*12)throw Error('Annual pricing exceeds twelve monthly payments');
      values={monthly,daily:monthly/30,saving:monthly*12-annual};
      art=<ClinicPlan {...shot} {...{monthly,annual}}/>;break;
    }
    case 'EP08-Reception': art=<Reception {...shot}/>;break;
    case 'EP09-TeaTime': art=<TeaTime {...shot}/>;break;
    case 'EP10-BeforeYouGo': art=<BeforeYouGo {...shot}/>;break;
  }
  const {delayRender,continueRender,cancelRender}=useDelayRender();
  const [hold]=useState(()=>delayRender('Check Myanmar subtitles and measure each line'));
  const [size,setSize]=useState(60);
  if(lines.length!==8||lines.some(line=>!line.trim()))throw Error('Expected eight caption lines');
  const captions=lines.map(line=>line.replace(/\{(\w+)\}/g,(_,name)=>{
    if(!Object.hasOwn(values,name)) throw Error('Unknown caption field '+name);
    return mm(values[name]);
  }));
  const sample=captions.join('\n');
  useEffect(()=>{
    const font='700 64px "Noto Sans Myanmar"';
    document.fonts.load(font,sample+' Dr. Token 123').then(()=>{
      const ctx=document.createElement('canvas').getContext('2d')!;
      ctx.font=font;
      const width=Math.max(...sample.split('\n').map(s=>ctx.measureText(s).width));
      setSize(Math.min(64,Math.floor(64*840/width)));
      continueRender(hold);
    }).catch(cancelRender);
  },[hold,sample,cancelRender,continueRender]);
  return <AbsoluteFill style={{...sans,color:'#fff',backgroundColor:ink,textAlign:'center'}}>
    {art}
    <div style={{position:'absolute',top:133,left:91,display:'flex',gap:21,alignItems:'center'}}>
      <svg width="57" height="57" viewBox="0 0 60 60">
        <rect width="60" height="60" rx="20" fill={accent}/>
        <path d="M29 13v34M12 30h34" stroke={ink} strokeWidth="8" strokeLinecap="round"/>
        <circle cx="46" cy="15" r="5" fill={ink}/>
      </svg>
      <span style={{fontSize:47,letterSpacing:-1}}>Dr. Token</span>
    </div>
    <div style={{position:'absolute',top:154,right:126,display:'flex',gap:13}}>
      {[0,1,2,3].map(k=><div key={k} style={{width:60,height:8,borderRadius:8,background:'#ffffff48',overflow:'hidden'}}>
        <div style={{background:accent,width:k<beat?'100%':k>beat?0:(t+1)/1.2+'%',height:8}}/>
      </div>)}
    </div>
    <div style={{position:'absolute',top:1220,left:0,width:1030,height:309,opacity:1-ease(t,113,120)}}>
      <Karaoke frame={t} lines={captions.slice(beat*2,beat*2+2)} color={accent} size={size} top={0}/>
    </div>
    <div style={{position:'absolute',top:1545,left:0,width:1030,fontSize:37,letterSpacing:1.2,color:beat===3?accent:'#ffffffc9'}}>
      www.drtoken.live
    </div>
    <Audio src={staticFile('music/'+episode+'.m4a')}/>
  </AbsoluteFill>;
}
export const Series=()=> <>{(Object.keys(shows) as Episode[]).map(episode=>
  <Composition key={episode} id={episode} component={Film} defaultProps={{episode,...shows[episode].data}}
    width={1080} height={1920} fps={30} durationInFrames={480}/>)}</>;
