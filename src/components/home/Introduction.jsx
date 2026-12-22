import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function Intro(){return <section className="section intro-section"><div className="container intro-grid"><Reveal className="intro-visual"><img src={images.intro} alt="A person practising a calm mobility stretch" loading="lazy"/><div className="image-stamp"><span>MOVE</span><span>WITH</span><span>INTENTION</span></div><div className="image-note"><Sparkles size={15}/> Small steps. Real momentum.</div></Reveal><Reveal className="intro-copy"><div className="eyebrow"><span className="eyebrow-line"/>A little about us</div><h2>Your journey to better movement <em>starts here.</em></h2><p>Getting back to yourself can take patience. We’re here to make the path feel clearer, with care that listens first and a plan shaped around what matters to you.</p><p>From the first conversation to the milestone that brings a smile, our focus stays on helping you feel capable in your own body.</p><Link className="under-link" to="/about">Get to know KINETIQ <ArrowRight size={16}/></Link><div className="intro-signoff"><div className="signoff-icon"><HeartPulse size={18}/></div><span>Thoughtful care. Meaningful progress.<small>Every body has a story. We’re here to help yours move forward.</small></span></div></Reveal></div></section>}
export { Intro };
