import {AbsoluteFill} from 'remotion';
import {At,DemoPhone,Pop,ease,enter,list,type Shot} from './shared';
import {Handset} from './Numbers';

const hair='#271d3c';
const skin='#ffbb92';
function Staff({f,beat,t}:Shot){
  const greeting=beat===3?ease(t,0,21):0;
  const blink=f%84<4;
  const focus=beat===0?Math.sin(t/11)*2+6:beat===1?-10:-3;
  const look=beat===1||beat===3?-7:5;
  return <g transform="translate(536 661)">
    <rect x="-162" y="22" width="350" height="380" rx="90" fill="#4c356c"/>
    <path d="M-219 357Q-203 161-111 146Q4 110 124 146Q212 152 228 357Z" fill="#34aca7"/>
    <path d="M-108 146L-33 116H52L112 145L0 265Z" fill="#8be4ca"/>
    <path d="M-52 54H52V158L0 213L-52 158Z" fill="#ea916f"/>
    <path d="M-83 184L-102 305M68 187L91 315" stroke="#276c7c" strokeWidth="8"/>
    <rect x="38" y="262" width="113" height="60" rx="8" fill="#fbf8e8"/>
    <path d="M64 276v31M49 292h30" stroke="#41aaa1" strokeWidth="10"/>
    <path d="M89 284h47M89 300h26" stroke="#8266a9" strokeWidth="6"/>
    <g transform={'translate(0 '+(Math.cos(f/13)*4-12*greeting)+') rotate('+focus+')'}>
      <circle cy="-74" r="161" fill={hair}/>
      <circle cx="50" cy="-218" r="75" fill={hair}/>
      <path d="M-20-220Q24-252 97-213" stroke="#f3a33e" strokeWidth="17" fill="none"/>
      <path d="M-138-83Q-112-197-5-186Q122-175 139-59L121 42Q89 134 0 135Q-92 134-120 46Z" fill={skin}/>
      <path d="M-142 0L-153-105Q-108-240 12-212Q176-208 143-3Q118-76 69-110Q22-44-110-53L-129-1Z" fill={hair}/>
      <path d="M-107-133Q-51-204 22-186" fill="none" stroke="#483052" strokeWidth="19" strokeLinecap="round"/>
      {[-1,1].map(i=><g key={i}>
        <circle cx={i*128} cy="9" r="26" fill={skin}/><circle cx={i*133} cy="32" r="12" fill="#ffdf75"/>
        <ellipse cx={i*81} cy="42" rx="28" ry="13" fill="#f68677" opacity=".65"/>
        <g transform={'translate('+(i*54+look)+' 0)'}>
          <path d="M-20-26Q-7-35 16-27" stroke={hair} strokeWidth="7" strokeLinecap="round" fill="none"/>
          <ellipse cy={beat===0?16:6} rx="10" ry={blink?2:15} fill={hair}/>
          {!blink&&<circle cx="3" cy={beat===0?11:2} r="3" fill="white"/>}
        </g>
      </g>)}
      <path d="M-5 12L-11 34L3 36" stroke="#d57869" strokeWidth="6" fill="none" strokeLinecap="round"/>
      {beat===1?<ellipse cy="70" rx="14" ry="19" fill="#9b4252"/>:
        <path d={beat===3?'M-42 61Q0 129 42 61Q0 68-42 61':'M-25 67Q-2 85 25 67'} stroke="#933952" strokeWidth="7" strokeLinecap="round" fill={beat===3?'#fff4db':'none'}/>}
    </g>
    {beat===3&&<g transform={'translate(-159 284) rotate('+(-55*(1-greeting)+Math.sin(t/6)*11)+')'}>
      <path d="M0 0L-47-136" stroke={skin} strokeWidth="64" strokeLinecap="round"/>
      <path d="M-46-118L-56-204M-74-157L-86-195M-23-147L-27-196M-47-125L-12-161" stroke={skin} strokeWidth="24" strokeLinecap="round"/>
    </g>}
  </g>;
}

