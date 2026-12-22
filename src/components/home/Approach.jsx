import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function Approach(){return <section className="section approach-section"><div className="container approach-layout"><Reveal><SectionHead kicker="A path, together" title={<>Care that moves <em>with you.</em></>} desc="No guesswork, no one-size-fits-all. Just thoughtful care that evolves as you do."/><Button>Let’s talk about your goals</Button></Reveal><div className="steps">{approach.map((s,i)=><Reveal key={s[0]} delay={i*.08}><div className="step"><div className="step-count">{s[0]}</div><div className="step-copy"><h3>{s[1]}</h3><p>{s[2]}</p></div><ArrowUpRight className="step-arrow" size={18}/></div></Reveal>)}</div></div><div className="approach-blob"/></section>}
export { Approach };
