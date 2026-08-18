import React from 'react'
import {Link} from 'react-router-dom'

function Certificates() {
  return (
    <div className="certificate-main-section">
        <h1>Certifications</h1>
        <div className="certificates-section">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnqlKpEJsE-YlaRhM8RpzcEjfZWkOXRM6BRFn4vg0JIWzyoQ8RKWg3t0w&s=10" className="certificates-logo"></img>
            <div>
             
            <h2>Nptel</h2>
            <h3>Joy of Computing using python</h3>
            </div>
            <div>
              <Link to="/certificate/nptel">
                <button className='certificate-button'>View Certificate</button>
                </Link>

            </div>
        </div>

        <div className="certificates-section">
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/65/HackerRank_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original" className="certificates-logo"></img>
            <div>
            <h2>HackerRank</h2>
            <h3>Python Basic Certifcate</h3>
            </div>
            <div>
              <Link to='/certificate/hackerrank'>
                <button className='certificate-button'>View Certificate</button>
                </Link>
            </div>
        </div>

        <div className="certificates-section">
            <img src="https://play-lh.googleusercontent.com/vunM-bQfA4bfpULNS9m3jndrvKLyQcWeVlHFORJFhmIFBmdY4LBEOOxuqMbfS3-n7e40oUE2oU98C6z1kKzCWA" className="certificates-logo"></img>
            <div>
            <h2>Codegnan</h2>
            <h3>Full Stack Development training.</h3>
            </div>
            <div>
                <button className='certificate-button'>View Certificate</button>
            </div>
        </div>
        

    </div>
  )
}
export default Certificates