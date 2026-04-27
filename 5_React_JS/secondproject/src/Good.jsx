// import React from 'react'
// import { useState } from 'react'

// const Good = () => {
//   let[name , setName]=useState("")
//   function handleChange(e){
//     setName(e.target.value)
//   }
//   return (
//     <div>
//       <form action="">
//         <input type="text" placeholder='Type your name' value={name} onChange={handleChange}/>
//         <p>Name : <b>{name}</b></p>
//       </form>
//     </div>
//   )
// }

// export default Good

// import React from 'react'
// import { useState } from 'react'

// const Good = () => {
//   let[mssg , setMssg]=useState("")
//   function handleTextArea(e){
//     console.log(e)
//     console.log(e.target)
//     console.log(e.target.value)

//     setMssg(e.target.value)
//   }
//   return (
//     <div>
//       <form action="">
//        <textarea value={mssg} onChange={handleTextArea}></textarea>
//        <p>Message: <b>{mssg}</b></p>
//       </form>
//     </div>
//   )
// }

// export default Good


// import React from 'react'
// import { useState } from 'react'

// const Good = () => {
//   let[item , setItem]=useState("")
//   function handleDropDown(e){
//     setItem(e.target.value)
//   }
//   return (
//     <div>
//       <select value={item} onChange={handleDropDown}>
//         <option value="">Select Item</option>
//         <option value="Pizza 🍕">Pizza</option>
//         <option value="Burger 🍔">Burger</option>
//         <option value="Ice-Cream 🍧">Ice-Cream</option>
//       </select>
//       <p>Selected Item is : <b>{item}</b></p>
//     </div>
//   )
// }

// export default Good

// import React from 'react'
// import { useState } from 'react'

// const Good = () => {
//   let[checked , setChecked]=useState(false)
//   function handleChecked(e){
//     console.log(e)
//     setChecked(e.target.checked)
//   }
//   return (
//     <div>
//       <input type="checkbox" checked={checked} onChange={handleChecked} /> 2 years bond

//       {/* <p>{checked}</p> it will not display boolean values on UI */}
//     </div>
//   )
// }

// export default Good

// import React from 'react'
// import { useState } from 'react'

// const Good = () => {
//   let[gender,setGender]=useState("")
//   function handleRadio(e){
//     setGender(e.target.value)
//   }
//   return (
//     <div>
//       <input type="radio" value="male" checked={gender==="male"} onChange={handleRadio} />Male
//       <input type="radio" value="female" checked={gender==="female"} onChange={handleRadio} />Female
//     </div>
//   )
// }

// export default Good

// import React from 'react'
// import { useState } from 'react'

// const Good = () => {
//   let[gender,setGender]=useState("")
//   function handleRadio(e){
//     setGender(e.target.value)
//   }
//   return (
//     <div>
//       <input type="radio" value="male" checked={gender==="male"} onChange={handleRadio} />Male
//       <input type="radio" value="female" checked={gender==="female"} onChange={handleRadio} />Female
//     </div>
//   )
// }

// export default Good

import React from 'react'
import { useState } from 'react'

const Good = () => {
  let[hobbies,setHobbies]=useState([])
  function handleRadio(e){
    let value=e.target.value;
    let checked=e.target.checked;
    if(checked){
      setHobbies([...hobbies,value])
    }
    else{
      setHobbies(hobbies.filter((ele)=>{
        return ele!==value

      }))
    }
  }
  return (
    <div>
      <input type="checkbox" value="Football" onChange={handleRadio} />Football
      <input type="checkbox" value="Baseball" onChange={handleRadio} />Baseball
      <input type="checkbox" value="Cricket" onChange={handleRadio} />Cricket

      <p>Hobbies: {hobbies}</p>
      
    </div>
  )
}

export default Good



