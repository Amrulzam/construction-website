import React from 'react';
import './About.css';
import pic2 from '../../assets/about/pic2.jpg';

const About = () => {
  return (
    <div className='about-wrapper'>

        <div className="about-body">
          <h2>ABOUT</h2>
          <p>
              I'm a paragraph. Click here to add your own text and edit me. It’s easy.
              Just click “Edit Text” or double click me to add your own content and make changes to the font.
              Feel free to drag and drop me anywhere you like on your page.
              I’m a great place for you to tell a story and let your users know a little more about you.
              ​This is a great space to write long text about your company and your services.
              You can use this space to go into a little more detail about your company.
              Talk about your team and what services you provide. Tell your visitors the story of how you
              came up with the idea for your business and what makes you different from your competitors.
              Make your company stand out and show your visitors who you are.
          </p>
        </div>
        <img src={pic2} alt="" />
    </div>
  )
}

export default About
