import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function PageHero({label,title,desc,img,tag}){return <section className="page-hero"><div className="container page-hero-inner"><Reveal><div className="eyebrow"><span className="eyebrow-line"/>{label}</div><h1>{title}</h1><p>{desc}</p></Reveal><Reveal className="page-hero-image" delay={.1}><img src={img} alt={tag} fetchPriority="high"/><span>{tag}</span></Reveal></div><div className="page-hero-bottom container"><span>KINETIQ / {label.toUpperCase()}</span><ArrowDownRight size={16}/></div></section>}
export { PageHero };
export default PageHero;
