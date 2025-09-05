import React from 'react';
import teahouse from '../../assets/services/teahouse.png';
import '../../css/product.css';
import teahouse_video from '../../assets/video/teahouse.mp4';
import blogs_video  from '../../assets/video/BlogsSite.mp4';
import hrms from '../../assets/video/AuarateriHrms.mp4';
import tesla from '../../assets/video/Tesla.mp4';

import auratest from '../../assets/video/Auratest.mp4';
import projectstatus from '../../assets/video/projectstatus.mp4';
import teslaimg from '../../assets/excellence/tesla.png';
import blog from '../../assets/excellence/blog.png'
import rahul from '../../assets/excellence/rahul.png';
import aura from '../../assets/excellence/aura.png';
import dharm from '../../assets/excellence/dharam.png';

const Products = () => {
  return (
    <section id='products_container'>
      <div className='product-heading'>
        <h1 className='fajalla'>Crafted with Excellence</h1>
        <p>Witness the digital revolution we have brought and the groundbreaking projects we
          have delivered to global businesses</p>
      </div>

      <div className='product-listing'>
        <div className="product-box"><div>
        <video 
            src={teahouse_video}
            autoPlay
            muted
            loop
            // playsInline
            // preload="auto"
          >
          </video><img src={teahouse} alt="image-not-found" /></div><h3>TEAHOUSE</h3><p>"Teahouse" is an elegant and user-friendly online platform dedicated to the art of tea.</p>
         
        </div>
        <div className="product-box"><div>
        <video 
            src={blogs_video}
            autoPlay
            muted
            loop
            // playsInline
            // preload="auto"
          >
          </video><img src={blog} alt="image-not-found" /></div>
          <h3>BLOGVERSE
            {/* TEAHOUSE */}
            </h3>
          <p>
          "Blogverse" is a modern platform to read and share blogs. Explore trending topics and express your ideas easily.

            {/* "Teahouse" is an elegant and user-friendly online platform dedicated to the art of tea. */}
            </p>
         
        </div>

           <div className="product-box"><div>
        <video 
            src={auratest}
            autoPlay
            muted
            loop
            // playsInline
            // preload="auto"
          >
          </video><img src={dharm} alt="image-not-found" /></div><h3>AuraStock</h3>
          <p>
            "AuraStock" helps businesses manage inventory, reduce waste, and optimize stock levels with ease and accuracy.
            {/* "Teahouse" is an elegant and user-friendly online platform dedicated to the art of tea */}
            .</p>
         
        </div>
        <div className="product-box"><div>
        <video 
            src={hrms}
            autoPlay
            muted
            loop
            // playsInline
            // preload="auto"
          >
          </video><img src={aura} alt="image-not-found" /></div><h3>Aurateria Hrms</h3>
          <p>"Aurateria HRMS" is a smart solution for managing employee records, attendance and HR tasks efficiently.
            {/* "Teahouse" is an elegant and user-friendly online platform dedicated to the art of tea. */}
      </p>
         
        </div>
       
     
        <div className="product-box"><div>
        <video 
            src={projectstatus}
            autoPlay
            muted
            loop
            // playsInline
            // preload="auto"
          >
          </video><img src={rahul} alt="image-not-found" />
          </div><h3>Project Status</h3><p>
            "Project Status" helps businesses manage employees, monitor project timelines, and automate salary and performance tracking.
            {/* "Teahouse" is an elegant and user-friendly online platform dedicated to the art of tea. */}
            </p>
         
        </div>

         <div className="product-box"><div>
        <video 
            src={tesla}
            autoPlay
            muted
            loop
            // playsInline
            // preload="auto"
          >
          </video><img src={teslaimg} alt="image-not-found" /></div><h3>TESLA STORE</h3><p>
            "Tesla Store" is a sleek and innovative e-commerce platform offering Tesla merchandise, energy products, and accessories.
            {/* "Teahouse" is an elegant and user-friendly online platform dedicated to the art of tea. */}
            </p>
         
        </div>
      </div>

    </section>
  )
}

export default Products