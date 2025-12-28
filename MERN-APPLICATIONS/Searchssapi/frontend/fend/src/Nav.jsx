import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='nav'>
      <Link to='/Home'>Home</Link> 
      <Link to='/Display'>Search-Servies</Link> 
      <Link to='Addservice'>Addservice</Link>
       <Link to='Display'>Display</Link>


    </div>
  )
}

export default Nav