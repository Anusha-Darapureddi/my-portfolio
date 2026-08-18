import React from 'react'
import { Link } from 'react-router-dom'
function Projects() {
  return (
    <div className="project-main-section">
        <h1 style={{textAlign:"center"}}>Projects</h1>
        <div className="project-container">
          <div className="project-section">
            <img src="https://media.istockphoto.com/id/1757979214/photo/shopping-cart-full-of-groceries-at-the-supermarket.jpg?s=612x612&w=0&k=20&c=Zn8P5vZbCjuv2dbwrb4H3cnnXlcGkHDDYZZ7V-ssUuI=" className="image-logo"></img>
            <h2>Agri cart</h2>
            <h4>An online grocery shopping web application where users can browse products, add items to the cart, and manage their shopping easily.</h4>
            <div className="project-innersection">
              <div className="project-innersection1">
              <h4>HTML</h4>
              </div>
              <div className="project-innersection1">
              <h4>CSS</h4>
              </div>
              <div className="project-innersection1">
              <h4>Javascript</h4>
              </div>

            </div>
            <Link to="/agricart">
            <button className="project-button"><i className="bi bi-box-arrow-up-right email-logo"></i>Live Demo</button>
           </Link>
           <Link to='/agricartgithub'>
            <button className="project-button"> <i className="bi bi-github email-logo"></i>Github </button>
            </Link>
            </div>


           <div className="project-section">
            <img src="https://t3.ftcdn.net/jpg/02/59/31/70/360_F_259317013_nJJaBgGGzvXMd6cAyLd6yMJtbdnd61wk.jpg" className="image-logo"></img>
            <h2>To-Do List</h2>
            <h4>A simple task management web application where users can add, update, delete, and manage their daily tasks efficiently.</h4>
            <div className="project-innersection">
              <div className="project-innersection1">
              <h4>React</h4>
              </div>
              <div className="project-innersection1">
              <h4>CSS</h4>
              </div>
              <div className="project-innersection1">
              <h4>LocalStorage</h4>
              </div>

            </div>
            <Link to='/todo'>
            <button className="project-button"><i className="bi bi-box-arrow-up-right email-logo"></i>Live Demo</button>
            </Link>
            <Link to='/todogithub'>
            <button className="project-button"> <i className="bi bi-github email-logo"></i>Github </button>
            </Link>
            </div>


           
           <div className="project-section">
            <img src="https://img.magnific.com/free-photo/classroom-class-study-academic-schedule_53876-124509.jpg?semt=ais_test_b&w=740&q=80" className="image-logo"></img>
            <h2>Study-plan</h2>
            <h4>A simple web application to plan and organize study tasks, helping users manage their learning schedule effectively.</h4>
            <div className="project-innersection">
              <div className="project-innersection1">
              <h4>HTML</h4>
              </div>
              <div className="project-innersection1">
              <h4>CSS</h4>
              </div>
              <div className="project-innersection1">
              <h4>Javascript</h4>
              </div>
              <div className="project-innersection1">
              <h4>Express.js</h4>
              </div>
              <div className="project-innersection1">
              <h4>MongoDB</h4>
              </div>

            </div>
            <Link to='/studyplan'>
            <button className="project-button"><i className="bi bi-box-arrow-up-right email-logo"></i>Live Demo</button>
            </Link>
            <Link to='/studyplangithub'>
            <button className="project-button"> <i className="bi bi-github email-logo"></i>Github </button>
            </Link>
            </div>
 
        </div>

         <hr style={{border:"1px solid grey"}}></hr>
        
        <div className="footer-section">
          <h5 >2026 Anusha Darapureddi.All rights reserved.</h5>
          <h5>Built with <i className="bi bi-heart-fill heart-logo"></i> using <span style={{color:"#8B5CF6"}}> React</span></h5>
        </div>
    </div>
  )
}

export default Projects