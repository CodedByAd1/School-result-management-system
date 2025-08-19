import React, { useState } from 'react';
import './ViewMarksheet.css';

function ViewMarksheet() {
  const [admissionNumber, setAdmissionNumber] = useState('');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    setError('');
    setStudent(null);

    const students = JSON.parse(localStorage.getItem('students') || '[]');
    const foundStudent = students.find(s => s.admissionNumber === admissionNumber);

    if (foundStudent) {
      setStudent(foundStudent);
    } else {
      setError('No student found with this admission number');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="view-marksheet">
      <h1>View Student Marksheet</h1>
      
      <form onSubmit={handleSearch} className="search-form">
        <div className="form-group">
          <label htmlFor="admissionNumber">Enter Admission Number</label>
          <div className="search-input-group">
            <input
              type="text"
              id="admissionNumber"
              value={admissionNumber}
              onChange={(e) => setAdmissionNumber(e.target.value)}
              placeholder="Enter admission number"
              required
            />
            <button type="submit">Search</button>
          </div>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {student && (
        <div className="marksheet">
          <div className="marksheet-header">
            <h2>Student Marksheet</h2>
            <div className="school-info">
              <h3>School Result System</h3>
              <p>Academic Year 2023-2024</p>
            </div>
          </div>

          <div className="student-info">
            <div className="info-grid">
              <div className="info-item">
                <label>Name:</label>
                <span>{student.name}</span>
              </div>
              <div className="info-item">
                <label>Admission Number:</label>
                <span>{student.admissionNumber}</span>
              </div>
              <div className="info-item">
                <label>Class:</label>
                <span>{student.class}</span>
              </div>
              <div className="info-item">
                <label>Roll Number:</label>
                <span>{student.rollNo}</span>
              </div>
              <div className="info-item">
                <label>Date of Birth:</label>
                <span>{formatDate(student.dob)}</span>
              </div>
            </div>
          </div>

          <div className="marks-table">
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Marks Obtained</th>
                  <th>Maximum Marks</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>English</td>
                  <td>{student.marks.english}</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>Mathematics</td>
                  <td>{student.marks.mathematics}</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>Physics</td>
                  <td>{student.marks.physics}</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>Chemistry</td>
                  <td>{student.marks.chemistry}</td>
                  <td>100</td>
                </tr>
                <tr>
                  <td>Computer Science</td>
                  <td>{student.marks.computerScience}</td>
                  <td>100</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>Total</td>
                  <td>{Object.values(student.marks).reduce((sum, mark) => sum + Number(mark), 0)}</td>
                  <td>500</td>
                </tr>
                <tr>
                  <td colSpan="2">Percentage</td>
                  <td>{student.percentage.toFixed(2)}%</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="marksheet-footer">
            <div className="signature-section">
              <div className="signature">
                <div className="signature-line"></div>
                <p>Class Teacher</p>
              </div>
              <div className="signature">
                <div className="signature-line"></div>
                <p>Principal</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewMarksheet; 