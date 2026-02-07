import React from "react";
import './Contact.css'
const Contact =()=>{

 const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "66fd070c-9881-4729-8368-78472767e1cd");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  
    return(
        <div className="contact">
            <div className="contact-col">
                <h3>send a message</h3>
                <ul>
                    <li>mail</li>
                                        <li>0777380583</li>

                </ul>
                
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label > your name</label>
                    <input type="text"  name="name" placeholder="enter name" required/>
                <label > your numb</label>
                <input type="tel" name="num" placeholder="enter numb" required />
                <label >write your message</label>
                <textarea name="message" rows="6" placeholder="enter msg " required></textarea>
                <button type="submit" className='btn dark-btn'>dz</button>
                </form>
                <span>{result}</span>
            </div>
            
        </div>
    )
}
export default Contact