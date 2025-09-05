import React from 'react';
import '../../css/serviceform.css';

const Serviceform = () => {
  return (
    <section id='service_form_container'>
        <form action="">
            <fieldset>
                <label htmlFor="">Name <span>*</span></label>
                <input type="text" placeholder='Name' required/>
            </fieldset>
            <fieldset>
                <label htmlFor="">Email Address <span>*</span></label>
                <input type="text" placeholder='Email' required/>
            </fieldset>
            <fieldset>
                <label htmlFor="">Phone Number <span>*</span></label>
                <input type="text" placeholder='Phone' required/>
            </fieldset>
            <fieldset>
                <label htmlFor="">Suject <span>*</span></label>
                <input type="text" placeholder='Subject' required />
            </fieldset>
            <fieldset>
                <label htmlFor="">Describe <span>*</span></label>
                <textarea name="" id="" placeholder='Describe in brief' required></textarea>
            </fieldset>
            <button type='sumit' className='btn primary'>Sumit</button>
        </form>
    </section>
  )
}

export default Serviceform