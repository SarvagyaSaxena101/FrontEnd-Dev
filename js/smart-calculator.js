"use strict";
// Q7 Smart Calculator
const operations = ["add","divide","power","root","subtract","unknown"];
const num1 = 25, num2 = 0;

function InvalidOperationError(op){
  this.name = 'InvalidOperationError';
  this.message = `Invalid operation: ${op}`;
}

operations.forEach(op=>{
  try{
    let result;
    switch(op){
      case 'add':
        result = num1 + num2;
        break;
      case 'subtract':
        result = num1 - num2;
        break;
      case 'divide':
        if(num2 === 0) throw new Error('DivideByZero');
        result = num1 / num2;
        break;
      case 'power':
        result = Math.pow(num1, num2);
        break;
      case 'root':
        // root: compute num1^(1/num2)
        if(num2 === 0) throw new Error('RootByZero');
        if(num1 < 0) throw new Error('RootOfNegative');
        result = Math.pow(num1, 1/num2);
        break;
      default:
        throw new InvalidOperationError(op);
    }
    console.log(`${op}: result = ${result}`);
  }catch(err){
    if(err instanceof InvalidOperationError) console.log(`${op}: ${err.message}`);
    else console.log(`${op}: Error ->`, err.message);
  }
});

// Summary note
console.log('Smart Calculator run complete.');