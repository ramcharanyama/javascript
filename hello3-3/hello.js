// basic async function

function getdata(dataid) {
    return new Promise((resolve, reject) => {
        if (dataid) {
            resolve({
                message: "data recieved",
                id: dataid
            });
        } else {
            reject("data not recieved");
        }
    }, 3000)
}

async function getalldata() {
    let res = await getdata(1);
    console.log(res);
    console.log(res.message);
}

getalldata();