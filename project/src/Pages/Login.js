import React from 'react'
import '../component/Login.css'

const Login = () => {
  return (
    <>
    <h3 className='tab'><strong>Login</strong></h3>
    <div className='table'>
      
     <label for="" class="form-label">Username</label>
        <input type="text" name="" id="user" class="form-control"/>


        <label for="" class="form-label">Password</label>
        <input type="text" name="" id="pass" class="form-control"/>



        <label for="" class="form-label">Email</label>
        <input type="text" name="" id="email" class="form-control"/>


        <label for="" class="form-label">Phone</label>
        <input type="text" name="" id="phone" class="form-control"/>

        <button className='but  mt-3 '>Submit</button>
      </div>
    </>
  )
}

export default Login
