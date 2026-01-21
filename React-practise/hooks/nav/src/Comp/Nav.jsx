
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='bar'>
        <Link to='/'>Digital-Clock</Link>
        <Link to="/stop">Stop</Link>
        <Link to="/api">Api-Data</Link>
    </div>
  )
}

export default Nav