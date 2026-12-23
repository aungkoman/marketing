import {AbsoluteFill} from 'remotion';
import {At,DemoPhone,Pop,digits,ease,enter,list,numberFace,type Shot} from './shared';

export const Handset=({tone}: {tone:string})=>
  <path d="M-88-54Q-88-72-62-88L-41-94Q-33-94-29-83L-12-49Q-10-40-16-34L-33-18Q-11 20 20 34L39 15Q45 10 55 15L84 30Q97 35 93 51L86 73Q71 95 48 91C-12 81-80 12-88-54Z" fill={tone}/>;

export function PhoneHours({f,beat,t,accent,calls,minutes,days}:Shot & {calls:number;minutes:number;days:number}){
  const hours=calls*minutes/60;
  const amount=digits([calls,hours,hours*days][beat]??0);
  const caption=['ကြိမ် / တစ်ရက်','နာရီ / တစ်ရက်','နာရီ / တစ်လ'][beat];
  const base=beat===0?0:beat===1?0.16:0.50;
  const end=[.16,.50,1,1][beat];
  const zoom=1+.024*Math.sin(f/23);
  return <AbsoluteFill style={{background:'radial-gradient(ellipse 75% 48% at 50% 36%, #62373c, #241b32 57%, #101327)'}}>
    <svg width="1080" height="1920">
      <defs>
        <pattern id="dots" width="47" height="47" patternUnits="userSpaceOnUse" y={f*.43}>
          <circle cx="8" cy="8" r="2" fill="#ffceab" opacity=".14"/>
        </pattern>
        <linearGradient id="hot" x2="0" y2="1">
          <stop stopColor="#ffcc75"/><stop offset="1" stopColor="#ff625b"/>
        </linearGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#dots)"/>
      <g transform={'translate(528 752) scale('+zoom+')'}>
        {list(3).map(i=>{
          const u=((f+40*i)%120)/120;
          return <circle key={i} r={332+340*u} fill="none" stroke="#ff9779" strokeWidth="3" opacity={.43*(1-u)}/>;
        })}
        {beat<3&&<>
          <circle r="383" fill="#141527" stroke="#ffffff25" strokeWidth="3"/>
          {list(60).map(i=><path key={i} transform={'rotate('+6*i+')'} d={i%5?'M0-331v15':'M0-335v34'}
            strokeWidth={i%5?3:8} stroke={i%5?'#54516b':accent}/>)}
          <circle r="358" fill="none" transform="rotate(-90)" stroke="url(#hot)" strokeWidth="15" pathLength="1"
            strokeDasharray="1 1" strokeDashoffset={1-base-(end-base)*ease(t,-12,92)} strokeLinecap="round"/>
          <g transform={'rotate('+f*3+')'}><circle cy="-358" r="12" fill="#fff8cf"/></g>
          {beat===0&&<g transform={'translate(0 -180) scale(.57) rotate('+(Math.sin(f*.87)*12*Math.max(0,Math.cos(t/7)))+')'}>
            <Handset tone={accent}/>
            {[0,1,2].map(i=><path key={i} d="M0-92Q80-83 93 0" transform={'scale('+(1+i*.4)+')'} stroke="#ff8865" strokeWidth="11"
              strokeLinecap="round" fill="none" opacity={.55+.45*Math.sin(f/5-i)}/>)}
          </g>}
        </>}
      </g>
    </svg>
    {beat<3?<div style={{opacity:1-ease(t,109,120)}}>
      <At x={528} y={289}><div style={{fontSize:36,color:'#ffd3be',whiteSpace:'nowrap'}}>နမူနာတွက်ချက်မှု</div></At>
      {beat>0&&<At x={528} y={570}>
        <Pop t={t+7} style={{fontSize:49,color:accent,whiteSpace:'nowrap'}}>
          {beat===1?digits(calls)+' × '+digits(minutes)+' မိနစ်':digits(hours)+' နာရီ × '+days+' ရက်'}
        </Pop>
      </At>}
      <At x={528} y={757}><Pop t={t+6} style={{...numberFace,fontSize:Math.min(274,830/amount.length),lineHeight:1.15,letterSpacing:-6}}>
        {amount}
      </Pop></At>
      <At x={528} y={966}><Pop t={t} delay={6} style={{fontSize:50,whiteSpace:'nowrap',color:accent}}>{caption}</Pop></At>
    </div>:<At x={528} y={743}>
      <Pop t={t+3}><div style={{transform:'rotate('+(-3+3*ease(t,0,45))+'deg) translateY('+Math.sin(t/17)*12+'px)'}}>
        <DemoPhone t={t} token={26+Math.floor(t/40)} tone={accent}/>
      </div></Pop>
    </At>}
  </AbsoluteFill>;
}

