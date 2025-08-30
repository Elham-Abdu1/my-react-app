import React, { useState } from 'react';
import homeCSS from './Home.module.css';

function Home() {
  const roomTypes = ['Suite', 'Luxury', 'Normal', 'VIP','VVIP'];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    room: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (
      formData.name &&
      formData.email &&
      formData.room &&
      formData.checkIn &&
      formData.checkOut &&
      formData.guests
    ) {
      alert(`Booking confirmed for ${formData.name} in a ${formData.room} room!`);
      console.log(formData);
    } else {
      alert('Please fill out all required fields.');
    }
  };

  return (
    <div id="Home" className={`${homeCSS.home_wrapper} section`}>
      <small className="section_Heading">
        Welcome to <span>Hilton x</span> Hotel
      </small>
      <h2 className="section_title">
        Book Your <span>Stay</span>
      </h2>

      <div className={homeCSS.booking_form}>
        <div className={homeCSS.form_group}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className={homeCSS.form_group}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className={homeCSS.form_group}>
          <label>Room Type:</label>
          <select
            name="room"
            value={formData.room}
            onChange={handleChange}
            className={homeCSS.form_select}
            required
          >
            <option value="" disabled>
              Select a room type
            </option>
            {roomTypes.map((roomType, index) => (
              <option key={index} value={roomType}>
                {roomType}
              </option>
            ))}
          </select>
        </div>

        <div className={homeCSS.form_group}>
          <label>Check-In Date:</label>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            required
          />
        </div>

        <div className={homeCSS.form_group}>
          <label>Check-Out Date:</label>
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            required
          />
        </div>

        <div className={homeCSS.form_group}>
          <label>Guests:</label>
          <input
            type="number"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            min="1"
            max="10"
            required
          />
        </div>

        <div className={homeCSS.book_now}>
          <button onClick={handleSubmit} className={homeCSS.book_button}>
            Book Now
          </button>
          <i className="ri-arrow-right-line"></i>
        </div>
      </div>
    </div>
  );
}

export default Home;