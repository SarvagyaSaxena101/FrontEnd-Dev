"use strict";
// Q7: makeMultiplier using closure
function makeMultiplier(multiplier){
  return function(number){
    return number * multiplier;
  };
}

// Demo
if(require.main === module){
  const triple = makeMultiplier(3);
  console.log('triple(5) =>', triple(5)); // 15
  // Explanation: the returned function closes over 'multiplier' variable so it remains available
}

module.exports = { makeMultiplier };