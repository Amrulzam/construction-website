import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className='contact-wrapper'>
        <h1>CONTACT</h1>
        <div className="contact-details">
            <div className="details-left">
                <h4>Inquiries</h4>
                <p>For any inquiries, questions or commendations, please call: 123-456-7890 or fill out the following form</p>
                <h4>Contact Us</h4>

                <form>
                    <label htmlFor="fName">First Name* : </label><br/>
                    <input type='text' name='fName'></input><br/>

                    <label htmlFor="lName">Last Name* : </label><br/>
                    <input type='text' name='lName'></input><br/>

                    <label htmlFor="email">Email* : </label><br/>
                    <input type='email' name='email'></input><br/>

                    <label htmlFor="subject">Subject : </label><br/>
                    <input type='text' name='subject'></input><br/>

                    <label htmlFor="message">Message : </label><br/>
                    <input type='text' name='message'></input><br/>
                </form>
                <div>
                    <button>Submit</button>
                </div>
            </div>
            <div className="details-right">
                <div className="right-top">
                    <h4>Head Office</h4>
                    <p>
                        500 Terry Francine Street
                        San Francisco, CA 94158
                    </p>
                    <p> info@mysite.com </p>
                    <p>  Tel: 123-456-7890 </p>
                    <p> Fax: 123-456-7890</p>
                </div>
                <div className="right-middle">
                    <h2>
                        Employment
                    </h2>
                </div>
                <div className="right-bottom">
                    <p>
                    To apply for a job with Sphere Constuctions,
                    please send a cover letter together with your
                    C.V. to: info@mysite.com
                    </p>
                </div>
            </div>
        </div>

    </div>
  )
}

export default Contact
