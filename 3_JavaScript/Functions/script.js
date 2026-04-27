// function lunchBreak(){
//   console.log("Students are waiting for Lunch break...")
//   console.log("but my devil trainer not giving break 😡")
// }

// // lunchBreak()
// function coffeeMachine(customer , typeoftea="Hot Tea"){
//   console.log("Type of tea",typeoftea)
//   console.log("Boil the water")
//   console.log("Add tea powder")
//   console.log("Add Milk")
//   console.log("Add Sugar")
//   console.log("Enjoy")
//   console.log("Prepared for",customer,"😊")
// }

// coffeeMachine("Aryan","Cold tea")


// function details(university , student , cgpa){
//   console.log("Name of the university",university)
//   console.log("Name of the student: ",student)
//   console.log("Student CGPA : ",cgpa)
// }

// details("LPU","GARV",8.2)

// function add(a,b){
//   console.log("hello")
//   return a+b
//   console.log("bye")
// }
// let res = add(10,2)
// console.log(res)

// function f1(){
//   console.log("hello")
//   return;
// }
// let a = f1();
// console.log(a)  // hello undefined

// function f2(){
//   console.log("hi!!!")
// }
// let b= f2();
// console.log(b) //hi!!! undefined

// let c = function (){  //anonymous function
//     console.log("hello")
// }
// c() 

// let b = function a(){
//     console.log("hello")
// }
// b() // we cannot call a()

// let a = () =>
//   "Hi"

// console.log(a())

// let a = () =>
//   "Hi"

// let b = a()
// console.log(b)

// function aryan(){
//   console.log("aryan")
// }

// function b(student){
//   console.log("helllo")
//   // console.log(student())
//   student();
// }

// b(aryan)

// function h1(){
//   console.log("aa")
//   return function h2(){
//     console.log("bb")
//   }
// }

// h1()
// let res = h1();
// // console.log(res)
// res()

// function outer(){
//   let like = 0
//   function inner(){
//     console.log(like)
//   }
//   inner()
// }
// outer()

// function getNotification(){
//     console.log("Hey!! i reached home Safely...😊");
    
// }

// function travelling(message){
//  console.log("Going to home....🚘");
//  message()
 
// }
// travelling(getNotification)




// function f1(){
//     console.log("This is higher order function i am going to return f2 function");
//   return function f2(){
//     console.log("This is returned function");
//    }
// }
// let a=f1()
// // console.log(a);
// a()



// function outer(){
//     let like=10;
//      function inner(){
//             console.log("Your likes count: ",like);
//      }
//      inner()
// }
// outer()





// function movieplan(){
//     console.log("Planning for movie");

//      function bookTicket(){
//         console.log("Booked ticket");
         
//      }
//      bookTicket()

//      function buyPopCorn(){
//         console.log("Buying pop corn..🍿");
//      }
//      buyPopCorn()

//      function enjoy(){
//          console.log("Enjoying Movie...🎥");
//      }
//      enjoy()

// }
// movieplan()



// var a=10;
// let b=20;
// const c=30;


// console.log(a);
// console.log(b);
// console.log(c);



// function f1(){
//    console.log(a);
//    console.log(b);
//    console.log(c);  
// }
// f1()



// if(true){
// console.log(a);
// console.log(b);
// console.log(c);
// }

// console.log(a);
// console.log(b);
// console.log(c);





// function f1(){
//     var a=10;
//     let b=20;
//     const c=30;
//     console.log(a);
//     console.log(b);
//     console.log(c);   
// }
// f1()
//   console.log(a);
//     console.log(b);
//     console.log(c); 


// if(true){
//     var a=10;
//     let b=20;
//     const c=30;
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
//     console.log(a);
//     console.log(b);
//     console.log(c);


// let message = `s
// yash ` ;
// console.log(message)

// let a = "4949"
// console.log(a.padStart(6,"X"))

// let days=["Friday","Saturday","Sunday"]
// let ans = days.forEach((ele , ind)=>{
//   console.log(ele)
//   console.log(ind)
//   return "hello"
// })
// console.log(ans)

// let Students = ["garv","aryan","yusuf"]
// Students.forEach((person,index , arr)=>{
//   console.log(`hello ${person} !`)
//   console.log(index)
//   console.log(arr)
// })

// let numbers = [1,2,3]
// let result = numbers.map((ele)=>{
//   console.log("this is map method")
//   return ele*2
// })

// console.log(result)

// let prices=[100,65,250,400,567]
// prices.map((ele)=>{
//   let tax = 30;
//   console.log("total bill you have to pay : ",ele+tax)
// })

// let ages = [18,20,35,40,50,77]
// let result = ages.filter((ele)=>{
//   return ele > 30
// })
// console.log(result)

// let ages = [18,20,35,40,50,77]
// let result = ages.filter((ele)=>{
//   return ele % 2 ==0
// })
// console.log(result)

// let num = [1,2,3]
// let res = num.reduce((acc,val)=>{
//   return acc+val
// },10)
// console.log(res)

//array destructing
// let fruits = ["mango","Apple","Guava","Orange","Carrot"]
// let[second , third, first , fourth , fifth]=fruits
// console.log(third)

// let details=["headphones","laptop","shirt",[3500,4500,1200],"shoes"]
// let[a,b,c,[first,second,third,fourth],e]=details
// console.log(third)


// let product = {
//   "item":"watch",
//   price:5000,
//   details:{
//     loc : "hyderabad",
//     brand:"fastrack"
//   },
//   material:"steel"
// }


// let {item,price,details:{loc,brand},material}=product;
// console.log(brand)

// function flipkart(p1,...cart){
//   console.log(p1)
//   console.log(cart)
//   // console.log(p2)+
// }
// flipkart("shirt","shoes","watch")

let userInput = prompt("please enter ")