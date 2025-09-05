import React, { useState } from 'react';
import '../../css/consultation.css';
import { contactService } from '../../utils/contact/contactService';

import form_photo from '../../assets/client/project-form.png';
import Notify from '../notification/Notify';



const Consultation = () => {
  const [isMessage , setIsMessage] = useState(0)
  const [message , setMessage] = useState('No message found')

  const removeNotify = (next_state)=>{
    setIsMessage(next_state)
  }

  const [data , setData] = useState({
    name : "",
    email : "",
    contact : "",
    subject : "",
    message : ""
  });

  const handleChange = (e)=>{
    const {name , value} = e.target;
    setData((prev) => ({
      ...prev,
      [name] : value
    }))
  }


  const handleSubmit = async (e)=>{
    e.preventDefault();
    const {name , email , contact , subject , message} = data;
    if(name && email && contact && subject && message){
      const response = await contactService(data);
      setIsMessage(1)
      setMessage(response.data)
      
      
    }else{
      alert("Please fill all the fields");
    }
  }

  //console.log(isMessage);
  
  return (
    <section id="consultation_container">
      {
        isMessage ? <Notify message={message} removeNotify = {removeNotify}/>: '' }
        <div className='consultation-1 consultation'>
            <h1 className='fajalla' >Let's Plan For A New Project!</h1>
            <p>We understand your project perspective to convert your amazing ideas into reality. Usher your business into a futuristic realm with our high-quality development services.</p>
            <h2 className='fajalla'>Get A Consultation</h2>

            <form onSubmit={(e)=>handleSubmit(e)} >
         <div className="form-part-1 form-part">
        <input type="text" name='name' placeholder='Name *'  onChange={(e)=>handleChange(e)}   required />
        <input type="email" name='email' placeholder='Email *' onChange={(e)=>handleChange(e)}   required />
        </div>
        <div className="form-part-2 form-part">
        <input type="tel" name='contact'  placeholder='Contact No. *' onChange={(e)=>handleChange(e)}  required />
        <input type="text" name='subject' placeholder='Subject *' onChange={(e)=>handleChange(e)} required />
        </div>
        <div className="form-part-3 form-part">
        <textarea name='message' placeholder='your message *' onChange={(e)=>handleChange(e)}  required></textarea>
        </div>
      
      <button type="" className='btn primary consultation-btn'>Submit Request</button>
    </form>

        </div>
        <div className="consultation-2 consultation">
            <figure>
                <img src={form_photo} alt="image-not-found"/>
            </figure>
        </div>
    </section>
  )
}

export default Consultation;