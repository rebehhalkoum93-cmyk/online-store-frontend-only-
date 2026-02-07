import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Programs from "./Components/Programs/Programs";
import Title from "./Components/Tiltle/Title";
import About from "./Components/About/About";
import Testimonials from "./Components/testimonials/Testimonials";
import Contact from "./Components/Contact/Contact";
const App=()=>{
  return(
<div>

<Navbar/>
<Hero/>
<div className="container">
  <Title/>
  <Programs/>
<About/>
<Testimonials/>
<Title subTitle='contact us' title="get in touch"/>
<Contact/>
</div>

</div>


  )
}
export default App;