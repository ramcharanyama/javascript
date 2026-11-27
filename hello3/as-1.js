// function hello() {
//     console.log("Hello, World!");
// }
// setTimeout(hello, 3000);

/* --------------- */

// setTimeout(() => {
//     console.log("written inside arrow function");
// }, 3000);

/* ---------------- */
console.log("one , outside of timeout");
console.log("two, outside of timeout");
setTimeout(() => {
    console.log("three written inside timeout");
}, 3000);
console.log("four, outside of timeout");
console.log("five, outside of timeout");