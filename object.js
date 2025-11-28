// let student = {
//     name : "Vishakha",
//     grede : "A",
//     subject : ["Math", "Science"],
//     passed : true
// }
// console.log(student);


// let person = {
//     name : "Raj",
//     age : 21,
//     city : "Delhi"
// }
// console.log("Name: "+ person.name);
// console.log("Age: " + person.age);
// console.log("City: " + person.city);

// let movie = {
//   title: "Inception",
//   year: 2010,
//   rating: "PG-13"
// };

// let keys = Object.keys(movie);
// let values = Object.values(movie);

// console.log("Keys:", keys);
// console.log("Values:", values);


// let leptop = {
//     brand : "Dell",
//     RAM : "16GB",
//     SSD : "512GB"
// }
//    leptop.RAM = "32GB";
//    delete leptop.SSD;
//    console.log(leptop);
   


// let calculator = {
//   a: 10,
//   b: 5,
//   add: function () {
//     return this.a + this.b;
//   },
//   multiply: function () {
//     return this.a * this.b;
//   }
// };

// console.log("Sum:", calculator.add());        
// console.log("Product:", calculator.multiply()); 
//! ya fir yaisha bhi likh sakte hai.
// let calculator = {
//     a : 10,
//     b : 5,
//     add(a, b){
//          return this.a + this.b;
//     }
// }
// console.log(calculator.add());




// let user = {
//   firstName: "Kiran",
//   lastName: "Desai",
//   fullName: function () {
//     return this.firstName + " " + this.lastName;
//   }
// };

// console.log(user.fullName()); 

//?1. Write a Python program to combine two dictionary adding values for common keys.
// const d1 = {"a":100, "b" : 200, "c":300};
// const d2 = {"a":300, "b" : 200, "d":400};

// for(let item in d1){
//     if(d2[item] === undefined){
//         d2[item] = d1[item];
//         }else{
//             d2[item] = d1[item] + d2[item];
//         }
// }
// console.log(d2);


//? 2. Write a programme to generate and print a dictionary that contains a number (between 1 and n) in the form (x, x*x).
// var prompt = require('readline-sync');
// var n = prompt.questionInt('How many more times? ');
// d = {}
// for (let i = 1; i <= n; i++) {
//    d[i] = i ** 2
// }
// console.log(d);



//? 3. Write a program to print count a substring in a Main string.var mainString="My name is kumar, and my friend’s name is Dhamu"var subString="is"
// var mainString = "My name is kumar, and my friend’s name is Dhamu";
// var subString = "is";
// var parts = mainString.split(subString);
// var count = parts.length - 1;

// console.log(count);


//? 4.Write a program where it will combine given objects and give the result in 1 object, if it has the same properties add the values of it.
// let dic1 ={1:10, 2:20};
// let dic2 ={3:30,2:40};
// let dic3 ={5:50,6:60};
// for ( let i in dic1){
//   for ( let j in dic2){
//     if (i == j){
//         dic3[i] = dic1[i] + dic2[j];
//         break;
//     }
//      else{
//         dic3[i] = dic1[i];
//         dic3[j] = dic2[j];
//      }
//   } 
// }
// console.log(dic3);


//? 5. Write a program to take 1 input and check whether given input exists in our object or not, if it exists print exists or else prints not exist.
// let readline = require("readline-sync");
// let n = readline.question("Enter:");
// let dict = {"name":"Raju", "marks":56}
// let found = false;
// for(let i in dict){
//     if(i == n){
//       found = true;
//       break;
//     }
// }
//         if(found){
//             console.log("exists");
            
//         }else{
//             console.log("not exist");
            
//         }


//? 6. Write a program that calculates the sum of the values of an object.
// let my_dict = {
//     'data1':100,
//     'data2': -54,
//     'data3': 247 
//    }
// let sum = 0;

// for(i in my_dict){
//     sum += my_dict[i]
// }
// console.log("Total:",sum);


//? 7. Write a program that removes the first key and value of a nested object.
// let myDict= {
//    1: 'NAVGURUKUL',
//    2: 'IN',
//    3:{  
//         'A' : 'WELCOME',
//         'B' : 'To',
//         'C' : 'DHARAMSALA'
//        }
//    }
// for (let i in myDict){
//    if ((typeof myDict[i]) === "object"){
//        delete myDict[i]['A']
//    }
// }
// console.log(myDict);

//? 8. Take two lists and make an object, 1st list elements be as keys, and 2nd lists elements as values.
// let list1=['one','two','three','four','five'];
// let list2=[1,2,3,4,5];
// let n = {};
// for (let i in list2){
//    n[list1[i]] = list2[i];
// }
// console.log(n);

//? 9. Take 1 list and have some objects inside it as sample data given below, and create a new list with unique values and console the unique values list.
// const list = [{ "first": "1", "second": "2", "third": "1", "four": "5", "five": "5", "six": "9", "seven": "7" }];
// let uniques_list = [];
// for (let i of list) {
//   for ( let j in i) {
//       if (!uniques_list.includes(i[j])) { 
//         uniques_list.push(i[j]);
//       }
//   }
// }
// console.log(uniques_list);


//? 10. Take 10 student inputs and marks and save them in an object.
// var readline = require('readline-sync');
// var students={}
// for (let step = 0; step < 10; step++){
//    var name = readline.question("Enter your name:");
//    var marks = readline.questionInt("Enter the marks");
//    students[name] = marks;
// }
// console.log(students);


//? 11. You need to count the number of occurrences of each unique character of a word "MISSISSIPPI" and store them in an object in key, value pairs.
// const list1 = [];
// const word = "MISSISSIPPI";
// let output = {};
// for (var i of word) {
//       if(list1.includes(i)){
//        output[i] = output[i]+1
    
//   }else{
//        list1.push(i);
//        output[i] = 1;
//   }
// }
// console.log(output);


//? 12. Count the values of an object property; mostly they contain lists as values.
// let dict =  {
//    'Alex': ['subj1', 'subj2', 'subj3'],
//    'David': ['subj1', 'subj2']
// }
// let count = 0;
// for(let i in dict){
//    for (let a in dict[i]){
//        count ++;
//    }
// }
 
// console.log(count);

//? 13. Write a programme to find the 3 maximum values of an object and print them.
// let my_dict = {'a':50,'b':58,'c':56,'d':40,'e':100,'f':20};
// let values = Object.values(my_dict);
// values.sort(function(a, b){ return b - a });
// let top3 = values.slice(0, 3);
// console.log(top3);
