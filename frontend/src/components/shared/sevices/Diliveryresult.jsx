import React from 'react';
import '../../css/diliveyresult.css';
import teahouse from '../../assets/services/teahouse.png';
import blog from '../../assets/excellence/blog.png';
import hrms from '../../assets/excellence/rahul.png'

const Diliveryresult = () => {
  return (
    <section id="driving_success_cotainer">
        <h1 className='fajalla'>
        Driving Success Delivering Result
        </h1>

        <p>
        We deeply understand the significance of your business, and that's why it’s our primary goal to enhance it. These aren't just words; we have a solid track record of delivering outstanding results.
        </p>

        <div className="driving-wrapper">
            <div className="driving-card">
                <figure>
                    <img src={teahouse} alt="image-error"/>
                </figure>
                <h3>
                    Teahouse
                </h3>
                <p>
                "Teahouse" is an elegant and user-friendly online platform dedicated to the art of tea.
                </p>
            </div>

            <div className="driving-card">
                <figure>
                    <img src={blog} alt="image-error"/>
                </figure>
                <h3>
                    BLOGVERSE
                </h3>
                <p>
          "Blogverse" is a modern platform to read and share blogs. Explore trending topics and express your ideas easily.
                </p>
            </div>


            <div className="driving-card">
                <figure>
                    <img src={hrms} alt="image-error"/>
                </figure>
                <h3>
                    Aurateria Hrms
                </h3>
                <p>
"Aurateria HRMS" is a smart solution for managing employee records, attendance and HR tasks efficiently.
                </p>
            </div>
        </div>
    </section>
  )
}

export default Diliveryresult;