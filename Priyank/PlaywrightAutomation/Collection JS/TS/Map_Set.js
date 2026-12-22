/*
Collection JS/TS
- array, object, map, set, weak map, weak set

map --- jb bhi key and value ka pair chahiye tb map ka use karenge
let s = new Map()
s.set('name','QA')
s.set('age', 100)

console.log(s.size) --- for data size
console.log(s.get('name')) --- fetch particular record
console.log(s.has('name')) -- true/false

s.delete('age')  --- delete selected one

s.clear() --- delete all records





set --- uniqueness 

let numb = new set([10,10,20,20,30,40])
numb.add(10)
console.log(numb.has(20))
console.log(numb)
num.delete(20)
num.clear()

num.forEach((value)=>{
console.log(value)

})

*/

// Map

let ss = new Map();

ss.set("Name", "QA1");
ss.set("Age", 100);
ss.set("Address", "UK");
ss.set({ id: 1 }, "object key");

console.log(ss);
console.log(ss.size); // size of the variable
console.log(ss.get("Age")); // fetch the data
console.log(ss.has("Address")); // true/false

ss.delete("Address");
console.log(ss);

let ss1 = new Map([
  ["name", "QA2"],
  ["age", 90],
  ["Location", "US"],
]);

console.log(ss1);

// if parameter added two times then value will be override

let obj = {
  name1: "QA New",
  Name2: "QA1 New",
};

obj.name3 = "QA2 New";

console.log(obj);

delete obj.name3;
console.log(obj);

// Set

let aa = new Set();
aa.add("Name");

console.log(aa);

let aa1 = new Set([10, 20, "Name", "Name", 20, 30, 40]);

console.log(aa1);

aa1.forEach((value) => {
  console.log(value);
});
