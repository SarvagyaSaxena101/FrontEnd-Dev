"use strict";
// Q9 JSON Audit
const rawData = [
  '{"user":"Alex","age":25}',
  '{"id":2}',
  '{invalid}',
  '{"user":"Mina","age":"22"}'
];

const clean = [];
const errors = [];

rawData.forEach((line,idx)=>{
  try{
    const parsed = JSON.parse(line);
    // Validate keys
    if(!parsed.user || !parsed.age){
      throw new Error('MissingKeys');
    }
    // convert age
    parsed.age = Number(parsed.age);
    if(Number.isNaN(parsed.age)) throw new Error('InvalidAge');
    clean.push(parsed);
  }catch(e){
    errors.push({line: idx+1, raw: line, error: e.message});
  }
});

console.log('Clean entries:', clean);
console.log('Errors:');
console.table(errors);

// Bonus: filter under-18
const minors = clean.filter(c=>c.age < 18);
console.log('Under-18 users:', minors);