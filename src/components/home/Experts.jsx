import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function Experts(){return <section className="section experts-section"><div className="container"><div className="expert-head"><Reveal><SectionHead kicker="People in your corner" title={<>Meet your <em>care team.</em></>} desc="A good recovery is a team effort. Here are the people who’ll walk alongside you."/></Reveal><Reveal><p className="placeholder-note"><span className="note-dot"/> Sample profiles — replace with verified clinic team details.</p></Reveal></div><div className="expert-grid">{[['Alex Morgan','Physiotherapist · sample profile','Sports & movement','photo-1535713875002-d1d0cf377fde'],['Samira Patel','Physiotherapist · sample profile','Mobility & recovery','photo-1580489944761-15a19d654956']].map((p,i)=><Reveal key={p[0]} delay={i*.1}><article className="expert-card"><div className="expert-photo"><img src={photo(p[3],800)} alt={`Sample profile portrait for ${p[0]}`} loading="lazy"/><span className="expert-index">0{i+1} / TEAM</span></div><div className="expert-info"><div><h3>{p[0]}</h3><p>{p[1]}</p></div><span className="specialty-pill">{p[2]}</span></div></article></Reveal>)}</div></div></section>}
export { Experts };
