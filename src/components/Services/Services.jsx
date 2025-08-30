import react from 'react';
import ServicesCSS from './../../components/Services/Services.module.css';

function Sevices (){
    return(
      
        <div id="Services" className={`${ServicesCSS.Service_wrapper} section`}>
           <small className="section_Heading">Services</small>
            <h2 className="section_title">Our Best <span>Services</span></h2>

            <div className={ServicesCSS.Sevices_cards}>
                <div className={ServicesCSS.Sevice_cards}>
                    <i className="ri-hotel-line"></i>
                    <h3>Basic Facilites</h3>
                    <p> - Reception / Front Desk </p>
                    <p> - Room Services </p>
                    <p> - House Keeping </p>
                    <p> - WiFi & Parking </p>
                </div>

                <div className={ServicesCSS.Sevice_cards}>
                    <i className="ri-hotel-bed-line"></i>
                    <h3>Room Aminities </h3>
                    <p> - Comfortable beddings </p>
                    <p> - TV and AC </p>
                    <p> - Bed Room and Pool </p>
                    <p> - Bar </p>
                </div>

                 <div className={ServicesCSS.Sevice_cards}>
                    <i className="ri-goblet-line"></i>
                    <h3> Dining Options </h3>
                    <p> - Resturant cafes </p>
                    <p> - Bar & lounges </p>
                    <p> - Cafe & Canteen </p>
                    <p> - Room Services </p>
                </div>

                <div className={ServicesCSS.Sevice_cards}>
                    <i className="ri-restaurant-line"></i>
                    <h3> Special Features </h3>
                    <p> - Custom Rooms </p>
                    <p> - Golf Grounds </p>
                    <p> - Gym </p>
                    <p> - Football playing Field </p>
                </div>

            </div>
      </div>



    );
}

export default Sevices