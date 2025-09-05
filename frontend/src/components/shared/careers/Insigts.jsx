import React, { useEffect, useState } from 'react';
import '../../css/insight.css';
import home from '../../assets/jobs/home.png';
import startup from '../../assets/jobs/startup.jpg';
import ai2 from '../../assets/jobs/Ai2.jpg';
import ai3 from '../../assets/jobs/ai4.jpg';
import lappy from '../../assets/jobs/lappy.png';
import { useBlogContext } from '../../context/blogContext';
import Loader from '../loader/Loader';
import { useNavigate } from 'react-router-dom';

const Insigts = () => {

    const {blogs} = useBlogContext()
    const [data , setData] = useState([])
    const [loading , setLoading ] = useState(1)
    const navigate = useNavigate()
    const baseUrl = process.env.REACT_APP_BLOG_BACKEND_BASE_URL
    
    useEffect(()=>{
        if(blogs){
            const newData = blogs.slice(0 , 3)
            setData(newData)
            setLoading(0)
        }
        
    } , [blogs])

    // const [loading , setLoading] = useState(1)

    const handleNavigate = ()=>{
        window.location.href = 'auracodex.site'
    }

    if(loading) return <Loader/>
  return (
<section id='insight_container'>
    <div className="heading-jobs">
        <h1 className='fajalla'>
            Insigts
        </h1>

    </div>

    <div className="insights-wrapper">
        

        {
            data.map((blog)=>{
                return(

                    <div className="insight-card" key={blog.key} onClick={()=>navigate(`/view/${blog.id}`)}>
            
            <figure>
                <img src={`${baseUrl}/storage/${blog.image}`} alt="" />
            </figure>
            <p>
                {
                    blog.sub_title
                }
            {/* The ever-growing demand for VR mobile applications has developed the potential scope for businesses. Virtual Reality is offering unique opportunities for startups and enterprises to develop a strong foundation in various verticals */}
            </p>
        </div>
                )
            })
        }


        

        
    </div>
    <div className='insigth-btn'>
            <button className='btn' onClick={handleNavigate}>
                Explore More <span>&rarr;</span> 
            </button>
        </div>
</section>  )
} 

export default Insigts