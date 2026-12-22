// if else

/* 
if (true){

}else{
    
    }
*/

// 25. Write a program to check whether a number is positive, negative, or zero.

// let number = -40;

// if (number >= 1) {
//   console.log("Positive");
// } else if (number < 0) {
//   console.log("Negative");
// } else {
//   console.log("Zero");
// }

// 26. Write a program to check whether a number is even or odd.

// let number = 50;

// if (number % 2 === 0) {
//   console.log("Even");
// } else {
//   console.log("odd");
// }

// 27. Write a program to find the largest of three numbers.

// let num1 = 10;
// let num2 = 13;
// let num3 = 19;

// if (num1 > num2 && num1 > num3) {
//   console.log("num1 is Greater");
// } else if (num2 > num1 && num2 > num3) {
//   console.log("num2 is Greater");
// } else {
//   console.log("num3 is greater");
// }

// 29. Write a program to calculate grades based on marks.

// let num = 90;

// if (num >= 90) {
//   console.log("A Grade");
// } else if (num >= 75 && num < 90) {
//   console.log("B Grade");
// } else if (num >= 60 && num < 75) {
//   console.log("C Grade");
// } else {
//   console.log("D Grade");
// }

// Loops

// for, while, do while
/*
1. initialize 2. Condition, 3. increment/Decrement, 4. Execution 
*/

// 1- 10 print numbers
// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

// while

// let num1 = 1;

// while (num1 <= 10) {
//   console.log(num1);

//   num1++;
// }

//do while

// let i = 1;

// do {
//   console.log(i);
//   i++;
// } while (i <= 10);

// 34. Write a program to print even numbers from 1 to 20.

// for (let i = 1; i <= 20; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
//   } else {
//     console.log(i + " Odd Number");
//   }
// }

// 36. Write a program to print the multiplication table of 5.

// let num = 5;

// for (let i = 1; i <= 10; i++) {
//   console.log(num * i);
// }

// 37. Write a program to calculate the sum of numbers from 1 to 100.

// let num = 0;

// for (let i = 1; i <= 100; i++) {
//   num += i;
// }
// console.log(num);

// 38. Write a program to reverse a number using a loop.

//12345
//54321

// let num = 12345;
// let newNum = String(num);

// let rev = "";

// for (let i = newNum.length - 1; i >= 0; i--) {
//   rev += newNum[i];
// }

// console.log(Number(rev));

// 38. Write a program to reverse a String using a loop.

let num = "My Name is JS";
let rev = "";

for (let i = num.length - 1; i >= 0; i--) {
  rev += num[i];
}

console.log(rev);
