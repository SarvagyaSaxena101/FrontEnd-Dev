// src/components/StudentList.jsx
// Displays all students in a table with action buttons

import React from 'react';
import '../styles/StudentList.css';

const StudentList = ({ students, onEdit, onDelete, onViewDetails, onAddNew, onLoadStudents }) => {
  return (
    <div className="list-container">
      <div className="list-header">
        <h2>Student Results</h2>
        <div className="list-actions">
          <button className="btn btn-success" onClick={onLoadStudents}>
            Load Students
          </button>
          <button className="btn btn-primary" onClick={onAddNew}>
            Add Student
          </button>
        </div>
      </div>

      {students.length === 0 ? (
        <p className="no-data">No students found. Click "Load Students" to fetch data.</p>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>
                  <span className={`grade-badge grade-${student.grade.replace('+', 'plus')}`}>
                    {student.grade}
                  </span>
                </td>
                <td className="action-buttons">
                  <button
                    className="btn btn-info"
                    onClick={() => onViewDetails(student)}
                    title="View Details"
                  >
                    View
                  </button>
                  <button
                    className="btn btn-warning"
                    onClick={() => onEdit(student)}
                    title="Edit Student"
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
                        onDelete(student.id);
                      }
                    }}
                    title="Delete Student"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentList;
