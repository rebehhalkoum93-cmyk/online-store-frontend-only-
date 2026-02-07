import React, { useEffect, useState } from "react";
import rbh from "../../assets/rbh.png"
import './Navbar.css'
const Navbar =()=>{
    const[sticky,setstiky]=useState(false);
    useEffect(()=>{
        window.addEventListener('scroll', ()=>{
            window.scrollY>500 ? setstiky(true):setstiky(false)
        })
    },[])
return(
<nav className={`container ${sticky? 'dark-nav' : ''}`}>
    <img className="logo" src={rbh} alt="logo" />
    <h2>RoR STORE</h2>
<ul>
    <li>home</li>
    <li>products</li>
   
    <li>about us</li>
     <li><button className="btn">contact</button></li>
</ul>


</nav>


)




}
export default Navbar