import React, { useEffect, useRef } from 'react';
import '../../css/welcome.css';


const Welcome = () => {
    const outer = useRef(null);
    const inner = useRef(null);
    const h1 = useRef(null);
    

    const animateWelcome  = ()=>{
       setTimeout(()=>{
        inner.current.style.width = '60vw';
        h1.current.style.opacity = '0';

        setTimeout(()=>{
          h1.current.innerText  = 'By';
          h1.current.style.opacity = '1';
         },500)
       },1000)


       setTimeout(()=>{
        inner.current.style.width = '40dvh';
        inner.current.style.height = '40dvh';
        h1.current.style.opacity = '0';
       
       setTimeout(()=>{
        h1.current.innerText  = 'Aurateria';
        h1.current.style.opacity = '1';
       },500)
       },2000)

       
       setTimeout(()=>{
        inner.current.style.height = '0';
       
       
       setTimeout(()=>{
        outer.current.style.display = 'none';
       },500)
       },3500)

       setTimeout(()=>{
        outer.current.style.opacity = '0';
       
       
       setTimeout(()=>{
        outer.current.style.display = 'none';
       },500)
       },3500)
    }

    useEffect(()=>{
      
        animateWelcome();
    });

    useEffect(() => {
      const handleWheel = (e) => {
        e.preventDefault();
      };
  
      const el = outer.current;
      if (el) {
        el.addEventListener('wheel', handleWheel, { passive: false });
        el.addEventListener('touchmove', handleWheel, { passive: false });
      }
      
      return () => {
        if (el) {
          el.removeEventListener('wheel', handleWheel);
          el.removeEventListener('touchmove', handleWheel);
        }
      };
    }, []);


  return (
    <section ref={outer} id='welcome_container'>
        <div ref={inner} className='welcome'>
            <h1 ref={h1} className=''>Powered</h1>
        </div>
    </section>
  )
}

export default Welcome;