// let prom = new Promise((resolve, reject) => {
//     // resolve("data recieved");
//     reject("error occurred");
// })

// // prom.then((data) => {
// //     console.log(data);
// // })

// prom.catch((error) => {
//     console.log(error);
// })

// --------------------
let prom = new Promise((resolve, reject) => {
    console.log("inside promise");
    resolve("data recieved");
    // reject("error occurred");
})

prom
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("finally completed");
    }) 