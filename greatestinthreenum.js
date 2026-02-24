// // // // // let arr=[56,46,69]
// // // // // let sort=([a,b,c]) =>{
// // // // //     if(a>b && a>c){
// // // // //         console.log("max:",a)
// // // // //     } else if(b>a && b>c){
// // // // //         console.log("max:",b)
// // // // //     } else{
// // // // //         console.log("max:",c)
// // // // //     }
// // // // // }
// // // // // sort(arr)
// // // // let arr=[2,3,4,5,6,7,9,10,13]
// // // // let squares=0
// // // // arr.forEach((k)=>{
// // // //     if(k%2==0){
// // // //         console.log(k)
// // // //         squares += k**2
// // // //     }
// // // // }) 
// // // // console.log("sum of squares of even number:",squares)
// // // // -------------------------------------------------------------------------------------------------------------------------------------------------------
// // // const add=(a,b,c)=>a+b+c
// // // console.log(add(1,2,3))
// // // -----------------------------------------------------------------------------------
// // const add=(a,b,c)=>a+b+c
// // num=[1,2,3]
// // console.log(add(...num))
// // ----------------------------------------------------------------------------------------------------
// const csS=["Ram","Aktu"]
// const itS=["Piyush","aram"]
// const all=[...csS,...itS]
// console.log(all)
// ---------------------------------------------------------------------------------------------------------------------------------------------
// let total=0
// const sum =(...num)=>{
//     num.forEach((k)=>{
//         total+=k
//     })
// }
// sum(1,2,3,4,5,6,7,8,9,10)
// console.log(total)
// -----------------------------
// const show=(name,...skills)=>{
//     console.log(name)
//     console.log(skills)
// }
// show("Piyush","ankit","pranjal")
// ---------------------------------------------
// const obj={
//     name:"piyush",
//     age:22,
//     course:"javascprit",
//     address:{
//         city:"ghaziabad",
//         state:"up"
//     }

// }
// const obj2={...obj,id:52}
// console.log(obj2)
// const addev=(...nums)=>{
//     console.log(nums)
// }
// addev(2,3,4,5,6,7,8,9,10)
//------------------------------
//default values
// let marks = [80]; 
// let [math = 0, science = 0] = marks; 
// console.log(math); 
// console.log(science);
//----------------------------------
// let data = []; 
// let [a = 10, b = 20] = data; 
// console.log(a); 
// console.log(b);
//---------------------------------
// let data = [0, null];
// let [a = 10, b = 20] = data;
//---------------------------------
// let product = {
// name: "Laptop"
// };
// let { name, price = 0 } = product;
// console.log(name);
// console.log(price);
//-----------------------------------------
