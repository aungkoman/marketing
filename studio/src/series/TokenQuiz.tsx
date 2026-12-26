import {useEffect, useState} from 'react';
import type {CSSProperties} from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame, useDelayRender, useVideoConfig} from 'remotion';
import qr from 'qrcode-generator';
import {Karaoke} from '../Karaoke';
import quiz from '../../content/ep11.json';
import {At,ease,enter,list,numberFace,sans} from './shared';

const ink='#10112f', lime='#d7ff46', gold='#ffbb49', mint='#5affde', cream='#fff9e5';
type Round=typeof quiz.rounds[number];
const title:CSSProperties={...numberFace,letterSpacing:-5,lineHeight:1};
const check=<svg width="110" height="110" viewBox="0 0 110 110">
  <circle cx="55" cy="55" r="50" fill={lime} stroke={ink} strokeWidth="9"/>
  <path d="M30 56L46 72L80 37" stroke={ink} strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
</svg>;

function Backdrop(){
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const round=f<8*fps?0:f<16*fps?1:2;
  const beat=f%(8*fps);
  const pop=round===2?ease(f,20*fps-3,20*fps+5):ease(beat,6*fps-1,6*fps+5);
  return <AbsoluteFill style={{background:['#211560','#4b154f','#072e42'][round]}}>
    <svg width="1080" height="1920">
      <defs>
        <radialGradient id="aurora">
          <stop stopColor={['#673efd','#c12e70','#098c94'][round]}/><stop offset="1" stopColor={ink} stopOpacity="0"/>
        </radialGradient>
        <pattern id="print" width="27" height="27" patternUnits="userSpaceOnUse" x={f*.24} y={f*.37}>
          <circle cx="4" cy="4" r="3" fill={cream} opacity=".12"/>
        </pattern>
        <linearGradient id="shade" x2="0" y2="1"><stop stopColor={ink} stopOpacity=".25"/><stop offset=".43" stopColor={ink} stopOpacity="0"/><stop offset=".92" stopColor={ink}/></linearGradient>
      </defs>
      <circle cx="537" cy="791" r="1100" fill="url(#aurora)"/>
      <g transform={'translate(536 820) rotate('+(f*.065+pop*8)+')'}>
        {list(32).map(i=><path key={i} d={'M-6 -175L-43 -1350H'+(i%2?68:4)+'Z'} transform={'rotate('+i*11.25+')'}
          fill={i%2?cream:ink} opacity={.055+.04*pop}/>)}
      </g>
      <rect width="1080" height="1920" fill="url(#print)"/>
      <rect width="1080" height="1920" fill="url(#shade)"/>
      {list(22).map(i=>{
        const d=220+((i*291+f*4)%570);
        return <path key={i} transform={'translate(540 795) rotate('+(i*360/22+f*.03)+')'} d={'M0 -'+d+'l-9 -130l16 0Z'}
          opacity={pop*.47} fill={i%3===0?lime:cream}/>;
      })}
    </svg>
  </AbsoluteFill>;
}

function Head(){
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const round=Math.floor(f/(8*fps));
  return <>
    <div style={{position:'absolute',top:126,left:87,fontSize:47,display:'flex',alignItems:'center',gap:16}}>
      <svg width="58" height="58" viewBox="0 0 60 60">
        <rect width="60" height="60" rx="19" fill={lime}/>
        <path d="M29 13v34M12 30h34" stroke={ink} strokeWidth="8" strokeLinecap="round"/>
        <circle cx="46" cy="15" r="5" fill={ink}/>
      </svg>Dr. Token
    </div>
    <div style={{position:'absolute',right:120,top:141,...numberFace,fontSize:38,letterSpacing:2,color:lime}}>
      {round<2?'ROUND 0'+(round+1):'RECAP'}
    </div>
    <div style={{position:'absolute',top:229,left:87,right:120,height:8,background:'#ffffff24',borderRadius:20}}>
      <div style={{width:100*(f+1)/(22*fps)+'%',height:'100%',borderRadius:20,background:lime}}/>
    </div>
    <At x={515} y={1562} style={{color:'#fffbf1cc',fontSize:37,letterSpacing:1,whiteSpace:'nowrap'}}>www.drtoken.live</At>
  </>;
}

