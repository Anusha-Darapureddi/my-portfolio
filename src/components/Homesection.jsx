import React from 'react'
import { Link } from 'react-router-dom'
function Homesection() {
  return (
    <div>
    <div className="homesection-top">
        <div className="homesection">
        <h3><span style={{color:"#8B5CF6",fontWeight:"bold"}}>Hello,I'm</span></h3>
        <h1>Anusha <span style={{color:"#8B5CF6"}}>Darapureddi</span></h1>
        <h4>Aspiring Full Stack Developer</h4>
        <h5>I built responsive and user-friendly web application and enjoy solving real-world problems with technology.</h5>
        
        <Link to='/projects/page'>
        <button className="button-section1">View My Work<i className="bi bi-arrow-right" style={{paddingLeft:"5px"}}></i></button>
        </Link>
        <Link to='/contact/page'>
        <button className="button-section2">Contact Me <i className="bi bi-envelope" style={{paddingLeft:"5px"}}></i></button>
        </Link>
        <div className="bootstrap-icons">
          <Link to='/linkedin'>
        <i className="bi bi-linkedin bootstrap-linkedin" ></i>
        </Link>
        <Link to='/github'>
        <i className="bi bi-github bootstrap-github"></i>
        </Link>
        <Link to='/email'>
        <i className="bi bi-envelope bootstrap-mail"></i>
        </Link>
        </div>
        </div>
     
        <div>
            <img src="https://img.magnific.com/premium-photo/anime-girl-programmer-working-computer-with-code-screen_1282444-131494.jpg"></img>
        </div>
       

    </div>
     
      <div className="what-do-section">
          <h1 style={{padding:"20px"}}> <i class="bi bi-person-workspace icon-logo"></i> What I Do</h1>
          <div className="what-do">
          <div className="webdevelopment">
          <i className="bi bi-globe2 icon-logo"></i>
          <h3>Web Development</h3>
          <h5>Building responsive and interactive websites with clean and efficient code.</h5>
        </div>

        <div className="webdevelopment">
          <i className="bi bi-stack icon-logo"></i>
          <h3>Full Stack Solutions</h3>
          <h5>Developing complete web applications using modern technologies.</h5>
        </div>

        <div className="webdevelopment">
          <i className="bi bi-puzzle icon-logo"></i>
          <h3>Problem Solving</h3>
          <h5>Solving real-world problems with logical thinking and best experience.</h5>
        </div>

        <div className="webdevelopment">
          <i className="bi bi-book icon-logo"></i>
          <h3>Continuous Learning</h3>
          <h5>Exploring new technologies and improving my skills every day.</h5>
        </div>

        </div>


{/*  Skills section */}
        <div style={{paddingLeft:"20px",paddingRight:"20px"}}>
          <h1 style={{paddingTop:"30px"}}> <i className="bi bi-tools icon-logo"></i> Tech I Work With</h1>
          <hr style={{ border: "1px solid grey", }}></hr>
           <div className="skills1">
        
        <div>
          <img src="https://logos-world.net/wp-content/uploads/2021/10/Python-Emblem.png"className="python-logo"></img>
        <h3>Python</h3>
        </div>
 
        <div >
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/960px-HTML5_logo_and_wordmark.svg.png" className="html-logo"></img>
        <h3 style={{paddingLeft:"10px"}}>HTML</h3>
        </div>
        <div>
          <img src="https://cdn.freebiesupply.com/logos/large/2x/css3-logo-png-transparent.png" className="css-logo"></img>
        <h3>CSS</h3>
        </div>
        <div>
        <img src="https://logos-world.net/wp-content/uploads/2023/02/JavaScript-Symbol.png" className="js-logo"></img>
        <h3>Javascript</h3>
        </div>
        <div>
          <img src="https://pluspng.com/img-png/react-logo-png-react-js-logo-history-design-history-and-evolution-5500x3094.png" className="react-logo"></img>
        <h3>React.js</h3>
        </div>
        
        <div>
          <img src="https://ajeetchaulagain.com/static/7cb4af597964b0911fe71cb2f8148d64/87351/express-js.png" className="express-logo"></img>
        <h3>Express.js</h3>
        </div>
        <div>
          <img src="https://www.opc-router.de/wp-content/uploads/2021/03/mongodb_thumbnail.png" className="mongo-logo"></img>
        <h3>MongoDB</h3>
        </div>
        <div>
          <img src="https://pngimg.com/uploads/mysql/mysql_PNG22.png" className="sql-logo"></img>
        <h3>MySql</h3>
        </div>
        <div>
          <img src="https://3.bp.blogspot.com/-xhNpNJJyQhk/XIe4GY78RQI/AAAAAAAAItc/ouueFUj2Hqo5dntmnKqEaBJR4KQ4Q2K3ACK4BGAYYCw/s1600/logo%2Bgit%2Bicon.png" className="git-logo"></img>
        <h3>Git</h3>
        </div>
        
         </div>

         
         <h1 style={{paddingLeft:"15px",paddingBottom:"20px",paddingTop:"30px"}}><i className="bi bi-info-circle icon-logo"></i>Quick Info</h1>
          <div className="details">

         <div className="overall">
           <i className="bi bi-backpack education-icon"></i>
           <h3>Education</h3>
           <h5>B.Tech ECE</h5>
           <h5>Dr. L. Bullayya College</h5>
         </div>

         <div className="overall">
           <i className="bi bi-star cgpa-icon"></i>
           <h3>CGPA</h3>
           <h5>8.72/10</h5>
         </div>

         <div className="overall">
           <i className="bi bi-bullseye focus-icon"></i>
           <h3>Focus</h3>
          <h5>Full Stack Web Development</h5>
        </div>

         <div className="overall">
          <i className="bi bi-geo-alt location-icon"></i>
          <h3>Location</h3>
          <h5>Visakhapatnam, India</h5>
        </div>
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

export default Homesection