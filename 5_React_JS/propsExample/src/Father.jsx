// import React from 'react'
// import Child from './Child'
// // import LPUIMAGE from "../src/yes.jpg" 

// const Father = () => {
//   let address = {
//     collegeName:"LPU",
//     city:"Phagwara",
//     stateName:"Punjab",
//     pincode:144411,
//     Image: LPUIMAGE 
//   }
//   return (
//     <div>
//       <Child lunchbox="upma" money={500} data={address}/>
//     </div>
//   )
// }

// export default Father.

// import React from 'react'
// import Child from './Child'

// const Father = () => {
//   function LunchBreak() {
//     alert("only 5 minutes are there")
//   }
//   return (
//     <div>
//       <Child bell={LunchBreak}/>
//     </div>
//   )
// }

// export default Father

// import Child from './Child'
// import React from 'react'

// const Father = () => {
//   let trainers = ["hari","kalam","sushant"]
//   return (
//     <div>
//       <Child support={trainers}/>
//     </div>
//   )
// }

// export default Father


import React from 'react'
import Child from './Child'

const Father = () => {
  return (
    <div style={{border:"1px grey black", width: "500px", textAlign:"center",margin:"20px auto"}}>
      <Child trainerName="Hari" rating="3 ⭐"/>
      <Child trainerName="Kalam" rating="5 ⭐"/>
      <Child trainerName="Sushant" rating="4 ⭐"/>
    </div>
  )
}

export default Father



