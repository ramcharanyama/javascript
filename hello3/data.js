// advanced callback hell example 

function getdata(dataid, getNextdata) {
    setTimeout(function () {
        console.log("data", dataid); // waits for 3 seconds
        if (getNextdata) {
            getNextdata();
        }
    }, 3000);
}
console.log("getting next data.......");
getdata(123, () => {
    console.log("getting next data.......");
    getdata(456, () => {
        console.log("getting next data.......");
        getdata(789);
    });
});