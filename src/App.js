import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AddStudent from './components/AddStudent';
import ViewMarksheet from './components/ViewMarksheet';
import RankingList from './components/RankingList';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/view-marksheet" element={<ViewMarksheet />} />
            <Route path="/ranking" element={<RankingList />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
