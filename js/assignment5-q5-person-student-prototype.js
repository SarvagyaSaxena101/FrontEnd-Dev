"use strict";
// Q5: Person constructor and Student inheriting via prototypes
function Person(name){
  this.name = name;
}
Person.prototype.getName = function(){
  return this.name;
};

function Student(name, branch){
  Person.call(this, name); // inherit properties
  this.branch = branch;
}
// inherit prototype
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.getBranch = function(){
  return this.branch;
};

// Demo
const student1 = new Student('Aisha','Computer Science');

if(require.main === module){
  console.log('Student name via prototype:', student1.getName());
  console.log('Student branch via prototype:', student1.getBranch());
  console.log('student1 instanceof Student?', student1 instanceof Student);
  console.log('student1 instanceof Person?', student1 instanceof Person);
}

module.exports = { Person, Student, student1 };