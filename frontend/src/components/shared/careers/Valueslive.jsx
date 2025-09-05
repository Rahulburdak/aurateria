import React from 'react';
import '../../css/valuesjob.css';

const Valueslive = () => {
  return (
<section id="values_live_container">
    <div className="heading-jobs">
        <h1 className='fajalla'>
            The Values <span className='fajalla'>We Live By</span>
        </h1>
        <p>
        We make it a priority to keep our values up-front, anywhere and everywhere.
        </p>
    </div>

    <div className="value-wrapper">
        <div className="card-values">
            <span>01</span>
           <h1 className='fajalla'>
                Growth
            </h1>
            <p>
            Our vision is to grow together as an organisation while working towards achieving individual and professional goals.
            </p>
        </div>

        <div className="card-values">
            <span>02</span>
           <h1 className='fajalla'>
                People
            </h1>
            <p>
            Our people are the driving force behind all our achievements, and we make it a point to give it back to them.            </p>
        </div>

        <div className="card-values">
            <span>03</span>
           <h1 className='fajalla'>
            BALANCE
            </h1>
            <p>
            We value life and its intricate balance, hence ensuring all our people are well balanced in both their professional and personal roles.            </p>
        </div>

    </div>
</section>
  )
}

export default Valueslive