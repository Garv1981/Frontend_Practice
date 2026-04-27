// import React, { useState, useEffect } from 'react'

// const App = () => {
//   const [timer, setTimer] = useState(10) 

//   useEffect(() => {
//     if (timer > 0) {
//       let interval = setInterval(() => {
//         setTimer(timer - 1)
//       }, 1000)

//       return () => clearInterval(interval)
//     }
//   }, [timer])

//   return (
//     <div style={{
//       border: "1px solid grey",
//       backgroundColor: "grey",
//       textAlign: "center",
//       borderRadius: "8px",
//       width: "70%",
//       margin: "30px auto"
//     }}>
//       <p style={{ color: timer === 0 ? "red" : "white" }}>
//         Timer Expires in <b>{timer}</b>
//       </p>
//     </div>
//   )
// }

// export default App

// import { useState, useEffect } from "react";

// function App() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       const res = await fetch("https://fakestoreapi.com/users");
//       const res1 = await res.json();
//       setData(res1);
//     }

//     fetchData();
//   }, []);

//   return (
//     <div style={{ gap: "10px",display:"flex", flexWrap: "wrap",justifyContent: "center"}}>
//       {data.map((item) => (
//         <div style={{height:"200px",width:"250px",backgroundColor:"cyan",textAlign:"center",border:"2px solid black", borderRadius:"10px"}}>
//         <h1 key={item.id}><b>Name :  </b>{item.name.firstname}</h1>
//         <p key={item.id}><b>Username :  </b>{item.username}</p>
//         <p key={item.id}><b>Zipcode :  </b>{item.address.zipcode}</p>
       
//         </div>
//       ))}
//     </div>
//   );
// }

// export default App;




// import { useState } from "react";



// export default function App() {
//   const [name, setname] = useState("");
//   const [email, setemail] = useState("");
//   const [password, setpassword] = useState("");
//   const [nameerror, setnameerror] = useState("");
//   const [emailerror, setemailerror] = useState("");
//   const [passworderror, setpassworderror] = useState("");
//   function handleName(e) {
//     setname(e.target.value);
//   }
//   function handleEmail(e) {
//     setemail(e.target.value);
//   }
//   function handlePassword(e) {
//     setpassword(e.target.value);
//   }
//   function handleSubmit(e) {
//     e.preventDefault();
//     if (name === "") {
//       setnameerror("Name is required");
//     }
//     if (!email.includes("@")) {
//       setemailerror("Enter valid email");
//     }
//     if (password.length<6) {
//       setpassworderror("Password must be 6+ chars");
//     }
//   }
//   return (
//   <div>
//     <form onSubmit={handleSubmit}>
//       <input type="text" value={name} placeholder="Enter your name" onChange={handleName}/>
//       <p style={{color:"red"}}>{nameerror}</p>
//       <br />
//       <input type="email" value={email} placeholder="Enter your email" onChange={handleEmail}/>
//       <p style={{color:"red"}}>{emailerror}</p>
//       <br />
//       <input type="password" value={password} placeholder="Enter your password" onChange={handlePassword}/>
//       <p style={{color:"red"}}>{passworderror}</p>
//       <br />
//       <button>Submit</button>
//     </form>
//   </div>
// );
// }


// import { useState } from "react";

// export default function App() {
//   const [name, setname] = useState("");
//   const [email, setemail] = useState("");
//   const [password, setpassword] = useState("");
//   const [nameerror, setnameerror] = useState("");
//   const [emailerror, setemailerror] = useState("");
//   const [passworderror, setpassworderror] = useState("");

//   function handleName(e) {
//     const value = e.target.value;
//     setname(value);

//     if (value === "") {
//       setnameerror("Name is required");
//     } else {
//       setnameerror("");
//     }
//   }

//   function handleEmail(e) {
//     const value = e.target.value;
//     setemail(value);

//     if (!value.includes("@")) {
//       setemailerror("Enter valid email");
//     } else {
//       setemailerror("");
//     }
//   }

//   function handlePassword(e) {
//     const value = e.target.value;
//     setpassword(value);

//     if (value.length < 6) {
//       setpassworderror("Password must be 6+ chars");
//     } else {
//       setpassworderror("");
//     }
//   }

//   function handleSubmit(e) {
//     e.preventDefault();

//     if (!name || !email.includes("@") || password.length < 6) {
//       alert("Fix errors first");
//     } else {
//       alert("Form submitted successfully");
//     }
//   }

//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" value={name} placeholder="Enter your name" onChange={handleName}/>
//         <p style={{color:"red"}}>{nameerror}</p>

//         <input type="email" value={email} placeholder="Enter your email" onChange={handleEmail}/>
//         <p style={{color:"red"}}>{emailerror}</p>

//         <input type="password" value={password} placeholder="Enter your password" onChange={handlePassword}/>
//         <p style={{color:"red"}}>{passworderror}</p>

//         <button>Submit</button>
//       </form>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const App = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     axios.get("https://jsonplaceholder.typicode.com/users")
//       .then((res) => {
//         setData(res.data);
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   }, []);

//   return (
//     <div>
//       <h1>Users</h1>
//       {data.map((item) => (
//         <div key={item.id}>
//           <p>Name: {item.name}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default App;


import React, { useState } from "react";

const App = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleCheck = () => {
    const regex = /^[a-z0-9]+@[a-z]+\.[a-z]{2,}$/;

    if (regex.test(email)) {
      setMsg("Valid Email");
    } else {
      setMsg("Invalid Email");
    }
  };

  return (
    <div>
      <h2>Email Validation</h2>
      <input
        type="text"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleCheck}>Check</button>
      <p>{msg}</p>
    </div>
  );
};

export default App;
