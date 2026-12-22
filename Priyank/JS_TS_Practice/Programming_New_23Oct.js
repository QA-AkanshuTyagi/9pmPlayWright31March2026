let names = "My Name is Priyank";
//O/p- Priyank si Name yM
let updatedName = names.split(" ");

console.log(updatedName);

// reverse the array
let result = "";

for (let i = updatedName.length - 1; i >= 0; i--) {
  result += updatedName[i];
  if (i !== 0) result += " ";
}

console.log(result);
