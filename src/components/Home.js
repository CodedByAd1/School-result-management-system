import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to School Result System</h1>
        <p>Manage and track student results efficiently</p>
      </div>
      
      <div className="features-grid">
        <div className="feature-card">
          <h2>Add Student</h2>
          <p>Add new student profiles with their academic information</p>
          <Link to="/add-student" className="feature-button">Add Student</Link>
        </div>
        
        <div className="feature-card">
          <h2>View Marksheet</h2>
          <p>Access detailed marksheets using admission numbers</p>
          <Link to="/view-marksheet" className="feature-button">View Marksheet</Link>
        </div>
        
        <div className="feature-card">
          <h2>Ranking List</h2>
          <p>Check the ranking of students based on their performance</p>
          <Link to="/ranking" className="feature-button">View Rankings</Link>
        </div>
      </div>
    </div>
  );
}

export default Home; 