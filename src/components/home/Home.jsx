import React from 'react';
import './Home.css';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';


const Home = () => {
  return (
    <div className='home-wrapper'>
        <div className="heading">
            <h1>LEADERS IN QUALITY CONSTRUCTION AND INFRASTRUCTURE </h1>
        </div>
        <div className="heading-icon">
            <KeyboardArrowDownIcon className='large-icon'/>
        </div>
    </div>
  )
}

export default Home
