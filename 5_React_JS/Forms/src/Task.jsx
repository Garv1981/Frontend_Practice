// import React, { useRef } from 'react'

// export default function App() {
//   let nameref=useRef()
//   let emailref=useRef()
//   function submit(e){
//     e.preventDefault()
//     let name=nameref.current.value
//     let email=emailref.current.value
//     console.log("Name: ",name);
//     console.log("Email: ",email);
//   }
//   return (
//     <div>
//       <form onSubmit={submit}>
//         <input type="text" ref={nameref} placeholder='Enter your name'/>
//         <br /><br />
//         <input type="email" ref={emailref} placeholder='Enter your email'/>
//         <br /><br />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// import React, { useEffect, useState } from 'react'

// export default function App() {
//   let [rating, setRating]= useState(0)
//   function addClick(){
//     setRating(rating+1)
//   }
//   useEffect(()=>{
//     alert("Rating is going to increase")
//   },[rating])
//   return (
//     <div>
//       <p>Rating: <b>{rating}</b></p>
//       <button onClick={addClick}>Add rating</button>
//     </div>
//   )
// }

// import React, { useEffect, useState } from "react";

// export default function App() {
//   let [timer, setTimer] = useState(5);
//   useEffect(() => {
//     let id = setInterval(() => {
//       setTimer((prev) => {
//         if (prev <= 0) {
//           clearInterval(id);
//           return 0;
//         }
//         return prev - 1;
//       });
//     }, 1000);
//   }, []);
//   return (
//     <div>
//       <p style={{ color: timer === 0 ? "red" : "black", backgroundColor:"skyblue", textAlign:"center", height:"50px", fontSize:"40px"}}>
//         Timer expires in <b>{timer}</b> seconds
//       </p>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";

// export default function App() {
//   let [actualdata, setActualdata] = useState([]);
//   useEffect(() => {
//     async function fetchdata() {
//       try {
//         let data = await fetch("https://fakestoreapi.com/users");
//         console.log(data);
//         let result = await data.json();
//         console.log(result);
//         setActualdata(result);
//       } catch (error) {
//         console.log(error);
//       }
//     }
//     fetchdata()
//   },[]);
//   return (
//   <div style={{display:"flex", flexWrap:"wrap", gap:"10px", justifyContent:"center"}}>
//     {actualdata.map((user) => (
//         <div key={user.id} style={{display:"flex", flexDirection:"column", border: "5px solid black", borderRadius: 8, padding: 16, marginBottom: 12, width:"20%", textAlign:"center", backgroundColor:"lightgreen", fontSize:"20px"}}>
//           <p><b>Username:</b> {user.username}</p>
//           <p><b>City:</b> {user.address.city}</p>
//           <p><b>Zipcode:</b> {user.address.zipcode}</p>
//         </div>
//       ))}
//   </div>);
// }


// import React, {useState } from 'react'

// export default function App() {
//   let [name, setName]=useState("")
//   let [email, setEmail]=useState("")
//   let [password, setPassword]=useState("")
//   let [avatar, setAvatar]=useState("")
//   function handleName(e){
//     setName(e.target.value)
//   }
//   function handleEmail(e){
//     setEmail(e.target.value)
//   }
//   function handlePassword(e){
//     setPassword(e.target.value)
//   }
//   function handleAvatar(e){
//     setAvatar(e.target.value)
//   }
//   function handleSubmit(e){
//     e.preventDefault()
//     // console.log(name, email, password, avatar);
//     fetch("https://api.escuelajs.co/api/v1/users/",{
//       method:"POST",
//       headers:{"Content-Type":"application/json"},
//       body:JSON.stringify({name:name, email:email, password:password, avatar:avatar})
//     })
//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder='Enter name' value={name} onChange={handleName}/>
//         <br /><br />
//         <input type="email" placeholder='Enter email' value={email} onChange={handleEmail}/>
//         <br /><br />
//         <input type="password" placeholder='Enter password' value={password} onChange={handlePassword}/>
//         <br /><br />
//         <input type="text" placeholder='Enter image path' value={avatar} onChange={handleAvatar}/>
//         <br /><br />
//         <button>Submit</button>
//       </form>
//     </div>
//   )
// }

