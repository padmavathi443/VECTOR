import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Digital from './Comp/Digital'
import Stop from './Comp/Stop'
import Api from './Comp/Api'
import Nav from './Comp/Nav'
import './App.css'


const App = () => {
  return (
    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path='/' element={<Digital/>}/>
      <Route path='/stop' element={<Stop/>}/>
      <Route path='/api' element={<Api/>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App