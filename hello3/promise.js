// basic promise example

// let prom = new Promise((resolve, reject) => {
//     // resolve("written inside promise");
//     resolve(123);
//     // reject("error written inside promise");
// })
// console.log(prom);


// api promise example
function getdata(dataid, getNextdata) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataid);
            resolve("success");
            if (getNextdata) {
                getNextdata();
            }
        }, 3000);
    });
}

getdata(123, () => {
    getdata(456)
})