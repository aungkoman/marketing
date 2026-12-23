import {AbsoluteFill} from 'remotion';
import qr from 'qrcode-generator';
import {At,DemoPhone,Pop,ease,enter,list,type Shot} from './shared';

// This public demo carries no clinic identifier or token.
const link=qr(0,'M');
link.addData('https://www.drtoken.live/');
link.make();
const modules=link.getModuleCount();
let cells='';
for(let y=0;y<modules;y++)for(let x=0;x<modules;x++){
  if(link.isDark(y,x))cells+='M'+x+' '+y+'h1v1h-1z';
}

function Booklet({t}:Shot){
  return <At x={526} y={729}>
    <Pop t={t+3} style={{opacity:1-ease(t,111,120)}}>
      <div style={{width:641,height:741,background:'#156677',borderRadius:52,position:'relative',
        boxShadow:'0 40px 80px #030e23ad',transform:'rotate('+(-6+6*ease(t,-2,22))+'deg)'}}>
        <div style={{position:'absolute',left:21,top:-19,right:0,bottom:18,background:'#8ecac5',borderRadius:41}}/>
        <div style={{position:'absolute',left:28,top:-35,right:0,bottom:30,background:'#fffdf2',borderRadius:38,color:'#102339'}}>
          <div style={{fontSize:43,letterSpacing:1,marginTop:31}}>Dr. Token</div>
          <div style={{position:'relative',width:518,height:518,margin:'0 auto'}}>
            <svg width="518" height="518" viewBox={'-4 -4 '+(modules+8)+' '+(modules+8)} shapeRendering="crispEdges">
              <rect x="-4" y="-4" width={modules+8} height={modules+8} fill="white"/>
              <path d={cells} fill="#081827"/>
            </svg>
            <div style={{position:'absolute',height:6,borderRadius:6,left:15,right:15,top:10+490*ease(t,10,64),
              background:'#11c9b3',boxShadow:'0 2px 22px #00c4cd',opacity:1-ease(t,59,69)}}/>
          </div>
          <div style={{fontSize:32,color:'#116762',marginTop:12}}>DEMO · www.drtoken.live</div>
          {list(7).map(i=><div key={i} style={{position:'absolute',left:-55,top:69+94*i,width:83,height:19,borderRadius:18,
            boxShadow:'0 5px 0 #0d4354',background:'#97d8e9'}}/>)}
        </div>
      </div>
    </Pop>
  </At>;
}

