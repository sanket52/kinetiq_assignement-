import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
export default function ScrollToTop(){const {pathname,hash}=useLocation();useEffect(()=>{if(hash){requestAnimationFrame(()=>document.querySelector(hash)?.scrollIntoView({behavior:'smooth'}))}else window.scrollTo({top:0,behavior:'auto'})},[pathname,hash]);return null}
