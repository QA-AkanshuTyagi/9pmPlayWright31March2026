// Write a program to print numbers from 1 to 10.

// for (let i = 10; i >= 0; i--) {
//   console.log(i);
// }

// reverse a string -

// let s = "My name is Priyank";
// let updateString = "";

// for (let i = s.length - 1; i >= 0; i--) {
//   updateString = updateString + s[i];
// }

// console.log(updateString);

// even or odd

// for (let i = 1; i <= 20; i++) {
//   if (i % 2 == 0) {
//     console.log("even no. - ", i);
//   } else {
//     console.log("odd no. - ", i);
//   }
// }

// for (let i = 1; i <= 20; i++) {
//   if (i % 2 !== 0) {
//     console.log("odd no. - ", i);
//   }
// }

// Multiplication of 5
//1
// for (let i = 5; i <= 50; i++) {
//   if (i % 5 == 0) {
//     console.log(i);
//   }
// }

// //2

// let num = 5;

// for (let i = 1; i <= 10; i++) {
//   console.log(num * i);
// }

// Factorial

// let num = 1;
// for (let i = 1; i <= 5; i++) {
//   console.log((num *= i));
// }

// sum of numbers from 1 to 10.

// let new1 = 0;
// for (let i = 1; i <= 10; i++) {
//   new1 = new1 + i;
// }

// console.log(new1);

// reverse a number using a loop

let num = 12345;
let strNum = String(num);
let newnumb = "";

for (let i = strNum.length - 1; i >= 0; i--) {
  newnumb = newnumb + strNum[i];
}
console.log(Number(newnumb));
