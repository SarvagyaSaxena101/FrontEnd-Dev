const name = 'Alice';
const age = 28;
const isMember = true;
const hobbies = ['reading','hiking'];
const profile = {city:'Springfield',role:'user'};
const empty = null;
let undef;
const entries = [
  {label:'name',value:name,type:typeof name},
  {label:'age',value:age,type:typeof age},
  {label:'isMember',value:isMember,type:typeof isMember},
  {label:'hobbies',value:hobbies,type: Array.isArray(hobbies)? 'array': typeof hobbies},
  {label:'profile',value:profile,type:typeof profile},
  {label:'empty',value:empty,type:typeof empty},
  {label:'undef',value:undef,type:typeof undef}
];
console.table(entries);