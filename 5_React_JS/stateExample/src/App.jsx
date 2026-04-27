// import { useState } from 'react'
// import React from 'react'

// const App = () => {
//   let [company , setCompany]=useState("TestYantra")
//   let handleClick=()=>{
//     setCompany("Accenture")
//   }
//   return (
//     <div>
//       <p>Company Name : {company}</p>
//       <button onClick={handleClick}>change company</button>
//     </div>
//   )
// }

// export default App

// import { useState } from 'react'
// import React from 'react'

// const App = () => {
//   let [battery,setBattery]=useState(50)
//   let Charging=()=>{
//     setBattery(100)
//   }
//   let usePhone=()=>{
//     if(battery >=20){
//     setBattery(battery-10)
//     }
//     else{
//     alert("you cannot use your phone")
//     }
//   }
//   return (
//     <div>
//       <p>Phone Charging : {battery}%</p>
//       <button onClick={Charging}>charge 🔋</button>
//       <button onClick={usePhone}>Use Phone 📱</button>
//       {battery <= 20 && <p>Turn  on power saving mode ⚡</p>}
//     </div>
//   )
// }

// export default App

// import { useState } from 'react'
// import React from 'react'

// const App = () => {
//   let [isSleeping, setisSleeping]=useState(true)
//   function toggle(){
//     setisSleeping(!isSleeping)
//   }
//   return (
//     <div>
//       <p>{isSleeping? "sleeping 😴" : "awake "}</p>
      
//       <button onClick={toggle}>Toggle</button>
      
//     </div>
//   )
// }

// export default App

// import { useState } from 'react'
// import React from 'react'

// const App = () => {
//   let [cricketers,setCricketers]=useState(["Dhoni","Hardik","Hitman"])
//   function addCricketers(){
//     setCricketers([...cricketers,"Krunal"])
//   }
//   return (
//     <div>
//       {
//         cricketers.map((ele,index)=>{
//             return(
//               <ul key= {index}>
//                   <li>{ele}</li>
//               </ul>
//             )
//         })
//       }
//       <button onClick={addCricketers}>Add Cricketer</button>
      
//     </div>
//   )
// }

// export default App


// import { useState } from 'react'
// import React from 'react'

// const App = () => {
//   let [user,setUser]=useState({name:"Ram",age:20})
//   function increaseAge(){
//     setUser({...user,age:user.age+1})
//   }
//   return (
//     <div>
//       <p>Username:{user.name}</p>
//       <p>Age : {user.age}</p>
//       <button onClick={increaseAge}>Increase Age</button>
      
//     </div>
//   )
// }
// export default App

// import { useState } from 'react'
// import React from 'react'

// const App = () => {
//   let [count,setCount]=useState(0)
//   function increase(){
//     setCount(count +1)
//   }
//   function decrease(){
//     if(count > 0){
//     setCount(count -1)
//     }
//   }
//   function reset(){
//     setCount(0)
//   }
//   return (
//     <div>
//       <p>Count Value: {count}</p>
//       <button style={{color:"green"}} onClick={increase}>Increase</button>
//       <button style={{color:"red"}} onClick={decrease}>Decrease</button>
//       <button style={{color:"blue"}} onClick={reset}>Reset</button>
      
//     </div>
//   )
// }
// export default App
import { useState } from 'react'
import React from 'react'

const App = () => {
  let [data,setData]=useState("")
  
  return (
    <div>
     <p>{data?"data is present":"undefined"}</p>
 
    </div>
  )
}
export default App

import { useState } from 'react'
import React from 'react'

// const App = () => {
//   let [users, setUsers] = useState([
//     { name: "Ram", age: 20 },
//     { name: "Shyam", age: 22 }
//   ])

//   function increaseAllAge() {
//     let updatedUsers = users.map((u) => {
//       return { ...u, age: u.age + 1 }
//     })
//     setUsers(updatedUsers)
//   }

//   return (
//     <div>
//       {users.map((u, index) => (
//         <div key={index}>
//           <p>Name: {u.name}</p>
//           <p>Age: {u.age}</p>
//         </div>
//       ))}

//       <button onClick={increaseAllAge}>Increase All Age</button>
//     </div>
//   )
// }

// export default App



































// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>Document</title>
//   <style>
//      main{
//       height: 60vh;
//       width: 70%;
//       border: 2px solid black;
//       display:grid;
//       grid-template-columns: 1fr 1fr 1fr;   /*grid container properties*/
//       grid-template-rows: 1fr 1fr 1fr 1fr;
//       /* background-color: green; */
//       margin:60px auto;
//       gap: 10px;
//     }
//     .box{
      
//       /* margin: 5px; */
//       background-color: green;
//     }
//     .box1{
//       grid-row-start:1; /*grid item  properties*/
//       grid-row-end:2;
//       grid-column-start:1;
//       grid-column-end:4;
//     }
//     .box2{
//       grid-area: 2/1/4/2; /*row start/column start/row end/column end */
//     }
//     .box3{
//       grid-row-start:2;
//       grid-row-end:3;
//       grid-column-start:2;
//       grid-column-end:4;
//     }
//     .box6{
//       grid-row-start:4;
//       grid-row-end:5;
//       grid-column-start:1;
//       grid-column-end:4;
//     }
//   </style>
// </head>
// <body>
//   <main>
//     <section class="box box1">1</section>
//     <section class="box box2">2</section>
//     <section class="box box3">3</section>
//     <section class="box box4">4</section>
//     <section class="box box5">5</section>
//     <section class="box box6">6</section>
//   </main>
// </body>
// </html>



