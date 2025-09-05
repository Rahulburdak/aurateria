import React from 'react';
import Hero from '../shared/sevices/Hero';
import Navbar from '../shared/Navbar';
import Ourservices from '../shared/sevices/Ourservices';
import Technologyservice from '../shared/sevices/Technologyservice';
import Diliveryresult from '../shared/sevices/Diliveryresult';
import Consultation from '../shared/home/Consultation';
import Footer from '../shared/Footer/Footer';
import Pathtosuccess from '../shared/sevices/Pathtosuccess';
import Movetotop from '../shared/movetotop.jsx/Movetotop';

const Services = () => {
  return (
    <section id='services-continer-main'>

        <Navbar/>

        <Hero/>

        <Ourservices/>

        <Pathtosuccess/>

        <Technologyservice/>

        <Diliveryresult/>

        <Consultation/>

        <Movetotop/>

        <Footer/>

       

    </section>
  )
}

export default Services