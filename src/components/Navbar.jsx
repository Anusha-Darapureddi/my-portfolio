import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className="navbar-section">
        <div>
        <h3>Anusha Darapureddi</h3>
        </div>
        <div className="navbar-section">
          <Link to='/home/page'>
        <h5>Home</h5>
        </Link>
        <Link to='about/page'>
        <h5>About</h5>
        </Link>
        <Link to='skills/page'>
        <h5>Skills</h5>
        </Link>
        <Link to='projects/page'>
        <h5>Projects</h5>
        </Link>
        <Link to='/education/page'>
        <h5>Education</h5>
        </Link>
        <Link to='/certificate/page'>
        <h5>Certificates</h5>
        </Link>
       <Link to='/contact/page'>
        <h5>Contact</h5>
        </Link>
       </div>
    </div>
  )
}

export default Navbar