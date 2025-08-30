import React from 'react';
import navCSS from './../Nav/Nav.module.css';

function Nav() {
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={navCSS.nav_wrapper}>
      <div className={navCSS.logo}>
        <a href="#"><span>HILTON</span> X</a>
      </div>
      <ul>
        <li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Home</a></li>
        <li><a href="#Rooms" onClick={(e) => handleNavClick(e, 'Rooms')}>Rooms</a></li>
        <li><a href="#AboutUs" onClick={(e) => handleNavClick(e, 'AboutUs')}>About Us</a></li>
         <li><a href="#Testimonials" onClick={(e) => handleNavClick(e, 'Testimonials')}>Testimonials</a></li>
        <li><a href="#Services" onClick={(e) => handleNavClick(e, 'Services')}>Services</a></li>
        <li><a href="#Categories" onClick={(e) => handleNavClick(e, 'Categories')}>Categories</a></li>
       
      </ul>
      <div className={navCSS.Nav_btns}>
        <button><li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Book</a></li></button>
        <i className="ri-menu-4-line"></i>
      </div>
    </div>
  );
}

export default Nav;