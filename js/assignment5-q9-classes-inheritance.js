"use strict";
// Q9: Rewrite Person -> Student using ES6 classes
class PersonClass {
  constructor(name){
    this.name = name;
  }
  getName(){
    return this.name;
  }
}

class StudentClass extends PersonClass {
  constructor(name, branch){
    super(name);
    this.branch = branch;
  }
  getBranch(){
    return this.branch;
  }
}

// Demo - compare with prototype version from q5
const studentClass = new StudentClass('Ravi','Mechanical');

if(require.main === module){
  console.log('Class student name:', studentClass.getName());
  console.log('Class student branch:', studentClass.getBranch());
}

module.exports = { PersonClass, StudentClass, studentClass };