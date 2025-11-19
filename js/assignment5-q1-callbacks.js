"use strict";
// Q1: greetUser(name, callback)
function showEndMessage(){
  console.log('Welcome to the course!');
}

function greetUser(name, callback){
  console.log(`Hello ${name}`);
  // simulate async flow with setTimeout
  setTimeout(()=>{
    callback();
  }, 0);
}

// Demo
if(require.main === module){
  greetUser('Amit', showEndMessage);
}

module.exports = { greetUser, showEndMessage };