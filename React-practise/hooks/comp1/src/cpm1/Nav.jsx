import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div>
        <Link to="/">Home</Link>
        <Link  to="/login">Login</Link>
        <Link to="/reg">Register</Link>
        <Link to="/about">About</Link>
    </div>
  )
}

export default Nav
