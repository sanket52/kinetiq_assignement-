import { images } from '../data/site.js';
import { Reveal } from '../components/animations/Reveal.jsx';
import AboutHero from '../components/about/AboutHero.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import ContactInfo from '../components/contact/ContactInfo.jsx';
import LocationSection from '../components/contact/LocationSection.jsx';
import { CTA as AppointmentCTA } from '../components/home/AppointmentCTA.jsx';

export default function Contact() {
  return <><AboutHero label="Let’s talk" title={<>A good next step<br/><em>starts here.</em></>} desc="Whether you have a question or you’re ready to begin, we’d love to hear from you." img={images.room} tag="We’re here to listen"/><section className="section contact-section"><div className="container contact-layout"><Reveal><div className="eyebrow"><span className="eyebrow-line"/>Get in touch</div><h2>Let’s find a way <em>forward.</em></h2><p className="contact-intro">Tell us a little about what’s going on. We’ll be in touch to help you figure out what comes next.</p><ContactInfo/><p className="placeholder-note"><span className="note-dot"/>Contact details are placeholders; replace with verified clinic information.</p></Reveal><Reveal><ContactForm/></Reveal></div></section><LocationSection/><AppointmentCTA/></>;
}
