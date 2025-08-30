import React from 'react'; 
import headerCSS from './../Header/Header.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination'; 
import { Pagination, Autoplay } from 'swiper/modules';

function Header() {
  return (
    <div className={headerCSS.header_wrapper}>
      <Swiper
        className={headerCSS.swiper}
        modules={[Pagination, Autoplay]} 
        spaceBetween={30} 
        slidesPerView={1} 
        loop={true} 
        pagination={{ clickable: true }} 
        autoplay={{ delay: 5000, disableOnInteraction: false }} 
      >
        <SwiperSlide>
          <div className={`${headerCSS.header_slide} ${headerCSS.slide1}`}> 
            <div className={headerCSS.content}>
              <small >Luxury Hotel & Restaurant</small> 
              <h2>
                Enjoy Your <span>Special</span> Time  With <br />
                <span>Luxury</span> Experiences
              </h2>
              <p>Call Now <span>0113-455-5432</span></p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={`${headerCSS.header_slide} ${headerCSS.slide2}`}> 
            <div className={headerCSS.content}>
              <small>Luxury Hotel & Restaurant</small> 
              <h2>
                Enjoy Your <span>Special</span> Time With <br />
                <span>Luxury</span> Experiences
              </h2>
              <p>Call Now <span>0113-455-5432</span></p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className={`${headerCSS.header_slide} ${headerCSS.slide3}`}> 
            <div className={headerCSS.content}>
              <small>Luxury Hotel & Restaurant</small>
              <h2>
                Enjoy Your <span>Special</span> Time With <br />
                <span>Luxury</span> Experiences
              </h2>
              <p>Call Now <span>0113-455-5432</span></p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default Header;