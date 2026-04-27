import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const App = () => {
  let dispatch = useDispatch()
  let count = useSelector((state)=>{
    return state.count
  })
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>{dispatch({type:"INCREMENT"})}}>INCREMENT</button>
      <button onClick={()=>{dispatch({type:"DECREMENT"})}}>DECREMENT</button>
      <button onClick={()=>{dispatch({type:"RESET"})}}>RESET</button>
    </div>
  )
}

export default App

//useDispatch is a hook used to send the action object
// useSelector is a hook used to get the data or read the data from the store ,
// it will accept callback function , it will accept oine parameter , the parameter is nothong but store automatically comes from redux store 
