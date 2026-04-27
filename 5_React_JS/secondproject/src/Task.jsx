// import React from 'react'
// import { useState } from 'react'

// const Task = () => {
//   let [name, setName] = useState("")
//   let [email, setEmail] = useState("")
//   let [password, setPassword] = useState("")
//   let [address, setAddress] = useState("")
//   let [city, setCity] = useState("")

//   function handleName(e) {
//     setName(e.target.value)
//   }

//   function handleEmail(e) {
//     setEmail(e.target.value)
//   }

//   function handlePassword(e) {
//     setPassword(e.target.value)
//   }

//   function handleAddress(e) {
//     setAddress(e.target.value)
//   }

//   function handleCity(e){
//     setCity(e.target.value)
//   }

//   function handleSubmit(e){
//     e.preventDefault(); 
//     console.log({name , email , password , address , city })

//   setName("")
//   setEmail("")
//   setPassword("")
//   setAddress("")
//   setCity("")
//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>

//       <input type="text" value={name} onChange={handleName} placeholder="Name" />
//       <br /><br />

//       <input type="text" value={email} onChange={handleEmail} placeholder="Email" />
//       <br /><br />

//       <input type="text" value={password} onChange={handlePassword} placeholder="Password" />
//       <br /><br />

//       <textarea value={address} onChange={handleAddress} placeholder="Address" />
//       <br /><br />

//       <select value={city} onChange={handleCity}>
//         <option value="">Select City</option>
//         <option value="Delhi">Delhi</option>
//         <option value="Mumbai">Mumbai</option>
//       </select>

//       <br /><br />

//       <button type="submit">Submit</button>

//     </form>
//     </div>
//   )
// }

// export default Task

// import React, { useState } from "react";

// const Task = () => {
//   let [users, setUsers] = useState([
//     { id: 1, name: "Garv" },
//     { id: 2, name: "Rahul" },
//     { id: 3, name: "Aman" }
//   ]);

//   const handleDelete = (id) => {
//     let updatedUsers = users.filter(user => user.id !== id);
//     setUsers(updatedUsers);
//   };

//   return (
//     <div>
//       {users.map(ele => (
//         <div key={ele.id}>
//           <div>{ele.name}</div> <br />
//           <button onClick={() => handleDelete(ele.id)}>Delete</button><br /><br />
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Task;

// import React, { useState } from "react";

// const Task = () => {
//   const [users, setUsers] = useState([
//     { id: 1, name: "Garv" },
//     { id: 2, name: "Rahul" },
//     { id: 3, name: "Aman" }
//   ]);

//   const handleEdit = (id) => {
//     const updatedUsers = users.map(user => {
//       if (user.id === id) {
//         return { ...user, name: "Aryan" };
//       }
//       return user;
//     });

//     setUsers(updatedUsers);
//   };

//   return (
//     <div>
//       {users.map(user => (
//         <div key={user.id}>
//           <div>{user.name}</div><br />
//           <button onClick={() => handleEdit(user.id)}>Edit</button><br /><br />
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Task;