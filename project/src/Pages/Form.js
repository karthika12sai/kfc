import React, { useState } from 'react'

const Form = () => {
  const [formData, setformData] = useState({
    username: "",
    email: "",
    zip:"",
    password: ""
  })

  const [error, setError] = useState({})
  const validate = () => {
    const newError = {}

    if (!formData.username) newError.username = "enter your username"

    if (!formData.email) newError.email = "enter your email"


    else if (!/\S+@\S+\.\S/.test(formData.email)) newError.email = "invalid email format"

    if (!formData.password) newError.password = "enter your password"

    else if (formData.password.length < 8) newError.password = "password must be atleast 8 char"

    else if (!/[A-Z]/.test(formData.password)) newError.password = "Atleast one uppercase"
    else if (!/[a-z]/.test(formData.password)) newError.password = "Atleast one lowercase"

    if(! formData.zip)newError.zip="enter your zip"


    return newError;

  }
  const handleChange = (event) => {
    const { name, value } = event.target
    setformData({
      ...formData,
      [name]: value

    })
  }
  const handleSubmit = (event) => {
    event.preventDefault()
    const validationError = validate()
    if (Object.keys(validationError).length === 0) {
      console.log(formData)
      setformData({
        username: "",
        email: "",
        password: "",
        zip:""
      })
      setError({})
    } else {
      setError(validationError)
    }
  }

  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <label>username</label>
          <input type='text' name='username' value={formData.username} onChange={handleChange} />
          {error.username && <p>{error.username}</p>}
          <label>Email</label>
          <input type='email' name='email' value={formData.email} onChange={handleChange} />
          {error.email && <p>{error.email}</p>}
          <label>Password</label>
          <input type='password' name='password' value={formData.password} onChange={handleChange} />
          {error.password && <p>{error.password}</p>}
          <label>zip</label>
          <input type='zip' name='zip' value={formData.zip}onChange={handleChange}/>
          {error.zip &&<p>{error.zip}</p>}
          <button>Submit</button>
        </form>
      </div>


    </>
  )
}

export default Form
