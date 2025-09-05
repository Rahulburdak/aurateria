import React, { useEffect } from 'react';
import '../../css/jobshero.css';

const Hero = () => {

  const handleSlider = () => {
    window.scrollBy({
      top: 500,
      left: 0,
      behavior: "smooth"
    });

    // useEffect(()=>{} , [])
  }
  return (
    <section id="jobs_hero_container">
        <div>
            <h1 className='fajalla'>
                Let our team <br /> be your new team
            </h1>
            <p>
            We always strive to make a positive difference in everything. If that’s important to you; Aurateria would be a good fit
            </p>
            <button className='btn' onClick={handleSlider}>Current Opening <span>&rarr;</span> </button>
        </div>
    </section>
  )
}

export default Hero;