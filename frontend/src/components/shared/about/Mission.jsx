import React from 'react';
import '../../css/missionvission.css'
import quotation from '../../assets/about/quatation.png';

const Mission = () => {
  return (
   <section id='mission_container'>
        <h1 className='fajalla'>
            Our Mission
        </h1>
        <p>
          At Aurateria, we strive to excel in the invention and development of the industry’s 
  most advanced technologies — including mobile apps, web, eCommerce, IoT, cloud integration, 
  cross-platform, on-demand, and enterprise mobility solutions. We translate these technologies 
  into value for our clients by delivering professional, best-in-class services that help businesses 
  around the world harness their full potential.
          {/* At Aurateria, we strive to excel in the invention and development of the industry’s 
          most advanced technologies including mobile apps, web, eCommerce, IoT,  cloud integration, 
          cross-platform, on-demand, enterprise mobility and alike. We translate these technologies 
          into value for our clients’ customers giving them professional and best-in-class services; 
          thereby helping businesses throughout the world harness their full potential. */}
          </p>
        {/* <figure className='quatation'>
            <img src={quotation} alt="" />
        </figure> */}
   </section>
  )
}

export default Mission;