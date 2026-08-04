import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user} = useAuth()
  return (
    <nav>
      {user 
      ? 
      (<>
      <button onClick={logout}>Sign Out</button>
      <Link to='/my-entries'>My Entries</Link>
      <Link to='/entries/create'>Create Entry</Link>
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-in'>Sign In</Link>
      </>)}
      <Link to='/entries'>All Entries</Link>
    </nav>
  )
}

export default Navbar