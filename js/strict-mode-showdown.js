// Q8 Strict Mode Showdown
// Demonstrate behavior differences between non-strict and strict execution
"use strict";
(function(){
  console.log('Strict Mode Showdown');

  // Create a non-strict function using the Function constructor
  const nonStrictFunc = new Function('a','b',"total = 10; var del = delete total; return {totalProp: typeof total, deleteResult: del};");
  try{
    const res = nonStrictFunc(5,10);
    console.log('Non-strict function result:', res);
    // Note: nonStrictFunc created an implied global 'total' when run.
    console.log('Global total after non-strict call:', typeof globalThis.total !== 'undefined' ? globalThis.total : 'not global');
    // cleanup
    try{ delete globalThis.total; }catch(e){}
  }catch(e){
    console.log('Non-strict function threw:', e.message);
  }

  // Create a strict-mode function via Function constructor with "use strict" in body
  const strictFunc = new Function('a','b',"\"use strict\"; total = 10; var del = delete total; return {totalProp: typeof total, deleteResult: del};");
  try{
    const res2 = strictFunc(5,10);
    console.log('Strict function result:', res2);
  }catch(e){
    console.log('Strict function threw (as expected):', e.message);
  }

  // Explanation logged
  console.log('Explanation: In non-strict mode assignment to undeclared variable creates a global property; delete may succeed. In strict mode, assigning to undeclared variable throws ReferenceError, and delete of a non-configurable binding is illegal.');
})();