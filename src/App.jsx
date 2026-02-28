import React from 'react'
import { Link } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Link to="/users" >Users</Link>
      <Link to="/comments" >Comments</Link>
      <Link to="/posts" >Posts</Link>
    </div>
  )
}

export default App
