let isDoorLocked = true;
let isWindowClosed = true;
let isAlarmOn = true;
let isOwnerInside = true;
if(isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside) console.log('Secure');
else console.log('Unsafe');
// test change
isOwnerInside = false;
if(isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside) console.log('Secure');
else console.log('Unsafe');