function Ticket({value}:{value:number}){
  return <div style={{position:'relative',width:385,height:505,color:ink}}>
    <svg viewBox="0 0 385 505" width="385" height="505" style={{position:'absolute',inset:0}}>
      <path d="M25 0H360Q385 0 385 25V365a31 31 0 0 0 0 62V480Q385 505 360 505H25Q0 505 0 480V427a31 31 0 0 0 0-62V25Q0 0 25 0" fill={cream}/>
      <path d="M25 0H360Q385 0 385 25V117H0V25Q0 0 25 0" fill={gold}/>
      <path d="M32 396H354" stroke={ink} strokeDasharray="10 11" strokeWidth="4"/>
      {list(44).map(i=><rect key={i} x={61+6*i} y="433" width={i%3===1?5:i%4===1?3:2} height="44" fill={ink}/>)}
    </svg>
    <div style={{position:'absolute',width:'100%',top:16,fontSize:51}}>လက်မှတ်</div>
    <div style={{...title,fontSize:215,position:'absolute',top:145,width:'100%',paddingRight:9}}>{value}</div>
  </div>;
}

function Device({value,label='ဖုန်း'}:{value:number;label?:string}){
  return <div style={{width:373,height:586,borderRadius:66,border:'12px solid #090d24',outline:'5px solid #9dccc6',
    color:ink,background:mint,position:'relative'}}>
    <div style={{margin:'17px auto 18px',borderRadius:33,background:ink,width:117,height:25}}/>
    <div style={{fontSize:label==='ဖုန်း'?52:40,lineHeight:2.2}}>{label}</div>
    <div style={{margin:'13px 15px 0',borderRadius:36,background:ink,...title,fontSize:193,lineHeight:1.32,color:mint,paddingRight:6}}>{value}</div>
    <div style={{marginTop:25,fontSize:29,letterSpacing:4}}>DEMO</div>
    <div style={{background:ink,width:122,height:9,borderRadius:10,position:'absolute',bottom:14,left:'50%',transform:'translateX(-50%)'}}/>
  </div>;
}

function Choice({round,item,second}:{round:Round;item:'ticket'|'live';second:boolean}){
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const reveal=enter(f,6*fps);
  const wait=f>=4*fps&&f<6*fps;
  const win=round.ask===item;
  const side=item==='ticket'?-1:1;
  const arrive=enter(f+6,second?9:0);
  const scale=(.93+.07*arrive)*(1+reveal*(win?.14:-.19));
  const spin=wait?0:Math.sin(f/14)*1.3;
  const posX=530+side*(225+(1-arrive)*330)-side*reveal*(win?42:-16);
  return <At x={posX} y={836+(wait?0:7*Math.sin(f/12))-(win?26:0)*reveal}
    style={{zIndex:win?3:1,opacity:1-(win?0:reveal*.56)}}>
    <div style={{transform:'rotate('+(side*(4-3*reveal)+spin)+'deg) scale('+scale+')',
      filter:'drop-shadow(0 16px 0 #07092290)'}}>
      {side===-1?<Ticket value={round.ticket}/>:<Device value={round.live}/>}
      {win&&reveal>0&&<div style={{position:'absolute',top:-42,right:-22,transform:'scale('+reveal+') rotate(7deg)'}}>{check}</div>}
    </div>
  </At>;
}

