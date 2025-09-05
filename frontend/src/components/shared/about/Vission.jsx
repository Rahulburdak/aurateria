import React from 'react'
import '../../css/missionvission.css'
import quotation from '../../assets/about/quatation.png';


const Vission = () => {

  return (
    <section id='mission_container'>
           <h1 className='fajalla'>
               Our Vission
           </h1>
           <p>  To become the most trusted and preferred offshore IT solutions partner for startups, SMBs, and enterprises through innovation and technology leadership.
            {/* To become the most trusted and preferred offshore IT solutions partner for Startups, SMBs and         
           Enterprises through innovation and technology leadership */}
           </p>
           {/* <figure className='quatation'>
               <img src={quotation} alt="" />
           </figure> */}
      </section>
  )
}

export default Vission