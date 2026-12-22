// throw error

// let a = 1;
// let b = 5;

// try {
//   console.log(a + b);
//   console.log(a - c);
//   console.log(a - b);
//   console.log(a * b);
// } catch (error) {
//   throw new Error("Error");
// } finally {
//   console.log("Hiiiiiiiiiiiiiiii");
// }

/////////////////////////////

let str = "My name is Priyank";
// O/P - Priyank si name yM

let newName = str.split(" ");
let result = [];

for (let i = newName.length - 1; i >= 0; i--) {
  //console.log(newName[i]);
  if (i % 2 === 0) {
    let nn = "";
    for (let j = newName[i].length - 1; j >= 0; j--) {
      nn += newName[i][j];
    }
    result += nn + " ";
  } else {
    result += newName[i] + " ";
  }
}
console.log(result.trim());
