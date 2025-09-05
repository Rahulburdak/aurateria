import React from 'react';
import '../../css/corevalues.css';
import hand from '../../assets/about/hand.png';
import team from '../../assets/about/team.png';
import graph from '../../assets/about/graph.png';
import innovate from '../../assets/about/innovation.png';
import customer from '../../assets/about/customer.png';
import account from '../../assets/about/account.png';



const Corevalues = () => {
  return (
<section id="our_core_container">
    <div className='our-core-heading'>
        <h1 className='fajalla'>
            Our Core Values
        </h1>
    </div>

    <div className='core-values-wrapper'>
        <div className='core-card'>
            <div>
                <figure>
                    <img src={hand} alt="" />
                </figure>
                <h2>
                    Integrity
                </h2>
            </div>
            <p>
Being Honest and Having strong moral principles towards our responsibilities            </p>
        </div>


        <div className='core-card'>
            <div>
                <figure>
                    <img src={team} alt="" />
                </figure>
                <h2>
                    Teamwork
                </h2>
            </div>
            <p>
We Work Together and Contribute to do things that produces exceptional results            </p>
        </div>


        <div className='core-card'>
            <div>
                <figure>
                    <img src={graph} alt="" />
                </figure>
                <h2>
                    Constant Improvement
                </h2>
            </div>
            <p>
We Understand, We Learn and exceed customer's expectations, all the time.

            </p>
        </div>


        <div className='core-card'>
            <div>
                <figure>
                    <img src={innovate} alt="" />
                </figure>
                <h2>
                    Innovation
                </h2>
            </div>
            <p>
We Improve and Innovate continuously to better the services and processes for our Clients.

            </p>
        </div>


        <div className='core-card'>
            <div>
                <figure>
                    <img src={customer} alt="" />
                </figure>
                <h2>
                    Customer Experience
                </h2>
            </div>
            <p>
We strive to give the Best CX to our customers, from the point we receive an enquiry to a long term association.

            </p>
        </div>


        <div className='core-card'>
            <div>
                <figure>
                    <img src={account} alt="" />
                </figure>
                <h2>
                    Accountability
                </h2>
            </div>
            <p>
We take 100% Accountability of our work and actions. We are sincere, honest and open in dealings to ensure complete trustworthiness and security.

            </p>
        </div>

        
    </div>
</section> 
 )
}

export default Corevalues