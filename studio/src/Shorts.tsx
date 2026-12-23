import {useState,useEffect} from 'react';
import {AbsoluteFill, Audio, Composition, staticFile, useCurrentFrame, useDelayRender, spring} from 'remotion';
import qr from 'qrcode-generator';
import waiting from '../content/ep04.json';
import scan from '../content/ep05.json';
import {Karaoke} from './Karaoke';

const code=qr(0,'M');
code.addData('https://www.drtoken.live/');
code.make();
const n=code.getModuleCount();
let modules='';
for(let y=0;y<n;y++) for(let x=0;x<n;x++) if(code.isDark(y,x)) modules+='M'+x+' '+y+'h1v1h-1z';

function Clock({frame,color}:{frame:number;color:string}){
  return <svg width="670" height="670" viewBox="-340 -340 680 680">
    <circle r="316" fill="#100e1b" stroke={color} strokeWidth="2"/>
    {Array.from({length:60},(_,i)=><path key={i} transform={'rotate('+i*6+')'}
      d={i%5?'M0 -280v10':'M0 -280v32'} stroke={i%5?'#756275':color} strokeWidth={i%5?3:8}/>)}
    <circle r="305" fill="none" stroke={color} strokeWidth="9" strokeDasharray="1916"
      strokeDashoffset={1916*(1-frame/120)} transform="rotate(-90)"/>
    <path d="M-115 -65L0 0L154 -91" fill="none" stroke="white" strokeWidth="19" strokeLinecap="round"/>
    <path d="M0 54V-234" stroke={color} strokeWidth="6" transform={'rotate('+frame*3+')'}/>
    <circle r="17" fill={color}/>
  </svg>;
}

function Scanner({frame,color}:{frame:number;color:string}){
  const y=40+490*(1-Math.cos(frame*Math.PI/60))/2;
  return <div>
    <svg width="570" height="570" viewBox={'-4 -4 '+(n+8)+' '+(n+8)} style={{background:'white',borderRadius:34}}>
      <path d={modules} fill="#12132b"/>
      <rect x="-4" width={n+8} height=".35" y={y/570*(n+8)-4} fill="#17bcb3"/>
    </svg>
    <div style={{fontSize:34,letterSpacing:3,color}}>DEMO · www.drtoken.live</div>
  </div>;
}

function Episode({id,lines}:typeof waiting) {
  const f=useCurrentFrame();
  const {delayRender,continueRender,cancelRender}=useDelayRender();
  const [hold]=useState(()=>delayRender('Load captions'));
  useEffect(()=>{
    document.fonts.load('700 66px "Noto Sans Myanmar"', 'ဆေးခန်း Dr. Token 123')
      .then(()=>continueRender(hold)).catch(cancelRender);
  },[hold,continueRender,cancelRender]);
  if(lines.length!==8) throw Error('Provide eight two-second phrases');
  const isWait=id==='Waiting';
  const color=isWait?'#ffcc80':'#71f8de';
  const scene=Math.floor(f/120), local=f%120;
  const art=(isWait?['clock','question','qr','token']:['app','qr','link','token'])[scene];
  const p=spring({fps:30,frame:local+3,config:{damping:16,stiffness:125}});
  const ring=(local%30)/30;
  return <AbsoluteFill style={{color:'#fff',textAlign:'center',alignItems:'center',
    fontWeight:700,fontFamily:'"Noto Sans Myanmar",sans-serif',
    background:'radial-gradient(ellipse at '+(50+12*Math.sin(f/83))+'% 39%,'+
      (isWait?'#944837,#331d30 42%,#0f0e1c':'#166972,#092d49 42%,#070e20')+' 76%)'}}>
    <div style={{position:'absolute',top:154,fontSize:49,letterSpacing:2}}>Dr. Token</div>
    <div style={{position:'absolute',top:272,color,letterSpacing:7,fontSize:28}}>
      {isWait?'04   /   WAITING':'05   /   QUICK GUIDE'} · 0{scene+1}
    </div>
    <AbsoluteFill style={{top:360,height:810,alignItems:'center',justifyContent:'center',
      transform:'scale('+(0.83+p*0.17)+')',opacity:Math.min(1,(120-local)/9)}}>
      {art==='clock'?<Clock frame={local} color={color}/>:art==='qr'?<Scanner frame={local} color={color}/>:
        art==='link'?<div style={{position:'relative',background:'white',color:'#102638',borderRadius:100,
          fontSize:53,padding:'40px 70px',transform:'scale('+(1-.04*Math.sin(ring*Math.PI))+')'}}>
          www.drtoken.live
          <div style={{position:'absolute',right:40,top:72,width:124,height:124,borderRadius:'50%',
            border:'9px solid #18c6a7',opacity:1-ring,transform:'scale('+(0.3+ring)+')'}}/>
        </div>:
        <div style={{background:'#0b1325',border:'4px solid '+color,borderRadius:70,width:660,padding:'75px 0',
          boxShadow:'0 36px 64px #05091666'}}>
          <div style={{color,fontSize:34,letterSpacing:6}}>{art==='app'?'DOWNLOAD': 'DEMO · TOKEN'}</div>
          <div style={{fontSize:art==='app'?138:218,lineHeight:1.65}}>
            {art==='question'?'?':art==='app'?'App':28+Math.floor(local/40)}
          </div>
          <div style={{color,fontSize:47}}>{art==='app'?'မလိုပါ':art==='question'?'ဘယ်အလှည့်လဲ။':'လက်ရှိတိုကင်'}</div>
        </div>}
    </AbsoluteFill>
    <Karaoke frame={local} lines={lines.slice(scene*2,scene*2+2)} color={color}/>
    <div style={{position:'absolute',top:1620,fontSize:36,letterSpacing:2}}>www.drtoken.live</div>
    <Audio src={staticFile('private/'+id+'.wav')}/>
  </AbsoluteFill>;
}

export const Shorts=()=> <>{[waiting,scan].map(props=>
  <Composition key={props.id} id={props.id} component={Episode} defaultProps={props}
    width={1080} height={1920} fps={30} durationInFrames={480}/>)}</>;
