import { motion } from 'framer-motion';
import { HeartPulse, Sparkles } from 'lucide-react';
import { Reveal } from '../animations/Reveal.jsx';

export default function MissionVision() {
  return <section className="mission-section"><div className="container mission-grid">
    <Reveal><article className="mission-card mission-dark"><span className="mission-label">01 / OUR MISSION</span><HeartPulse size={24}/><h2>Help people move with more ease, confidence and possibility.</h2><p>With attentive care, clear guidance and movement that meets you where you are.</p></article></Reveal>
    <Reveal delay={.1}><article className="mission-card mission-mint"><span className="mission-label">02 / OUR VISION</span><Sparkles size={24}/><h2>A world where everyone feels at home in their own movement.</h2><p>Small, steady progress can change what feels possible. We’re here for that.</p></article></Reveal>
  </div></section>;
}
