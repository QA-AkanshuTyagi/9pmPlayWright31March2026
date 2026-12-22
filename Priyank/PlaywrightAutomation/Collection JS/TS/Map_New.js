//Map --

let newMap = new Map();
newMap.set("key1", "Value1");
newMap.set("key2", "Value2");
console.log(newMap);

console.log(newMap.size);
console.log(newMap.get("key1"));
console.log(newMap.has("key11"));
console.log(newMap.entries());
console.log(newMap.delete("key1"));
console.log(newMap);
