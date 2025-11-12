// 1. Write a higher-order function
// runTwice(fn)` that
// takes another function and executes it two times.

// function runTwice(fn){
//     fn();
//     fn();
// }
// runTwice(function(){
//     console.log("heloo");
// })


// 2. Create one pure function that always returns the same output for a given input, and one impure function using a global variable.

// function pure(a,b){
//     return console.log(a+b);
// }
// pure(2,3);
// pure(2,3);

// let variable = 2;
// function impure(a){
//     variable++;
//     return console.log(variable+a);;
// }

// impure(2);
// impure(2);

// 3.Write a function that uses object destructuring inside parameters to extract and print `name` age.
// function age({name,age}){
//     console.log(name);
//     console.log(age);
// }

// age(obj = {
//     name:"chetan",
//     age:18
// })


// 4. Demonstrate the difference between normal function and arrow function when used as object methods (the `this` issue).
// console.log(this);

// let obj = {
//    fnx: function(){
//         console.log(this);
//     },
//    arrow: () => {
//         console.log(this);
//     }
// }

// obj.fnx();
// obj.arrow()


// 5. Given an array of numbers, use`map()` to create a new array where each number is squared.
// let arr = [2,3,4,5,6];
// let newArr = arr.map(function(val){
//     return val * val
// })
// console.log(arr);
// console.log(newArr);



// 6. Use `filter()` to get only even numbers from an array.
// let arr = [1,2,3,4,5,6,7,8,9];
// let newArr = arr.filter( x => x % 2 === 0);

// console.log(newArr);


// let arr = [1,23,4,6,7,9,2,];
// let newArr = arr.filter(function(x){
//     return x%2 ===0;
// })
// console.log(newArr);


// // 7. Use `reduce()` to find the total salary from an array of numbers `[1000, 2000, 3000]`.

// let salary = [1000,2000,3000];
// let totalSalary = salary.reduce(function(acc,val){
//     return acc + val;
// },0)

// console.log(totalSalary);


// 8. Create an array of names and use `some()` and `every()` to test a condition (e.g., all names longer than 3 chars).

// let arr = ["chetan", "om","com","ku"];
// let newArr = arr.some( x => x.length > 3);
// console.log(newArr);

// let newArr = arr.every(x => x.length > 3);
// console.log(newArr);


// 9. Create an object `` user and test the behavior of `Object.freeze()` and `Object.seal()` by adding/changing keys.
// object.freeze me hum object ki kuch value change nhi kr skte aur na hi kuch add kr skte hai aur seal me hum value change kr skte hai but add nhi kr skte.



// 10. Create a nested object (`user → address → city`) and access the city name inside it.

// let obj = {
//     user:"chetan",
//     address:{
//         name:"chetan",
//         city:"jaipur"

//     }
// };
// function getCity(userObj){
//     return userObj.address.city;
// }

// console.log(getCity(obj));
























