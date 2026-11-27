function placeOrder(orderId) {
    return new Promise((resolve, reject) => {
        let isAccepted = true;
        setTimeout(() => {
            if (isAccepted) {
                resolve({
                    "message": "your order has been accepted",
                    "id": orderId
                });
            } else {
                reject("Restaurant rejected your order");
            }
        }, 3000);
    })
}

placeOrder(101)
    .then((data) => {
        console.log(data.message),
            console.log(data.id)
    })
    .catch((error) =>
        console.log(error)
    )
    .finally(() =>
        console.log("order request completed"));
