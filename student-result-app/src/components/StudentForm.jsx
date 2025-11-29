// src/components/StudentForm.jsx
// Form for adding and editing students

import React, { useState, useEffect } from 'react';
import '../styles/StudentForm.css';

const StudentForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    section: 'A',
    marks: '',
    grade: 'A'
  });

  // If editing, populate form with initial data
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!formData.name.trim()) {
      alert('Please enter student name');
      return;
    }
    if (!formData.marks || isNaN(formData.marks) || formData.marks < 0 || formData.marks > 100) {
      alert('Please enter valid marks (0-100)');
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="form-container">
      <h2>{initialData ? 'Edit Student' : 'Add New Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Student Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter student name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="section">Section *</label>
          <select
            id="section"
            name="section"
            value={formData.section}
            onChange={handleChange}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="marks">Marks (0-100) *</label>
          <input
            type="number"
            id="marks"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            placeholder="Enter marks"
            min="0"
            max="100"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="grade">Grade *</label>
          <select
            id="grade"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
          >
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="F">F</option>
          </select>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn btn-primary">
            {initialData ? 'Update Student' : 'Add Student'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