// anything except read the above should be followed 

// import React, { useState } from "react";
// import './App.css'

// export default function App() {
//   const [formdata, setFormdata] = useState({
//     name: "",
//     message: "",
//     city: "",
//     gender: "",
//     hobbies: [],
//   });

//   function handleStudentsMind(e) {
//     const { name, value, type, checked } = e.target;

//     let updatedData = { ...formdata };

//     if (type === "checkbox") {
//       if (checked) {
//         updatedData.hobbies = [...formdata.hobbies, value];
//       } else {
//         updatedData.hobbies = formdata.hobbies.filter((item) => item !== value);
//       }
//     } else {
//       updatedData[name] = value;
//     }

//     setFormdata(updatedData);
//   }

//   function submit(e) {
//     e.preventDefault();
//     console.log(formdata);
//   }

//   return (
//     <div id="box">
//       <h1>My Form</h1>
//     <form onSubmit={submit}>
//       <div id="namefield">
//       <label htmlFor="name">Name</label>
//       <input id="name" type="text" name="name" value={formdata.name} placeholder="Enter your name" onChange={handleStudentsMind}/>
//       </div>
//       <br /><br />
//       <div id="msgfield">
//       <label htmlFor="message">Message</label>
//       <textarea id="message" name="message" value={formdata.message} onChange={handleStudentsMind} placeholder="Write anything"></textarea>
//       </div>
//       <br /><br />
//       <div id="locfield">
//       <label htmlFor="loc">Location</label>
//       <select id="loc" name="city" value={formdata.city} onChange={handleStudentsMind}>
//         <option value="">Select City</option>
//         <option value="Chennai">Chennai</option>
//         <option value="Bengaluru">Bengaluru</option>
//       </select>
//       </div>
//       <br /><br />
//       <label htmlFor="gender">Gender</label>
//       <label>
//         <input id="gender" type="radio" name="gender" value="male" checked={formdata.gender === "male"} onChange={handleStudentsMind}/>Male
//       </label>
//       <label>
//         <input id="gender" type="radio" name="gender" value="female" checked={formdata.gender === "female"} onChange= {handleStudentsMind}/>
//         Female
//       </label>
//       <br /><br />
//       <label htmlFor="hobbies">Hobbies</label>
//       <label>
//         <input id="hobbies" type="checkbox" name="hobbies" value="Travelling" checked={formdata.hobbies.includes("Travelling")} onChange={handleStudentsMind} />Travelling
//       </label>
//       <label>
//         <input id="hobbies" type="checkbox" name="hobbies" value="Painting" checked={formdata.hobbies.includes("Painting")} onChange={handleStudentsMind} />Painting
//       </label>
//       <label>
//         <input id="hobbies" type="checkbox" name="hobbies" value="Dancing" checked={formdata.hobbies.includes("Dancing")} onChange={handleStudentsMind}/>Dancing
//       </label>
//       <br /><br />
//       <button type="submit">Submit</button>
//     </form>
//     </div>
//   );
// }

// import React, { useRef } from "react";
// export default function App() {
//   let nameref = useRef();
//   function login(e) {
//     e.preventDefault();
//     nameref.current.focus();
//   }
//   return (
//     <div>
//       <form onSubmit={login}>
//         <input ref={nameref} type="text" placeholder="Enter your name" />
//         <br /><br />
//         <input type="email" placeholder="Enter your email" />
//         <br /><br />
//         <button>Login</button>
//       </form>
//     </div>
//   );
// }

// import React from "react";
// import { useRef, useState } from "react";
// export default function App() {
//   let countref = useRef(0);
//   let [statecount, setStatecount] = useState(0);
//   function handlestate() {
//     setStatecount(statecount++);
//   }
//   function handleref() {
//     countref.current++;
//     console.log(countref.current);
//   }
//   return <div>
//     <p>Countref value: <b>{countref.current}</b></p>
//     <p>Statecount value: <b>{statecount}</b></p>
//     <button onClick={handlestate}>State button</button>
//     <button onClick={handleref}>Ref button</button>
//   </div>;
// }