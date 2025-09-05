import React from 'react';
import '../../css/developservice.css';
import fig_1 from '../../assets/dyamic/Partner-1.svg';
import fig_2 from '../../assets/dyamic/Partner-2.svg';
import fig_3 from '../../assets/dyamic/Partner-3.svg';
import fig_4 from '../../assets/dyamic/Partner-4.svg';
import fig_5 from '../../assets/dyamic/Partner-5.svg';
import fig_6 from '../../assets/dyamic/Partner-6.svg';
import phoe from '../../assets/about/image.png';

const Whyparterwithus = ({head , para , data}) => {
    let images = [fig_1 , fig_2 , fig_3 , fig_4 , fig_5 , fig_6]
  return (
    <section id='develop_service_container'>
    <h1 className='fajalla'>{head}</h1>
    <p>{para}</p>
    <div className="develop-wrapper">
        {
            data.map((item , i)=>{
                return(
                    <div className="develop-card">
            <figure>
                <img src={images[i]} alt="img-error" />
            </figure>

            <h3>
                {item.head}
            </h3>
            <p>{item.para}</p>
        </div>
                )
            })
        }

    </div>
</section>
  )
}

export default Whyparterwithus