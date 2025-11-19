const scores = Array.from({length:8},()=> Math.floor(Math.random()*(100-30+1))+30);
const highest = Math.max(...scores);
const lowest = Math.min(...scores);
const average = scores.reduce((s,v)=>s+v,0)/scores.length;
const passed = scores.filter(s=>s>=50).length;
console.log('Scores:',scores);
console.log(`High:${highest} Low:${lowest} Avg:${average.toFixed(2)} Passed:${passed}`);