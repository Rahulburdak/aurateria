import React from 'react';
import '../../css/techstack.css';
import js from '../../assets/services/js.png';
import python from '../../assets/services/python.png';
import mongo from '../../assets/services/mongo.png';
import react from '../../assets/services/react.png';
import node from '../../assets/services/python.png';
import php from '../../assets/services/php.png';
import figma from '../../assets/services/figma1.png';
import laravel from '../../assets/services/laravel.png';
import sql from '../../assets/services/sql.png';


const Techstack = () => {
  return (
    <section id='tackstack_container'>
        <div className="tech-heading">
        <h1 className='fajalla'>Our Innovation Stack</h1>
        <p>Get what you are looking for to fulfill your software development and outsourcing needs at Aurateria. We have expertise in  all the latest technologies and platforms.</p>

        </div>
        <div className="stack-box-container">
        
      
  <div className="marquee-wrapper">
        <div className="marquee">
        <div className="stack-box-1 stack-box"><figure><img src={js} alt="" /></figure><h3>JavaScript</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={python} alt="" /></figure><h3>Python</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={mongo} alt="" /></figure><h3>MongoDB</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={react} alt="" /></figure><h3>React JS</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={node} alt="" /></figure><h3>Node JS</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={php} alt="" /></figure><h3>PHP</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={figma} alt="" /></figure><h3>Figma</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={laravel} alt="" /></figure><h3>Laravel</h3></div>
         <div className="stack-box-1 stack-box"><figure><img src={sql} alt="" /></figure><h3>SQL</h3></div>

         
        </div>
      </div>
        </div>
    </section>
  )
}

export default Techstack;