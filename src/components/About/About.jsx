import react from 'react';
import aboutCSS from './../About/About.module.css';
import aboutImg from './../../assets/bgdabt.jpg';

function About(){

return(
   
        <div id="AboutUs" className={`${aboutCSS.about_container} section`}>
        <h2>About <span>Us</span></h2>
        <div className={aboutCSS.about_img}>
            <img src={aboutImg} alt="about_image"></img>
        </div>
        <div className={aboutCSS.about_content}>
            <small className="section_Heading">The Hilton Hotel</small>
            <h2 className="section_title">Where Elegance meets <span> Excellance</span></h2>
            <div className={aboutCSS.cards}>
                    <p>100+ <span>Award Wins</span></p>
                    <p>100k+ <span>Visitors visits</span></p>
                    <p>50k+ <span>Events</span></p>
            </div>

        </div>
    </div>


);
}

export default About