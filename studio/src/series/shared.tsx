import {Easing, interpolate, spring} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';

export type Shot = {f:number; beat:number; t:number; accent:string};
export const list = (n:number) => Array.from({length:n}, (_,i)=>i);
export const enter = (t:number, offset=0) => spring({frame:t-offset, fps:30, config:{damping:16,stiffness:135}});
export const ease = (t:number,a:number,b:number) => interpolate(t,[a,b],[0,1],{
  extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic),
});
export const digits = (n:number) => n.toLocaleString('en-US',{maximumFractionDigits:2});
export const mm = (n:number) => digits(n).replace(/\d/g,d=>'၀၁၂၃၄၅၆၇၈၉'[Number(d)]);
export const sans:CSSProperties = {fontFamily:'"Noto Sans Myanmar",sans-serif',fontWeight:700};
export const numberFace:CSSProperties = {fontFamily:'Arial, sans-serif',fontWeight:900,fontVariantNumeric:'tabular-nums'};
export function Pop({t,delay=0,children,style}:{t:number;delay?:number;children:ReactNode;style?:CSSProperties}){
  const a=enter(t,delay);
  return <div style={{opacity:Math.min(1,a),transform:'translateY('+(1-a)*58+'px) scale('+(0.89+a*.11)+')',...style}}>
    {children}
  </div>;
}
export function DemoPhone({t,token,tone='#a3ffe3'}:{t:number;token:number;tone?:string}){
  const p=enter(t%40);
  return <div style={{width:470,height:746,boxSizing:'border-box',borderRadius:76,background:'#111e2c',
    boxShadow:'0 0 0 4px #8dabb7,0 30px 64px #080e2255',border:'11px solid #080f19',padding:'13px 22px 20px',
    color:'white',textAlign:'center'}}>
    <div style={{height:22,width:116,background:'#030911',borderRadius:20,margin:'0 auto 20px'}}/>
    <div style={{fontSize:36}}>Dr. Token</div>
    <div style={{margin:'16px 0',color:tone,fontSize:31}}>● ဆရာဝန် ရောက်ပါပြီ</div>
    <div style={{background:tone,color:'#0c2631',borderRadius:40,padding:'32px 0'}}>
      <div style={{fontSize:36}}>လက်ရှိတိုကင်</div>
      <div style={{...numberFace,fontSize:183,lineHeight:1.27,transform:'scale('+(0.86+0.14*p)+')'}}>{token}</div>
    </div>
    <div style={{fontSize:25,letterSpacing:5,marginTop:29,opacity:0.8}}>DEMO</div>
  </div>;
}
export const At = ({x=540,y,children,style}:{x?:number;y:number;children:ReactNode;style?:CSSProperties})=>
  <div style={{position:'absolute',top:y,left:x,transform:'translate(-50%,-50%)',...style}}>{children}</div>;
