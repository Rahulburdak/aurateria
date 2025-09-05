import React from 'react';
import '../../css/industry.css';
import hospital from '../../assets/services/hospital.png';
import health from '../../assets/services/health.png';
import ecom from '../../assets/services/ecom.png';
import education from '../../assets/services/education.png';
import food from '../../assets/services/food.png';
import fintech from '../../assets/services/fintech.png';
import transport from '../../assets/services/transport.png';
import travel from '../../assets/services/travel.png';

import social from '../../assets/services/social.png';
import service from '../../assets/services/service.png';



const Industry = () => {
  return (
    <section id='industry_container'>
       <div className='industry-1 industry'>
            <h1 className='fajalla'>Key Industries <span className='fajalla'>We Serve</span></h1>
            <p>We develop Innovative solutions and apps for businesses across industries to redefine how they work                   
            and offer their products/services to customers.</p>
        </div>

        <div className="industry-2 industry">
          <div className="industry-box">
              <figure>
                <img src={hospital} alt="hospital-image"/>
              </figure>
              <p>Real Estate</p>
          </div>

          <div className="industry-box">
              <figure>
                <img src={health} alt="hospital-image"/>
              </figure>
              <p>Health Care</p>
          </div>

          <div className="industry-box">
              <figure>
                <img src={ecom} alt="hospital-image"/>
              </figure>
              <p>E-commerce, Retail & B2B</p>
          </div>

          <div className="industry-box">
              <figure>
                <img src={travel} alt="hospital-image"/>
              </figure>
              <p>Travel</p>
          </div>
          <div className="industry-box">
              <figure>
                <img src={education} alt="hospital-image"/>
              </figure>
              <p>Education</p>
          </div>
          

          <div className="industry-box">
              <figure>
                <img src={food} alt="hospital-image"/>
              </figure>
              <p>Food & Restaurant</p>
          </div>

          <div className="industry-box">
              <figure>
                <img src={fintech} alt="hospital-image"/>
              </figure>
              <p>Fintech</p>
          </div>

          <div className="industry-box">
              <figure>
                <img src={transport} alt="hospital-image"/>
              </figure>
              <p>Transport</p>
          </div>

          <div className="industry-box">
              <figure>
                <img src={social} alt="hospital-image"/>
              </figure>
              <p>Social Networking</p>
          </div>

          <div className="industry-box">
              <figure>
                <img src={service} alt="hospital-image"/>
              </figure>
              <p>On Demand Services</p>
          </div>

        </div>
    </section>
  )
}

export default Industry;