import React, { useState } from 'react';
import './AddStudent.css';

function AddStudent() {
  const [formData, setFormData] = useState({
    name: '',
    admissionNumber: '',
    class: '',
    rollNo: '',
    dob: '',
    marks: {
      english: '',
      mathematics: '',
      physics: '',
      chemistry: '',
      computerScience: ''
    }
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const calculatePercentage = (marks) => {
    const total = Object.values(marks).reduce((sum, mark) => sum + Number(mark), 0);
    return (total / 500) * 100;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate marks
    const marks = formData.marks;
    const invalidMarks = Object.entries(marks).some(([subject, mark]) => {
      const numMark = Number(mark);
      return isNaN(numMark) || numMark < 0 || numMark > 100;
    });

    if (invalidMarks) {
      setMessage('Please enter valid marks between 0 and 100 for all subjects');
      return;
    }

    // Get existing students or initialize empty array
    const existingStudents = JSON.parse(localStorage.getItem('students') || '[]');
    
    // Check if admission number already exists
    if (existingStudents.some(student => student.admissionNumber === formData.admissionNumber)) {
      setMessage('Student with this admission number already exists');
      return;
    }

    // Calculate percentage
    const percentage = calculatePercentage(formData.marks);

    // Add new student
    const newStudent = {
      ...formData,
      percentage,
      id: Date.now() // Add unique identifier
    };

    // Save to localStorage
    localStorage.setItem('students', JSON.stringify([...existingStudents, newStudent]));
    
    // Reset form and show success message
    setFormData({
      name: '',
      admissionNumber: '',
      class: '',
      rollNo: '',
      dob: '',
      marks: {
        english: '',
        mathematics: '',
        physics: '',
        chemistry: '',
        computerScience: ''
      }
    });
    setMessage('Student added successfully!');
  };

  return (
    <div className="add-student">
      <h1>Add New Student</h1>
      {message && <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>{message}</div>}
      
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-section">
          <h2>Personal Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="admissionNumber">Admission Number</label>
              <input
                type="text"
                id="admissionNumber"
                name="admissionNumber"
                value={formData.admissionNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="class">Class</label>
              <input
                type="text"
                id="class"
                name="class"
                value={formData.class}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="rollNo">Roll Number</label>
              <input
                type="text"
                id="rollNo"
                name="rollNo"
                value={formData.rollNo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input
                type="date"
                id="dob"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Marks (out of 100)</h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="english">English</label>
              <input
                type="number"
                id="english"
                name="marks.english"
                value={formData.marks.english}
                onChange={handleChange}
                min="0"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mathematics">Mathematics</label>
              <input
                type="number"
                id="mathematics"
                name="marks.mathematics"
                value={formData.marks.mathematics}
                onChange={handleChange}
                min="0"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="physics">Physics</label>
              <input
                type="number"
                id="physics"
                name="marks.physics"
                value={formData.marks.physics}
                onChange={handleChange}
                min="0"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="chemistry">Chemistry</label>
              <input
                type="number"
                id="chemistry"
                name="marks.chemistry"
                value={formData.marks.chemistry}
                onChange={handleChange}
                min="0"
                max="100"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="computerScience">Computer Science</label>
              <input
                type="number"
                id="computerScience"
                name="marks.computerScience"
                value={formData.marks.computerScience}
                onChange={handleChange}
                min="0"
                max="100"
                required
              />
            </div>
          </div>
        </div>

        <button type="submit" className="submit-button">Add Student</button>
      </form>
    </div>
  );
}

export default AddStudent; 