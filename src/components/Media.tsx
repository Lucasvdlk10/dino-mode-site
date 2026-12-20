import { useState } from 'react';
import { Icon } from './Icon';
export function Media({src,alt,width,height,className='',eager=false}:{src:string;alt:string;width:number;height:number;className?:string;eager?:boolean}) {const [failed,setFailed]=useState(false); return failed ? <div className={`media-fallback ${className}`} role="img" aria-label={`${alt} — mídia indisponível`}><Icon name="info"/><span>Mídia indisponível</span></div> : <img src={src} alt={alt} width={width} height={height} className={className} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)}/>;}
