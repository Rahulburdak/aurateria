import React from 'react'
import Hero from '../shared/contactus/Hero'
import Getintouch from '../shared/contactus/Getintouch'
import LocationMap from '../shared/contactus/LocationMap'
import Footer from '../shared/Footer/Footer'
import Navbar from '../shared/Navbar'
import Movetotop from '../shared/movetotop.jsx/Movetotop'

const Contactus = () => {
    return (
        <section id="contact_container_main">
            
            <Navbar/>

            <Hero/>

            <Getintouch/>

            <LocationMap/>

            <Movetotop/>

            <Footer/>

        </section>
    )
}

export default Contactus