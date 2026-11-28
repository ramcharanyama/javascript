// let response = fetch("https://dogapi.dog/api/v2/breeds")
// console.log(data)
// console.log(response)

//basic example
//---------------------------------------------
// const hello = async () => {
//     console.log("fetching data......");
//     let response = await fetch("https://dogapi.dog/api/v2/breeds");
//     console.log(response);
//     let data = await response.json();
//     console.log(data);
// }
// hello();


//funtion example
async function getdet() {
    try {
        const response = await fetch("https://dogapi.dog/api/v2/breeds");
        const data = await response.json();
        console.log(data.data[1].id);
    }
    catch (error) {
        console.log(error);
    }
}
getdet();
