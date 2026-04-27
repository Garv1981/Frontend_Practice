import {createStore} from "redux"
import Reducer from "../Reducer/Reducer"
import { createStoreHook } from "react-redux"

let store = createStore(Reducer)


// why we are passing reducer here 
// store needs reducer to know how to update the state when dispatch sends an action 
// reducer gives the latest store (state) value

export default store