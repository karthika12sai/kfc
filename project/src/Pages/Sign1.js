import React from 'react'
import kfj from '../Images/img75.svg'
import '../component/Sign.css'
import {Link } from 'react-router-dom'

const Sign1 = () => {
  return (
    <>
    <div className='s1 text-center'>
        <p className='mt-3' >Sign In/Sign up</p>
        <img  src={kfj} alt=''/>
        <h4 className='mt-4'><strong>LET’S SIGN IN OR CREATE ACCOUNT WITH <br></br>YOUR PHONE NUMBER</strong></h4>
    
       <p className='mt-3 p1 '>Phone Number*</p>
      
        <hr className='line text-dark'></hr>
        <button className='bnt mt-3 '>Send Me a code</button>
        <p>or</p>
        <button className='butn '><Link to='/'>Skip,continue As Guest</Link></button>
        <p className='mt-3'>Already Registered?<Link to='/form'><strong>Form</strong></Link></p> 
 </div>
  
      
    </>
  )
}

export default Sign1
