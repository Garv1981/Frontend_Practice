
import React from 'react'
import { createRoot } from 'react-dom/client'
import ClassRoom from './ClassRoom.jsx'

// createRoot(document.getElementById('root')).render(
//   <div>
//     <p>Mind is draining</p>
//     <h2>we have to wait 30 minutes</h2>
//     <h1>Students mind is getting blast</h1>
//   </div>
// )

// createRoot(document.getElementById('root')).render(
//   React.createElement(
//     "div",
//     null,
//     React.createElement("p", null, "Mind is draining"),
//     React.createElement("h2", null, "we have to wait 30 minutes"),
//     React.createElement("h1", null, "Students mind is getting blast")
//   )
// );


createRoot(document.getElementById("root")).render(
  <ClassRoom/>
  
)