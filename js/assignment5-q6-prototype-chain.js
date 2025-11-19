"use strict";
// Q6: Prototype chain Person -> Faculty -> Professor
function Person(name){
  this.personName = name;
}
Person.prototype.sayHello = function(){
  return `Hello, I am ${this.personName}`;
};

function Faculty(name, department){
  Person.call(this, name);
  this.department = department;
}
Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;
Faculty.prototype.getDepartment = function(){
  return this.department;
};

function Professor(name, department, title){
  Faculty.call(this, name, department);
  this.title = title;
}
Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;
Professor.prototype.getTitle = function(){
  return this.title;
};

// Demo
const prof = new Professor('Dr. Rao','Physics','Associate Professor');

if(require.main === module){
  console.log(prof.sayHello()); // from Person
  console.log('Department:', prof.getDepartment()); // from Faculty
  console.log('Title:', prof.getTitle()); // from Professor
  console.log('Prototype chain checks:', prof instanceof Professor, prof instanceof Faculty, prof instanceof Person);
}

module.exports = { Person, Faculty, Professor, prof };