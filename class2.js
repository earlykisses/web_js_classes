// // // let fname="piyush"
// // // let lname="kumar"
// // // let msg=`i am piyush kumar`
// // // console.log(fname+" "+lname)
// // // console.log(`hello my name is ${fname} ${lname}`)
// // // console.log(msg)
// // // let add=(a,b)=> a+b
// // // console.log(add(2,3))
// //  // const obj={
// //  //     name:"Piyush",
// //  //     age:19,
// //  //     Welcome:function(){
// //  //         console.log("My name is",this.name,this.age)
// //  //         console.log(this)
// //  //     }
// //  // };
// // // obj.Welcome();
// // // console.log(this)
// // // let add=(a,b) =>({name:"Piyush"})
// // // console.log(add(6,9))
// // const obj = {
// //     name: "Piyush",
// //     noramlFn: function () {
// //         console.log("Normal:", this.name);
// //     },
// //     arrowFn: () => {
// //         console.log("arrow:", this.name);
// //     }
// // };
// // obj.noramlFn();
// // obj.arrowFn();
// const promiseOne = new Promise(function(resolve,reject){
//     setTimeout(() => {
//         let error=true
//         if(error){
//             resolve({username:"Pranjal",pass:123})
//         }
//         else{
//             reject("Something went wrong")
//         }
//     }, 3000);
// })
// async function consumepromiseOne(){
//     try{
//     const response= await promiseOne
//     console.log(response) 
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// consumepromiseOne()
const checkCondition = true;

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (checkCondition) {
      resolve("✅ Operation successful after 2 seconds!");
    } else {
      reject("❌ Condition failed. Promise rejected.");
    }
  }, 2000);
});

myPromise
  .then((message) => {
    console.log("Success:", message);
  })
  .catch((error) => {
    console.log("Error:", error);
  });