function RoundScene({round,reverse}:{round:Round;reverse:boolean}){
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const phase=Math.floor(f/(2*fps));
  const score=round.ask==='live'?round.live:round.ticket;
  const tick=f%fps;
  const enterLabel=enter(f%(2*fps)+5);
  return <AbsoluteFill style={{opacity:1-ease(f,8*fps-5,8*fps)}}>
    <At x={530} y={380}>
      {phase===2?<div style={{width:205,height:205,position:'relative'}}>
        <svg width="205" height="205" viewBox="-104 -104 208 208">
          <circle r="98" fill={ink} stroke="#ffffff4a" strokeWidth="8"/>
          <circle r="96" fill="none" stroke={lime} strokeWidth="14" transform="rotate(-90)" pathLength="1" strokeDasharray="1" strokeDashoffset={tick/fps}/>
        </svg>
        <div style={{...title,fontSize:134,position:'absolute',top:36,width:'100%',color:lime,transform:'scale('+(.85+.15*enter(tick+5))+')'}}>{2-Math.floor((f-4*fps)/fps)}</div>
      </div>:<div style={{transform:'rotate(-3deg) scale('+(.8+.2*enterLabel)+')',whiteSpace:'nowrap'}}>
        {phase===0?<div style={{...title,color:lime,fontSize:140,textShadow:'7px 8px 0 #100b2d'}}>
          {reverse?round.live:round.ticket} <span style={{fontSize:73,letterSpacing:0,color:cream}}>vs</span> {reverse?round.ticket:round.live}
        </div>:phase===1?<div style={{fontSize:76,color:cream,textShadow:'6px 7px 0 #18102e'}}>{reverse?'ကိုယ့်တိုကင်က?':'အခု ခေါ်နေတာက?'}</div>:
        <div style={{background:lime,color:ink,boxShadow:'10px 10px 0 '+ink,padding:'6px 46px',fontSize:62,borderRadius:17}}>
          {reverse?'ကိုယ့်တိုကင်':'လက်ရှိတိုကင်'} <span style={{...numberFace,fontSize:82}}>{score}</span>
        </div>}
      </div>}
    </At>
    <Choice round={round} item="ticket" second={reverse}/>
    <Choice round={round} item="live" second={!reverse}/>
  </AbsoluteFill>;
}

const sample=qr(0,'M');
sample.addData('https://www.drtoken.live/');
sample.make();
const n=sample.getModuleCount();
const qrPath=list(n).map(y=>list(n).map(x=>sample.isDark(y,x)?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');
function HowTo({live}:{live:number}){
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const move=ease(f,2*fps-6,2*fps+8);
  return <AbsoluteFill>
    <At x={530} y={382} style={{whiteSpace:'nowrap',fontSize:65,color:lime}}>
      {f<2*fps?'ဆေးခန်းစာအုပ်ထဲက QR':'လက်ရှိ ခေါ်နေတဲ့နံပါတ်'}
    </At>
    <At x={530-350*move} y={829} style={{opacity:1-move}}>
      <div style={{background:cream,borderRadius:52,padding:'27px 34px 10px',color:ink,
        transform:'scale('+(.9+.1*enter(f+4))+') rotate('+(-8*move)+'deg)',boxShadow:'-23px 16px 0 #279295'}}>
        <div style={{position:'relative',width:490,height:490}}>
          <svg width="490" height="490" viewBox={'-4 -4 '+(n+8)+' '+(n+8)} style={{background:'white',borderRadius:28}}>
            <path d={qrPath} fill={ink}/>
          </svg>
          <div style={{position:'absolute',top:35+425*ease(f,4,48),left:22,right:22,height:7,background:'#04bba8',opacity:1-ease(f,42,49)}}/>
        </div>
        <div style={{fontSize:31,marginTop:5}}>DEMO · www.drtoken.live</div>
      </div>
    </At>
    <At x={530+(1-move)*440} y={830} style={{opacity:move}}>
      <div style={{transform:'scale('+(1.06+.08*enter(f,2*fps))+')'}}><Device value={live} label="လက်ရှိတိုကင်"/></div>
    </At>
  </AbsoluteFill>;
}

function Score(){
  const f=useCurrentFrame();
  return <AbsoluteFill>
    <At x={530} y={373} style={{fontSize:75,whiteSpace:'nowrap'}}>ဘယ်နှခု မှန်လဲ။</At>
    <At x={530} y={831}>
      <svg width="855" height="735" viewBox="-420 -360 840 720">
        <path d={'M'+list(36).map(i=>(i%2?274:414)*Math.cos(Math.PI*i/18)+','+(i%2?241:350)*Math.sin(Math.PI*i/18)).join('L')+'Z'}
          fill={lime} stroke={ink} strokeWidth="10" transform={'rotate('+Math.sin(f/11)*3+') scale('+enter(f+4)+')'}/>
      </svg>
      <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',color:ink,...title,
        fontSize:242,transform:'rotate(-9deg) scale('+enter(f+2)+')'}}>2/2</div>
    </At>
    <svg width="1080" height="1920">{list(39).map(i=><rect key={i} x="-9" y="-16" width="18" height="32"
      fill={[gold,cream,mint,'#ff83b2'][i%4]} transform={'translate('+(i*431%1080+Math.sin(i+f/9)*50)+' '+(475+(i*103+f*14)%711)+') rotate('+(i*24+f*6)+')'}/>)}</svg>
  </AbsoluteFill>;
}

