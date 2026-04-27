let price:number;
price= 699;

let product:string="headphones";
product = "HeadPhones";

console.log(price)
console.log(product)

let isStudent:boolean;
isStudent = true
console.log(isStudent)

let address : undefined;
address=undefined;
console.log(address)

let salary:null = null;
console.log(salary)

let user1:Symbol;
user1 = Symbol("Ram")
console.log(user1)

let num1:bigint;
num1=30n;
let num2:bigint;
num2=40n;
console.log(num1+num2)

let rollNo:number[]=[101,102]
let branches:string[]=["cse","ece"]

console.log(rollNo)
console.log(branches)

let mixed:(number|string|boolean)[]=[10,"Garv",true]
console.log(mixed)

let details:{name:string,age:number,address:{city:string}}={
  name:"Ram",
  age:10,
  address:{
    city:"hyderabad"
  }
}
console.log(details)

function lateComers(student1:string,rollNo:number){
  console.log(student1);
  console.log(rollNo);

}
lateComers("yusuf",420)

function smileCompetition():string{
  return "rahul"
}

let res = smileCompetition()
console.log(res)

//any
let canteen:any;
canteen="tea"
canteen=15
canteen=true
canteen=null

//tuple-fixed order 
let detail:[name:string,age:number,isEmployee:boolean]=["kalam",20,true]
console.log(detail)

//literals - you can use your custom values
let yusuf_status: "angry"|"smile"
yusuf_status ="angry"  // we cannot choose any value except angry and smile
console.log(yusuf_status)

function listen():void{   
  console.log("listen to the class")
}
listen()

//problem with any
// let message:any
// message="hello"
// message = true // it will give error if datatype is other than string 
// console.log(message.toUpperCase())

//unknown
// let message:unknown
// message="hello"
// message=45
// if(typeof(message)==="string"){
//   console.log(message.toUpperCase())
// }
// else{
//   console.log(message)
// }

//optional parameters
// function lunchBreak(time:number,day?:string){
//   console.log(time)
//   console.log(day)
// }
// lunchBreak(1)

// function fun(mood:string="smile"){
//   console.log(mood)
// }
// fun()

// let a = (college:string,buildingNo:number,isCollegeGood:boolean):string=>{
//   console.log(college)
//   console.log(buildingNo)
//   console.log(isCollegeGood)
//   return "duck out"
// }
// a("LPU",10,true)

// function chitChat(...rest:number[]){
//   console.log(rest)
// }
// chitChat(20,30)

// interface user{
//   name:string,
//   readonly spects :string,
//   rollNo : number
// }

// let student1: user={
//   name:"Yusuf",
//   spects : "32mp",
//   rollNo:101
// }
// let student2: user={
//   name:"Aryan",
//   spects : "48mp",
//   rollNo:102
// }

// console.log(student2.name)
// student1.rollNo = 103
// console.log(student1.rollNo)


function f5(rating:string|number){
  if(typeof rating === "string"){
    console.log(rating.toUpperCase())
  }
  else{
    console.log(rating)
  }
}