function City({f,beat,t}:Shot){
  const lift=beat===3?ease(t,-8,65):0;
  const pan=beat===0?ease(t,-33,156):1;
  return <svg width="1080" height="1920">
    <defs>
      <linearGradient id="night" x2="0" y2="1">
        <stop stopColor="#0c1636"/><stop offset=".33" stopColor="#34538b"/>
        <stop offset=".43" stopColor="#ff8a78"/><stop offset=".57" stopColor="#193451"/>
        <stop offset=".65" stopColor="#0a1c37"/>
      </linearGradient>
      <radialGradient id="glow"><stop stopColor="#86efff" stopOpacity=".6"/><stop offset="1" stopColor="#36a4ff" stopOpacity="0"/></radialGradient>
      <linearGradient id="asphalt" x2="0" y2="1">
        <stop stopColor="#446689"/><stop offset=".45" stopColor="#223951"/><stop offset="1" stopColor="#0a1c37"/>
      </linearGradient>
      <linearGradient id="lightCone" x2="0" y2="1">
        <stop stopColor="#ffedbe" stopOpacity=".48"/><stop offset="1" stopColor="#ffda89" stopOpacity="0"/>
      </linearGradient>
      <pattern id="rooms" patternUnits="userSpaceOnUse" width="76" height="112">
        <path d="M6 11h19v25H6ZM43 11h19v25H43ZM6 65h19v25H6ZM43 65h19v25H43Z" fill="#90bfdb" opacity=".21"/>
        <path d="M6 11h19v25H6ZM43 65h19v25H43Z" fill="#ffc385" opacity=".72"/>
      </pattern>
    </defs>
    <rect width="1080" height="1920" fill="url(#night)"/>
    {list(62).map(i=><circle key={i} cx={(47+457*i)%1080} cy={65+(i*157)%599} r={1+i%3} fill="#fffdea" opacity={.54+.46*Math.sin(i+f/26)}/>)}
    <g transform={'translate('+(767+f*.16)+' 378)'}>
      <circle r="171" fill="url(#glow)"/><path d="M53 13A57 57 0 1 1-13-55A52 52 0 0 0 53 13" fill="#fff6cc"/>
    </g>
    <g transform={'translate(534 858) scale('+(1+.06*pan+.29*lift)+') translate(-534 -858)'}>
      {[0,1].map(layer=><g key={layer} transform={'translate('+(-pan*(layer+1)*16)+' 0)'}>
        {list(14).map(i=>{
          const x=i*113-170;
          const h=96+Math.abs(527-x)*.40+((i*257+layer*91)%177)-layer*76;
          return <g key={i} transform={'translate('+x+' '+(860-h)+')'}>
            <rect width="126" height={h+10} fill={layer?'#172751':'#454377'}/>
            <rect x="12" y="9" width="98" height={h-37} fill="url(#rooms)" opacity={layer?.93:.51}/>
            {i%2===layer&&<path d="M20 0V-18H94V0M38-19V-61" fill="#283864" stroke="#283864" strokeWidth="7"/>}
          </g>;
        })}
      </g>)}
      <g transform="translate(530 862)">
        <rect x="-195" y="-135" width="390" height="136" rx="10" fill="#4b9baf"/>
        <rect x="-205" y="-144" width="410" height="21" rx="5" fill="#adffff"/>
        {[-1,1].map(i=><g key={i} transform={'translate('+i*144+' -79)'}>
          <rect x="-32" width="64" height="49" fill="#ffca84"/>
          <path d="M0 0V49" stroke="#398396" strokeWidth="7"/>
        </g>)}
        <rect x="-89" y="-231" width="178" height="233" rx="9" fill="#a7ece6"/>
        <rect x="-98" y="-243" width="196" height="16" rx="4" fill="#fff8dd"/>
        <rect x="-53" y="-93" width="106" height="97" fill="#225274"/>
        <rect x="-66" y="-107" width="132" height="18" fill="#11a4b2"/>
        <rect x="-42" y="-85" width="84" height="83" fill="#ffd380"/>
        <path d="M0-89V0" stroke="#225274" strokeWidth="7"/>
        <circle cy="-165" r="46" fill="#066c79"/>
        <path d="M0-189V-141M-24-165H24" stroke="#adffe7" strokeWidth="17" strokeLinecap="round"/>
      </g>
    </g>
    <rect y="861" width="1080" height="384" fill="url(#asphalt)"/>
    {[-1,1].map(dir=><g key={dir} transform={'translate(530 861) scale('+dir+' 1)'}>
      <path d="M142 0L631 212V0Z" fill="#357294"/>
      <path d="M142 0L653 224" stroke="#80ecff" strokeWidth="8"/>
      {list(4).map(i=>{
        const p=((i+f/103)%4)/4;
        const depth=.13+.89*p*p;
        return <g key={i} transform={'translate('+(120+depth*557)+' '+(202*depth)+') scale('+depth+')'}>
          <path d="M-240-466L-3-466L201 9H-600Z" fill="url(#lightCone)"/>
          <path d="M0 0V-435Q0-481-56-481H-155" stroke="#10243d" strokeWidth="19" fill="none"/>
          <path d="M-91-471H-202" stroke="#fff3bd" strokeWidth="18" strokeLinecap="round"/>
          <path d="M-9-393V-42" stroke="#e9c985" strokeWidth="4"/>
        </g>;
      })}
    </g>)}
    {list(5).map(i=>{
      const v=((i+f/29)%5)/5, z=.03+.97*v*v;
      return <rect key={i} x={530-16*z} y={868+321*z} width={32*z} height={105*z*z} opacity={1-ease(z,.6,1)} fill="#ffd187"/>;
    })}
    {(beat===1||beat===2)&&<rect width="1080" height="1920" fill="#060e26" opacity=".62"/>}
    {(beat===0||beat===3)&&<g transform={'translate(530 '+(418+11*Math.sin(t/18)-48*lift)+') scale('+(.84+.16*enter(t+5))+')'}>
      <circle r="209" fill="url(#glow)"/>
      <path d="M0 156C-32 105-112 45-112-17A112 112 0 1 1 112-17C112 45 32 105 0 156Z" fill={beat?'#81ffe5':'#ffbd77'}/>
      <circle cy="-17" r="75" fill="#10243e"/>
      {beat===0?<path d="M0-58V24M-41-17H41" stroke="#ffdc91" strokeWidth="25" strokeLinecap="round"/>:
        <path d="M-41-15L-11 14L42-45" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1-ease(t,4,28)} stroke="#81ffe5"
          fill="none" strokeWidth="19" strokeLinejoin="round" strokeLinecap="round"/>}
    </g>}
  </svg>;
}

export function BeforeYouGo(s:Shot){
  const {beat,t,accent}=s;
  return <AbsoluteFill>
    <City {...s}/>
    {beat===1&&<Booklet {...s}/>}
    {beat===2&&<At x={528} y={731}><Pop t={t+2} style={{opacity:1-ease(t,110,120)}}>
      <DemoPhone t={t} token={30+Math.floor(t/40)} tone={accent}/>
    </Pop></At>}
    {beat===3&&<At x={530} y={1058}><Pop t={t} delay={8} style={{background:'#0b213de8',border:'3px solid #82f0e9',
      borderRadius:77,width:540,fontSize:58,color:'#c2fffc',padding:'14px 0'}}>Dr. Token</Pop></At>}
  </AbsoluteFill>;
}
