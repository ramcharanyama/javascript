let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5, 6];
console.log(arr2);

let arr3 = [7, 8, 9];
let res = [...arr1, ...arr3];
console.log("let res = [...arr1, ...arr3];");
console.log(res, "\n");

let mini = Math.min(...arr2);
console.log("let mini = Math.min(...arr2); ");
console.log(mini, "\n");

let obj1 = { a: 1, b: 2 };
let obj2 = { ...obj1, b: 3, c: 4 };
console.log("let obj2 = { ...obj1, b: 3, c: 4 }; ");
console.log(obj2, "\n");