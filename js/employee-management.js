"use strict";
// Q6: Employee Management System (Classes + Object Methods)
class Employee {
  constructor(id, name, department, salary){
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary = Number(salary); // assume monthly salary
  }
  getMonthlySalary(){
    return this.salary;
  }
  getAnnualSalary(){
    return +(this.salary * 12).toFixed(2);
  }
  applyBonus(percent){
    this.salary = +(this.salary * (1 + percent/100)).toFixed(2);
  }
}

const employees = [
  new Employee(1,'Amit','Dev',4000),
  new Employee(2,'Sara','HR',3500),
  new Employee(3,'Kiran','Finance',5000),
  new Employee(4,'Rita','Marketing',3000),
  new Employee(5,'Lee','Support',2800)
];

// Apply a bonus to some employees
employees[0].applyBonus(10); // Amit gets 10%

// Calculate annual salary for each and print
console.log('Employee annual salaries:');
employees.forEach(e=> console.log(`${e.name} (${e.department}): $${e.getAnnualSalary()}`));

// Use reduce() to compute total annual payout
const totalAnnualPayout = employees.reduce((sum,e)=> sum + e.getAnnualSalary(), 0);
console.log('\nTotal annual payout:', totalAnnualPayout.toFixed(2));

module.exports = { Employee, employees };