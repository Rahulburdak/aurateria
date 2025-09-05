import React from 'react';
import '../../css/heroviewservice.css';
import { useNavigate } from 'react-router-dom';

const Hero = ({head , para}) => {
    const navigate = useNavigate()
    return (
        <section id='hero_container_service'>
            <article>
                <h1 className='fajalla'>{head}</h1>
                <h5>{para}</h5>
                <button className='btn' onClick={()=>{navigate('/services/free-consult')}}>Get a free consultation</button>
               
            </article>

            <figure>
                {/* svg image */}
                {/* <img src="" alt="" /> */}
                <iframe src="https://lottie.host/embed/5e65b810-0a61-435c-8677-41181e3e8cf6/knewXVyVgZ.lottie"></iframe>
            </figure>

            <div className="custom-shape-divider-bottom-1745818434">
                    <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"  className="shape-fill"
  style={{ fill: '#ffffff' }}></path>
                    </svg>
                </div>
        </section>

    )
}

export default Hero