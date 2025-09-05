import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import apply from '../assets/apply/img-2.jpg';
import '../css/apply.css';
import axios from 'axios';
import Notify from '../shared/notification/Notify';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer/Footer';

const Apply = () => {
  const [data, setData] = useState({
    first_name: '',
    last_name: '',
    dob: '',
    phone: '',
    state: '',
    address: '',
    pincode: '',
    apply_for: '',
    resume: null
  });

  const [isNotify , setIsNotify] = useState(0)
  const [message , setMessage] = useState('No message yet')

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (const key in data) {
      formData.append(key, data[key]);
    }
    const url =  'http://localhost:5000/api/apply/form';

    try {
      const response = await axios.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      withCredentials: true
      });
      setIsNotify(1)
      setMessage(response.data)
    
    } catch (error) {
      setIsNotify(1)
      setMessage(response.data)      
    }
  };

  function removeNotification(){
    setIsNotify(0)
    setMessage('')
  }

  return (
    <main>
      <Navbar/>
   <section id='apply_container'>

      {
        isNotify ? <Notify message={message} removeNotify={removeNotification}/> : ''
      }
      <NavLink to='/careers'>
        <button className='btn secondary back'>&larr; back</button>
      </NavLink>

      <div className='apply-wrapper'>
        <figure>
          <img src={apply} alt="Application Banner" />
        </figure>

        <article>
          <h1>Employment Application</h1>
          <p>Fill the form below accurately indicating your potentials and suitability to job applying for.</p>
        </article>

        <form onSubmit={handleSubmit}>
          <div className='double-input'>
            <div>
              <label htmlFor="first_name">First Name :</label>
              <input type="text" id='first_name' name='first_name' value={data.first_name} onChange={(e)=>handleChange(e)} placeholder='First Name' required />
            </div>

            <div>
              <label htmlFor="last_name">Last Name :</label>
              <input type="text" id='last_name' name='last_name' value={data.last_name} onChange={(e)=>handleChange(e)} placeholder='Last Name' required />
            </div>
          </div>

          <div className='single-input'>
            <label htmlFor="dob">Date of Birth :</label>
            <input type="date" id='dob' name='dob' value={data.dob} onChange={(e)=>handleChange(e)} required />
          </div>

          <div className='single-input'>
            <label htmlFor="phone">Phone No. :</label>
            <input type="tel" id="phone" name='phone' value={data.phone} onChange={(e)=>handleChange(e)} maxLength={10} minLength={10} placeholder='Phone Number' required />
          </div>

          <div className='single-input'>
            <label htmlFor="address">Address :</label>
            <input type="text" id='address' name='address' value={data.address} onChange={(e)=>handleChange(e)} placeholder='Address' required />
          </div>

          <div className="double-input">
            <div>
              <label htmlFor="state">State :</label>
              <input type="text" id='state' name='state' value={data.state} onChange={(e)=>handleChange(e)} placeholder='State' required />
            </div>

            <div>
              <label htmlFor="pincode">Pincode :</label>
              <input type="text" id='pincode' name='pincode' value={data.pincode} onChange={(e)=>handleChange(e)} maxLength={6} minLength={6} placeholder='Pincode' required />
            </div>
          </div>

          <div className='single-input'>
            <label htmlFor="apply_for">Job Applying For :</label>
            <select id="apply_for" name="apply_for" value={data.apply_for} onChange={(e)=>handleChange(e)} required>
              <option value="">Select Job Role</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Dev Ops">Dev Ops</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Designer">Designer</option>
              <option value="Figma Designer">Figma Designer</option>
              <option value="FrontEnd Developer">FrontEnd Developer</option>
              <option value="Graphics Designer">Graphics Designer</option>
              <option value="Internship">Internship</option>
              <option value="Laravel Developer">Laravel Developer</option>
              <option value="MERN Developer">MERN Developer</option>
              <option value="Python (AI & ML)">Python (AI & ML)</option>
              <option value="Researcher">Researcher</option>
              <option value="Shopify Developer">Shopify Developer</option>
              <option value="WordPress Developer">WordPress Developer</option>
            </select>
          </div>

          <div className='single-input'>
            <label htmlFor="resume">Resume :</label>
            <input type="file" id='resume' name='resume' onChange={(e)=>handleChange(e)} required />
          </div>

          <div className='button-container'>
            <button type='submit' className='btn primary'>Submit Application</button>
          </div>
        </form>
      </div>
    </section>

      <Footer/>
    </main>
  );
};

export default Apply;
