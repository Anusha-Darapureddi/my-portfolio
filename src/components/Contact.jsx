import React from 'react'
import { Link } from 'react-router-dom'

function Contact() {
  return (
    <div className="contact-main-section">
        <div className="contact-details">
        <h3>GET IN TOUCH</h3>
        <h1>Contact Me</h1>
        <h5>I'm currently looking for opportunities where I can learn ,contribute,<br />and grow as a software developer.Feel free to reach out!</h5>
        </div>
        <div className="contact-section">
            <div className="email-section">
                <i className="bi bi-envelope icon-logo"></i>
                <h2>Email</h2>
                <h3>anushadarapureddi3@gmail.com</h3>
                <Link to='/email'>
                <button className="email-button">
                    <i className="bi bi-envelope email-logo"></i> Email Me
                </button>
                </Link>
            </div>

             <div className="email-section">
                <i className="bi bi-telephone icon-logo"></i>
                <h2>Phone</h2>
                <h3>+91 6305897665</h3>
                <Link to='/phone'>
                <button className="email-button">
                   <i className="bi bi-telephone email-logo"></i> Call Me
                </button>
                </Link>
            </div>

             <div className="email-section">
                <i className="bi bi-linkedin icon-logo"></i>
                <h2>LinkedIn</h2>
                <h3>https://www.linkedin.com/in/anusha-darapureddi/</h3>
                <Link to='/linkedin'>
                <button className="email-button">
                   <i className="bi bi-linkedin email-logo"></i> view Profile
                </button>
                </Link>
            </div>

             <div className="email-section">
                <i className="bi bi-github icon-logo"></i>
                <h2>GitHub</h2>
                <h3>https://github.com/Anusha-Darapureddi</h3>
                <Link to='/github'>
                <button className="email-button">
                  <i className="bi bi-github email-logo"></i>  view Profile
                </button>
                </Link>
            </div>
        </div>
        
        <h2 style={{textAlign:"center"}}>I'd love to hear from you!</h2>
        <h5 style={{textAlign:"center"}}>Let's connect and build something amazing together.</h5>
        <a href='/resume.pdf' download>
        <div className="resume-section">
        <button className="resume-button"><i className="bi bi-download email-logo"></i> Download resume</button>
        </div>
        </a>

       <hr style={{border:"1px solid grey"}}></hr>
        
        <div className="footer-section">
          <h5 >2026 Anusha Darapureddi.All rights reserved.</h5>
          <h5>Built with <i className="bi bi-heart-fill heart-logo"></i> using <span style={{color:"#8B5CF6"}}> React</span></h5>
        </div>
    </div>
  )
}

export default Contact