function Captions({lines}:{lines:string[][]}){
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const i=Math.floor(f/(2*fps));
  const pair=lines[i];
  const {delayRender,continueRender,cancelRender}=useDelayRender();
  const [hold]=useState(()=>delayRender('Load Myanmar type'));
  const [sizes,setSizes]=useState<number[]>([]);
  const all=JSON.stringify(lines);
  useEffect(()=>{
    const font='700 70px "Noto Sans Myanmar"';
    document.fonts.load(font,all).then(()=>{
      const ctx=document.createElement('canvas').getContext('2d')!;
      ctx.font=font;
      const widths=(JSON.parse(all) as string[][]).map(group=>Math.max(...group.map(s=>ctx.measureText(s).width)));
      setSizes(widths.map(w=>Math.min(70,Math.floor(70*836/w))));
      continueRender(hold);
    }).catch(cancelRender);
  },[all,hold,continueRender,cancelRender]);
  return <div style={{position:'absolute',width:1030,left:0,top:pair.length===2?1220:1290,opacity:1-ease(f%(2*fps),2*fps-4,2*fps)}}>
    <Karaoke frame={f%(2*fps)} color={lime} lines={pair} phraseFrames={fps*2/pair.length} size={sizes[i]??60} top={0}/>
  </div>;
}

function Film({rounds,lines}:typeof quiz){
  const {fps}=useVideoConfig();
  if(rounds.length!==2||lines.length!==11||rounds[0].ask!=='live'||rounds[1].ask!=='ticket')throw Error('Expected two quiz rounds and eleven caption beats');
  return <AbsoluteFill style={{...sans,textAlign:'center',color:cream,background:ink}}>
    <Backdrop/>
    <Sequence name="Guess the current token" durationInFrames={8*fps}><RoundScene round={rounds[0]} reverse={false}/></Sequence>
    <Sequence name="Find your own ticket" from={8*fps} durationInFrames={8*fps}><RoundScene round={rounds[1]} reverse/></Sequence>
    <Sequence name="Scan and check" from={16*fps} durationInFrames={4*fps}><HowTo live={rounds[1].live}/></Sequence>
    <Sequence name="Score reveal" from={20*fps} durationInFrames={2*fps}><Score/></Sequence>
    <Head/>
    <Captions lines={lines}/>
    <Audio src={staticFile('music/EP11-TokenQuiz.m4a')}/>
  </AbsoluteFill>;
}

export const TokenQuiz=()=> <Composition id="EP11-TokenQuiz" component={Film} defaultProps={quiz}
  width={1080} height={1920} fps={30} durationInFrames={660}/>;
