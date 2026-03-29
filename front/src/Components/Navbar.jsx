import React from 'react'
import {Link,NavLink} from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
function Navbar() {
  
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div className="container-fluid">
            <Link className="navbar-brand" to="/">ElectroShop</Link>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
                        </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/Products">Products</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/Contact">Contact</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/About">About</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/Cart">Cart <i className="bi bi-cart"></i></NavLink>
                    </li>
                </ul>
                <ThemeToggle />
            </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
