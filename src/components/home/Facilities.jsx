import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function Facilities(){const list=[['The movement studio',images.studio],['Room to rebuild strength',images.exercise],['A calm place to reset',images.room]];return <section className="section facility-section"><div className="container"><Reveal><SectionHead kicker="Room to feel at ease" title={<>A space for your <em>next chapter.</em></>} desc="Welcoming spaces help make it easier to show up, settle in and get moving."/></Reveal><div className="facility-grid">{list.map(([title,img],i)=><Reveal key={title} delay={i*.08}><article className={`facility-card facility-${i}`}><img src={img} alt={title} loading="lazy"/><span className="facility-overlay"/><span className="facility-label"><span>0{i+1} / SPACE</span><strong>{title}</strong></span><span className="facility-arrow"><ArrowUpRight size={18}/></span></article></Reveal>)}</div><p className="placeholder-note facility-note"><span className="note-dot"/> Reference imagery — replace with photos of your actual clinic facilities.</p></div></section>}
export { Facilities };
