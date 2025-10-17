import {useState} from 'react'
import React from 'react'
import './Navbar.css'
import {Link} from 'react-scroll';
import hamburger from '../../assets/Hamburger.png'

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="navbar" >
      <div className="navMenu">
        <Link activeClass='active' to='intro' spy={true} smooth={true} offset={-100} duration={500} className="navMenuListItem" onClick={() =>setShowMenu(!showMenu)}>Home</Link>
        <Link activeClass='active' to='skills' spy={true} smooth={true} offset={-100} duration={500} className="navMenuListItem" onClick={() =>setShowMenu(!showMenu)}>About</Link>
        <Link activeClass='active' to='clients' spy={true} smooth={true} offset={-100} duration={500} className="navMenuListItem" onClick={() =>setShowMenu(!showMenu)}>Projects</Link>
      </div>
      <button className="navMenuBtn" onClick={() => {
        document.getElementById('contact').scrollIntoView({behavior: 'smooth'});
      }}>Contact Me</button>

        <img src={hamburger} alt="Hamburger" className='mobMenu' onClick={() =>setShowMenu(!showMenu)}/>
        <div className="menu" style={{display:showMenu? 'flex': 'none'}}>
        <Link activeClass='active' to='intro' spy={true} smooth={true} offset={-100} duration={500} className="ListItem" onClick={() =>setShowMenu(false)}>Home</Link>
        <Link activeClass='active' to='skills' spy={true} smooth={true} offset={-100} duration={500} className="ListItem" onClick={() =>setShowMenu(false)}>About</Link>
        <Link activeClass='active' to='clients' spy={true} smooth={true} offset={-100} duration={500} className="ListItem" onClick={() =>setShowMenu(false)}>Projects</Link>
        <Link activeClass='active' to='contact' spy={true} smooth={true} offset={-100} duration={500} className="ListItem" onClick={() =>setShowMenu(false)}>Contact</Link>
      </div>
    </nav>
  ) 
}

export default Navbar
