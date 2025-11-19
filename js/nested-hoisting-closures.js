"use strict";
// Q10 Nested Hoisting and Closures
// Original snippet prediction and run
(function(){
  console.log('Running original nested hoisting snippet:');
  function outer(){
    console.log('outer before var count:', typeof count, count);
    var count = 5;
    function inner(){
      console.log('inner before var count:', typeof count, count);
      var count = 10;
      console.log('inner after var count:', count);
    }
    inner();
    console.log('outer after inner, count:', count);
  }
  outer();

  // Explanation:
  // - var declarations are hoisted: inside outer, 'var count' exists but is undefined until assignment.
  // - inner has its own 'var count' hoisted too, so inner's console sees its local hoisted var (undefined) before assignment.

  // Convert inner to arrow and observe behavior
  console.log('\nConverting inner to arrow function (no own var):');
  function outerWithArrow(){
    var count = 5;
    const innerArrow = () => {
      // if we don't declare var count here, arrow will use outer's count
      console.log('innerArrow sees count:', count);
    };
    innerArrow();
    console.log('outerWithArrow count after:', count);
  }
  outerWithArrow();

  // Observations for debugger:
  // - Hoisted var declarations are created at function entry with value undefined.
  // - Arrow functions do not create their own 'this' or 'arguments' and will capture variables from parent scope by closure.
})();