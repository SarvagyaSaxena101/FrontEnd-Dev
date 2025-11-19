const x = 16.75;
const rounded = Math.round(x);
const sqrt = Math.sqrt(x);
const power = Math.pow(x,3);
const rand = Math.floor(Math.random()*41)+10;
console.log(`x=${x} | rounded=${rounded} | sqrt=${sqrt.toFixed(4)} | x^3=${power.toFixed(2)} | rand(10-50)=${rand}`);