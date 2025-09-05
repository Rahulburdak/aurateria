import React, { useEffect, useState , useRef } from 'react';
import client_1 from '../../assets/client/client2.png';
import client_2 from '../../assets/client/client3.jpeg';
import client4 from '../../assets/client/client4.jpeg';
import client5 from '../../assets/client/client5.jpeg';
import client6 from '../../assets/client/client6.jpeg';
import client7 from '../../assets/client/client7.jpeg';
import client8 from '../../assets/client/client8.jpeg';
import client9 from '../../assets/client/client9.jpeg';
import client10 from '../../assets/client/client10.jpeg';
import globe from '../../assets/client/globe.png';
import map from '../../assets/client/map.png';
import trophy from '../../assets/client/trophy.png';
import bgclient from '../../assets/client/bgclient.png';
import home from '../../assets/client/home.png';
import quotation from '../../assets/client/quotation-mark.png';
import '../../css/clienttestimonial.css';


const Clienttestimonial = () => {
    const [slide, setSlide] = useState(0);
    const [currentSlide , setCurrentSlide] = useState(1);
    const slider_parent = useRef(null);
    const handleScroll = (side) => {
        
        const total_review = document.getElementsByClassName('review-card').length;
        
        if (!slider_parent.current || total_review === 0) return;
          
        let newSlide = slide;
      
        if (side === 'left') {
          newSlide = slide === 0 ? total_review - 1 : slide - 1;
        } else if (side === 'right') {
          newSlide = slide === total_review - 1 ? 0 : slide + 1;
        }
      
        setSlide(newSlide);      
        const transform_slide_value = -(newSlide * (100 / total_review));

        
        slider_parent.current.style.transform = `translateX(${transform_slide_value}%)`;

        // const tacker = document.querySelector('.overlay-path-traker');
        // if (!tacker) return;
            
        let span = document.getElementsByClassName('slider-span');
        for (let i = 0; i < total_review; i++) {
            if (i === newSlide) {
                span[i].classList.add('current-slide');
            }
            else{
                if(span[i].classList.contains('current-slide')){
                    span[i].classList.remove('current-slide');
                }
            }  
        }
      };

    useEffect(() => {
        const total_slide = document.querySelectorAll('.review-card').length;
        const tacker = document.querySelector('.overlay-path-traker');
        if (!tacker) return;
            
        for (let i = 0; i < total_slide; i++) {
            const span = document.createElement('span');
            span.classList.add('slider-span')
            if (i === 0) {
                span.classList.add('current-slide');
                setCurrentSlide(1);
            }
            tacker.appendChild(span);
        }
    }, []);
    
    return (
        <section id='client_testimonial_container'>
            <div className='client-1 client'>
                <h1 className='fajalla'>
                    Client Testimonials
                </h1>
                <figure className='handmade-wrapper'>
                    <img className='handmade-bgclient' src={bgclient} alt="image-not-found" />
                    <img className='handmade-globe' src={globe} alt="image-error" />
                    <img className='handmade-home' src={home} alt='image-error' />
                    <img className='handmade-trophy' src={trophy} alt="image-error" />
                    <img className='handmade-map' src={map} alt='image-error' />
                </figure>

            </div>

            <div className="client-2 client">
                <div className='overlay'>

                    {/* <figure>
                        <img src={quotation} alt="quotation-mark" />
                    </figure> */}

                    <div className='overlay-path-traker'>
                        
                        {/* <span className='current-slide'></span> */}
                 
                    </div>

                    <div className="overlay-btn left-btn" onClick={()=>handleScroll('left')}>
                        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 18L9 12L15 6" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>

                    </div>

                    <div className="overlay-btn right-btn" onClick={()=>handleScroll('right')}>
                        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 6L15 12L9 18" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>

                    </div>


                </div>
              <div className="slider-parent" ref={slider_parent}>
              <div className='review-card'>
                    <img src={client4} alt="" />
                    <p>
                        "Aurateria is the perfect blend of technology and creativity — a partner you can trust for your digital future."
                         {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p> 
                </div>

                <div className='review-card'>
                    <img src={client5} alt="" />
                    <p>
                        "With smart solutions, timely delivery, and strong client support, Aurateria has become a trusted name in the software industry."
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

                <div className='review-card'>
                    <img src={client6} alt="" />
                    <p>
                        "Aurateria doesn't just build software — it creates valuable digital experiences for every client, driven by performance and perfection."
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

                <div className='review-card'>
                    <img src={client_2} alt="" />
                    <p>
                    "Aurateria turns ideas into technology and dreams into digital success."
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

                <div className='review-card'>
                    <img src={client7} alt="" />
                    <p>
                        "Aurateria is your partner in the digital journey — with clean code, thoughtful design, and reliable development."
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

                <div className='review-card'>
                    <img src={client8} alt="" />
                    <p>
                        "Customized software. Real results. Business growth — with Aurateria."
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

                <div className='review-card'>
                    <img src={client_1} alt="" />
                    <p>
                        "Aurateria delivers innovation and quality — striving for perfection in every solution."
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

                <div className='review-card'>
                    <img src={client9} alt="" />
                    <p>
                        "Aurateria transforms fresh ideas into smart technology — bringing clients' digital visions to life."
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

                <div className='review-card'>
                    <img src={client10} alt="" />
                    <p>
                        “Impressive execution and a skilled team — Aurateria made the entire process smooth. I’ll definitely partner with them again.”
                        {/* “Fast execution, professional staff, we did a very good project, for sure I will do more projects with Aurateria in future.” */}
                        </p>
                </div>

              </div>



            </div>
        </section>
    )
}

export default Clienttestimonial;