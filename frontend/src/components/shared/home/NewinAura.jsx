import React, { useEffect, useRef, useState } from 'react';
import '../../css/newinaura.css';
import food from '../../assets/client/food.png';
import home from '../../assets/client/home.png';
import { normalScroll } from '../../utils/normalscroll';
import { useBlogContext } from '../../context/blogContext';
import { useNavigate } from 'react-router-dom';

const NewinAura = () => {
    const {blogs} = useBlogContext()
    const navigate = useNavigate()

    const slider_container = useRef(null);
      const baseUrl = process.env.REACT_APP_BLOG_BACKEND_BASE_URL;

    // const currentTranslateX = useRef(0);
    
let currentTranslateX = 0; // Track outside to persist between calls

const handleScroll = (scrollDirection) => {
    const container = document.querySelector('.slider-container');
    const wrapper = document.querySelector('.slider-inner-wrapper');

    if (!container || !wrapper) {
        console.error("Container or wrapper not found");
        return;
    }

    const scrollAmount = 300;  // adjust as needed

    const containerWidth = container.clientWidth;
    const wrapperWidth = wrapper.scrollWidth;

    const maxScroll = 0;
    const minScroll = containerWidth - wrapperWidth; // usually negative

    if (scrollDirection === 'left') {
        currentTranslateX = Math.min(currentTranslateX + scrollAmount, maxScroll);
    } else if (scrollDirection === 'right') {
        currentTranslateX = Math.max(currentTranslateX - scrollAmount, minScroll);
    } else {
        console.warn("Invalid scroll direction");
        return;
    }

    wrapper.style.transform = `translateX(${currentTranslateX}px)`;
    wrapper.style.transition = `transform 0.3s ease`;
};



const handlePost = (id)=>{
    navigate(`view/${id}`)
}




    
  return (
    <section id='new_aura_container'>
        <div className="new-aura-1 new-aura">
            <h1 className='fajalla'>
                <span className='fajalla'>#</span>New At Aurateria
            </h1>
            <p>Read the latest updates, industry insights, and views on digital experience and customer engagement.
            Explore the latest evolving technologies and future trends to stay ahead of the curve.</p>
        </div>

        <div className="new-aura-2 new-aura">
            <div className='slider-container' >
             <div className="slider-inner-wrapper" ref={slider_container}>
             

                {
                    blogs?.map((blog)=>{
                        return(
                <div className="card-1 card" key={blog.id} onClick={()=>handlePost(blog.id)}>
                    <figure>
                        <img src={`${baseUrl}/storage/${blog.image}`} alt="" />
                    </figure>
                    <p>{blog.title}</p>
                    <span>{blog.sub_title}</span>
                    <button className='btn'>Read More...</button>
                </div>

                        )
                    })
                }
             </div>

            </div>
            <div className='slider-button'>
                <div>
                    <button className="btn primary" onClick={()=>handleScroll('left')}>  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 18L9 12L15 6" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg></button>
                    <button className="btn primary" onClick={()=>handleScroll('right')}> <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 6L15 12L9 18" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg></button>
                </div>
            </div>
        </div>
    </section>
  )
}

export default NewinAura;