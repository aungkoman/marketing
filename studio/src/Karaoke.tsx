import {Easing, interpolate} from 'remotion';

const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
export function Karaoke({frame, lines, color, size=66, top=1240, phraseFrames=60}:{frame:number;lines:string[];color:string;size?:number;top?:number;phraseFrames?:number}) {
  return <div style={{position:'absolute',width:'100%',top,fontSize:size,lineHeight:1.95}}>
    {lines.map((line,i)=>{
      const age=(frame-phraseFrames*i)*60/phraseFrames;
      const pop=interpolate(age,[0,10,18],[0.94,1.045,1],{...clamp,easing:Easing.out(Easing.cubic)});
      const width=interpolate(age,[0,49],[0,100],clamp);
      const lift=interpolate(age,[0,12],[11,0],{...clamp,easing:Easing.out(Easing.cubic)});
      // Clip a second, fully shaped copy. Never split a Burmese glyph cluster.
      return <div key={i} style={{opacity:age < 0 ? 0.68 : 1}}>
        <span style={{display:'inline-block',position:'relative',whiteSpace:'nowrap',
          transform:'translateY('+lift+'px) scale('+pop+')'}}>
          {line}
          <span aria-hidden style={{position:'absolute',inset:0,color,
            clipPath:'inset(0 '+(100-width)+'% 0 0)'}}>{line}</span>
        </span>
      </div>;
    })}
  </div>;
}
