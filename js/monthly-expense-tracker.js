const expenses = [250,120,800,150,60];
const total = expenses.reduce((s,v)=>s+v,0);
const avg = total / expenses.length;
const tax = total * 0.10;
const finalAmount = total + tax;
console.log('Total:', total.toFixed(2));
console.log('Average:', avg.toFixed(2));
console.log('Final after 10% tax:', finalAmount.toFixed(2));