"use strict";
// Q6 Pyramid Pattern Generator
// Generates a pyramid pattern of '*' with configurable limit (default 5)
(function(){
  function generatePyramid(limit = 5){
    console.log(`Pyramid with let (limit=${limit}):`);
    for(let i=1;i<=limit;i++){
      let line = '';
      for(let j=0;j<i;j++){
        line += '* ';
      }
      console.log(line.trim());
    }

    console.log(`\nPyramid with var (limit=${limit}):`);
    // Using var instead of let - variables hoisted to function scope
    for(var i=1;i<=limit;i++){
      var line = '';
      for(var j=0;j<i;j++){
        line += '* ';
      }
      console.log(line.trim());
    }
  }

  // Default run
  generatePyramid();

  // Demonstrate outer loop limit controlled by "user input" (simulate)
  const userLimit = 4; // replace with runtime input if available
  console.log('\nPyramid with userLimit:');
  generatePyramid(userLimit);

  // Observations:
  // - Using let keeps loop counters block-scoped, preventing accidental reuse.
  // - Using var hoists the variable to function scope; nested loops can interfere if not careful.
})();