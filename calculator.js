// // // // // // const add=(a,b) =>a+b
// // // // // // const sub=(a,b) =>a-b
// // // // // // const multi=(a,b) =>a*b
// // // // // // const div=(a,b) =>a/b
// // // // // // console.log(add(2,3))
// // // // // // console.log(sub(6,4))
// // // // // // console.log(multi(6,9))
// // // // // // console.log(div(5,2))
// // // // // function greet(name,callback,callback){
// // // // //     console.log("Hello",name)
// // // // //     callback()
// // // // //     callback()
// // // // // }
// // // // // function sayBye(){
// // // // //     console.log("bye bye")
// // // // // }
// // // // // function saythanks(){
// // // // //     console.log("thanks")
// // // // // }
// // // // // greet
// // // // // Rest operator collects all arguments into an array
// // // // function sumNumbers(...numbers) {
// // // //     return numbers.reduce((total, num) => total + num, 0);
// // // // }

// // // // // Example
// // // // console.log(sumNumbers(10, 20, 30, 40)); // 100
// // // const arr1 = [1, 2, 3];
// // // const arr2 = [4, 5, 6];

// // // // Spread operator expands arrays
// // // const mergedArray = [...arr1, ...arr2];

// // // console.log(mergedArray); // [1, 2, 3, 4, 5, 6]
// // const user = {
// //     name: "Piyush",
// //     age: 20,
// //     city: "Ghaziabad"
// // };

// // // Copy + update
// // const updatedUser = {
// //     ...user,
// //     age: 21,           // updated field
// //     country: "India"   // new field
// // };

// // console.log(updatedUser);
// function multiply(a, b, c) {
//     return a * b * c;
// }

// const numbers = [2, 3, 4];

// // Spread sends elements as individual arguments
// const result = multiply(...numbers);

// console.log(result); // 24

function loginUser(username, password, callback) {
    setTimeout(() => {
        console.log("Login verification started...");

        if (username === "user123" && password === "pass123") {
            console.log("Login successful");
            callback(null, { userId: 101, name: username });
        } else {
            callback("Login failed", null);
        }
    }, 1000);
}

function verifyCart(user, callback) {
    setTimeout(() => {
        console.log("Cart verification started...");

        const cart = ["Laptop", "Mouse"];

        if (cart.length > 0) {
            console.log("Cart verified");
            callback(null, { user, cart });
        } else {
            callback("Cart is empty", null);
        }
    }, 1000);
}

function processPayment(orderDetails, callback) {
    setTimeout(() => {
        console.log("Payment processing started...");

        const paymentStatus = true;

        if (paymentStatus) {
            console.log("Payment successful");
            callback(null, { ...orderDetails, paymentId: "PAY12345" });
        } else {
            callback("Payment failed", null);
        }
    }, 1000);
}

function placeOrder(finalDetails, callback) {
    setTimeout(() => {
        console.log("Order placement started...");
        console.log("Order placed successfully");

        callback(null, {
            orderId: "ORD98765",
            ...finalDetails
        });
    }, 1000);
}

loginUser("user123", "pass123", (err, user) => {
    if (err) return console.log(err);

    verifyCart(user, (err, orderDetails) => {
        if (err) return console.log(err);

        processPayment(orderDetails, (err, paymentDetails) => {
            if (err) return console.log(err);

            placeOrder(paymentDetails, (err, finalOrder) => {
                if (err) return console.log(err);

                console.log("Final Order Details:", finalOrder);
            });
        });
    });
});
