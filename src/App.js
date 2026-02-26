import React, { useRef, useEffect, useState} from 'react';
import './App.css';
import video from './assets/background-video.mp4';
import logo from './assets/Screenshot 2024-10-12 135656.png';
import pic1 from './assets/about/pic1.jpg';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

import {Link} from 'react-scroll';

import Home from './components/home/Home';
import Services from './components/services/Services';
import About from './components/about/About';
import Projects from './components/projects/Projects';
import Contact from './components/contact/Contact';



function App() {

  const home = useRef();
  const services = useRef();
  const about = useRef();
  const projects = useRef();
  const contact = useRef();

  const [isOpen,setIsOpen]= useState(false);
  const setToggle= ()=>{
    if(isOpen){
      setIsOpen(false);
    }else{
      setIsOpen(true);
    }
  }

  const box = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          } else {
            entry.target.classList.remove('animate');
          }
        });
      },
      { threshold: 0.4 } // 40% of the element must be visible
    );

    if (box.current) {
      observer.observe(box.current);
    }

    // Cleanup observer on component unmount
    return () => {
      if (box.current) {
      }
    };
  }, []);

  const handleScroll = (ref)=>{
    ref.current.scrollIntoView({behavior: 'smooth'});
  }

  return (
    <div className="app-wrapper">

      <div className='main-header'>
        <video className='custom-video ' autoPlay loop>
          <source src={video} type='video/mp4' />
        </video>
      </div>

      <div className='main-body'>

        <div className='nav-bar'>

          <div className='nav-logo'>
            <img src={logo} />
          </div>

          {/* nav wrapper */}
          <div className='out-wrapper'>

            {/* nav 1 */}
            <div className={isOpen?'hide':'show nav-items'}>
              <ul>
                <li ><Link to='home' smooth={true} duration={500}>Home</Link></li>
                <li ><Link to='services' smooth={true} duration={500}>Services</Link></li>
                <li ><Link to='about' smooth={true} duration={500}>About</Link></li>
                <li><Link to='projects' smooth={true} duration={500}>Projects</Link></li>
                <li ><Link to='contact' smooth={true} duration={500}>Contact</Link></li>
              </ul>
            </div>

            {/* nav 2 */}
            <div className={isOpen?'show nav-items-2':'hide'}>
              <CloseIcon className={isOpen?'show close-icon':'hide'} onClick={()=>setToggle()}/>
              <ul>
                <li ><Link to='home' smooth={true} duration={500} onClick={()=>{setToggle()}}>Home</Link></li>
                <li ><Link to='services' smooth={true} duration={500} onClick={()=>{setToggle()}}>Services</Link></li>
                <li ><Link to='about' smooth={true} duration={500} onClick={()=>{setToggle()}}>About</Link></li>
                <li><Link to='projects' smooth={true} duration={500} onClick={()=>{setToggle()}}>Projects</Link></li>
                <li ><Link to='contact' smooth={true} duration={500} onClick={()=>{setToggle()}}>Contact</Link></li>
              </ul>
            </div>
          </div>

          <div onClick={()=>{setToggle()}} className={isOpen?'hide ':'show header-menu-icon'} >
            <MenuIcon className='header-menu-icon' />
          </div>

        </div>

        <div className='home' id='home'>
          <Home />
        </div>
        <div className='services'  id='services'>
          <Services />
        </div>
        <div className='about'  id='about'>
          <About />
        </div>


        <div className='info-bar'>
          <ul className='info-items' ref={box}>
            <li className='info-item'>
              <h2>2022</h2>
              <h4>Year Established</h4>
            </li>
            <li className='info-item'>
              <h2>206</h2>
              <h4>Projects Completed</h4>
            </li>
            <li className='info-item'>
              <h2>870</h2>
              <h4>Contractors Appointed</h4>
            </li>
            <li className='info-item'>
              <h2>26</h2>
              <h4>Awards Won</h4>
            </li>
          </ul>
        </div>

        <div className='projects' id='projects'>
          <Projects />
        </div>
        <div className='contact' id='contact'>
          <Contact />
        </div>

      </div>
    </div>
  );
}

export default App;
