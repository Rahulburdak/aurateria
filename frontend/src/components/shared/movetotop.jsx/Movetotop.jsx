import React, { useState } from 'react'
import mouse from '../../assets/images/mouse.png';
import '../../css/mouse.css';

const Movetotop = () => {

    const [isActive , setIsactive] = useState(0)

    document.addEventListener('scroll' , (e)=>{
        

        if(window.scrollY > 800){
            setIsactive(1)
        }
        else{
             setIsactive(0)
        }
        
    })

    const handleScroll = ()=>{
       window.scrollTo({
        top : 0 , 
        behavior : 'smooth'
       })
    }
  return (
    <section id='move_to_top' onClick={handleScroll}>
       {
        isActive ?  <figure>
            <img src={mouse} alt="" />
        </figure> : ''
       }
    </section>
  )
}

export default Movetotop