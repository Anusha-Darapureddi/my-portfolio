import React from 'react'

function Aboutsection() {
  return (
    <div className="about-page">

      
      <div className="aboutsection">

        <div className="aboutsection1">
          <h1 style={{ paddingleft:"30px",paddingBottom:"30px",paddingTop:"30px" }}>About Me</h1>

          <h5 style={{paddingTop:"30px"}}>
            I’m Anusha Darapureddi, a B.Tech graduate with a passion for
            building modern and user-friendly web applications. I enjoy
            turning ideas into practical solutions and continuously improving
            my skills through hands-on projects. I have worked on projects
            involving frontend development, backend technologies, and
            databases. I’m currently looking for an opportunity where I can
            apply my knowledge, learn from experienced professionals, and
            grow as a software developer.
          </h5>
          <img src="https://static.vecteezy.com/system/resources/previews/038/974/578/non_2x/ai-generated-professional-portrait-of-a-competent-woman-free-photo.jpg"></img>
        </div>

      

      </div>

      {/* My Strengths */}
      <div className="strength-section">

        <h1 style={{ paddingLeft: "30px", paddingTop:"30px" ,paddingBottom:"20px" }}>
          My Strengths
        </h1>

        <div className="strength-container">

          <div className="strength">
            <i className="bi bi-bullseye target-icon"></i>
            <h3>Goal-Oriented</h3>
            <h4>
              I set goals and stay focused on achieving them consistently.
            </h4>
          </div>

          <div className="strength">
            <i className="bi bi-lightbulb-fill target-icon"></i>
            <h3>Problem Solver</h3>
            <h4>
              I enjoy solving real-world problems with efficient and scalable
              solutions.
            </h4>
          </div>

          <div className="strength">
            <i className="bi bi-people target-icon"></i>
            <h3>Team Player</h3>
            <h4>
              I collaborate effectively and believe in the power of teamwork.
            </h4>
          </div>

          <div className="strength">
            <i className="bi bi-book target-icon"></i>
            <h3>Quick Learner</h3>
            <h4>
              I quickly adapt to new technologies and environments.
            </h4>
          </div>

          <div className="strength">
            <i className="bi bi-clock target-icon"></i>
            <h3>Time Management</h3>
            <h4>
              I prioritize tasks and manage time efficiently to meet deadlines.
            </h4>
          </div>

          <div className="strength">
            <i className="bi bi-emoji-smile target-icon"></i>
            <h3>Positive Attitude</h3>
            <h4>
              I stay motivated, take challenges positively, and keep improving.
            </h4>
          </div>

        </div>
      </div>

      {/* My Journey */}
      <div className="journey">

        <h1 style={{ margin: "0", color: "white" }}>
          My Journey<hr style={{ border: "1px solid grey" }}></hr>
        </h1>

        <div className="journey-content">

          <div className="journey-item">
            <h2>2022</h2>
            <h3>
              Started B.Tech in Electronics and Communication Engineering
              from Dr. Lankapalli Bullayya College of Engineering.
            </h3>
          </div>

          <div className="journey-item">
            <h2>2023</h2>
            <h3>
              Explored web development and built my first few projects.
            </h3>
          </div>

          <div className="journey-item">
            <h2>2024</h2>
            <h3>
              Learned MERN stack and worked on multiple full stack projects.
            </h3>
          </div>

          <div className="journey-item">
            <h2>2025</h2>
            <h3>
              Continuing to learn, build, and grow as a better developer.
            </h3>
          </div>

          <hr style={{border:"1px solid grey"}}></hr>
        <div className="footer-section">
          <h5 >2026 Anusha Darapureddi.All rights reserved.</h5>
          <h5>Built with <i className="bi bi-heart-fill heart-logo"></i> using <span style={{color:"#8B5CF6"}}> React</span></h5>
        </div>
        </div>
      </div>
       
    </div>
  )
}

export default Aboutsection