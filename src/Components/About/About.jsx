import React from "react";
import'./About.css'
import photo4 from'../../assets/photo4.jpg'
const About =() =>{
return(
<div className="about">
    <div className="about-left">

<img src={photo4} alt="aboutus" />
    </div>
        <div className="about-right">
<h3>ABOUT US</h3>
<h2>Welcome to ror_store_dz – Your Destination for Timeless Style</h2>
<p>At ror_store_dz we believe that a great watch is more than just a way to tell time — it’s a statement of personality, elegance, and confidence. Our mission is to bring you a curated collection of premium-quality watches that combine modern design with classic craftsmanship.

Whether you're looking for a sleek everyday piece, a bold luxury timepiece, or a thoughtful gift, we have something for everyone. We work hard to offer watches that not only look amazing but also last for years — all at accessible prices.</p>

        </div>


</div>
)
}
export default About