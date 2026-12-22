import { Activity, ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';

export default function ContactInfo() {
  return <div className="contact-details">
    <a href="tel:+910000000000"><span><Phone size={18}/></span><div>Give us a call<small>+91 00000 00000 · placeholder</small></div><ArrowUpRight size={16}/></a>
    <a href="mailto:hello@kinetiq.example"><span><Activity size={18}/></span><div>Send a note<small>hello@kinetiq.example · placeholder</small></div><ArrowUpRight size={16}/></a>
    <div className="contact-static"><span><Clock3 size={18}/></span><div>When we’re here<small>Mon–Sat, 9:00 am–6:00 pm · sample hours</small></div></div>
    <div className="contact-static"><span><MapPin size={18}/></span><div>Come say hello<small>Clinic address to be added</small></div></div>
  </div>;
}
