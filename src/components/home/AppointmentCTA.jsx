import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bone, Check, ChevronLeft, ChevronRight, Clock3, Dumbbell, HeartPulse, MapPin, MoveUpRight, Phone, Quote, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { photo, images, services, approach } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { Button } from '../common/Button.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';
function CTA(){return <section className="cta-wrap"><div className="container"><div className="cta"><div className="cta-ring cta-ring-one"/><div className="cta-ring cta-ring-two"/><div className="cta-content"><span className="cta-kicker"><span/>YOUR NEXT CHAPTER STARTS HERE</span><h2>Your recovery journey<br/><em>starts today.</em></h2><p>Take the first step toward better movement and a healthier lifestyle.</p><Button light>Book your appointment</Button></div><div className="cta-symbol"><Activity size={58}/></div></div></div></section>}
function Home(){return <><Hero/><Intro/><Services/><Approach/><Experts/><WhyUs/><Facilities/><Testimonials/><CTA/></>}
export { CTA };
