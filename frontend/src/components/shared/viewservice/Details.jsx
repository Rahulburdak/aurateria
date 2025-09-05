import React from 'react';
import '../../css/details.css';

const Details = ({head , para}) => {
  return (
    <section id='details_cotainer'>
        <h1 className='fajalla'>{head}</h1>
        <p>{para}</p>
      
    </section>
  )
}

export default Details