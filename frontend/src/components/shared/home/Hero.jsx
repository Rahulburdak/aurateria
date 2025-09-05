import React, { useEffect, useRef } from 'react';
import '../../css/hero.css';
import { handleScroll } from '../../utils/heroscroll';

const Hero = () => {
  const scroll_indicator_parent = useRef(null);
  const heading_ref = useRef(null);
  const para_ref = useRef(null);

  let currentHero = 1;
  let canScroll = true;
  let isFullyOnThirdHero = false;

  const touchStartY = useRef(0); 
  const touchDirection = useRef(null); 
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };
  
  const handleTouchMove = (e) => {
    const currentY = e.touches[0].clientY;
    const deltaY = touchStartY.current - currentY; 
  
    const simulatedEvent = {
      ...e,
      deltaY: deltaY,
      preventDefault: () => e.preventDefault()
    };
  
    heroScrollAnimation(simulatedEvent);
  };

  const heroScrollAnimation = (e) => {    
  
    if (currentHero === 3 && isFullyOnThirdHero && e.deltaY > 0) {
      return; 
    }
  
    if (!canScroll || (currentHero === 3 && !isFullyOnThirdHero && e.deltaY > 0)) {
      e.preventDefault();
      return;
    }
  
    const heroOne = document.querySelector('.hero-one');
    const heroTwo = document.querySelector('.hero-two');
    const heroThree = document.querySelector('.hero-three');
  
    const indicator_1 = scroll_indicator_parent.current.querySelector('.scroll-indicator-1');
    const indicator_2 = scroll_indicator_parent.current.querySelector('.scroll-indicator-2');
    const indicator_3 = scroll_indicator_parent.current.querySelector('.scroll-indicator-3');
    const scrollers = [indicator_1, indicator_2, indicator_3];
  
    const scrollDown = e.deltaY > 0;
    const scrollUp = e.deltaY < 0;
  
    if (scrollDown) {
      e.preventDefault();
  
      if (currentHero === 1) {
        heroTwo.style.setProperty('top', '0', 'important');
        handleScroll(scrollers, 2);
        currentHero = 2;
      } else if (currentHero === 2) {
        heroThree.style.setProperty('top', '0', 'important');
        handleScroll(scrollers, 3);
        currentHero = 3;
  
        canScroll = false;
  
        setTimeout(() => {
          isFullyOnThirdHero = true;
          canScroll = true;
        }, 1000);
        return;
      }
    } else if (scrollUp) {
      e.preventDefault();
  
      if (currentHero === 3) {
        heroThree.style.setProperty('top', '100%', 'important');
        handleScroll(scrollers, 2);
        currentHero = 2;
        isFullyOnThirdHero = false;
      } else if (currentHero === 2) {
        heroTwo.style.setProperty('top', '100%', 'important');
        handleScroll(scrollers, 1);
        currentHero = 1;
      }
    }
  
    // Lock scroll during animations
    canScroll = false;
    setTimeout(() => {
      canScroll = true;
    }, 1000);
  };

  const addHeadings = () => {
    let timer = localStorage.getItem('welcome')
    if(timer){
      timer = 0
    }
    else {
      timer = 4500
    }
    setTimeout(() => {
      if (para_ref.current && heading_ref.current) {
        para_ref.current.style.opacity = '1';
        heading_ref.current.style.opacity = '1';
      }
    }, timer);
  };
  
  
  useEffect(() => {
    addHeadings();
    const overlay = document.querySelector('.overlay');
  
    if (overlay) {
      overlay.addEventListener('wheel', heroScrollAnimation, { passive: false });
      overlay.addEventListener('touchstart', handleTouchStart, { passive: false });
      overlay.addEventListener('touchmove', handleTouchMove, { passive: false });
    }
  
    return () => {
      if (overlay) {
        overlay.removeEventListener('wheel', heroScrollAnimation);
        overlay.removeEventListener('touchstart', handleTouchStart);
        overlay.removeEventListener('touchmove', handleTouchMove);
      }
    };
  }, []);

  return (
    <section id="hero_container">
      {/* Hero One */}
      <div className="hero hero-one">
        <header>
          <div className="hero-center-div"></div>
          <h1 className='initaial-opacity fajalla' ref={heading_ref} >Where Code Meets Creativity</h1>
        </header>
        <footer>
          <p ref={para_ref} className='initaial-opacity'>
            We don’t just build software; we architect possibilities, crafting the digital DNA of
            tomorrow’s enterprises.
          </p>
        </footer>
      </div>

      {/* Hero Two */}
      <div className="hero hero-two">
        <header>
          <div className="hero-center-div"></div>
          <h1 className="fajalla">We Develop Your Mind</h1>
        </header>
        <footer>
          <p>
            Sharp strategy. Precision execution. Experiences that drive impact.
          </p>
        </footer>
      </div>

      {/* Hero Three */}
      <div className="hero hero-three">
        <header>
          <div className="hero-center-div"></div>
          <h1 className="fajalla">Design. Develop. Dominate.</h1>
        </header>
        <footer>
          <p>
            From Concept to Code, We Build Brilliance
Transforming ideas into reliable, high-performance applications.
          </p>
        </footer>
      </div>

      {/* Overlay */}
      <div className="overlay">
      <div ref={scroll_indicator_parent} className='hero-scroll-effect'>
        <span className='scroll-indicator-1 scroll-indicator'></span>
        <span className='scroll-indicator-2 scroll-indicator'></span>
        <span className='scroll-indicator-3 scroll-indicator'></span>
        </div>
        </div>
    </section>
  );
};

export default Hero;
