import React from 'react';
import { NavLink } from 'react-router-dom';
import company_logo from '../../assets/logos/company-logo.png';
import facebook from '../../assets/social_media/facebook.png';
import instagram from '../../assets/social_media/instagram.png';
import twitter from '../../assets/social_media/twitter.png';
import linkedin from '../../assets/social_media/linkedin.png';
import '../../css/footer.css';

const Footer = () => {
    return (
        <footer id='footer_container'>
            <div className="footer-wrapper-main">
                <div className="footer-wrapper-1 footer-wrapper">
                    <h2 className='fajalla'>
                        Company
                    </h2>
                    <ul>
                        <li><NavLink to='/'>Home</NavLink></li>
                        <li><NavLink to='/about'>About Us</NavLink></li>
                        <li><NavLink to='/services'>Services</NavLink></li>
                        <li><NavLink to='/careers'>Careers</NavLink></li>
                        <li><NavLink to='/blogs'>Blogs</NavLink></li>
                        <li><NavLink to='/contact'>Contact Us</NavLink></li>
                    </ul>
                </div>

                <div className="footer-wrapper-2 footer-wrapper">
                    <h2 className='fajalla'>
                        Services
                    </h2>
                    <ul>
                        <li><NavLink to='/services/software'>Software Development</NavLink></li>
                        <li><NavLink to='/services/app'>App Development</NavLink></li>
                        <li><NavLink to='/services/web'>Web Development</NavLink></li>
                        <li><NavLink to='/services/uiux'>Graphic Designing</NavLink></li>
                        <li><NavLink to='/services/qa_testing'>QA Teating</NavLink></li>
                        <li><NavLink to='/services/ecommerce'>Ecommerce Development</NavLink></li>
                        <li><NavLink to='/services/iot'>IOT</NavLink></li>
                    </ul>
                </div>

                <div className="footer-wrapper-3 footer-wrapper ">
                  <figure>
                    <img src={company_logo} alt="company-logo"/>
                  </figure>
                    <ul>
                        <li>Near Lata Circle jhotwara, Jaipur </li>
                        <li> +91-6375688054</li>
                        <li> info@aurateria.com</li>
                    </ul>
                    <ul className='footer-social-media'>
                        <li><a href="https://www.facebook.com/share/1NoT4mcN5z/"><figure><img src={facebook} alt="facebook-image" /></figure></a></li>
                        <li><a href=" https://www.instagram.com/aurateria?igsh=dnBpcTNyMnMybnho"><figure><img src={instagram} alt="instagram-image" /></figure></a></li>
                        <li><a href="https://x.com/aurateria?t=7htwBX2jC16f93L8Uci-Bg&s=09"><figure><img src={twitter} alt="twitter-image" /></figure></a></li>
                        <li><a href="https://www.linkedin.com/company/aurateria/"><figure><img src={linkedin} alt="linkedIn-image" /></figure></a></li>
                    </ul>
                </div>

                <div className="footer-wrapper-4 footer-wrapper">
                    <h2 className='fajalla'>
                        Technologies
                    </h2>
                    <ul>
                        <li><NavLink to='/services/web'>Web Development</NavLink></li>
                        <li><NavLink to='/services/software'>Software Development</NavLink></li>
                        <li><NavLink to='/services/app'>App Development</NavLink></li>
                        <li><NavLink to='services/uiux'>UI/UX Design</NavLink></li>
                        <li><NavLink to='/services/cloud'>Cloud Computing</NavLink></li>
                        <li><NavLink to='/services/app'>Custom Apps</NavLink></li>
                    </ul>
                </div>

                <div className="footer-wrapper-5 footer-wrapper">
                    <h2 className='fajalla'>
                        Clients we Serve
                    </h2>
                    <ul>
                        <li><NavLink to='/'>For Startsup</NavLink></li>
                        <li><NavLink to='/'>For Enterprises</NavLink></li>
                        <li><NavLink to='/'>For Agencies</NavLink></li>
                        <li><NavLink to='/'>Corporate</NavLink></li>
                        <li><NavLink to='/'>Government Bodies</NavLink></li>
                    </ul>
                </div>
            </div>

            <div className='copy-right'>
                <p>
                ©2025 All rights reserved to Aurateria |<NavLink to='/terms'>Terms & Conditions</NavLink> | <NavLink to='/privicy'>Privacy Policy</NavLink>
                </p>
            </div>

        </footer>
    )
}

export default Footer;