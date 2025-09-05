import React from 'react';
import '../../css/whyaurateria.css';
import web from '../../assets/services/webd.png';
import app from '../../assets/services/appd.png';

const Whyaurateria = () => {
  return (
    <section id='why_container'>
        <div className='why-1 why'>
            <h1 className='fajalla'>Why Choose <br /> Aurateria?</h1>
            <h5>Discover Our Expertise as a Web Development Company.</h5>
            <p>As a full-service web design agency, we handle all your digital needs under one roof. Our custom web design services include thorough research and planning, bespoke designs and digital strategies tailored to grow your reach, drive traffic and encourage engagement.</p>
        </div>
        <div className='why-2 why'>
            <div className="why-card-container">
                <div className="why-card-1">
                    <div><figure><img src={web} alt="" /></figure><h2>Custom Web Design</h2></div>
                    <p>Each website we create is meticulously crafted to deliver a 100% unique online experience tailored to your brand. Our expert designers transform your vision into a dynamic, custom design that enhances your brand’s visibility, boosts engagement, and drives conversions. With us, your website will not only stand out but also connect deeply with your audience. </p>
                </div>

                <div className="why-card-1">
                    <div><figure><img src={app} alt="" /></figure><h2>Responsive Web Design</h2></div>
                    <p>We deliver seamless user experiences across all devices. Our responsive designs adapt flawlessly to any screen size, ensuring that your website not only meets but exceeds user expectations. From planning to design and development, we ensure a consistent, engaging experience for every visitor, no matter how they access your site. </p>
                </div>

                <div className="why-card-1">
                    <div><figure><img src={app} alt="" /></figure><h2> Website Redesign</h2></div>
                    <p>Whether you need a design refresh or a complete website overhaul, we analyze your site’s pain points and opportunities to revitalize your digital presence. Our award-winning web designers will breathe new life into your website, enhancing its functionality, user experience, and aesthetic appeal. The result? A modern, dynamic site that drives increased traffic and bolsters your industry reputation.  </p>
                </div>

                <div className="why-card-1">
                    <div><figure><img src={app} alt="" /></figure><h2>UX/UI Design</h2></div>
                    <p>Our award-winning designers use trusted methods and innovative approaches to create engaging visual experiences and seamless user journeys. Whether you’re looking to build a custom UX/UI or redesign your current one, we’ll enhance your visual identity and ensure your website is both aesthetically pleasing and highly functional. </p>
                </div>

                <div className="why-card-1">
                    <div><figure><img src={app} alt="" /></figure><h2>Search Engine Optimization</h2></div>
                    <p>We offer a comprehensive range of services designed to boost your website’s ranking and attract organic, non-paid Google search traffic. Our team can conduct a thorough SEO audit of your website, providing actionable insights and strategies to enhance your organic reach and visibility on search engines. </p>
                </div>

                <div className="why-card-1">
                    <div><figure><img src={app} alt="" /></figure><h2>E-Commerce Design & Development</h2></div>
                    <p>We specialize in design and development for leading content management systems (CMSs) like Shopify, Magento, and WooCommerce. Our experts can help you build and scale your eCommerce website across platforms, ensuring a seamless and robust online shopping experience for your customers. </p>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Whyaurateria;