function Clinic({t}:{t:number}){
  return <g transform={'translate(530 '+(795+140*(1-enter(t+4)))+')'}>
    <ellipse cy="236" rx="430" ry="45" fill="#011f23" opacity=".69"/>
    {[-1,1].map(s=><g key={s} transform={'translate('+s*230+' '+110*(1-enter(t-2))+')'}>
      <rect x="-123" y="-52" width="246" height="270" rx="20" fill="#71d7bd"/>
      <rect x="-144" y="-76" width="288" height="37" rx="12" fill="#2cb4a5"/>
      {list(4).map(i=><rect key={i} x={i%2*72-61+s*26} y={Math.floor(i/2)*100+6} width="48" height="65" rx="6"
        fill={ease(t,15+i*3,24+i*3)>.5?'#ffda80':'#22747a'}/>)}
    </g>)}
    <rect x="-178" y="-204" width="356" height="430" rx="24" fill="#fffbe6"/>
    <rect x="-195" y="-215" width="390" height="42" rx="13" fill="#65eed0"/>
    <rect x="-99" y="38" width="198" height="185" fill="#0a4a50" rx="12"/>
    {[-1,1].map(s=><rect key={s} x={(s<0?-92:4)+s*61*ease(t,66,102)} y="42" width="88" height="182" fill="#47bcae" opacity=".92"/>)}
    <rect x="-127" y="19" width="254" height="29" rx="7" fill="#088782"/>
    <g transform={'translate(0 -80) scale('+enter(t,7)+')'}>
      <circle r="79" fill="#12877b"/><path d="M-43 0h86M0-43v86" stroke="#e3fff4" strokeWidth="29" strokeLinecap="round"/>
    </g>
    <rect x="-397" y="218" width="794" height="21" rx="10" fill="#8cbeb4"/>
    <rect x="-169" y="218" width="338" height="21" rx="10" fill="#f3fff0"/>
  </g>;
}

export function ClinicPlan({f,beat,t,accent,monthly,annual}:Shot&{monthly:number;annual:number}){
  const amount=digits([0,monthly,monthly/30,annual][beat]);
  const label=['','တစ်လစာ','တစ်ရက် ပျမ်းမျှ','တစ်နှစ်စာ'][beat];
  const footer=['','ရက် ၃၀ နဲ့ စားကြည့်မယ်','လစဉ်ကြေး ÷ ၃၀','လစဉ်ပေးတာထက် '+digits(12*monthly-annual)+' ကျပ် သက်သာ'][beat];
  return <AbsoluteFill style={{background:'radial-gradient(ellipse 74% 47% at 50% 39%,#208f76,#07473e 61%,#042924)'}}>
    <svg width="1080" height="1920">
      <g transform={'translate(525 760) rotate('+f*.07+')'} stroke={accent} opacity=".11">
        {list(18).map(i=><path key={i} d="M0-270 Q100-490 0-795" fill="none" strokeWidth="3" transform={'rotate('+i*20+')'}/>)}
      </g>
      {list(13).map(i=>{
        const v=(153*i+f*1.55)%1000;
        return <g key={i} opacity={.8*Math.sin(v*Math.PI/1000)}
          transform={'translate('+(60+i*373%960)+' '+(1260-v)+') rotate('+(i*39+f*.38)+') scale('+(i%3===0?.64:1)+')'}>
          <ellipse rx="43" ry="51" cy="7" fill="#c3753b"/>
          <ellipse rx="43" ry="51" fill="#ffce6d"/>
          <ellipse rx="34" ry="41" stroke="#efa446" fill="none" strokeWidth="5"/>
          <path d="M0-19v38M-14 0h28" stroke="#fff0b7" strokeWidth="9" strokeLinecap="round"/>
        </g>;
      })}
      {!beat&&<Clinic t={t}/>}
    </svg>
    {beat===0?<At x={530} y={425}>
      <Pop t={t+6} style={{fontSize:81,color:'#fffbe6',whiteSpace:'nowrap'}}>Dr. Token</Pop>
    </At>:<At x={528} y={733}>
      <div style={{transform:'perspective(1400px) rotateX('+((1-enter(t+6))*45-(beat===3?0:ease(t,110,121))*35)+'deg) translateY('+(9*Math.sin(f/21)+60*(beat===3?0:ease(t,110,121)))+'px)',opacity:beat===3?1:1-ease(t,111,120)}}>
        <div style={{position:'absolute',inset:0,background:'#74dfba',borderRadius:44,transform:'rotate(-6deg)',opacity:.78}}/>
        <div style={{width:785,height:646,position:'relative',borderRadius:44,background:'#fff9df',color:'#053e37',overflow:'hidden',boxShadow:'0 30px 42px #00191960'}}>
          <div style={{height:143,background:beat===2?'#ffd177':accent,fontSize:54,lineHeight:'143px'}}>{label}</div>
          <Pop t={t+5} style={{...numberFace,fontSize:Math.min(180,1105/amount.length),lineHeight:'215px',marginTop:13,letterSpacing:-4}}>{amount}</Pop>
          <div style={{fontSize:49,marginTop:-3}}>ကျပ်</div>
          <div style={{position:'absolute',left:30,right:30,top:477,borderTop:'4px dashed #99b7a3'}}/>
          {[-26,759].map(x=><div key={x} style={{position:'absolute',left:x,top:453,width:52,height:52,borderRadius:'50%',background:'#075043'}}/>)}
          <Pop t={t} delay={9} style={{marginTop:69,fontSize:beat===3?34:46,color:'#0b685a'}}>{footer}</Pop>
        </div>
        {[-1,1].map(i=><div key={i} style={{position:'absolute',left:374+i*261,width:37,height:90,top:-47,background:'#123f3a',border:'6px solid #ffde8a',borderRadius:26}}/>)}
      </div>
    </At>}
  </AbsoluteFill>;
}
