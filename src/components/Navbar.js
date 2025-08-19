import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">School Result System</Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/add-student">Add Student</Link></li>
        <li><Link to="/view-marksheet">View Marksheet</Link></li>
        <li><Link to="/ranking">Ranking List</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar; 