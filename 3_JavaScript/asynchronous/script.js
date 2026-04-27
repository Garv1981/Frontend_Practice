// console.log("welcome to the website")
// setTimeout(()=>{
//   alert("thankyou for using our website")
// },5000)
// console.log("Hi! Customer")

// console.log("welcome to the Uber!")
// setTimeout(()=>{
//   alert("your booking is confirmed")
//   console.log("Done!!!!")
// },5000)
// console.log("Booking is in progress")

// console.log("Time started")
// let count = 0;
// setInterval(()=>{
//   count++;
//   console.log(count)
// },1000)

// console.log("Time")
// setInterval(()=>{
// console.log(new Date().toLocaleString())

// },1000)

//toLocaleTimeString() , //toLocaleDateString()

// console.log("Time started")
// setInterval(()=>{
//   let count = 0;
//   count++;
//   console.log(count)
// },1000)

// console.log("start")
// setTimeout(()=>{
//   console.log("Aryan")
// },0)  // by default it will take 1 second
// console.log("end")

// console.log("Start")
// let id = setTimeout(()=>{
//   console.log("clear timeout")
// },3000)
// clearTimeout(id)  // id will not execute now 
// console.log("End")

// console.log("Timer Started")
// let count = 0
// let id = setInterval(()=>{
//   count++;
//   console.log("count : "+count)
//   if(count == 5){
//     clearInterval(id)  
//   }
// },1000)


//syntax for promise

// let promiseObject = new Promise((resolve , reject)=>{
//   if(condition){
//     resolve("message")
//   }else{
//     reject("reason")
//   }
// })

// promise
// console.log("order placed")
// let swiggy = new Promise((resolve , reject)=>{
//   let isFoodAvailable = false
//   setTimeout(()=>{
//     if(isFoodAvailable){
//       resolve("Food delivered")
//     }
//     else{
//       reject("delivery delayed due to heavy rain")
//     }
//   },8000)
// })

// //handling
// swiggy.then((value)=>{
//   console.log(value)
// })
// .catch((reason)=>{
//   console.log(reason)
// })

// console.log("DOING OTHER WORKS")

// console.log("Aryan is waiting for the bus")
// let transport = new Promise((resolve , reject)=>{
//   let isBusAvailable = true
//   setTimeout(()=>{
//     if(isBusAvailable){
//       resolve({
//         name:"Mausambi Travellers",
//         busNo : "KS07123",
//         busStatus : "Arrived"
//       })
//     }
//     else{
//       reject("Bus has delayed")
//     }
//   },5000)
// })

//handling
// transport.then((value)=>{
//   console.log(value.name)
//   console.log(value.busNo)
//   console.log(value.busStatus)
// })
// .catch((reason)=>{
//   console.log(reason)
// })

// console.log("Still Waiting")

// async function handlePromise(){
//   try{
//     let value =  await transport
//     console.log(value)
//   }
//   catch(error){
//     console.log(error)
//   }
// }

// handlePromise()

// convert JSON to Javascript
// let classBunk = `{
//   "students":10,
//   "branch":"CSE",
//   "roomNo":906
// }`

// let jsObject = JSON.parse(classBunk)
// console.log(jsObject)

// // convert Javascript to JSON
// let classBunk1 = {
//   "students":10,
//   "branch":"CSE",
//   "roomNo":906
// }

// let jsonObject = JSON.stringify(classBunk1)
// console.log(jsonObject)


// let promise1 = fetch("https://fakestoreapi.com/products")
// promise1.then((response)=>{
//   let promise2 = response.json();
//     promise2.then((data)=>{
//       data.forEach((ele,index) => {
//         console.log("PRICE :" , ele.price)
//         console.log("Category :" , ele.category)
//       });
//     })
// })

async function handlePromise() {
  try {
    let response = await fetch("https://fakestoreapi.com/products");

    let data = await response.json();

    data.forEach((ele) => {
      console.log("PRICE:", ele.price);
      console.log("Category:", ele.category);
      console.log("Title:", ele.title);
      console.log("Description:", ele.description);
    });

  } catch (error) {
    console.log(error);
  }
}

handlePromise();

