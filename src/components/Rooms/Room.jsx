import react from 'react';
import roomsCSS from './../Rooms/room.module.css';

function Rooms (){

    return(
       <div id="Rooms" className={`${roomsCSS.Rooms_container} section`}>
        <small className="section_Heading">Luxury Suites</small>
        <h2 className="section_title">Our Best <span> Rooms </span></h2>

            <div className={roomsCSS.cards}>
            <div className={roomsCSS.card_container}>
                <div className={roomsCSS.card}>
                    <div className={'${roomsCSS.Card_front} ${roomsCSS.Card_front1}'}>
                        <button> Junior Suites </button>
                    </div>
                    <div className={roomsCSS.Card_back}>
                        <div className={roomsCSS.price}>
                            <p> 2000br/N</p>
                        </div>
                        <div className={roomsCSS.Card_content}>
                            <h3> Normal Rooms</h3>
                            <p> - Daily Cleaning</p>
                            <p> - Home Services</p>
                            <p> - House Keeping</p>
                            <p> - Wifi & Parking</p>
                        </div>
                        <div className={roomsCSS.BookNow}>
                            <button><li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Book Now</a></li></button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className={roomsCSS.card_container}>
                <div className={roomsCSS.card}>
                    <div className={'${roomsCSS.Card_front} ${roomsCSS.Card_front1}'}>
                        <button> Junior Suites </button>
                    </div>
                    <div className={roomsCSS.Card_back}>
                        <div className={roomsCSS.price}>
                            <p> 3500 br/N</p>
                        </div>
                        <div className={roomsCSS.Card_content}>
                            <h3> Luxury Rooms</h3>
                            <p> - Daily Cleaning</p>
                            <p> - Home Services</p>
                            <p> - House Keeping</p>
                            <p> - Wifi & Parking</p>
                        </div>
                        <div className={roomsCSS.BookNow}>
                            <button><li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Book Now</a></li></button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className={roomsCSS.card_container}>
                <div className={roomsCSS.card}>
                    <div className={'${roomsCSS.Card_front} ${roomsCSS.Card_front1}'}>
                        <button> Junior Suites </button>
                    </div>
                    <div className={roomsCSS.Card_back}>
                        <div className={roomsCSS.price}>
                            <p>4000 br/N</p>
                        </div>
                        <div className={roomsCSS.Card_content}>
                            <h3> Suites Rooms</h3>
                            <p> - Daily Cleaning</p>
                            <p> - Home Services</p>
                            <p> - House Keeping</p>
                            <p> - Wifi & Parking</p>
                        </div>
                        <div className={roomsCSS.BookNow}>
                            <button><li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Book Now</a></li></button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className={roomsCSS.card_container}>
                <div className={roomsCSS.card}>
                    <div className={'${roomsCSS.Card_front} ${roomsCSS.Card_front1}'}>
                        <button> Junior Suites </button>
                    </div>
                    <div className={roomsCSS.Card_back}>
                        <div className={roomsCSS.price}>
                            <p>3500 br/N</p>
                        </div>
                        <div className={roomsCSS.Card_content}>
                            <h3>Luxury Rooms</h3>
                            <p> - Daily Cleaning</p>
                            <p> - Home Services</p>
                            <p> - House Keeping</p>
                            <p> - Wifi & Parking</p>
                        </div>
                        <div className={roomsCSS.BookNow}>
                            <button><li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Book Now</a></li></button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className={roomsCSS.card_container}>
                <div className={roomsCSS.card}>
                    <div className={'${roomsCSS.Card_front} ${roomsCSS.Card_front1}'}>
                        <button> Junior Suites </button>
                    </div>
                    <div className={roomsCSS.Card_back}>
                        <div className={roomsCSS.price}>
                            <p>7000 br/N</p>
                        </div>
                        <div className={roomsCSS.Card_content}>
                            <h3>VVIP Rooms</h3>
                            <p> - Daily Cleaning</p>
                            <p> - Home Services</p>
                            <p> - House Keeping</p>
                            <p> - Wifi & Parking</p>
                        </div>
                        <div className={roomsCSS.BookNow}>
                            <button><li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Book Now</a></li></button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div className={roomsCSS.card_container}>
                <div className={roomsCSS.card}>
                    <div className={'${roomsCSS.Card_front} ${roomsCSS.Card_front1}'}>
                        <button> Junior Suites </button>
                    </div>
                    <div className={roomsCSS.Card_back}>
                        <div className={roomsCSS.price}>
                            <p>5000 br/N</p>
                        </div>
                        <div className={roomsCSS.Card_content}>
                            <h3>VIP rooms</h3>
                            <p> - Daily Cleaning</p>
                            <p> - Home Services</p>
                            <p> - House Keeping</p>
                            <p> - Wifi & Parking</p>
                        </div>
                        <div className={roomsCSS.BookNow}>
                            <button><li><a href="#Home" onClick={(e) => handleNavClick(e, 'Home')}>Book Now</a></li></button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        


       </div>


    );
}

export default Rooms