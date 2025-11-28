//? 1. Create an array named “myFavouriteGames” and store the elements of different games in it.
// let myFavouriteGames = ["cricket", "ludo", "badminton", "volleyball"];
// console.log(myFavouriteGames);


//? 2. Create an array named myFavouriteFruits, with 4 elements. Console the third element of the array.
// let myFavouriteFruits = ["mango", "orange", "banana"];
// console.log(myFavouriteFruits[2]);


//? 3. What is the output for the following code?
// let myFavouriteFruits = ["Mango", "Orange", "Banana"];
// let result = myFavouriteFruits.pop();
// console.log(result);

//? 4. Add “Basketball” in the beginning of the array?
// let myFavouriteGames = ["Chess", "Ludo", "Badminton"];
//  myFavouriteGames.unshift("Basketball");
// console.log(myFavouriteGames);

//? 5. What output will it show :
// let myFavouriteGames = ["chess", "Ludo", "Badminton"];
// console.log(myFavouriteGames.2);                 //! SyntaxError: missing ) after argument list.

//? 6. Remove the element “BasketBall” in this array?
// let myFavouriteGames = ["chess", "Ludo", "Badminton", "Basketball", "Carom", "Cricket"];
// let removedItems = myFavouriteGames.splice(3,1);
// console.log(myFavouriteGames);

//? 7. You have to make one program where it will take any array and it will check how many elements are there in the array, at last will check the length of the array, it is like length property , we have the length property to find length, but we won’t use that here?
//?sample Input:
//?var numbers=[50, 40, 23, 70, 56, 12, 5, 10, 7]
//?sample Output:
//?9
// let numbers = [50, 40, 23, 70, 12, 58, 90, 454];
// let count = 0;
// for(let i = 0; i <= numbers.length; i++){
//     count++;
// }
// console.log(count);



//? 8. Write the program, to find the max element of the array,and console it.
// let arr = [34, 67, 54, 89, 32];
// let max = arr[0];
// for(let i = 0; i <= arr.length; i++){
//     if(arr[i] > max){
//         max = arr[i];
//     }
// }
// console.log(max);


//? 9. Write a program to check the second max of the array, and console it.
//?Sample Input:
//?var numbers=[50, 40, 23, 70, 56, 12, 5, 10, 7]
//?sample Output:
// ? 56
// let numbers = [50, 40, 23, 70, 56, 96, 34, 54];
// let max = -Infinity;
// let secondMax = -Infinity;


// for(let i = 0; i < numbers.length; i++){
//     if(numbers[i] > max){
//         secondMax = max;
//         max = numbers[i];
//     }else if(numbers[i] > secondMax && numbers[i] < max){
//         secondMax = numbers[i];
//     }
// }
// console.log(secondMax);


//? 10. Write a program to reverse the element of the array.
// let numbers=[50, 40, 23, 70, 56, 12, 5, 10, 7];
// let reversedArray=[]
// for(let i = numbers.length-1; i >= 0; i--){
//    reversedArray.push(numbers[i])
// }
// console.log(reversedArray);


//? 11. Palindrome is the string or number if we reverse it will be same as number or string.
// var name = ['m', 'a', 'l', 'a', 'y', 'a', 'l', 'a', 'm'];
// var original = name.join('');  
// var reversed = name.slice().reverse().join(''); 
// if (original === reversed) {
//   console.log("This is palindrome");
// } else {
//   console.log("This is not palindrome");
// }


//? 12. Given two arrays, find which numbers are not present in the second array.
// var list1 = [1,2,3,4,5,6]
// var list2 = [2,3,1,0,6,7]
// elements=[]
// for(var i of list1){
//    if (!list2.includes(i)){
//        elements.push(i)
//    }
// }
// console.log(elements);


//?13. See this list:
//?marks = [[78, 76, 94, 86, 88],[91, 71, 98, 65, 76],[95, 45, 78, 52, 49]]
//?Think that this is marks of some students from last 3 years, you need to calculate the marks of all subjects.
//?For the above given list the total sum is- 1142.
// let marks = [
//    [78, 76, 94, 86, 88],
//    [91, 71, 98, 65, 76],
//    [95, 45, 78, 52, 49]
// ];
// let sum=0;
// for(let i of marks){
//    for(let j of i){
//        sum+=j
//    }
// }
// console.log(sum);


//? 14. How to find all pairs in an array of integers whose sum is equal to the given number?
// let n = [10, 11, 12, 13, 14, 17, 18, 19]
// let number =30;
// output = []
// for(let i of n){
//    for(let j of n){
//        if (i+j === number){
//            output.push([i,j])
//        }
//   }
// }
// console.log(output);


//? 15. Write a program to count how many odd numbers are there and how many even numbers are there in a given list.
// let elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43];
 
