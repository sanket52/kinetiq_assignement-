import { Reveal } from '../animations/Reveal.jsx';

export default function OurStory() {
  return <section className="section about-story"><div className="container about-story-grid">
    <Reveal><div className="eyebrow"><span className="eyebrow-line"/>Our point of view</div><h2>Better movement opens <em>more possibilities.</em></h2></Reveal>
    <Reveal><p className="story-lead">KINETIQ is a physiotherapy and rehabilitation space built around one simple idea: your care should make sense for your life.</p><p>We make space for the whole story — what hurts, what you miss doing, and what getting better would look like to you. Then we work together on practical, considered steps to help you get there.</p><p className="editorial-note">Add your clinic’s real story, team and service details before launch.</p></Reveal>
  </div></section>;
}
