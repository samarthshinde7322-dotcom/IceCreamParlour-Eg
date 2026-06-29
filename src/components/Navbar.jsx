import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegUser } from "react-icons/fa";
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary pp-navbar">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=140" alt="Logo" width="70" height="30" />
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/offer">Today's churn</Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Franchise</a>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to='/store-loc'>Find us</Link>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <Link to="/login" className='nav-link me-2 mt-1s'><FaRegUser /></Link>
            <input className="form-control me-2" type="search" placeholder="Search flavours" aria-label="Search"/>
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  )
}

export default Navbar