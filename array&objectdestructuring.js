// // // // const user={
// // // //     firstname:"Piyush",
// // // //     lastname:"Kumar",
// // // //     address:{
// // // //         city:"Ghaziabad",
// // // //         conutry:"India",
// // // //     }

// // // // };
// // // // let a=user.firstname
// // // // console.log(a)
// // // // let b=user.address.city
// // // // console.log(b)
// // // // let{firstname:fn,lastname:ln,address:{city,conutry}}=user // object destructuring
// // // // // console.log(firstname,lastname)
// // // // console.log(city)
// // // // console.log(fn,ln)
// // // let num=[1,2,3,4,5]
// // // let [a,b,c]=num
// // // console.log(a,b,c)
// // let colour=["red" , "black" , "white" ,"green"]
// // let [red,green]=colour
// // console.log(red,green)
// const student={
//     age:28,
//     city:"ghaziabad",
// };
// function showstudent({name,age,city}){
//     console.log("Name:",name);
//     console.log("age:",age);
//     console.log("city:",city);
// }
// showstudent(student)
const student={
    id:23,
    name:"Piyush",
    cousre:"English",
    address:{
        city:"Ghaziabad",
        conutry:"India"
    },
    marks:[90,89,65,100],
    admissionstatus:"confirmed"
}
function displayData({id,name,cousre,address:{city,conutry},marks:[s1,s2,s3,s4],admissionstatus}){
    console.log("id:",id)
    console.log("name:",name)
    console.log("cousre:",cousre)
    console.log("city:",city)
    console.log("conutry:",conutry)
    console.log("maths marks:",s1)
    console.log("science marks:",s2)
    console.log("sst marks:",s3)
    console.log("english:",s4)
    console.log(admissionstatus)
    let sum=s1+s2+s3+s4
    let avg=sum/4
    console.log("average makrs:",avg)
    if(avg>=80 && admissionstatus==="confirmed"){
        console.log("Eligible for Merit Schorlarship")
    } else{
        console.log("Regular Admission")
    }
}
displayData(student)