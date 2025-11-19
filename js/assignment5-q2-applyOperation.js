"use strict";
// Q2: applyOperation(numbers, operation) - operation is a callback
function applyOperation(numbers, operation){
  if(!Array.isArray(numbers)) throw new TypeError('numbers must be an array');
  return numbers.map(operation);
}

// Demo
if(require.main === module){
  const arr = [1,2,3,4];
  const doubled = applyOperation(arr, n=> n*2);
  const squared = applyOperation(arr, n=> n*n);
  console.log('Original:', arr);
  console.log('Doubled:', doubled);
  console.log('Squared:', squared);
}

module.exports = { applyOperation };