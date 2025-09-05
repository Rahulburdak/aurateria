import React from 'react';
import photo from '../../assets/services/in-mind.png';
import '../../css/inmind.css'
import { useNavigate } from 'react-router-dom';

const Project = () => {
    const navigate = useNavigate()
  return (
    <section id='project_in_mind_container'>
        <div>
            <h1 className='fajalla'>
            Got a Project in Mind?
            </h1>

            <p>
            Let’s work together to turn your idea into a compelling and successful tech product.
            </p>

            <ul>
                <li>
                50+ Industry Sectors
                </li>

                <li>97% Client Satisfaction</li>

                <li>
                4200+ Projects
                </li>
            </ul>

            <button className='btn orange' onClick={()=> navigate('/contact')}>Contact Us</button>
        </div>

        <div>
            <figure>
                <img src={photo} alt="image-error" />
            </figure>
        </div>
    </section>
  )
}

export default Project