export function Reception(s:Shot){
  const {f,t,beat,accent}=s;
  const wiggle=beat===1?Math.sin(t*.89)*10:0;
  const push=1+.045*ease(t,0,115)+(beat===1?.085:0);
  return <AbsoluteFill style={{background:'linear-gradient(#211c3f,#523c79 42%,#241e45 68%)'}}>
    <svg width="1080" height="1920">
      <defs>
        <clipPath id="lobby"><rect x="44" y="284" width="977" height="872" rx="102"/></clipPath>
        <linearGradient id="wall" x1="0" x2=".2" y2="1">
          <stop stopColor="#b897d6"/><stop offset="1" stopColor="#ffdacb"/>
        </linearGradient>
      </defs>
      <g clipPath="url(#lobby)">
        <g transform={'translate(530 757) scale('+push+') translate(-530 -757)'}>
          <rect x="-50" y="160" width="1240" height="1090" fill="url(#wall)"/>
          <path d={'M'+(700-f*.35)+' 210h240L380 1110H140Z'} fill="#fff6e8" opacity=".15"/>
          <rect x="790" y="367" width="154" height="192" rx="19" fill="#ece4fc" stroke="#6b5694" strokeWidth="16"/>
          <path d="M868 415v97M820 463h96" stroke="#249896" strokeWidth="28"/>
          <g transform="translate(224 493)">
            <circle r="110" fill="#fff7db" stroke="#564888" strokeWidth="16"/>
            {list(12).map(i=><path key={i} d="M0-93v13" transform={'rotate('+i*30+')'} stroke={hair} strokeWidth="5"/>)}
            <path d="M-62 0H0V-69" stroke={hair} strokeWidth="10" fill="none" strokeLinecap="round"/>
            <path d="M0 11V-81" stroke="#ff8062" strokeWidth="4" transform={'rotate('+f*.2+')'}/>
          </g>
          <g transform="translate(158 989)">
            {[-40,-17,14,37].map((a,i)=><ellipse key={a} cy={-125-i%2*29} rx="37" ry={117+i*11}
              fill={i%2?'#368e84':'#35727a'} transform={'rotate('+(a+2*Math.sin(f/23+i))+')'}/>)}
            <path d="M-80-117H80L55 22H-55Z" fill="#f99b64"/>
          </g>
          <Staff {...s}/>
          <rect x="-42" y="996" width="1220" height="260" fill="#6a548d"/>
          <rect x="-42" y="996" width="1220" height="62" rx="18" fill="#ffd998"/>
          <path d="M711 1001H914M811 996V866" stroke="#413357" strokeWidth="36" strokeLinecap="round"/>
          <rect x="640" y="708" width="359" height="234" rx="23" fill="#372b58" stroke="#7c638f" strokeWidth="9"/>
          <path d="M810 794v64M778 826h64" stroke="#c3b6d6" strokeWidth="19" strokeLinecap="round"/>
          <g transform={'translate(324 964) rotate('+wiggle+')'}>
            <path d="M-104 33L-79-43H79L104 33Z" fill="#984053"/>
            <path d="M-102-24Q-94-90 0-81Q103-87 112-25L53-14L42-43H-45L-52-14Z" fill="#ff6c60"/>
            <rect x="-40" y="-18" width="80" height="36" rx="9" fill="#fec995"/>
          </g>
          {beat===1&&<g transform={'translate(220 584) scale('+enter(t+2)+')'}>
            {list(3).map(i=><circle key={i} r={104+(t+i*12)%36*3} stroke="white" strokeWidth="6" fill="none" opacity={1-(t+i*12)%36/36}/>)}
            <circle r="110" fill="#f45862"/>
            <g transform={'rotate('+wiggle+') scale(.67)'}><Handset tone="white"/></g>
          </g>}
          {beat===3&&<g transform={'translate('+(90-291*(1-ease(t,-12,29)))+' 861)'}>
            <path d="M-215 365Q-220 94-42 85Q182 65 241 374Z" fill="#423568"/>
            <rect x="-55" y="7" width="131" height="111" rx="40" fill="#be7557"/>
            <ellipse rx="138" ry="148" cy="-67" fill="#f0a576"/>
            <path d="M-132 29Q-249-171-74-225Q94-270 152-147Q96-111 54-109Q30 49-132 29" fill={hair}/>
            <circle cx="57" cy="-24" r="31" fill="#f0a576"/>
          </g>}
        </g>
        {beat===2&&<rect width="1080" height="1250" fill="#191235" opacity={.72*ease(t,-6,10)}/>}
      </g>
    </svg>
    {beat===2&&<At x={531} y={720}><Pop t={t+2} style={{opacity:1-ease(t,110,120)}}>
      <DemoPhone t={t} token={15+Math.floor(t/40)} tone={accent}/>
    </Pop></At>}
  </AbsoluteFill>;
}
