import React from 'react'
import Navbar from '../Navbar/Navbar'
import Intro from '../Intro/Intro'
import Contact from '../Contact/Contact'
import Skills from '../Skills/Skills'
import Footer from '../Footer/Footer'
import Project from '../Project/Project'
import Card from '../Card/Card'
import ecom from '../../assets/ecom.jpg'
import weather from '../../assets/weather.jpg'
import todo from '../../assets/todo.jpg'
// import bg1 from '../../assets/bg1.jpg'

function Home() {
  return (
    <div className='Home'>
      <Navbar/>
      <Intro/>
      <Skills/>
      <Card/>
       <div className='main-Wrap'>
        <Project title={"To Do List"} img={todo} scr="todo" imgStyle={{ width: "300px", height: "240px" }} techStack="HTML, CSS, JS, React.js" techStyle={{color: "black"}}/>
        <Project title={"Weather Web App"} desc={"WEATHER WEB APP"} img={weather} scr="weather" imgStyle={{ width: "300px", height: "240px" }} techStack="HTML, CSS, JS, ReactJS, OpenWeather API" techStyle={{color: "black"}}/>
      </div>
        <Project title={"E-Commerce Website"} desc={"ECOMMERCE WEBSITE"} img={ecom} scr="ecom" imgStyle={{ width: "300px", height: "180px" }} techStack="HTML, CSS, JS, ReactJS, Redux, FakeStore API" techStyle={{color: "black"}}/> 
      <Contact/>
      <Footer/>
    </div>
  )
}

export default Home
