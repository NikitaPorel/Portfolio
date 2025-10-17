import React from 'react';
import './Intro.css';
import bg2 from '../../assets/bg2.jpg';
import {Link} from 'react-scroll'

const Intro = () => {

  const handleClick = () => {
    window.open('/NikitaPorel.pdf', '_blank');
  };

  
  return (
    <section id="intro">
        <div className="introContent">
          <span className="introText">Hi, I'm <span className='introName'>Nikita Porel</span><br/><span className='introAbt'>MERN Stack Developer</span></span>
          <p className='introPara'>HTML | CSS | JavaScript | React.js | <br/>Node.js | Express.js | MongoDB |</p>
          <Link><button className="btn" onClick={handleClick}>Download Resume</button></Link>
        </div>
        <img src={bg2} alt="Profile" className='bg'/>
    </section>
  )

}

export default Intro
