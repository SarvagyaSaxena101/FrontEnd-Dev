// src/components/StudentDetails.jsx
// Shows detailed information about a single student

import React from 'react';
import '../styles/StudentDetails.css';

const StudentDetails = ({ student, onBack }) => {
  if (!student) {
    return <div>No student selected</div>;
  }

  // Calculate grade color based on grade
  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return '#27ae60';
      case 'B':
        return '#3498db';
      case 'C':
        return '#f39c12';
      case 'D':
        return '#e67e22';
      case 'F':
        return '#e74c3c';
      default:
        return '#95a5a6';
    }
  };

  const getMarksPercentage = (marks) => {
    return Math.round((marks / 100) * 100);
  };

  return (
    <div className="details-container">
      <button className="btn btn-secondary back-btn" onClick={onBack}>
        ← Back to List
      </button>

      <div className="details-card">
        <div className="details-header">
          <h2>{student.name}</h2>
          <span 
            className="details-grade" 
            style={{ backgroundColor: getGradeColor(student.grade) }}
          >
            {student.grade}
          </span>
        </div>

        <div className="details-body">
          <div className="detail-row">
            <span className="detail-label">Student ID:</span>
            <span className="detail-value">{student.id}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Section:</span>
            <span className="detail-value">{student.section}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Marks:</span>
            <span className="detail-value">{student.marks} / 100</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Percentage:</span>
            <span className="detail-value">{getMarksPercentage(student.marks)}%</span>
          </div>

          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ 
                width: `${student.marks}%`,
                backgroundColor: getGradeColor(student.grade)
              }}
            ></div>
          </div>

          <div className="detail-row">
            <span className="detail-label">Grade:</span>
            <span className="detail-value" style={{ color: getGradeColor(student.grade) }}>
              {student.grade}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
