import React, { useEffect , useRef } from 'react';
import '../../css/abouthero.css';
import { animateNumber } from '../../utils/animateNumber';


const Hero = () => {

    const exp1_ref = useRef(null);
    const exp2_ref = useRef(null);
    const exp3_ref = useRef(null);
    const exp4_ref = useRef(null);

    useEffect(() => {
        animateNumber({ 
          element: exp1_ref.current, 
          start: 0, 
          end: 7, 
          duration:500,
          formatter: (val) => `${val}`
        });

        animateNumber({ 
            element: exp2_ref.current, 
            start: 0, 
            end: 100, 
            duration: 500,
            formatter: (val) => `${val}`
          });

          animateNumber({ 
            element: exp3_ref.current, 
            start: 0, 
            end: 10, 
            duration: 500,
            formatter: (val) => `${val}`
          });

          animateNumber({ 
            element: exp4_ref.current, 
            start: 0, 
            end: 95, 
            duration: 500,
            formatter: (val) => `${val}`
          });
      }, []);
    return (
        <section id='hero_container'>
            <div id='exp_container'>
                <h1 className='fajalla'>ABOUT US</h1>
                <p>Established in 2020, Aurateria stands as a beacon of innovation in the dynamic world of web and app development. Our journey began with a simple yet
                    powerful vision – to provide client-friendly services that not only meet expectations but exceed them.  At Aurateria, we believe in the magic of positive
                    energy driving digital transformations. Our team of passionate developers, designers, and strategists are committed to turning your ideas into captivating
                    digital experiences. We go beyond just writing code; we create immersive websites and apps that resonate with your audience.</p>
                <div className='exp-wrapper'>
                    <div>
                    <span><h3 ref={exp1_ref}>7</h3><label htmlFor="">+</label></span>

                    <p>Years of Excellence</p>
                    </div>

                    <div>
                    <span><h3 ref={exp2_ref}>100</h3><label htmlFor="">+</label></span>
                    <p>Happy Customers</p>
                    </div>

                    <div>
                    <span><h3 ref={exp3_ref}>10</h3><label htmlFor="">+</label></span>
                    <p>Team Members</p>
                    </div>

                    <div>
                    <span><h3 ref={exp4_ref}>95</h3><label htmlFor="">%+</label></span>
                    <p>Customer Retention</p>
                    </div>

                   
                </div>
            </div>
        </section>
    )
}

export default Hero