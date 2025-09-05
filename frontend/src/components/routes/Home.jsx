import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar';
import Hero from '../shared/home/Hero';
import Welcome from '../shared/home/Welcome';
import OfferServices from '../shared/home/OfferServices';
import Products from '../shared/home/Products';
import Project from '../shared/home/Project';
import Techstack from '../shared/home/Techstack';
import Whyaurateria from '../shared/home/Whyaurateria';
import Indusrty from '../shared/home/Industry';
import Clienttestimonial from '../shared/home/Clienttestimonial';
import Consultation from '../shared/home/Consultation';
import NewinAura from '../shared/home/NewinAura';
import Footer from '../shared/Footer/Footer';
import Movetotop from '../shared/movetotop.jsx/Movetotop';


const Home = () => {
const [isWelcomed, setIsWelcomed] = useState(() => {
    const welcome = localStorage.getItem("welcome");
    return welcome === "1" ? 1 : 0;
  });

  useEffect(() => {
    const welcome = localStorage.getItem("welcome");

    if (welcome !== "1") {
      const timer = setTimeout(() => {
        setIsWelcomed(1);
        localStorage.setItem("welcome", "1");
      }, 3000);

      return () => clearTimeout(timer); 
    }
  }, []);




  return (
    <section id='main-container'>

      {
        !isWelcomed ? <Welcome/> : ''

      }

      <Navbar />

      <Hero />

      <OfferServices />

      <Products />

      <Project />

      <Techstack />

      <Whyaurateria />

      <Indusrty />

      <Clienttestimonial />

      <Consultation />

      <NewinAura />

      <Movetotop/>

      <Footer />

    </section>
  )
}

export default Home;