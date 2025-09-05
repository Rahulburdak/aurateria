import React from 'react';
import Hero from '../shared/careers/Hero';
import Navbar from '../shared/Navbar';
import Currentopenning from '../shared/careers/Currentopenning';
import Valueslive from '../shared/careers/Valueslive';
import Peaks from '../shared/careers/Peaks';
import Clients from '../shared/careers/Clients';
import Insigts from '../shared/careers/Insigts';
import Footer from '../shared/Footer/Footer';
import Movetotop from '../shared/movetotop.jsx/Movetotop';
import Notify from '../shared/notification/Notify';

const Jobs = () => {
  return (
   <section id='jobs_container_main'>

     <Navbar/>

     <Hero/>

     <Currentopenning/>

     <Valueslive/>

     <Peaks/>

     <Clients/>

     <Insigts/>

     <Movetotop/>

     <Footer/>
   </section>
)
}

export default Jobs;