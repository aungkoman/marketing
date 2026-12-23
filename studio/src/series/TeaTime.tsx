import {AbsoluteFill} from 'remotion';
import {At,DemoPhone,Pop,ease,list,type Shot} from './shared';

const shade='#321e30';
function Window({f}:{f:number}){
  const drift=30*Math.sin(f/133);
  return <>
    <defs>
      <linearGradient id="sunrise" x2="0" y2="1">
        <stop stopColor="#6e435e"/><stop offset=".41" stopColor="#f18b6d"/>
        <stop offset=".74" stopColor="#ffdb91"/><stop offset="1" stopColor="#f68b53"/>
      </linearGradient>
      <radialGradient id="haze">
        <stop stopColor="#fffadb" stopOpacity=".87"/><stop offset="1" stopColor="#ffb64d" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="wood" x2="0" y2="1">
        <stop stopColor="#bc6352"/><stop offset="1" stopColor="#5b2f3e"/>
      </linearGradient>
      <linearGradient id="porcelain" x2="1" y2=".3">
        <stop stopColor="#d78346"/><stop offset=".62" stopColor="#ffcd7f"/><stop offset="1" stopColor="#fff9cf"/>
      </linearGradient>
      <clipPath id="arch"><path d="M80 1082V714A452 388 0 0 1 984 714V1082Z"/></clipPath>
    </defs>
    <path d="M80 1082V714A452 388 0 0 1 984 714V1082" stroke="#78444a" strokeWidth="28" fill="none"/>
    <g clipPath="url(#arch)">
      <rect x="31" y="240" width="1030" height="870" fill="url(#sunrise)"/>
      <g transform={'translate('+(504+drift)+' '+(647-f*.21)+')'}>
        <circle r="397" fill="url(#haze)"/><circle r="103" fill="#fff5b7"/>
      </g>
      <g fill="#ffe6af" opacity=".56" transform={'translate('+(-f*.32)+' 0)'}>
        <path d="M178 557Q310 522 388 537Q501 550 557 556Z"/>
        <path d="M712 477Q817 436 898 453L1119 477Z"/>
      </g>
      <g transform={'translate('+drift+' 0)'}>
        <path d="M-70 763Q170 487 450 727Q579 770 738 654Q975 508 1169 650V1067H0" fill="#cd6b58"/>
        <path d="M-91 769Q302 646 577 811Q773 849 1120 620V1070H-91Z" fill="#9d4a50"/>
      </g>
      <g fill="#6f384e" transform={'translate('+drift*1.9+' 0)'}>
        {list(19).map(i=><path key={i} transform={'translate('+(i*68-137)+' '+(804+43*Math.sin(i*7.3))+')'} d="M-38 0L0-32L38 0V234H-38Z"/>)}
        <path d="M510 834L519 811H531L537 790Q571 782 572 731L580 720L590 669L601 720L611 731Q612 782 644 790L651 811H668L679 834Z"/>
      </g>
      {[0,1,2].map(i=><path key={i} d="M-23 3Q-12-8 0 3Q7-9 24-6" fill="none" stroke="#743343" strokeWidth="4"
        transform={'translate('+(99+f*1.85+i*53)+' '+(445+24*Math.sin(f/33+i)+i*13)+') scale(1 '+(.54+.46*Math.sin(f*.29+i))+')'}/>)}
      <path d="M281 305V1055M784 305V1055M55 907H989" fill="none" stroke="#5d3042" strokeWidth="23"/>
      <path d="M102 309L229 311Q206 464 188 603Q135 834 150 1077H51Z" fill="#7e3c4b"/>
    </g>
    <path d="M80 1082V714A452 388 0 0 1 984 714V1082" stroke="#ffb96e" strokeWidth="5" fill="none"/>
    <g transform={'translate(979 380) rotate('+3*Math.sin(f/22)+')'}>
      <path d="M83-92Q-83 65-77 247" stroke={shade} fill="none" strokeWidth="10"/>
      {list(7).map(i=><ellipse key={i} rx="22" ry="57" fill={shade} transform={'translate('+(28-23*i+(i%2?25:-33))+' '+i*40+') rotate('+(i%2?16:66)+')'}/>)}
    </g>
  </>;
}

