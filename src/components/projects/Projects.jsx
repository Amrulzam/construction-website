import React from 'react';
import './Projects.css';
import pic1 from '../../assets/projects/pic1.png';
import pic2 from '../../assets/projects/pic2.png';
import pic3 from '../../assets/projects/pic3.png';
import pic4 from '../../assets/projects/pic4.png';

import FavoriteIcon from '@mui/icons-material/Favorite';
import IosShareIcon from '@mui/icons-material/IosShare';

const Projects = () => {


  return (
    <div className='project-wrapper'>
        <h1> PROJECTS</h1>
        <div className="project-pics">
            <div>
                <img src={pic1} alt="" />
                <div className="like-icon">
                    <FavoriteIcon />
                    <IosShareIcon />
                </div>

            </div>
            <div>
                <img src={pic2} alt="" />
                <div className="like-icon">
                    <FavoriteIcon />
                    <IosShareIcon />
                </div>
            </div>
        </div>
        <div className="project-pics">
            <div>
                <img src={pic3} alt="" />
                <div className="like-icon">
                    <FavoriteIcon />
                    <IosShareIcon />
                </div>
            </div>
            <div>
                <img src={pic4} alt="" />
                <div className="like-icon">
                    <FavoriteIcon />
                    <IosShareIcon />
                </div>
            </div>
        </div>

    </div>
  )
}

export default Projects
