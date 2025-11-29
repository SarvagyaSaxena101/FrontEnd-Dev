# Student Result Management System

A React-based application for managing student information, including names, sections, marks, and grades. The app performs CRUD (Create, Read, Update, Delete) operations using React hooks (useState), JSON Server as a backend, and the Fetch API.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Usage Guide](#usage-guide)
- [Component Details](#component-details)
- [API Integration](#api-integration)

## ✨ Features

### Core Features (Required)
✅ **Add Student** - Create new student records with name, section, marks, and grade  
✅ **View Students** - Display all students in a responsive table format  
✅ **Edit Student** - Update existing student information  
✅ **Delete Student** - Remove students from the database  
✅ **View Details** - Display detailed information about a selected student  

### Extra Features
✨ **Form Validation** - Validates name, marks (0-100), and other fields  
✨ **Grade Calculation** - Auto-display grades based on marks  
✨ **Progress Bar** - Visual representation of student performance  
✨ **Confirmation Dialogs** - Prevent accidental deletions  
✨ **Responsive Design** - Works on mobile, tablet, and desktop  
✨ **Modern UI** - Beautiful gradient backgrounds and smooth animations  

## 🛠 Tech Stack

- **Frontend**: React 18.2.0
- **State Management**: useState Hook
- **HTTP Client**: Fetch API
- **Backend**: JSON Server
- **Styling**: CSS3 with animations
- **Build Tool**: Create React App (react-scripts)

## 📁 Project Structure

```
student-result-app/
├── db.json                          # JSON Server database
├── package.json                     # Project dependencies
├── public/
│   └── index.html                  # HTML entry point
├── src/
│   ├── components/
│   │   ├── StudentForm.jsx         # Add/Edit form component
│   │   ├── StudentList.jsx         # List view component
│   │   └── StudentDetails.jsx      # Details view component
│   ├── services/
│   │   └── studentService.js       # API service (CRUD operations)
│   ├── styles/
│   │   ├── App.css                 # App styles
│   │   ├── StudentForm.css         # Form styles
│   │   ├── StudentList.css         # List styles
│   │   └── StudentDetails.css      # Details styles
│   ├── App.jsx                      # Main App component
│   ├── index.js                     # React entry point
│   └── index.css                    # Global styles
└── README.md                        # This file
```

## 🚀 Installation

### Prerequisites
- Node.js (v14+) installed
- npm or yarn

### Step 1: Clone/Create Project Directory
```bash
# Create new directory
mkdir student-result-app
cd student-result-app
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Install JSON Server Globally (if not already installed)
```bash
npm install -g json-server
```

## ▶️ Running the Application

### Option 1: Using Concurrent Servers (Recommended)
```bash
# This runs both JSON Server and React dev server simultaneously
npm start
```

### Option 2: Running Separately

**Terminal 1 - Start JSON Server:**
```bash
npm run server
```

**Terminal 2 - Start React App:**
```bash
npm run dev
```

### Access the Application
- Open your browser and go to: `http://localhost:3000`
- JSON Server runs on: `http://localhost:5000`

## 📖 Usage Guide

### 1. Load Students
1. Click the **"Load Students"** button
2. All students from the database are displayed in a table

### 2. Add a New Student
1. Click **"Add Student"** button
2. Fill in the form:
   - **Name**: Student's full name
   - **Section**: Select from A, B, C, or D
   - **Marks**: Enter marks (0-100)
   - **Grade**: Select appropriate grade
3. Click **"Add Student"** to save
4. Click **"Load Students"** to refresh the list

### 3. View Student Details
1. In the student list, click the **"View"** button
2. See detailed information including:
   - Student ID
   - Name and Grade
   - Section
   - Marks and Percentage
   - Visual progress bar

### 4. Edit a Student
1. In the student list, click the **"Edit"** button
2. Update the information in the form
3. Click **"Update Student"** to save changes
4. Click **"Load Students"** to refresh the list

### 5. Delete a Student
1. In the student list, click the **"Delete"** button
2. Confirm the deletion in the popup
3. Student is removed from the database

## 🧩 Component Details

### StudentList.jsx
**Purpose**: Display all students in a table format  
**Props**:
- `students`: Array of student objects
- `onEdit`: Callback to edit a student
- `onDelete`: Callback to delete a student
- `onViewDetails`: Callback to view student details
- `onAddNew`: Callback to add new student
- `onLoadStudents`: Callback to load students

**Features**:
- Responsive table with sorting
- Color-coded grade badges
- Action buttons for CRUD operations
- Empty state message

### StudentForm.jsx
**Purpose**: Form for adding and editing students  
**Props**:
- `onSubmit`: Callback with form data
- `initialData`: Existing student data (for editing)
- `onCancel`: Callback to cancel form

**Features**:
- Input validation (name, marks 0-100)
- Dropdown selectors for section and grade
- Context-aware labels ("Add" vs "Update")
- Error alerts

### StudentDetails.jsx
**Purpose**: Display detailed student information  
**Props**:
- `student`: Student object to display
- `onBack`: Callback to return to list

**Features**:
- Grade-based color coding
- Progress bar visualization
- Percentage calculation
- Back button to list view

### studentService.js
**Purpose**: Handle all API communications  
**Functions**:
- `getAllStudents()`: Fetch all students
- `getStudentById(id)`: Fetch single student
- `createStudent(student)`: Add new student
- `updateStudent(id, student)`: Update student
- `deleteStudent(id)`: Delete student

### App.jsx
**Purpose**: Main application component and state management  
**State Variables**:
- `students`: Array of all students
- `currentView`: Current page ("list", "form", "details")
- `selectedStudent`: Currently selected student
- `isEditing`: Whether in edit mode

**Key Functions**:
- `handleLoadStudents`: Fetch students from server
- `handleAddStudent`: Create new student
- `handleEditStudent`: Update existing student
- `handleDeleteStudent`: Delete student
- View switching functions

## 🔌 API Integration

### Endpoints
All endpoints are automatically provided by JSON Server:

```
GET    /students          - Get all students
GET    /students/:id      - Get single student
POST   /students          - Create new student
PUT    /students/:id      - Update student
DELETE /students/:id      - Delete student
```

### Example API Calls

**GET All Students**
```javascript
const response = await fetch('http://localhost:5000/students');
const students = await response.json();
```

**POST New Student**
```javascript
const response = await fetch('http://localhost:5000/students', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: 6,
    name: 'John Doe',
    section: 'A',
    marks: 88,
    grade: 'A'
  })
});
```

**PUT Update Student**
```javascript
const response = await fetch('http://localhost:5000/students/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: 1,
    name: 'Alice Johnson',
    section: 'A',
    marks: 90,
    grade: 'A+'
  })
});
```

**DELETE Student**
```javascript
const response = await fetch('http://localhost:5000/students/1', {
  method: 'DELETE'
});
```

## 📊 Sample Data

The `db.json` file comes with 5 pre-loaded students:

```json
{
  "students": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "section": "A",
      "marks": 85,
      "grade": "A"
    },
    {
      "id": 2,
      "name": "Bob Smith",
      "section": "B",
      "marks": 72,
      "grade": "B"
    },
    // ... more students
  ]
}
```

## 🎨 UI/UX Features

- **Responsive Design**: Works on all screen sizes
- **Smooth Animations**: Slide-in transitions for components
- **Color-Coded Grades**: Visual distinction of performance levels
- **Loading States**: User feedback during operations
- **Error Handling**: Meaningful error messages
- **Gradient Backgrounds**: Modern, professional appearance
- **Mobile-Friendly**: Touch-optimized buttons and spacing

## 🔧 Troubleshooting

### Issue: "Cannot reach localhost:5000"
**Solution**: Make sure JSON Server is running with `npm run server`

### Issue: "React component not rendering"
**Solution**: Ensure all imports are correct and npm dependencies are installed

### Issue: "CORS error"
**Solution**: JSON Server by default allows CORS. Check browser console for specific errors

### Issue: "Database changes not persisting"
**Solution**: Ensure db.json is in the correct directory and is not read-only

## 📚 Learning Outcomes

After completing this project, you will understand:
- React component architecture
- useState hook for state management
- Fetch API for HTTP requests
- CRUD operations
- Component composition
- Props drilling
- Conditional rendering
- Event handling in React
- Styling in React
- Frontend-backend integration

## 🚀 Deployment

To build for production:

```bash
npm run build
```

This creates an optimized build in the `build/` directory.

## 📄 License

This project is provided as-is for educational purposes.

## 💡 Additional Resources

- [React Documentation](https://react.dev)
- [JSON Server Documentation](https://github.com/typicode/json-server)
- [Fetch API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [CSS Tricks](https://css-tricks.com)

---

**Happy Coding! 🎉**

For questions or improvements, feel free to contribute or reach out.
