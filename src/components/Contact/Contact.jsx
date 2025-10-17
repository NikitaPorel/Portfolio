import React from 'react'
import './Contact.css';
import git from '../../assets/git.png';
import Linkedin from '../../assets/Linkedin.png';
import emailjs from '@emailjs/browser';
import { useRef } from 'react';


const Contact = () => {
    const form = useRef();
    const sendEmail = (e) => {
    e.preventDefault();
    
    emailjs.sendForm('service_3r3q2v1', 'template_qjtcoqr', form.current, {publicKey: 'ZV4jpBR-Th0qaDbN5'})
        .then((result) => {
              console.log(result.text);
        },  (error) => {
              console.log(error.text);
        });
    };

    return (
    <section id='contactPage'>
        <div id="contact">
            <h1 className="contactPageTitle">Contact Me</h1>
            <span className="contactDesc">Please fill out the form below to discuss any work opportunity</span>
            <form className="contactForm" ref={form} onSubmit={sendEmail}>
                <input type="text" className="name" placeholder='Your Name' name='your_name'/>
                <input type="text" className="email" placeholder='Your Email' name='your_email'/>
                <textarea className='msg' name="message" rows="5" placeholder='Your Message'></textarea>
                <button type='submit' value='send' className="submitBtn">Submit</button>
                <div className="links">
                    <a href="https://www.linkedin.com/in/nikita-porel-5018b9286/" target="_blank" rel="noopener noreferrer">
                    <img src={Linkedin} alt="Linkedin" className="link" style={{ width: '20px', height: '25px' }} />
                    </a>
                    
                    <a href="https://github.com/NikitaPorel" target="_blank" rel="noopener noreferrer">
                    <img src={git} alt="git" className="link" style={{ width: '30px', height: '30px' }}  />
                    </a>

                </div>
            </form>
        </div>
      
    </section>
  )
}

export default Contact
