// src/App.jsx
// Main application component - manages state and view switching

import React, { useState } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentDetails from './components/StudentDetails';
import * as studentService from './services/studentService';
import './styles/App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [currentView, setCurrentView] = useState('list'); // 'list', 'form', 'details'
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Load all students from JSON Server
  const handleLoadStudents = async () => {
    try {
      const data = await studentService.getAllStudents();
      setStudents(data);
      setCurrentView('list');
      alert('Students loaded successfully!');
    } catch (error) {
      alert('Error loading students: ' + error.message);
    }
  };

  // Add new student
  const handleAddStudent = async (formData) => {
    try {
      // Generate new ID (max ID + 1)
      const newId = students.length > 0 
        ? Math.max(...students.map(s => s.id)) + 1 
        : 1;
      
      const studentToAdd = {
        ...formData,
        id: newId
      };

      await studentService.createStudent(studentToAdd);
      alert('Student added successfully!');
      setCurrentView('list');
      setIsEditing(false);
      // Don't auto-refresh; let user click "Load Students" button
    } catch (error) {
      alert('Error adding student: ' + error.message);
    }
  };

  // Edit existing student
  const handleEditStudent = async (formData) => {
    try {
      await studentService.updateStudent(selectedStudent.id, formData);
      alert('Student updated successfully!');
      setCurrentView('list');
      setIsEditing(false);
      setSelectedStudent(null);
      // Don't auto-refresh; let user click "Load Students" button
    } catch (error) {
      alert('Error updating student: ' + error.message);
    }
  };

  // Delete student
  const handleDeleteStudent = async (id) => {
    try {
      await studentService.deleteStudent(id);
      alert('Student deleted successfully!');
      // Remove from local state
      setStudents(students.filter(s => s.id !== id));
    } catch (error) {
      alert('Error deleting student: ' + error.message);
    }
  };

  // Switch to add form
  const handleAddNewClick = () => {
    setSelectedStudent(null);
    setIsEditing(false);
    setCurrentView('form');
  };

  // Switch to edit form
  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setIsEditing(true);
    setCurrentView('form');
  };

  // Switch to details view
  const handleViewDetailsClick = (student) => {
    setSelectedStudent(student);
    setCurrentView('details');
  };

  // Cancel form and go back to list
  const handleFormCancel = () => {
    setCurrentView('list');
    setSelectedStudent(null);
    setIsEditing(false);
  };

  // Go back from details
  const handleBackFromDetails = () => {
    setCurrentView('list');
    setSelectedStudent(null);
  };

  // Handle form submission (add or edit)
  const handleFormSubmit = (formData) => {
    if (isEditing) {
      handleEditStudent(formData);
    } else {
      handleAddStudent(formData);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Student Result Management System</h1>
        <p>Manage student information, marks, and grades</p>
      </header>

      <main className="app-main">
        {currentView === 'list' && (
          <StudentList
            students={students}
            onEdit={handleEditClick}
            onDelete={handleDeleteStudent}
            onViewDetails={handleViewDetailsClick}
            onAddNew={handleAddNewClick}
            onLoadStudents={handleLoadStudents}
          />
        )}

        {currentView === 'form' && (
          <StudentForm
            onSubmit={handleFormSubmit}
            initialData={isEditing ? selectedStudent : null}
            onCancel={handleFormCancel}
          />
        )}

        {currentView === 'details' && (
          <StudentDetails
            student={selectedStudent}
            onBack={handleBackFromDetails}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2024 Student Result Management App | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
