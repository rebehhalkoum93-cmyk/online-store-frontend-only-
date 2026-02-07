import React from "react";
import'./Programs.css'
import photo1 from '../../assets/photo1.jpg' 
import photo2 from '../../assets/photo2.jpg'
import photo3 from '../../assets/photo3.jpg'
const Programs =() =>{
return(
<div className="programs">
    <div className="program">
       <button className="btnwatch"><img src={photo1} alt="casio" /></button> 
    </div>
     <div className="program">
       <button className="btnwatch"><img src={photo2} alt="patek" /></button> 
    </div>
     <div className="program">
       <button className="btnwatch"><img src={photo3} alt="rolex" /></button> 
    </div>
</div>
)
}
export default Programs