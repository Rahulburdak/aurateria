import React, { useState } from 'react';
import '../../css/jobopen.css';
import { NavLink } from 'react-router-dom';

const Currentopenning = () => {

    const [currentMode , setCurrentMode] = useState(0)
    const handleCurrentState = (e)=>{
        setCurrentMode(!currentMode);
        if(currentMode == 0){
            e.target.innerText = 'See less..' 
        }
        else {
            
            e.target.innerText = 'See all Openings'
        }
    }
  return (
    <section id="current_opening_conntainer">
        <div className='heading-jobs'>
            
                <h1 className='fajalla'>
                    Current Openings
                </h1>
                <p>
                Become part of a high-performing & collaborative team
                </p>
        </div>

        <div className='job-opening-wrapper'>
            {/* <div className="card-job-opening">
                <h3>
                    Backend Developer (2)
                </h3>

                <h3>
                    2+ Years of experience
                </h3>

                <NavLink to='/apply'>
                    <button className='btn'>
                    Apply Now <span>&rarr;</span> 
                </button>
                </NavLink>
            </div> */}

            {/* <div className="card-job-opening">
                <h3>
                    FrontEnd Developer (2)
                </h3>

                <h3>
                    2+ Years of experience
                </h3>

               <NavLink to='/apply'>
                    <button className='btn'>
                    Apply Now <span>&rarr;</span> 
                </button>
                </NavLink>
            </div> */}


            <div className="card-job-opening">
                <h3>
                    App Developer (2)
                </h3>

                <h3>
                    1+ Years of experience
                </h3>

                <NavLink to='/apply'>
                    <button className='btn'>
                    Apply Now <span>&rarr;</span> 
                </button>
                </NavLink>
            </div>


            {/* <div className="card-job-opening">
                <h3>
                    SoftWare Developer (2)
                </h3>

                <h3>
                    2+ Years of experience
                </h3>

                <NavLink to='/apply'>
                    <button className='btn'>
                    Apply Now <span>&rarr;</span> 
                </button>
                </NavLink>
            </div> */}

            {
                currentMode ?<>
                 <div className="card-job-opening">
                <h3>
                    {/* Backend Developer */}
                   UI/UX Designer  (2)
                </h3>

                <h3>
                    1+ Years of experience
                </h3>

                <NavLink to='/apply'>
                    <button className='btn'>
                    Apply Now <span>&rarr;</span> 
                </button>
                </NavLink>
            </div>  <div className="card-job-opening">
                <h3>
                    WordPress Developer (2)
                </h3>

                <h3>
                    1+ Years of experience
                </h3>

                <NavLink to='/apply'>
                    <button className='btn'>
                    Apply Now <span>&rarr;</span> 
                </button>
                </NavLink>
            </div>
            
             <div className="card-job-opening">
                <h3>
                    {/* Backend Developer */}
                     Digital Marketing(2)
                </h3>

                <h3>
                    1+ Years of experience
                </h3>

                <NavLink to='/apply'>
                    <button className='btn'>
                    Apply Now <span>&rarr;</span> 
                </button>
                </NavLink>
            </div>  </> : ''
            }

            <div className='btn-job-card'>
                <button className='btn' onClick={(e)=>handleCurrentState(e)}>See all Openings <span>&rarr;</span> </button>
            </div>
           
        </div>
    </section>
  )
}

export default Currentopenning;