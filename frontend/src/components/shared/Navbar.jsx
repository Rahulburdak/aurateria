import React, { useEffect, useRef, useState } from 'react';
import '../css/navbar.css';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navbar_ref = useRef(null);
  const navigate = useNavigate();

  const sidebar_ref  = useRef(null);
 
  const touchStartY = useRef(0);
  const location = useLocation();
  const pathName = location.pathname; 
  const [pageY, setPageY] = useState(0);

  const [sidebar , setSidebar]  = useState(false);

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    const currentY = e.touches[0].clientY;
    const deltaY = touchStartY.current - currentY;

    const simulatedEvent = {
      deltaY: deltaY,
      preventDefault: () => e.preventDefault(),
    };

    handleWheel(simulatedEvent);
  };

  const animateNavbar = (scrollPosition, deltaY) => {
    if (scrollPosition > 600 && deltaY > 0) {
      navbar_ref.current.style.top = '-60px';
      navbar_ref.current.style.backgroundColor = 'transparent';
    } else if (scrollPosition > 600 && deltaY < 0) {
      navbar_ref.current.style.top = '0px';
      navbar_ref.current.style.backgroundColor = '#001F3F';
      // navbar_ref.current.style.backgroundColor = 'transparent';
    } else if (scrollPosition <= 600) {
      navbar_ref.current.style.top = '0px';
      navbar_ref.current.style.backgroundColor = 'transparent';
      if (pathName === '/contact' || pathName=== '/terms' || pathName === '/privicy') {
        navbar_ref.current.style.backgroundColor = '#001F3F';
      }
      if (pathName.startsWith('/view/')) {
    navbar_ref.current.style.backgroundColor = '#001F3F';
}
    }
  };

  const handleWheel = (e) => {
    const scrollPosition = window.scrollY;
    const deltaY = e.deltaY;

    animateNavbar(scrollPosition, deltaY);
    setPageY(scrollPosition);
  };

  const handleSidebar = (e) => {
    setSidebar(!sidebar);
    const spans = e.currentTarget.querySelectorAll('span');
  
    if (!spans.length) return;
  
    if (!sidebar) {
      // Opening sidebar → animate to cross
      spans[1].style.maxHeight = '0';
      spans[1].style.opacity = '0';
      spans[0].style.transform = 'rotate(45deg) translateY(8px)';
      spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
      
      // sidebar_ref.current.style.display = 'flex';
      sidebar_ref.current.style.maxWidth = '230px';
      sidebar_ref.current.style.opacity = '1';
    } else {
      // Closing sidebar → back to hamburger
      spans[1].style.maxHeight = '2px';
      spans[1].style.opacity = '1';
      spans[0].style.transform = 'rotate(0deg) translateY(0)';
      spans[2].style.transform = 'rotate(0deg) translateY(0)';
      sidebar_ref.current.style.maxWidth = '0';
      sidebar_ref.current.style.opacity = '0';

    }
  };
  useEffect(() => {
    if (navbar_ref.current) {
      navbar_ref.current.style.backgroundColor = '#001F3F';
    }
  }, [pathName]);

  useEffect(() => {
    window.addEventListener('wheel', handleWheel);
    window.addEventListener('touchstart', handleTouchStart, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

 
  return (
    <nav ref={navbar_ref}>
      <div className='logo-wrapper'>
        <figure onClick={() => navigate('/')}>
          <img src="/images/company-logo.png" alt="company-logo" />
        </figure>
      </div>
      <div className='navlink-wrapper'>
        <ul>
          <li><NavLink to="/" className={({ isActive }) => isActive ? 'active_link' : ''}>Home</NavLink></li>
          <li><NavLink to='/about' className={({ isActive }) => isActive ? 'active_link' : ''}>About</NavLink></li>
          <li><NavLink to='/services' className={({ isActive }) => isActive ? 'active_link' : ''}>Services</NavLink></li>
          <li><NavLink to='/careers' className={({ isActive }) => isActive ? 'active_link' : ''}>Careers</NavLink></li>
          <li><NavLink to='/blogs' className={({ isActive }) => isActive ? 'active_link' : ''}>Blogs</NavLink></li>
        </ul>
        <button className='btn orange' id='contact_button' onClick={() => navigate('/contact')}>Contact Us</button>
        <button className='btn orange' id='hamurger_container' onClick={(e)=> handleSidebar(e)}><div className="hamburger">
  <span></span>
  <span></span>
  <span></span>
</div></button>
      </div>


      <div id='sidebar' ref={sidebar_ref}>
        <figure>
          <img src='/images/company-logo.png' alt="company-logo"/>
        </figure>
        <ul>
        <ul>
          <li><NavLink to="/" className={({ isActive }) => isActive ? 'active_link' : ''}>Home</NavLink></li>
          <li><NavLink to='/about' className={({ isActive }) => isActive ? 'active_link' : ''}>About</NavLink></li>
          <li><NavLink to='/services' className={({ isActive }) => isActive ? 'active_link' : ''}>Services</NavLink></li>
          <li><NavLink to='/careers' className={({ isActive }) => isActive ? 'active_link' : ''}>Careers</NavLink></li>
          <li><NavLink to='/blogs' className={({ isActive }) => isActive ? 'active_link' : ''}>Blogs</NavLink></li>
        </ul>
        <button className='btn orange' id='' onClick={() => navigate('/contact')}>Contact Us</button>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar;