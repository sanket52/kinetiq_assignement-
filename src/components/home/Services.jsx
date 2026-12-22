import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function Services(){return <section id="services" className="section services-section"><div className="container"><Reveal><SectionHead kicker="Care that fits real life" title={<>Find your way <em>forward.</em></>} desc="Every recovery has its own rhythm. Start with the kind of support you need."/></Reveal><div className="service-grid">{services.map((s,i)=><Reveal key={s.title} delay={i*.055}><article className="service-card"><div className="service-top"><span className="service-icon"><s.icon size={21}/></span><span className="service-num">{s.tag}</span></div><h3>{s.title}</h3><p>{s.desc}</p><Link className="card-link" to="/contact" aria-label={`Ask us about ${s.title}`}>Let’s talk <ArrowUpRight size={16}/></Link><div className="card-orb"/></article></Reveal>)}</div></div></section>}
export { Services };