function Portrait({mom,f,beat,t}:{mom:boolean}&Shot){
  const lock=mom?'#766077':'#362034';
  const light=mom?'#cf9c8a':'#683044';
  const tilt=(mom?5:0)+Math.sin(f/17)*2+(beat===0&&mom?-9*ease(t,28,67):0)+(beat===3?7*ease(t,5,56):0);
  return <g transform={mom?'translate(266 710)':'translate(797 693) scale(-1 1)'}>
    <path d="M-176 392Q-165 187-62 150L49 147Q125 165 149 392Z" fill={mom?'#934658':'#27535a'}/>
    <path d="M-72 78H30L49 158L10 206L-72 153Z" fill="#ae5356"/>
    <path d="M-76 151Q-56 187 12 212L50 157L88 173L20 284Q-92 243-116 184Z" fill={mom?'#ef9570':'#78aca0'}/>
    <path d="M-37 212Q-36 251 21 287L79 208" stroke="#f9bb73" strokeWidth="5" fill="none"/>
    <circle cx="21" cy="287" r="10" fill="#ffe28c"/>
    <g transform={'rotate('+tilt+' 0 105)'}>
      {!mom&&<path d="M-55-163Q-163-150-174 25Q-171 152-229 293Q-93 310-63 200L7-9Z" fill={lock}/>}
      <path d="M-104-23Q-136-163 0-166Q91-166 105-60L107-29L131 9Q135 20 106 26L100 65Q99 111 47 107L-24 86L-90 25Z" fill="#de785f"/>
      <path d="M95-88L107-29L131 9Q135 20 106 26L100 65Q99 109 48 106" stroke="#ffcc7d" strokeWidth="8" fill="none"/>
      <circle cx={mom?-105:-74} cy={mom?-120:-133} r={mom?72:63} fill={lock}/>
      <path d="M-68 91Q-170 59-157-87Q-126-212-7-200Q89-192 112-80Q61-82 23-117Q15-51-39-21Z" fill={lock}/>
      <path d="M-119-96Q-85-187-5-180Q70-165 86-103" fill="none" stroke={light} strokeWidth="13" strokeLinecap="round"/>
      <path d="M-109-134Q-13-232 86-129" fill="none" stroke="#ffd690" strokeWidth="5" opacity=".75"/>
      <ellipse cx="-40" cy="4" rx="27" ry="34" fill="#ce665b"/>
      <circle cx="-36" cy="31" r="12" fill="#ffe594"/>
      <path d="M41-55Q63-68 79-56" stroke={shade} strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d={beat===3||f%92<5?'M49-20Q63-36 80-20':'M52-20L73-24'} stroke={shade} fill="none" strokeWidth="7" strokeLinecap="round"/>
      {beat!==3&&f%92>=5&&<ellipse cx="71" cy="-18" rx="6" ry="11" fill={shade}/>}
      <path d={'M65 44Q79 64 100 50Q84 '+(57+((mom&&beat===0)||(!mom&&beat===2)?6*Math.sin(t*.55):0))+' 65 44'} stroke="#782c40" fill="#782c40" strokeWidth="5" strokeLinecap="round"/>
      {mom&&<g stroke="#5d3447" strokeWidth="6" fill="none">
        <circle cx="70" cy="-12" r="38"/><path d="M34-22L-37-10"/>
      </g>}
    </g>
  </g>;
}

function Cup({x,y,f,scale,flip=false}:{x:number;y:number;f:number;scale:number;flip?:boolean}){
  return <g transform={'translate('+x+' '+y+') scale('+(flip?-scale:scale)+' '+scale+')'}>
    <ellipse cy="10" rx="118" ry="20" fill="#492339" opacity=".5"/>
    <ellipse rx="112" ry="18" fill="#ffeca9"/>
    <path d="M-75-77C-146-99-137-17-51-23" stroke="#f1a251" strokeWidth="17" fill="none"/>
    <path d="M-85-91Q-78 4-29 5H30Q79 4 85-91Z" fill="url(#porcelain)"/>
    <ellipse cy="-91" rx="82" ry="13" fill="#833934" stroke="#fff4c2" strokeWidth="6"/>
    <path d="M-73-63Q11-45 74-63" fill="none" stroke="#b95645" strokeWidth="8"/>
    {list(3).map(i=>{
      const w=14*Math.sin(f/15+i);
      return <path key={i} d={'M0 0Q'+w+'-18 0-41T0-92'} transform={'translate('+(i-1)*35+' '+(-116+i*3+9*Math.sin(f/12+i))+')'}
        fill="none" stroke="#fff1c5" strokeLinecap="round" strokeWidth="7" opacity={.44+.35*Math.cos(i+f/11)}/>;
    })}
  </g>;
}

export function TeaTime(s:Shot){
  const {f,beat,t,accent}=s;
  const close=beat===2;
  const dolly=1+.1*(1-ease(t,-20,145));
  const zoom=1+.06*ease(f,0,102)+.08*(1-ease(f,330,478));
  return <AbsoluteFill style={{background:'radial-gradient(ellipse 80% 46% at 50% 39%, #9b4944 0%,#462537 68%,#291926 100%)'}}>
    <svg width="1080" height="1920">
      <g transform={'translate(535 738) scale('+(close?1.21+.06*(dolly-1):zoom)+') translate(-535 -738)'}>
        <Window f={f}/>
        {!close&&<><Portrait {...s} mom/><Portrait {...s} mom={false}/></>}
      </g>
      <path d={close?'M0 892Q508 842 1080 892V1162H0Z':'M0 1064Q520 1024 1080 1064V1162H0Z'} fill="url(#wood)"/>
      <rect y="1153" width="1080" height="30" fill="#331e2c"/>
      {close?<>
        <Cup x={540-201*dolly} y={990} scale={1.64*dolly} f={f}/>
        <Cup x={540+201*dolly} y={1015} scale={1.69*dolly} f={f+36} flip/>
      </>:<>
        <Cup x={408} y={1074} scale={.78} f={f}/>
        <Cup x={648} y={1074} scale={.78} f={f+34} flip/>
      </>}
      {list(23).map(i=><circle key={i} cx={95+i*379%890+19*Math.sin(i+f/38)} cy={319+(930+i*149-f*1.06)%796} r={1+i%5}
        opacity={.29+.26*Math.cos(f/27+i)} fill="#ffde78"/>)}
      {beat===1&&<rect width="1080" height="1920" fill="#261824" opacity={.51*(ease(t,-3,13)-ease(t,105,121))}/>}
    </svg>
    {beat===1&&<At x={528} y={720}><Pop t={t+1} style={{opacity:1-ease(t,108,120)}}>
      <DemoPhone t={t} token={11} tone={accent}/>
    </Pop></At>}
  </AbsoluteFill>;
}
