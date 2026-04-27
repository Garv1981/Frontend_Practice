// let details = {
//   name : "garv",
//   salary : undefined,
//   pincode : 247001,
//   contact : 9639310025,
//   empID: "cap120",
//   company: "Google",
//   location : "Banglore",
//   "@coll-ege":"LPU",
//   Hobbies:["sleeping","reading"],
//   address:{
//     city : "Guntur",
//     statename : "Andhra"
//   }


// }
// details.havemoney = true; //adding
// delete details.empID; //deleting
// details.salary = "20LPA" //updating

// console.log(details.company)
// console.log(details.name)
// console.log(details["pincode"])
// console.log(details["@coll-ege"])
// console.log(details.address.city)

// console.log(details)

// console.log(Object.keys(details))
// console.log(Object.values(details))
// console.log(Object.entries(details))

let training = { course : "Java Full Stack",
  Year : "final",
  details:{
    Technologies : ["java","react"],
    duration:"6 months",
    Timimgs:"9-5"
  },
  salaryDetails:{
    salary:0,
    mentalHealth:undefined,
    holidays:false
  },
  mood:function(){
    console.log("Good Day")
  }

}

// console.log(training.details.Technologies[1])
// Object.freeze(training); // no add , no delete , no update
// Object.seal(training); // no add , no delete , only update

training.mood()