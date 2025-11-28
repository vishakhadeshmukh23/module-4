//? 1.Write a function squaresofnumbers which takes a number as a parameter, and runs a loop from 1 to the given number, and makes the number and square of a number as key, value pair. See the example below.
//? Input : 20
// function squares_of_numbers(limit){
//    var output = {};
//    for(var i = 1; i <= limit; i++){
//        output[i] = i * i;
//    }
//    console.log(output);
// }
// squares_of_numbers(20);


//? 2. Write a function that takes 2 strings as parameters and prints whose length is bigger, if both lengths are equal print two strings.
// function is_equal_lenth(str1,str2){
//    if(str1.length === str2.length){
//        console.log(str1);
//        console.log(str2);
//    }
//    else if(str1.length > str2.length){
//        console.log(str1);
//    }
//    else{
//        console.log(str2);
//    }
// }
 
// is_equal_lenth("hello","welcome");

//? 3.Write a function named license_checker that checks drivers speed, this function needs to take a parameter named speed.
//?If speed is less than 70 then prints “ok”.
//?If speed is more than 70 then function gives 1 point for each 5 km (this won’t count 70).
//?Example: for speed 80 the points should be “points:2” .
//?If the driver got more than 12 points, the function has to give “License suspended” .
//  function license_checker(speed) {
//     if (speed <= 70) {
//         console.log("Ok");
//     } else {
//         let points = Math.floor((speed - 70) / 5);
//         if (points >= 12) {
//             console.log("License suspended");
//         } else {
//             console.log("Points: " + points);
//         }
//     }
// }

// license_checker(15);



//? 4.Write a function named multiplesOfNumbers which takes an argument as limit, and runs a loop from o to that limit and prints the multiples of 3 and 5. Like the below.
// function multiplesOfNumbers(limit){
//    var sum=0
//    for(i=0;i<=limit;i++){
//        if(i%3 ===0){
//            sum+=i;
//        }
//        if(i%5 ==0){
//            sum+=i;
//        }
//    }
//    console.log(sum);
// }
// multiplesOfNumbers(10);


//? 5.Write a function named showNumbers() which takes 1 argument named limit and program starts from o to limit and checks the numbers in between 0 to limit and prints whether the number is Even or odd like the below.
// function showNumbers(limit){
//    for(i = 0; i <= limit; i++){
//        if(i % 2 === 0){
//            console.log(i," - Even");
//        }
//        else{
//            console.log(i," - Odd");
//        }
//    }
// }
// showNumbers(3);



//? 6.Write a function named average which takes 3 numbers and prints the sum of 3 numbers and the average of 3 numbers.
// function average(num1,num2,num3){
//    console.log("sum of three numbers -",num1 + num2 + num3);
//    console.log("Average of three numbers -",(num1 + num2 + num3) /3);
// }
 
// const input = require('readline-sync');
// let number1 = input.questionInt('Enter the number1 :- ');
// let number2 = input.questionInt('Enter the number2 :- ');
// let number3 = input.questionInt('Enter the number3 :- ');
// average(number1,number2,number3);



//? 7. Write a function named eligibleforvote which takes age as a parameter and prints if he/she is eligible to vote or not. ( Consider minimum age of voting to be 18. )

// function checkAge(age){
//     if(age > 18){
//         return "eligible";
        
//     }else{
//         return " not eligible"
        
//     }
// }
// console.log(checkAge(10));


//? 8. Write a function named perfect() which takes 1 parameter and checks that given parameter is a perfect number or not. Perfect number means we will count the factors of a given number including 1 but you need to exclude the own number as its factor.If it is a perfect number prints num is a perfect number hai or else prints num is not a perfect number hain.
// function perfect(num) {
//   let sum = 0;
//   for (let i = 1; i < num; i++) {
//     if (num % i === 0) {
//       sum += i; 
//     }
//   }

//   if (sum === num) {
//     console.log(num + " is a perfect number hain.");
//   } else {
//     console.log(num + " is not a perfect number hain.");
//   }
// }
// perfect(6);  
// perfect(10); 


//? 9. 

function greeting(greet, name){
    var msg = "Good " + greet + " " + name + "!" ;
    const ele = document.createElement("h1");
    return ele.innerText = msg;
}

const body = document.getElementById("greet");
body.appendChild(greeting("afternoon", "Vishakha"));

body.appendChild(greeting("afternoon", "Swapnali"));