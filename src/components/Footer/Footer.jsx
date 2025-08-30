import React from 'react';
import footerCSS from './../Footer/Footer.module.css';

function Footer() {

return (
   <div className={'${footerCSS.footer_container} section'}>
          <div className={footerCSS.footer_content}>
            <div className={footerCSS.footer_section}>
              <h3>About Our Hotel</h3>
              <p>
                Discover luxury and comfort at its finest. Our hotel offers world-class amenities and exceptional service for an unforgettable stay.
              </p>
              <div className={footerCSS.social_icons}>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <i className="ri-facebook-fill"></i>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <i className="ri-twitter-fill"></i>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <i className="ri-instagram-fill"></i>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <i className="ri-linkedin-fill"></i>
                </a>
              </div>
            </div>
            <div className={footerCSS.footer_section}>
              <h3>Quick Links</h3>
              
              <li><a href="#Rooms" onClick={(e) => handleNavClick(e, 'Rooms')}>Rooms</a></li>
              <li><a href="#AboutUs" onClick={(e) => handleNavClick(e, 'AboutUs')}>About Us</a></li>
              <li><a href="#Services" onClick={(e) => handleNavClick(e, 'Services')}>Services</a></li>
              <li><a href="#Categories" onClick={(e) => handleNavClick(e, 'Categories')}>Categories</a></li>
              <li><a href="#Testimonials" onClick={(e) => handleNavClick(e, 'Testimonials')}>Testimonials</a></li>
            </div>
            <div className={footerCSS.footer_section}>
              <h3>Contact Info</h3>
              <p> amanuel road, Hawassa, Ethiopia</p>
              <p>Email: info@HiltonXhotel.com</p>
              <p>Phone: +251 113 453 455</p>
            </div>
            <div className={footerCSS.footer_section}>
              <h3>Newsletter</h3>
              <p>Subscribe to our newsletter for exclusive offers and updates.</p>
              <div className={footerCSS.newsletter_form}>
                <input type="email" placeholder="Enter your email" />
                <button>Subscribe</button>
              </div>
            </div>
          </div>
          <div className={footerCSS.footer_bottom}>
            <p>&copy; 2018 Hilton X Hotel. All rights reserved.</p>
          </div>
          </div>
      );
    }
    export default Footer

   