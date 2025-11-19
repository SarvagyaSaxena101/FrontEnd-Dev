"use strict";
// Q3: object with arrow function method vs normal function
const user = {
  name: 'John',
  showName: () => {
    // Arrow functions do NOT have their own 'this'
    console.log('Inside arrow showName, this.name =', this && this.name);
    return this && this.name;
  }
};

const userFixed = {
  name: 'John',
  showName(){
    // Normal function uses the calling context's 'this'
    console.log('Inside normal showName, this.name =', this.name);
    return this.name;
  }
};

// Demo
if(require.main === module){
  console.log('Arrow version output:');
  user.showName(); // undefined
  console.log('\nFixed version output:');
  userFixed.showName(); // 'John'
}

module.exports = { user, userFixed };