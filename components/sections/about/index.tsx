import Footer from '../homepage/hero/footer';
import CoreValues from './core-values';
import Header from './header';
import OurIdeology from './our-ideology';
import OurJourney from './our-journey';
import WhatSetsUsApart from './what-sets-us-apart';

export default function About() {
  return (
    <>
      <div>
        <div className="mx-auto max-w-7xl px-4">
          <Header />
          <OurJourney />
          <OurIdeology />
        </div>
        <WhatSetsUsApart />
        <div className="bg-[#E5E6E1] px-4">
          <CoreValues />
        </div>
      </div>
    </>
  );
}
