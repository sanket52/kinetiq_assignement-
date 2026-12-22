import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function WhyUs(){const items=[['Care shaped around you','Your goals, comfort and day-to-day life lead the plan.',HeartPulse],['A team in your corner','Clear guidance and encouragement at every stage.',ShieldCheck],['Space to move forward','A welcoming setting for focused, purposeful practice.',Sparkles],['Progress you can feel','Small milestones help make your progress visible.',Activity]];return <section className="section why-section"><div className="container why-layout"><Reveal><SectionHead kicker="The KINETIQ feeling" title={<>Support that <em>shows up.</em></>} desc="Good care is more than a treatment. It’s how you feel through the whole process."/><div className="why-aside"><span className="why-aside-mark">K.</span><p>Because the way you feel while getting better matters, too.</p></div></Reveal><div className="why-list">{items.map(([title,desc,Icon],i)=><Reveal key={title} delay={i*.06}><div className="why-item"><span className="why-icon"><Icon size={19}/></span><div><h3>{title}</h3><p>{desc}</p></div><span className="why-item-num">0{i+1}</span></div></Reveal>)}</div></div></section>}
export { WhyUs };
