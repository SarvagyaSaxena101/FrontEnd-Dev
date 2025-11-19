let bonus = 5000;
function calculateSalary(isPermanent){
  let salary = 40000;
  if(isPermanent){
    salary += bonus; // add global bonus when permanent
  }
  console.log('Total salary (inside):', salary);
}
calculateSalary(true);
calculateSalary(false);
console.log('Global bonus still:', bonus);