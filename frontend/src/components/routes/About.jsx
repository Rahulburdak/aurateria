import React from 'react';
import Navbar from '../../components/shared/Navbar.jsx';
import Hero from '../shared/about/Hero';
import Learngrow from '../shared/about/Learngrow.jsx';
import Mission from '../shared/about/Mission.jsx';
import Vission from '../shared/about/Vission.jsx';
import Imagecontainer from '../shared/about/Imagecontainer.jsx';
import Corevalues from '../shared/about/Corevalues.jsx';
import Consultation from '../shared/home/Consultation.jsx';
import Footer from '../shared/Footer/Footer.jsx';
import Yearscroll from '../shared/about/Yearscroll.jsx';
import Movetotop from '../shared/movetotop.jsx/Movetotop.jsx';

const About = () => {
  return (
   <section id='about_container_main'>
    <Navbar/>

    <Hero/>

    <Learngrow/>

    <Yearscroll/>

    <Mission/>

    <Imagecontainer/>

    <Vission/>

    <Corevalues/>

    <Consultation/>

    <Movetotop/>

    <Footer/>
      
   </section>
  )
}

export default About;