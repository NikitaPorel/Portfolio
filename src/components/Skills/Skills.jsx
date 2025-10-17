import React from 'react'
import './Skills.css';
import mern from '../../assets/mern.png';
import frontend from '../../assets/frontend.png'
import backend from '../../assets/backend.png'
const Skills = () => {
  return (
    <section id="skills">
        <span className="skillTitle">About Me</span>
        <span className="skillDesc">Hey there! I’m a MERN Stack Developer who loves bringing ideas to life through code. 
            From designing intuitive UIs with React.js to building robust backends with Node.js and Express, I thrive on 
            creating complete, end-to-end web applications. I’m constantly learning, experimenting, and improving — because 
            for me, development is not just a profession, it’s a passion to build and innovate every single day.</span>
        <div className="skillsBars">
            
            <div className="skillsBar">
            <img src={frontend} alt="frontend" className="skillBarImg" />   
                <div className="skillBarText">
                    <h2>Front-End</h2>
                    <p>Experienced in building dynamic and interactive user interfaces using React.js and JavaScript ES6+. I emphasize component-based architecture, performance optimization, and intuitive UX design.</p>
                </div>  
            </div>          
            <div className="skillsBar">
                <img src={backend} alt="backend" className="skillBarImg" />
                <div className="skillBarText">
                    <h2>Back-End</h2>
                    <p>Proficient in creating RESTful APIs and server-side logic using Node.js and Express.js. I integrate MongoDB databases efficiently, ensuring scalability, security, and smooth communication between front-end and back-end systems.</p>
                </div>
            </div>
            <div className="skillsBar">
                <img src={mern} alt="mern" className='skillBarImg'/>
                <div className="skillBarText">
                    <h2>MERN Stack</h2>
                    <p>specialize in building efficient, scalable web applications using the MERN Stack — React.js, Node.js, Express.js, and MongoDB.
                        My focus is on writing clean, optimized code that delivers seamless performance and great user experiences.</p>
                </div>
            </div>
        </div>
    </section>
    );
}

export default Skills
