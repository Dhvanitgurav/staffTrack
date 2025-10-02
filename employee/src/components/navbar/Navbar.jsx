import React from 'react'
import './Navbar.css';
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-gradient fixed-top">
                <div className="container">
                    <a className="navbar-brand logo" href="#">
  <i className="bi bi-person-badge me-2"></i>

  StaffTrack
</a>

                    
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav2">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    
                    <div className="collapse navbar-collapse" id="navbarNav2">
                        <ul className="navbar-nav ms-auto">
                           
                            
                           <li className="nav-item">
                                <a className="btn btn-outline-light ms-2" href="#">Register</a>
                            </li>
                            <li className="nav-item">
                                <a className="btn btn-outline-light ms-2" href="#">Login</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
  )
}

export default Navbar;