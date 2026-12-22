import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { images, services } from '../data/site.js';
import { Reveal } from '../components/animations/Reveal.jsx';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import AboutHero from '../components/about/AboutHero.jsx';
import OurStory from '../components/about/OurStory.jsx';
import MissionVision from '../components/about/MissionVision.jsx';
import TreatmentMethods from '../components/about/TreatmentMethods.jsx';
import AboutExperts from '../components/about/AboutExperts.jsx';
import { CTA as AppointmentCTA } from '../components/home/AppointmentCTA.jsx';

function Specializations() {
  return <section className="specialty-section"><div className="container"><Reveal><SectionHeading kicker="Ways we can help" title={<>Support for all kinds <em>of movement.</em></>} desc="Explore a few areas where thoughtful physiotherapy can make a difference." align="center"/></Reveal><div className="specialty-chips">{services.map((service,i)=><Reveal key={service.title} delay={i*.04}><Link to="/contact" className="specialty-chip"><span>0{i+1}</span>{service.title}<ArrowUpRight size={16}/></Link></Reveal>)}</div></div></section>;
}

function PatientCare() {
  return <section className="section about-care"><div className="container care-layout"><Reveal><div className="eyebrow"><span className="eyebrow-line"/>The way we care</div><h2>You’re a person first.<br/><em>Always.</em></h2></Reveal><Reveal className="care-quote"><span>“</span><p>We’ll meet you with curiosity, explain the why behind the work, and celebrate the progress that matters to you — however big or small.</p><span className="care-sign">THE KINETIQ PROMISE</span></Reveal></div></section>;
}

export default function About() {
  return <><AboutHero label="A little about KINETIQ" title={<>Helping you move better, <em>every day.</em></>} desc="We believe feeling at home in your body changes everything. Our work starts with listening, and moves forward with you." img={images.clinic} tag="Care that sees the whole person"/><OurStory/><MissionVision/><TreatmentMethods/><Specializations/><PatientCare/><AboutExperts/><AppointmentCTA/></>;
}
