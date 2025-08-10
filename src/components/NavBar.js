import React from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

function NavBar() {
  return (
    <nav className="NavBar.js">
      <div className="Logo.jpeg">NS</div>
      <ul>
        <li><Link to="/Home.js">Home</Link></li>
        <li><Link to="/About.js">About Me</Link></li>
        <li><Link to="/Projects.js">Projects</Link></li>
        <li><Link to="/Services.js">Services</Link></li>
        <li><Link to="/Contacts.js">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default NavBar;
