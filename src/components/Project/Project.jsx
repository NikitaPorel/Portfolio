import React from 'react'
import './Project.css'

const Project = ({title, img, imgStyle, techStack, techStyle}) => {

  return (
    <>
        <section id="projectPage">
            <div className='main-wrap'>
              <div className='main'>
                <div className='child'>
                <h3 className='title'>{title}</h3>
                <img src={img} alt={title} style={imgStyle} />
            <p style={techStyle}>
              <strong className="tech">Tech Stack:</strong> {techStack}
            </p>
                </div>
              </div>
            </div>
              
        </section>         
    </>
  )
}

export default Project
