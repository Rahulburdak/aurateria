import React from 'react';
import '../../css/ouerservice.css';

const Ourservices = () => {
  return (
    <section id="our_services_container">
        <h1 className='fajalla'>Our Services</h1>
        <p>At Aurateria, we represent a well-established set of social, educational, and professional values which represent our highest ambitions for how we engage as Co-workers, Collaborators, Alumni, Associates, and Board members.</p>
    
        <div className="service-wrapper">
            <div className="service-card-1 service-card"><p>Web Development</p></div>
            <div className="service-card-2 service-card"><p>App Development</p></div>
            <div className="service-card-3 service-card"><p>Graphic Designing</p></div>
            <div className="service-card-4 service-card"><p>Wordpress Development</p></div>
            <div className="service-card-5 service-card"><p>Shopify Development</p></div>
            <div className="service-card-6 service-card"><p>E-Commerce Solutions</p></div>
            <div className="service-card-7 service-card"><p>ERP Development</p></div>
            <div className="service-card-8 service-card"><p>HRMS Development</p></div>
            <div className="service-card-9 service-card"><p>CRM Development</p></div>
        </div>

    </section>
  )
}

export default Ourservices;