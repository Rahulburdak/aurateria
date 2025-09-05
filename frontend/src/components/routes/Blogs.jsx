import React from 'react'
import Navbar from '../shared/Navbar'
import Hero from '../shared/blogs/Hero'
import Blogsmain from '../shared/blogs/Blogsmain';
import Footer from '../shared/Footer/Footer';
import Movetotop from '../shared/movetotop.jsx/Movetotop';

const Blogs = () => {
  return (
    <section id="blogs_container_main">
        <Navbar/>

        <Hero/>

        <Blogsmain/>

        <Movetotop/>

        <Footer/>

    </section>
)
}

export default Blogs