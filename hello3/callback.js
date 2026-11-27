function add(a, b) {
    return a + b;
}

function calculate(a, b, callback) {
    console.log("Calculating...");
    return callback(a, b);
}

console.log(calculate(5, 6, add));