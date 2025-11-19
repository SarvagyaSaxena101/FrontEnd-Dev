"use strict";
// Q4: Car constructor and prototype method getDetails
function Car(brand, model){
  this.brand = brand;
  this.model = model;
}
Car.prototype.getDetails = function(){
  console.log(`Car: ${this.brand} ${this.model}`);
};

// Create two car objects
const car1 = new Car('Toyota','Corolla');
const car2 = new Car('Honda','Civic');

// Demo
if(require.main === module){
  car1.getDetails();
  car2.getDetails();
  console.log('car1.getDetails === car2.getDetails ?', car1.getDetails === car2.getDetails);
}

module.exports = { Car, car1, car2 };