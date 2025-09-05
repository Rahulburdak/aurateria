import React, { useRef, useEffect } from 'react';
import '../../css/offerservices.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import web from '../../assets/services/web.png';
import app from '../../assets/services/app.png';
import commerce from '../../assets/services/commerce.png';
import cloud from '../../assets/services/cloud.png';
import figma from '../../assets/services/figma.png';
import testing from '../../assets/services/testing.png';
import iot from '../../assets/services/iot.png';
import soft from '../../assets/services/soft.png';
import Clientslider from './Clientslider';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const OfferServices = () => {
  const textRef = useRef(null);
  const navigate  = useNavigate()
  

  useEffect(() => {
    const spans = textRef.current.querySelectorAll('span');
  
    gsap.fromTo(
      spans,
      {
        rotateX: 0,
        color: 'var(--secondary-color)', 
      },
      {
        rotateX: 360,
        color: 'var(--primary-color)',   
        duration: 3,
        stagger: 0.1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
          markers: false,
        },
      }
    );
  
    ScrollTrigger.refresh();
  }, []);
  
  

  return (
    <section id="offer_services_container">
      {/* Marquee section */}
      <Clientslider/>

      {/* Animated text section */}
      <div className="offer-service-text">
        <h1 className="fajalla" ref={textRef}>
          WE CREATE THE DIGITAL
          <span className='next-line'> </span>
          <span> E</span>
          <span>X</span>
          <span>P</span>
          <span>E</span>
          <span>R</span>
          <span>I</span>
          <span>E</span>
          <span>N</span>
          <span>C</span>
          <span>E</span>
          <span>S</span>
          <span>, </span>
          <span>P</span>
          <span>R</span>
          <span>O</span>
          <span>D</span>
          <span>U</span>
          <span>C</span>
          <span>T</span>
          <span>S</span>
          
          <span>, </span>
          <span className='next-line'> </span>
           AND VENTURES OF TOMMOROW
        </h1>
      </div>

      {/* Services Text */}
      <div className="services-heading">
        <h1 className="fajalla">Services We Offer</h1>
        <p>
          Aurateria offers a range of services to help our clients i.e. Businesses and Individuals Design, Develop and Maintain    
          Mobile and Web applications. Below, you'll find an overview of the key services we provide:
        </p>
      </div>

      <div className='services-box-container'>
        <div className="services-box services-box-1">
          <div>
            <figure>
              <img src={web} alt="" />
            </figure>
            <h3>WEB DEVELOPMENT</h3>
            <p>mern | php | wordpress </p>

            <div className='services-dropbox'>
              <h2>Web Development</h2>
              <p>We Developed more than 100+ web site</p>
              <button className='btn secondary' onClick={()=>navigate('/services/web')}>See portfolio</button>
            </div>
          </div>
          <div>
            <figure>
              <img src={figma} alt="" />
            </figure>
            <h3>UI/UX DESIGN</h3>
            <p>Figma | Canva pro | adobe xd </p>
            <div className='services-dropbox'>
              <h2>Creative UI/UX Solutions
                {/* Web Development */}
                </h2>
              <p>We have designed over 100+ engaging and user-friendly interfaces.
                {/* We Developed more than 100+ web site */}
                </p>
              <button className='btn secondary' onClick={()=>navigate('/services/uiux')}>See portfolio</button>
            </div>
          </div>
        </div>

        <div className="services-box services-box-2">
        <div>
            <figure>
              <img src={app} alt="" />
            </figure>
            <h3>APP DEVELOPMENT</h3>
            <p>react native | flutter  </p>
            <div className='services-dropbox'>
              <h2>App Development</h2>
              <p>We Developed more than 100+ Apps</p>
              <button className='btn secondary' onClick={()=>navigate('/services/app')}>See portfolio</button>
            </div>
          </div>
          <div>
            <figure>
              <img src={testing} alt="" />
            </figure>
            <h3>QA & TESTING</h3>
            <p>api | perfomance | bug </p>
            <div className='services-dropbox'>
              <h2>
                {/* Web Development */}
                Quality Assurance
                </h2>
              <p>We have tested over 100+ websites and applications for performance, security, and functionality.
                {/* We Developed more than 100+ web site */}
                </p>
              <button className='btn secondary' onClick={()=>navigate('/services/qa_testing')}>See portfolio</button>
            </div>
          </div>
         
        </div>

        <div className="services-box services-box-3">
        <div>
            <figure>
              <img src={soft} alt="" />
            </figure>
            <h3>software DEVELOPMENT</h3>
            <p>python | .net  </p>
            <div className='services-dropbox'>
              <h2>Software Development</h2>
              <p>
                We have developed over 100+ desktop and enterprise-grade software applications.
                {/* We Developed more than 100+ web site */}
                </p>
              <button className='btn secondary' onClick={()=>navigate('/services/software')}>See portfolio</button>
            </div>
          </div>
          
          <div>
            <figure>
              <img src={cloud} alt="" />
            </figure>
            <h3>Cloud computing</h3>
            <p>aws | azure | google cloud </p>
            <div className='services-dropbox'>
              <h2>Cloud Solutions & Deployment
                {/* Web Development */}
                </h2>
              <p>We have deployed over 100+ applications on secure and scalable cloud platforms
                {/* We Developed more than 100+ web site */}
                </p>
              <button className='btn secondary' onClick={()=>navigate('/services/cloud')}>See portfolio</button>
            </div>
          </div>
        </div>

        <div className="services-box services-box-4">
        <div>
            <figure>
              <img src={commerce} alt="" />
            </figure>
            <h3>e-commerce</h3>
            <p>Shopify | Wordpress | mern </p>
            <div className='services-dropbox'>
              <h2>Online Store Development
                {/* Web Development */}
                </h2>
              <p>We have built over 100+ scalable and user-friendly e-commerce websites
                {/* We Developed more than 100+ web site */}
                </p>
              <button className='btn secondary' onClick={()=>navigate('/services/ecommerce')}>See portfolio</button>
            </div>
          </div>
          <div>
            <figure>
              <img src={iot} alt="" />
            </figure>
            <h3>Iot (internet of things)</h3>
            <p>Android | ios | web </p>
            <div className='services-dropbox'>
              <h2>Smart IoT Solutions
                {/* Web Development */}
                </h2>
              <p>
                We have developed over 100+ IoT-enabled applications across mobile and web platforms.
                {/* We Developed more than 100+ web site */}
                </p>
              <button className='btn secondary' onClick={()=>navigate('/services/iot')}>See portfolio</button>
            </div>
          </div>
        </div>

        {/* <div className='center-line'> */}

        {/* </div> */}
      </div>

     
    </section>
  );
};

export default OfferServices;
