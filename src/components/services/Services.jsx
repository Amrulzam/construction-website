import React from 'react';
import './Services.css';

import pic1 from '../../assets/servicePics/pic1.png';
import pic2 from '../../assets/servicePics/pic2.png';
import pic3 from '../../assets/servicePics/pic3.png';

const Services = () => {
  return (
    <div className='service-wrapper'>
        <div className="service-heading">
            <h2>SERVICES</h2>
        </div>
        <div className="service-body">
            <ul className="service-cards">
                <li className="service card">
                    <img src={pic1} alt="pic-1" />
                    <h3>
                        Preconstruction Planning
                    </h3>
                    <p>
                        I'm a paragraph. Click here to add your own text and edit me. It’s easy.
                        Just click “Edit Text” or
                        double click me to add your own content and make changes to the font.
                    </p>
                </li>
                <li className="service card">
                    <img src={pic2} alt="pic-1" />
                    <h3>
                        Architectural
                        Modelling
                    </h3>
                    <p>
                        I'm a paragraph. Click here to add your own text and edit me. It’s easy.
                        Just click “Edit Text” or double click me to add your own content and make changes to the font.
                    </p>
                </li>
                <li className="service card">
                    <img src={pic3} alt="pic-1" />
                    <h3>
                        Construction
                        Management
                    </h3>
                    <p>
                        I'm a paragraph. Click here to add your own text and edit me. It’s easy.
                        Just click “Edit Text” or double click me to add your own content and make changes to the font.
                    </p>
                </li>

            </ul>
        </div>
    </div>
  )
}

export default Services
