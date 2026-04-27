// import React from 'react'

// const App = () => {
//   return (
//     <div>
//       <button onClick={()=>{alert("Good Morning")}}>Click</button>
//     </div>
//   )
// }

// export default App
// import React from 'react'

// const App = () => {
//   function hello(student){
//     alert(`Hello ${student}`)
//   }
//   return (
//     <div>
//       <button onClick={()=>{
//         hello("Garv")
//       }}>Hello</button>
//     </div>
//   )
// }

// export default App

// import React from 'react'

// const App = () => {
//   function checking(e){
//     console.log(e)
//     console.log(e.target)
//     console.log(e.target.innerText)
//   }
//   return (
//     <div>
//       <h1>Event Object Example</h1>
//       <button onClick={checking}>Click</button>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   let[name , setName]=useState("")
//   let[email , setEmail]=useState("")
//   function handleChange(e){
//     setName(e.target.value)
//   }
//   function handleEmail(e){
//     setEmail(e.target.value)
//   }
//   return (
//     <div>
//       <p>Name : <b>{name}</b></p>
//       <input onChange={handleChange} type="text" placeholder='abc' />
//       <p>Email : <b>{email}</b></p>
//       <input onChange={handleEmail} type="email" placeholder='abc@gmail.com'/>
//     </div>
//   )
// }

// export default App

// import React from 'react'

// const App = () => {
//   function handleSubmit(e){
//     e.preventDefault()
//     alert("Form submitted")
//   }
  
//   return (
//     <div>
//       <form action="" onSubmit={handleSubmit}>
//         <input type="text" placeholder='enter your name' /><br /><br />
//         <input type="text" placeholder='enter your email' /><br /><br />
//         <button><i>Submit</i></button>
//       </form>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")

//   function handleSubmit(e){
//     e.preventDefault()

//     console.log(name)
//     console.log(email)

//     setName("")
//     setEmail("")
//   }

//   return (
//     <div>
//       <p>Name: <b>{name}</b></p>
//       <p>Email: <b>{email}</b></p>

//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder='garv' value={name}
//           onChange={(e) => setName(e.target.value)}
//         /><br /><br />

//         <input 
//           type="text" placeholder='garv@gmail.com' value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         /><br /><br />

//         <button><i>Submit</i></button>
//       </form>
//     </div>
//   )
// }

// export default App

// import React from 'react'

// const App = () => {
//   function orangeBack(){
//     document.body.style.backgroundColor="orange"
//   }
//   function greenBack(){
//     document.body.style.backgroundColor="green"
//   }
//   return (
//     <div>
//       <button onMouseOver={orangeBack} onMouseOut={greenBack}>Click Me</button>
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   const [bgColor, setBgColor] = useState("white")

//   function orangeBack(){
//     setBgColor("orange")
//   }

//   function greenBack(){
//     setBgColor("green")
//   }

//   return (
//     <div style={{ backgroundColor: bgColor, height: "100vh" }}>
//       <button 
//         onMouseOver={orangeBack} 
//         onMouseOut={greenBack}
//       >
//         Hover Me
//       </button>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   let [isLoggedin,setIsLoggedin] = useState(false)
//   function login(){
//     setIsLoggedin(true)
//   }
//   function logout(){
//     setIsLoggedin(false)
//   }
//   return (
//     <div>
//       {
//         isLoggedin ? <div>
//           <h1>Welcome back User</h1>
//           <p>You are successfully logged in</p>
//           <button onClick={logout}>Logout</button>
//         </div> :
//         <div>
//           <h1>Please Login</h1>
//           <p>You can access the dashboard</p>
//           <button onClick={login}>Login</button>
//         </div>
//       }
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   let [isOnline, setIsOnline] = useState(false)

//   function goOnline(){
//     setIsOnline(true)
//   }

//   function goOffline(){
//     setIsOnline(false)
//   }

//   return (
//     <div>
//       {
//         isOnline ? 
//         <div>
//           <h1>Status: Online</h1>
//           <p>You are connected to the internet</p>
//           <button onClick={goOffline}>Go Offline</button>
//         </div> 
//         :
//         <div>
//           <h1>Status: Offline</h1>
//           <p>No internet connection</p>
//           <button onClick={goOnline}>Go Online</button>
//         </div>
//       }
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//   let [isAvailable, setIsAvailable] = useState(true)

//   function buy(){
//     setIsAvailable(false)
//   }

//   function restock(){
//     setIsAvailable(true)
//   }

//   return (
//     <div>
//       {
//         isAvailable ? 
//         <div>
//           <h1>Status: In Stock</h1>
//           <p>Buy it fast</p>
//           <button onClick={buy}>Buy Now</button>
//         </div> 
//         :
//         <div>
//           <h1>Status: Out of Stock</h1>
//           <p>Wait for some time</p>
//           <button onClick={restock}>Check After Sometime</button>
//         </div>
//       }
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   let[pass,setPass]=useState(false)
//   function showorHide(){
//     setPass(!pass)
//   }
//   return (
//     <div>
//       <input type={pass?"text":"password"} />
//       <button onClick={showorHide}>{pass?"Hide":"Show"} password </button>
//     </div>
//   )
// }

// export default App
// 

// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   let [loading,setLoading] = useState(true)
//   useEffect(()=>{
//     setTimeout(()=>{
//       setLoading(false)
//     },4000)
//   },[])
//   return (
//     <div>
//       <h1>{loading?"Loading...":"Data Loaded"}</h1>
//     </div>
//   )
// }

// export default App


