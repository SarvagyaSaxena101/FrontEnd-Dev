// Q1 - Student Result Processing (reduce + Classes)
class Student {
  constructor(name, marks = []) {
    this.name = name;
    this.marks = marks;
  }

  // Calculate average using reduce()
  calculateAverage() {
    if (!this.marks.length) return 0;
    const sum = this.marks.reduce((acc, val) => acc + val, 0);
    return sum / this.marks.length;
  }

  // Return grade based on average
  getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 90) return 'A';
    if (avg >= 75) return 'B';
    if (avg >= 50) return 'C';
    return 'F';
  }
}

// Test with 3 students
const students = [
  new Student('Alice', [95, 92, 88]),
  new Student('Bob', [78, 74, 80]),
  new Student('Charlie', [45, 55, 50])
];

students.forEach(s => {
  const avg = s.calculateAverage();
  console.log(`Student: ${s.name}`);
  console.log(`  Marks: ${s.marks.join(', ')}`);
  console.log(`  Average: ${avg.toFixed(2)}`);
  console.log(`  Grade: ${s.getGrade()}`);
});

// To run: node assignment8_q1_student_results.js
