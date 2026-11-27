function getData(dataid) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let succ = true;
            if (succ) {
                resolve({
                    "message": "data recieved",
                    "id": dataid
                })
            } else {
                reject("error occuered");
            }
        }, 3000);
    });
}
getData(3000)
    // .then((data) =>  
    //     console.log(data)) //{ message: 'data recieved', id: 3000 }
    .then((data) => {
        console.log(data.message);
        console.log(data.id);
    })
    .catch((eror) =>
        console.log(eror))
    .finally(() =>
        console.log("finally completed"));