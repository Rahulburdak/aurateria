import React, { useState } from 'react';
import '../../css/contactform.css';
import phone from '../../assets/contact/phone.png';
import whatsapp from '../../assets/contact/whatsapp.png';
import location from '../../assets/contact/location.png';
import mail from '../../assets/contact/mail.png';
import { contactService } from '../../utils/contact/contactService';
import Notify from '../notification/Notify';


const Getintouch = () => {
      const [isMessage , setIsMessage] = useState(0)
      const [message , setMessage] = useState('No message found')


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
    //console.log(data);
    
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

    function removeNotification(){
    setIsMessage(0)
    setMessage('')
  }


  return (
<section id='get_in_container'>

        {
        isMessage ? <Notify message={message} removeNotify = {removeNotification}/>: '' }

    <h1 className='fajalla'>
        Get In Touch
    </h1>

    <div className="form-wrapper-contact">
        <form action="" onSubmit={(e)=>handleSubmit(e)}>
            <fieldset>
                <input type="text" name='name'  placeholder='NAME *'  onChange={(e)=>handleChange(e)} required/>
                <input type="text" name='email' placeholder='Email *'  onChange={(e)=>handleChange(e)} required/>
            </fieldset>

            <fieldset>
                <input type="text" name='contact' placeholder='Contact *'  onChange={(e)=>handleChange(e)} required/>
                <input type="text" name='subject' placeholder='Subject *'  onChange={(e)=>handleChange(e)}/>


            </fieldset>

            <fieldset> 
            <textarea name="message" id="" placeholder='Tell us more *'  onChange={(e)=>handleChange(e)} ></textarea>
            </fieldset>
            <button className='btn orange'>
                SUBMIT
            </button>
        </form>
        <div className='info-wrapper'>
            <div className="info-card">
                <figure>
                    <img src={phone} alt="" />
                </figure>
                <div>
                <h3>
                    Call Us On
                </h3>
                <p>
                    +91-6375688054
                </p>
                </div>
            </div>

            <div className="info-card">
                <figure>
                    <img src={mail} alt="" />
                </figure>
                <div>
                <h3>
                Drop a mail
                                </h3>
                <p>
                    info@aurateria.com
                </p>
                </div>
            </div>

            <div className="info-card">
                <figure>
                    <img src={whatsapp} alt="" />
                </figure>
               <div>
               <h3>
               Message on
                </h3>
                <p>
                    +91-9509765379
                </p>
               </div>
            </div>

            <div className="info-card">
                <figure>
                    <img src={location} alt="" />
                </figure>
               <div>
               <h3>
               Address
                </h3>
                <p>
                    Near Lata Circle Jhotwara, Jaipur (302012)
                </p>
               </div>
            </div>
        </div>
    </div>
    
</section>
  )
}

export default Getintouch