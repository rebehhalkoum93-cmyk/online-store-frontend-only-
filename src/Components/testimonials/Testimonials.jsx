import React, { useRef } from "react";
import './Testimonials.css'
import next from"../../assets/next.png"
import back from"../../assets/back.png"
import p1 from "../../assets/p1.jpg"
import p2 from "../../assets/p2.jpg"
import p3 from "../../assets/p3.jpg"
import p4 from "../../assets/p4.jpg"

const Testimonials =()=>{
    const slider=useRef();
    let tx=0;
const slideright=()=>{
if(tx >-75){
    tx -= 25
}
slider.current.style.transform=`translateX(${tx}%)`

}
const slideleft=()=>{

if(tx <0){
    tx += 25
}
slider.current.style.transform=`translateX(${tx}%)`
    
}
return(
    <div className="testimonials">
<img src={next} alt="" className="next-btn" onClick={slideright}/>
<img src={back} alt="" className="back-btn" onClick={slideleft}/>
<div className="slider">
    <ul ref={slider}>
        <li>
            <div className="slide">
                <div className="userinfo">
                    <img src={p1} alt="" />
                    <div>
                        <h3>tissot</h3>
                        <span>2800 DA</span>
                    </div>
                </div>
            </div>
        </li>
        <li> <div className="slide">
                <div className="userinfo">
                    <img src={p2} alt="" />
                    <div>
                        <h3>tissot</h3>
                        <span>2800 DA</span>
                    </div>
                </div>
            </div></li>
        <li> <div className="slide">
                <div className="userinfo">
                    <img src={p3} alt="" />
                    <div>
                        <h3>rolex</h3>
                        <span>2950 DA</span>
                    </div>
                </div>
            </div></li>
        <li> <div className="slide">
                <div className="userinfo">
                    <img src={p4} alt="" />
                    <div>
                        <h3>pattek </h3>
                        <span>2800 DA</span>
                    </div>
                </div>
            </div></li>
    </ul>
</div>


    </div>
)

}
export default Testimonials