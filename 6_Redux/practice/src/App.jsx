// import React from 'react'
// import { useState } from 'react'
// const App = () => {
//   let[count , setCount]=useState(0)
//   function increment(){
//     setCount(count +1)
//   }
//   function decrement(){
//     if(count > 0){
//       setCount(count -1)
//     }
//   }
//   function reset(){
//     setCount(0)
//   }
//   return (
//     <div>
//       <h1>Counter : {count}</h1>
//       <button onClick={increment}>Increment</button>
//       <button onClick={decrement}>Decrement</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   )
// }

// export default App

import React,{useReducer}  from 'react'


function reducer(state,action){
  switch(action.type){
    case "INCREMENT":
      return state+action.payload;
    case "DECREMENT":
      return state>0?state-1:state;
    case "RESET":
      return 0;
  }
}

const App = () => {
  let initialState = 0
  let [state,dispatch] = useReducer(reducer,initialState)
  return (
    <div>
      <h1>Count : {state}</h1>
      <button onClick={()=>{dispatch({type:"INCREMENT",payload:5})}}>Increment</button>
      <button onClick={()=>{dispatch({type:"DECREMENT"})}}>Decrement</button>
      <button onClick={()=>{dispatch({type:"RESET"})}}>Reset</button>
    </div>
  )
}

export default App
