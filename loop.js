

// var count = 1;
// while (count < 10) {
//    console.log(count);
//    count +=2;
// }


// var i=0;
// while (i<7){
//     if(i%2==0){
// console.log(i);
//     }
//     i++;
// }


// for(var i = 0; i < 3; i++){
//    console.log(i);
// }


// for(var n=9;n>0;n--){
//    console.log(n);
// }



// for (var s=25;s<=30;s++){
//    console.log(s);
// }


// var i=1
// do{
//   if(i%2==1){
//   console.log(i);
//   }
//   i++;
// }
// while (i <=10);


// let m=5;
// let n=1;
// do{
//    console.log(m*n);
// n++;
// }        
// while(n<=4);


// let sum=0;
// let i=0;
// do{
//   sum=sum+i ;
//   console.log(sum);
//   i++;
// }
// while(i<=10);



// let v=0
// do{
//    console.log(v)
// }
//  v++;
// while(v<=3);               //! SyntaxError: Unexpected identifier


// let v=0
//   do{
//    console.log(v)
// }
// while(v<=3)
// v++


// let i=2
// do{
//    console.log(i);
// }
// while (i >10)
 
 
// while(i>10){
//    console.log(i);
// }


//?1.for in loop is a special type of loop that iterates over the object or an array of elements.
// var cars = ["Maruti", "Mercedes", "BMW"];
// for (car in cars){
//    console.log(cars[car])
// }



// const campus_list=["Bangalore","Dharamshala","Pune","Bangalore_another"]
// for(let campus in campus_list){
//    console.log(campus)
// }




//? 1. Program to check whether a given string is a palindrome or not.What is the output of the following program?
// const n=require("readline-sync");
// var name=n.question("enter name: ")
// const store = name;
// var string = "";
// for (let i = name.length-1; i >= 0; i--) {
//    string = string + name[i];
// }
// if (store === string) {
//    console.log("its palindrome string");
// }
// else {
//    console.log("it's not a palindrome string");
// }


//? 2. Program to check whether the given number is a prime or not?
// var n = require("readline-sync");
// const num = n.question("enter number: ");
// let i = 2;
// var count = 0;
// while (i <= num){
//     if(num % i === 0){
//         count ++;
        
//     }
//     i++;
// }
// if(count === 0 && num > 1){
//     console.log(num);
    
// }else{
//     console.log(num);
    
// }


//? 3. What is the ouput of the following code?
// for (var i = 0; i < 10; i++) {
//    console.log(i)
// }


//? 4. Program to print table of a given number?
// let n=require("readline-sync");
// let num=parseInt(n.question("enter number: "));
// for (let i = 1; i <= 10; i++) {
//        multi = num * i;
//        console.log(num + " * " + i + " = " + multi)
//    }



//? 5.Given a string, write a program to check if it is palindrome or not.
// const readline = require("readline-sync");
// let str = readline.question("Enter:");
// str = str.toLocaleLowerCase();

// let reversedstr = str.split('').reverse().join('');

// if(str === reversedstr){
//     console.log("it is a palindrome");
    
// }else{
//     console.log("ti is not a palindrome");
    
// }



//? 6. write a program to console all the numbers from 1 to 100.
// let N = 100;
// for(let i = 1; i <= N; i++){
//     console.log(i);
    
// }


//? 7. Write a program to console numbers between 1 to 100 which are divisible by 7.
// let N = 100;
// for(let i = 1; i <= N; i++){
//     if(i % 7 === 0){
//         console.log(i);
        
//     }
// }


//? 8. Write a program to calculate the sum of the numbers of 1 to 100 .
// let N = 100;
// let sum = 0;
// for(let i = 1; i <= N; i++){
//    sum += i;
// }
// console.log(sum);


//? 9. Create a loop that takes 10 numbers as input from the user.After taking the input console the sum of all those numbers.
// const readline = require("readline-sync");
// let count = parseInt(readline.question("How many numbers do you want to enter? "));

// let sum = 0;
// for (let i = 1; i <= count; i++) {
//   let num = parseInt(readline.question(`Enter number ${i}: `));
//   sum += num; 
// }
// console.log("Total sum of numbers:", sum);

//? 10. console this pattern using a loop. 1, -2, 3, -4, 5, -6 ..99, -100 ?
// for (let i = 1; i <= 100; i++) {
//   if (i % 2 === 0) {
    // process.stdout.write(-i + ", ");
//     console.log(i);
    
//   } else {
    // process.stdout.write(i + ", ");
//     console.log(-i);
    
//   }
// }



//? 11. Write a program where it will do the following things with 1 to 20 numbers:
//?When number is divisible by 3 print “Nav”
//?When number is divisible by 7 print “Gurukul”
//?The numbers which is divisible by 3 and 7 print “NavGurukul”
//?If it is not coming in any case above print number only.
// let num = 20;
// for(let i = 1; i <= num; i++){
//     if(i % 3 === 0 && i % 7 === 0){
//         console.log("NavGurukul");
        
//     }else if(i % 3 === 0){
//         console.log("Nav");
        
//     }else if(i % 7 === 0){
//         console.log("Gurukul");
        
//     }else{
//         console.log(i);
        
//     }
// }


//? 12. Print 1 to 10 numbers, but start initialization with 156.
// for (let i = 156, count = 1; count <= 10; i++, count++) {
//   console.log(count); 
// }


// let i=156
// while(i<166){
//     console.log(i-155)
//     i++;
// }



//? 13. Try to print this pattern.
//? 5 5 5 5 5
//? 4 4 4 4 4
//? 3 3 3 3 3
//? 2 2 2 2 2
//? 1 1 1 1 1
// for (let i = 5; i >= 1; i--) {
//   let row = "";
//   for (let j = 1; j <= 5; j++) {
//     row += i + " ";
//   }
//   console.log(row);
// }


//?14.Print the maximum number in between the numbers given by user?
let c = require("readline-sync");
let loop_time = c.question("Enter how many numbers: ");

let lis = [];

for (let i = 1; i <= loop_time; i++) {
  let num = parseInt(c.question(`Enter number ${i}: `)); 
  lis.push(num); 
}

let maxi = lis[0];
for (let j = 1; j < lis.length; j++) {
  if (lis[j] > maxi) {
    maxi = lis[j];
  }
}

console.log("Maximum number is:", maxi);
