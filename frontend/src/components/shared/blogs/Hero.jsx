import React from 'react';
import '../../heroblogs.css';
import hero from '../../assets/blogs/hero.png';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate()

  return (
    <section id='hero_blogs_container'>
        <div className='hero-wrapper'>
            <h1  className='fajalla'>
                Welcome To <br /> <span className='fajalla'>Aurateria Blogs !</span>
            </h1>
            <p>
            Aurateri is a leading  Web and App design Company in India offering all kinds of web design and development solutions at affordable prices. Our regularly updated blog talks about the latest trends and updates in the IT industry - mainly on topics like Web Development, Mobile Apps, Digital Marketing, AI & ML, Blockchain, IoT, Cybersecurity etc.  
            </p>

           <a href="https://auracodex.site/" target='_blank'> <button className='btn' >
                Explore More <span>&rarr;</span> 
            </button></a>
        </div>

        <div className='blogs-hero-img'>
            <figure>
                <img src={hero} alt="" />
            </figure>
        </div>
    </section>
)
}

export default Hero