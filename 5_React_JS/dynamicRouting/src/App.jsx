import React from 'react'
import Products from './Products'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import ProductDetails from './ProductDetails'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Products/>}></Route>
        <Route path='/product/:id' element={<ProductDetails/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
