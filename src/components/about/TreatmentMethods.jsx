import { Activity, Check } from 'lucide-react';
import { images } from '../../data/site.js';
import { Reveal } from '../animations/Reveal.jsx';
import { SectionHead } from '../common/SectionHeading.jsx';

export default function TreatmentMethods() {
  const methods = [['Hands-on treatment','Supportive manual techniques, guided by your comfort and goals.'],['Movement & exercise','Purposeful practice to rebuild strength, mobility and confidence.'],['Education & habits','Useful tools that help your progress carry into everyday life.']];
  return <section className="section about-method"><div className="container about-method-grid">
    <Reveal className="method-visual"><img src={images.exercise} alt="Movement practice in a bright studio" loading="lazy"/><div className="method-badge"><Activity size={22}/><span>Movement is<br/>a practice.</span></div></Reveal>
    <Reveal><SectionHead kicker="Our approach to recovery" title={<>Evidence informed.<br/><em>Always human.</em></>} desc="We bring clinical thinking and curiosity to every session."/>{methods.map(([title,desc],i)=><div className="method-row" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div><Check size={16}/></div>)}</Reveal>
  </div></section>;
}
