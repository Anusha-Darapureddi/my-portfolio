import React from 'react'

function Education() {
  return (
    <div className="education-section">
        <h1><i className="bi bi-mortarboard-fill icon-logo" style={{paddingRight:"10px"}}></i>Education</h1>

        <div className="education"> 
            <h2 style={{color:"#8B5CF6"}}>B.Tech in Electronics and communication Engineering</h2>
            <h2>Dr Lankapalli Bullayya College of Engineering,Visakhapatnam</h2>
            <h2  style={{wordSpacing:"10px"}}>2022-2026 | CGPA:8.72 / 10</h2>
        </div>


        <h1><i className="bi bi-book-fill icon-logo" style={{paddingRight:"10px"}}></i>Other Education</h1>
        <div className="education">
            <h2 style={{color:"#8B5CF6"}}>Intermediate (MPC)</h2>
            <h2 style={{wordSpacing:"10px"}}>2020-2022 | State Board | 908/1000</h2><hr style={{border:"1px solid grey"}}></hr>
            <h2 style={{color:"#8B5CF6"}}>SSC</h2>
            <h2  style={{wordSpacing:"10px"}}>2020 | State Board | 9.5/10</h2>
        </div>

        <hr style={{border:"1px solid grey"}}></hr>
        
        <div className="footer-section">
          <h5 >2026 Anusha Darapureddi.All rights reserved.</h5>
          <h5>Built with <i className="bi bi-heart-fill heart-logo"></i> using <span style={{color:"#8B5CF6"}}> React</span></h5>
        </div>
        
    </div>
  )
}

export default Education