// let odd_numbers=0;
// let even_numbers=0;
// for(let i of elements){
//    if(i%2 ===0){
//        even_numbers+=1
//    }
//    else{
//        odd_numbers+=1
//    }
// }
// console.log(odd_numbers);
// console.log(even_numbers);


//? 16.Write a program to console the sum of odd numbers and sum of even numbers from a given list.
// let elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43];
// let sum_odd_numbers = 0;
// let sum_even_numbers = 0;
// for(let i of elements){
//    if(i % 2 ===0){
//        sum_even_numbers += i
//    }
//    else{
//        sum_odd_numbers += i
//    }
// }
// console.log(sum_odd_numbers);
// console.log(sum_even_numbers);


//? 17. Write a program to console the average of sum of odd and even numbers.
// let elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43];
// let sum_odd_numbers=0;
// let sum_even_numbers=0;
// for(let i of elements){
//    if(i % 2 ===0){
//        sum_even_numbers += i;
//    }
//    else{
//        sum_odd_numbers += i;
//    }
// }
// console.log((sum_even_numbers+sum_odd_numbers)/2);


//? 18. Write a program where it will console these 3 parameters for odd and even numbers.
// var elements = [23, 14, 56, 12, 19, 9, 15, 25, 31, 42, 43]
// var count_odd_numbers=0;
// var sum_odd_numbers=0;
// var sum_even_numbers=0;
// var count_even_numbers=0;
// for(var i of elements){
//    if(i%2 ===0){
//        sum_even_numbers+=i;
//        count_even_numbers+=1;
//    }
//    else{
//        sum_odd_numbers+=i;
//        count_odd_numbers+=1;
//    }
// }
// console.log((sum_even_numbers+sum_odd_numbers)/2);
// console.log(count_odd_numbers);
// console.log(count_even_numbers);
// console.log(sum_odd_numbers);
// console.log(sum_even_numbers);


//? 19. var kitnapaisahai = [3000, 600000, 324990909, 90990900, 30000, 5600000, 690909090, 31010101, 532010, 510, 4100]
//?Who has the more than 1 crore or equal to 1 crore called Crorepati hain.
//?Who has the more than 1 lakh or equal to 1 lakh called Lakhpati hain.
//?Who has less than 1 lakh they are called as Dilwale hain.
//?You have to print Count of crorepati, Count of lakhpati, Count of Dilwale.
// let kitna_paisa_hai = [3000, 600000, 324990909, 90990900, 30000, 5600000, 690909090, 31010101, 532010, 510, 4100]
// let count_of_crorepati = 0;
// let count_of_lakhpati = 0;
// let count_of_dilwale = 0;
// for( let  i of kitna_paisa_hai){
//    if(i >= 10000000){
//        count_of_crorepati += 1
//    }
//    else if(i>=100000){
//        count_of_lakhpati += 1
//    }
//    else{
//        count_of_dilwale += 1
//    }
// }
 
// console.log(count_of_crorepati);
// console.log(count_of_lakhpati);
// console.log(count_of_dilwale);


//? 20. Count of the elements that is repeated in a list.
//? var char_list = ["a", "n", "t", "a", "a", "t", "n", "n", "a", "x", "u", "g", "a", "x", "a"]
// let char_list = ["a", "n", "t", "a", "a", "t", "n", "n", "a", "x", "u", "g", "a", "x", "a"]
// uniques=[]
// for(let i of char_list){
//    if(!uniques.includes(i)){
//        uniques.push(i)
//    }
// }
// console.log(uniques);
 
// for(let j of uniques){
//    count = 0
//    for(let k of char_list){
//        if (j === k){
//            count+=1
//        }
//    }
//    console.log(j,count," times");
// }


//? 21. Remove the duplicates and put them in a separate list.?
// var number_list = [19, 17, 12, 17, 17, 18, 10, 17, 14, 12, 19, 17, 12, 13, 11]
// uniques = [];
// duplicates=[];
// for(var i of number_list){
//   if(!uniques.includes(i)){
//       uniques.push(i);
//   }
// }
 
// for(var j of uniques){
//   count=0;
//   for(var k of number_list){
//       if (j === k){
//           count+=1;
//       }
//   }
//  if(count >1){
//    duplicates.push(j);
//  };
// }
 
// console.log(duplicates);


//? 22. var mainStr = "the quick brown fox jumped over the lazy dog. the dog slept over the verandah."
//? subStr = "over"
//? You need to remove the all occurrences of subStr in mainStr and give the output
//? Output: the quick brown fox jumped the lazy dog. The dog slept on the verandah.
// var mainStr = "the quick brown fox jumped over the lazy dog. the dog slept over the verandah."
// var subStr = "over";
 
// var c = mainStr.split(" ");
// output="";
// for(var i of c){
//    output=output+i+" "
// }
// console.log(output);