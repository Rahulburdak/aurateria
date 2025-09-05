import React from 'react';
import '../../css/peaks.css';
import growth from '../../assets/jobs/growth.png';
import eco from '../../assets/jobs/eco.png';
import talent from '../../assets/jobs/talent.png';
import search from '../../assets/jobs/search.png';

const Peaks = () => {
  return (
<section id="peaks_benifits_container">
        <div className="heading-jobs">
            <h1 className='fajalla'>
            Perks And Benefits
            </h1>
            <p>
            We make it a priority to keep our values up-front, anywhere and everywhere.</p>
        </div>

        <div className='peaks-wrapper'>
            <div className='peaks-card'>
                <figure>
                    <img src={growth} alt="" />
                </figure>
                <h2>
                    Growth Opportunities
                </h2>
                <p>
                Keeping our employees growing and prospering is our goal at Webandcrafts, as we believe learning never stops and there is always an opportunity to better ourselves.
                </p>
            </div>

            <div className='peaks-card'>
                <figure>
                    <img src={eco} alt="" />
                </figure>
                <h2>
                Eco Friendly Enviroment
                </h2>
                <p>
                Being surrounded by beautiful trees and nature enhances employees' mental wellbeing and we strive to reduce our carbon footprint in a green environment.                </p>
            </div>

            <div className='peaks-card'>
                <figure>
                    <img src={talent} alt="" />
                </figure>
                <h2>
                Competitive Remuneration
                </h2>
                <p>
                We recognise the value of our employees' contributions and are committed to rewarding them accordingly, ensuring their continued growth and satisfaction within our organisation.                </p>
            </div>


            <div className='peaks-card'>
                <figure>
                    <img src={search} alt="" />
                </figure>
                <h2>
                Talent Nurturing Community
                </h2>
                <p>
                In addition to helping our employees set career goals, we also uncover and develop other hidden talents, giving them the courage to venture out, try new things, and make a difference in the world.                </p>
            </div>
        </div>
</section>
  )
}

export default Peaks