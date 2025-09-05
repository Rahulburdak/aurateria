import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import hero from '../../assets/sevice_page/service-hero.png';
import '../../css/servicehero.css';

const Hero = () => {
  const headingRef = useRef(null);

  useEffect(() => {
    const primaryColor = getComputedStyle(document.documentElement)
      .getPropertyValue('--primary-color')
      .trim();

    gsap.from(headingRef.current.querySelectorAll('span'), {
      y: -100,
      opacity: 0,
      color: primaryColor,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.1
    });
  }, []);

  return (
    <section id='services_hero_container'>
      <figure>
        <img src={hero} alt="hero-image" />
      </figure>
      <div className="text-container">
        <h1 ref={headingRef}>
          <span className='fajalla'>C</span>
          <span className='fajalla'>R</span>
          <span className='fajalla'>E</span>
          <span className='fajalla'>A</span>
          <span className='fajalla'>T</span>
          <span className='fajalla'>I</span>
          <span className='fajalla'>V</span>
          <span className='fajalla'>E</span>
        </h1>
        <h2 className='fajalla'>websites that help your business grow</h2>
      </div>
    </section>
  );
};

export default Hero;
