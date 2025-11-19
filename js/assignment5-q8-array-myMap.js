"use strict";
// Q8: Add Array.prototype.myMap
if(!Array.prototype.myMap){
  Array.prototype.myMap = function(callback, thisArg){
    if(typeof callback !== 'function') throw new TypeError(callback + ' is not a function');
    const result = [];
    for(let i=0;i<this.length;i++){
      if(i in this){
        result[i] = callback.call(thisArg, this[i], i, this);
      }
    }
    return result;
  };
}

// Demo
if(require.main === module){
  const res = [1,2,3].myMap(n=> n*2);
  console.log('[1,2,3].myMap(n=>n*2) =>', res);
}

module.exports = {};