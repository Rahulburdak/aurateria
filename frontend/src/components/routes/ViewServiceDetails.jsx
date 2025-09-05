import React, { use, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Hero from '../shared/viewservice/Hero';
import Navbar from '../shared/Navbar';
import Details from '../shared/viewservice/Details';
import Serviceform from '../shared/viewservice/Serviceform';
import Developservice from '../shared/viewservice/Developservice';
import Consultation from '../shared/home/Consultation';
import Footer from '../shared/Footer/Footer';
import Whyparterwithus from '../shared/viewservice/Whyparterwithus';
import Movetotop from '../shared/movetotop.jsx/Movetotop';
import {servicesData} from '../utils/servicesData'; 

const ViewServiceDetails = () => {
    const { name } = useParams();
    const navigate = useNavigate();
    const [data , setData] = useState();
    console.log(servicesData[`${name}`]);
    
        
    useEffect(()=>{
      if( !servicesData[`${name}`]){
        navigate('/services')
      }
      else{
        setData(servicesData[`${name}`])        
      }
    } , [name])

    if(data){
          return (
    <section id='service_details_cotainer'>

        
        <Navbar/>
        <Hero head={data[0].heading } para = {data[0].para}/>
        <Details head={data[0].sec_head} para={data[0].para}/>

        {/* <Serviceform /> */}

        <Developservice head={data[0].thi_head} data = {data[0].dev_services} name={name}/>

        <Whyparterwithus head={data[0].four_head} para={data[0].four_para} data={data[0].partners}/>
        <Consultation/>

        <Movetotop/>

        <Footer/>
    </section>
  )
    }
    

}

export default ViewServiceDetails;