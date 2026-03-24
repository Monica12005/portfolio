import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Hero from './components/Hero';
import HorizontalScroll from './components/HorizontalScroll';
import StackingCards from './components/StackingCards';

import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  // No global transition logic needed as per request for static EndSection


  return (
    <div className="App">
      <div className="main-content-wrapper">
        <Hero />
        <HorizontalScroll />
        <StackingCards />
      </div>
      <Footer />
    </div>
  );
}

export default App;
