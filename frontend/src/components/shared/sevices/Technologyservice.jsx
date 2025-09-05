import React from 'react';
import app from '../../assets/sevice_page/app.png';
import web from '../../assets/sevice_page/web.jpg';
import design from '../../assets/sevice_page/design.jpg';
import graphic from '../../assets/sevice_page/graphics.jpg';
import ecomm from '../../assets/sevice_page/ecomm.jpg';
import word from '../../assets/sevice_page/word.jpg';
import shopify from '../../assets/sevice_page/shopify.jpg';
import '../../css/technologyservice.css';
import { useNavigate } from 'react-router-dom';


const Technologyservice = () => {
    const navigate = useNavigate()
  return (

    <section id="technology_service_container">
        <h1 className='fajalla'>
                Technology Services
        </h1>
        <p>
        At Mobulous, we represent a well-established set of social, educational, and professional values which represent our highest ambitions for how we engage as Co-workers, Collaborators, Alumni, Associates, and Board members.
        </p>

        <div className="technology-wrapper">
            <div className="technology-card">
            <figure>
                <img src={app} alt="image-not-found"/>
            </figure>

            <article>
                <h2 classsName='fajalla'> App Development</h2>
                <p>
                    We take your idea and transform it into an extraordinary App using the latest technology on time and on budget. We work with Native Android, Native iOS, Hybrid , React Native and Flutter technologies to deliver the App with best technology outreach. Our Business Team will suggest the best technologies to assure a a very high success rate for your app idea. Our Mobile App Development approach come with proofed scrum and agile model for maximizing work visibility.
                    </p>
                <button className='btn secondary' onClick={navigate('/app')}>
                    explore App Development
                </button>
            </article>
            </div>


            <div className="technology-card">
          

            

            <figure>
                <img src={web} alt="image-not-found"/>
            </figure>

            <article>
                <h2 classsName='fajalla'>Web Development</h2>
                <p>We follow agile and iterative processes of web development with the best web development approach. Web development includes HTML5|CSS|JAVASCRIPT development,React.js development, Wordpress development, Custom Dashboards | CMS development. With 300+ websites developed, our developers are well verse in all the latest technologies and development approaches. Our Business Analysts work with the developers to assure the development of very high SEO oriented, ROI based websites.</p>
                <button className='btn secondary' onClick={navigate('/web')} >
                    explore Web Development
                </button>
            </article>
            </div>


            <div className="technology-card">
            <figure>
                <img src={design} alt="image-not-found"/>
            </figure>

            <article>
                <h2 classsName='fajalla'>Web & App Design</h2>
                <p>We provide trending and high quality Web and App design with the best web designers in house to cater your website and app design. Each website is unique for us so we follow the approach of understanding the business and then suggesting word class mockups to the client. Our developed websites and Apps have generated millions of revenue for clients across the globe, we deliver the best website and app designs.</p>
                <button className='btn secondary' onClick={navigate('/web')}>
                    explore App Development
                </button>
            </article>
            </div>


         


            <div className="technology-card">
            <figure>
                <img src={graphic} alt="image-not-found"/>
            </figure>

            <article>
                <h2 classsName='fajalla'>Graphic Designing</h2>
                <p>We provide trending and high-quality Graphic Design services with the best in-house designers to bring your brand vision to life. Every design project is unique for us, which is why we take the time to understand your business goals before crafting visually stunning and impactful creatives. From logos and branding to marketing materials and digital assets, our designs are built to captivate and convert. Our work has helped clients across the globe elevate their brand presence and drive real results — we deliver nothing but the best in graphic design.</p>
                <button className='btn secondary' onClick={navigate('/uiux')}>
                    explore UIUX Development
                </button>
            </article>
            </div>


         


            <div className="technology-card">
            <figure>
                <img src={ecomm} alt="image-not-found"/>
            </figure>

            <article>
                <h2 classsName='fajalla'>E-Commerce Solutions</h2>
                <p>We deliver cutting-edge eCommerce solutions designed to drive sales, enhance user experience, and scale your online business. Our expert team crafts fully customized eCommerce platforms tailored to your brand, products, and customer journey. Whether it's building from scratch or optimizing an existing store, we focus on creating responsive, fast, and secure online shops with seamless payment integration and intuitive product management. Our eCommerce solutions have helped businesses globally generate significant revenue and build loyal customer bases — we turn your online store into a powerful sales engine.

</p>
                <button className='btn secondary' onClick={navigate('/ecommerce')} >
                    explore E-Commerce Development
                </button>
            </article>
            </div>

          

            <div className="technology-card">
            <figure>
                <img src={word} alt="image-not-found"/>
            </figure>

            <article>
                <h2 classsName='fajalla'>Wordpress Development</h2>
                <p>We offer modern, high-performance WordPress development services backed by a team of skilled in-house developers. Each website we build is tailored to the client’s unique business needs. We begin by understanding your goals and then craft responsive, scalable, and SEO-friendly WordPress websites that not only look stunning but also perform flawlessly. From custom themes and plugins to full-scale eCommerce integrations, our WordPress solutions have helped clients worldwide grow their digital presence and generate measurable results. We deliver excellence — every time.</p>
                <button className='btn secondary' onClick={navigate('/web')}>
                    explore Wordpress Development
                </button>
            </article>
            </div>

       

              <div className="technology-card">
            <figure>
                <img src={shopify} alt="image-not-found"/>
            </figure>

            <article>
                <h2 classsName='fajalla'>Shopify Development</h2>
                <p>We provide expert Shopify development services to help businesses launch, scale, and optimize their online stores with ease. Whether you're starting fresh or migrating from another platform, our in-house Shopify developers craft sleek, high-converting stores tailored to your brand and business goals. From custom themes and app integrations to performance optimization and mobile responsiveness, we ensure your Shopify store delivers a seamless shopping experience. Trusted by global clients, our Shopify solutions have driven impressive sales growth and customer engagement — we build stores that sell.

</p>
                <button className='btn secondary' onClick={navigate('/web')}>
                    explore App Development
                </button>
            </article>
            </div>
 
        </div>
    </section> 

)
}

export default Technologyservice