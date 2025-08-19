import React, { useState, useEffect } from 'react';
import './RankingList.css';

function RankingList() {
  const [students, setStudents] = useState([]);
  const [sortBy, setSortBy] = useState('percentage');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    const loadStudents = () => {
      const storedStudents = JSON.parse(localStorage.getItem('students') || '[]');
      setStudents(storedStudents);
    };

    loadStudents();
    // Add event listener for storage changes
    window.addEventListener('storage', loadStudents);
    return () => window.removeEventListener('storage', loadStudents);
  }, []);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const sortedStudents = [...students].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  const getSortIcon = (field) => {
    if (sortBy !== field) return '↕';
    return sortOrder === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="ranking-list">
      <h1>Student Rankings</h1>
      
      <div className="sort-controls">
        <button 
          className={`sort-button ${sortBy === 'percentage' ? 'active' : ''}`}
          onClick={() => handleSort('percentage')}
        >
          Sort by Percentage {getSortIcon('percentage')}
        </button>
        <button 
          className={`sort-button ${sortBy === 'name' ? 'active' : ''}`}
          onClick={() => handleSort('name')}
        >
          Sort by Name {getSortIcon('name')}
        </button>
      </div>

      {students.length === 0 ? (
        <div className="no-data">No student records found</div>
      ) : (
        <div className="ranking-table-container">
          <table className="ranking-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Admission Number</th>
                <th>Class</th>
                <th>Total Marks</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((student, index) => (
                <tr key={student.id} className={index < 3 ? `top-${index + 1}` : ''}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.admissionNumber}</td>
                  <td>{student.class}</td>
                  <td>{Object.values(student.marks).reduce((sum, mark) => sum + Number(mark), 0)}</td>
                  <td>{student.percentage.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RankingList; 