import React from 'react'
import './Nav.css'
import { Link } from 'react-router-dom'


const Admin = () => {
  return (
    <>
    <div className='nav'>
        <h1 className='ps-5'>Logo</h1>
        <h1 className='ps-3'><li><Link to='/DashBoard'>DashBoard</Link></li></h1>
    </div>

      
    </>
  )
}

export default Admin
