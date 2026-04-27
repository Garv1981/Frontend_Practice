// import React from 'react'

// const Child = (prop) => {
//   // console.log(prop.lunchbox)
//   let {lunchbox}=prop
//   let actualData = prop.data;
//   let {collegeName,city,stateName,pincode,Image}=actualData
//   console.log(Image)
//   return (
//     <div style={{backgroundColor:"skyblue",color:"white",textAlign:"center",fontSize:"50"}}>
//       {/* <p>Father sent your favourite dish : {lunchbox}</p>
//       <p>Enjoy , i have sent you {prop.money} rupees</p> */}
//       <div>
//         <p>this is your college name :</p><br />
//         <b><u style={{color:"black"}}>{collegeName}</u></b>
//         {/* <p>College city: {city}</p>
//         <p>College state: {stateName}</p>
//         <p>College pinocde: {pincode}</p><br /> */}
//         <p>Here is the college image 👇</p><br />
//         <img width={400} src={Image} alt="" />
//       </div>
//     </div>
//   )
// }

// export default Child.

// import React from 'react'

// const Child = (prop) => {
//   let {bell} = prop
//   return (
//     <div>
//       <button onClick={bell}>Click</button>
//     </div>
//   )
// }

// export default Child

// import React from 'react'

// const Child = (prop) => {
//   let {support}=prop
//   return (
//     <div>
//       {
//         support.map((ele,index)=>{
//             return(
//               <ul key={index}>
//                 <li>Trainers: <b>{ele}</b></li>
//               </ul>
//             )
//         })
//       }
//     </div>
//   )
// }

// export default Child

import React from 'react'

const Child = (prop) => {
  let {trainerName,rating}=prop
  return (
    <div style={{backgroundColor:"black",color:"white"}}>
      <h1>Name of the Trainer : {trainerName}</h1>
      <p>Rating : <b>{rating}</b></p>
    </div>
  )
}

export default Child



