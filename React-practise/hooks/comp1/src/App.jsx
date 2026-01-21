import React from 'react'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Home from './cpm1/Home'
import About from './cpm1/About'
import Regiter from './cpm1/Regiter'
import Login from './cpm1/Login'
import Footer from './cpm1/Footer'
import Nav from './cpm1/Nav'
import Cour from './cpm1/Cour'

const App = () => {
  return (
    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/register' element={<Regiter/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
 <Footer/>

    </BrowserRouter>
   
  )
}

export default App