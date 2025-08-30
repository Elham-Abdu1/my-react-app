import React from 'react';
import testimonialsCSS from './Testimonials.module.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'betlhem Girma',
      rating: 5,
      comment: 'Amazing stay! The rooms were clean and the staff was very friendly. Highly recommend!',
    },
    {
      name: 'Biniyam Belayneh',
      rating: 4,
      comment: 'Great location and service. Will definitely come back on my next vacation!',
    },
    {
      name: 'Daniel Kinfe',
      rating: 4,
      comment: 'One of the best hotel experiences I have ever had. Beautiful amenities and excellent food.',
    },
  ];

  const renderStars = (count) => '★'.repeat(count) + '☆'.repeat(5 - count);

  return (
    <div id="Testimonials" className={`${testimonialsCSS.testimonials_wrapper} section`}>
      <small className="section_Heading">Testimonials</small>
      <h2 className="section_title">What Our <span>Guests Say</span></h2>

      <div className={testimonialsCSS.testimonial_cards}>
        {testimonials.map((t, index) => (
          <div key={index} className={testimonialsCSS.testimonial_card}>
            <h3>{t.name}</h3>
            <p className={testimonialsCSS.stars}>{renderStars(t.rating)}</p>
            <p className={testimonialsCSS.comment}>"{t.comment}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
