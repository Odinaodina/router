import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div>
      Page is not Found
      <Link to={"/"} >Go back to home</Link>
    </div>
  )
}

export default NotFound
