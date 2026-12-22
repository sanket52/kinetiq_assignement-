import { ArrowUpRight, MapPin } from 'lucide-react';

export default function LocationSection() {
  return <section className="map-section"><div className="container"><div className="map-card"><div className="map-gridlines"/><div className="map-content"><span className="map-kicker"><MapPin size={15}/> FIND YOUR WAY</span><h2>We’ll meet you<br/><em>where you are.</em></h2><p>Add your clinic address and a map link when your location is ready.</p><a href="https://maps.google.com" target="_blank" rel="noreferrer">Open Google Maps <ArrowUpRight size={16}/></a></div><div className="map-pin"><div><MapPin size={26}/></div><span>KINETIQ<br/><small>YOUR CLINIC HERE</small></span></div><span className="map-disclaimer">LOCATION MAP PLACEHOLDER</span></div></div></section>;
}
