// Q4 - Employee Inheritance: Employee and Manager classes with overridden work()
class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    console.log(`${this.name} is working in ${this.department}.`);
  }
}

class Manager extends Employee {
  constructor(name, department, team = []) {
    super(name, department);
    this.team = team;
  }

  // Override work to show managerial duties
  work() {
    console.log(`${this.name} (Manager) is managing the ${this.department} team.`);
  }
}

// Demonstrate runtime polymorphism
const emp = new Employee('Diana', 'Support');
const mgr = new Manager('Edward', 'Engineering', ['Dev1','Dev2']);

const workers = [emp, mgr];
workers.forEach(w => w.work()); // calls appropriate work() at runtime

// Show instanceof and properties
console.log('Manager instance of Employee?', mgr instanceof Employee);
console.log('Manager team:', mgr.team.join(', '));

// To run: node assignment8_q4_employee_inheritance.js
